import type { StylePreset } from "@/types/templates/preset";

export const PRESET_SWATCH_DOTS = 5;

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: "classic",
    label: "Classic",
    values: { palette: "github", customColors: false, backdrop: "solid", grain: false, shape: "circle", today: "ring" },
  },
  {
    id: "midnight",
    label: "Midnight glow",
    values: {
      palette: "violet",
      customColors: false,
      backdrop: "glow",
      backdropIntensity: 65,
      grain: false,
      shape: "circle",
      today: "glow",
    },
  },
  {
    id: "sunset",
    label: "Sunset",
    values: {
      palette: "ember",
      customColors: false,
      backdrop: "horizon",
      backdropIntensity: 70,
      grain: true,
      shape: "rounded",
      today: "glow",
    },
  },
  {
    id: "northern",
    label: "Northern lights",
    values: {
      palette: "ocean",
      customColors: false,
      backdrop: "aurora",
      backdropIntensity: 75,
      grain: true,
      shape: "circle",
      today: "ring",
    },
  },
  {
    id: "blush",
    label: "Blush",
    values: {
      palette: "rose",
      customColors: false,
      backdrop: "gradient",
      backdropIntensity: 55,
      grain: false,
      shape: "rounded",
      today: "ring",
    },
  },
  {
    id: "dune",
    label: "Dune",
    values: {
      palette: "sand",
      customColors: false,
      backdrop: "vignette",
      backdropIntensity: 50,
      grain: true,
      shape: "diamond",
      today: "ring",
    },
  },
  {
    id: "paper",
    label: "Paper",
    values: { palette: "paper", customColors: false, backdrop: "solid", grain: true, shape: "square", today: "ring" },
  },
  {
    id: "blueprint",
    label: "Blueprint",
    values: {
      palette: "mono",
      customColors: false,
      backdrop: "pattern",
      backdropPattern: "maze",
      backdropIntensity: 35,
      grain: false,
      shape: "ring",
      today: "glow",
    },
  },
  {
    id: "arcs",
    label: "Arcs",
    values: {
      palette: "violet",
      customColors: false,
      backdrop: "pattern",
      backdropPattern: "truchet",
      backdropIntensity: 45,
      grain: false,
      shape: "circle",
      today: "ring",
    },
  },
];
