# David Méa Andjou — Portfolio

Live: https://itsdavidmea.github.io/my_portfolio/

React (Next.js 16) + Tailwind CSS 4, exported as a static site and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `master`.

## Structure

```
src/
  app/            layout.tsx, page.tsx (just lists the sections), globals.css
  components/
    layout/       Chrome (nav, theme, command menu), Motion (scroll animations)
    sections/     one file per page section: Hero, Work, ClientWork, Experience, Skills, About, Beyond, Contact
      work/       pieces of the Work section: CaseStudyCard, FlowStep
    ui/           small shared pieces: Kick, Disp, SocialButtons, ResumeButton, icons
  data/           profile.ts and work.ts hold all site content; sections.ts sets the page order
  assets/images/  every image, imported in code (hero, clients, certificates, logos)
  lib.ts          asset() helper for files in public/
public/           files that need a fixed URL: résumé + certificate PDFs, favicons, og.jpg
```

To add an image: drop it in `src/assets/images/`, `import` it in `src/data/profile.ts`, and use `img.src`. Next.js fingerprints it and adds the `/my_portfolio` base path for you.

To reorder the page, move entries in `src/data/sections.ts`. The nav, command menu and section numbers follow.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000/my_portfolio
npm run build      # static export to out/
npm run typecheck
```

Backups: `legacy-static` (original HTML site), `v1-nextjs` (first Next.js version).
