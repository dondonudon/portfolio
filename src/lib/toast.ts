/** Toast singleton. Any module can call `showToast`, or dispatch `pf:toast`. */

let hideTimer: number | undefined;

export function showToast(message: string): void {
  const toast = document.querySelector<HTMLElement>('[data-toast]');
  const text = toast?.querySelector<HTMLElement>('[data-toast-text]');
  if (!toast || !text) return;

  text.textContent = message;
  toast.dataset.visible = 'true';

  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    toast.dataset.visible = 'false';
  }, 2400);
}

export function initToast(): void {
  document.addEventListener('pf:toast', (event) => {
    const message = (event as CustomEvent<{ message?: string }>).detail?.message;
    if (message) showToast(message);
  });
}
