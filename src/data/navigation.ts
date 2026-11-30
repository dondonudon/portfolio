/** Section registry — drives the rail nav, scroll-spy and command palette. */

export type SectionId = 'overview' | 'experience' | 'projects' | 'demos' | 'stack';

export type NavItem = {
  id: SectionId;
  index: string;
  label: string;
};

export const navigation: NavItem[] = [
  { id: 'overview', index: '01', label: 'Overview' },
  { id: 'experience', index: '02', label: 'Experience' },
  { id: 'projects', index: '03', label: 'Projects' },
  { id: 'demos', index: '04', label: 'Interactive Demos' },
  { id: 'stack', index: '05', label: 'Stack' },
];
