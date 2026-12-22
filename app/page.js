import Link from 'next/link';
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

          {/* A form, like the ones you built. The search logic comes in a later step. */}
          <form className="search" action="#">
            <input
              type="search"
              placeholder="Search for a condition"
              aria-label="Search for a condition"
            />
            <button type="submit">Search</button>
          </form>

          <div className="chips">
            <Link className="chip-link" href="/conditions/sickle-cell">
              Sickle cell
            </Link>
            <Link className="chip-link" href="/conditions/malaria">
              Malaria
            </Link>
            <Link className="chip-link" href="/conditions/hypertension">
              Hypertension
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="conditions">
        <div className="container">
          <h2>Conditions</h2>
          <div className="grid">
            {/* .map() repeats the card once for every condition in the data file */}
            {conditions.map((c) => (
              <Link key={c.slug} href={`/conditions/${c.slug}`} className="card">
                <h3>{c.name}</h3>
                <StatusChip status={c.status} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
