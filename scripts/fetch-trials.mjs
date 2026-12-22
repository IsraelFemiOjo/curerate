// fetch-trials.mjs
// Downloads every clinical trial for each condition from ClinicalTrials.gov
// and saves a small summary file per condition in data/trials/.
// GitHub runs this every day. Run it yourself with: node scripts/fetch-trials.mjs

import { writeFile, mkdir } from 'node:fs/promises';
import { conditions } from '../data/conditions.js';

const API = 'https://clinicaltrials.gov/api/v2/studies';

// Statuses grouped the way a reader thinks about them.
const RUNNING = ['RECRUITING', 'NOT_YET_RECRUITING', 'ACTIVE_NOT_RECRUITING', 'ENROLLING_BY_INVITATION'];
const STOPPED = ['TERMINATED', 'WITHDRAWN', 'SUSPENDED'];

// Step 1: ask the API for one page of trials at a time.
// The API sends up to 1000 trials per page, plus a token that unlocks the next page.
async function fetchAllTrials(query) {
  const trials = [];
  let pageToken = null;

  do {
    const url = new URL(API);
    url.searchParams.set('query.cond', query);
    url.searchParams.set('pageSize', '1000');
    url.searchParams.set('format', 'json');
    if (pageToken) url.searchParams.set('pageToken', pageToken);

    const res = await fetch(url);
    if (!res.ok) throw new Error(`ClinicalTrials.gov answered ${res.status} for "${query}"`);
    const data = await res.json();

    trials.push(...(data.studies ?? []));
    pageToken = data.nextPageToken ?? null;
  } while (pageToken);

  return trials;
}

// Step 2: keep only the fields the site shows.
// "?." means: if this part is missing, give undefined instead of crashing.
function simplify(study) {
  const p = study.protocolSection ?? {};
  const status = p.statusModule ?? {};
  const countries = (p.contactsLocationsModule?.locations ?? []).map((l) => l.country);

  return {
    id: p.identificationModule?.nctId,
    title: p.identificationModule?.briefTitle,
    status: status.overallStatus,
    whyStopped: status.whyStopped ?? null,
    phases: p.designModule?.phases ?? [],
    started: status.startDateStruct?.date ?? null,
    lastUpdate: status.lastUpdatePostDateStruct?.date ?? null,
    inNigeria: countries.includes('Nigeria'),
    url: `https://clinicaltrials.gov/study/${p.identificationModule?.nctId}`,
  };
}

// Step 3: turn hundreds of trials into the numbers and short lists a page needs.
function summarise(trials) {
  const newestFirst = (a, b) => (b.lastUpdate ?? '').localeCompare(a.lastUpdate ?? '');

  return {
    checked: new Date().toISOString().slice(0, 10),
    total: trials.length,
    running: trials.filter((t) => RUNNING.includes(t.status)).length,
    completed: trials.filter((t) => t.status === 'COMPLETED').length,
    stopped: trials.filter((t) => STOPPED.includes(t.status)).length,
    inNigeria: trials.filter((t) => t.inNigeria).length,
    latestRunning: trials.filter((t) => RUNNING.includes(t.status)).sort(newestFirst).slice(0, 5),
    latestStopped: trials
      .filter((t) => STOPPED.includes(t.status) && t.whyStopped)
      .sort(newestFirst)
      .slice(0, 5),
  };
}

// Step 4: run steps 1 to 3 for every condition that has a search term, and save the file.
await mkdir('data/trials', { recursive: true });

for (const c of conditions) {
  if (!c.trialQuery) continue;
  const raw = await fetchAllTrials(c.trialQuery);
  const summary = summarise(raw.map(simplify));
  await writeFile(`data/trials/${c.slug}.json`, JSON.stringify(summary, null, 2) + '\n');
  console.log(`${c.name}: ${summary.total} trials, ${summary.running} running`);
}
