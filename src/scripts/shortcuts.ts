/**
 * Platform-appropriate shortcut hints. `navigator.platform` is deprecated and
 * empty on some browsers, so fall back to the user agent string.
 */
export function initShortcutLabels(): void {
  const isApple = /mac|iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isApple) return;

  for (const label of document.querySelectorAll<HTMLElement>('[data-shortcut-label]')) {
    label.textContent = 'Ctrl+K';
  }
}
