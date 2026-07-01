# AxilO AGENT — Website

A Next.js 14 (App Router) website introducing **AxilO AGENT**
(https://github.com/satyabratadey10-a11y/AxilO-AGENT) — its highlights,
architecture, global command manual, internals, and troubleshooting guide.
Built as a server-rendered app, ready to deploy on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

**Option A — Vercel dashboard**
1. Push this folder to a new GitHub repository.
2. Go to https://vercel.com/new and import that repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables required.
4. Click **Deploy**.

**Option B — Vercel CLI**
```bash
npm i -g vercel
cd axilo-site
vercel        # follow prompts, deploy preview
vercel --prod # promote to production
```

## Project structure

```
app/
  layout.js      # root layout + metadata
  page.js         # full one-page site (hero, highlights, architecture,
                   # manual, internals, troubleshooting)
  globals.css     # terminal/phosphor theme, Tailwind base
tailwind.config.js
postcss.config.js
next.config.js
package.json
```

## Notes

- Content on this site is sourced from the project's README. Where the
  README doesn't specify exact packaging/install commands, the "Setup"
  section on the site says so explicitly and gives general Node.js CLI
  setup guidance — verify against the repository's own `package.json`
  before relying on it in production.
- No backend/API routes are required for this content site; it's suitable
  for Vercel's default Next.js build (SSR/static hybrid) out of the box.
