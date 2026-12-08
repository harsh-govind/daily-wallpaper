import { ImageResponse } from "next/og";

import {
  TEMPLATE_CACHE_CONTROL,
  TEMPLATE_ERRORS,
  TEMPLATE_QUERY_KEYS,
  THUMBNAIL_CACHE_CONTROL,
} from "@/constants/templates/shared/api";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { SANS_FAMILY, SERIF_FAMILY } from "@/constants/wallpaper/fonts";
import { findIphoneModel } from "@/lib/devices/iphone";
import {
  OptionReader,
  missingRequiredField,
  parseOptionValues,
  sampleOptionValues,
} from "@/lib/templates/options";
import { findTemplateDefinition, templateFields } from "@/lib/templates/registry";
import { isValidTimeZone, todayInTimeZone } from "@/lib/utils/date";
import { contentPanelRect } from "@/lib/wallpaper/bounds";
import { buildPalette, ensureVisibleCells } from "@/lib/wallpaper/colors";
import { VISIBLE_CELL_MIX } from "@/constants/wallpaper/backdrop";
import { getLockScreenRegions } from "@/lib/wallpaper/layout";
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
import type { IphoneModel } from "@/types/devices/iphone";
import type { TemplateRenderContext } from "@/types/templates/render";

export async function createTemplateResponse(slug: string, params: URLSearchParams) {
  const definition = findTemplateDefinition(slug);
  const serverModule = TEMPLATE_SERVER_MODULES[slug];

  if (!definition || !serverModule) {
    return jsonError(TEMPLATE_ERRORS.unknownTemplate, 404);
  }

  const timeZoneParam = params.get(TEMPLATE_QUERY_KEYS.timeZone);
  const timeZone = isValidTimeZone(timeZoneParam) ? timeZoneParam : "UTC";
  const todayKey = todayInTimeZone(timeZone);
  const sample = params.get(TEMPLATE_QUERY_KEYS.sample) === "1";
  const thumbnail = params.get(TEMPLATE_QUERY_KEYS.size) === "thumb";
  const fields = templateFields(definition);
  const values = sample
    ? sampleOptionValues(fields, definition.sampleValues ?? {}, todayKey)
    : parseOptionValues(fields, params, todayKey);
  const missing = sample ? undefined : missingRequiredField(fields, values);

  if (missing) {
    return jsonError(TEMPLATE_ERRORS.missingField(missing.label), 400);
  }

  const options = new OptionReader(values);
  const baseDevice = findIphoneModel(options.string(COMMON_FIELD_KEYS.model));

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

  const device = thumbnail ? toThumbnail(baseDevice) : baseDevice;
  const widgets = parseWidgetPlacement(options.string(COMMON_FIELD_KEYS.widgets));
  const regions = getLockScreenRegions(device, widgets);
  const customColors = options.boolean(COMMON_FIELD_KEYS.customColors);
  const scale = device.pxWidth / device.ptWidth;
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

  return new ImageResponse(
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
}

function toThumbnail(device: IphoneModel): IphoneModel {
  return { ...device, pxWidth: device.ptWidth, pxHeight: device.ptHeight };
}

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
