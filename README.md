# Abdul Hannan – Portfolio

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production check
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project**, import the repo. Framework is auto-detected as Next.js; no environment variables are needed.
3. Click **Deploy**.

## Edit content
All text lives in `src/data/content.ts` (profile, skills, experience, projects, education).

## Assets to replace
- `public/images/profile.png` – profile photo (see note below).
- `public/Abdul-Hannan-CV.pdf` – regenerated from the CV text; replace it with your original PDF using the same file name.

## Note on the profile photo
The supplied photo was only 100×100 px, so the portrait is soft. The green "#OPENTOWORK" ring was removed and the subject placed on a navy backdrop, but the suit/studio re-dressing was not done. Drop a higher-resolution photo at `public/images/profile.png` (about 900×1100) for a sharper result.
