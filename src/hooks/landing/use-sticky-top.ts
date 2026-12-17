"use client";

import { useEffect, useRef, useState } from "react";

import { stickyTop } from "@/lib/landing/sheet";

export function useStickyTop<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [top, setTop] = useState<number | null>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const measure = () => setTop(stickyTop(window.innerHeight, element.offsetHeight));
    const observer = new ResizeObserver(measure);

    observer.observe(element);
    window.addEventListener("resize", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return { ref, top };
}
