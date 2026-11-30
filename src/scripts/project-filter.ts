/** Category filtering for the project rows, driven by `aria-pressed` buttons. */
export function initProjectFilter(): void {
  const root = document.querySelector<HTMLElement>('[data-project-filter]');
  if (!root) return;

  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const rows = document.querySelectorAll<HTMLElement>('[data-project-row]');
  const count = document.querySelector<HTMLElement>('[data-project-count]');
  const total = rows.length;

  if (total === 0) return;

  function apply(category: string): void {
    let visible = 0;

    for (const row of rows) {
      const matches = category === 'all' || row.dataset.category === category;
      row.hidden = !matches;
      if (matches) visible += 1;
    }

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    }

    if (count) {
      count.textContent =
        category === 'all'
          ? `Showing all ${total} projects`
          : `Showing ${visible} of ${total} projects`;
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => apply(button.dataset.filter ?? 'all'));
  }

  document.addEventListener('pf:filter-projects', (event) => {
    const category = (event as CustomEvent<{ category?: string }>).detail?.category;
    if (category) apply(category);
  });
}
