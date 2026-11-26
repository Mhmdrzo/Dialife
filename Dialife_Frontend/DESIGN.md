---
name: Clinical Vitality & Renal Care
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#3e4947'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#6e7977'
  outline-variant: '#bdc9c6'
  surface-tint: '#006a63'
  primary: '#005c55'
  on-primary: '#ffffff'
  primary-container: '#0f766e'
  on-primary-container: '#a3faef'
  inverse-primary: '#80d5cb'
  secondary: '#1d4ed8'
  on-secondary: '#ffffff'
  secondary-container: '#4069f2'
  on-secondary-container: '#fffbff'
  tertiary: '#005e3f'
  on-tertiary: '#ffffff'
  tertiary-container: '#007952'
  on-tertiary-container: '#99ffcd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9cf2e8'
  primary-fixed-dim: '#80d5cb'
  on-primary-fixed: '#00201d'
  on-primary-fixed-variant: '#00504a'
  secondary-fixed: '#dce1ff'
  secondary-fixed-dim: '#b7c4ff'
  on-secondary-fixed: '#001551'
  on-secondary-fixed-variant: '#0039b5'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  headline-xl:
    fontFamily: Vazirmatn
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 44px
  headline-xl-mobile:
    fontFamily: Vazirmatn
    fontSize: 26px
    fontWeight: '800'
    lineHeight: 36px
  headline-lg:
    fontFamily: Vazirmatn
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 34px
  headline-lg-mobile:
    fontFamily: Vazirmatn
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 30px
  headline-md:
    fontFamily: Vazirmatn
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 26px
  body-lg:
    fontFamily: Vazirmatn
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 26px
  body-md:
    fontFamily: Vazirmatn
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Vazirmatn
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Vazirmatn
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Vazirmatn
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  label-sm:
    fontFamily: Vazirmatn
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
  metric-display:
    fontFamily: Vazirmatn
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 42px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-tablet: 1.25rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 1.5rem
  margin-desktop: 2.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

### Brand Personality & Mission
The design system for this clinical dialysis companion is built on three core pillars: **Restorative Serenity**, **Clinical Rigor**, and **Empathetic Clarity**. Renal care requires strict daily vigilance—fluid intake tracking, dialysis scheduling, blood pressure monitoring, and electrolyte control. Patients and caregivers often face cognitive overload, medical fatigue, and emotional anxiety. The visual direction actively neutralizes clinical sterile dread, replacing it with an uplifting, trustworthy, and life-affirming environment that honors clarity and precision.

### Target Audience & Accessibility Context
- **Primary:** Patients with chronic kidney disease (CKD) undergoing hemodialysis or peritoneal dialysis, spanning diverse age groups including older adults.
- **Secondary:** Family caregivers, nephrologists, and renal nurses reviewing clinical logs.
- **Cognitive & Physical Needs:** Visual legibility is paramount; patients often experience fatigue, fluctuating eyesight, or mild neuropathy. The interface enforces high contrast ratios, generous touch targets, clear RTL typographic hierarchies, and unambiguous data representations.

### Design Movement & Aesthetic Form
The system adopts **Modern Humanist Clinical** aesthetics with elements of **Tactile Soft Layering**:
- **Clean Whitespace & Surface Clarity:** Pristine, air-filled surfaces prevent sensory friction.
- **Micro-tactile Feedback:** Interactive components provide subtle, tangible depth rather than flat, ambiguous hit-areas.
- **RTL-First Flow:** All directional elements, charts, status chronologies, and progress bars are engineered natively for right-to-left layout dynamics.

## Colors

### Color Philosophy & Semantics
Color functions as a critical medical-grade feedback channel rather than simple decoration.

- **Primary Teal (`#0f766e`):** Represents purified hydration, cellular filtration, and medical equilibrium. Used for primary CTAs, main active navigational states, and key recovery anchors.
- **Secondary Deep Medical Blue (`#1d4ed8`):** Embodies institutional trust, nephrology protocols, laboratory readings, and clinical records.
- **Tertiary Vital Mint (`#10b981`):** Indicates stable physiological balance, optimal target ranges, safe fluid thresholds, and completed dialysate sessions.
- **Neutral Deep Slate (`#0f172a`):** Supplies ultra-crisp textual contrast without the harsh optical fatigue of pure black.

