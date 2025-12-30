## Avery Quinn — Filmmaker & AI Storyteller

Personal profile site built with Next.js and Tailwind CSS to showcase the work of filmmaker Avery Quinn, who merges traditional cinema craft with cutting-edge AI pipelines.

### Tech Stack
- Next.js App Router (TypeScript)
- Tailwind CSS with custom gradients and glassmorphism accents
- Static deployment ready for Vercel

### Local Development
```bash
npm install
npm run dev
```
Visit `http://localhost:3000` to explore the profile.

### Production Build
```bash
npm run build
npm run start
```

### Structure
- `src/app/page.tsx` — page content and section layout
- `src/app/globals.css` — global theme, gradients, and typography

### Deployment
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-28a0eda5
```

Optional verification:
```bash
curl https://agentic-28a0eda5.vercel.app
```
