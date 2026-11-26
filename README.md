# Velvex Labs

Website for **Velvex Labs** ([velvexlabs.in](https://velvexlabs.in)) — an independent design and engineering studio treating brand identity, editorial web design, and software architecture as one discipline.

## Stack

- **Framework**: Next.js 14 (App Router, React Server Components by default)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS + CSS custom-property design tokens (Light & Dark themes)
- **Typography**: Fraunces (Display), Instrument Sans (Body), IBM Plex Mono (Technical Metadata)
- **Transactional Email**: Resend via `/api/contact`

## Architecture & Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Studio overview, discipline, selected work dossier, working flow preview, journal |
| `/work` | Full project archive with Client / Studio Study filters and specification preview |
| `/work/[slug]` | Individual project case study with deliverables, stack, palette tokens, and narrative |
| `/services` | Dedicated capabilities grouped by Identity, Engineering, Stewardship, and Automation |
| `/process` | 4-phase, 9-stage working flow detailing activities, client inputs, and exit artifacts |
| `/pricing` | Starting ranges, milestone split (`40 / 30 / 30`), and scope summaries |
| `/about` | Studio ethos, engineering baseline, and core principles |
| `/journal` | Filterable essays on design, engineering, and web performance |
| `/journal/[slug]` | Long-form article layout with structured JSON-LD metadata |
| `/contact` | Validated intake brief wired to `/api/contact` |
| `/privacy` | Privacy Policy (zero third-party tracking cookies, explicit data-retention & rights) |
| `/terms` | Terms of Use |

## Local Development

```bash
cp .env.example .env.local
# Add RESEND_API_KEY and RESEND_FROM_EMAIL in .env.local
npm install
npm run dev
```

## Production Verification

```bash
npm run lint
npm run build
npm start
```
