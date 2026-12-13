# `PLANS.md` — Architecture, Visual Design & Build Roadmap (`imSutirtha.github.io`)

> **Goal:** Build a flagship, Apple Liquid Glass–inspired interactive developer portfolio that feels like a tactile native OS showcase — **colourful, optical, weightful, fast, and distinctly Sutirtha's**.

---

## 1. Recommended Technical Architecture

### Core Stack
- **Framework:** React 19 + TypeScript + Vite (`base: "/"` for user site `imSutirtha.github.io`)
- **Styling:** Tailwind CSS v4 + Custom CSS Design Tokens (`liquid-glass.css`) for authentic optical glass layers
- **Motion & Physics:** Framer Motion (`layoutId` shared element tabs for iOS segmented filter pills, spring drawers, smooth scroll-linked parallax)
- **Optical Liquid Glass Layer:**
  - **CSS Backdrop Engine:** Multi-layer `backdrop-filter: blur(28px) saturate(185%)`, directional `1px` specular gradient borders via `::before` pseudo-element mask, inner refraction catchlight shadows
  - **Interactive Optical Refraction Lens (WebGL2 / SVG Displacement Hybrid):** Inspired by the `liquidglassdesign.com` WebGL2 optical study & DOM-refraction lens — applied cleanly to the floating top navigation dock, spotlight hover cursor aura, and hero glass showcase **while keeping all text 100% crisp, selectable, and keyboard-accessible**
  - **Performance Guard:** Automatic graceful fallback when `prefers-reduced-motion: reduce` is enabled or on low-FPS mobile GPUs (falls back cleanly from WebGL/SVG displacement to pure hardware-accelerated CSS glass)
- **Icons & Typography:** `lucide-react` + Google Fonts (`SF Pro` system stack fallback paired with **Outfit**, **Plus Jakarta Sans**, **Playfair Display**, **JetBrains Mono**, and **Space Grotesk** for project accent cards)
- **Hosting & CI/CD:** GitHub Pages via `.github/workflows/deploy.yml` (`actions/deploy-pages`)

### Proposed Folder Structure
```text
imSutirtha.github.io/
├── .github/workflows/deploy.yml
├── public/
│   ├── assets/
│   │   └── projects/              # 10 verified 960x540 banners + optional additional screenshots
│   └── favicon.svg                # Liquid Glass monogram "S"
├── src/
│   ├── components/
│   │   ├── background/
│   │   │   └── FluidMeshCanvas.tsx    # Animated obsidian + drifting cyan/violet/emerald fluid mesh
│   │   ├── glass/
│   │   │   ├── LiquidGlassCard.tsx    # Reusable refractive glass surface w/ cursor specular sheen
│   │   │   ├── OpticalLensDock.tsx    # Floating iOS-style top dock navbar w/ active layoutId pill
│   │   │   └── SegmentedControl.tsx   # Tactile iOS segmented filter control
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── EngineeringProfile.tsx # Capabilities + stats pills (NO "Executive Summary"!)
│   │   │   ├── ExperienceTimeline.tsx # ResearchRoma -> Trackbee -> Intern -> B. Tech.
│   │   │   ├── ProductionShowcase.tsx # Google Play & live web flagship cards w/ real metrics
│   │   │   ├── ProjectsBento.tsx      # Filterable 10+ project grid w/ per-project color & font identity
│   │   │   ├── GitHubTelemetry.tsx    # Clean live GitHub API stats + rotating dev quote
│   │   │   └── ContactFooter.tsx      # Liquid wave footer + email copy + PayPal + socials
│   │   └── modals/
│   │       └── ProjectCaseStudyModal.tsx  # Full glass sheet drawer for deep-dive architecture & stack
│   ├── data/
│   │   ├── profile.ts             # Verified bio, contact, skills, experience, education
│   │   └── projects.ts            # Typed catalog (public, production, private labs) w/ theme tokens
│   ├── styles/
│   │   ├── tokens.css
│   │   └── liquid-glass.css
│   ├── App.tsx
│   └── main.tsx
├── INIT.md
├── PLANS.md
└── INSTRUCTIONS.md
```

---

## 2. Visual & Optical Design System

