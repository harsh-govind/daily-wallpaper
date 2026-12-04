import { AUTO_MILESTONES } from "@/constants/templates/streak/milestones";

export function milestoneBounds(days: number, goal: string) {
  const step = Number(goal);

  if (Number.isFinite(step) && step > 0) {
    const previous = Math.floor(days / step) * step;
    return { previous, next: previous + step };
  }

  const next = AUTO_MILESTONES.find((milestone) => milestone > days) ?? (Math.floor(days / 1000) + 1) * 1000;
  const previous = [...AUTO_MILESTONES].reverse().find((milestone) => milestone <= days) ?? 0;

  return { previous: Math.max(previous, next > 10000 ? next - 1000 : 0), next };
}
