export function createWeightedQueue(capacity: number, maxWaiting: number, busy: () => Error) {
  const waiting: { weight: number; start: () => void }[] = [];
  let used = 0;

  function startNext() {
    while (waiting.length && used + waiting[0].weight <= capacity) {
      const next = waiting.shift();

      if (next) {
        used += next.weight;
        next.start();
      }
    }
  }

  return async function run<T>(requested: number, work: () => Promise<T>): Promise<T> {
    const weight = Math.min(capacity, requested);

    if (waiting.length >= maxWaiting) {
      throw busy();
    }

    await new Promise<void>((resolve) => {
      waiting.push({ weight, start: resolve });
      startNext();
    });

    try {
      return await work();
    } finally {
      used -= weight;
      startNext();
    }
  };
}
