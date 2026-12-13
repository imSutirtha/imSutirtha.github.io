# Portfolio Website Plan — `imSutirtha.github.io`

## 1. Objective & Hosting
- **Target Domain:** `https://imSutirtha.github.io`
- **Repository:** `imSutirtha/imSutirtha.github.io` (GitHub Pages)
- **Visual Direction:** **Apple Liquid Glass & Fluid Obsidian HDR** — deep obsidian/midnight canvas (`#060913`) layered with slow-drifting ambient fluid mesh gradients, translucent frosted-glass surfaces (`backdrop-filter: blur(28px) saturate(180%)`), `1px` specular rim-light borders, responsive interactive micro-refraction on hover, and crisp SF-Pro / Inter / JetBrains Mono typography.

---

## 2. Core Identity & Headline (Verified from CV)
- **Name:** Sutirtha Guha Majumder
- **Title:** Android Application Developer | Java | REST APIs | Spring Boot | Flutter Enthusiast
- **Location:** Kolkata, India
- **Experience:** 4+ years building, releasing, maintaining, and troubleshooting native Android applications for field-data collection, real-time media, and business workflows.
- **Contact & Links:**
  - Email: `iamsgm10@gmail.com`
  - Phone: `+91 80162 84855` (behind contact action)
  - LinkedIn: `https://linkedin.com/in/iamsutirtha`
  - GitHub: `https://github.com/imSutirtha`
  - Instagram: `https://instagram.com/iam_sgm_10`
  - PayPal Support: `https://paypal.me/iamsgm10?country.x=IN&locale.x=en_GB`

---

## 3. Site Architecture & Sections

### A. Hero Section (Above the Fold)
- Fluid animated mesh background (CSS/Canvas/WebGL subtle performance-friendly shader or layered radial blobs)
- Translucent Liquid Glass hero card with live status pill (`Software Design Engineer @ ResearchRoma Analytics`)
- Quick CTAs: **Explore Projects**, **Download CV (PDF)**, **Contact Me**

### B. Engineering Profile & Skills Matrix
- Glassmorphic bento grid grouping skills from CV:
  - **Native Android & Mobile:** Java, Android SDK, Kotlin, XML, SQLite, Room, Runtime Permissions, GPS/Camera Workflows, Offline-First Sync, ExoPlayer, Glide, Firebase, Flutter / Dart
  - **Networking & Backend:** RESTful APIs, Retrofit, OkHttp, Gson, Spring Boot, Hibernate, Spring Security, PostgreSQL, MariaDB, PHP
  - **Cloud & Delivery:** AWS S3, Wasabi S3, CloudFront, Amazon EC2, Git, Gradle, Jira, CI/CD, Signed AAB / Google Play Releases
  - **Web & AI-Assisted Engineering:** HTML5, CSS3, JavaScript, Python, Human-in-the-Loop AI Coding Workflows

### C. Interactive Experience Timeline
1. **ResearchRoma Analytics Pvt. Ltd.** — *Software Design Engineer* (`Jan 2025 – Oct 2026`)
   - Led QA, defect triage, and release readiness for **RomaScript**
   - Built & refined `romascript.com` with AI-assisted workflows and human-led validation; created tutorial videos
   - Built a **Hybrid Attendance Tool**; mentored 4+ developers & drove Jira epics/sprints
2. **Trackbee Data Solution Pvt. Ltd.** — *Android Developer* (`Nov 2022 – Dec 2024`)
   - Owned end-to-end Android delivery for **Food Price Survey** (5,000+ daily records)
   - Maintained **TrackBee Survey Tool** (5K+ downloads), runtime permissions, OS compatibility, and production hotfixes
3. **Trackbee Data Solution Pvt. Ltd.** — *Software Developer Intern* (`May 2022 – Oct 2022`)
   - Native Java Android feature implementation, debugging, and release support
4. **Education:** B. Tech. in Electrical Engineering — *Meghnad Saha Institute of Technology, Kolkata* (`Aug 2016 – May 2020`, GPA: `7.06/10`)

