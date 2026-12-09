# Sabbir Ahmed — Portfolio

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide. Built as a fully static site (`out/`).

## Edit content
All text, links, publications, experience, projects and skills live in **`src/data/portfolio.ts`**.
Search that file for `TODO` to fill in LinkedIn, Google Scholar, paper URL, repo and demo links.
Links that are still `#TODO…` are shown greyed out as "coming soon" until a real URL is pasted.

- CV: replace `public/Resume_SABBIR_AHMED.pdf` (keep the file name).
- Social preview image: `src/app/opengraph-image.png` (1200×630). Favicon: `src/app/icon.svg`.

## Develop
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export → out/
npm run lint
```

## Deploy
- **Vercel:** import the repo; no settings needed.
- **GitHub Pages:** push to `main` and set *Settings → Pages → Source* to **GitHub Actions**.
  `.github/workflows/deploy.yml` builds with the right base path (`/<repo>`) automatically.
- Optional env vars: `NEXT_PUBLIC_SITE_URL` (canonical/OpenGraph URL), `NEXT_PUBLIC_BASE_PATH`.
