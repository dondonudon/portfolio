import { showToast } from '../lib/toast';

const STORAGE_KEY = 'pf-theme';

function isDark(): boolean {
  return document.documentElement.classList.contains('dark');
}

function syncThemeUI(): void {
  const dark = isDark();

  for (const toggle of document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')) {
    toggle.setAttribute('aria-pressed', String(dark));
  }

  for (const label of document.querySelectorAll<HTMLElement>('[data-theme-label]')) {
    label.textContent = dark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }

  const themeColor = document.querySelector<HTMLMetaElement>('[data-theme-color]');
  themeColor?.setAttribute('content', dark ? '#0a0a0c' : '#ffffff');
}

export function toggleTheme(): void {
  const dark = document.documentElement.classList.toggle('dark');

  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
  } catch {
    /* storage can be unavailable in private frames */
  }

  syncThemeUI();
  showToast(dark ? 'Dark mode enabled' : 'Light mode enabled');
}

export function initTheme(): void {
  syncThemeUI();
  document.addEventListener('pf:theme-toggle', toggleTheme);
}