### Surface Palette (Dark Obsidian Base + Selective Luminous Contrast)
- **Canvas Deep Obsidian:** `#040711` / `#060B18`
- **Drifting Fluid Mesh Accents:**
  - Electric Cyan `#00E5FF`
  - Cosmic Indigo `#6366F1` / `#7F52FF`
  - Android Emerald `#30D158`
  - Warm Amber / Coral accents `#F59E0B` / `#FB7185` (used subtly for dynamic mesh shifts as user scrolls through sections!)
- **Liquid Glass Surface Recipe:**
  - Background: `linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))`
  - Blur: `backdrop-filter: blur(28px) saturate(185%)`
  - Specular Rim (`::before` border mask): `linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(125,211,252,0.28) 35%, rgba(255,255,255,0.06) 70%, rgba(167,139,250,0.38) 100%)`
  - Elevation Shadow: `0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.35)`

### Per-Project Signature Theme Tokens (`src/data/projects.ts`)
To prevent cards from feeling repetitive, every project entry carries its own accent color, badge style, and showcase layout when opened in the Case Study Drawer:
- **Neo tvOS** → Sapphire `#0EA5E9` · Display Font: `Outfit`
- **SpringBoot RESTful APIs** → Emerald `#10B981` · Mono Font: `JetBrains Mono`
- **PermissionChecker** → Mint Jade `#2DD4BF` · Code Font: `Fira Code`
- **RyzenOfMac HacktoStack** → Crimson `#F43F5E` + Violet `#7C3AED` · Display Font: `Syne`
- **DimiBox** → Ultraviolet `#8B5CF6` + Cyan `#22D3EE` · Display Font: `Sora`
- **Nexora** → Cyber Magenta `#EC4899` + Amber `#F59E0B` · Display Font: `Chakra Petch`
- **Gallery** → Sunset Rose `#FB7185` + Gold `#F59E0B` · Editorial Serif: `Playfair Display`
- **Noctune** → Neon Pink `#EC4899` + Midnight `#3B82F6` · Bold Geometric
- **FPS 2027 R1** → Arctic Ice Cobalt `#2563EB` (Light-Frost contrast card accent!) · `DM Sans`
- **Form Saathi** → Warm Saffron `#F59E0B` + Emerald `#10B981` · `Plus Jakarta Sans`

---

## 3. Page Sections & Interactive Experience

### 1. Floating Liquid Glass Top Dock (`OpticalLensDock`)
- Centered frosted glass pill pinned at top (`top: 20px`) with subtle refraction lens glow following active nav item (`Home`, `Capabilities`, `Experience`, `Projects`, `GitHub`, `Contact`).
- Collapses cleanly into an iOS-style frosted bottom/drawer menu on mobile (`< 768px`).

### 2. Hero Section — Animated Fluid Wave + Glass Command Card
- Continuous flowing WebGL/SVG dual liquid waves + drifting HDR orbs behind a centered frosted Liquid Glass stage.
- **Status Pill:** Pulsing emerald dot + `Software Design Engineer @ ResearchRoma Analytics · Kolkata`.
- **Headline:** `Sutirtha Guha Majumder` + animated role switcher (`Android Application Developer`, `Java & REST API Architect`, `Spring Boot Builder`, `Flutter Enthusiast`).
- **4 Glass Metric Chips:** `4+ Years Production`, `5,000+ Daily Records Handled`, `5K+ Play Store Downloads`, `4+ Developers Mentored`.
- **CTAs:** `Explore Projects` (primary luminous pill), `Get in Touch` (glass button), quick icon dock (GitHub, LinkedIn, Email).

### 3. Engineering Profile & Capability Matrix (Replaces "Executive Summary")
- Crisp narrative highlighting **Offline-First Android**, **Spring Boot Secondary Backend**, **Cloud Storage (AWS/Wasabi S3, CloudFront, EC2)**, and **Human-in-the-Loop AI Engineering**.
- Interactive category filter or bento tiles grouping skills cleanly (no messy wall of 40 tiny unreadable badges — clean Liquid Glass skill pills with icon badges and proficiency context).

