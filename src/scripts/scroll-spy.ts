/** Scroll-spy: highlights the rail link for the section in view. */
export function initScrollSpy(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-spy-link]'));
  const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-section]'));

  if (links.length === 0 || sections.length === 0 || !('IntersectionObserver' in window)) return;

  function activate(id: string | undefined): void {
    for (const link of links) {
      link.setAttribute('aria-current', String(link.dataset.spyLink === id));
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activate(entry.target.getAttribute('data-section') ?? undefined);
      }
    },
    { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 },
  );

  for (const section of sections) observer.observe(section);
}
