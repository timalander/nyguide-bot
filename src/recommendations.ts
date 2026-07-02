export type Resource = {
  title: string;
  url: string;
  description: string;
};

type Topic = {
  keywords: string[];
  resources: Resource[];
};

const general: Resource[] = [
  {
    title: 'NYC 311',
    url: 'https://portal.311.nyc.gov/',
    description: 'Official city services, rules, and service requests',
  },
  {
    title: 'ACCESS NYC',
    url: 'https://access.nyc.gov/',
    description: 'Screen for city, state, and federal benefits',
  },
];

const topics: Topic[] = [
  {
    keywords: ['apartment', 'lease', 'landlord', 'rent', 'tenant', 'housing'],
    resources: [
      {
        title: 'NYC Housing Preservation & Development',
        url: 'https://www.nyc.gov/site/hpd/services-and-information/tenants-rights-and-responsibilities.page',
        description: 'Official tenant rights and housing guidance',
      },
      {
        title: 'Housing Connect',
        url: 'https://housingconnect.nyc.gov/',
        description: 'NYC affordable-housing lotteries',
      },
    ],
  },
  {
    keywords: ['subway', 'bus', 'train', 'transit', 'commute', 'mta'],
    resources: [
      {
        title: 'MTA service status',
        url: 'https://new.mta.info/',
        description: 'Live subway, bus, and rail status from the MTA',
      },
      {
        title: 'MTA accessibility',
        url: 'https://new.mta.info/accessibility',
        description: 'Accessible stations, services, and elevator status',
      },
    ],
  },
  {
    keywords: ['job', 'career', 'work', 'resume', 'employment'],
    resources: [
      {
        title: 'Workforce1',
        url: 'https://www.nyc.gov/site/sbs/careers/virtual-wf1cc.page',
        description: 'Free NYC job-search and career services',
      },
      {
        title: 'NYC jobs',
        url: 'https://cityjobs.nyc.gov/',
        description: 'Official New York City government job listings',
      },
    ],
  },
  {
    keywords: ['food', 'hungry', 'pantry', 'snap', 'groceries'],
    resources: [
      {
        title: 'NYC food help',
        url: 'https://finder.nyc.gov/foodhelp/',
        description: 'Find nearby food pantries and community kitchens',
      },
      {
        title: 'ACCESS NYC food programs',
        url: 'https://access.nyc.gov/programs/',
        description: 'Check eligibility for SNAP and other assistance',
      },
    ],
  },
  {
    keywords: ['park', 'pool', 'recreation', 'playground', 'event'],
    resources: [
      {
        title: 'NYC Parks',
        url: 'https://www.nycgovparks.org/',
        description: 'Parks, facilities, programs, and events',
      },
      {
        title: 'NYC Events',
        url: 'https://www.nyc.gov/events/',
        description: 'Official citywide event calendar',
      },
    ],
  },
];

export function recommend(text: string): Resource[] {
  const normalized = text.toLowerCase();
  const match = topics.find((topic) =>
    topic.keywords.some((keyword) => normalized.includes(keyword)),
  );
  return match ? [...match.resources, ...general] : general;
}

export function formatComment(resources: Resource[]): string {
  const lines = resources.map(
    ({ title, url, description }) => `- [${title}](${url}) — ${description}`,
  );

  return [
    'Here are a few relevant NYC resources:',
    '',
    ...lines,
    '',
    '*I’m a community resource bot. A moderator requested this comment; I do not profile users or store post data.*',
  ].join('\n');
}
