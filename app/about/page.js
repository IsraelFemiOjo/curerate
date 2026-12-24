import { statusLabels } from '@/data/conditions';

export const metadata = { title: 'About | CureRate' };

// Who runs the site, where the information comes from and what the labels mean.
// These answer the JAMA checks for health websites: authorship, sources, dates and ownership.
export default function About() {
  return (
    <section className="condition-head">
      <div className="container">
        <h1>About CureRate</h1>
        <p>
          CureRate brings together research on diseases that affect people in Nigeria: whether
          there is a cure, how common they are and what studies are running.
        </p>

        <h2 className="subhead">Who runs it</h2>
        <p>
          CureRate is a personal project by Israel Femi Ojo, who has a degree in microbiology. It
          has no funding, no advertising and no sponsors. Pages are not yet reviewed by a doctor.
          Each page says who wrote it and whether it has been reviewed.
        </p>

        <h2 className="subhead">Where the information comes from</h2>
        <ul>
          <li>Facts and figures come from health bodies such as WHO and the NHS, and from published research. Each one links to its source.</li>
          <li>Study numbers come from ClinicalTrials.gov and are checked every day.</li>
          <li>Research papers come from PubMed and are checked every day.</li>
        </ul>

        <h2 className="subhead" id="status">What the labels mean</h2>
        <ul>
          <li><strong>{statusLabels.curable}:</strong> a treatment can remove the disease for most people who get it.</li>
          <li><strong>{statusLabels.treatable}:</strong> a cure exists for some people, but most people manage the disease with ongoing care.</li>
          <li><strong>{statusLabels.managed}:</strong> there is no cure, but treatment controls the disease.</li>
          <li><strong>{statusLabels['no-cure']}:</strong> there is no cure and treatment can only ease symptoms.</li>
        </ul>

        <h2 className="subhead">Found a mistake?</h2>
        <p>
          Report it on <a href="https://github.com/IsraelFemiOjo/curerate/issues">GitHub</a>.
        </p>
      </div>
    </section>
  );
}
