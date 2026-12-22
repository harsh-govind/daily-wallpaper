import { describe, expect, it } from "vitest";

import { createWeightedQueue } from "@/lib/utils/weighted-queue";

const pause = () => new Promise((resolve) => setTimeout(resolve, 3));

describe("weighted queue", () => {
  it("never goes over capacity and lets an oversized job run alone", async () => {
    const run = createWeightedQueue(8, 100, () => new Error("busy"));
    let active = 0;
    let most = 0;
    const finished: number[] = [];
    const job = (weight: number) =>
      run(weight, async () => {
        active += Math.min(8, weight);
        most = Math.max(most, active);
        await pause();
        active -= Math.min(8, weight);
        finished.push(weight);
      });

    await Promise.all([2, 3, 22, 2, 5, 6, 2, 22].map(job));

    expect(most).toBeLessThanOrEqual(8);
    expect(finished).toHaveLength(8);
  });

  it("frees its place when a job fails and refuses a full line", async () => {
    const run = createWeightedQueue(1, 1, () => new Error("busy"));
    await expect(run(1, () => Promise.reject(new Error("broken")))).rejects.toThrow("broken");

    const results = await Promise.allSettled([run(1, pause), run(1, pause), run(1, pause)]);
    expect(results.map((result) => result.status)).toEqual(["fulfilled", "fulfilled", "rejected"]);
  });
});
