export function dialPoint(minutes: number, radius: number, center: number) {
  const angle = (minutes / 1440) * 2 * Math.PI + Math.PI / 2;
  return { x: center + radius * Math.cos(angle), y: center + radius * Math.sin(angle) };
}

export function dialArcPath(from: number, to: number, radius: number, center: number) {
  const span = Math.min(1439.9, Math.max(0, to - from));
  const start = dialPoint(from, radius, center);
  const end = dialPoint(from + span, radius, center);

  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${span > 720 ? 1 : 0} 1 ${end.x} ${end.y}`;
}
