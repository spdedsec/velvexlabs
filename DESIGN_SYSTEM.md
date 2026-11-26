# Velvex Labs — Design System Specification

Single source of truth for visual tokens, typography roles, and engineering constraints across `velvexlabs.in`.

## Color Tokens (`app/globals.css` & `tailwind.config.ts`)

| Token | Light Mode | Dark Mode | Role |
| :--- | :--- | :--- | :--- |
| `paper` | `#F2EDE4` | `#14120F` | Primary page canvas |
| `surface` | `#EAE3D6` | `#1D1A15` | Recessed cards, specification panels, footer |
| `ink` | `#1F1B16` | `#EDE6D8` | Primary headings and body copy |
| `ink-muted` | `#625C55` | `#AAA090` | Secondary prose, captions, metadata |
| `rule` | `#C9BEA8` | `#362F27` | 1px structural hairlines and table dividers |
| `walnut` | `#6B5142` | `#D9A981` | Interactive links, active highlights, accents |
| `sage` | `#5C644C` | `#A8AF8E` | Eyebrows, indices, status tags |

All foreground/background pairs meet WCAG AA contrast ($\ge 4.5:1$ for normal text).

## Typography Roles

- **`font-display` (Fraunces)**: Page titles (`display-xl`, `display-lg`, `display-md`), pull headings, and project titles. Never used for body paragraphs or UI buttons.
- **`font-body` (Instrument Sans)**: Reading prose (`body-lg`, `body`), form controls, and descriptions.
- **`font-mono` (IBM Plex Mono)**: Section indices, dates, pricing figures (`tabular-nums`), eyebrows, and buttons.

## Layout & Engineering Rules

- **Consistent Grid**: `container-editorial` (`max-w-[84rem]`) paired with `15rem–18rem` left index rails on wide viewports and `max-w-prose` (`42rem`) reading widths.
- **Server-First**: Default to React Server Components. Use `"use client"` strictly for stateful interactions (navigation drawer, theme toggle, archive filters, dossier hover selection, contact form).
- **Zero Bloat**: No third-party animation engines, custom cursors, scroll-hijacking libraries, or full-screen transition curtains.
- **Accessibility**: Native semantic elements (`<details>`, `<nav>`, `<dl>`), visible walnut focus rings, skip-to-content link, and full `prefers-reduced-motion` support.
