---
name: "Sanskar Lab"
description: "Light-mode editorial engineering portfolio system with warm alabaster surfaces, terracotta-vermilion accents, angular display typography, and fluid kinetic motion."
---

## Overview

**Sanskar Lab** is the personal engineering portfolio and interactive system showcase for Sanskar Bandgar (`sb.`), an independent full-stack developer and AI systems builder from Satara, India. The design system pairs a warm alabaster light stage with terracotta-vermilion primary accents, clean editorial spacing, and rich kinetic micro-interactions.

- **Brand Personality:** Approachable, precision-engineered, kinetic, and uncluttered — built for startup founders, engineering leads, and product builders evaluating real technical craft.
- **Visual Direction:** A light-mode editorial-lab aesthetic with generous breathing room, crisp hairline dividers, interactive project sandboxes, and smooth scroll-linked and hover animations. Strictly zero blue hues anywhere in the palette.

## Colors

The palette is built on a warm alabaster light stage (`surface`) and pure white elevated cards (`surface-container-lowest`) paired with a rich terracotta-vermilion (`primary`) for primary actions and active highlights. Warm amber (`warning`), emerald (`success`), and crimson (`error`) are reserved strictly for functional system and availability status.

```yaml
colors:
  primary: "#A6330C"
  on-primary: "#FFFFFF"
  primary-container: "#C84B24"
  on-primary-container: "#FFFAFF"
  secondary: "#8D4D39"
  on-secondary: "#FFFFFF"
  secondary-container: "#FDAA91"
  on-secondary-container: "#783C2A"
  surface: "#FDF9F3"
  surface-dim: "#DED9D4"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F8F3ED"
  surface-container: "#F2EDE8"
  surface-container-high: "#ECE7E2"
  surface-container-highest: "#E6E2DD"
  on-surface: "#1C1B18"
  on-surface-variant: "#58413B"
  outline: "#8C7169"
  outline-variant: "#E0BFB7"
  inverse-surface: "#32302D"
  inverse-on-surface: "#F5F0EB"
  success: "#15803D"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A three-voice typographic system balances angular futuristic impact with technical precision:

- **Chakra Petch** (`headline` / `display`) drives monumental, tightly tracked uppercase display headlines and section anchors. Never use at tiny UI sizes where stencil/angular cuts lose clarity.
- **Space Grotesk** (`body`) handles all narrative copy, project descriptions, and readable UI content with clean geometric proportions.
- **IBM Plex Mono** (`mono` / `label`) powers razor-sharp HUD telemetry, coordinate tags, stack badges, terminal logs, and interactive control labels.

```yaml
typography:
  display-lg:
    fontFamily: "Chakra Petch"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 68px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Chakra Petch"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Chakra Petch"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Chakra Petch"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Chakra Petch"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Chakra Petch"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Chakra Petch"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Space Grotesk"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Space Grotesk"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.6px
  label-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

The desktop shell uses a **Hairline-Bounded Left Spine** (`64px`–`72px` persistent vertical rail with rotated section markers and brand anchor) framing a fluid central engineering workspace (max content width `1280px`) and a slim right telemetry/status rail on wide viewports. On mobile (`<= 768px`), the left spine collapses into a compact sticky top bar with a bottom hairline rule and menu trigger. All spacing adheres strictly to a `4px`/`8px` architectural grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Depth is achieved through **tonal carbon stepping** (`surface` -> `surface-container-low` -> `surface-container` -> `surface-container-high`) separated by crisp `1px` `outline-variant` hairlines, rather than heavy drop shadows or frosted-glass blurs. Interactive hardware modules use recessed dark display wells (`surface-container-lowest`) with subtle inner contrast and tactile corner bolt indicators.

## Shapes

Architectural sharpness defines the system: structural panels, terminal windows, and hardware modules use tight `4px`–`8px` corners, while primary action pills and status indicators use full-pill `9999px` radii to create unmistakable contrast between static chassis and interactive triggers.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion feels crisp, mechanical, and immediate — like a calibrated hardware switch or terminal readout. Button presses and tab switches snap within `120ms`; panel reveals and drawer transitions decelerate smoothly over `280ms`; ambient ticker/marquee motion runs continuously at a calm, readable pace and pauses on hover. All animations honor `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  snap:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  panel-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  panel-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Confident, technical, and grounded — pairing sharp engineering clarity with real-world project outcomes. Avoid empty hype words ("reimagine", "seamlessly", "synergy").
- **Capitalisation:** Uppercase for `IBM Plex Mono` HUD micro-labels and `Chakra Petch` hero/section anchors; sentence case for body copy, project descriptions, and conversational CTAs.
- **Action Labels:** Verb-led and specific (`Explore work`, `Run NeuroDesk demo`, `Copy email`, `Open command palette`).
- **Numbers & Dates:** Use `tabular-nums` for all years, version tags, latency metrics, and index numbers (`01`, `2024 – 2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