### Background, Elevation & Tonal Surface Strategy
- **Base Canvas:** Soft ice-mint tinted white (`#f0fdfa`) to evoke an airy, restorative feeling.
- **Elevated Surfaces:** Pure pristine white (`#ffffff`) for clinical cards, metric readouts, and modal dialogs.
- **Subtle Containers:** Cool soft cyan-gray (`#e6fffa` to `#ccfbf1`) for input fields, contextual notification chips, and telemetry groupings.

### Vital Status & Alert Palette
- **High-Risk & Fluid Breach (Coral Red):** `#ef4444` (with background tint `#fef2f2`) strictly reserved for excessive ultrafiltration weight gains, blood pressure spikes, or skipped sessions.
- **Fluid Limit Warning (Amber Coral):** `#f97316` (with background tint `#fff7ed`) applied when approaching daily liquid allowances (e.g., 85%+ consumed).
- **Informative Metric Notice:** `#0284c7` for device connectivity and lab report synchronization.

## Typography

### Typographic System for Persian Healthcare
The typography leverages **Vazirmatn**, a premier Persian typeface engineered specifically for legibility across digital interfaces, complex diacritics, and varied density contexts.

### Principles & Behavioral Rules
- **Persian Numerals (`fd` / Farsi Digits):** Clinical measurements (e.g., blood pressure `۱۲۰/۸۰`, daily intake `۷۵۰ میلی‌لیتر`, and dry weight `۶۸٫۴ کیلوگرم`) must use localized Persian numeral glyphs natively for consistency and immediate recognition.
- **Optical Weighting for Low Vision:** Due to diabetic retinopathy and ocular conditions frequently associated with renal failure, body weights default to `400` and `500` rather than ultra-thin cuts.
- **RTL Line Height Calibration:** Persian characters feature taller ascenders, lower descenders, and vertical dot patterns compared to Latin scripts. The system enforces generous line heights (e.g., 26px on a 16px body) to eliminate glyph collisions and ease scanning.
- **Metric Readouts (`metric-display`):** Large numeric data tokens are dedicated to fluid meters, countdown timers for dialysate dwell, and ultrafiltration targets.

## Layout & Spacing

### Layout Philosophy & Screen Adaptation
The app utilizes a fluid, grid-bound layout optimized for one-handed mobile interactions while seamlessly expanding to multi-column dashboards on tablets for clinical rounds:
- **Mobile (< 640px):** 4-column layout. 16px (`1rem`) outer canvas margin and 16px gutters. Key operational controls are docked to bottom thumb zones.
- **Tablet (640px – 1024px):** 8-column layout. 20px gutters and 24px margins. Enables a side-by-side view of fluid tracking alongside daily vital sign logs.
- **Desktop / Clinical Workstation (> 1024px):** 12-column layout. 24px gutters and 40px margins with fixed max-content bounds (1200px) to prevent excessive line length.

### RTL Spacing & Directionality Flow
- Margins and paddings follow logical properties (`margin-inline-start`, `padding-inline-end`).
- Progression sweeps naturally from right to left: fluid bars fill from right to left, and step-based dialysis cycles advance rightward to leftward.
- Spacing rhythm is anchored to an uncompromising 4px/8px scale, maintaining reliable cadence between clinical metrics and their diagnostic labels.

## Elevation & Depth

### Tonal Hierarchy & Ambient Light
Depth in this system conveys diagnostic priority and interaction state rather than ornamental decoration. Shadows are lightly tinted with clinical cyan-slate to emulate clean daylight on sterile glass:

1. **Flat Base Canvas (Level 0):** `#f0fdfa` (Soft Glacier Mint). Ground plane for background tasks.
2. **Elevated Cards (Level 1):** `#ffffff` with a soft diffuse shadow: `0 2px 8px -2px rgba(15, 118, 110, 0.06), 0 1px 3px 0 rgba(15, 23, 42, 0.04)`. Low-contrast perimeter stroke (`1px solid #ccfbf1`). Used for vital metric summaries and treatment modules.
3. **Interactive & Active Containers (Level 2):** Elevated interactive components, floating action buttons (FAB for quick fluid entry), and active dialysis timer cards use `0 10px 20px -5px rgba(15, 118, 110, 0.12), 0 4px 6px -2px rgba(15, 23, 42, 0.05)`.
4. **Modals & Critical Emergency Sheets (Level 3):** Modal overlays and severe risk alerts use `0 20px 25px -5px rgba(15, 23, 42, 0.18), 0 8px 10px -6px rgba(15, 23, 42, 0.10)` alongside a 12px backdrop blur (`backdrop-filter: blur(12px)`) on an alpha-tinted mask (`rgba(15, 23, 42, 0.40)`).