### 4. Production Apps & Real-World Impact (`ProductionShowcase`)
- Spotlight cards for shipped products with verified real metrics & direct external links:
  - **Food Price Survey** (Play Store + `FPS-2027-R1` badge · `5,000+ records/day` · `2+ yrs maintained`)
  - **SalesBeam** (Play Store · `Java + ExoPlayer + OkHttp + Spring Boot`)
  - **TrackBee Survey Tool** (Play Store · `5K+ downloads` · `GPS + Branching + Runtime Permissions`)
  - **RomaScript Website** (`romascript.com` · `AI-assisted, human-validated` + QA leadership)
  - **Input Survey** & **Hybrid Attendance Tool** (Internal/Enterprise cards — no external broken links)

### 5. Interactive Experience & Education Timeline
- Vertical glass timeline spine with glowing active node for current role (`ResearchRoma Analytics Pvt. Ltd., Jan 2025 – Oct 2026`), expanding/highlighting impact bullets on hover/focus, down through `Trackbee Data Solution Pvt. Ltd.` and `B. Tech. Electrical Engineering (MSIT Kolkata, 2016–2020)`.

### 6. Filterable Projects Bento Grid + Case Study Modal (`ProjectsBento`)
- **iOS Segmented Filter Control:** `All (10+)` | `Android` | `Backend & Web` | `Flutter` | `Systems & Tools` | `Open Source` | `Private Craft`.
- Every card displays its **`16:9` (`960×540`) Liquid Glass banner** inside a strict `aspect-video` container so **every row and column stays 100% symmetrical**.
- Clicking any card opens **`ProjectCaseStudyModal`** — a frosted Liquid Glass sheet displaying:
  - Full architecture/feature breakdown (verified from repo READMEs & CV)
  - Exact tech stack chips
  - Links (`GitHub Repo`, `JitPack`, `Google Play`, `Live Website`) or clear `Private Lab Build` badge where source is private.

### 7. Live GitHub Telemetry & Dynamic Quote (`GitHubTelemetry`)
- Fetch public GitHub profile & repo stats live via `https://api.github.com/users/imSutirtha` and `https://api.github.com/users/imSutirtha/repos` (cached in `sessionStorage` to respect rate limits, with clean static fallback values if rate-limited) rendered in **native Liquid Glass cards** titled **"Sutirtha's GitHub Stats"** and **"Sutirtha's Language Footprint"** — zero broken third-party Vercel SVGs!
- Include a **Dynamic Developer Quote** card that rotates/refreshes on every page load (via curated engineering quotes array + optional live API).

### 8. Animated Liquid Wave Footer & Contact Hub
- Continuous flowing SVG/CSS liquid wave matching the hero, one-click **Copy Email** (`iamsgm10@gmail.com`) with glass toast notification, **LinkedIn / GitHub / Instagram** links, and fixed **PayPal Support** pill (`https://paypal.me/iamsgm10?country.x=IN&locale.x=en_GB`).

---

## 4. Phased Build Roadmap (Starting Tomorrow)

- **Phase 1 — Project Scaffold & Design Tokens:** Init Vite + React + TypeScript + Tailwind + GitHub repo setup; copy `assets/projects/*.jpg`; build `FluidMeshCanvas`, `LiquidGlassCard`, and optical specular rim utilities.
- **Phase 2 — Core Sections & Data Layer:** Populate `src/data/profile.ts` and `src/data/projects.ts` with 100% verified CV + GitHub facts; build `OpticalLensDock`, `HeroSection`, `EngineeringProfile`, `ExperienceTimeline`.
- **Phase 3 — Interactive Showcase & Telemetry:** Build `ProductionShowcase`, `ProjectsBento` w/ segmented filter spring animation, `ProjectCaseStudyModal`, `GitHubTelemetry`, and `ContactFooter`.
- **Phase 4 — Optical Polish, Responsive & Lighthouse QA:** Tune `backdrop-filter` performance, verify mobile layouts (`375px`–`1440px`), verify `prefers-reduced-motion`, confirm zero console errors / broken assets via browser verification.
- **Phase 5 — GitHub Pages CI/CD Launch:** Add `.github/workflows/deploy.yml`, push to `imSutirtha/imSutirtha.github.io`, verify live `https://imSutirtha.github.io`, and update the link back in the profile `README.md`.
