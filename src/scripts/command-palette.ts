import { navigation } from '../data/navigation';
import { categoryLabel, projectCategories, projects } from '../data/projects';
import { copyEmailAddress } from '../lib/contact';
import { scrollToSection } from '../lib/scroll';
import { toggleTheme } from './theme';

type Command = {
  group: string;
  label: string;
  hint: string;
  run: () => void;
};

function emit(name: string, detail?: unknown): void {
  document.dispatchEvent(new CustomEvent(name, { detail }));
}

function projectNamesForCategory(category: string): string {
  return projects
    .filter((project) => project.category === category)
    .map((project) => project.name)
    .join(' · ');
}

const commands: Command[] = [
  ...navigation.map((item) => ({
    group: 'Navigation',
    label: `${item.index} · Jump to ${item.label}`,
    hint: `#${item.id}`,
    run: () => scrollToSection(item.id),
  })),

  ...projectCategories.map((category) => ({
    group: 'Project Filters',
    label: category.id === 'all' ? 'Show All Projects' : `Filter Projects: ${category.label}`,
    hint: category.id === 'all' ? `All (${projects.length})` : projectNamesForCategory(category.id),
    run: () => {
      emit('pf:filter-projects', { category: category.id });
      scrollToSection('projects');
    },
  })),

  ...projects.map((project) => ({
    group: 'Under the Hood',
    label: `Inspect: ${project.name}`,
    hint: `${categoryLabel(project.category)} · ${project.period}`,
    run: () => emit('pf:open-project', { id: project.id }),
  })),

  {
    group: 'Actions',
    label: 'Toggle Light / Dark Mode',
    hint: 'Theme',
    run: toggleTheme,
  },
  {
    group: 'Actions',
    label: 'Copy Email',
    hint: 'Clipboard',
    run: () => void copyEmailAddress(),
  },
  {
    group: 'Actions',
    label: 'Save CV (PDF)',
    hint: 'Print',
    run: () => window.print(),
  },
];

function isSubsequence(needle: string, haystack: string): boolean {
  let needleIndex = 0;
  for (let index = 0; index < haystack.length && needleIndex < needle.length; index += 1) {
    if (haystack[index] === needle[needleIndex]) needleIndex += 1;
  }
  return needleIndex === needle.length;
}

/**
 * Ranked matching: label prefix, then label substring, then hint/group,
 * and only then loose subsequence matches. Without the ranking, a query like
 * "aloer" puts unrelated commands first.
 */
function scoreMatch(query: string, command: Command): number {
  const needle = query.toLowerCase().trim();
  if (!needle) return 0;

  const label = command.label.toLowerCase();
  const haystack = `${label} ${command.group.toLowerCase()} ${command.hint.toLowerCase()}`;

  if (label.startsWith(needle)) return 0;
  if (label.includes(needle)) return 1;
  if (haystack.includes(needle)) return 2;
  if (isSubsequence(needle, label)) return 3;
  if (isSubsequence(needle, haystack)) return 4;

  return Number.POSITIVE_INFINITY;
}

function filterCommands(query: string): Command[] {
  return commands
    .map((command, index) => ({ command, index, score: scoreMatch(query, command) }))
    .filter((entry) => Number.isFinite(entry.score))
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .map((entry) => entry.command);
}

export function initCommandPalette(): void {
  const root = document.querySelector<HTMLElement>('[data-palette]');
  if (!root) return;

  const input = root.querySelector<HTMLInputElement>('[data-palette-input]');
  const results = root.querySelector<HTMLElement>('[data-palette-results]');
  if (!input || !results) return;

  setupPalette(root, input, results);
}

