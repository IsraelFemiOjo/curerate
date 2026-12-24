import { conditions, getCondition } from '@/data/conditions';
import StatusChip from '@/components/StatusChip';
import Link from 'next/link';
import { ViewTransition } from 'react';
import Interactive from '@/components/Interactive';
import { getTrials, getPapers, longDate } from '@/lib/research';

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
              {trials.running.toLocaleString()} studies on {c.nameInSentence ?? c.name.toLowerCase()} are running
              now. <Link href={`/conditions/${c.slug}/research`}>See the studies</Link>
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <>
      {/* 1. Status header. It shares a name with the home page card, so the card grows into it. */}
      <section className="condition-head">
        <ViewTransition name={`card-${c.slug}`} share="morph" default="none">
          <div className="container head-card">
            <ViewTransition name={`title-${c.slug}`} share="morph" default="none">
              <h1>{c.name}</h1>
            </ViewTransition>
          <p>
            <StatusChip status={c.status} />{' '}
            <Link href="/about#status" className="quiet">
              What this means
            </Link>
          </p>
          <p>{c.summary}</p>
          </div>
        </ViewTransition>
      </section>

      {/* 2. Urgent signs, high on the page like the NHS */}
      <section className="section">
        <div className="container">
          <h2>When to get medical help</h2>
          <div className="urgent">
            <p>{c.urgent.intro}</p>
            <ul>
              {c.urgent.signs.map((sign) => (
                <li key={sign}>{sign}</li>
              ))}
            </ul>
            <p className="quiet">
              Based on <a href={c.urgent.source.url}>{c.urgent.source.label}</a> guidance.
            </p>
          </div>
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

      {/* 3. Is there a cure */}
      <section className="section">
        <div className="container">
          <h2>Treatment and cure</h2>
          <div className="note">
            <p>{c.statusNote}</p>
            <p className="quiet">
              Source:{' '}
              {[c.statusSource].flat().map((src, i) => (
                <span key={src.url}>
                  {i > 0 && ', '}
                  <a href={src.url}>{src.label}</a>
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* 4. More about it: how it spreads, prevention, daily habits, supporting someone */}
      {(c.sections ?? []).map((sec) => (
        <section className="section" key={sec.heading}>
          <div className="container">
            <h2>{sec.heading}</h2>
            {sec.text && <p>{sec.text}</p>}
            {sec.items && (
              <ul>
                {sec.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {sec.after && <p>{sec.after}</p>}
            {sec.interactive && <Interactive {...sec.interactive} />}
            <p className="quiet">
              Source:{' '}
              {[sec.source].flat().map((src, i) => (
                <span key={src.url}>
                  {i > 0 && ', '}
                  <a href={src.url}>{src.label}</a>
                </span>
              ))}
            </p>
          </div>
        </section>
      ))}

      {/* 5. Numbers */}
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

      {/* 5. Research: plain sentences here, full lists on the research page */}
      <section className="section">
        <div className="container">
          <h2>Research</h2>
          {trials && (
            <p>
              {trials.running.toLocaleString()} studies on {c.nameInSentence ?? c.name.toLowerCase()} are running
              now. Over the years, {trials.inNigeria.toLocaleString()} studies have included a
              site in Nigeria.
            </p>
          )}
          {papers && (
            <p>Researchers published {papers.lastYear.toLocaleString()} papers on it in the past year.</p>
          )}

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

          <p>
            <Link href={`/conditions/${c.slug}/research`}>See the studies and papers</Link>
          </p>
          {trials && (
            <p className="quiet">
              Figures from ClinicalTrials.gov and PubMed, checked {longDate(trials.checked)}.
            </p>
          )}
        </div>
      </section>
      {/* 6. Who wrote it and when: the JAMA trust checks */}
      <section className="section">
        <div className="container">
          <p className="quiet">
            Written by {c.author}.{' '}
            {c.reviewed
              ? `Reviewed by ${c.reviewed.by} on ${c.reviewed.date}.`
              : 'Not yet reviewed by a doctor.'}{' '}
            Page last updated: {c.updated}. <Link href="/about">About CureRate</Link>
          </p>
        </div>
      </section>
    </>
  );
}
