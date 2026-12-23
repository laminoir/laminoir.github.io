# Portfolio

Source of [laminoir.github.io](https://laminoir.github.io/), built with [Astro](https://astro.build/).

## Run it

Needs Node.js 22.23.4 or newer.

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # writes the finished site to dist/
npm run preview  # serves dist/
```

## Where things are

- `src/data/`: personal details, projects, skills and experience. Most edits happen here.
- `src/components/`: sections of the home page.
- `src/pages/work/`: project pages.
- `public/`: the CV and three small apps, served as they are.

## Publish

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`. In the repository settings, Pages → Source must be set to **GitHub Actions**.
