export type StackColumn = {
  title: string;
  items: string[];
};

export const stackColumns: StackColumn[] = [
  {
    title: 'Frontend & Mobile',
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'Vue.js',
      'Tailwind CSS',
      'React Native',
      'Flutter & Dart',
    ],
  },
  {
    title: 'Backend & Data',
    items: [
      'Node.js',
      'PHP',
      'Laravel',
      'CodeIgniter',
      'Golang',
      'PostgreSQL',
      'MySQL',
      'Prisma ORM',
      'Firebase',
    ],
  },
  {
    title: 'Cloud & DevOps',
    items: ['Docker', 'Google Cloud (GCP)', 'Vercel', 'Caddy', 'Linux', 'Git & CI/CD'],
  },
  {
    title: 'Growth & Analytics',
    items: [
      'Search Console API',
      'Google Ads API',
      'JSON-LD Schema',
      'Technical SEO',
      'Core Web Vitals',
    ],
  },
];
