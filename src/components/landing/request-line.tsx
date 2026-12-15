"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { REQUEST_LINE, REQUEST_LINE_COPIED_MS } from "@/constants/landing/hero";
import { requestLineParts, splitRequestUrl } from "@/lib/landing/hero";
import { cn } from "@/lib/utils";
import type { RequestLineHistory, RequestLineProps } from "@/types/landing/hero";

function tailText({ status, httpStatus, width, height, ms, error }: RequestLineProps) {
  if (status === "loading") {
    return REQUEST_LINE.rendering;
  }

  if (status === "error") {
    return [httpStatus, error].filter(Boolean).join(REQUEST_LINE.separator);
  }

  if (httpStatus === null) {
    return null;
  }

  return [httpStatus, REQUEST_LINE.dimensions(width, height), ms === null ? null : REQUEST_LINE.duration(ms)]
    .filter((part) => part !== null)
    .join(REQUEST_LINE.separator);
}

export function RequestLine(props: RequestLineProps) {
  const { method, url, className } = props;
  const [history, setHistory] = useState<RequestLineHistory>({ current: url, previous: null });
  const [copied, setCopied] = useState(false);

  if (history.current !== url) {
    setHistory({ current: url, previous: history.current });
  }

  const { path } = splitRequestUrl(url);
  const parts = requestLineParts(url, history.previous);
  const tail = tailText(props);

  async function copy() {
    try {
      await navigator.clipboard.writeText(new URL(url, window.location.href).href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), REQUEST_LINE_COPIED_MS);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={cn("flex items-start gap-2 font-mono text-[13px] leading-normal text-lp-ink-2 tabular-nums", className)}>
      <p className="min-w-0 [overflow-wrap:anywhere]">
        <span className="text-lp-ink-2">{method}</span> {path}
        {parts.map((part) => (
          <span key={part.key}>
            {part.separator === "&" ? <wbr /> : null}
            {part.separator}
            <span className="relative">
              {part.text}
              {part.changed ? (
                <span
                  key={part.text}
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-px bg-lp-signal animate-out fade-out fill-mode-forwards duration-600 ease-lp-out"
                />
              ) : null}
            </span>
          </span>
        ))}
        {tail ? (
          <>
            {" "}
            <span aria-hidden="true">{REQUEST_LINE.arrow}</span> <span className="text-lp-ink">{tail}</span>
          </>
        ) : null}
      </p>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? REQUEST_LINE.copied : REQUEST_LINE.copy}
        className="relative -my-1.5 grid size-8 shrink-0 place-items-center rounded-full text-lp-ink-2 transition-transform duration-120 ease-lp-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:text-lp-ink"
      >
        <Copy
          aria-hidden="true"
          className={cn("col-start-1 row-start-1 size-3.5 transition-opacity duration-150", copied && "opacity-0")}
        />
        <Check
          aria-hidden="true"
          className={cn("col-start-1 row-start-1 size-3.5 opacity-0 transition-opacity duration-150", copied && "opacity-100")}
        />
      </button>
    </div>
  );
}