### D. Projects Showcase (Filterable Bento Grid: `All` | `Android` | `Backend & Web` | `Flutter` | `Systems & Tools`)
Each card uses its **16:9 Liquid Glass HDR banner** (`assets/projects/...`), tech pills, role/impact highlights, and modal/drawer case study view:
1. **Neo tvOS** (`neo-tv-os-launcher`) — Public · Java · Android TV
2. **SpringBoot RESTful APIs** (`SpringBoot-Learning---RESTfulAPIs`) — Public · Java 23 · Spring Boot 4 · PostgreSQL 18
3. **PermissionChecker** (`PermissionChecker`) — Public · Java · JitPack Library
4. **RyzenOfMac HacktoStack** (`RyzenOfMac-HacktoStack`) — Public · Shell · PowerShell · Reims-Go · MacPorts
5. **Food Price Survey (`FPS-2027-R1`)** — Production + Latest Private Build · Google Play + SQLite Sync
6. **SalesBeam** — Production · Google Play · Java · ExoPlayer · OkHttp · Spring Boot
7. **TrackBee Survey Tool** — Production · Google Play (5K+ downloads)
8. **RomaScript Website (`romascript.com`)** — Production Web · HTML · CSS · AI-Assisted Delivery
9. **DimiBox** — Private · Flutter · Dart 3.9 · 46 Offline Gadgets · ML Kit OCR
10. **Nexora** — Private · Windows Studio (.NET 10 / WinUI 3) + Android Desk Board
11. **Gallery** — Private · Air-Gapped AMOLED Android Media Suite
12. **Noctune** — Private · ExoPlayer Glassmorphic Android Music Player
13. **Form Saathi (`sayan-dev96/form-saathi-android`)** — Collaborated Private · Material 3 · Room · PDFBox · UCrop
14. **Input Survey** & **Hybrid Attendance Tool** — Internal Client / Company Solutions

### E. Live GitHub Telemetry & Contact Footer
- Live GitHub stats / repo stars fetched cleanly or rendered in matching Liquid Glass cards
- Interactive contact form / copy-email action + social links + PayPal support link

---

## 4. Apple Liquid Glass Optical & UI Reference System

### Reference Inspirations
- **Real-Time WebGL2 Optical Study:** https://liquidglassdesign.com/gallery/liquid-glass-interaction-real-time-webgl2-optical-study
- **Liquid Glass Inspiration:** https://liquidglassdesign.com/gallery/liquid-glass-inspiration
- **iOS Liquid Glass UI:** https://liquidglassdesign.com/gallery/ios-liquid-glass-ui

### Core Optical & Material Principles to Implement
1. **Multi-Layer Refractive Glass Surfaces:**
   - Translucent tinted base (`rgba(15, 23, 42, 0.45)` / `rgba(255, 255, 255, 0.06)`) with `backdrop-filter: blur(28px) saturate(185%)`
   - Subtle SVG displacement / WebGL2 optical lens refraction on focal elements (hero nav dock, cursor-following specular sheen, interactive project lenses) while keeping all DOM text selectable and accessible
2. **Specular Rim-Lighting & Depth:**
   - `1px` directional inner highlight border (`linear-gradient(135deg, rgba(255,255,255,0.45), rgba(125,211,252,0.18), rgba(255,255,255,0.04))`)
   - Soft layered ambient shadows to separate floating glass cards from the fluid canvas
3. **Fluid Dynamic Canvas:**
   - Slow-moving obsidian + cyan/indigo/emerald fluid mesh behind the glass layer so movement subtly refracts through the translucent panels on scroll and pointer move
4. **iOS-Inspired Tactile Controls:**
   - Floating Liquid Glass top navigation dock & segmented category filter pills (`All`, `Android`, `Backend & Web`, `Flutter`, `Systems & Tools`) with smooth spring physics transitions

---

## 5. Technical Stack Options (Next Step)
- **Option 1 (Recommended):** **React + Vite + TypeScript + Tailwind CSS** (compiled to static `dist/` or deployed via GitHub Actions to `imSutirtha.github.io`) — enables Framer Motion spring physics, SVG/WebGL2 Liquid Glass lens refraction, and interactive project case-study drawers.
- **Option 2:** **Zero-build Vanilla HTML5 + Modern CSS + ES Modules** — instant deployment directly on GitHub Pages with zero build pipeline.

