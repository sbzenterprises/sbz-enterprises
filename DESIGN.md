# SBZ ENTERPRISES Design System

## Brand Identity
Industrial B2B petroleum equipment supplier. Professional, technical, authoritative tone. Independent multi-brand sourcing positioning.

## Palette (OKLCH)

| Token              | Light           | Dark            | Purpose                        |
|:-------------------|:----------------|:----------------|:-------------------------------|
| Primary            | `0.25 0.08 254` | `0.65 0.18 41`  | Dark navy, buttons, section bg |
| Secondary          | `0.55 0.15 41`  | `0.22 0.04 254` | Gold accents, highlights       |
| Accent             | `0.65 0.18 41`  | `0.68 0.19 41`  | Gold CTA, interactive elements |
| Foreground         | `0.15 0 0`      | `0.95 0 0`      | Text on light / dark           |
| Background         | `0.98 0 0`      | `0.12 0.03 254` | Page background                |
| Card               | `0.96 0 0`      | `0.16 0.04 254` | Card / surface backgrounds     |
| Muted              | `0.92 0 0`      | `0.22 0.04 254` | Disabled, secondary text       |
| Border             | `0.88 0 0`      | `0.25 0.04 254` | Subtle dividers                |
| Destructive        | `0.55 0.22 25`  | `0.65 0.19 22`  | Error, warning states          |

## Typography

| Scale   | Font              | Size    | Weight  | Use                      |
|:--------|:------------------|:--------|:--------|:-------------------------|
| Display | Plus Jakarta Sans | 36–48px | 700     | Hero titles, h1          |
| Heading | Plus Jakarta Sans | 24–28px | 600     | Section headers, h2–h3   |
| Body    | Plus Jakarta Sans | 14–16px | 400     | Content, descriptions    |
| Mono    | JetBrains Mono    | 12–14px | 400     | Code, technical specs    |

## Structural Zones

| Zone          | Background      | Border                   | Elevation | Use                                |
|:--------------|:----------------|:-------------------------|:----------|:-----------------------------------|
| Hero          | `primary`       | Gold accent bottom line  | Elevated  | Page header, CTAs, large imagery   |
| Content       | `background`    | None                     | Flat      | Main body sections                 |
| Card          | `card`          | `border` subtle          | Subtle    | Product listings, features         |
| Section Alt   | `muted/10`      | `border` subtle          | Flat      | Alternating section backgrounds    |
| Footer        | `background`    | `border` top             | Flat      | Contact, legal, social             |

## Utility Classes

- `.hero-section` — Hero backgrounds with primary + text-primary-foreground
- `.gold-divider` — Border accent for section dividers
- `.card-industrial` — Card with minimal radius, subtle shadow, border
- `.button-gold` — Gold button with hover state, smooth transition
- `.text-gold` — Accent-colored text for highlights

## Visual Craft

**Shape Language**: Minimal radius (0–4px), precision-focused grid layouts, clean edges (no rounded corners except soft utilities).

**Background Patterns**: Subtle industrial grid pattern in hero section (optional). Solid colors elsewhere.

**Shadows**: Subtle elevation shadows (`shadow-subtle`, `shadow-elevated`). No glow, no neon.

**Animations**: Fade-in (0.4s), slide-up (0.5s) for entrance. Smooth transitions (0.3s) for interactive states.

**Icons**: Navy fill, gold for active/hover states. 24px default size.

## Responsive Design

- **Mobile First**: Designed for 320px+ screens, scaled to desktop (768px+, 1024px+).
- **Hero**: Full viewport height on mobile, 60vh on desktop.
- **Cards**: 1-column mobile, 2–3 columns tablet, 3–4 columns desktop.
- **Typography**: Scaled proportionally (h1: 32px mobile → 48px desktop).

## Dark Mode

Default: Dark mode active. Light mode available but dark is primary aesthetic.

## Legal Disclaimer

"This website is an independent industrial supply platform. All trademarks, logos, and brand names are property of their respective owners and are used strictly for identification/reference purposes only."
