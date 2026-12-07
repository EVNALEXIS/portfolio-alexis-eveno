# Portfolio Alexis Eveno

Single-page portfolio. Requirements and decisions: [SPEC.md](SPEC.md). Site copy is in **English**.

## Stack
- Vite + React 19 + TypeScript (strict), pnpm
- Tailwind CSS v4 (via `@tailwindcss/vite`, no `tailwind.config`) — all theme config lives in `src/index.css`
- shadcn/ui (style `radix-nova`, base Radix, icons `lucide-react`) — config in `components.json`
- Animations: Tailwind transitions + `tw-animate-css` only. No Motion/framer-motion.
- Checks: `pnpm build` (runs `tsc -b`) and `pnpm lint` must pass.

## Project structure
```
src/
  App.tsx              # page = sticky Header + <main> sections + <footer>
  index.css            # tokens (light :root / .dark), fonts, base layer
  components/
    ui/                # shadcn-generated primitives (button, badge, card, avatar)
    SectionHeader.tsx  # label + h2, used by every section
    Header.tsx           # sticky nav: logo, section links (md+), CTA, ThemeToggle
    Hero.tsx About.tsx HowIWork.tsx Experience.tsx Projects.tsx Contact.tsx
    ThemeToggle.tsx
  data/                # typed content arrays — edit content here, not in JSX
    experience.ts projects.ts
public/                # static files served at / (e.g. /photo.jpg)
```
- Import alias: `@/` → `src/`.
- One file per page section in `src/components/`, exported as a named function (`export function Hero()`).
- Repeated content (experiences, projects) goes in `src/data/*.ts` as a typed array; components map over it.

## Design tokens (`src/index.css`)
Never hardcode colors, fonts or radii — use the Tailwind utilities generated from these tokens.

| Token | Utility | Use |
|---|---|---|
| `--background` / `--foreground` | `bg-background` `text-foreground` | page (warm off-white `#FAFAF9` in light) |
| `--card` | `bg-card` | cards (white on off-white) |
| `--muted-foreground` | `text-muted-foreground` | secondary text, descriptions, dates |
| `--border` | `border` / `border-t` | section separators, card outlines |
| `--primary` | `bg-primary` (via `Button`) | main CTA |
| `--highlight` | `text-highlight` `border-highlight` `ring-highlight` `from-highlight` | **the only accent color (blue)**: hover borders, links, text selection, name gradient |
| `--font-heading` | `font-heading` | Fraunces (serif) — applied automatically to `h1`–`h3` |
| `--font-sans` | `font-sans` | Sora — body text (default) |
| `--radius` | `rounded-xl` `rounded-2xl` | cards use `rounded-2xl` |

- Each color token is defined twice: `:root` (light) and `.dark` (dark). A new token must be added to **both** and exposed in `@theme inline` as `--color-<name>`.
- Dark mode is class-based (`.dark` on `<html>`, variant `dark:`), set before first paint by the inline script in `index.html` and toggled by `ThemeToggle`. Every new UI must be checked in both themes.
- Green (`bg-green-500`) is reserved for the "Available" status dot.

## Components
- Always reuse `src/components/ui/*` before writing new markup:
  - `Button` — variants `default | outline | secondary | ghost | destructive | link`, sizes `default | xs | sm | lg | icon`. For links use `<Button asChild><a href=…/></Button>` (never a `<button>` that navigates).
  - `Badge` — tech/skill tags, `variant="outline"` inside cards.
  - `Card` (subcomponents removed as unused; re-add with `pnpm dlx shadcn@latest add card` if needed) — interactive cards get `rounded-2xl transition hover:ring-highlight motion-safe:hover:-translate-y-0.5`.
  - `Avatar` — profile photo with initials fallback.
- Missing primitive → add it with `pnpm dlx shadcn@latest add <name>`, don't hand-write it. Files in `ui/` are generated; keep edits there minimal.
- Every section starts with `<SectionHeader id="<section>-title" label=… title=… />`.

