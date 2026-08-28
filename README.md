# Lithos Interactive — Finasyt Experience

Immersive, scroll-driven discovery platform exploring geology, field guides, and curated learning journeys with fluid interactions, reveal effects, and responsive storytelling.

**Live Demo:** https://gourab775.github.io/finasyt-interactive

**Category:** Education / Interactive Experience

**Stack:** React 19 · TypeScript · Vite 8 · Tailwind CSS v4 · Lucide Icons

## Overview

Lithos Interactive is a premium frontend experience that turns geological storytelling into an interactive narrative. The workspace blends cinematic hero reveals, modular content sections, and polished responsive navigation to guide visitors through courses, field guides, geology insights, pricing plans, and live tours. Designed for performance and extensibility, it delivers a cohesive editorial flow with maintainable, component-driven architecture ready for enterprise deployment.

## Features

- **Cinematic Reveal Hero** — Dual-layer background with cursor-following reveal, smooth RAF animation, and parallax storytelling.
- **Modular Content Sections** — Dedicated components for Course, Field Guides, Geology, Plans, and Live Tour with reusable layout patterns.
- **Responsive Navigation** — Fixed header with desktop pill navigation and mobile slide-over drawer with focused accessibility states.
- **Design System Ready** — Tailwind-driven tokens, Inter + Playfair typography, and consistent spacing for rapid brand customization.
- **Performance Optimized** — Vite build, lightweight state, and GPU-friendly transitions for smooth 60fps interactions.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript 6, Vite 8 |
| Styling | Tailwind CSS v4, Inter / Playfair, CSS animations |
| Icons | Lucide React |
| Tooling | Oxlint, TypeScript strict, Vite HMR |
| Deployment | GitHub Pages / EdgeOne / Any static host |

## Project Structure

```
finasyt-interactive/
├── src/
│   ├── App.tsx                 # Layout, navigation, hero with reveal layer
│   ├── CourseSection.tsx       # Course overview
│   ├── FieldGuidesSection.tsx  # Field guides collection
│   ├── GeologySection.tsx      # Geology storytelling
│   ├── PlansSection.tsx        # Pricing / plans
│   ├── LiveTourSection.tsx     # Live tour CTA
│   ├── Footer.tsx              # Footer + links
│   ├── RevealLayer.tsx         # Cursor-driven reveal effect
│   ├── GlossySection.tsx       # Glossy UI section
│   ├── assets/                 # Static assets
│   ├── index.css               # Global styles & tokens
│   └── main.tsx                # App entry
├── services/                   # Optional backend service layer (extend as needed)
│   └── _shared.ts              # Service helpers (add endpoints here)
├── public/                     # Static public assets
├── index.html
├── vite.config.ts
└── package.json
```

> `services/` is reserved as the canonical service directory for future backend extensions and aligns with the workspace service convention.

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Environment Variables

This is a frontend-only experience and runs without required environment variables. For future service integrations:

| Variable | Required | Description |
|----------|----------|-------------|
| `SERVICE_API_KEY` | No | Platform gateway key if adding service endpoints. |
| `SERVICE_BASE_URL` | No | Gateway base URL, e.g. `https://gateway.edgeone.link/v1` |
| `SERVICE_MODEL` | No | Model identifier for service-backed features |

> Note: `SERVICE_*` is an alias for `AI_GATEWAY_*` for backward compatibility.

### Development

```bash
npm run dev
```

Open http://localhost:5173

### Build

```bash
npm run build
npm run preview
```

## Deployment

### GitHub Pages

Vite outputs to `dist`. Deploy via `gh-pages` or GitHub Actions:

```bash
npm run build
# deploy dist/ to gh-pages branch
```

Live Demo: https://gourab775.github.io/finasyt-interactive

### EdgeOne / Static Hosts

Standard Vite static build. Set `base` in `vite.config.ts` if deploying under a sub-path and publish `dist/` to EdgeOne, Netlify, Vercel, or any static host.

## Customization

- **Branding:** Update typography in `src/index.css` and `App.tsx`, and theme colors in Tailwind config. Replace hero images `BG_IMAGE_1` / `BG_IMAGE_2` in `App.tsx`.
- **Sections:** Edit `CourseSection.tsx`, `FieldGuidesSection.tsx`, `GeologySection.tsx`, `PlansSection.tsx`, `LiveTourSection.tsx`, and `Footer.tsx` to adjust copy, layout, and CTAs.
- **Interactions:** Tune reveal behavior in `RevealLayer.tsx` and scroll anchors in `App.tsx` (`navLinks`, `scrollTo`).
- **Services:** Add backend handlers under `services/` and wire to frontend via fetch for dynamic content or bookings.
- **Linting:** Oxlint rules in `.oxlintrc.json`; enable type-aware rules for stricter checks.

## License

MIT
