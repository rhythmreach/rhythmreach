# RhythmReach website

Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. Needs Node 22 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm run lint
    npm run typecheck
    npm run build && npm start

- Wording, links and menus: `content/site.ts` and `content/home.ts`
- Colours, type, radius and shadows: `app/globals.css`
- Shared components: `components/ui`
- Logo files: `public/brand` (from the master .ai artwork)

Status: milestone 1 (homepage). Menu items lead to homepage sections until their pages exist.
