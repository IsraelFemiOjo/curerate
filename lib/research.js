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

// "2026-12-23" becomes "23 December 2026".
export const longDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// Turns RECRUITING into "Recruiting" and PHASE2 into "Phase 2".
export const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase().replaceAll('_', ' ');
export const phase = (p) =>
  p.replace('PHASE', 'Phase ').replace('EARLY_', 'Early ').replace('NA', 'No phase');
