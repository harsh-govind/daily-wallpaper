"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { COPY_BUTTON_COPY, COPY_RESET_MS } from "@/constants/landing/sections";
import { cn } from "@/lib/utils";
import type { CopyLineButtonProps } from "@/types/landing/sections";

export function CopyLineButton({ text, label, className }: CopyLineButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timer = setTimeout(() => setCopied(false), COPY_RESET_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      toast.error(COPY_BUTTON_COPY.failed);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className={cn(
        "relative grid size-9 shrink-0 place-items-center rounded-full text-lp-ink-2 transition-[color,scale] duration-120 ease-lp-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:text-lp-ink",
        className,
      )}
    >
      <Copy
        aria-hidden
        className={cn(
          "col-start-1 row-start-1 size-4 transition-opacity duration-150 ease-lp-out",
          copied ? "opacity-0" : "opacity-100",
        )}
      />
      <Check
        aria-hidden
        className={cn(
          "col-start-1 row-start-1 size-4 transition-opacity duration-150 ease-lp-out",
          copied ? "opacity-100" : "opacity-0",
        )}
      />
      <span className="sr-only" aria-live="polite">
        {copied ? COPY_BUTTON_COPY.copied : ""}
      </span>
    </button>
  );
}
