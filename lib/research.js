import { readFile } from 'node:fs/promises';

// Reads a file the daily scripts saved. Returns null if there isn't one yet.
async function readData(folder, slug) {
  try {
    return JSON.parse(await readFile(`data/${folder}/${slug}.json`, 'utf8'));
  } catch {
    return null;
  }
}

export const getTrials = (slug) => readData('trials', slug);
export const getPapers = (slug) => readData('papers', slug);

// Any date the sources give ("2026-12-23", "2026 Nov 5", "2026 Oct") becomes "23 December 2026".
// If a source gives only a month, we show only the month.
export function longDate(text) {
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) return text;
  const hasDay = /\d{4}-\d{2}-\d{2}|\d{4} \w+ \d{1,2}/.test(text);
  return date.toLocaleDateString('en-GB', {
    day: hasDay ? 'numeric' : undefined,
    month: 'long',
    year: 'numeric',
  });
}

// Turns RECRUITING into "Recruiting" and PHASE2 into "Phase 2".
export const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase().replaceAll('_', ' ');
export const phase = (p) =>
  p.replace('PHASE', 'Phase ').replace('EARLY_', 'Early ').replace('NA', 'No phase');
