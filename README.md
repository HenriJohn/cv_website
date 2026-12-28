# Henri-John Plaatjies, CV site

Live at https://henrijohn.github.io/cv_website/

A static site built with Vite, TypeScript and three.js, hosted free on GitHub Pages.

## Run it

```bash
npm install
npm run dev
```

## Update the CV

All content lives in one file: `src/data/profile.ts`. The site and the PDF are both built from it.

After changing it, regenerate the downloadable PDF (needs Google Chrome installed):

```bash
npm run cv:pdf
```

## Deploy

Merging to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to the `gh-pages` branch.

## Layout

| Path | What it holds |
| --- | --- |
| `src/data/profile.ts` | CV content |
| `src/sections/` | HTML for each page section |
| `src/ui/` | Interactions: hold-to-download, search, menus, pills, toggles |
| `src/scene/` | The 3D lifecycle flight (three.js, loaded on demand) |
| `src/styles/` | Colour and type tokens, site styles, print styles |
| `cv.html`, `src/cv.ts` | Printable CV that becomes `public/cv.pdf` |
