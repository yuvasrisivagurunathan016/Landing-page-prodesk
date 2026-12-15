# Prodesk IT – Digital Agency Landing Page (`IT & Engineering Services`)

## Project Introduction

A modern digital agency landing page for **Prodesk IT – IT & Engineering Services**, built with semantic **HTML5**, **Tailwind CSS v4**, and **Vanilla JavaScript**. It features asymmetric editorial layouts, optimized **WebP** commercial photography, a refined **Sage Green & Cream** dual-theme system, and responsive support from `320px` mobile up to `1440px` desktop.

## Architecture & Tech Stack

- **HTML5**: Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), skip navigation link, ARIA labels, and SEO metadata.
- **Tailwind CSS v4** (`src/input.css` -> compiled `css/style.css`): Mobile-first responsive utilities, CSS Grid & Flexbox layouts, custom `@custom-variant dark` theme tokens, sticky glassmorphism navigation, and `prefers-reduced-motion` support.
- **Vanilla JavaScript** (`js/script.js`): `localStorage` theme persistence (`prodesk-it-theme`), accessible mobile drawer, scroll-spy active section highlighting, service CTA pre-selection, form validation, and `IntersectionObserver` section reveals with timeout fallback.

## Website Sections

1. **Sticky Glassmorphism Navigation Bar** — Official Prodesk IT logo + tagline, navigation links, dark/light theme toggle, `Let's Talk` CTA, and accessible mobile drawer.
2. **Hero Section** — Split-screen layout featuring `"Transforming Ideas Into Digital Experiences."`, capability pillars, primary/secondary CTAs, and workspace photography.
3. **Core Digital Standards Strip** — Clean capability alignment strip (`Search Architecture`, `Responsive Web`, `Campaign Analytics`, `WCAG Accessibility`, `Core Web Vitals`) with zero fabricated third-party logos.
4. **About Prodesk IT** — Asymmetric layout pairing team collaboration photography with Prodesk IT's engineering-meets-creative narrative.
5. **Services Overview** — Three-discipline overview strip linking directly to each bespoke showcase.
6. **Digital Marketing Showcase** — Campaign management, social media marketing, and brand growth.
7. **SEO Services Showcase** — Search optimization, keyword research, and technical website visibility.
8. **Web Development Showcase** — Responsive websites, modern interfaces, and scalable web solutions.
9. **Why Choose Prodesk IT** — Four-pillar editorial grid highlighting engineering rigor and accessible craft.
10. **Our Work / Capability Showcase** — Asymmetric 12-column portfolio grid featuring representative digital capability archetypes.
11. **Project Inquiry CTA Banner** — Architectural callout banner linking directly to the project brief form.
12. **Contact Section** — Office collaboration photography paired with an interactive, service-aware inquiry form.
13. **Premium Footer** — Official Prodesk IT logo, navigation links, service links, social placeholders, and `© 2026 Prodesk IT. All Rights Reserved.`

## Folder Structure

```text
prodesk-it/
│
├── index.html
├── package.json
├── .gitignore
├── README.md
├── Prompts.md
│
├── src/
│   └── input.css
│
├── css/
│   └── style.css          # Compiled & minified Tailwind CSS bundle
│
├── js/
│   └── script.js
│
└── assets/
    ├── images/
    │   ├── prodesk-logo.png        # Official uploaded logo (400x400, preserved intact)
    │   ├── hero-workspace.webp
    │   ├── about-workspace.webp
    │   ├── digital-marketing.webp
    │   ├── seo-service.webp
    │   ├── web-development.webp
    │   ├── contact-meeting.webp
    │   ├── work-platform.webp
    │   └── work-engineering.webp
    └── icons/
        └── README.txt
```

## Development & Build Commands

The compiled `css/style.css` works standalone with zero runtime build required (e.g., VS Code Live Server or static hosting). If editing Tailwind utility classes or theme tokens in `src/input.css`:

```bash
npm install
npm run build:css
```

For live recompilation while editing:

```bash
npm run watch:css
```

## Theme System

- **Light Mode (`:root`)**: White header, hero, and primary sections (`#FFFFFF`), warm alternate sections (`#F7F6F4`), charcoal headings (`#17191D`), grey body text (`#626773`), golden accents (`#D9A441` / `#B88632` / `#F2D9A0`), and a full-width deep black 4-column footer (`#101114`).
- **Dark Mode (`body.dark-mode`)**: Deep black main background (`#101110`), dark secondary sections (`#17191E`), cards (`#1D2026`), white headings (`#FFFFFF`), light body text (`#C5C7CE`), and golden primary buttons & icons (`#D9A441`).
- **Persistence**: Respects system color scheme on first visit and saves manual toggle choices in `localStorage` under `prodesk-it-theme`.

## Deployment (GitHub + Vercel / Netlify)

1. Commit `index.html`, `css/style.css`, `js/script.js`, `src/input.css`, `package.json`, and `assets/` (excluding `node_modules/` via `.gitignore`).
2. Deploy `prodesk-it/` as a static site or via Vercel/Netlify (Build Command: `npm run build:css`, Output Directory: `.`).
3. Verify the deployed live URL with Google Lighthouse in Chrome DevTools.
