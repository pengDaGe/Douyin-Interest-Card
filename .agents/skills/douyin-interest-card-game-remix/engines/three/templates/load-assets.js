// load(id, entry) resolves after the resource is usable. The game owns loaded
// resources as they arrive, so it can dispose them even on a failed load.
// onProgress is optional: the card shows its first playable frame without a
// progress bar. Up to `concurrency` requests run at once; the first failure
// rejects and stops starting new ones.
export async function loadAssets(registry, ids, load, onProgress = () => {}, concurrency = 4) {
  const queue = [...new Set(ids)];
  for (const id of queue) {
    if (!Object.hasOwn(registry, id)) throw new Error('Unknown asset: ' + id);
  }
  const total = queue.length;
  let loaded = 0;
  let next = 0;
  let failed = false;
  function report() {
    onProgress({ loaded, total, percent: total ? Math.floor(100 * loaded / total) : 100 });
  }
  async function worker() {
    while (!failed && next < queue.length) {
      const id = queue[next++];
      try {
        await load(id, registry[id]);
      } catch (cause) {
        failed = true;
        throw new Error('Failed to load asset: ' + id, { cause });
      }
      loaded++;
      report();
    }
  }
  report();
  const workers = Array.from({ length: Math.max(1, Math.min(concurrency, total)) }, worker);
  await Promise.all(workers);
}
