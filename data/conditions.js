// All condition content lives here, separate from the page design.
// Later, the automatic update scripts will write this data for us.
// Every figure carries its source and the date we checked it.

export const conditions = [
  {
    slug: 'sickle-cell',
    name: 'Sickle cell disease',
    trialQuery: 'Sickle Cell Disease', // the search term sent to ClinicalTrials.gov
    status: 'treatable',
    summary:
      'Sickle cell disease is an inherited condition that affects red blood cells. A child is born with it when both parents pass on the sickle cell gene. It can cause pain, infections and damage to organs.',
    statusNote:
      'A bone marrow transplant from a matching donor can cure it. Gene therapies approved in the United States in December 2023 can also cure it in some people aged 12 and over. Most people with sickle cell disease manage it as a lifelong condition.',
    updated: '22 December 2026',
    figures: [
      {
        label: 'Babies born with it in Nigeria each year',
        value: 'About 150,000',
        source: 'allAfrica, citing WHO and partners (2026)',
        url: 'https://allafrica.com/stories/202610010085.html',
      },
      {
        label: 'Share of all affected births worldwide',
        value: 'About 1 in 3',
        source: 'allAfrica (2026)',
        url: 'https://allafrica.com/stories/202610010085.html',
      },
      {
        label: 'Deaths it contributes to worldwide each year',
        value: 'About 376,000',
        source: 'Global Burden of Disease, via allAfrica (2026)',
        url: 'https://allafrica.com/stories/202610010085.html',
      },
    ],
    help: {
      text: 'For symptoms, tests and treatment, see:',
      links: [
        { label: 'WHO', url: 'https://www.who.int/' },
        { label: 'NHS: Sickle cell disease', url: 'https://www.nhs.uk/conditions/sickle-cell-disease/' },
      ],
    },
    research: [
      {
        date: 'Dec 2023',
        title: 'Two gene therapies approved in the United States',
        text: 'Casgevy, the first approved CRISPR treatment, and Lyfgenia both work by changing the patient’s own stem cells.',
        url: 'https://www.nbcnews.com/health/health-news/fda-approves-cure-sickle-cell-disease-first-treatment-use-gene-editing-rcna127979',
      },
      {
        date: 'Before 2023',
        title: 'Bone marrow transplant was the only cure',
        text: 'It needs a matching donor and carries the risk of the body rejecting the new cells.',
        url: 'https://www.nbcnews.com/health/health-news/fda-approves-cure-sickle-cell-disease-first-treatment-use-gene-editing-rcna127979',
      },
    ],
    habits: [], // Filled from WHO and NHS guidelines in the next step.
  },
  { slug: 'malaria', name: 'Malaria', trialQuery: 'Malaria', status: null },
  { slug: 'lassa-fever', name: 'Lassa fever', trialQuery: 'Lassa Fever', status: null },
  { slug: 'hiv', name: 'HIV', trialQuery: 'HIV', status: null },
  { slug: 'hypertension', name: 'Hypertension', trialQuery: 'Hypertension', status: null },
];

export const statusLabels = {
  curable: 'Curable',
  treatable: 'Treatable',
  managed: 'Managed',
  'no-cure': 'No cure yet',
};

export function getCondition(slug) {
  return conditions.find((c) => c.slug === slug);
}
