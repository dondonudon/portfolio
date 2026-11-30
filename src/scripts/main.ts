import { copyEmailAddress } from '../lib/contact';
import { initToast } from '../lib/toast';
import { initCommandPalette } from './command-palette';
import { initAnalyticsDemo } from './demos/analytics';
import { initPosLedgerDemo } from './demos/pos-ledger';
import { initPrPillDemo } from './demos/pr-pill';
import { initProjectDrawer } from './project-drawer';
import { initProjectFilter } from './project-filter';
import { initScrollSpy } from './scroll-spy';
import { initShortcutLabels } from './shortcuts';
import { initTheme, toggleTheme } from './theme';

/**
 * One delegated listener for the few page-level actions. Widget-specific
 * behaviour lives with its widget instead of a single mega-handler.
 */
function bindActions(): void {
  document.addEventListener('click', (event) => {
    const trigger = (event.target as Element | null)?.closest<HTMLElement>('[data-action]');
    if (!trigger) return;

    switch (trigger.dataset.action) {
      case 'copy-email':
        void copyEmailAddress();
        break;
      case 'print':
        window.print();
        break;
      case 'toggle-theme':
        toggleTheme();
        break;
      case 'open-palette':
        document.dispatchEvent(new CustomEvent('pf:open-palette'));
        break;
      default:
        break;
    }
  });
}

function setCurrentYear(): void {
  const year = String(new Date().getFullYear());
  for (const element of document.querySelectorAll<HTMLElement>('[data-year]')) {
    element.textContent = year;
  }
}

function boot(): void {
  initToast();
  initTheme();
  initShortcutLabels();
  bindActions();
  initProjectFilter();
  initProjectDrawer();
  initCommandPalette();
  initScrollSpy();
  setCurrentYear();

  const analytics = document.querySelector<HTMLElement>('[data-analytics-demo]');
  if (analytics) initAnalyticsDemo(analytics);

  const prPill = document.querySelector<HTMLElement>('[data-pr-demo]');
  if (prPill) initPrPillDemo(prPill);

  const posLedger = document.querySelector<HTMLElement>('[data-pos-demo]');
  if (posLedger) initPosLedgerDemo(posLedger);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
