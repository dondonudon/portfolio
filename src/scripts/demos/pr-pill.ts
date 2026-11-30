import {
  defaultPrDensity,
  defaultPrState,
  prStates,
  type PrDensity,
  type PrStateId,
} from '../../data/pr-states';
import { copyText } from '../../lib/clipboard';
import { showToast } from '../../lib/toast';

export function initPrPillDemo(root: HTMLElement): void {
  const pill = root.querySelector<HTMLElement>('[data-pr-pill]');
  const status = root.querySelector<HTMLElement>('[data-pr-status]');
  const meta = root.querySelector<HTMLElement>('[data-pr-meta]');

  if (!pill || !status || !meta) return;

  setupPrPill(root, pill, status, meta);
}

function setupPrPill(
  root: HTMLElement,
  pill: HTMLElement,
  status: HTMLElement,
  meta: HTMLElement,
): void {
  const stateButtons = root.querySelectorAll<HTMLButtonElement>('[data-state]');
  const densityButtons = root.querySelectorAll<HTMLButtonElement>('[data-density]');
  const copyButton = root.querySelector<HTMLButtonElement>('[data-copy-npm]');

  const state = {
    prState: defaultPrState as PrStateId,
    density: defaultPrDensity as PrDensity,
  };

  function render(): void {
    const config = prStates.find((entry) => entry.id === state.prState);
    if (!config) return;

    pill.dataset.state = config.id;
    status.textContent = config.label;
    meta.textContent = state.density === 'detailed' ? config.detailedMeta : config.compactMeta;

    for (const button of stateButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.state === state.prState));
    }

    for (const button of densityButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.density === state.density));
    }
  }

  for (const button of stateButtons) {
    button.addEventListener('click', () => {
      const next = button.dataset.state as PrStateId | undefined;
      if (!next || !prStates.some((entry) => entry.id === next)) return;
      state.prState = next;
      render();
    });
  }

  for (const button of densityButtons) {
    button.addEventListener('click', () => {
      const next = button.dataset.density as PrDensity | undefined;
      if (next !== 'compact' && next !== 'detailed') return;
      state.density = next;
      render();
    });
  }

  copyButton?.addEventListener('click', async () => {
    const command = 'npm i opencode-pr-pill';
    const copied = await copyText(command);
    showToast(copied ? `Copied: ${command}` : 'Copy failed — select the command manually');

    if (!copied) return;

    copyButton.textContent = 'Copied!';
    window.setTimeout(() => {
      copyButton.textContent = 'Copy';
    }, 2000);
  });

  render();
}
