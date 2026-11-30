import {
  analyticsDatasets,
  type AiPromptKey,
  type AnalyticsChannel,
  type AnalyticsWindow,
} from '../../data/analytics';
import { formatInt } from '../../lib/format';
import { replaceChildren, svgEl, svgText } from '../../lib/svg';

type State = {
  window: AnalyticsWindow;
  channel: AnalyticsChannel;
  selectedIndex: number;
  prompt: AiPromptKey;
};

/** Plot geometry in viewBox units (640 x 210). */
const GEO = {
  startX: 92,
  endX: 544,
  baselineY: 168,
  topY: 36,
  barWidth: 34,
} as const;

const TICK_Y = [168, 124, 80, 36] as const;
const PLOT_HEIGHT = GEO.baselineY - GEO.topY;

export function initAnalyticsDemo(root: HTMLElement): void {
  const chart = root.querySelector<SVGSVGElement>('[data-chart]');
  const frame = root.querySelector<HTMLElement>('[data-chart-frame]');
  if (!chart || !frame) return;

  const layers = {
    yLeft: chart.querySelector<SVGGElement>('[data-layer="y-left"]'),
    yRight: chart.querySelector<SVGGElement>('[data-layer="y-right"]'),
    highlight: chart.querySelector<SVGGElement>('[data-layer="highlight"]'),
    annotation: chart.querySelector<SVGGElement>('[data-layer="annotation"]'),
    bars: chart.querySelector<SVGGElement>('[data-layer="bars"]'),
    nodes: chart.querySelector<SVGGElement>('[data-layer="nodes"]'),
    xLabels: chart.querySelector<SVGGElement>('[data-layer="x-labels"]'),
  };

  const trendLine = chart.querySelector<SVGPolylineElement>('[data-trend-line]');

  const readout = {
    date: root.querySelector<HTMLElement>('[data-readout="date"]'),
    organic: root.querySelector<HTMLElement>('[data-readout="organic"]'),
    paid: root.querySelector<HTMLElement>('[data-readout="paid"]'),
    rankLabel: root.querySelector<HTMLElement>('[data-readout="rank-label"]'),
    rankCtr: root.querySelector<HTMLElement>('[data-readout="rank-ctr"]'),
    leads: root.querySelector<HTMLElement>('[data-readout="leads"]'),
  };

  const legend = {
    organic: root.querySelector<HTMLElement>('[data-legend="organic"]'),
    paid: root.querySelector<HTMLElement>('[data-legend="paid"]'),
    line: root.querySelector<HTMLElement>('[data-legend="line"]'),
  };

  const aiPrefix = root.querySelector<HTMLElement>('[data-ai-prefix]');
  const aiBody = root.querySelector<HTMLElement>('[data-ai-body]');
  const liveRegion = root.querySelector<HTMLElement>('[data-chart-live]');

  const windowButtons = root.querySelectorAll<HTMLButtonElement>('[data-window]');
  const channelButtons = root.querySelectorAll<HTMLButtonElement>('[data-channel]');
  const promptButtons = root.querySelectorAll<HTMLButtonElement>('[data-prompt]');

  const state: State = {
    window: '30D',
    channel: 'all',
    selectedIndex: 6,
    prompt: 'waste',
  };

  function setPressed(buttons: NodeListOf<HTMLButtonElement>, attribute: string, value: string) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset[attribute] === value));
    }
  }

  function describeSelection(index: number): string {
    const dataset = analyticsDatasets[state.window];
    const date = dataset.dates[index] ?? '';
    const organic = formatInt(dataset.organicClicks[index] ?? 0);
    const paid = formatInt(dataset.paidClicks[index] ?? 0);
    const leads = formatInt(dataset.leads[index] ?? 0);
    return `${date}: ${organic} organic clicks, ${paid} paid clicks, ${leads} leads.`;
  }

  function render(): void {
    const dataset = analyticsDatasets[state.window];
    const channel = state.channel;
    const selected = state.selectedIndex;
    const count = dataset.dates.length;

    const stepX = (GEO.endX - GEO.startX) / (count - 1);

    /* Legend + secondary-axis label */
    if (legend.organic) legend.organic.hidden = channel === 'paid';
    if (legend.paid) legend.paid.hidden = channel === 'organic';
    if (legend.line) {
      legend.line.textContent =
        channel === 'paid' ? 'Paid Ads CTR (2% → 6%)' : 'Avg. Google Rank (#12 → #2)';
    }

    /* Left axis: click totals */
    if (layers.yLeft) {
      const ticks = dataset.yLeftTicks.map((label, index) =>
        svgText(
          41,
          (TICK_Y[index] ?? GEO.baselineY) + 3,
          label,
          'chart-axis font-mono text-[10px]',
          'end',
        ),
      );
      replaceChildren(layers.yLeft, ticks);
    }

    /* Right axis: average rank, or paid CTR when paid only is selected */
    if (layers.yRight) {
      const ticks =
        channel === 'paid'
          ? [
              { y: 168, label: '2%' },
              { y: 102, label: '4%' },
              { y: 36, label: '6%' },
            ]
          : [
              { y: 168, label: '#12' },
              { y: 102, label: '#7' },
              { y: 36, label: '#2' },
            ];

      replaceChildren(
        layers.yRight,
        ticks.map((tick) =>
          svgText(595, tick.y + 3, tick.label, 'chart-axis-strong font-mono text-[10px]', 'start'),
        ),
      );
    }

    /* Deployment marker sits on the third data point */
    if (layers.annotation) {
      const inflectX = GEO.startX + 2.5 * stepX;
      replaceChildren(layers.annotation, [
        svgEl('line', {
          x1: inflectX.toFixed(1),
          y1: 24,
          x2: inflectX.toFixed(1),
          y2: GEO.baselineY,
          class: 'chart-line',
          'stroke-width': 1.25,
          'stroke-dasharray': '4 4',
        }),
        svgEl('rect', {
          x: (inflectX - 78).toFixed(1),
          y: 4,
          width: 156,
          height: 18,
          rx: 4,
          class: 'chart-marker-label',
        }),
        svgText(
          inflectX,
          16,
          'Schema & Speed Update',
          'chart-marker-text font-mono text-[9.5px] font-semibold',
        ),
      ]);
    }

    const maxValue =
      channel === 'organic'
        ? dataset.maxTotal * 0.82
        : channel === 'paid'
          ? dataset.maxTotal * 0.55
          : dataset.maxTotal;

    const highlights: Node[] = [];
    const bars: Node[] = [];
    const nodes: Node[] = [];
    const xLabels: Node[] = [];
    const points: string[] = [];

    for (let index = 0; index < count; index += 1) {
      const cx = GEO.startX + index * stepX;
      const isSelected = index === selected;
      const organicValue = dataset.organicClicks[index] ?? 0;
      const paidValue = dataset.paidClicks[index] ?? 0;
      const barX = cx - GEO.barWidth / 2;

      if (isSelected) {
        highlights.push(
          svgEl('rect', {
            x: (cx - 28).toFixed(1),
            y: 26,
            width: 56,
            height: 142,
            rx: 4,
            class: 'chart-highlight',
          }),
        );
      }

      if (channel === 'all') {
        const paidHeight = Math.max(5, (paidValue / maxValue) * PLOT_HEIGHT);
        const organicHeight = Math.max(5, (organicValue / maxValue) * PLOT_HEIGHT);
        const paidY = GEO.baselineY - paidHeight;
        const organicY = paidY - organicHeight - 2;

        bars.push(
          svgEl('rect', {
            x: barX.toFixed(1),
            y: paidY.toFixed(1),
            width: GEO.barWidth,
            height: paidHeight.toFixed(1),
            rx: 2,
            class: 'chart-bar-paid',
            'fill-opacity': isSelected ? 1 : 0.75,
          }),
          svgEl('rect', {
            x: barX.toFixed(1),
            y: organicY.toFixed(1),
            width: GEO.barWidth,
            height: organicHeight.toFixed(1),
            rx: 2,
            class: 'chart-bar-organic',
            'fill-opacity': isSelected ? 1 : 0.8,
          }),
        );
      } else {
        const singleValue = channel === 'organic' ? organicValue : paidValue;
        const height = Math.max(8, (singleValue / maxValue) * PLOT_HEIGHT);

        bars.push(
          svgEl('rect', {
            x: barX.toFixed(1),
            y: (GEO.baselineY - height).toFixed(1),
            width: GEO.barWidth,
            height: height.toFixed(1),
            rx: 2,
            class: channel === 'organic' ? 'chart-bar-organic' : 'chart-bar-paid',
            'fill-opacity': isSelected ? 1 : 0.75,
          }),
        );
      }

      /* Secondary series on a 0–1 ratio, mapped to the plot height */
      const ratio =
        channel === 'paid'
          ? Math.max(0, Math.min(1, ((dataset.paidCtr[index] ?? 0) - 2) / 4))
          : Math.max(0, Math.min(1, (12 - (dataset.avgRank[index] ?? 12)) / 10));
      const lineY = GEO.baselineY - ratio * PLOT_HEIGHT;
      points.push(`${cx.toFixed(1)},${lineY.toFixed(1)}`);

      if (isSelected) {
        nodes.push(
          svgEl('circle', {
            cx: cx.toFixed(1),
            cy: lineY.toFixed(1),
            r: 7,
            fill: 'none',
            class: 'chart-marker',
            'stroke-width': 1.5,
          }),
        );
      }

      nodes.push(
        svgEl('circle', {
          cx: cx.toFixed(1),
          cy: lineY.toFixed(1),
          r: isSelected ? 4 : 3,
          class: 'chart-node',
        }),
        svgEl('rect', {
          'data-hit': index,
          x: (cx - 32).toFixed(1),
          y: 24,
          width: 64,
          height: 168,
          fill: 'transparent',
          class: 'cursor-pointer',
        }),
      );

      xLabels.push(
        svgText(
          cx,
          188,
          dataset.dates[index] ?? '',
          isSelected
            ? 'chart-label-selected font-mono text-[10px]'
            : 'chart-axis font-mono text-[10px]',
        ),
      );
    }

    if (layers.highlight) replaceChildren(layers.highlight, highlights);
    if (layers.bars) replaceChildren(layers.bars, bars);
    if (trendLine) trendLine.setAttribute('points', points.join(' '));
    if (layers.nodes) replaceChildren(layers.nodes, nodes);
    if (layers.xLabels) replaceChildren(layers.xLabels, xLabels);

    /* Text readout */
    if (readout.date) readout.date.textContent = dataset.dates[selected] ?? '';
    if (readout.organic)
      readout.organic.textContent = formatInt(dataset.organicClicks[selected] ?? 0);
    if (readout.paid) readout.paid.textContent = formatInt(dataset.paidClicks[selected] ?? 0);

    if (readout.rankLabel && readout.rankCtr) {
      if (channel === 'paid') {
        readout.rankLabel.textContent = 'Paid CTR';
        readout.rankCtr.textContent = `${(dataset.paidCtr[selected] ?? 0).toFixed(1)}%`;
      } else {
        readout.rankLabel.textContent = 'Avg Rank / CTR';
        readout.rankCtr.textContent = `#${(dataset.avgRank[selected] ?? 0).toFixed(1)} · ${(
          dataset.ctr[selected] ?? 0
        ).toFixed(1)}%`;
      }
    }

    if (readout.leads) {
      const baseLeads = dataset.leads[selected] ?? 0;
      const leads =
        channel === 'organic'
          ? Math.round(baseLeads * 0.68)
          : channel === 'paid'
            ? Math.round(baseLeads * 0.32)
            : baseLeads;
      readout.leads.textContent = formatInt(leads);
    }

    /* AI assistant copy */
    const recommendation = dataset.aiPrompts[state.prompt];
    const colon = recommendation.indexOf(':');

    if (aiPrefix && aiBody) {
      aiPrefix.textContent = colon === -1 ? '' : recommendation.slice(0, colon + 1);
      aiBody.textContent = colon === -1 ? recommendation : recommendation.slice(colon + 1);
    }

    if (liveRegion) liveRegion.textContent = describeSelection(selected);
  }

  function selectIndex(index: number): void {
    const count = analyticsDatasets[state.window].dates.length;
    const next = Math.max(0, Math.min(count - 1, index));
    if (next === state.selectedIndex) return;
    state.selectedIndex = next;
    render();
  }

  for (const button of windowButtons) {
    button.addEventListener('click', () => {
      const next = button.dataset.window as AnalyticsWindow | undefined;
      if (!next || !(next in analyticsDatasets)) return;
      state.window = next;
      state.selectedIndex = 6;
      setPressed(windowButtons, 'window', next);
      render();
    });
  }

  for (const button of channelButtons) {
    button.addEventListener('click', () => {
      const next = button.dataset.channel as AnalyticsChannel | undefined;
      if (!next) return;
      state.channel = next;
      setPressed(channelButtons, 'channel', next);
      render();
    });
  }

  for (const button of promptButtons) {
    button.addEventListener('click', () => {
      const next = button.dataset.prompt as AiPromptKey | undefined;
      if (!next) return;
      state.prompt = next;
      setPressed(promptButtons, 'prompt', next);
      render();
    });
  }

  chart.addEventListener('pointerdown', (event) => {
    const hit = (event.target as Element | null)?.closest<SVGRectElement>('[data-hit]');
    if (!hit) return;
    selectIndex(Number(hit.dataset.hit));
  });

  chart.addEventListener('pointerover', (event) => {
    if (event.pointerType !== 'mouse') return;
    const hit = (event.target as Element | null)?.closest<SVGRectElement>('[data-hit]');
    if (!hit) return;
    selectIndex(Number(hit.dataset.hit));
  });

  frame.addEventListener('keydown', (event) => {
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        selectIndex(state.selectedIndex + 1);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        selectIndex(state.selectedIndex - 1);
        break;
      case 'Home':
        event.preventDefault();
        selectIndex(0);
        break;
      case 'End':
        event.preventDefault();
        selectIndex(analyticsDatasets[state.window].dates.length - 1);
        break;
      default:
        break;
    }
  });

  render();
}
