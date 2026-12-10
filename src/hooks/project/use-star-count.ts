"use client";

import { useEffect, useState } from "react";

import { API_ROUTES } from "@/constants/app/routes";
import type { StarCountResponse } from "@/types/project/stars";

let starCountRequest: Promise<number | null> | null = null;

function loadStarCount() {
  starCountRequest ??= fetch(API_ROUTES.projectStars)
    .then((response) => (response.ok ? (response.json() as Promise<StarCountResponse>) : { stars: null }))
    .then((body) => body.stars)
    .catch(() => null);
  return starCountRequest;
}

export function useStarCount() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    loadStarCount().then((count) => {
      if (active) {
        setStars(count);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return stars;
}
