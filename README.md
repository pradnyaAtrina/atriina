# Atrina website

Next.js, TypeScript, Tailwind CSS.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- Page markup and styles: `content/`. Interactive scripts: `public/assets/`. The homepage is in `components/home/`, with its header and footer in `content/shell.ts`. Homepage animation: `components/home/scenes.ts` (the pictures) and `Stage.tsx` (the movement). Entrance animation on all pages: `components/Motion.tsx`.
- Contact form: copy `.env.example` to `.env.local` and add the SMTP mailbox details. Without them it falls back to the visitor's email app.
- Search engines: every page is `noindex` until `SITE_URL` (e.g. `https://example.com`) is set. Set it on the live site only, then rebuild. New pages must be added to `app/sitemap.ts`.
- Contact form limits (5 per visitor per 10 minutes, 30 per hour in total) are in `app/api/contact/route.ts`.
