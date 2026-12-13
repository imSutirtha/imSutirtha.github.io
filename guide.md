# `guide.md` — How to Maintain & Go Live on GitHub Pages

> **Live Website URL:** `https://imSutirtha.github.io`  
> **GitHub Repository Name:** `imSutirtha.github.io` (Public repository under `imSutirtha`)

---

## 1. Project Architecture (Modular & Zero Build Tools Needed)

Your production portfolio uses native **HTML + CSS + ES Modules (`src/`)**. Browsers and GitHub Pages run it directly with **zero build step** (`.nojekyll` is already included at the root so static folders load cleanly).

```text
imSutirtha.github.io/
├── index.html                        # Production page + Open Graph share & tab metadata
├── .nojekyll                         # Lets GitHub Pages serve src/ and assets/ cleanly
├── assets/
│   ├── og-preview.jpg                # 1200×630 share card (WhatsApp / LinkedIn / Twitter)
│   ├── profile/avatar.png            # Your single local profile portrait
│   ├── shots/                        # Compressed WebP app screenshots for uncropped modal galleries
│   └── projects/                     # 1280×720 WebP banners + animated WebP modal previews
└── src/
    ├── config/site.config.js         # ★ Single-place config: avatarSrc, titles, CLI stacks, roles, quotes
    ├── data/projects.data.js         # Project showcase metadata, highlights & screenshot paths
    ├── utils/
    │   ├── color.util.js             # Surface luminance sampling for dynamic contrast
    │   ├── dom.util.js               # Helpers, profile avatar sync, right-click guard, spring math
    │   └── favicon.util.js           # Circular center-cropped active & background favicons
    ├── modules/
    │   ├── themeAndTabs.module.js    # Light/Dark mode, tab visibility switcher & Go-to-top FAB
    │   ├── preloader.module.js       # 8-language greeting animation
    │   ├── liquidNav.module.js       # Liquid-glass refraction bar, mobile dock & dynamic contrast
    │   ├── terminal.module.js        # Auto-cycling CLI stack terminal
    │   ├── experience.module.js      # Sticky scroll-driven experience chapters
    │   ├── projectsModal.module.js   # 3D tilt carousel + animated GIF case study popup
    │   └── contact.module.js         # Quote picker, email copy & instant-reset form validation
    └── styles/
        ├── tokens.css                # Pastel Light & Obsidian Dark color tokens
        ├── glass-nav.css             # Liquid-glass desktop bar, mobile dock & floating buttons
        └── sections.css              # Page sections, carousel & modal layout
```

---

## 2. How to Change Your Profile Picture in ONE Place

1. Put your new `.jpg`, `.jpeg`, or `.png` photo inside `assets/profile/` (any dimensions work; square, portrait, and circular framing are auto-cropped via CSS & Canvas).
2. Open [src/config/site.config.js](src/config/site.config.js) and edit **only this single line**:
   ```js
   avatarSrc: "assets/profile/your-photo.jpg",
   ```
3. That single update automatically updates:
   - Browser **active & away circular Favicons**
   - Desktop navigation bar avatar
   - Mobile top brand pill avatar
   - Hero section square portrait
   - **Get In Touch** profile card avatar

*(Optional: to enable instant POST form delivery without opening an email draft, paste your free Formspree endpoint URL into `contactEndpoint` inside `src/config/site.config.js`.)*

---

## 3. Preview Locally Before Pushing

Because modern browsers enforce CORS on ES Modules (`<script type="module">`), open the site over a local HTTP server (for example VS Code **Live Server** or Python):

```powershell
python -m http.server 5500
```

Then open **`http://127.0.0.1:5500/index.html`** in your browser.

---

## 4. Go Live on GitHub Pages

### Step A: Create the Public Repository (if not created yet)
1. Sign in to [github.com](https://github.com) as **`imSutirtha`**.
2. Click **`+` → New repository**.
3. Name it **`imSutirtha.github.io`** (exact casing, **Public** visibility, leave initialization unchecked) and click **Create repository**.

### Step B: Push This Folder to `main`
Run these commands in PowerShell inside `C:\MyFiles\Developments\imSutirtha.github.io`:

```powershell
git init
git branch -M main
git add .
git commit -m "Launch production portfolio"
git remote add origin https://github.com/imSutirtha/imSutirtha.github.io.git
git push -u origin main
```

*(If `origin` and `git` are already initialized, just run `git add .`, `git commit -m "Launch production portfolio"`, and `git push`.)*

### Step C: Enable GitHub Pages (No-Build Branch Deploy)
1. Open **`https://github.com/imSutirtha/imSutirtha.github.io` → Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Set Branch to **`main`** and folder to **`/ (root)`**, then click **Save**.
4. Wait ~1–2 minutes and open **`https://imSutirtha.github.io`**. Tick **Enforce HTTPS** once SSL finishes provisioning.

---

## 5. Updating After Launch

Any time you edit `site.config.js`, `projects.data.js`, CSS, or assets:

```powershell
git add .
git commit -m "Update portfolio content"
git push
```

GitHub Pages automatically republishes `https://imSutirtha.github.io` in ~1 minute.
