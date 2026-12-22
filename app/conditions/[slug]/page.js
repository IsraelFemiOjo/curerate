import { conditions, getCondition } from '@/data/conditions';
import StatusChip from '@/components/StatusChip';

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

  // Conditions we haven't researched yet get a short holding page.
  if (!c.summary) {
    return (
      <section className="condition-head">
        <div className="container">
          <h1>{c.name}</h1>
          <StatusChip status={null} />
          <p className="quiet">This page is not ready yet.</p>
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

      {/* 5. Research trail */}
      <section className="section">
        <div className="container">
          <h2>Research and clinical trials</h2>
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
        </div>
      </section>

    </>
  );
}
