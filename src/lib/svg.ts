/** Tiny typed helper for building SVG nodes without innerHTML string templates. */

const SVG_NS = 'http://www.w3.org/2000/svg';

type Attrs = Record<string, string | number>;

export function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);

  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, String(value));
  }

  return el;
}

export function svgText(
  x: number,
  y: number,
  content: string,
  className: string,
  anchor: 'start' | 'middle' | 'end' = 'middle',
): SVGTextElement {
  const node = svgEl('text', {
    x: x.toFixed(1),
    y: y.toFixed(1),
    'text-anchor': anchor,
    class: className,
  });
  node.textContent = content;
  return node;
}

/** Replace all children of `parent` with the given nodes. */
export function replaceChildren(parent: Element, nodes: (Node | null)[]): void {
  parent.replaceChildren(...nodes.filter((node): node is Node => node !== null));
}
