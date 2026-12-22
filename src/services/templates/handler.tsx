import { ImageResponse } from "next/og";

import {
  SERVER_TIMING,
  TEMPLATE_CACHE_CONTROL,
  TEMPLATE_ERRORS,
  TEMPLATE_QUERY_KEYS,
  THUMBNAIL_CACHE_CONTROL,
} from "@/constants/templates/shared/api";
import { COMMON_FIELD_KEYS, DEVICE_FIELDS, STYLE_FIELDS } from "@/constants/templates/shared/common-fields";
import { SANS_FAMILY, SERIF_FAMILY } from "@/constants/wallpaper/fonts";
import { formatServerTiming } from "@/lib/app/server-timing";
import { findDevice, screenRegions, thumbnailDevice } from "@/lib/devices/screen";
import {
  OptionReader,
  missingRequiredField,
  parseOptionValues,
  presentOptionValues,
  sampleOptionValues,
} from "@/lib/templates/options";
import { findTemplateDefinition, templateFields } from "@/lib/templates/registry";
import { resolveSampleToday } from "@/lib/templates/sample";
import { isValidTimeZone, todayInTimeZone } from "@/lib/utils/date";
import { contentPanelRect } from "@/lib/wallpaper/bounds";
import { buildPalette, ensureVisibleCells } from "@/lib/wallpaper/colors";
import { VISIBLE_CELL_MIX } from "@/constants/wallpaper/backdrop";
import {
  parseBackdropStyle,
  parseCellShape,
  parsePatternStyle,
  parseTodayStyle,
  parseWidgetPlacement,
} from "@/lib/wallpaper/options";
import { TEMPLATE_SERVER_MODULES } from "@/services/templates/registry";
import { loadWallpaperFonts } from "@/services/templates/shared/fonts";
import { renderFrame } from "@/services/templates/shared/views/frame";
import type { TemplateRenderContext } from "@/types/templates/render";

export async function createTemplateResponse(slug: string, params: URLSearchParams) {
  const startedAt = performance.now();
  const definition = findTemplateDefinition(slug);
  const serverModule = TEMPLATE_SERVER_MODULES[slug];

  if (!definition || !serverModule) {
    return jsonError(TEMPLATE_ERRORS.unknownTemplate, 404);
  }

  const timeZoneParam = params.get(TEMPLATE_QUERY_KEYS.timeZone);
  const timeZone = isValidTimeZone(timeZoneParam) ? timeZoneParam : "UTC";
  const sample = params.get(TEMPLATE_QUERY_KEYS.sample) === "1";
  const todayKey = resolveSampleToday(params.get(TEMPLATE_QUERY_KEYS.date), todayInTimeZone(timeZone), sample);
  const thumbnail = params.get(TEMPLATE_QUERY_KEYS.size) === "thumb";
  const fields = templateFields(definition);
  // Samples keep their own content, but previews can pick the screen, the style and the dates.
  const sampleOverrides = [...DEVICE_FIELDS, ...STYLE_FIELDS, ...definition.fields.filter((field) => field.type === "date")];
  const values = sample
    ? {
        ...sampleOptionValues(fields, definition.sampleValues ?? {}, todayKey),
        ...presentOptionValues(sampleOverrides, params, todayKey),
      }
    : parseOptionValues(fields, params, todayKey);
  const missing = sample ? undefined : missingRequiredField(fields, values);

  if (missing) {
    return jsonError(TEMPLATE_ERRORS.missingField(missing.label), 400);
  }

  const options = new OptionReader(values);
  const baseDevice = findDevice(options.all());

  if (!baseDevice) {
    return jsonError(TEMPLATE_ERRORS.unsupportedModel, 400);
  }

  const [result, fonts] = await Promise.all([
    serverModule.generate(options, { todayKey, timeZone, sample }),
    loadWallpaperFonts(),
  ]);

  if (!result.ok) {
    return jsonError(result.error, result.status);
  }

  const device = thumbnail ? thumbnailDevice(baseDevice) : baseDevice;
  const widgets = parseWidgetPlacement(options.string(COMMON_FIELD_KEYS.widgets));
  const regions = screenRegions(device, options.all());
  const customColors = options.boolean(COMMON_FIELD_KEYS.customColors);
  const scale = regions.scale;
  const backdropStyle = parseBackdropStyle(options.string(COMMON_FIELD_KEYS.backdrop));
  const basePalette = buildPalette(
    options.string(COMMON_FIELD_KEYS.palette),
    customColors
      ? {
          accent: options.string(COMMON_FIELD_KEYS.accent),
          background: options.string(COMMON_FIELD_KEYS.background),
        }
      : {},
  );
  const context: TemplateRenderContext = {
    device,
    widgets,
    regions,
    area: regions.safeZone,
    landscape: regions.kind === "desktop",
    scale,
    palette:
      backdropStyle === "solid"
        ? basePalette
        : ensureVisibleCells(basePalette, VISIBLE_CELL_MIX.future, VISIBLE_CELL_MIX.empty),
    backdrop: {
      style: backdropStyle,
      intensity: options.number(COMMON_FIELD_KEYS.backdropIntensity),
      grain: options.boolean(COMMON_FIELD_KEYS.grain),
      pattern: parsePatternStyle(options.string(COMMON_FIELD_KEYS.backdropPattern)),
    },
    panel: null,
    shape: parseCellShape(options.string(COMMON_FIELD_KEYS.shape)),
    todayStyle: parseTodayStyle(options.string(COMMON_FIELD_KEYS.today)),
    widthRatio: (options.number(COMMON_FIELD_KEYS.gridWidth) || 62) / 100,
    dotRatio: (options.number(COMMON_FIELD_KEYS.dotSize) || 72) / 100,
    showFooter: options.boolean(COMMON_FIELD_KEYS.footer),
    fontFamily: SANS_FAMILY,
    serifFamily: SERIF_FAMILY,
  };
  const content = result.render(context);
  const showPanel = backdropStyle !== "solid" && options.boolean(COMMON_FIELD_KEYS.panel);
  const fileName = `${slug}${result.fileLabel ? `-${result.fileLabel}` : ""}-${device.id}-${todayKey}.png`;
  const disposition = params.get(TEMPLATE_QUERY_KEYS.download) === "1" ? "attachment" : "inline";

  const image = new ImageResponse(
    renderFrame(
      { ...context, panel: showPanel ? contentPanelRect(content, context) : null },
      content,
      params.get(TEMPLATE_QUERY_KEYS.debug) === "1",
    ),
    {
      width: device.pxWidth,
      height: device.pxHeight,
      fonts,
      headers: {
        "Cache-Control": thumbnail ? THUMBNAIL_CACHE_CONTROL : TEMPLATE_CACHE_CONTROL,
        "Content-Disposition": `${disposition}; filename="${fileName}"`,
      },
    },
  );
  const body = await image.arrayBuffer().catch(() => null);

  if (!body) {
    return jsonError(TEMPLATE_ERRORS.generationFailed, 500);
  }

  const headers = new Headers(image.headers);
  headers.set(SERVER_TIMING.header, formatServerTiming(performance.now() - startedAt));
  headers.set(SERVER_TIMING.exposeHeader, SERVER_TIMING.header);

  return new Response(body, { status: image.status, headers });
}

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
