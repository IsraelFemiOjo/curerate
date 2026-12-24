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
      'Most people with sickle cell disease have it for life. They keep it under control with medicine and regular care. A bone marrow transplant can cure it. This gives the person new blood-making cells from a donor whose cells match theirs. In December 2023, the United States approved 2 gene therapies. They are for people aged 12 and over who keep having pain crises.',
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
        'Call 112 or go to the nearest hospital now if someone with sickle cell disease has:',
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
        after: 'A blood test can show your genotype. Pick two parents below to see the chances for their children.',
        interactive: { kind: 'genotype' },
        source: { label: 'CDC', url: 'https://www.cdc.gov/sickle-cell/sickle-cell-trait/index.html' },
      },
      {
        heading: 'Living with sickle cell disease',
        text: 'It affects people in different ways. Some have less pain or fewer crises than others. Between crises, many people feel well. Regular check-ups are important. The disease makes a stroke, eye problems and damage to the lungs, heart and kidneys more likely.',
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
        text: 'Casgevy and Lyfgenia change a person’s own blood-making cells. The cells then make healthier red blood cells. They are for people aged 12 and over who keep having pain crises.',
        url: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease',
      },
      {
        date: 'Before 2023',
        title: 'A bone marrow transplant was the only cure',
        text: 'It needs a donor whose cells match. The body can also reject the new cells.',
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
      'Malaria can be prevented and cured. It is treated with malaria medicines, and it needs treating quickly. Some people need care in hospital.',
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
      intro: 'Call 112 or go to the nearest hospital now if someone with malaria has:',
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
        after: 'Treated nets almost halve bouts of malaria. In the trials, there were about 178 bouts for every 1,000 people without nets, and about 96 with treated nets.',
        interactive: { kind: 'nets', without: 178, withNets: 96 },
        source: [
          { label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/malaria' },
          { label: 'Cochrane review, 2018', url: 'https://www.cochrane.org/CD000363/INFECTN_insecticide-treated-nets-preventing-malaria' },
        ],
      },
    ],
    research: [
      {
        date: 'December 2024',
        title: 'Nigeria starts giving the malaria vaccine',
        text: 'Children in Kebbi and Bayelsa can now get the R21 vaccine with their other baby vaccines. These 2 states have the most malaria in Nigeria.',
        url: 'https://www.gavi.org/vaccineswork/nigerias-first-malaria-vaccine-roll-out-is-greeted-by-an-expectant-population',
      },
      {
        date: 'October 2023',
        title: 'WHO recommends a second vaccine, R21',
        text: 'It is the second vaccine WHO recommends for children.',
        url: 'https://www.who.int/news-room/fact-sheets/detail/malaria',
      },
      {
        date: 'October 2021',
        title: 'WHO recommends the first malaria vaccine, RTS,S',
        text: 'It is for children in places where malaria is common.',
        url: 'https://www.who.int/news-room/fact-sheets/detail/malaria',
      },
    ],
    habits: [],
  },
  {
    slug: 'lassa-fever',
    name: 'Lassa fever',
    nameInSentence: 'Lassa fever',
    trialQuery: 'Lassa Fever',
    status: 'no-cure',
    summary:
      'Lassa fever is caused by a virus. People mostly catch it from food or things in the home that rats have soiled with their pee or poo. About 8 in 10 people who catch it have mild symptoms or none.',
    statusNote:
      'There is no medicine yet that is proven to kill the Lassa virus. Early care in hospital, such as fluids and treating symptoms, helps more people survive. A medicine called ribavirin is often used, but it is not clear how well it works. There is no vaccine yet.',
    statusSource: [{ label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever' }],
    author: 'Israel Femi Ojo',
    reviewed: null,
    updated: '24 December 2026',
    figures: [
      {
        label: 'Confirmed cases in Nigeria that died in 2026',
        value: 'About 1 in 5',
        source: 'NCDC, week 50 report',
        url: 'https://ncdc.gov.ng/themes/common/files/sitreps/27bdd4c49b196b7937595fd642e0e46d.pdf',
      },
      {
        label: 'Cases that were in Ondo, Bauchi, Taraba, Edo and Benue',
        value: 'Almost 9 in 10',
        source: 'NCDC, week 50 report',
        url: 'https://ncdc.gov.ng/themes/common/files/sitreps/27bdd4c49b196b7937595fd642e0e46d.pdf',
      },
    ],
    urgent: {
      intro: 'Call 112 or go to the nearest hospital now if someone who may have Lassa fever has:',
      signs: [
        'bleeding from the mouth, nose or other parts of the body',
        'a swollen face',
        'trouble breathing',
        'fits (seizures)',
        'confusion, or is hard to wake',
      ],
      source: { label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever' },
    },
    help: {
      text: 'For symptoms, tests and treatment, see:',
      links: [{ label: 'WHO: Lassa fever', url: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever' }],
    },
    sections: [
      {
        heading: 'Lassa fever in Nigeria in 2026',
        text: 'Each dot is one confirmed case in Nigeria this year, up to 6 December. The dark dots are the people who died.',
        interactive: { kind: 'deaths', cases: 1294, deaths: 288 },
        source: { label: 'NCDC, week 50 report', url: 'https://ncdc.gov.ng/themes/common/files/sitreps/27bdd4c49b196b7937595fd642e0e46d.pdf' },
      },
      {
        heading: 'Get care early',
        text: 'Care in hospital that starts early helps more people survive. In Nigeria, many people reach care late, and the NCDC says this is one reason more people are dying.',
        source: [
          { label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever' },
          { label: 'NCDC', url: 'https://ncdc.gov.ng/themes/common/files/sitreps/27bdd4c49b196b7937595fd642e0e46d.pdf' },
        ],
      },
      {
        heading: 'Symptoms',
        text: 'Symptoms start 2 to 21 days after catching the virus. They come on slowly, starting with:',
        items: ['a fever', 'weakness', 'a headache'],
        after: 'Later, a person may have a sore throat, muscle pain, chest pain, tummy pain, a cough, diarrhoea, or feel or be sick.',
        source: { label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever' },
      },
      {
        heading: 'How it spreads',
        text: 'The virus lives in a type of rat called Mastomys. The rats do not get ill. People catch it from:',
        items: [
          'food or household things soiled by the rats’ pee or poo',
          'touching the rats',
          'the blood, pee, poo or other body fluids of a sick person',
        ],
        after: 'Spread between people is much less common. It mostly happens in hospitals, for example through reused needles. Lassa fever does not spread through the air.',
        source: { label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever' },
      },
      {
        heading: 'After Lassa fever',
        text: 'Recovery can take a long time. Up to 1 in 4 people who recover suddenly lose some hearing. This is usually for good. Lassa fever is very dangerous in late pregnancy, for both the mother and the baby.',
        source: { label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever' },
      },
      {
        heading: 'How to prevent it',
        items: [
          'Store grain and food in containers rats cannot get into.',
          'Keep your home clean.',
          'Throw rubbish away far from the house.',
          'Cook food well.',
          'If you care for someone who is ill, avoid touching their blood and body fluids.',
        ],
        source: { label: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever' },
      },
    ],
    research: [
      {
        date: 'December 2024',
        title: 'Still no approved medicine or vaccine',
        text: 'Several vaccines and medicines are being tested. WHO says people with Lassa fever should ideally take part in clinical trials of treatments.',
        url: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever',
      },
      {
        date: '1969',
        title: 'The virus is first found in Nigeria',
        text: 'Scientists first found the Lassa virus in Nigeria in 1969.',
        url: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever',
      },
    ],
    habits: [],
  },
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
