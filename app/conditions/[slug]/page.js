import { conditions, getCondition } from '@/data/conditions';
import StatusChip from '@/components/StatusChip';
import { readFile } from 'node:fs/promises';

// Reads the trial summary the daily script saved. Returns null if there isn't one yet.
async function getTrials(slug) {
  try {
    return JSON.parse(await readFile(`data/trials/${slug}.json`, 'utf8'));
  } catch {
    return null;
  }
}

// Same idea for the research papers the PubMed script saved.
async function getPapers(slug) {
  try {
    return JSON.parse(await readFile(`data/papers/${slug}.json`, 'utf8'));
  } catch {
    return null;
  }
}

// Turns RECRUITING into "Recruiting" and PHASE2 into "Phase 2".
const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase().replaceAll('_', ' ');
const phase = (p) => p.replace('PHASE', 'Phase ').replace('EARLY_', 'Early ').replace('NA', 'No phase');

// [slug] in the folder name means one template makes a page per condition:
// /conditions/sickle-cell, /conditions/malaria, and so on.

// Tells Next.js which pages to build ahead of time.
export function generateStaticParams() {
  return conditions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCondition(slug);
  return { title: `${c.name} | CureRate` };
}

export default async function ConditionPage({ params }) {
  const { slug } = await params;
  const c = getCondition(slug);
  const trials = await getTrials(slug);
  const papers = await getPapers(slug);

  // Conditions we haven't researched yet get a short holding page.
  if (!c.summary) {
    return (
      <section className="condition-head">
        <div className="container">
          <h1>{c.name}</h1>
          <StatusChip status={null} />
          <p className="quiet">This page is not ready yet.</p>
          {trials && (
            <p>
              {trials.total.toLocaleString()} clinical trials registered,{' '}
              {trials.running.toLocaleString()} running now. From ClinicalTrials.gov, last
              checked {trials.checked}.
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <>
      {/* 1. Status header */}
      <section className="condition-head">
        <div className="container">
          <h1>{c.name}</h1>
          <StatusChip status={c.status} />
          <p>{c.summary}</p>
          <p className="updated">Page last updated: {c.updated}</p>
        </div>
      </section>

      {/* 2. Is there a cure */}
      <section className="section">
        <div className="container">
          <h2>Treatment and cure</h2>
          <div className="note">{c.statusNote}</div>
        </div>
      </section>

      {/* 3. Numbers */}
      <section className="section">
        <div className="container">
          <h2>Numbers</h2>
          <div className="grid">
            {c.figures.map((f) => (
              <div key={f.label} className="card">
                <div className="figure-value">{f.value}</div>
                <p>{f.label}</p>
                <a className="quiet" href={f.url}>
                  {f.source}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Signs and help: we link out instead of writing our own advice */}
      <section className="section">
        <div className="container">
          <h2>Symptoms and when to get medical help</h2>
          <p>{c.help.text}</p>
          <ul>
            {c.help.links.map((l) => (
              <li key={l.url}>
                <a href={l.url}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Live trial data from ClinicalTrials.gov, refreshed daily */}
      {trials && (
        <section className="section">
          <div className="container">
            <h2>Clinical trials</h2>
            <p className="quiet">
              From ClinicalTrials.gov. Last checked {trials.checked}.
            </p>
            <div className="grid">
              <div className="card">
                <div className="figure-value">{trials.total.toLocaleString()}</div>
                <p>Trials registered</p>
              </div>
              <div className="card">
                <div className="figure-value">{trials.running.toLocaleString()}</div>
                <p>Running now</p>
              </div>
              <div className="card">
                <div className="figure-value">{trials.stopped.toLocaleString()}</div>
                <p>Stopped early</p>
              </div>
              <div className="card">
                <div className="figure-value">{trials.inNigeria.toLocaleString()}</div>
                <p>With a site in Nigeria</p>
              </div>
            </div>

            <h3 className="subhead">Recently updated trials</h3>
            <ul className="trial-list">
              {trials.latestRunning.map((t) => (
                <li key={t.id}>
                  <a href={t.url}>{t.title}</a>
                  <div className="quiet">
                    {nice(t.status)}
                    {t.phases.length > 0 && ` · ${t.phases.map(phase).join(', ')}`}
                    {t.lastUpdate && ` · Updated ${t.lastUpdate}`}
                  </div>
                </li>
              ))}
            </ul>

            {trials.latestStopped.length > 0 && (
              <>
                <h3 className="subhead">Trials that stopped, and why</h3>
                <ul className="trial-list">
                  {trials.latestStopped.map((t) => (
                    <li key={t.id}>
                      <a href={t.url}>{t.title}</a>
                      <div className="quiet">
                        {nice(t.status)}: {t.whyStopped}
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      )}

      {/* 5. Research trail */}
      <section className="section">
        <div className="container">
          <h2>Research</h2>
          <ul className="timeline">
            {c.research.map((r) => (
              <li key={r.title}>
                <div className="date">{r.date}</div>
                <strong>{r.title}</strong>
                <p className="quiet">
                  {r.text} <a href={r.url}>Source</a>
                </p>
              </li>
            ))}
          </ul>

          {/* Newest papers from PubMed, refreshed daily */}
          {papers && (
            <>
              <h3 className="subhead">Newest papers</h3>
              <p className="quiet">
                {papers.lastYear.toLocaleString()} papers published in the last year,{' '}
                {papers.lastYearNigeria.toLocaleString()} of them mention Nigeria. From PubMed,
                last checked {papers.checked}.
              </p>
              <ul className="trial-list">
                {papers.latest.map((p) => (
                  <li key={p.id}>
                    <a href={p.url}>{p.title}</a>
                    <div className="quiet">
                      {p.journal} · {p.date}
                    </div>
                  </li>
                ))}
              </ul>
              {papers.latestNigeria.length > 0 && (
                <>
                  <h3 className="subhead">Newest papers from Nigeria</h3>
              <ul className="trial-list">
                {papers.latestNigeria.map((p) => (
                  <li key={p.id}>
                    <a href={p.url}>{p.title}</a>
                    <div className="quiet">
                      {p.journal} · {p.date}
                    </div>
                  </li>
                ))}
              </ul>
                </>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
