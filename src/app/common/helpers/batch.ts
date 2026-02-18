import { SCAN_BATCH_CONCURRENCY } from "../constants/index.js";

export async function runBatched<T, R>(
  items: T[],
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = [];
  let index = 0;

  async function worker(): Promise<void> {
    while (index < items.length) {
      const i = index++;
      const item = items[i];
      if (item === undefined) break;
      const result = await fn(item);
      results[i] = result;
    }
  }

  const workers = Array.from(
    { length: Math.min(SCAN_BATCH_CONCURRENCY, items.length) },
    () => worker()
  );
  await Promise.all(workers);
  return results;
}
