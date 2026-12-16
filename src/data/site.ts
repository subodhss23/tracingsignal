export type Capability = {
  id: number;
  title: string;
  sub: string;
  description: string;
  tags: string[];
  ai?: boolean;
};

export const capabilities: Capability[] = [
  {
    id: 1,
    title: 'Positioning',
    sub: 'Keep what deserves to endure.',
    description:
      'Category, narrative, offer, proof. We find the sharpest true thing about your business and rebuild the company around it.',
    tags: ['Strategy', 'Narrative', 'Naming', 'Go to market'],
  },
  {
    id: 2,
    title: 'Identity',
    sub: 'Sharpen what has lost its distinction.',
    description:
      'Wordmark, type, motion, voice. An expression built to hold its clarity in the feed, the product, the deck, and the decade.',
    tags: ['Brand systems', 'Art direction', 'Motion', 'Digital'],
  },
  {
    id: 3,
    title: 'Systems & Software',
    sub: 'Tools for the team. Systems for the customer.',
    description:
      'Internal tools, custom software, prototypes, web applications, API integrations, and legacy rewrites. We build for the team inside the business and the customers outside it. We add, integrate, redesign, or rewrite the systems that slow them down, so both sides move with less friction.',
    tags: [
      'Internal tools',
      'Custom software',
      'Prototypes',
      'Web applications',
      'API integrations',
      'Legacy rewrites',
    ],
  },
  {
    id: 4,
    title: 'Data & Automation',
    sub: 'Turn operations into intelligence.',
    description:
      'We collect, structure, and analyze the data that answers the questions that matter. Then we automate the manual work around it with dashboards, pipelines, integrations, and workflows that save resources and create an edge.',
    tags: ['Analytics', 'Data pipelines', 'Automation', 'Workflows', 'Dashboards'],
  },
  {
    id: 5,
    title: 'AI Native',
    sub: '2× output. 1/2 the cost.',
    description:
      'We embed AI agents and models into the operation for continuous execution, lower cost, and sharper decisions. 2× the capacity at 1/2 the cost, without adding headcount. Infrastructure, not demos.',
    tags: ['AI agents', 'Models', 'Retrieval', 'Continuous operations', 'Cost reduction'],
    ai: true,
  },
];

export const tickerItems = [
  'The next era belongs to those who build for it.',
  'Identity is only one dimension of evolution.',
  'Modernization is a strategic imperative.',
  'Technology. Automation. Data. AI.',
  'Precision. Velocity. Advantage.',
  'A category of one.',
  'Your ambition. Our conviction.',
  'California, everywhere else.',
];

export type Step = {
  num: string;
  title: string;
  description: string;
  meta: string;
};

export const steps: Step[] = [
  {
    num: '01',
    title: 'Find the gap',
    description:
      'One week inside the business. We map the pain points, the gaps, and the decisions that matter before we build anything.',
    meta: 'Week 01',
  },
  {
    num: '02',
    title: 'Build the prototype',
    description:
      'A fully functional prototype, not a deck. The core system, the interface, and the first usable version.',
    meta: 'Week 02',
  },
  {
    num: '03',
    title: 'Prove the solve',
    description:
      'We put it in front of real users and measure whether it solves the problem. If it does not, we change the system, not the story.',
    meta: 'Week 03',
  },
  {
    num: '04',
    title: 'Go to production',
    description:
      'Running on a production server, integrated into the operation, monitored, and ready for daily use.',
    meta: 'Week 04',
  },
];
