# Career Compass — Local Setup Guide

The app is a Turborepo monorepo. Node.js and all dependencies are already installed.

## Running the app

From the project root (`Career Website/`):

```bash
cd apps/web
npx next dev
```

Then open **http://localhost:3000** in your browser.

> Node.js lives at `C:\Program Files\nodejs`. If `npm`/`npx` isn't found in a new
> terminal, close and reopen it (the installer added it to PATH), or use the full path.

---

## What works right now (no setup needed)

✅ **Landing page** — fully functional
✅ **Sign up / Sign in** — Clerk runs in *keyless mode* and auto-creates temporary
   dev accounts. You can create an account and log in immediately.
✅ **Onboarding flow** — collects your name, grade, and location
✅ **Assessment wizard** — all 7 sections work end-to-end
✅ **Daily Growth** page — goal tracker + habit grid (runs in the browser)

## What needs API keys to fully work

These features need free third-party accounts. Fill the keys into `.env.local`:

| Feature | Service | Where to get the key |
|---|---|---|
| Saving your assessment + dashboard data | **Supabase** (Postgres) | supabase.com → New Project → Settings → Database → Connection string → put in `DATABASE_URL` |
| Generating career/college/major recommendations | **Inngest** + **Anthropic** | inngest.com (keys) + console.anthropic.com (`ANTHROPIC_API_KEY`) |
| AI Coach chat | **Anthropic** | console.anthropic.com → API Keys → `ANTHROPIC_API_KEY` |

### After adding `DATABASE_URL`, push the database schema:

```bash
cd packages/db
npx drizzle-kit push
```

### To run the AI generation pipeline locally:

In a second terminal:

```bash
cd apps/web
npx inngest-cli@latest dev
```

---

## Deploying to the internet later

When you're ready to host publicly:
1. Create a free **GitHub** account and push this repo
2. Connect the repo to **Vercel** (vercel.com) — it auto-detects Next.js
3. Add the same `.env.local` variables in Vercel's project settings
4. Claim your Clerk keys (replace keyless mode) at the URL Clerk prints in the console

That's it — Vercel gives you a live `https://your-app.vercel.app` URL.
