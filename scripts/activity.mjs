import { execFile } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { githubRepo, loadReadme, parseEntries } from './readme.mjs';

const run = promisify(execFile);
const CONCURRENCY = 6;
const STALE_DAYS = 60;
const OUTPUT = new URL('../ACTIVITY.md', import.meta.url);

// Reads the last commit with a bare, blobless clone, so no API token is needed.
async function inspect(repo) {
  const dir = await mkdtemp(join(tmpdir(), 'awesome-flop-'));
  const options = { timeout: 90_000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } };
  try {
    await run('git', ['clone', '--quiet', '--bare', '--depth=1', '--filter=blob:none', `https://github.com/${repo}`, dir], options);
    const { stdout: date } = await run('git', ['-C', dir, 'log', '-1', '--format=%cs'], options);
    const { stdout: files } = await run('git', ['-C', dir, 'ls-tree', '--name-only', 'HEAD'], options);
    return { repo, date: date.trim(), license: /^(licen[cs]e|copying)/im.test(files) };
  } catch {
    return { repo, date: null, license: false };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

const repos = [...new Set(parseEntries(await loadReadme()).map((e) => e.url && githubRepo(e.url)).filter(Boolean))];
const queue = [...repos];
const results = [];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) results.push(await inspect(queue.shift()));
  }),
);

const unreachable = results.filter((r) => !r.date);
if (results.length === 0 || unreachable.length > results.length / 2) {
  console.error('Most repositories could not be read, keeping the previous report');
  process.exit(1);
}

results.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || a.repo.localeCompare(b.repo));
const today = new Date().toISOString().slice(0, 10);
const status = (r) => {
  if (!r.date) return 'Unreachable';
  const days = Math.floor((Date.parse(today) - Date.parse(r.date)) / 86_400_000);
  return days > STALE_DAYS ? 'Quiet' : 'Active';
};
const rows = results.map(
  (r) => `| [${r.repo}](https://github.com/${r.repo}) | ${r.date ?? '-'} | ${status(r)} | ${r.license ? 'Yes' : 'No'} |`,
);

await writeFile(
  OUTPUT,
  `# Repository activity

Last commit on the default branch of every GitHub repository in the [list](README.md). Updated weekly, last on ${today} (UTC).

"Quiet" means no commit for more than ${STALE_DAYS} days. That is normal for finished work, but check that it still matches the current runtime. "License file" only shows whether one exists in the repository root.

| Repository | Last commit | Status | License file |
| :-- | :-- | :-- | :-- |
${rows.join('\n')}
`,
);
console.log(`${results.length} repositories, ${unreachable.length} unreachable`);