function setupPalette(root: HTMLElement, input: HTMLInputElement, results: HTMLElement): void {
  const page = document.getElementById('page');

  let filtered: Command[] = commands.slice();
  let selectedIndex = 0;
  let lastFocused: HTMLElement | null = null;

  function isOpen(): boolean {
    return !root.hidden;
  }

  function render(): void {
    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'p-6 text-center text-xs text-muted';
      empty.textContent = 'No matching commands found.';
      results.replaceChildren(empty);
      input.removeAttribute('aria-activedescendant');
      return;
    }

    const fragment = document.createDocumentFragment();
    let currentGroup = '';
    let groupElement: HTMLElement | null = null;

    filtered.forEach((command, index) => {
      if (command.group !== currentGroup) {
        currentGroup = command.group;
        groupElement = document.createElement('div');
        groupElement.setAttribute('role', 'group');
        groupElement.setAttribute('aria-label', command.group);

        const heading = document.createElement('div');
        heading.className = 'palette-group-label';
        heading.setAttribute('aria-hidden', 'true');
        heading.textContent = command.group;

        groupElement.append(heading);
        fragment.append(groupElement);
      }

      const option = document.createElement('div');
      option.id = `palette-option-${index}`;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', String(index === selectedIndex));
      option.dataset.index = String(index);
      option.dataset.selected = String(index === selectedIndex);
      option.className = 'palette-option';

      const label = document.createElement('span');
      label.textContent = command.label;

      const hint = document.createElement('span');
      hint.className = 'palette-option-hint';
      hint.textContent = command.hint;

      option.append(label, hint);
      groupElement?.append(option);
    });

    results.replaceChildren(fragment);

    const active = results.querySelector<HTMLElement>('[data-selected="true"]');
    active?.scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', `palette-option-${selectedIndex}`);
  }

  function open(): void {
    if (isOpen()) return;

    emit('pf:close-drawer');

    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    root.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    input.value = '';
    filtered = commands.slice();
    selectedIndex = 0;
    render();

    document.body.style.overflow = 'hidden';
    if (page) page.inert = true;

    window.setTimeout(() => input.focus(), 10);
  }

  function close(): void {
    if (!isOpen()) return;

    root.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    document.body.style.overflow = '';
    if (page) page.inert = false;

    lastFocused?.focus();
    lastFocused = null;
  }

  function runCommand(index: number): void {
    const command = filtered[index];
    if (!command) return;

    close();
    command.run();
  }

  input.addEventListener('input', () => {
    filtered = filterCommands(input.value);
    selectedIndex = 0;
    render();
  });

  input.addEventListener('keydown', (event) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (filtered.length > 0) {
          selectedIndex = (selectedIndex + 1) % filtered.length;
          render();
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (filtered.length > 0) {
          selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
          render();
        }
        break;
      case 'Home':
        event.preventDefault();
        selectedIndex = 0;
        render();
        break;
      case 'End':
        event.preventDefault();
        selectedIndex = Math.max(0, filtered.length - 1);
        render();
        break;
      case 'Enter':
        event.preventDefault();
        runCommand(selectedIndex);
        break;
      case 'Escape':
        event.preventDefault();
        close();
        break;
      default:
        break;
    }
  });

  results.addEventListener('pointermove', (event) => {
    const option = (event.target as Element | null)?.closest<HTMLElement>('[role="option"]');
    if (!option) return;

    const index = Number(option.dataset.index);
    if (Number.isNaN(index) || index === selectedIndex) return;

    selectedIndex = index;
    render();
  });

  results.addEventListener('click', (event) => {
    const option = (event.target as Element | null)?.closest<HTMLElement>('[role="option"]');
    if (!option) return;

    const index = Number(option.dataset.index);
    if (!Number.isNaN(index)) runCommand(index);
  });

  root.addEventListener('click', (event) => {
    if (event.target === root) close();
  });

  document.addEventListener('click', (event) => {
    if ((event.target as Element | null)?.closest('[data-close-palette]')) close();
  });

  document.addEventListener('pf:open-palette', open);
  document.addEventListener('pf:close-palette', close);

  document.addEventListener('keydown', (event) => {
    const activeTag = document.activeElement?.tagName;
    const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (isOpen()) {
        close();
      } else {
        open();
      }
      return;
    }

    if (!isTyping && !isOpen() && event.key === '/') {
      event.preventDefault();
      open();
      return;
    }

    if (event.key === 'Escape' && isOpen()) {
      event.preventDefault();
      close();
    }
  });
}
