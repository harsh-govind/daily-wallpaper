export const AQI_BANDS = {
  us: [
    { max: 50, label: "Good", color: "#00e400" },
    { max: 100, label: "Moderate", color: "#ffff00" },
    { max: 150, label: "Unhealthy for sensitive groups", color: "#ff7e00" },
    { max: 200, label: "Unhealthy", color: "#ff0000" },
    { max: 300, label: "Very unhealthy", color: "#8f3f97" },
    { max: Infinity, label: "Hazardous", color: "#7e0023" },
  ],
  european: [
    { max: 20, label: "Good", color: "#50f0e6" },
    { max: 40, label: "Fair", color: "#50ccaa" },
    { max: 60, label: "Moderate", color: "#f0e641" },
    { max: 80, label: "Poor", color: "#ff5050" },
    { max: 100, label: "Very poor", color: "#960032" },
    { max: Infinity, label: "Extremely poor", color: "#7d2181" },
  ],
} as const;

export const AQI_SCALE_MAX = { us: 200, european: 100 } as const;

export const AQI_FORECAST_DAYS = 2;

export const AQI_CLEAN_WINDOW_HOURS = 3;

export const AQI_WAKING_HOURS = { start: 6, end: 22 } as const;
