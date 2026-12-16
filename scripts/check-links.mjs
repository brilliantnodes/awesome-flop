import { loadReadme, parseLinks } from './readme.mjs';

const CONCURRENCY = 8;
const TIMEOUT_MS = 20_000;
const ATTEMPTS = 3;
// These codes usually mean the site blocks automated requests, not that the page is gone.
const BLOCKED = new Set([401, 403, 405, 429, 999]);

async function probe(url) {
  let last = 'unknown error';
  for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: { 'user-agent': 'Mozilla/5.0 (compatible; awesome-flop-link-check)' },
      });
      await response.body?.cancel();
      if (response.ok) return { url, state: 'ok' };
      if (BLOCKED.has(response.status)) return { url, state: 'blocked', detail: response.status };
      last = response.status;
      if (response.status === 404 || response.status === 410) break;
    } catch (error) {
      last = error.cause?.code ?? error.name;
    }
    if (attempt < ATTEMPTS) await new Promise((resolve) => setTimeout(resolve, attempt * 2_000));
  }
  return { url, state: 'broken', detail: last };
}

const queue = parseLinks(await loadReadme());
const total = queue.length;
const results = [];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) results.push(await probe(queue.shift()));
  }),
);

const blocked = results.filter((r) => r.state === 'blocked');
const broken = results.filter((r) => r.state === 'broken');
for (const r of blocked) console.log(`BLOCKED ${r.detail} ${r.url}`);
for (const r of broken) console.error(`BROKEN ${r.detail} ${r.url}`);
console.log(`${total} links, ${total - blocked.length - broken.length} ok, ${blocked.length} blocked, ${broken.length} broken`);
process.exitCode = broken.length ? 1 : 0;
