/**
 * Selected projects. Each entry powers three surfaces:
 *   1. the filterable row in the Projects section,
 *   2. its "Under the Hood" drawer panel (pre-rendered, no runtime HTML strings),
 *   3. one or more command-palette entries.
 */

export type ProjectCategoryId = 'fullstack-saas' | 'dev-tools' | 'mobile' | 'enterprise-banking';

export type ProjectCategory = {
  id: ProjectCategoryId | 'all';
  label: string;
};

export type ProjectLink = {
  label: string;
  url: string;
};

export type UnderTheHood = {
  title: string;
  subtitle: string;
  /** ASCII architecture sketch rendered inside a <pre>. */
  flow: string;
  wentWrong: string;
  howBuilt: string;
  results: string[];
  stack: string[];
  links: ProjectLink[];
};

export type Project = {
  id: string;
  name: string;
  category: ProjectCategoryId;
  /** Short form shown next to the name, e.g. "2026" or "2020–2021". */
  period: string;
  /** Row links; the first one is treated as the primary link. */
  links?: ProjectLink[];
  /** Plain-text stand-in for projects without a public URL. */
  note?: string;
  summary: string;
  stack: string[];
  underTheHood: UnderTheHood;
};

export const projectCategories: ProjectCategory[] = [
  { id: 'all', label: 'All' },
  { id: 'fullstack-saas', label: 'Full-Stack & SaaS' },
  { id: 'dev-tools', label: 'Developer Tools' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'enterprise-banking', label: 'Enterprise & Banking' },
];

