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
    sections: [
      {
        heading: 'How it is passed on',
        text: 'Each parent passes on one of two genes. Someone with one sickle cell gene and one usual gene has sickle cell trait (genotype AS). They do not have the disease but can pass the gene on. If both parents have the trait, each child they have together has:',
        items: [
          '1 in 4 chance of sickle cell disease (SS)',
          '1 in 2 chance of sickle cell trait (AS)',
          '1 in 4 chance of neither (AA)',
        ],
        after: 'A blood test can show your genotype.',
        source: { label: 'CDC', url: 'https://www.cdc.gov/sickle-cell/sickle-cell-trait/index.html' },
      },
      {
        heading: 'Living with sickle cell disease',
        text: 'It affects people differently. Some have less pain or fewer crises than others, and between crises many people feel well. Regular check-ups matter because the condition raises the risk of stroke, eye problems and damage to the lungs, heart and kidneys.',
        source: { label: 'NHS', url: 'https://www.nhs.uk/conditions/sickle-cell-disease/' },
      },
      {
        heading: 'Things that help',
        items: [
          'Drink plenty of fluids.',
          'Avoid sudden changes in temperature, such as very cold water.',
          'Keep vaccinations up to date.',
          'Do gentle exercise, such as walking. Avoid very hard exercise.',
          'Try breathing exercises to relax.',
          'Do not drink alcohol or smoke. Both raise the risk of a serious lung problem called acute chest syndrome.',
        ],
        source: { label: 'NHS', url: 'https://www.nhs.uk/conditions/sickle-cell-disease/' },
      },
      {
        heading: 'Supporting someone with sickle cell disease',
        items: [
          'Ask them what living with it is like for them, and listen.',
          'When they are struggling, keep them company and do the things you normally enjoy together.',
          'Join them in healthy habits: drinking water, staying active, eating and sleeping well.',
          'Know the warning signs above, such as fever or bad pain, and help them get care quickly.',
        ],
        source: { label: 'Nemours KidsHealth', url: 'https://kidshealth.org/en/teens/sickle-cell-friend.html' },
      },
    ],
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
  {
    slug: 'malaria',
    name: 'Malaria',
    trialQuery: 'Malaria',
    status: 'curable',
    summary:
      'Malaria is caused by a parasite that spreads through the bite of infected mosquitoes. It usually starts with fever, headache and chills. In Africa, about 3 in 4 malaria deaths are in children under 5.',
    statusNote:
      'Malaria can be prevented and cured. It is treated with antimalarial medicines and needs treating quickly. Some people need care in hospital.',
    statusSource: [
      { label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/malaria' },
      { label: 'NHS', url: 'https://www.nhs.uk/conditions/malaria/' },
    ],
    author: 'Israel Femi Ojo',
    reviewed: null,
    updated: '24 December 2026',
    figures: [
      {
        label: 'Malaria cases worldwide in 2025',
        value: 'About 287 million',
        source: 'WHO, December 2026',
        url: 'https://www.who.int/news-room/fact-sheets/detail/malaria',
      },
      {
        label: 'Deaths from malaria worldwide in 2025',
        value: 'About 634,000',
        source: 'WHO, December 2026',
        url: 'https://www.who.int/news-room/fact-sheets/detail/malaria',
      },
      {
        label: 'Share of Africa’s malaria deaths that were in Nigeria',
        value: 'About 3 in 10',
        source: 'WHO, December 2026',
        url: 'https://www.who.int/news-room/fact-sheets/detail/malaria',
      },
    ],
    urgent: {
      intro: 'Call 112 or go to the nearest hospital emergency department straight away if someone with malaria has:',
      signs: [
        'extreme tiredness, confusion or is hard to wake',
        'more than one fit (seizure)',
        'trouble breathing',
        'dark or bloody pee',
        'yellow skin or eyes',
        'unusual bleeding',
      ],
      source: { label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/malaria' },
    },
    help: {
      text: 'For symptoms, tests and treatment, see:',
      links: [
        { label: 'WHO: Malaria', url: 'https://www.who.int/news-room/fact-sheets/detail/malaria' },
        { label: 'NHS: Malaria', url: 'https://www.nhs.uk/conditions/malaria/' },
      ],
    },
    sections: [
      {
        heading: 'How it spreads',
        text: 'Malaria spreads mainly through the bite of an infected mosquito. It does not usually pass from person to person. Rarely, a mother can pass it to her baby during pregnancy.',
        source: { label: 'NHS', url: 'https://www.nhs.uk/conditions/malaria/' },
      },
      {
        heading: 'How to prevent it',
        items: [
          'Sleep under an insecticide-treated mosquito net.',
          'After dusk, use insect repellent with DEET, IR3535 or Icaridin.',
          'Wear clothes that cover your arms and legs.',
          'Use window screens, coils or vaporisers.',
          'Ask at your health centre whether your child can get the malaria vaccine.',
        ],
        source: { label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/malaria' },
      },
    ],
    research: [
      {
        date: 'December 2024',
        title: 'Nigeria starts giving the malaria vaccine',
        text: 'The R21 vaccine was added to routine childhood vaccines in Kebbi and Bayelsa, the states with the highest malaria burden.',
        url: 'https://www.gavi.org/vaccineswork/nigerias-first-malaria-vaccine-roll-out-is-greeted-by-an-expectant-population',
      },
      {
        date: 'October 2023',
        title: 'WHO recommends a second vaccine, R21',
        text: 'It joined RTS,S as a vaccine recommended for children.',
        url: 'https://www.who.int/news-room/fact-sheets/detail/malaria',
      },
      {
        date: 'October 2021',
        title: 'WHO recommends the first malaria vaccine, RTS,S',
        text: 'Recommended for children in areas where malaria spreads at moderate to high levels.',
        url: 'https://www.who.int/news-room/fact-sheets/detail/malaria',
      },
    ],
    habits: [],
  },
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
