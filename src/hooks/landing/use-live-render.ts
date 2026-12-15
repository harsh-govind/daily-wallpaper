"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { HERO_RENDER_TIMING_MS, REQUEST_LINE } from "@/constants/landing/hero";
import { SERVER_TIMING } from "@/constants/templates/shared/api";
import { readServerTiming } from "@/lib/app/server-timing";
import { serverTimingFromEntries, thumbnailUrl } from "@/lib/landing/hero";
import type {
  LiveRenderRequest,
  LiveRenderSnapshot,
  LiveRenderState,
  RenderFetchResult,
} from "@/types/landing/hero";
import type { TemplateApiError } from "@/types/templates/studio";

async function fetchRender(url: string, signal: AbortSignal): Promise<RenderFetchResult | null> {
  try {
    const response = await fetch(url, { signal });
    const ms = readServerTiming(response.headers.get(SERVER_TIMING.header));

    if (!response.ok) {
      const body: TemplateApiError | null = await response.json().catch(() => null);
      return { ok: false, status: response.status, ms, error: body?.error ?? REQUEST_LINE.failed };
    }

    const blob = await response.blob();
    return signal.aborted ? null : { ok: true, status: response.status, ms, objectUrl: URL.createObjectURL(blob) };
  } catch {
    return signal.aborted ? null : { ok: false, status: null, ms: null, error: REQUEST_LINE.failed };
  }
}

function resourceEntry(src: string) {
  const entries = performance.getEntriesByName(new URL(src, window.location.href).href, "resource");
  return entries.at(-1) as PerformanceResourceTiming | undefined;
}

export function useLiveRender(request: LiveRenderRequest): LiveRenderState {
  const { url, width, height, draft, attempt } = request;
  const [state, setState] = useState<LiveRenderSnapshot>(() => ({
    src: url,
    status: "ready",
    url,
    httpStatus: null,
    width,
    height,
    ms: null,
    error: null,
  }));
  const skipKey = useRef<string | null>(`${url}#${attempt}`);
  const created = useRef(new Set<string>());

  useEffect(() => {
    const live = created.current;
    return () => {
      live.forEach((objectUrl) => URL.revokeObjectURL(objectUrl));
      live.clear();
    };
  }, []);

  useEffect(() => {
    if (skipKey.current === `${url}#${attempt}`) {
      return;
    }

    skipKey.current = null;
    const controller = new AbortController();
    const signal = controller.signal;
    let settled = false;

    const discard = (result: RenderFetchResult | null) => {
      if (result?.ok) {
        URL.revokeObjectURL(result.objectUrl);
      }
    };

    const start = () => setState((current) => ({ ...current, status: "loading", url, error: null }));

    const loadDraft = async () => {
      start();
      const result = await fetchRender(thumbnailUrl(url), signal);

      if (!result?.ok || settled || signal.aborted) {
        discard(result);
        return;
      }

      created.current.add(result.objectUrl);
      setState((current) => ({ ...current, src: result.objectUrl }));
    };

    const loadFull = async () => {
      if (!draft) {
        start();
      }

      const result = await fetchRender(url, signal);

      if (!result || signal.aborted) {
        discard(result);
        return;
      }

      settled = true;

      if (result.ok) {
        created.current.add(result.objectUrl);
      }

      setState((current) =>
        result.ok
          ? {
              src: result.objectUrl,
              status: "ready",
              url,
              httpStatus: result.status,
              width,
              height,
              ms: result.ms,
              error: null,
            }
          : { ...current, status: "error", url, httpStatus: result.status, ms: result.ms, error: result.error },
      );
    };

    const timers = draft
      ? [
          window.setTimeout(loadDraft, HERO_RENDER_TIMING_MS.debounce),
          window.setTimeout(loadFull, HERO_RENDER_TIMING_MS.fullIdle),
        ]
      : [window.setTimeout(loadFull, HERO_RENDER_TIMING_MS.debounce)];

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      controller.abort();
    };
  }, [url, width, height, draft, attempt]);

  const onImageLoad = useCallback((src: string) => {
    if (created.current.delete(src)) {
      return;
    }

    const entry = resourceEntry(src);
    setState((current) =>
      current.src === src && current.httpStatus === null
        ? {
            ...current,
            httpStatus: entry?.responseStatus || 200,
            ms: serverTimingFromEntries(entry?.serverTiming),
          }
        : current,
    );
  }, []);

  return { ...state, onImageLoad };
}
