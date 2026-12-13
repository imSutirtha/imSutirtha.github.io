# `INSTRUCTIONS.md` — Build Rules, Guardrails & Quality Standards (`imSutirtha.github.io`)

> **Audience:** Any developer or AI agent resuming this workspace tomorrow. Follow every rule below strictly so the portfolio reflects Sutirtha's exact taste, verified work, and engineering quality bar.

---

## 1. Visual & Design Non-Negotiables

1. **Authentic Apple Liquid Glass (Not Flat Dark Cards):**
   - Glass panels MUST combine **real `backdrop-filter: blur(...) saturate(...)`**, **translucent tinted fills**, **inner specular top-left rim highlights**, and **live fluid backdrop motion** behind them so refraction is visible on scroll and hover.
   - Reference optical behavior from:
     - `https://liquidglassdesign.com/gallery/liquid-glass-interaction-real-time-webgl2-optical-study`
     - `https://liquidglassdesign.com/gallery/liquid-glass-inspiration`
     - `https://liquidglassdesign.com/gallery/ios-liquid-glass-ui`
   - Never apply heavy blur directly over text nodes in a way that degrades readability; keep foreground text sharp (`antialiased`, high contrast WCAG AA+) while blurring the backdrop layers underneath.

2. **Per-Project Aesthetic Diversity (No Cookie-Cutter Repetition):**
   - Each project's detail modal, accent glow, badge styling, and showcase presentation should honor its own **distinct palette and typography mood** (see `PLANS.md` Section 2).
   - Never revert to generic uniform blue-cyan cards across every section.

3. **Strict Grid Symmetry & Uncropped Media:**
   - All project card thumbnails in `ProjectsBento` MUST sit inside uniform `aspect-video` (`16:9`) containers (`960×540` source images) so row heights remain identical across breakpoints.
   - When displaying full screenshots inside Case Study Modals (such as *Noctune*, *FPS 2027 R1*, *Nexora*, *DimiBox*, *Neo tvOS*), use `object-contain` or proper aspect framing — **never crop logos, titles, or UI edges**.

4. **Continuous Motion With Respect for Accessibility:**
   - Hero and Footer MUST feature active, smooth fluid wave/mesh motion (unlike static banners).
   - Always wrap heavy WebGL/animation effects behind `@media (prefers-reduced-motion: reduce)` and ensure `60 FPS` scroll performance on desktop and mobile.

5. **Naming & Tone:**
   - **DO NOT** use generic corporate headings like *"Executive Summary"*. Use sharp, natural engineering phrasing (*Engineering Profile*, *What I Build*, *Shipped in Production*, *Lab & Open Source*).
   - Keep copy concise, punchy, and backed by real numbers (`4+ years`, `5,000+ daily records`, `5K+ downloads`, `46 offline tools`, `4+ developers mentored`).

---

## 2. Data Accuracy & Privacy Rules (Critical)

1. **Zero Fabricated Metrics or Descriptions:**
   - Only use project descriptions, tech stacks, role dates, and metrics verified in `INIT.md` (sourced directly from Sutirtha's CV and `gh` repo inspection).
   - Do **not** invent download counts, star counts, or employer details not present in `INIT.md`.

2. **Private Repository & Client Sensitivity:**
   - Private repositories (`DimiBox`, `Nexora`, `Gallery`, `Noctune`, `FPS-2027-R1`, `sayan-dev96/form-saathi-android`) MUST be clearly labeled `Private` or `Collaborated · Private`.
   - **NEVER** reference `raw.githubusercontent.com` URLs from private repositories — they return `404` to public visitors. Always serve verified, sanitized banner assets locally from `public/assets/projects/`.
   - **NEVER** expose internal API endpoints, bearer tokens, observer credentials, or real client/respondent data from private survey repos.
   - For **Input Survey** and **Hybrid Attendance Tool**, do **not** attach fabricated links (keep them as clean unlinked enterprise project cards).
   - Confirm with Sutirtha before publishing raw phone number (`+91 80162 84855`) directly in public HTML if he prefers Email/LinkedIn-only contact on the web.

3. **Verified External URLs Only:**
   - Food Price Survey: `https://play.google.com/store/apps/details?id=com.trackbee.foodpricesurvey`
   - SalesBeam: `https://play.google.com/store/apps/details?id=io.salesbeam.app`
   - TrackBee Survey Tool: `https://play.google.com/store/apps/details?id=com.trackbee&hl=en_IN`
   - RomaScript Website: `https://romascript.com`
   - PayPal Support: `https://paypal.me/iamsgm10?country.x=IN&locale.x=en_GB`
   - PermissionChecker JitPack: `https://jitpack.io/#imSutirtha/PermissionChecker`

---

## 3. Reliability & Live Telemetry Rules

1. **Avoid Flaky Free Vercel SVG Proxies in the Web App:**
   - On the portfolio website, **do NOT** embed brittle third-party SVG stat endpoints (`github-readme-stats.vercel.app`, `github-profile-trophy.vercel.app`, `visitcount.itsvg.in`, `github-contributor-stats.vercel.app`) that suffer `402`/`503` outages or `imSutirtha (Sutirtha...)` text truncation.
   - Instead, render **native Liquid Glass telemetry cards** fed by direct client-side `fetch("https://api.github.com/users/imSutirtha")` + `fetch("https://api.github.com/users/imSutirtha/repos?per_page=100")` with:
     - `sessionStorage` caching (e.g., 30 minutes TTL)
     - Clean static baseline fallback if the GitHub unauthenticated rate limit (`60 req/hr`) is hit
     - Custom titles: `"Sutirtha's GitHub Stats"`, `"Sutirtha's Language Footprint"`
2. **Fresh Quote on Every Page Load:**
   - Rotate developer quotes dynamically on every mount/page refresh (either from a curated high-taste engineering quotes dataset shuffled client-side on load, or a non-cached endpoint with fallback).

---

## 4. Verification & Deployment Checklist (Before Calling "Done")

1. **Type-check & Production Build:**
   - Run `npm run build` (TypeScript `tsc -b` + `vite build`) and verify zero errors or warnings.
2. **Local Browser Visual & Interactive Audit:**
   - Start preview/dev server and inspect in browser across:
     - Desktop (`1440×900`) & Mobile (`390×844`)
     - Every project banner image (`naturalWidth > 0`, crisp 16:9 symmetry, zero overflow/cropping)
     - Segmented filter tabs (`All`, `Android`, `Backend & Web`, `Flutter`, `Systems & Tools`)
     - Case Study Modal open/close (`Esc`, backdrop click, keyboard focus)
     - Copy Email button + toast feedback
     - Zero console errors and zero failed network requests (`404`/`500`)
3. **GitHub Pages Deploy Check:**
   - Ensure repository name is `imSutirtha.github.io`, `vite.config.ts` sets `base: "/"`, and `.github/workflows/deploy.yml` builds and publishes cleanly to `https://imSutirtha.github.io`.
4. **Keep `imSutirtha` Profile Repo Clean:**
   - Once `https://imSutirtha.github.io` is live, verify the hyperlink in `C:\MyFiles\Developments\imSutirtha\README.md` opens cleanly.
