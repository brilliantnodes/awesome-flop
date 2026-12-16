import { readFile } from 'node:fs/promises';

const README = new URL('../README.md', import.meta.url);

export async function loadReadme() {
  return readFile(README, 'utf8');
}

// Returns every list entry together with its section and line number.
export function parseEntries(markdown) {
  const entries = [];
  let section = null;
  markdown.split('\n').forEach((line, index) => {
    const heading = line.match(/^## (.+)$/);
    if (heading) section = heading[1].trim();
    if (!section || section === 'Contents' || !line.startsWith('- ')) return;
    const match = line.match(/^- \[([^\]]+)\]\(([^)\s]+)\) - (.+)$/);
    entries.push({
      section,
      line: index + 1,
      raw: line,
      name: match?.[1],
      url: match?.[2],
      description: match?.[3],
    });
  });
  return entries;
}

export function parseLinks(markdown) {
  const links = [...markdown.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]);
  return [...new Set(links)];
}

export function normalizeUrl(url) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '').toLowerCase();
}

// Extracts owner/name when the URL points at the root of a GitHub repository.
export function githubRepo(url) {
  const match = url.match(/^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/?$/);
  return match ? `${match[1]}/${match[2]}` : null;
}
