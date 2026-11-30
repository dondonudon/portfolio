/**
 * Static fixtures for the geserin-ops demo. Three windows x seven points keeps the
 * chart deterministic (no random data, no network) so it can be inspected by eye.
 */

export type AnalyticsWindow = '7D' | '30D' | '90D';
export type AnalyticsChannel = 'all' | 'organic' | 'paid';
export type AiPromptKey = 'waste' | 'pageone' | 'speedfix';

export type AnalyticsDataset = {
  maxTotal: number;
  yLeftTicks: [string, string, string, string];
  dates: string[];
  organicClicks: number[];
  paidClicks: number[];
  avgRank: number[];
  ctr: number[];
  paidCtr: number[];
  leads: number[];
  aiPrompts: Record<AiPromptKey, string>;
};

export const analyticsWindows: AnalyticsWindow[] = ['7D', '30D', '90D'];

export const aiPromptOptions: { id: AiPromptKey; label: string }[] = [
  { id: 'waste', label: 'Where are we wasting ad budget?' },
  { id: 'pageone', label: 'Which keywords can reach Page 1?' },
  { id: 'speedfix', label: 'Did the schema & speed update pay off?' },
];

export const analyticsDatasets: Record<AnalyticsWindow, AnalyticsDataset> = {
  '7D': {
    maxTotal: 600,
    yLeftTicks: ['0', '200', '400', '600'],
    dates: ['Nov 24', 'Nov 25', 'Nov 26', 'Nov 27', 'Nov 28', 'Nov 29', 'Nov 30'],
    organicClicks: [195, 210, 224, 305, 348, 382, 418],
    paidClicks: [185, 190, 188, 175, 168, 162, 154],
    avgRank: [9.8, 9.2, 8.7, 6.1, 4.8, 3.7, 3.1],
    ctr: [3.8, 4.0, 4.1, 4.7, 5.0, 5.2, 5.4],
    paidCtr: [3.4, 3.5, 3.5, 4.2, 4.5, 4.7, 4.9],
    leads: [18, 20, 21, 27, 31, 34, 38],
    aiPrompts: {
      waste:
        '7D Finding: You are paying for clicks on 9 local moving keywords where your site already sits at #1 or #2 organically with an 8.1% CTR. Pausing paid bids on those exact queries saves ~24% of daily ad spend without losing leads.',
      pageone:
        '7D Finding: 6 queries around "jasa pindahan kantor semarang" sit at positions #11–#14 with steady impressions. Adding a dedicated office-relocation FAQ block to that landing page should push them onto page 1.',
      speedfix:
        '7D Finding: Yes—after the Nov 27 Schema & Speed Update, mobile quote-form drop-off fell from 41% to 19%, lifting daily leads from 21 to 38.',
    },
  },
  '30D': {
    maxTotal: 4500,
    yLeftTicks: ['0', '1.5K', '3.0K', '4.5K'],
    dates: ['Nov 02', 'Nov 07', 'Nov 12', 'Nov 17', 'Nov 22', 'Nov 26', 'Nov 30'],
    organicClicks: [1520, 1640, 1780, 2390, 2740, 2960, 3180],
    paidClicks: [1410, 1450, 1420, 1360, 1330, 1310, 1290],
    avgRank: [10.4, 9.9, 9.1, 6.4, 4.9, 3.8, 3.1],
    ctr: [3.6, 3.8, 4.0, 4.6, 4.9, 5.2, 5.4],
    paidCtr: [3.2, 3.3, 3.4, 4.1, 4.4, 4.6, 4.8],
    leads: [128, 136, 144, 172, 191, 203, 214],
    aiPrompts: {
      waste:
        '30D Finding: You are paying for clicks on 14 local moving keywords where your site already ranks #1 or #2 organically with a 7.8% CTR. Pausing paid bids on those exact queries trims weekly ad spend by ~22% without losing quote leads.',
      pageone:
        '30D Finding: 11 intercity moving keywords ("pindahan semarang jakarta", "sewa truk pindahan") hover at positions #11–#15 with 4,200 monthly impressions. Adding route pricing tables and internal links can move them into the top 8.',
      speedfix:
        '30D Finding: Yes—following the Nov 17 Schema & Speed Update, mobile load time dropped below 1.4s and organic clicks climbed from 1,780 to 3,180 while leads rose from 144 to 214.',
    },
  },
  '90D': {
    maxTotal: 15000,
    yLeftTicks: ['0', '5K', '10K', '15K'],
    dates: ['Sep W1', 'Sep W3', 'Oct W1', 'Oct W3', 'Nov W1', 'Nov W3', 'Nov 30'],
    organicClicks: [4600, 5100, 5650, 7800, 9100, 10200, 11150],
    paidClicks: [4400, 4550, 4500, 4150, 3950, 3820, 3700],
    avgRank: [11.2, 10.6, 9.8, 6.9, 5.2, 4.0, 3.1],
    ctr: [3.4, 3.6, 3.8, 4.4, 4.8, 5.1, 5.4],
    paidCtr: [3.0, 3.1, 3.3, 4.0, 4.3, 4.6, 4.8],
    leads: [380, 412, 445, 538, 604, 658, 712],
    aiPrompts: {
      waste:
        '90D Finding: Over the quarter, organic clicks more than doubled (4.6K to 11.15K), creating 27 overlapping keywords with Google Ads. Adding those organic winners as negative exact matches lowers blended cost per lead by ~19%.',
      pageone:
        '90D Finding: 18 regional Central Java service terms sit at positions #11–#16 with high search volume. Splitting out dedicated city landing pages with local JSON-LD schema is the fastest path onto page 1.',
      speedfix:
        '90D Finding: Yes—trimming third-party scripts and adding structured FAQ markup in mid-October cut bounce rate by 18% and helped lift quarterly leads from 445 to 712.',
    },
  },
};
