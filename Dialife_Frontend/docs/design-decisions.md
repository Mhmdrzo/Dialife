# Design Token Decisions

`DESIGN.md` (exported from Google Stitch) is the visual source of truth. It contains two
layers of information that do not fully agree:

1. **The YAML frontmatter** — a complete Material 3 tonal palette generated from a seed
   color, plus type, radius and spacing primitives.
2. **The descriptive sections** — component-level specifications written by the designer,
   using a hand-picked mint/teal Tailwind-style palette.

Where the two disagree, this project uses a **single canonical semantic layer**. The
decision and its rationale are recorded below. No component may reference a raw hex value;
components consume the semantic tokens defined in `app/globals.css`.

## Canonical color mapping

| Semantic token | Canonical value | Source | Notes |
| --- | --- | --- | --- |
| `--color-canvas` | `#f0fdfa` | Prose: “Base Canvas” (Colors + Elevation L0) | Chosen over the frontmatter `--surface` / `--background` (`#faf8ff`). Two independent descriptive sections describe a soft glacier-mint canvas, which matches the brand story. The lavender-white frontmatter value is not used. |
| `--color-surface` | `#ffffff` | Prose: elevated surfaces / card container | Matches frontmatter `surface-container-lowest`. |
| `--color-surface-muted` | `#e6fffa` | Prose: subtle containers | |
| `--color-surface-strong` | `#ccfbf1` | Prose: subtle containers / card border | |
| `--color-field` | `#f8fafc` | Prose: input background | |
| `--color-text` | `#0f172a` | Prose: neutral deep slate / card header | Chosen over frontmatter `on-surface` (`#131b2e`). The two values are visually near-identical; the descriptive value is repeated in the component specs. |
| `--color-text-muted` | `#3e4947` | Frontmatter `on-surface-variant` | No conflicting prose value. |
| `--color-text-subtle` | `#6e7977` | Frontmatter `outline` | Used for the lowest-emphasis text. |
| `--color-border` | `#ccfbf1` | Prose: card perimeter / ghost borders | |
| `--color-border-strong` | `#cbd5e1` | Prose: input default border | |
| `--color-separator` | `rgba(15, 118, 110, 0.12)` | Prose: micro-separators | |
| `--color-primary` | `#0f766e` | Prose: Primary Teal | Chosen over frontmatter `primary` (`#005c55`) because the prose applies `#0f766e` to primary CTAs, active navigation and gauges. Matches frontmatter `primary-container`. |
| `--color-primary-strong` | `#005c55` | Frontmatter `primary` | Reserved for hover/pressed states and high-emphasis text on light surfaces. |
| `--color-primary-soft` | `#ccfbf1` | Prose: subtle mint containers | |
| `--color-primary-subtle` | `#f0fdfa` | Prose: dialysis cycle pill background | |
| `--color-on-primary` | `#ffffff` | Both layers agree | |
| `--color-secondary` | `#1d4ed8` | Both layers agree | Deep medical blue. |
| `--color-secondary-soft` | `#eff6ff` | Prose: secondary button surface | |
| `--color-secondary-border` | `#bfdbfe` | Prose: secondary button border | |
| `--color-success` | `#10b981` | Prose: Tertiary Vital Mint | Chosen over frontmatter `tertiary` (`#005e3f`), which is a dark text-safe tone. Success badges use the prose success palette below. |
| `--color-success-strong` | `#065f46` | Prose: success badge text | |
| `--color-success-soft` | `#ecfdf5` | Prose: success badge background | |
| `--color-success-border` | `#a7f3d0` | Prose: success badge border | |
| `--color-warning` | `#f97316` | Prose: fluid limit warning | |
| `--color-warning-strong` | `#9a3412` | Prose: caution badge text | |
| `--color-warning-soft` | `#fff7ed` | Prose: caution badge background | |
| `--color-warning-border` | `#fed7aa` | Prose: caution badge border | |
| `--color-danger` | `#ef4444` | Prose: destructive action / high-risk | Chosen over frontmatter `error` (`#ba1a1a`) because the destructive action is explicitly specified as coral red. Used for gauges, dots and alert accents. White 14px text on `#ef4444` only reaches 3.76:1, so destructive **button surfaces** use `--color-danger-strong` (`8.31:1`); text-safe red comes from the badge spec. |
| `--color-danger-strong` | `#991b1b` | Prose: alert badge text | |
| `--color-danger-soft` | `#fef2f2` | Prose: alert badge background | |
| `--color-danger-border` | `#fecaca` | Prose: alert badge border | |
| `--color-info` | `#0284c7` | Prose: informative metric notice | Only one definition exists. Used for accents/dots; an 11px label on white does not reach 4.5:1 with this hue, so the info badge keeps the hue as a dot/border and uses the normal text color. |
| `--color-focus-ring` | `rgba(15, 118, 110, 0.15)` | Prose: focus aura | |
| `--color-overlay` | `rgba(15, 23, 42, 0.40)` | Prose: modal mask | |

