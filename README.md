<div align="center">

<br />

<img src="assets/readme-showcase.webp" alt="Liquid Glass Developer Portfolio & Little World — Live Animated Walkthrough" width="840" />

<br />

<sub><i>Live reference deployment: <a href="https://imsutirtha.github.io/">imsutirtha.github.io</a> &nbsp;·&nbsp; Interactive world: <a href="https://imsutirtha.github.io/world/">imsutirtha.github.io/world/</a></i></sub>

<br /><br />

# Liquid Glass Developer Portfolio & Little World

**A zero-build, dual-experience developer portfolio and interactive pixel sanctuary inspired by Apple’s Liquid Glass design language — crafted purely with native HTML5, Modern CSS, Canvas 2D, Web Audio, and ES Modules.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Portfolio-111827?style=for-the-badge&logo=githubpages&logoColor=white)](https://imsutirtha.github.io/)
[![Little World](https://img.shields.io/badge/Interactive_Experience-%2Fworld%2F-4f46e5?style=for-the-badge)](https://imsutirtha.github.io/world/)
[![Zero Build](https://img.shields.io/badge/Architecture-Zero--Build_ES_Modules-6d28d9?style=for-the-badge)](src/main.js)
[![Deploy Guide](https://img.shields.io/badge/Hosting-GitHub_Pages-0f766e?style=for-the-badge)](guide.md)

<p>
  <a href="#overview">Overview</a> &nbsp;·&nbsp;
  <a href="#professional-portfolio">Portfolio (/)</a> &nbsp;·&nbsp;
  <a href="#interactive-little-world">Little World (/world/)</a> &nbsp;·&nbsp;
  <a href="#optical-liquid-glass--physics-engine">Liquid Glass Engine</a> &nbsp;·&nbsp;
  <a href="#privacy-first-analytics-pipeline">Analytics</a> &nbsp;·&nbsp;
  <a href="#repository-structure">Structure</a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick Start</a> &nbsp;·&nbsp;
  <a href="#rebrand-checklist">Rebrand Checklist</a> &nbsp;·&nbsp;
  <a href="#deploy-to-github-pages">Deploy</a>
</p>

</div>

---

## Overview

This repository powers a **two-layer personal digital experience** built to run at zero hosting cost on **GitHub Pages** without bundlers, frameworks, transpilers, or backend servers:

- **Default Surface (`/`) — Recruiter-First Portfolio:** Immediately communicates identity, production engineering credentials, immediate joining & **Remote / Hybrid / Onsite** availability, interactive timezone coordination clocks, CV downloads, and deep project case studies — never gated behind a game.
- **Interactive Layer (`/world/`) — Sutirtha’s Little World:** An optional dusk-pastel pixel-art island reachable anytime from the floating bottom-left Liquid Glass invitation (`Explore my Little World`) behind a multi-layer volumetric cloud curtain transition. Both layers read from a **single source of truth** (`src/config/site.config.js` and `src/data/projects.data.js`) so career dates, 11 projects, tech stacks, CV downloads, and contact forms never drift out of sync.

<div align="center">

| Architectural Pillar | Implementation in This Repository |
| :--- | :--- |
| **Zero-Build Native Stack** | Pure HTML5, layered CSS design tokens (`tokens.css`), and ES Modules (`<script type="module">`) |
| **Optical Liquid Glass UI** | Runtime Canvas SDF displacement maps (`<feImage>` + chromatic `<feDisplacementMap>`), prismatic rims & damped springs |
| **Single-Source Assets** | Swap `avatarSrc`, `cvSrc`, or `ytBannerSrc` once in `site.config.js` to update UI, circular Favicons, Hero & `/world/` |
| **Responsive Media Payload** | High-DPI `1280×720` static WebP carousel cards paired with animated WebP modal previews & uncropped app galleries |
| **Cookie-Free Analytics** | Privacy-friendly GoatCounter tracking synced on a 3-hour GitHub Actions schedule to a public Gist (`stats.json`) |

</div>

---

## Professional Portfolio

Engineered for fast comprehension, crisp visual depth, and tactile responsiveness across desktop, laptop, tablet, and mobile viewports:

| Section / Module | Key Behavior & Engineering Details |
| :--- | :--- |
| **Multilingual Preloader** | Smooth curved SVG curtain animating greetings in 8 languages configurable via `SITE_CONFIG.greetings` (`preloader.module.js`). |
| **Adaptive Navigation Docks** | Floating water-droplet top bar on desktop (`#topNav`) and an iOS-camera-style sliding dock (`#mobileCamDock`) on mobile with `data-tone` surface luminance contrast switching (`liquidNav.module.js`). |
| **Hero, Availability & Clocks** | Immediate availability status badge, **Remote · Hybrid · Onsite** indicator, and a Kolkata **IST (UTC+5:30)** drawer housing live **New York, London, Singapore & IST** overlap clocks animated by `stepHarmonicSpring` physics (`themeAndTabs.module.js`). |
| **Dual Counter-Rotating Orbit** | Two concentric technology rings orbiting the profile portrait in mutually opposite directions (mobile core inner clockwise; backend/cloud outer counter-clockwise), featuring cursor 3D perspective parallax, hover slowdown + tooltips, and `prefers-reduced-motion` support (`orbit.module.js`). |
| **Interactive CLI Terminal** | Auto-cycling tabbed terminal (`--android`, `--backend`, `--cloud-ops`, `--web-and-ai`) with typewriter output and automatic pause on pointer hover (`terminal.module.js`). |
| **Sticky Experience Stage** | Scroll-synchronized career timeline (`#experience`) mapping `Jan 2025 – Oct 2026`, `Nov 2022 – Dec 2024`, and internship milestones cleanly with side summary cards & stack chips (`experience.module.js`). |
| **3D Project Showcase & Modals** | Infinite 3-slot 3D tilt carousel showcasing 11 projects (`Dastaan`, `Neo tvOS`, `Food Price Survey`, `DimiBox`, `PermissionChecker`, `Form Saathi`, `Gallery`, `Noctune`, `Nexora`, `RyzenOfMac`, `Spring Boot REST APIs`) with CC0 Simple Icons badges (`techIcons.util.js`), scroll-locked animated WebP modals, and uncropped galleries (`projectsModal.module.js`). |
| **Life Outside the Editor** | Asymmetric editorial bento highlighting **DarkGoD_Plays** (embedded high-res YouTube banner `assets/profile/yt-banner.jpg` + YouTube/Kick/IG links), **Music & Tinkering** (animated equalizer), and **Outdoors & Photography**. |
| **Dynamic Tab Metadata & Mail** | Switches browser `<title>`, `<meta description>`, and offscreen 64×64 circular canvas favicons between active and background tabs (`favicon.util.js`), plus instant-clear Formspree + `mailto:` contact routing (`contact.module.js`). |

---

## Interactive Little World

Launched from the floating bottom-left Liquid Glass CTA (`worldPortal.module.js`), `/world/` uses a fixed-step Canvas 2D Y-sorted pixel engine (`src/world/engine.js`) wrapped in the same Light/Dark Liquid Glass design system (`src/styles/world.css`):

<div align="center">

### Controls & Mechanics

| Control / Gesture | Desktop Input | Mobile / Touch Input | Behavior |
| :--- | :--- | :--- | :--- |
| **Explore Island** | `W A S D` / `Arrow Keys` / `Click Map` | On-screen **D-Pad** / **Tap Map** | Smooth movement & BFS click-to-path auto-navigation around obstacles |
| **Ride / Park Buddz** | `R` key or **Ride Buddz [R]** pill | **Ride Buddz** button | Toggle between walking and faster cruising on **Buddz** (with headlamp halo glow) |
| **Pat & Dance** | `P` key or **Pat Coco & Dodo [P]** pill | **Pat Companions** button | Give **Coco** & **Dodo** happy hops & hearts (`♥`); **3 pats** triggers a circular orbit dance (`♪`) |
| **Talk to Neighbors** | Walk near any AI station | D-Pad / tap near NPC | Stationary neighbors (**Claude**, **ChatGPT**, **Gemini**, **Grok**, **Perplexity**, **Copilot**) run one-contact, two-turn typewriter chats from a **100-topic pool (20-turn non-repeat lock)** |
| **Inspect & Enter** | `Enter` / `Space` / Click prompt | **Inspect / Enter Nearby** button | Enters Landmark buildings, opens the **MAIL** Get In Touch Postbox, or logs **✦ Discovery Spots** |
| **Guide, Audio & Theme** | Top HUD icons (`?`, Sound, Theme) | Top HUD icons (`?`, Sound, Theme) | Opens **Controls & Interactions**, toggles melodic chimes + SFX (muted by default), or syncs Light/Dark mode |

<br />

### Interactive Island Districts & Discovery Spots (`0 / 8 Discovered`)

| Location on Map | Category | What Happens Inside / Shared Data |
| :--- | :--- | :--- |
| **Engineer’s Guildhall** | Main District (1/8) | Career history (`SITE_CONFIG.roles`), academic credentials, availability banner, and single-source **CV PDF download** |
| **Project Arcade** | Main District (2/8) | Browseable grid of all **11 projects** from `PROJECTS` with full case study modals, animated WebPs & `tech-sprite.svg` icons |
| **Tech Observatory** | Main District (3/8) | Interactive stack explorer powered directly by `SITE_CONFIG.cliStacks` across Android, Backend, Cloud & Web |
| **The Chill Zone** | Main District (4/8) | Highlights **DarkGoD_Plays**, music tinkering, **Buddz, Coco & Dodo**, photography, mountains & sea retreats (`SITE_CONFIG.beyondCode`) |
| **Beacon Pier** | Main District (5/8) | Live ticking regional clocks (`Kolkata IST`, `New York`, `London`, `Singapore`), Email/GitHub/LinkedIn, and cloud return to `/` |
| **3 Hidden `✦` Spots** | Exploration (6–8/8) | Glowing `✦` beacons across the island (**Evening Overlook**, **Photography Spot**, **Cozy Clearing**) tracked in the clickable **Island Passport** |
| **Get In Touch Mailbox** | Central Plaza Postbox | Pixel postbox near the plaza (or **Mailbox** fast-travel pill) wired to the validated Formspree delivery drawer |

</div>

---

## Optical Liquid Glass & Physics Engine

Rather than relying on static semi-transparent blurs alone, the Glass UI layer across both `/` and `/world/` combines three techniques cleanly with zero third-party animation or WebGL libraries:

1. **Runtime 2D Capsule SDF Displacement (`liquidNav.module.js`, `worldMain.js`):** An offscreen `<canvas>` computes a rounded-capsule Signed Distance Field across a narrow edge bevel and encodes inward surface normals into R/G channels. Injected into SVG `<feImage>` + three staggered `<feDisplacementMap>` passes, inner text stays razor-sharp while capsule rims refract subtly with soft chromatic dispersion.
2. **Layered Prismatic Rim & Cursor Specular (`glass-nav.css`, `world.css`):** A masked `::before` pseudo-element draws a 1.2px multi-stop iridescent highlight (`--nav-rim`), while a radial `::after` flare tracks pointer coordinates (`--nav-mx` / `--lg-mx`, `--nav-my` / `--lg-my`).
3. **Damped Harmonic Springs (`dom.util.js`):** `stepHarmonicSpring(current, velocity, target, dt)` drives `#navPill`, mobile `#camPill` + scroll centering (edge-clamped cleanly at Home & Contact), and the hero timezone `#tzPopover` accordion. All motion honors `prefers-reduced-motion: reduce`.

---

## Privacy-First Analytics Pipeline

Visitor counters (`#visitorStatsPill`) avoid cookies, fingerprinting, or client-side API secrets:

```text
Visitor Browser (/)
   └─▶ GoatCounter count.js (cookie-free hit beacon)
          └─▶ GitHub Actions Cron (every 3h · sync-visitor-stats.yml)
                 └─▶ Hour-rounded query to GoatCounter /api/v0/stats/total
                        └─▶ Updates Public GitHub Gist (stats.json)
                               └─▶ analytics.module.js renders cached total statically
```

- Graceful silence on localhost or if offline: if `stats.json` has `0` hits or is unreachable, the footer stats badge stays hidden cleanly instead of rendering fake numbers.

---

## Repository Structure

```text
<your-username>.github.io/
├── index.html                          # Primary portfolio entry, semantic sections, SVG lens filters & Open Graph meta
├── world/
│   └── index.html                      # Interactive Little World route (/world/), canvas stage, touch D-pad & cloud curtain
├── .github/workflows/
│   └── sync-visitor-stats.yml          # Scheduled 3-hour GoatCounter -> GitHub Gist stats sync workflow
├── .nojekyll                           # Disables Jekyll so assets/, src/, and world/ serve directly as static files
├── .gitattributes                      # Normalized line endings
├── guide.md                            # Beginner-friendly GitHub Pages launch walkthrough
├── README.md                           # Full architectural reference, controls guide & rebranding checklist
│
├── assets/
│   ├── cv/Sutirtha_Guha_Majumder.pdf   # Single-source downloadable CV PDF (referenced by SITE_CONFIG.cvSrc)
│   ├── icons/tech-sprite.svg           # Self-hosted CC0 Simple Icons SVG symbol sprite sheet (23 symbols)
│   ├── og-preview.jpg                  # 1200×630 Open Graph / WhatsApp / LinkedIn share preview
│   ├── readme-showcase.webp            # Curated 16:9 animated WebP walkthrough rendered in README.md
│   ├── profile/
│   │   ├── avatar.png                  # Single-source portrait auto-cropped across circular favicons, nav & orbit
│   │   └── yt-banner.jpg               # Gaming channel banner displayed in "Life Outside the Editor"
│   ├── projects/                       # 1280×720 static WebP banners + animated WebP modal previews (11 projects)
│   ├── shots/                          # Compressed WebP app screenshots for uncropped case study galleries
│   └── world/
│       ├── characters.png              # Crisp pixel-art sprite atlas (walking, riding Buddz, Coco, Dodo, 6 AI NPCs)
│       ├── characters.json             # Frame coordinates & directional animations for characters.png
│       ├── environment.png             # Pixel tiles, 5 landmark exteriors, mailbox, dusk lamps, trees & NPC workstations
│       └── environment.json            # Atlas rectangles for environment.png
│
└── src/
    ├── main.js                         # Primary portfolio bootstrap & module coordinator
    ├── config/
    │   └── site.config.js              # ★ Single source of truth: identity, avatar, CV, availability, orbit, stacks, roles, worldPortal
    ├── data/
    │   └── projects.data.js            # All 11 project case studies, status tags, techKeys, banners, GIFs & screenshots
    ├── styles/
    │   ├── tokens.css                  # Light Pastel & Obsidian Dark CSS variables, fonts & hidden scrollbar rules
    │   ├── glass-nav.css               # Top & mobile Liquid Glass bars, spring pills, contrast tones & FABs
    │   ├── sections.css                # Hero waves, availability/clocks, terminal, sticky timeline, 3D carousel & modals
    │   ├── orbit-beyond.css            # Dual counter-rotating technology rings & "Life Outside the Editor" bento grid
    │   └── world.css                   # Little World viewport shell, optical HUD pills, D-pad touch deck, chat & cloud curtain
    ├── utils/
    │   ├── color.util.js               # Surface RGBA parsing & WCAG luminance sampling for dynamic contrast
    │   ├── dom.util.js                 # Query helpers, avatar/CV hydrators, context guard & harmonic spring integrator
    │   ├── favicon.util.js             # Offscreen 64×64 circular portrait favicon generator (active & dimmed states)
    │   └── techIcons.util.js           # SVG sprite loader & accessible brand badge/chip renderers
    ├── modules/
    │   ├── analytics.module.js         # GoatCounter beacon loader & public Gist counter hydrator
    │   ├── contact.module.js           # Engineering quotes, clipboard email copy & instant-clear Formspree validation
    │   ├── experience.module.js        # Scroll-linked experience progression stage & milestone focus
    │   ├── liquidNav.module.js         # SDF capsule displacement generator, harmonic pills & luminance observer
    │   ├── orbit.module.js             # Dual opposite-direction skill rings with 3D pointer tilt & Beyond Code hydration
    │   ├── preloader.module.js         # Curved SVG multilingual greeting sequence
    │   ├── projectsModal.module.js     # Infinite 3-slot 3D carousel, scroll-locked WebP modal & keyboard controls
    │   ├── terminal.module.js          # Auto-cycling CLI stack showcase with typewriter output
    │   ├── themeAndTabs.module.js      # Theme persistence, tab visibility title/favicon switcher & live timezone clocks
    │   └── worldPortal.module.js       # Floating bottom-left World CTA & cloud curtain navigation
    └── world/
        ├── audio.js                    # Web Audio Dusk chime ambience, UI/dance chimes, step & typing SFX
        ├── engine.js                   # Fixed-step Canvas 2D Y-sorted renderer, fireflies, proximity prompts & input routing
        ├── entities.js                 # Sutirtha walk/ride physics, Buddz parking, Coco & Dodo dance, 20-turn non-repeat topic lock & AI NPCs
        ├── mapData.js                  # 44×30 island tilemap, 5 landmarks, Mailbox, 3 ✦ spots, 6 NPC stations, 100 chat topics & BFS pathfinder
        ├── worldMain.js                # /world/ bootstrap, SDF glass refraction, D-pad wiring & two-turn typewriter NPC chat
        └── worldModals.js              # Guildhall, 11-project Arcade, Observatory, Chill Zone, Beacon Pier, Mailbox & Passport drawers
```

---

## Quick Start

Browsers block ES module imports over `file://` URLs, so preview the site using any local static HTTP server:

```powershell
# 1. Clone the repository
git clone https://github.com/imSutirtha/imSutirtha.github.io.git <your-username>.github.io
cd <your-username>.github.io

# 2. Launch a local static server
python -m http.server 5500 --bind 127.0.0.1
```

- Primary Portfolio: **`http://127.0.0.1:5500/index.html`**
- Interactive Little World: **`http://127.0.0.1:5500/world/`**

---

## Rebrand Checklist

Follow these steps in order to customize both `/` and `/world/` cleanly into your own portfolio:

- [ ] **1. Swap Identity Media (One Place Each):** Drop your portrait in `assets/profile/`, your resume PDF in `assets/cv/`, and your hobby/channel banner in `assets/profile/`, then update `avatarSrc`, `cvSrc`, and `beyondCode.gaming.bannerSrc` inside [src/config/site.config.js](src/config/site.config.js) (plus fallback paths in `index.html` & `world/index.html`).
- [ ] **2. Personalize Config & Timeline:** Edit `personName`, `shortName`, `availability`, `orbitSkills`, `beyondCode`, `email`, `phone`, `githubUrl`, `linkedinUrl`, `tabTitle*`, `greetings`, `cliStacks`, `roles`, and `quotes` in [src/config/site.config.js](src/config/site.config.js) — updates automatically sync across both `/` and `/world/`.
- [ ] **3. Customize Showcase Projects:** Update project entries, `status`, `techKeys` (matching symbol IDs in `assets/icons/tech-sprite.svg`), static/animated `.webp` banners, and screenshots in [src/data/projects.data.js](src/data/projects.data.js). Keep `surface: "dark"` or `"light"` accurate for nav contrast over cards.
- [ ] **4. Tailor Primary Copy & Social Metadata:** Update the Hero summary, stat tiles, Production cards, Education entries, GitHub footprint stats, and Open Graph / Twitter meta tags in [index.html](index.html), and replace [assets/og-preview.jpg](assets/og-preview.jpg) (`1200×630`).
- [ ] **5. Customize `/world/` Sprite Atlas & Lore (Optional):** Replace `assets/world/characters.png` / `environment.png` (matching grid rectangles in `characters.json` / `environment.json`) and personalize the 5 district titles, NPC names/workstations, and the 100 randomized chat topics in [src/world/mapData.js](src/world/mapData.js).
- [ ] **6. Configure Contact Form Delivery:** Create a free form on [Formspree](https://formspree.io/) and paste your endpoint URL into `contactEndpoint` inside [src/config/site.config.js](src/config/site.config.js) (powers both the main contact form and `/world/` Mailbox). Leave `""` to use the built-in `mailto:` fallback.
- [ ] **7. Enable Cookie-Free Visitor Analytics (Optional):**
  - Sign up for a free site at [GoatCounter](https://www.goatcounter.com/) and create a public GitHub Gist containing `{"allTimeVisitors":0,"last30dVisitors":0,"updatedAt":""}`.
  - Set `analytics.goatcounterCode` and `analytics.statsJsonUrl` (raw Gist URL) in [src/config/site.config.js](src/config/site.config.js).
  - Add Repository Variables (`GOATCOUNTER_SITE_CODE`, `STATS_GIST_ID`) and Secrets (`GOATCOUNTER_API_TOKEN`, `GIST_TOKEN`) so [`.github/workflows/sync-visitor-stats.yml`](.github/workflows/sync-visitor-stats.yml) keeps counts fresh automatically every 3 hours.

---

## Deploy to GitHub Pages

1. Commit and push all files to the `main` branch of your **Public** `<your-username>.github.io` repository:
   ```powershell
   git add .
   git commit -m "Launch Liquid Glass portfolio and Little World"
   git push -u origin main
   ```
2. Open **Repository → Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch** → **`main`** → **`/ (root)`** → **Save**.
4. Wait ~1–2 minutes for GitHub Pages to publish, open **`https://<your-username>.github.io/`**, and verify **Enforce HTTPS**. See [guide.md](guide.md) for a step-by-step walkthrough.

---

<div align="center">

<br />

[![Live Demo](https://img.shields.io/badge/Live_Demo-imSutirtha.github.io-111827?style=flat-square)](https://imsutirtha.github.io/)
[![Little World](https://img.shields.io/badge/Explore-Little_World-4f46e5?style=flat-square)](https://imsutirtha.github.io/world/)
[![GitHub](https://img.shields.io/badge/Source_Repo-imSutirtha-333333?style=flat-square)](https://github.com/imSutirtha/imSutirtha.github.io)
[![Deploy Docs](https://img.shields.io/badge/Deployment-guide.md-0f766e?style=flat-square)](guide.md)

</div>
