# Jonte Peiss Digital

The portfolio is a single static Astro page at `/`. It uses the Overdrive palette and locally bundled Readex Pro. The header and favicon share the lowercase `jp.` mark in `public/jp.svg`.

## Development

Use Node.js 24. Install dependencies with `npm install` and start Astro with `npm run dev`. Edit the work history, education, projects and contact details in `src/content.ts`.

Timeline dates use `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Omit `end` for ongoing entries or set it equal to `start` to show a single date. Use `expected` alone for a future graduation date.

Run `npm run check` and `npm run build` before publishing. Use `npm run preview` to inspect the static output in `dist/`.

The browser fetches each repository’s star count from GitHub on page load and when the page is restored from browser history. A dash means the count is unavailable. The repository links work without JavaScript.

The homepage portrait uses `public/jonte-peiss.webp`. Original photographs stay in the local, Git-ignored `photo-originals/` directory.

## Deployment

The CI workflow runs on pushes to `main` and manual dispatch. Set `DEPLOY_SSHKEY`, `DEPLOY_SERVER`, `DEPLOY_PORT` and `DEPLOY_USER` in the GitHub `deploy` environment. Use `44618` for the port if the server still uses that SSH port.

After checking and building the site, the workflow clears non-hidden contents of `/docker/web/web01-nlion/` and uploads the contents of `dist/` over SFTP. Keep that remote directory dedicated to the site.