### Ghost Borders & Micro-Separators
To keep visual noise minimal for stressed users, borders are never harsh. Structural separation relies on low-contrast tint lines (`rgba(15, 118, 110, 0.12)`) and light ambient shifts between surfaces.

## Shapes

### Shape Language & Philosophy
The interface uses a **Rounded (`2`)** shape system (base `0.5rem` / 8px). This strikes a precise balance between clinical structure and organic, gentle approachability.

### Radius Tokens Application
- **Base (0.5rem / 8px):** Input text fields, table cells, metric badge tags, micro-buttons, and inline data indicators.
- **Rounded-lg (1rem / 16px):** Primary clinical cards, summary modules, session progress containers, and dialog bodies.
- **Rounded-xl (1.5rem / 24px):** Bottom sheets, hero fluid-intake gauges, and floating medication drawers.
- **Full / Pill (`9999px`):** Status pills (e.g., «طبیعی», «هشدار»), floating action buttons, and segmented selection controls.

## Components

### 1. Buttons
- **Primary Action (e.g., «ثبت مصرف مایعات», «شروع دیالیز»):** Solid teal `#0f766e` with white typography, minimum height 48px to guarantee touch accessibility, rounded-lg (16px). Active tap scale `0.98`.
- **Secondary Action (e.g., «گزارش آزمایشگاهی»):** Deep medical blue `#1d4ed8` on a soft ice-blue surface (`#eff6ff`), border `1px solid #bfdbfe`.
- **Destructive/Emergency Action:** Coral red `#ef4444` surface with white text, used for fluid threshold alerts or emergency contact calling.

### 2. Clinical Metric Cards (Card System)
- **Container:** Pure white `#ffffff`, rounded-lg (16px), 1px border (`#ccfbf1`), elevated with Level 1 soft teal shadow.
- **Header:** Title aligned right in `headline-md` `#0f172a`, with a status badge aligned left in `label-sm` with pill radius.
- **Data Body:** High-contrast `metric-display` numbers paired with secondary Persian units (e.g., «میلی‌لیتر» or «کیلوگرم») in `body-sm`.
- **Trend Indicator:** Mini directional arrows paired with contextual color (`#10b981` for optimal stability, `#f97316` for upward fluid creep).

### 3. Fluid Balance Tracker (Circular & Linear Gauges)
- **Visual Structure:** A large, centered circular dial representing current fluid volume relative to dry weight and daily cap.
- **Progress Arc:** Dynamic color interpolation:
  - 0% to 75%: Soothing clinical teal (`#0f766e`) and mint (`#10b981`).
  - 75% to 90%: Warning amber (`#f97316`).
  - 90%+: High-risk coral red (`#ef4444`) accompanied by an inline warning chip.
- **RTL Fluid Progress Bar:** Fills seamlessly from right to left, showing total remaining capacity clearly.

### 4. Input Fields & Steppers
- **Height & Spacing:** Minimum height 52px, padding-inline 16px, background `#f8fafc`.
- **State Borders:** Default 1px solid `#cbd5e1`; focused state elevates to 2px solid `#0f766e` with a soft teal aura ring (`rgba(15, 118, 110, 0.15)`).
- **Number Incrementor (Quick Add):** Dedicated `+` and `−` tactile pill buttons flanking the input for effortless fluid logging (e.g., +50cc, +100cc, +250cc).

### 5. Status Badges & Chips
- **Success / Normal Range:** Background `#ecfdf5`, text `#065f46`, border `#a7f3d0`.
- **Caution / Near Cap:** Background `#fff7ed`, text `#9a3412`, border `#fed7aa`.
- **Alert / Overload:** Background `#fef2f2`, text `#991b1b`, border `#fecaca`.
- **Dialysis Cycle Pill:** Pill-shaped, background `#f0fdfa`, text `#0f766e`, bold Persian numerals.

### 6. Lists & Dialysis Log Rows
- **List Items:** Horizontal card items with right-border accent strips (4px width) indicating state: Green for completed cycle, Amber for skipped, Teal for active.
- **Metadata Alignment:** Session start time and ultrafiltration volume right-aligned; clinical notes, nurse signature badge, or status icons left-aligned.

### 7. Selection Controls (Checkboxes & Radios)
- **Geometry:** 22px × 22px hit areas with rounded-sm (4px) for checkboxes and full pill circles for radio selectors.
- **Selected State:** Teal `#0f766e` fill with crisp white checkmark vector. Unselected uses a 2px outline in `#94a3b8` on white.