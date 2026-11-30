/**
 * Single source of truth for identity, contact details and the site origin.
 * Everything else in the site reads from here.
 */

/**
 * Page-level metadata. The production origin lives only in `astro.config.mjs`
 * (`site`), which drives canonical URLs, Open Graph URLs, robots.txt and the
 * sitemap.
 */
export const site = {
  title: 'Prasetyo Alvianto — Senior Frontend & Full-Stack Engineer',
  description:
    'Personal engineering portfolio of Prasetyo Eko Alvianto (Prasetyo Alvianto), Senior Frontend & Full-Stack Engineer based in Semarang, Indonesia.',
} as const;

export const profile = {
  name: 'Prasetyo Alvianto',
  legalName: 'Prasetyo Eko Alvianto',
  initials: 'PA',
  role: 'Senior Frontend & Full-Stack Engineer',
  location: 'Semarang, Indonesia',
  availability: 'Open to Senior / Tech Lead Roles',
  email: 'alvianto.prasetyo@live.com',
  employer: 'PT Accenture Indonesia',
  languages: ['Indonesian', 'English'],
  railNote:
    'I build fast, maintainable web and mobile products with clean TypeScript and predictable state. Currently leading frontend delivery for enterprise ad platforms while shipping indie SaaS and CLI tools on the side.',
  links: {
    github: { label: '@dondonudon', url: 'https://github.com/dondonudon' },
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/prasetyo-alvianto-75262970/',
    },
  },
} as const;

export const overview = {
  eyebrow: '01 · Overview',
  heading: 'Frontend architecture, full-stack systems, and developer tools.',
  body: "I'm a frontend-focused full-stack engineer with over 10 years of experience building web applications, cross-platform mobile apps, and developer tools. Today I lead frontend architecture and feature delivery for enterprise advertising platforms at PT Accenture Indonesia, and spend my evenings building small SaaS products and open-source utilities.",
  facts: [
    { label: '10+ Years Experience', href: null },
    { label: 'Frontend & Tech Lead', href: null },
    { label: 'Web, Mobile & Dev Tools', href: null },
    { label: 'Open Source (@dondonudon)', href: 'https://github.com/dondonudon' },
  ],
} as const;

export const skills = [
  'React',
  'TypeScript',
  'Next.js',
  'Vue.js',
  'Tailwind CSS',
  'React Native',
  'Flutter',
  'Dart',
  'Node.js',
  'PHP',
  'Laravel',
  'CodeIgniter',
  'Golang',
  'PostgreSQL',
  'MySQL',
  'Prisma ORM',
  'Firebase',
  'Docker',
  'Google Cloud Platform',
  'Vercel',
  'Caddy',
  'Linux',
  'Git',
  'JSON-LD',
  'Technical SEO',
  'Google Ads API',
  'Google Search Console API',
] as const;

export const sameAs = [
  'https://github.com/dondonudon',
  'https://www.linkedin.com/in/prasetyo-alvianto-75262970/',
  'https://github.com/dondonudon/geserin-ops',
  'https://github.com/dondonudon/geserin',
  'https://github.com/dondonudon/opencode-pr-pill',
  'https://github.com/dondonudon/aloer',
  'https://www.npmjs.com/package/opencode-pr-pill',
  'https://aloer.id',
  'https://geserin.com',
] as const;
