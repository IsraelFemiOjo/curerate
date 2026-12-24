// All condition content lives here, separate from the page design.
// Later, the automatic update scripts will write this data for us.
// Every figure carries its source and the date we checked it.

export const conditions = [
  {
    slug: 'sickle-cell',
    name: 'Sickle cell disease',
    trialQuery: 'Sickle Cell Disease', // the search term sent to ClinicalTrials.gov
    paperQuery: 'sickle cell', // PubMed search: also catches papers that say "sickle cell anaemia"
    status: 'treatable',
    summary:
      'Sickle cell disease is an inherited condition that affects red blood cells. A child is born with it when both parents pass on the sickle cell gene. It can cause pain, infections and damage to organs.',
    statusNote:
      'Most people with sickle cell disease manage it as a lifelong condition with medicine and regular care. A bone marrow transplant (new blood-making cells from a matching donor) can cure it, but it needs a matching donor. In December 2023, the United States approved two gene therapies for people aged 12 and over who have repeated pain crises.',
    statusSource: {
      label: 'FDA, December 2023',
      url: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease',
    },
    author: 'Israel Femi Ojo',
    reviewed: null, // name and date of the doctor who reviews this page, once they have
    updated: '24 December 2026',
    figures: [
      {
        label: 'Babies born with sickle cell anaemia in Nigeria each year',
        value: 'About 150,000',
        source: 'Lancet Haematology study, 2020',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7322555/',
      },
      {
        label: 'Babies born with it worldwide in 2021',
        value: 'About 515,000',
        source: 'Global Burden of Disease study, 2023',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37331373/',
      },
      {
        label: 'Deaths it contributed to worldwide in 2021',
        value: 'About 376,000',
        source: 'Global Burden of Disease study, 2023',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37331373/',
      },
    ],
    urgent: {
      intro:
        'Call 112 or go to the nearest hospital emergency department straight away if someone with sickle cell disease has:',
      signs: [
        'severe pain, trouble breathing or is being sick',
        'a high temperature',
        'a painful erection, or one that will not go away',
      ],
      source: { label: 'NHS', url: 'https://www.nhs.uk/conditions/sickle-cell-disease/' },
    },
    help: {
      text: 'For symptoms, tests and treatment, see:',
      links: [
        { label: 'WHO: Sickle cell disease', url: 'https://www.who.int/news-room/fact-sheets/detail/sickle-cell-disease' },
        { label: 'NHS: Sickle cell disease', url: 'https://www.nhs.uk/conditions/sickle-cell-disease/' },
      ],
    },
    research: [
      {
        date: 'December 2023',
        title: 'Two gene therapies approved in the United States',
        text: 'Casgevy and Lyfgenia change a patient’s own blood-making cells so they make healthier red blood cells. They are approved for people aged 12 and over with repeated pain crises.',
        url: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease',
      },
      {
        date: 'Before 2023',
        title: 'A bone marrow transplant was the only cure',
        text: 'It needs a matching donor, and the body can reject the new cells.',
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