### Frontmatter tokens intentionally deferred

The remaining frontmatter tonal roles (`inverse-*`, `*-fixed`, `*-fixed-dim`,
`surface-tint`, `surface-variant`, `surface-container-*`, `outline-variant`) are not exposed
as semantic tokens yet. They are tonal variants of the palette above and can be added when a
real screen needs them. Exposing them now would create a second, competing color vocabulary.

## Typography

The type scale is applied exactly as written in the frontmatter, including the separate
mobile headline sizes. Persian text is set with generous line heights (for example 16/26 for
body text) to avoid ascender/descender collisions.

| Token | Size / line-height | Weight |
| --- | --- | --- |
| `headline-xl` | 32 / 44 px | 800 |
| `headline-xl-mobile` | 26 / 36 px | 800 |
| `headline-lg` | 24 / 34 px | 700 |
| `headline-lg-mobile` | 20 / 30 px | 700 |
| `headline-md` | 18 / 26 px | 700 |
| `body-lg` | 16 / 26 px | 500 |
| `body-md` | 14 / 22 px | 400 |
| `body-sm` | 12 / 18 px | 400 |
| `label-lg` | 14 / 20 px | 600 |
| `label-md` | 12 / 16 px | 600 |
| `label-sm` | 11 / 14 px | 500 |
| `metric-display` | 36 / 42 px | 800 |

## Radius

Both layers agree on the radius scale. The prose calls the `0.5rem` value “Base” while the
frontmatter calls it `DEFAULT`; the canonical name is **`--radius-base`** (8 px). The prose
“Rounded-lg (1rem)” maps to **`--radius-lg`** (16 px), used for cards and primary buttons.

## Spacing

The design mandates a 4/8 px rhythm. The named tokens (`space-xs` through `space-xl`) are
kept, together with responsive gutter and outer-margin tokens:

- Gutter: 16 px mobile / 20 px tablet / 24 px desktop
- Outer margin: 16 px mobile / 24 px tablet / 40 px desktop
- Content max width: 1200 px
- Control heights: 40 px small / 48 px default / 52 px input / 56 px large

The `layout-grid` utility (in `app/globals.css`) encodes the 4/8/12-column grid and
responsive gutters for page-level layouts. The application shell (`AppShell`) applies the
responsive outer margins inside the mobile `max-w-md` content column.

## Shadows

Taken verbatim from the Elevation section. Shadows are tinted teal/slate, never neutral
black.

## Breakpoints

- Mobile: `< 640px` (base styles)
- Tablet: `≥ 640px` (`sm`) to `< 1024px`
- Desktop: `≥ 1024px` (`lg`)

Tailwind's `md` (768 px) remains available as an additional refinement, but the layout
contract is expressed with `sm` and `lg`.

## Application chrome

The fixed mobile shell (header and bottom navigation) keeps its original lavender-white
palette, which is intentionally separate from the clinical content canvas. Its values are
exposed as `--color-shell-*`, `--color-emergency-*` and `--shadow-nav` so components never
need raw hex values while the existing appearance stays unchanged.
