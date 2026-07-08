# Notice Board

A full CRUD notice board built with **Next.js (Pages Router)**, **Prisma**, and a hosted **PostgreSQL** database (Neon), styled with **Tailwind CSS**.

## Tech stack

- Next.js 14 — Pages Router only (no `app/` directory)
- Prisma ORM
- PostgreSQL (Neon)
- Tailwind CSS
- Deployed on Vercel (Hobby tier)

## Features

- List all notices as responsive cards (mobile → desktop)
- Create, edit, and delete notices (delete asks for confirmation first)
- One shared form for both creating and editing
- Category (Exam / Event / General) and Priority (Normal / Urgent)
- Urgent notices always sort above Normal notices — enforced by Prisma's
  `orderBy`, not by sorting in the browser (see `pages/api/notices/index.js`)
- Visible red "Urgent" badge on urgent notices
- Server-side validation on every write (title, body, publish date)
- Optional notice image via an image URL (see "Why an image URL, not a file
  upload" below)

## Project structure

```
notice-board/
├─ pages/
│  ├─ index.js              → the notice board (list) page
│  ├─ notice-form.js         → shared create/edit form page
│  ├─ _app.js
│  └─ api/
│     └─ notices/
│        ├─ index.js         → GET (list), POST (create)
│        └─ [id].js          → GET (one), PUT (update), DELETE
├─ components/
│  ├─ NoticeCard.js
│  └─ NoticeForm.js
├─ lib/
│  └─ prisma.js              → shared Prisma client instance
├─ prisma/
│  └─ schema.prisma           → Notice model
└─ styles/globals.css
```

---

## 1. Prerequisites

Install these once on your PC before starting:

1. **Node.js 18 or later** — download from https://nodejs.org (choose the
   LTS version). To check it installed correctly, open a terminal and run:
   ```
   node -v
   npm -v
   ```
2. **VS Code** — https://code.visualstudio.com
3. **Git** — https://git-scm.com/downloads
4. A free **Neon** account (or Supabase / TiDB Cloud) for the database —
   https://neon.tech
5. A free **Vercel** account for deployment — https://vercel.com
6. A free **GitHub** account for the public repo — https://github.com

---

## 2. Get the project into VS Code

You were given this project as a folder/zip. To open it in VS Code:

1. Unzip the folder somewhere on your PC, e.g. `C:\Projects\notice-board`.
2. Open **VS Code**.
3. `File → Open Folder…` and select the `notice-board` folder.
4. Open a terminal inside VS Code: `Terminal → New Terminal` (or
   `` Ctrl+` ``). All commands below are run in this terminal.

---

## 3. Create your free hosted database (Neon)

1. Go to https://neon.tech and sign up (free tier is enough).
2. Click **Create a project**. Give it any name, e.g. `notice-board`.
3. Once created, Neon shows a **connection string** that looks like:
   ```
   postgresql://neondb_owner:abc123@ep-cool-name-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```
   Copy this whole string — you'll need it twice (locally and in Vercel).

---

## 4. Configure environment variables locally

1. In the project root, duplicate `.env.example` and rename the copy to
   `.env` (just `.env`, no `.example`).
   - In VS Code's file explorer: right-click `.env.example` → Copy, then
     Paste, then rename the copy to `.env`.
2. Open `.env` and paste your Neon connection string:
   ```
   DATABASE_URL="postgresql://...your-neon-string...?sslmode=require"
   ```
3. Save the file. **Never commit `.env` to GitHub** — it's already listed
   in `.gitignore` so Git will ignore it automatically.

---

## 5. Install dependencies and set up the database

In the VS Code terminal, from the project root, run these one at a time:

```bash
npm install
```

This installs Next.js, React, Prisma, and Tailwind.

```bash
npx prisma generate
```

This generates the Prisma Client based on `prisma/schema.prisma`.

```bash
npx prisma db push
```

This creates the `Notice` table in your Neon database, matching the schema.
You only need to re-run this if you change `schema.prisma` later.

---

## 6. Run it locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser. You should see an empty
"The board is empty" state. Click **+ Post a notice** to create your first
one — it will be saved to your real Neon database, so it will still be
there if you refresh or restart the server.

To stop the server, click into the terminal and press `Ctrl + C`.

---

## 7. Push the code to a public GitHub repository

1. On GitHub, create a **new public repository** (e.g. `notice-board`) —
   don't initialize it with a README (you already have one).
2. Back in the VS Code terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Notice Board CRUD app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/notice-board.git
   git push -u origin main
   ```
3. Make a few more small commits as you tweak things (e.g. styling
   changes, bug fixes) so the repo has real history, not just one commit.

---

## 8. Deploy to Vercel

1. Go to https://vercel.com and sign in (you can sign in with GitHub).
2. Click **Add New → Project**, then **Import** your `notice-board` GitHub
   repository.
3. Vercel auto-detects Next.js — leave the build settings as default.
4. Before deploying, open **Environment Variables** and add:
   - Key: `DATABASE_URL`
   - Value: the same Neon connection string from step 3/4 above
5. Click **Deploy**. Vercel will run `npm install`, then
   `prisma generate && next build` (already wired up as the `build` script
   in `package.json`), then publish the app.
6. Once deployed, Vercel gives you a public URL like
   `https://notice-board-yourname.vercel.app` — this is your live URL. Make
   sure the project's visibility/protection setting is public (no login
   wall) in **Project Settings → Deployment Protection**.

Any time you `git push` new commits to `main`, Vercel automatically
redeploys.

---

## What I'd improve with more time

- Add pagination/infinite scroll once the number of notices grows large.
- Add proper file/image uploads (via a service like Cloudinary or Vercel
  Blob) instead of pasting an image URL.
- Add authentication so only logged-in staff can post/edit/delete notices.
- Add optimistic UI + toast notifications instead of `window.confirm` /
  inline error text.

## Why an image URL, not a file upload

Vercel's serverless functions don't have persistent disk storage, so a file
uploaded to the server would disappear after each deployment/redeploy. A
proper fix needs a paid or external object-storage service (S3,
Cloudinary, Vercel Blob). Since the assignment requires the app to use only
free services, images are stored as an optional URL string instead, which
still lets a real image render on the card.

## Where AI was used

I used Claude (Anthropic) to scaffold this project end-to-end: the Prisma
schema, the API routes (`pages/api/notices/index.js` and `[id].js`) with
server-side validation and the urgent-first `orderBy` logic, the shared
create/edit form component, the notice card UI, and this README/setup
guide. I reviewed and tested the generated code locally against my own
Neon database before deploying.