export const projects: Project[] = [
  {
    id: 'geserin-ops',
    name: 'geserin-ops',
    category: 'fullstack-saas',
    period: '2026',
    links: [
      {
        label: 'github.com/dondonudon/geserin-ops',
        url: 'https://github.com/dondonudon/geserin-ops',
      },
    ],
    summary:
      'Unified search and ads dashboard consolidating Google Search Console, web analytics, and Google Ads into one schema—paired with an AI assistant that flags wasted ad spend and page-one keyword opportunities.',
    stack: ['TypeScript', 'Next.js', 'GSC & Ads APIs', 'AI Growth'],
    underTheHood: {
      title: 'geserin-ops — Search & Ads Dashboard',
      subtitle: 'Search Console + Web Analytics + Google Ads + AI Growth Assistant',
      flow: [
        '[Search Console API] ---+',
        '[Web Analytics]      ---+---> [Normalized Tables] ---> [Unified Dashboard]',
        '[Google Ads API]     ---+             |',
        '                                      v',
        '                                [AI Assistant]',
      ].join('\n'),
      wentWrong:
        'Checking Search Console, site analytics, and Google Ads in separate browser tabs—then exporting CSVs into spreadsheets just to find paid keywords that already ranked #1 organically.',
      howBuilt:
        'Built a scheduled ingestion pipeline that pulls Search Console, web analytics, and Google Ads metrics into one normalized schema, paired with an AI growth assistant grounded on the merged tables to answer plain-English spend and ranking questions.',
      results: [
        'Replaced weekly CSV exports across three separate dashboards with one daily view.',
        'Flags paid keywords where organic search already ranks #1–#2 so ad spend can be reallocated.',
      ],
      stack: [
        'TypeScript',
        'Next.js',
        'Google Search Console API',
        'Google Ads API',
        'AI Growth Assistant',
      ],
      links: [
        {
          label: 'GitHub: dondonudon/geserin-ops',
          url: 'https://github.com/dondonudon/geserin-ops',
        },
      ],
    },
  },
  {
    id: 'opencode-pr-pill',
    name: 'opencode-pr-pill',
    category: 'dev-tools',
    period: '2026',
    links: [
      {
        label: 'github.com/dondonudon/opencode-pr-pill',
        url: 'https://github.com/dondonudon/opencode-pr-pill',
      },
      { label: 'npm', url: 'https://www.npmjs.com/package/opencode-pr-pill' },
    ],
    summary:
      'Published npm ESM plugin (npm i opencode-pr-pill) displaying live GitHub pull request and CI check status directly inside terminal coding sessions without blocking keyboard input.',
    stack: ['TypeScript', 'Node.js', 'ESM', 'GitHub CLI'],
    underTheHood: {
      title: 'opencode-pr-pill — GitHub PR Status Pill',
      subtitle: 'Published npm ESM Package · @dondonudon',
      flow: [
        '[OpenCode Hook] ---> [In-Memory TTL Cache] ---> (instant pill render)',
        '                            |',
        '                    (background poll)',
        '                            v',
        '               [gh CLI / GitHub REST API]',
      ].join('\n'),
      wentWrong:
        'Running "gh pr view" synchronously on every terminal render blocks developer input for 400–900ms and quickly hits GitHub API rate limits.',
      howBuilt:
        'Wrote a zero-dependency Node.js ESM plugin that polls GitHub CLI in the background with an in-memory TTL cache and backoff, so the terminal status pill renders immediately without blocking keystrokes.',
      results: [
        'Zero input lag inside active terminal sessions while keeping PR and CI check status visible.',
        'Published on npm (npm i opencode-pr-pill) with zero external runtime dependencies.',
      ],
      stack: ['TypeScript', 'Node.js', 'ESM', 'GitHub CLI', 'npm'],
      links: [
        {
          label: 'GitHub: dondonudon/opencode-pr-pill',
          url: 'https://github.com/dondonudon/opencode-pr-pill',
        },
        { label: 'npm: opencode-pr-pill', url: 'https://www.npmjs.com/package/opencode-pr-pill' },
      ],
    },
  },
  {
    id: 'aloer',
    name: 'Aloer',
    category: 'fullstack-saas',
    period: '2026',
    links: [
      { label: 'aloer.id', url: 'https://aloer.id' },
      { label: 'github.com/dondonudon/aloer', url: 'https://github.com/dondonudon/aloer' },
    ],
    summary:
      'Point-of-sale, inventory management, and double-entry bookkeeping software built for small retail businesses so every checkout updates stock and balance sheets atomically.',
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma ORM'],
    underTheHood: {
      title: 'Aloer — POS & Double-Entry Bookkeeping',
      subtitle: 'Retail POS & Double-Entry Accounting · aloer.id',
      flow: [
        '[POS Checkout UI] ---> [Next.js Server Action]',
        '                              |',
        '                     [PostgreSQL Transaction]',
        '                        /                 \\',
        '      [Double-Entry Ledger]         [Stock Movement Log]',
      ].join('\n'),
      wentWrong:
        'Updating stock quantities and cash totals in separate API calls causes inventory drift when two cashiers check out concurrently—leaving store owners reconciling spreadsheets at night.',
      howBuilt:
        'Wrapped every sale inside a single PostgreSQL ACID transaction via Prisma ORM so stock deductions and double-entry ledger lines (Cash, Revenue, Inventory, COGS) commit together or roll back cleanly.',
      results: [
        'Balance sheet and net profit stay accurate after every checkout without manual bookkeeping.',
        'Supports multi-outlet retail inventory with clear audit trails.',
      ],
      stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma ORM', 'Double-Entry Accounting'],
      links: [
        { label: 'Live: aloer.id', url: 'https://aloer.id' },
        { label: 'GitHub: dondonudon/aloer', url: 'https://github.com/dondonudon/aloer' },
      ],
    },
  },
  {
    id: 'geserin',
    name: 'Geserin',
    category: 'fullstack-saas',
    period: '2026',
    links: [
      { label: 'geserin.com', url: 'https://geserin.com' },
      { label: 'github.com/dondonudon/geserin', url: 'https://github.com/dondonudon/geserin' },
    ],
    summary:
      'Static-first web platform for a Semarang moving and relocation service engineered with structured JSON-LD schema, technical SEO, and fast mobile quote flows.',
    stack: ['Next.js', 'Tailwind CSS', 'JSON-LD', 'Static Edge'],
    underTheHood: {
      title: 'Geserin — Moving & Relocation Platform',
      subtitle: 'Semarang Moving Service · geserin.com',
      flow: [
        '[Visitor / Search Bot] ---> [Static Edge HTML + JSON-LD]',
        '                                       |',
        '                           [Mobile Quote Funnel]',
      ].join('\n'),
      wentWrong:
        'Heavy client-side SPAs load slowly on cellular networks and hide local service details from search engine crawlers.',
      howBuilt:
        'Built a static-first Next.js and Tailwind CSS site with zero-shift mobile layouts, direct quote flows, and structured Schema.org JSON-LD markup for Semarang relocation queries.',
      results: [
        'Fast mobile page loads and clean local search indexing via structured JSON-LD.',
        'Feeds conversion and search metrics directly into geserin-ops.',
      ],
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'JSON-LD', 'Static Edge'],
      links: [
        { label: 'Live: geserin.com', url: 'https://geserin.com' },
        { label: 'GitHub: dondonudon/geserin', url: 'https://github.com/dondonudon/geserin' },
      ],
    },
  },
  {
    id: 'mizu-apps',
    name: 'Mizu Life & Mizu Mitra',
    category: 'mobile',
    period: '2020–2021',
    note: 'iOS & Android',
    summary:
      'Cross-platform Flutter and Firebase mobile apps connecting households with vetted on-demand service technicians via real-time job dispatch and shared booking models.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Live Order Sync'],
    underTheHood: {
      title: 'Mizu Life & Mizu Mitra — Home Service Apps',
      subtitle: 'Customer & Technician iOS/Android Apps',
      flow: [
        '[Mizu Life (Customer)] <== Firebase Live Sync ==> [Mizu Mitra (Technician)]',
        '          \\                                                       /',
        '           +--------> [Shared Dart Booking Models] <--------------+',
      ].join('\n'),
      wentWrong:
        'Maintaining separate native iOS and Android codebases while polling HTTP endpoints for booking updates slows feature delivery and leaves technician screens out of sync.',
      howBuilt:
        'Built both the customer app (Mizu Life) and technician app (Mizu Mitra) in Flutter and Dart using shared booking models and Firebase real-time listeners for live job dispatch.',
      results: [
        'Shipped and maintained both iOS and Android apps from shared Dart business logic.',
        'Real-time job status updates between customers and field technicians.',
      ],
      stack: ['Flutter', 'Dart', 'Firebase', 'Live Order Sync', 'iOS & Android'],
      links: [],
    },
  },
  {
    id: 'banking-ops',
    name: 'Internal Banking Operations Suite',
    category: 'enterprise-banking',
    period: '2017–2019',
    note: 'Internal Intranet',
    summary:
      'PHP and MySQL internal web applications for HR records, biometric branch attendance tracking, and daily operational reporting with role-based permissions and audit trails.',
    stack: ['PHP', 'MySQL', 'Role Access', 'Audit Logs'],
    underTheHood: {
      title: 'Internal Banking Operations Suite',
      subtitle: 'HR Records, Branch Attendance & Daily Reporting',
      flow: [
        '[Biometric Terminals] ---> [Log Parser] ---> [MySQL Database]',
        '                                                   |',
        '[Branch & HR Staff] <---- [Role-Based Portal & Daily Reports]',
      ].join('\n'),
      wentWrong:
        'Exporting biometric attendance logs manually and merging branch spreadsheets every day slowed HR payroll and made internal audits tedious.',
      howBuilt:
        'Built a centralized PHP and MySQL intranet web app that parses biometric attendance logs, enforces role-based access per branch, and generates daily operational reports with audit logs.',
      results: [
        'Replaced manual spreadsheet consolidation across branch offices with automated daily reports.',
        'Added role-based permissions and activity logs for internal compliance.',
      ],
      stack: ['PHP', 'MySQL', 'JavaScript', 'Role Access', 'Audit Logs'],
      links: [],
    },
  },
];

export function categoryLabel(id: ProjectCategoryId): string {
  return projectCategories.find((category) => category.id === id)?.label ?? id;
}

export function projectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}
