# David Méa Andjou — Portfolio

Personal portfolio of David Méa Andjou, Software Engineering student and co-op at Carleton University.
Live at **https://itsdavidmea.github.io/my_portfolio/**.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4**, exported as a fully static site and deployed to GitHub Pages.

## Design

- Hero: name in huge type behind a cut-out portrait (`public/images/hero-cutout-*.webp`), with the quote and résumé / email / GitHub / LinkedIn buttons.
- Numbered sections (01 About … 06 Contact), a section index overlay, a ⌘K command menu (also `/`), a "what's new" ship log, and a mono status bar with live Ottawa time.
- Scroll reveals, word-by-word statement, count-up stats and the case-study counter use IntersectionObserver and passive scroll reads only (no scroll-jacking). Everything is static with `prefers-reduced-motion`.
- Case studies, the section list and the changelog live in `src/data/work.ts`.

## Editing content

All content (experience, projects, client work, skills, education, certifications, links) lives in one typed file:

```
src/data/profile.ts
```

Edit it and push; the page layout reads everything from there. Images live in `public/images/`, certificate PDFs in `public/files/`, and the résumé at `public/David_Mea_Andjou_Resume.pdf` (replace that file to update the download).

## Local development

```bash
npm install
npm run dev        # http://localhost:3000/my_portfolio
npm run build      # static export to ./out
```

To preview the production build at the real path:

```bash
mkdir -p /tmp/site && rm -rf /tmp/site/my_portfolio && cp -r out /tmp/site/my_portfolio
python3 -m http.server 4173 -d /tmp/site   # http://localhost:4173/my_portfolio/
```

## Deployment (GitHub Pages)

- `next.config.ts` uses `output: "export"`, `basePath`/`assetPrefix` of `/my_portfolio`, and unoptimized images, so the site works as a GitHub Pages project site.
- The live site is served from the `master` branch: run `npm run build`, then commit the contents of `out/` (plus `.nojekyll` and a README) to `master`. This source lives on `nextjs-source`.
- `.github/workflows/deploy.yml` is an optional alternative (build with GitHub Actions); it only runs if Pages is switched to **GitHub Actions** and the workflow is on `master`.
- Backups: `legacy-static` (original HTML site), `v1-nextjs` (first Next.js version).

## Structure

```
src/app/layout.tsx         fonts, metadata (title, og:image, favicon), no-flash theme + motion boot script
src/app/page.tsx           all sections (Hero, 01 About, 02 Selected work, 03 Experience, 04 Skills, 05 Beyond code, 06 Contact)
src/app/globals.css        design tokens (light/dark), layout and animations
src/components/Chrome.tsx  status bar, header, section index, ⌘K command menu, what's new
src/components/Motion.tsx  scroll reveals, count-ups, word highlight, case counter, hero parallax
src/components/icons.tsx   inline SVG icons
src/data/profile.ts        profile, experience, client work, skills, education
src/data/work.ts           case studies, section list, changelog
src/lib.ts                 asset() helper that prefixes paths with the basePath
```
