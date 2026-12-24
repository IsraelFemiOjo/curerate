// fetch-papers.mjs
// Finds the newest research papers for each condition on PubMed
// and saves a short list per condition in data/papers/.
// GitHub runs this every day with the trial script. Run it yourself with: node scripts/fetch-papers.mjs

import { writeFile, mkdir } from 'node:fs/promises';
import { conditions } from '../data/conditions.js';

// PubMed is searched in two steps:
// "esearch" finds the ID numbers of matching papers,
// "esummary" turns those IDs into titles, journals and dates.
const BASE = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';

// PubMed allows 3 requests a second without a key, so we wait a little between requests.
const pause = () => new Promise((resolve) => setTimeout(resolve, 400));

async function getJson(path, params) {
  const url = new URL(`${BASE}/${path}`);
  for (const [key, value] of Object.entries({ ...params, retmode: 'json', tool: 'curerate' })) {
    url.searchParams.set(key, value);
  }
  await pause();
  const res = await fetch(url);
  if (!res.ok) throw new Error(`PubMed answered ${res.status} for ${path}`);
  return res.json();
}

// Step 1: search. "reldate: 365" means papers published in the last 365 days.
async function search(term, howMany) {
  const data = await getJson('esearch.fcgi', {
    db: 'pubmed',
    term,
    sort: 'pub_date', // newest first
    retmax: howMany,
    datetype: 'pdat',
    reldate: 365,
  });
  return {
    count: Number(data.esearchresult?.count ?? 0),
    ids: data.esearchresult?.idlist ?? [],
  };
}

// Step 2: get the details for a list of IDs.
async function details(ids) {
  if (ids.length === 0) return [];
  const data = await getJson('esummary.fcgi', { db: 'pubmed', id: ids.join(',') });
  return ids
    .map((id) => data.result?.[id])
    .filter(Boolean)
    .map((p) => ({
      id: p.uid,
      title: p.title,
      journal: p.fulljournalname || p.source,
      // epubdate is when the paper went online; pubdate can be a future print issue.
      date: p.epubdate || p.pubdate,
      url: `https://pubmed.ncbi.nlm.nih.gov/${p.uid}/`,
    }))
    // Newest first. Date.parse reads text like "2026 Nov 5" into a number we can compare.
    .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
}

// Step 3: for every condition, get the newest papers worldwide and the newest from Nigeria.
await mkdir('data/papers', { recursive: true });

for (const c of conditions) {
  if (!c.trialQuery) continue; // same search term as the trials
  // [Title/Abstract] keeps out papers that only mention the condition in passing.
  const topic = `${c.paperQuery ?? c.trialQuery}[Title/Abstract]`;
  const worldwide = await search(topic, 5);
  const nigeria = await search(`${topic} AND Nigeria[Title/Abstract]`, 5);

  const summary = {
    checked: new Date().toISOString().slice(0, 10),
    lastYear: worldwide.count,
    lastYearNigeria: nigeria.count,
    latest: await details(worldwide.ids),
    latestNigeria: await details(nigeria.ids),
  };

  await writeFile(`data/papers/${c.slug}.json`, JSON.stringify(summary, null, 2) + '\n');
  console.log(`${c.name}: ${summary.lastYear} papers in the last year, ${summary.lastYearNigeria} mention Nigeria`);
}