## Layout & spacing conventions
- Section wrapper: `<section id="<name>" aria-labelledby="<name>-title" className="mx-auto flex max-w-5xl flex-col gap-12 border-t px-6 py-8">`.
  - Same `max-w-5xl px-6` everywhere so edges align; vertical `py-8` so sections are 64px apart. Hero has no `border-t` and uses `pt-16 pb-8`.
- Spacing scale — reuse these, don't invent new values:
  | Where | Class |
  |---|---|
  | Between sections | `py-8` on each section (64px total) |
  | Section header → content | `gap-12` |
  | Two-column layout inside a section | `gap-10 md:gap-16` |
  | Between cards in a list | `gap-6` (compact link rows: `gap-3`) |
  | Card padding | `p-6 sm:p-8` (compact link rows: `p-6`) |
  | Two columns inside a card | `gap-6 md:gap-12` |
  | Heading → text inside a card or group | `gap-4` |
  | Between tags/badges | `gap-2` |
- Cards: `rounded-2xl bg-card ring-1 ring-foreground/10`, hover `hover:ring-highlight motion-safe:hover:-translate-y-0.5` (the shadcn `Card` already has the ring).
- Responsive: mobile-first, breakpoints `sm:` / `md:` only. Multi-column content collapses to one column on mobile (`grid gap-6 sm:grid-cols-2`, `md:grid-cols-[200px_1fr]`).
- Primary actions (CTAs) are pill buttons at least 44px tall: `<Button className="h-12 rounded-full px-6">` (header: `h-11`). shadcn's `size="lg"` is only 36px — don't rely on it for touch targets.
- Sections get `scroll-mt-20` globally (see `index.css`) so anchors land below the sticky header.
- Headings: one `h1` (name, in Hero) → `h2` per section (from `SectionHeader`) → `h3` for items inside a section. Don't skip levels.

## Icons & assets
- Icons: `lucide-react` only (`import { Mail } from "lucide-react"`). Lucide has no brand logos (no GitHub/LinkedIn icon) — use text labels or a generic icon (`Code`, `ArrowUpRight`). Do not add another icon package.
- Images: put static files in `public/` and reference by absolute path (`/photo.jpg`). Decorative images/icons get `aria-hidden="true"`; meaningful images need `alt`.

## Accessibility & motion (required)
- Any animation or hover transform must be disabled for reduced motion: `motion-safe:` or `motion-reduce:animate-none`.
- External links: `target="_blank" rel="noreferrer"`. Anchor links must match an existing section `id` exactly (case-sensitive).
- Keep text contrast readable in both themes; `text-muted-foreground` is the lightest allowed text color.

## Code style
- Double quotes, semicolons in hand-written components (shadcn `ui/` files use no semicolons — leave them as generated).
- Keep class lists in Tailwind utilities; no CSS modules, no inline `style`, no new global CSS unless it's a token.

## Figma MCP integration rules
These apply to every Figma-driven change.

1. Run `get_design_context` on the exact node first. If the response is too large, run `get_metadata` for the node map, then re-fetch only the needed nodes.
2. Run `get_screenshot` for a visual reference before implementing.
3. Treat the Figma output (React + Tailwind) as a description of design and behavior, **not** final code:
   - map colors to the tokens above (the accent is always `highlight`, never a raw hex),
   - map fonts to `font-heading` / `font-sans`,
   - replace generic markup with `Button`, `Badge`, `Card`, `Avatar`, `SectionHeader`,
   - follow the section wrapper and spacing conventions above.
4. Assets: if the Figma MCP server returns a localhost source for an image or SVG, use it directly and don't create placeholders. Don't add new icon packages; use `lucide-react` or the Figma asset.
5. Content (experiences, projects) goes in `src/data/`, not hardcoded in JSX.
6. Check the result against the screenshot in light **and** dark mode, then run `pnpm build && pnpm lint`.

## Git
- No `Co-Authored-By` trailer (or any AI attribution line) in commit messages or PR descriptions.
