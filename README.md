# David Méa Andjou — Portfolio

Personal portfolio of David Méa Andjou, Software Engineering student and co-op at Carleton University.
Live at **https://itsdavidmea.github.io/my_portfolio/**.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4**, exported as a fully static site and deployed to GitHub Pages.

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
- `.github/workflows/deploy.yml` builds and deploys on every push to `master` (or manually via **Run workflow**), using the official `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages` actions.
- One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## Structure

```
src/app/layout.tsx       fonts, metadata, no-flash theme script
src/app/page.tsx         all sections (Hero, Experience, Projects, Client Work, Skills, Education, Contact)
src/components/          ThemeToggle (light/dark) and small UI primitives
src/data/profile.ts      all site content
src/lib.ts               asset() helper that prefixes paths with the basePath
```
