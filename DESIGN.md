# DESIGN.md

## 1. Design Read & Three Dials

> Reading this as: Personal telecommunication and network engineering portfolio for recruiters, academic peers, and engineering teams, in a Bold Editorial Gallery & Pixel-Modular style grounded in the user's visual reference, dial **ENERGY 3 / RHYTHM 3 / MOTION 3**.

| Dial | Level | Application |
| :--- | :---: | :--- |
| **ENERGY** | **3 (Bold)** | Monumental custom pixel-modular display wordmark in the Hero, editorial LinkedIn portrait blended cleanly into the alabaster gallery canvas, floating dark-apricot capsule navigation, and a high-contrast dark contact band. |
| **RHYTHM** | **3 (Mixed)** | Distinct composition per section: Centered Gallery Hero + 3 frosted pillar tiles -> Asymmetric 3-project showcase + network topology SVG -> 2-column About + interactive VSWR standing-wave instrument -> Tabbed Timeline -> Searchable Certification Ledger -> Notes & Print-ready CV -> Full-bleed dark Contact band -> Minimal 1-row Colophon. |
| **MOTION** | **3 (Choreography)** | One-shot entrance choreography on Hero, CSS scroll-driven progress & reveal (`animation-timeline: scroll()` and `view()` with `IntersectionObserver` fallback), live interactive VSWR standing-wave physics, and native `<dialog>` transitions. Zero endless pulsing loops; honors `prefers-reduced-motion: reduce`. |

## 2. Identity & Motif ("Gallery Pixel-Signal")

- **Owner:** Syahbudin Hamzah Hasan (`He/Him`)
- **Role:** Research & Teaching Assistant, Telecommunication Systems, Universitas Pendidikan Indonesia
- **Identity Motif:** 3-square pixel cluster (`▪`) and custom pixel-stepped architectural wordmark (`HAMZAH`) paired with clean geometric pixel glyphs (`+`, octagon ring, signal cross) and real RF/network engineering schematics.
- **Centerpiece Visual:** Clean local LinkedIn portrait (`public/assets/syahbudin-profile.jpg`, unframed without `#OpenToWork` badge) softly feathered into the gallery background, anchored by 3 Hero pillar cards (**Project**, **Rekam Jejak**, **Sertifikasi**) and a personal introduction block directly underneath.

## 3. Verified Color Palette (WCAG AA/AAA, R-25 & R-29)

### Light Mode (Default: Studio Gallery Alabaster)
- `--bg-canvas`: `#F7F7F5`
- `--bg-surface`: `#FFFFFF`
- `--bg-muted`: `#EFEFE9`
- `--ink-primary`: `#111111` (17.60:1 on `#F7F7F5`)
- `--ink-secondary`: `#454542` (8.97:1 on `#F7F7F5`)
- `--ink-muted`: `#595954` (6.57:1 on `#F7F7F5`)
- `--border-subtle`: `#767670` (4.26:1 non-text on `#F7F7F5`)
- `--pill-bg`: `#141414`, `--pill-ink`: `#F7F7F5` (17.17:1)
- `--accent`: `#FF9E57`, `--accent-ink`: `#111111` (9.24:1)
- `--accent-text`: `#B54B07` (4.93:1 on `#F7F7F5`)
- `--hero-glass-bg`: `rgba(247, 247, 245, 0.86)`

### Dark Mode (Studio Darkroom)
- `--bg-canvas`: `#111110`
- `--bg-surface`: `#1B1B19`
- `--bg-muted`: `#232320`
- `--ink-primary`: `#F5F5F2` (17.30:1 on `#111110`)
- `--ink-secondary`: `#B8B8B0` (9.47:1 on `#111110`)
- `--ink-muted`: `#8E8E86` (5.73:1 on `#111110`)
- `--border-subtle`: `#6E6E68` (3.92:1 non-text on `#111110`)
- `--pill-bg`: `#1D1D1B`, `--pill-ink`: `#F5F5F2`
- `--accent`: `#FF9E57`, `--accent-ink`: `#111110` (9.25:1 on `#111110` & `#FF9E57`)
- `--accent-text`: `#FF9E57` (9.25:1 on `#111110`)
- `--hero-glass-bg`: `rgba(22, 22, 20, 0.86)`

## 4. Typography (R-06)

- **Hero Wordmark:** Custom geometric pixel-modular SVG (`HAMZAH`) wrapping accessible `<h1>` text.
- **Headings & Body:** `Plus Jakarta Sans` (400, 500, 600, 700, 800) with fluid `clamp()` sizing.
- **Technical Telemetry:** `IBM Plex Mono` (400, 500) strictly for Credential IDs, dates, VSWR telemetry, and hardware counts.

## 5. Owner-Approved R-37 Overrides & Purpose Log (R-31)

- **R-10 Override (Approved by Owner):** Frosted glass (`backdrop-filter: blur(16px)`) is applied strictly to the Hero's 3-pillar overlay cards (matching the owner's uploaded visual reference) with an 86% scrim for WCAG AA legibility over the portrait. Zero glassmorphism is used on the navbar, below-the-fold cards, or modals.
- **R-11 Override (Approved by Owner):** Pill radius (`999px`) is reserved deliberately for the floating center navigation capsule and its primary CTA; below-the-fold components use architectural radii (`6px`, `10px`, `12px`, `14px`).
- **R-04 Icons:** Custom geometric pixel glyphs for the 3 Hero pillars + minimal functional UI icons (menu, theme, close, copy, external arrow, print).
- **R-08 Arrows:** `↗` appears only on genuine external domain links (LinkedIn, Credly, Accredible, Dicoding, TP-Link).
- **R-12 Shadows:** Applied selectively to floating elevation layers (center nav capsule, Hero glass cards, native `<dialog>` modals); content sections sit flat with `1px` borders.
- **R-02 / R-15 / R-16 / R-38:** Zero em dashes, zero generic CTAs, zero AI buzzwords, zero fabricated metrics or testimonials.
