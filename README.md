# Portfolio — Prasetyo Alvianto

Personal engineering portfolio: a single editorial page built with Astro 7,
TypeScript and Tailwind CSS 4. No UI framework ships to the browser — the only
client JavaScript is ~12 KB of vanilla TypeScript for the interactive parts.

## Stack

| Layer     | Choice                                                                |
| --------- | --------------------------------------------------------------------- |
| Framework | [Astro](https://astro.build) 7, static output                         |
| Styling   | Tailwind CSS 4 (`@tailwindcss/vite`) with semantic tokens             |
| Content   | Typed data modules in `src/data/`                                     |
| Fonts     | Self-hosted variable fonts (Inter, Plus Jakarta Sans, JetBrains Mono) |
| Hosting   | Vercel (zero-config static build)                                     |

## Commands

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static output in dist/
pnpm preview    # serve dist/
pnpm check      # astro check (TypeScript + templates)
pnpm format     # prettier
```

## Project structure

```
src/
├─ data/            Content: profile, experience, projects, stack, demo fixtures
├─ lib/             Framework-free helpers (formatting, clipboard, toast, scroll)
├─ scripts/         Client behaviour, one module per concern
│  └─ demos/        The three interactive demos
├─ components/      Astro components, one per section or overlay
│  └─ demos/        Demo markup (server-rendered, enhanced by scripts)
├─ layouts/         HTML shell, meta tags, JSON-LD, theme bootstrap
├─ pages/
│  ├─ index.astro   The whole page
│  └─ robots.txt.ts Generated robots.txt (uses the configured site origin)
└─ styles/          Design tokens, print stylesheet, font faces
```

## Editing content

All copy lives in `src/data/`. Nothing in the components needs to change to
update a job, a project, or a stack category.

- `profile.ts` — name, role, contact links, overview copy, JSON-LD `knowsAbout`
- `experience.ts` — work history, newest first
- `projects.ts` — project rows **and** their "Under the Hood" drawer panel
  (flow diagram, trade-offs, results, links) and the command-palette entries
- `stack.ts` — four-column stack grid
- `analytics.ts`, `pr-states.ts`, `pos.ts` — fixtures for the demos
- `navigation.ts` — section list used by the rail, scroll-spy and palette

## Before deploying

The canonical origin is resolved at build time and is never committed:

| Priority | Source                          | Use                                               |
| -------- | ------------------------------- | ------------------------------------------------- |
| 1        | `SITE_URL`                      | Explicit override (staging, non-Vercel host)      |
| 2        | `VERCEL_PROJECT_PRODUCTION_URL` | Set by Vercel on every build, previews included   |
| 3        | `http://localhost:4321`         | Local builds only — never emitted to a deployment |

Everything else (canonical tag, OG image URL, JSON-LD `url`, `robots.txt`,
sitemap) derives from that single `site` value. The build fails loudly if it is
ever missing instead of guessing a domain.

So there is nothing to hard-code: add the custom domain in **Vercel → Settings →
Domains** and every subsequent build emits it. One prerequisite: enable
**Settings → Environment Variables → Enable access to System Environment
Variables** so `VERCEL_PROJECT_PRODUCTION_URL` reaches the build.

The domain is currently parked on Hostinger nameservers, so point it at Vercel
(A record / CNAME shown in the Domains panel) when you are ready to go live.

## How the interactive parts work

The page ships fully rendered HTML. Client scripts only enhance it:

- **Command palette** (`⌘K` / `Ctrl+K` / `/`) — ranked command matching, ARIA
  combobox/listbox wiring, focus restore, `inert` background.
- **Under the Hood drawer** — all six panels are in the HTML; opening one flips
  `hidden` and `aria-labelledby`, traps focus, and restores it on close.
- **Analytics demo** — SVG built with typed DOM helpers (no `innerHTML`),
  keyboard-navigable (`←`/`→`/`Home`/`End`) with a live readout.
- **PR pill demo** — state is a single `data-state` attribute; the palette lives
  in CSS custom properties.
- **POS demo** — pure arithmetic over typed fixtures, recalculated on every
  quantity change.
- **Theme** — a `<head>` snippet applies the stored theme before first paint;
  tokens are CSS variables, so most components need no `dark:` variants.

## Accessibility notes

- Skip link, single `h1`, section landmarks, `aria-current` scroll-spy.
- Toggle groups expose state through `aria-pressed`; modals are labelled,
  focus-trapped, Escape-dismissable, and mark the page `inert`.
- Charts expose their numbers through a visible readout plus a polite live
  region; the SVG itself is decorative.
- `prefers-reduced-motion` disables smooth scrolling and transitions.
- Print output is a light, single-column A4 resume regardless of the active
  theme (`Cmd/Ctrl+P` → _Save CV (PDF)_).
