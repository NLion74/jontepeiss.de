# Jonte Peiss Digital

The portfolio is a single static Astro page at `/`. It uses the Overdrive palette and locally bundled Readex Pro. The header and favicon share the Refined JP mark in `public/jp.svg`.

## Development

Use Node.js 24. Install dependencies with `npm install` and start Astro with `npm run dev`. Edit the work history, projects and contact details in `src/content.ts`.

Run `npm run check` and `npm run build` before publishing. Use `npm run preview` to inspect the static output in `dist/`.

The browser fetches each repository’s star count from GitHub on page load and when the page is restored from browser history. A dash means the count is unavailable. The repository links work without JavaScript.
