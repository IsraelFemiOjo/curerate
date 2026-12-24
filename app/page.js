import Link from 'next/link';
import { ViewTransition } from 'react';
import { conditions } from '@/data/conditions';
import StatusChip from '@/components/StatusChip';

// The home page.
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Disease research and data for Nigeria</h1>
          <p>Find out if a disease can be cured and what research is happening now.</p>

        </div>
      </section>

      <section className="section" id="conditions">
        <div className="container">
          <h2>Conditions</h2>
          <div className="grid">
            {/* .map() repeats the card once for every condition in the data file */}
            {/* Only pages that are finished are listed */}
            {conditions.filter((c) => c.summary).map((c) => (
              // The card and the condition page header share a name, so tapping
              // the card makes it grow into the page instead of jumping.
              <ViewTransition key={c.slug} name={`card-${c.slug}`} share="morph" default="none">
                <Link href={`/conditions/${c.slug}`} className="card">
                  <ViewTransition name={`title-${c.slug}`} share="morph" default="none">
                    <h3>{c.name}</h3>
                  </ViewTransition>
                  <StatusChip status={c.status} />
                </Link>
              </ViewTransition>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
