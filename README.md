# Huy Portfolio

One-page portfolio in English (`/`) and Vietnamese (`/vi/`), built with Astro.

## Run locally

Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev
```

## Edit

- Text in both languages: `src/content.js`.
- Page structure: `src/components/Home.astro`.
- Header color and moving strip: `src/scripts/home.js`.
- Colors and layout: `src/styles/site.css`.
- Screenshots: `src/images/`. A file ending in `-en` or `-vi` shows only on that language.
- Site address: `site` in `astro.config.mjs`.
- Resume: edit `resume/*.html`, print to PDF and save it in `public/resume/`.

## Deploy

A push to `main` builds the site and publishes it to Cloudflare Pages (project `nguyenthanhhuy`). The repository needs two Actions secrets: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
