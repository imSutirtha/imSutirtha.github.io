<div align="center">

<br />

<img src="assets/og-preview.jpg" alt="Liquid Glass Developer Portfolio — Live Demo Preview" width="840" />

<sub><i>Live reference build preview (<a href="https://imsutirtha.github.io/">imsutirtha.github.io</a>)</i></sub>

<br /><br />

# Liquid Glass Developer Portfolio

**A zero-build, modular developer portfolio template inspired by Apple's Liquid Glass aesthetic — crafted with pure HTML5, Modern CSS, and native ES Modules.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-111827?style=for-the-badge&logo=githubpages&logoColor=white)](https://imsutirtha.github.io/)
[![Architecture](https://img.shields.io/badge/Zero--Build-Vanilla_ES_Modules-4f46e5?style=for-the-badge)](src/main.js)
[![Deploy Guide](https://img.shields.io/badge/Deploy-GitHub_Pages-0f766e?style=for-the-badge)](guide.md)

<p>
  <a href="#-overview">Overview</a> &nbsp;·&nbsp;
  <a href="#-template-capabilities">Capabilities</a> &nbsp;·&nbsp;
  <a href="#-repository-structure">Structure</a> &nbsp;·&nbsp;
  <a href="#-quick-start">Quick Start</a> &nbsp;·&nbsp;
  <a href="#-rebrand-checklist">Rebrand Checklist</a> &nbsp;·&nbsp;
  <a href="#-deploy-to-github-pages">Deploy</a>
</p>

</div>

---

## Overview

This repository provides a ready-to-customize, zero-build developer portfolio template engineered to run directly on static hosts like **GitHub Pages** without bundlers, transpilers, or runtime dependencies. Visual themes, identity metadata, career chapters, technical stacks, and showcase media are decoupled cleanly into declarative configuration files.

<br />

<div align="center">

| Pillar | What You Get Out of the Box |
| :--- | :--- |
| **Zero-Build Native Stack** | Standard HTML5, layered CSS tokens, and modular JavaScript (`<script type="module">`) |
| **Liquid Glass Interface** | SVG displacement refraction lenses paired with Pastel Light and Obsidian Dark themes |
| **Single-Source Identity** | Update one `avatarSrc` path in `site.config.js` to refresh circular Favicons, Navbar, Hero, and Contact cards |
| **Compressed WebP Media** | High-DPI `1280×720` static carousel cards paired with lightweight animated WebP modal previews |

</div>

---

## Template Capabilities

| Module / Area | Behavior & Engineering Highlights |
| :--- | :--- |
| **Multilingual Preloader** | Animated 8-language opening sequence driven cleanly from a plain string array in config |
| **Adaptive Navigation** | Desktop glass capsule (`#topNav`) and mobile 3-item camera-style dock (`#mobileCamDock`) with harmonic spring pills |
| **Dynamic Surface Contrast** | Samples underlying section and banner luminance on scroll to automatically toggle light/dark navigation ink |
| **Interactive CLI Terminal** | Auto-cycling technical stack explorer (`#terminal`) with typewriter output, domain belt, and hover pause |
| **Sticky Experience Stage** | Scroll-synchronized role chapters (`#experience`) revealing sequential impact points and highlighted stack tags |
| **3D Project Showcase** | 1:1 unscaled center card carousel with cursor perspective tilt; opens scroll-locked case study modals with animated WebP previews & uncropped galleries |
| **Tab Visibility Switcher** | Dynamically toggles page `<title>`, meta description, and offscreen circular portrait Favicons between active and background tabs |
| **Contact & Form Routing** | Instant-reset field validation on keystroke, one-click email copy chip, and Formspree POST / `mailto:` fallback |

---

## Repository Structure

```text
<your-username>.github.io/
├── index.html                        # Page structure, semantic sections & Open Graph share tags
├── .nojekyll                         # Disables Jekyll processing so src/ and assets/ serve as-is
├── guide.md                          # GitHub Pages publishing quickstart
├── README.md                         # Template overview, setup & rebrand guide
│
├── assets/
│   ├── og-preview.jpg                # 1200×630 social link preview (WhatsApp / LinkedIn / X)
│   ├── profile/avatar.png            # Local portrait photo auto-cropped across UI & circular favicons
│   ├── projects/                     # 1280×720 WebP carousel banners + animated WebP modal previews
│   └── shots/                        # Compressed WebP app screenshots for uncropped modal galleries
│
└── src/
    ├── main.js                       # Application bootstrap & module initialization order
    ├── config/
    │   └── site.config.js            # ★ Central configuration: identity, avatar, titles, stacks, roles, contact
    ├── data/
    │   └── projects.data.js          # Project cards, descriptions, highlights, tech tags & media paths
    ├── styles/
    │   ├── tokens.css                # Light/Dark CSS variables, typography & hidden scrollbars
    │   ├── glass-nav.css             # Navigation bars, spring pills, FAB controls & progress dots
    │   └── sections.css              # Hero waves, terminal, experience stage, carousel & modal lock
    ├── utils/
    │   ├── color.util.js             # Surface RGBA parsing & WCAG luminance contrast sampling
    │   ├── dom.util.js               # Query helpers, avatar hydration, context guard & spring physics
    │   └── favicon.util.js           # Offscreen 64×64 circular Favicon renderer (active & background states)
    └── modules/
        ├── preloader.module.js       # Opening greeting animation
        ├── themeAndTabs.module.js    # Theme persistence, visibilityState tab sync & Go-to-Top button
        ├── liquidNav.module.js       # SDF displacement maps, spring pills & scroll-spy
        ├── terminal.module.js        # CLI command animation & auto-cycling tabs
        ├── experience.module.js      # Sticky scroll progression & milestone spotlight
        ├── projectsModal.module.js   # 3D tilt carousel, animated WebP modal & background scroll lock
        └── contact.module.js         # Quote rotation, clipboard copy & instant-reset form validation
```

---

## Quick Start

### 1. Fork or Clone This Template

```powershell
git clone https://github.com/imSutirtha/imSutirtha.github.io.git <your-username>.github.io
cd <your-username>.github.io
```

*(To host as your primary GitHub Pages site, name the repository **`<your-username>.github.io`**.)*

### 2. Preview Locally Over HTTP

Browsers restrict `<script type="module">` over `file://` URLs, so preview via any static HTTP server:

```powershell
# Python built-in static server
python -m http.server 5500
```

Visit **`http://127.0.0.1:5500/index.html`** in your browser *(or launch with VS Code **Live Server**)*.

---

## Rebrand Checklist

Follow these steps in order to turn the template cleanly into your own portfolio:

- [ ] **1. Replace Profile Photo:** Drop your `.jpg`, `.jpeg`, or `.png` portrait into `assets/profile/`, update `avatarSrc` in [src/config/site.config.js](src/config/site.config.js#L20), and match the initial fallback `src`/`href` tags in [index.html](index.html).
- [ ] **2. Personalize Global Config:** Update `personName`, `shortName`, `tabTitleActive`, `tabDescActive`, `tabTitleAway`, `tabDescAway`, `email`, `greetings`, `cliStacks`, `roles`, and `quotes` inside [src/config/site.config.js](src/config/site.config.js).
- [ ] **3. Customize Showcase Projects:** Edit project metadata, banners, animated WebP previews, screenshots, and links in [src/data/projects.data.js](src/data/projects.data.js). Keep `surface: "dark"` or `"light"` set accurately so overlay navigation contrast adapts over each card.
- [ ] **4. Update Page Copy & Social Links:** Replace Hero headline, bio, stat metrics, Production cards, Education details, GitHub footprint metrics, footer attribution, and external URLs inside [index.html](index.html).
- [ ] **5. Refresh Social Share Preview:** Replace [assets/og-preview.jpg](assets/og-preview.jpg) (`1200×630` JPEG) and update the `og:*` and `twitter:*` tags at the top of [index.html](index.html#L11-L26) with your own `https://<your-username>.github.io/` domain.
- [ ] **6. Enable Direct Contact Form Delivery (Optional):** Create a free form at [Formspree](https://formspree.io/) and paste your endpoint URL into `contactEndpoint` in [src/config/site.config.js](src/config/site.config.js#L37). Leave `""` to use the built-in `mailto:` fallback.

---

## Deploy to GitHub Pages

1. Commit and push your personalized files to the `main` branch of your **Public** `<your-username>.github.io` repository:
   ```powershell
   git add .
   git commit -m "Personalize portfolio"
   git push -u origin main
   ```
2. Open **Repository → Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch** → **`main`** → **`/ (root)`** → **Save**.
4. Wait ~1–2 minutes for deployment, open **`https://<your-username>.github.io/`**, and enable **Enforce HTTPS**. See [guide.md](guide.md) for troubleshooting tips.

---

<div align="center">

<br />

[![Live Demo](https://img.shields.io/badge/Live_Demo-imSutirtha.github.io-111827?style=flat-square)](https://imsutirtha.github.io/)
[![GitHub](https://img.shields.io/badge/Template_Source-imSutirtha-333333?style=flat-square)](https://github.com/imSutirtha/imSutirtha.github.io)
[![Deploy Docs](https://img.shields.io/badge/Deployment-guide.md-0f766e?style=flat-square)](guide.md)

</div>
