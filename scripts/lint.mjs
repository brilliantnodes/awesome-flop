import { pathToFileURL } from 'node:url';
import { loadReadme, normalizeUrl, parseEntries } from './readme.mjs';

const CUSTOM_ORDER = new Set(['Official Resources', 'SDKs and CLI']);
const collator = new Intl.Collator('en', { sensitivity: 'base' });

export function lint(markdown) {
  const entries = parseEntries(markdown);
  const problems = [];
  const seen = new Map();
  const previous = new Map();
  const report = (entry, message) => problems.push(`README.md:${entry.line} ${message}`);

  for (const entry of entries) {
    if (!entry.url) {
      report(entry, 'entry must look like "- [Name](https://example.com) - Description."');
      continue;
    }
    if (!entry.url.startsWith('https://')) report(entry, 'link must use https');
    if (/[?&](ref|referral|utm_[a-z]+)=/i.test(entry.url)) report(entry, 'remove the tracking or referral parameter');
    if (!/^[A-Z0-9]/.test(entry.description)) report(entry, 'description must start with a capital letter');
    if (!entry.description.endsWith('.')) report(entry, 'description must end with a period');
    if (entry.description.length > 160) report(entry, `description is ${entry.description.length} characters, the limit is 160`);

    const key = normalizeUrl(entry.url);
    if (seen.has(key)) report(entry, `duplicate of line ${seen.get(key)}`);
    else seen.set(key, entry.line);

    if (!CUSTOM_ORDER.has(entry.section)) {
      const before = previous.get(entry.section);
      if (before && collator.compare(before, entry.name) > 0) {
        report(entry, `"${entry.name}" should come before "${before}"`);
      }
      previous.set(entry.section, entry.name);
    }
  }
  return { entries, problems };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { entries, problems } = lint(await loadReadme());
  for (const problem of problems) console.error(problem);
  console.log(`${entries.length} entries checked, ${problems.length} problems found`);
  process.exitCode = problems.length ? 1 : 0;
}
