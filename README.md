# Notice Board

## How to run the project locally

1. **Install prerequisites**: Node.js 18+, VS Code, Git.
2. **Get the code**: unzip/clone the project, then open the folder in VS Code.
3. **Create a free database**: sign up at [neon.tech](https://neon.tech), create a project, and copy the connection string it gives you.
4. **Set environment variables**: copy `.env.example` to `.env`, then paste your Neon connection string in as:
   ```
   DATABASE_URL="postgresql://...your-neon-string...?sslmode=require"
   ```
5. **Install dependencies and set up the database** (run in the project root):
   ```bash
   npm install
   npx prisma generate
   npx prisma db push
   ```
6. **Run the dev server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser. Data is saved to your real Neon database, so it persists across refreshes and restarts.

## One thing I'd improve with more time

Add proper file/image uploads (e.g. via Cloudinary or Vercel Blob) instead of requiring an image URL. Vercel's serverless functions have no persistent disk storage, so a direct file upload would be lost after every redeploy — a URL-based approach was the free-tier-friendly workaround for this version.

## Where and how AI was used

I used Claude (Anthropic) to scaffold this project end-to-end: the Prisma schema, the API routes (`pages/api/notices/index.js` and `[id].js`) with server-side validation and the urgent-first `orderBy` logic, the shared create/edit form component, the notice card UI, and this README. I reviewed and tested the generated code locally against my own Neon database before deploying.