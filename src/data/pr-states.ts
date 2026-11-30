/** Visual/state fixtures for the opencode-pr-pill terminal simulator. */

export type PrStateId = 'draft' | 'running' | 'passed' | 'changes' | 'merged';

export type PrState = {
  id: PrStateId;
  /** Pill text, upper case as rendered inside the terminal. */
  label: string;
  /** Selector caption. */
  buttonLabel: string;
  compactMeta: string;
  detailedMeta: string;
};

export const prStates: PrState[] = [
  {
    id: 'draft',
    label: 'DRAFT',
    buttonLabel: 'Draft',
    compactMeta: 'WIP · +112 -18',
    detailedMeta: 'Draft PR · 0/6 checks · +112 -18',
  },
  {
    id: 'running',
    label: 'CI RUNNING',
    buttonLabel: 'CI Running',
    compactMeta: '3/6 · +318 -64',
    detailedMeta: 'GitHub Actions (3/6 running) · +318 -64',
  },
  {
    id: 'passed',
    label: 'CHECKS PASSED',
    buttonLabel: 'Checks Passed',
    compactMeta: '6/6 · +318 -64',
    detailedMeta: 'All 6 CI checks passed · Ready to merge · +318 -64',
  },
  {
    id: 'changes',
    label: 'CHANGES REQUESTED',
    buttonLabel: 'Changes Requested',
    compactMeta: '1 review · +318 -64',
    detailedMeta: 'Changes requested by reviewer · 6/6 checks · +318 -64',
  },
  {
    id: 'merged',
    label: 'MERGED',
    buttonLabel: 'Merged',
    compactMeta: 'main · +318 -64',
    detailedMeta: 'Merged into main · Deployed to production · +318 -64',
  },
];

export const defaultPrState: PrStateId = 'passed';
export const defaultPrDensity: PrDensity = 'compact';
export const prNumber = 142;
export const prBranch = 'feat/search-sync';

export type PrDensity = 'compact' | 'detailed';
