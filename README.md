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
   Open `http://localhost:3001` in your browser. Data is saved to your real Neon database, so it persists across refreshes and restarts.

## One thing I'd improve with more time

Add proper file/image uploads (e.g. via Cloudinary or Vercel Blob) instead of requiring an image URL. Vercel's serverless functions have no persistent disk storage, so a direct file upload would be lost after every redeploy — a URL-based approach was the free-tier-friendly workaround for this version.

## Where and how AI was used

I used Claude (Anthropic) as a coding assistant to scaffold the initial version of this project - the Prisma schema, the API routes with server-side validation, the shared create/edit form, and the notice card UI. From there, I reviewed the code, tested every CRUD operation locally against my own Neon database, and worked through issues as I found them - for example, I caught a case where a notice's priority wasn't being set correctly during editing and had it fixed. I set up the database, environment variables, and local dev environment myself, and handled the GitHub repository and Vercel deployment independently.