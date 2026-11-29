# Syahbudin Hamzah Hasan Portfolio

Personal portfolio website for **Syahbudin Hamzah Hasan** (Research & Teaching Assistant in Telecommunication Systems, Universitas Pendidikan Indonesia), built with **React 19**, **TypeScript**, and **Vite**.

## Features

- **Bilingual Support (ID / EN):** Instant language toggle across all sections and dialogs.
- **Adaptive Light & Dark Theme:** Uses modern CSS `color-scheme: light dark`, `light-dark()` tokens, and a two-state override toggle that restores OS sync when reverted.
- **Interactive Visuals:** Full-page scroll-reactive signal canvas, 3D-tilt Hero pillar cards, interactive MikroTik multi-router segmentation topology, animated RF and fiber-optic project visuals, scroll-spy navigation capsule, and wide-screen side rails.
- **Accessible Native Modals:** Native `<dialog>` case-study modal and mobile navigation drawer with `closedby="any"` light-dismiss fallback and CSS `overscroll-behavior` scroll containment.

## Project Structure

```text
.
├── public/
│   ├── assets/syahbudin-profile.jpg
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/        # Header, Footer, SideRails, ScrollProgressOrb, PageSignalBackground, MagneticCursor
│   │   ├── sections/      # Hero, AboutSection, TimelineSection, ProjectsSection, CertificationsSection, ContactSection
│   │   └── ui/            # Icons, PixelWordmark, CaseStudyDialog, NetworkTopologyDiagram, ProjectVisuals
│   ├── data/
│   │   └── profile.ts     # Single source of truth for bilingual portfolio content
│   ├── hooks/             # useThemeScheme, useActiveSection, useScrollFallback, useDialogLightDismiss
│   ├── styles/            # tokens.css, base.css, motion.css
│   ├── types/             # Shared TypeScript interfaces
│   ├── App.tsx
│   └── main.tsx
├── DESIGN.md              # Visual identity, WCAG AA contrast tokens, and design rules
├── index.html
├── tsconfig.json
└── vite.config.ts
```

## Development

Requirements: **Node.js 20+** and **npm**.

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Type-check with TypeScript
npm run typecheck

# Build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

## Updating Content

All profile copy, experiences, education entries, projects, and certifications live in `src/data/profile.ts`. Update entries there to reflect new work without modifying component logic.
