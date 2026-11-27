# DiaLife Frontend

Frontend for DiaLife — a Persian, RTL-first clinical companion. It contains the
application shell, patient authentication, profile management, the education library and
placeholder routes for the remaining clinical features.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19 + TypeScript (strict)
- Tailwind CSS 4 (CSS-first `@theme` tokens)
- Lucide React icons
- Vazirmatn via `next/font`

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Structure

```
app/
  layout.tsx              # <html lang="fa" dir="rtl">, font, metadata
  globals.css             # canonical design tokens + base styles
  page.tsx                # authentication screen at /
  (app)/                  # authenticated application route group
    layout.tsx            # AppShell: header + main + bottom navigation
    error.tsx             # route-level error boundary
    dashboard/            # placeholder routes
    monitor/
    medications-nutrition/
    dialysis-sessions/
    education/            # list + [id] detail
    profile/
components/
  ui/                     # primitives: Button, Card, Input/Select/Textarea, Badge,
                          # Typography, Alert, Skeleton, StateCard
  layout/                 # AppShell, AppHeader, BottomNavigation
  auth/                   # auth screen, panels, forms, login/register state hooks
  profile/                # profile view, identity/password cards, profile hook
  education/              # content list, detail, tags
config/                   # site metadata, profile/jalali constants
hooks/                    # reusable client hooks (async action, API query)
lib/                      # cn(), API client, auth storage, formatting, Jalali dates
types/                    # shared API and UI types
docs/design-decisions.md  # canonical token mapping and conflict resolutions
```

## Design tokens

All visual values live in `app/globals.css` under `@theme`. Components must not use raw
hex values, pixel sizes or shadows. Use semantic utilities such as `bg-surface`,
`text-text-muted`, `border-border`, `rounded-lg`, `shadow-level-1`, `p-lg`, `gap-md`
and the typography utilities (`text-body-md`, `text-headline-lg`, ...).

Typography utilities include the design line-height and font weight. Headline utilities
have mobile variants, e.g.:

```tsx
<h1 className="text-headline-xl-mobile sm:text-headline-xl">…</h1>
```

The rationale for conflicting values in `DESIGN.md`, and the full canonical mapping, is in
[`docs/design-decisions.md`](docs/design-decisions.md).

## RTL and Persian

- `lang="fa"` and `dir="rtl"` are set in the root layout from `config/site.ts`.
- Use logical utilities: `ms-*` / `me-*`, `ps-*` / `pe-*`, `start-*` / `end-*`,
  `text-start` / `text-end`, `border-s` / `border-e`.
- The application shell is constrained to the mobile `max-w-md` content column, so
  responsive outer margins are applied inside `AppShell`.
- Never use `ml-*`, `mr-*`, `left-*` or `right-*` for directional layout.
- Format numbers with `formatNumber` / `formatPercent` from `lib/format.ts` so Persian
  digits, separators and percentages are localized.

## Adding a page

1. Create a `page.tsx` inside `app/(app)/` — it automatically receives the application
   shell (header, main landmark, bottom navigation).
2. Compose screens from `components/ui` primitives and feature-specific components in a
   feature folder.
3. Keep the page file thin: data, layout and sections belong in separate components.
4. Export page metadata; the root layout supplies the title template.
5. Add navigation entries in `components/layout/BottomNavigation.tsx`, not inside pages.

## Adding a reusable component

1. Put a generic primitive in `components/ui/`, a layout concern in
   `components/layout/`, and application composition in a feature folder.
2. Accept `className` and spread the remaining native props.
3. Use `cn()` for conditional classes and variant maps typed with `as const`.
4. Consume design tokens only. If a new value is genuinely needed, add it to
   `app/globals.css` and document the decision.
5. Support RTL with logical properties and expose accessible states (focus, disabled,
   `aria-*`).
6. Export public components from `components/ui/index.ts` when they are primitives.

## Notes and assumptions

- Node.js 20.9+ is required by Next 16. Tailwind is pinned to `4.2.4` because Tailwind
  4.3 uses an ESM-only dependency that cannot be loaded by Next's Node evaluation on
  Node 20.16. Upgrade Tailwind (and Node to 20.19+/22+) together.
- Fonts are loaded by `next/font/google` at build time. An offline build would need the
  font files vendored and `next/font/local` instead.
- The design-system preview has been removed from the production app. `/` renders the
  authentication screen; successful authentication redirects to `/dashboard`.
