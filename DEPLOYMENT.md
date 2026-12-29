# Sip Sup — Deployment, CI/CD & Full Owner Control Guide

This repository is pre-configured to deploy **without Firebase Hosting** on **GitHub Pages**, **Vercel**, **Netlify**, or **Cloudflare Pages**, with automatic CI/CD builds on every push to `main`.

> **Important Note on Backend Data & Sign-In:** Hosting the site on GitHub Pages, Vercel, Netlify, or Cloudflare Pages replaces Firebase Hosting completely. If you keep using the live quote inquiry database, live reviews, and Google Sign-In owner console, add your new production domain to your Auth provider's **Authorized Domains** list. You can also manage or replace `firebase-applet-config.json` with credentials from your own project at any time.

---

## 1. Push Code to Your Own GitHub Repository

1. Use the **GitHub** button in AI Studio (or `git remote add origin <your-repo-url> && git push -u origin main`) to place the full source code inside **your own GitHub account**.
2. Confirm you are the repository owner with branch protection enabled on `main` if collaborating with others.

---

## 2. Choose Your Hosting Platform (Automatic CI/CD Included)

### Option A — Vercel (Recommended for custom domains)
1. Sign in to [vercel.com](https://vercel.com) using your own account.
2. Click **Add New → Project** and import your GitHub repository.
3. Vercel automatically detects `vercel.json` (`npm run build`, output directory `dist`).
4. Click **Deploy**. Every future push to `main` triggers an automatic production deployment, and pull requests receive preview URLs.

### Option B — Netlify
1. Sign in to [netlify.com](https://netlify.com) using your own account.
2. Click **Add new site → Import an existing project** and connect your GitHub repository.
3. Netlify automatically detects `netlify.toml` (`npm run build`, publish directory `dist`, SPA redirect).
4. Click **Deploy site**. Automatic CI/CD runs on every push to `main`.

### Option C — Cloudflare Pages
1. Sign in to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select your GitHub repository.
3. Set Build command: `npm run build` and Build output directory: `dist`.
4. `public/_redirects` automatically configures SPA routing. Click **Save and Deploy**.

### Option D — GitHub Pages (Included GitHub Actions Workflow)
1. In your GitHub repository, open **Settings → Pages → Build and deployment**.
2. Under **Source**, choose **GitHub Actions**.
3. The included `.github/workflows/deploy-pages.yml` automatically installs packages, runs `npm run lint` (TypeScript check), builds `dist/`, copies `404.html`, and publishes on every push to `main`.
4. If connecting a **custom domain**, add a repository variable `VITE_BASE_PATH` set to `/` under **Settings → Secrets and variables → Actions → Variables**.

---

## 3. Full Owner Control Checklist

| Area | Who Controls It | How to Manage |
| --- | --- | --- |
| **Source Code & Repository** | You (your GitHub account) | Push, roll back, branch, or export anytime. Only grant collaborator access to trusted people. |
| **Hosting & CI/CD Account** | You (Vercel / Netlify / Cloudflare / GitHub) | Enable 2FA on your account; pause, redeploy, or roll back any deployment instantly. |
| **Custom Domain & DNS** | You (your domain registrar) | Keep the domain registered in your own email/account and point DNS records (`A` / `CNAME`) to your chosen host. |
| **Environment Variables** | You (host dashboard / GitHub Actions) | Store values in your host's Environment Variables panel. Never commit `.env` files (already ignored in `.gitignore`). |
| **Owner Console & Credentials** | You (`syednaqeeb78601@gmail.com`) | Restrict Owner Control Panel access strictly to your verified Google email. Rotate any third-party keys/tokens in your own provider dashboard if ever shared. |
| **App Data & Settings** | You (Owner Control Panel) | Manage quote inquiries, portfolio silhouettes, live review verification, WhatsApp contact number, and atelier hours directly in the app. |
