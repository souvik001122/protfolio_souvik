# Portfolio (Vite + React + TypeScript + Tailwind)

A modern, responsive portfolio scaffold using Vite, React, TypeScript, Tailwind CSS and Framer Motion.

## Quick start (Windows, cmd.exe)

1. Install dependencies

```cmd
npm install
```

2. Start dev server

```cmd
npm run dev
```

3. Build for production

```cmd
npm run build
```

4. Preview production build

```cmd
npm run preview
```

## Customize
- Replace text, images in `src/assets` and `src/data/projects.ts`.
- Update contact form action to Formspree or your backend.

## Notes
- Tailwind is configured for dark mode using the `class` strategy. Use the toggle in the header.
- This scaffold uses a mailto fallback for the contact form; replace with Formspree or an API for production.

## Hosting / Deploy

Quick options to host the built site (choose one):

- GitHub Pages (CI-ready):
	1. Create a repository on GitHub and push this project (branch `main` or `master`).
	2. The repository includes an Actions workflow that builds the site and deploys the `dist` output to GitHub Pages automatically when you push to `main`/`master` (`.github/workflows/deploy.yml`).
	3. After the first successful run, enable Pages in your repo settings if needed. The Action uses the built-in `GITHUB_TOKEN` so no extra secret is required for basic usage.

- Vercel: Visit vercel.com, import your GitHub repo and deploy. Vercel handles builds automatically; the default build command is `npm run build` and the output directory is `dist`.

- Netlify: Drag-and-drop the `dist` folder into Netlify, or connect the GitHub repo and configure the build command `npm run build` and publish directory `dist`.

If you want, I can:

- Add a Vercel/Netlify config file and a sample GitHub Actions deployment status badge.
- Set up an automatic Formspree or serverless email integration before deployment.
