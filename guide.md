# `guide.md` — Simple Step-by-Step Guide to Deploy Your Portfolio Live on GitHub Pages

> **Your live website address:** `https://imSutirtha.github.io`  
> **Your GitHub repository name MUST be:** `imSutirtha.github.io` (under your GitHub account `imSutirtha`)

---

## First: How GitHub Pages Works (The 30-Second Explanation)

GitHub gives every user **one free personal website** with a special rule:
- If you create a **Public** repository named **`<your-username>.github.io`** (for you, that is **`imSutirtha.github.io`**), GitHub automatically turns it into a live website at **`https://imSutirtha.github.io`**.
- You do **not** need to buy hosting, set up a server, or pay anything.
- Whenever you push new code to that repository, your live website updates automatically in ~1–2 minutes.

---

## Two Ways Your Site Can Be Deployed (Pick What Matches Your Code)

1. **Method A — Automatic Build (Recommended for your React + Vite Portfolio from `PLANS.md`)**
   - Your project uses **React + TypeScript + Vite**. Browsers can't run `.tsx` files directly, so Vite "builds" them into regular HTML/CSS/JS inside a `dist/` folder.
   - Instead of building manually every time, a small file called **`.github/workflows/deploy.yml`** tells GitHub: *"Every time I push code to `main`, run `npm install` + `npm run build` on GitHub's servers and publish the result."*
2. **Method B — Plain HTML/CSS (No Build Needed)**
   - If you ever want to test a single HTML file (like `index.html` or renaming `design-mock.html` to `index.html`), GitHub can publish it directly from the `main` branch with zero build tools.

Below are the exact steps from **zero to live website**.

---

## Step 1: Create the Repository on GitHub

1. Open [github.com](https://github.com) and sign in as **`imSutirtha`**.
2. Click the **`+`** icon (top-right) → **New repository**.
3. Fill in these exact settings:
   - **Repository name:** `imSutirtha.github.io` *(exact spelling and capitalization)*
   - **Visibility:** **Public** *(required for free GitHub Pages)*
   - **Initialize this repository:** Leave **unchecked** (do **not** add a README, `.gitignore`, or license yet — because your local folder already has files).
4. Click **Create repository**.

*(Tip: Since you also have the GitHub CLI `gh` installed on your Windows machine, you could instead run `gh repo create imSutirtha.github.io --public` after `gh auth login`.)*

---

## Step 2: Connect This Local Folder & Push Your Code

Right now, your folder `C:\MyFiles\Developments\imSutirtha.github.io` is **not** connected to Git yet.

Open **PowerShell** inside `C:\MyFiles\Developments\imSutirtha.github.io` and run these commands one by one:

```powershell
# 1. Turn this folder into a Git repository
git init

# 2. Name the main branch "main"
git branch -M main

# 3. Stage all your files
git add .

# 4. Save your first snapshot (commit)
git commit -m "Initial portfolio setup"

# 5. Link this folder to your GitHub repository
git remote add origin https://github.com/imSutirtha/imSutirtha.github.io.git

# 6. Upload (push) everything to GitHub
git push -u origin main
```

> **If Git asks you to sign in:** A browser window or Git Credential Manager popup will appear — click **Sign in with your browser** and authorize GitHub.

---

## Step 3: Add the Auto-Deploy File (`.github/workflows/deploy.yml`)

Once your React + Vite app is scaffolded in this folder:

1. Make sure `vite.config.ts` has **`base: "/"`** (because `imSutirtha.github.io` lives at the root URL, not a subfolder).
2. Create a file at `.github/workflows/deploy.yml` with this exact content:

```yaml
name: Deploy Portfolio to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Build production bundle
        run: npm run build

      - name: Upload dist artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

> **Just want to test a plain `index.html` right now without React/Vite?**  
> Skip this YAML file for now, rename/copy `design-mock.html` to `index.html`, push it, and choose **Deploy from a branch** in Step 4 instead.

---

## Step 4: Turn On GitHub Pages in Repository Settings

1. Go to `https://github.com/imSutirtha/imSutirtha.github.io` in your browser.
2. Click **Settings** (top tab bar) → **Pages** (left sidebar).
3. Under **Build and deployment → Source**:
   - **If using React + Vite + `.github/workflows/deploy.yml` (Method A):** Select **GitHub Actions**.
   - **If using plain `index.html` only (Method B):** Select **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
4. Also check **Settings → Actions → General → Workflow permissions** and make sure **Read and write permissions** (or the `permissions:` block in the YAML above) is allowed.

---

## Step 5: Watch It Go Live!

1. Click the **Actions** tab on your GitHub repository.
2. You will see a workflow run in progress (yellow spinning dot → green checkmark ✅). It usually takes **30 to 90 seconds**.
3. Once green, open:
   👉 **`https://imSutirtha.github.io`**
4. **First-time HTTPS note:** Tick **Enforce HTTPS** in **Settings → Pages** once the SSL certificate finishes provisioning (usually within 5–15 minutes).

---

## Step 6: How to Update Your Website Later

Any time you edit text, add a project, or tweak CSS in this folder, just run these **3 commands** in PowerShell:

```powershell
git add .
git commit -m "Describe what you changed"
git push
```

GitHub Actions automatically rebuilds and updates `https://imSutirtha.github.io` within ~1 minute.

---

## Quick Troubleshooting (If Something Looks Wrong)

| Problem | Easy Fix |
| :--- | :--- |
| **Site shows 404 Page Not Found** | Check that the repo is **Public**, named **exactly** `imSutirtha.github.io`, and either `index.html` is in the root (Method B) or the `Actions` workflow succeeded (Method A). |
| **Blank white page or broken JS/CSS in React/Vite** | Make sure `vite.config.ts` has `base: "/"` and your workflow uploads `./dist`. |
| **Project banner images don't load** | Put images inside `public/assets/projects/` and reference them with `/assets/projects/filename.jpg` (never `C:\...` local paths and never `raw.githubusercontent.com` links to private repos). |
| **Old version still showing after push** | Browser cache! Press **`Ctrl + Shift + R`** (hard refresh) or test in an Incognito window. |
| **GitHub Actions says "Resource not accessible by integration"** | Ensure the `permissions:` block (`pages: write`, `id-token: write`) is inside `.github/workflows/deploy.yml`. |
| **Pre-deployment sanity check on your PC** | Run `npm run build` and `npm run preview` locally first — if it breaks on your PC, it will break on GitHub Actions too. |
