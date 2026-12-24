import Link from 'next/link';
import { conditions, getCondition } from '@/data/conditions';
import { getTrials, getPapers, longDate, nice, phase } from '@/lib/research';

// The detailed research page, for students and researchers.
// Lives at /conditions/sickle-cell/research and so on.

export function generateStaticParams() {
  return conditions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: `${getCondition(slug).name} research | CureRate` };
}

// One reusable list for trials and papers.
function ItemList({ items, detail }) {
  return (
    <ul className="trial-list">
      {items.map((item) => (
        <li key={item.id}>
          <a href={item.url}>{item.title}</a>
          <div className="quiet">{detail(item)}</div>
        </li>
      ))}
    </ul>
  );
}

export default async function ResearchPage({ params }) {
  const { slug } = await params;
  const c = getCondition(slug);
  const trials = await getTrials(slug);
  const papers = await getPapers(slug);

  return (
    <section className="condition-head">
      <div className="container">
        <p>
          <Link href={`/conditions/${c.slug}`}>{c.name}</Link>
        </p>
        <h1>{c.name} research</h1>
        <p className="quiet">
          For students and researchers. Titles are as the researchers wrote them.
        </p>

        {trials && (
          <>
            <h2 className="subhead">Studies running now</h2>
            <p>
              {trials.running.toLocaleString()} running, out of {trials.total.toLocaleString()}{' '}
              registered. The most recently updated:
            </p>
            <ItemList
              items={trials.latestRunning}
              detail={(t) =>
                [nice(t.status), t.phases.map(phase).join(', '), t.lastUpdate && `Updated ${longDate(t.lastUpdate)}`]
                  .filter(Boolean)
                  .join(' · ')
              }
            />

            {trials.latestStopped.length > 0 && (
              <>
                <h2 className="subhead">Studies that stopped early</h2>
                <p>{trials.stopped.toLocaleString()} studies stopped before they finished. The reasons given for the latest ones:</p>
                <ItemList items={trials.latestStopped} detail={(t) => t.whyStopped} />
              </>
            )}
          </>
        )}

        {papers && (
          <>
            <h2 className="subhead">Newest papers</h2>
            <p>{papers.lastYear.toLocaleString()} papers in the past year.</p>
            <ItemList items={papers.latest} detail={(p) => `${p.journal} · ${longDate(p.date)}`} />

            {papers.latestNigeria.length > 0 && (
              <>
                <h2 className="subhead">Newest papers that mention Nigeria</h2>
                <p>{papers.lastYearNigeria.toLocaleString()} papers in the past year.</p>
                <ItemList items={papers.latestNigeria} detail={(p) => `${p.journal} · ${longDate(p.date)}`} />
              </>
            )}
          </>
        )}

        {trials && (
          <p className="quiet">
            From <a href="https://clinicaltrials.gov">ClinicalTrials.gov</a> and{' '}
            <a href="https://pubmed.ncbi.nlm.nih.gov">PubMed</a>, checked {longDate(trials.checked)}.
          </p>
        )}
      </div>
    </section>
  );
}
