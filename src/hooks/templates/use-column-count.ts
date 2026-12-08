"use client";

import { useEffect, useState } from "react";

export function useColumnCount(minWidth: number, maxColumns: number) {
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const [count, setCount] = useState(1);

  useEffect(() => {
    if (!element) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      setCount(Math.min(maxColumns, Math.max(1, Math.floor(entry.contentRect.width / minWidth))));
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [element, minWidth, maxColumns]);

  return [setElement, count] as const;
}
