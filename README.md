# Sudharshan M — React portfolio

## Run locally
Install dependencies with `npm install`, then start the Vite development server with `npm run dev`. Create a production build with `npm run build`; preview it with `npm run preview`.

## Customize
- `src/App.jsx`: portfolio layout, skills, navigation, filters and interactions.
- `src/data/projects.js`: project descriptions, links, screenshots, categories and detail-page content.
- `src/data/techIcons.js`: local technology logo mappings.
- `src/ProjectDetail.jsx`: individual project detail views at `project.html?project=<slug>`.
- `src/Resume.jsx`: résumé content; use Print / Save as PDF in the browser.
- `src/styles.css`: layout, responsive styles and theme colors.
- `public/profile.jpg`: optimized profile photo shown in the portfolio hero.
- `public/project-previews/`: optimized screenshots from the existing portfolio. Projects without screenshots use clearly marked placeholders.
- Verify dates, HSC score, contact details, skills, project statuses and live links before publishing. Add real certificates when available; none have been invented.
- Contact form opens an email draft. No backend, analytics, authentication or email delivery service is configured.

## Firebase hosting
Build the site with `npm run build`, then configure Firebase Hosting to use `dist` as its public directory. The portfolio, résumé and project-detail entry are emitted as separate HTML pages. Project details use a `project` query parameter; no catch-all SPA rewrite is required.

## Features
React-powered responsive portfolio, project detail pages and résumé, keyboard focus, reduced-motion support, sticky navigation, smooth scrolling, persisted light/dark theme, project filtering, research architecture diagram, SEO/social metadata and print-ready résumé.
