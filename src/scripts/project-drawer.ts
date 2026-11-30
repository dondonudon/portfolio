/**
 * "Under the Hood" slide-over. All six panels are pre-rendered in the HTML, so
 * opening one only flips attributes — no innerHTML, no layout thrash.
 */
export function initProjectDrawer(): void {
  const drawer = document.querySelector<HTMLElement>('[data-drawer]');
  const backdrop = document.querySelector<HTMLElement>('[data-drawer-backdrop]');

  if (!drawer || !backdrop) return;

  setupDrawer(drawer, backdrop);
}

function setupDrawer(drawer: HTMLElement, backdrop: HTMLElement): void {
  const tag = drawer.querySelector<HTMLElement>('[data-drawer-tag]');
  const panels = drawer.querySelectorAll<HTMLElement>('[data-panel]');
  const closeButton = drawer.querySelector<HTMLButtonElement>('[data-close-drawer]');
  const page = document.getElementById('page');

  let lastFocused: HTMLElement | null = null;

  function isOpen(): boolean {
    return drawer.dataset.open === 'true';
  }

  function open(id: string): void {
    const panel = Array.from(panels).find((entry) => entry.dataset.panel === id);
    if (!panel) return;

    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    for (const entry of panels) {
      entry.hidden = entry !== panel;

      const title = entry.querySelector<HTMLElement>('[id^="drawer-title-"]');
      if (entry === panel && title) drawer.setAttribute('aria-labelledby', title.id);
    }

    if (tag) {
      const category = panel.dataset.panelCategory;
      tag.textContent = category ? `Under the Hood · ${category}` : 'Under the Hood';
    }

    drawer.dataset.open = 'true';
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (page) page.inert = true;

    closeButton?.focus();
  }

  function close(): void {
    if (!isOpen()) return;

    drawer.dataset.open = 'false';
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (page) page.inert = false;

    lastFocused?.focus();
    lastFocused = null;
  }

  document.addEventListener('click', (event) => {
    const target = event.target as Element | null;
    if (!target) return;

    const opener = target.closest<HTMLElement>('[data-open-project]');
    if (opener?.dataset.openProject) {
      open(opener.dataset.openProject);
      return;
    }

    if (target.closest('[data-close-drawer]')) close();
  });

  backdrop.addEventListener('click', close);

  document.addEventListener('pf:open-project', (event) => {
    const id = (event as CustomEvent<{ id?: string }>).detail?.id;
    if (id) open(id);
  });

  document.addEventListener('pf:close-drawer', close);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      event.preventDefault();
      close();
    }
  });

  /* Focus trap: the drawer is modal, so Tab cycles inside it. */
  drawer.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || !isOpen()) return;

    const focusable = Array.from(
      drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.offsetParent !== null || element === closeButton);

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}
