export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  stack: string[];
  /** Renders the period in the accent colour, as with the current role. */
  current?: boolean;
};

export const experience: Experience[] = [
  {
    company: 'PT Accenture Indonesia',
    role: 'Application Engineering Specialist / Tech Lead',
    period: 'Jan 2023 – Present',
    location: 'Semarang, Indonesia',
    summary:
      'Leading frontend architecture and full-stack feature delivery for enterprise advertising technology and media campaign optimization platforms; mentoring engineers, reviewing pull requests, and building responsive high-volume reporting interfaces.',
    stack: ['TypeScript', 'React', 'AdTech Reporting UI', 'Tech Lead'],
    current: true,
  },
  {
    company: 'Digital Envision Australia',
    role: 'Mobile Application Developer',
    period: 'Jul 2021 – Jan 2023',
    location: 'Remote',
    summary:
      'Built and shipped custom cross-platform iOS and Android client apps using React Native, TypeScript, and REST/GraphQL APIs.',
    stack: ['React Native', 'TypeScript', 'REST & GraphQL', 'iOS & Android'],
  },
  {
    company: 'PT. Mizu Indonesia Sejahtera',
    role: 'Product Engineer',
    period: 'Jul 2020 – Jun 2021',
    location: 'Indonesia',
    summary:
      'Built and maintained the Mizu Life and Mizu Mitra on-demand service mobile apps for Android and iOS using Flutter and Firebase.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Android & iOS'],
  },
  {
    company: 'PT. Wave Solusi Indonesia',
    role: 'Web Developer',
    period: 'Dec 2019 – Jun 2020',
    location: 'Semarang, Indonesia',
    summary:
      'Built custom business web applications and internal admin tools using PHP, Laravel, CodeIgniter, and MySQL.',
    stack: ['PHP', 'Laravel', 'CodeIgniter', 'MySQL'],
  },
  {
    company: 'PT. BPR Restu Artha Makmur',
    role: 'Web Programmer & IT Support',
    period: 'Dec 2015 – Nov 2019',
    location: 'Semarang, Indonesia',
    summary:
      'Built internal banking web apps for HR records, branch attendance tracking, and daily operational reporting in PHP/MySQL after managing core banking IT operations.',
    stack: ['PHP', 'MySQL', 'Internal Banking Apps', 'Core IT Operations'],
  },
];
