# jerryaska.com

Personal website built with Gatsby and deployed on Netlify.
Serves as a professional landing page, resume hub, and media archive.
Live site: https://jerryaska.com

## What's Here

- **About** – Professional background and trajectory
- **Resume** – Downloadable PDF + summarized experience
- **Media** – External features and community appearances
- **404 Page** – Custom error page with a touch of personality (and rotating cats)

## Tech Stack

- **Gatsby** - Gatsby chosen for static-first architecture and minimal operational overhead
- **React** - Component architecture
- **CSS Modules** - Scoped styling with CSS variables for theming
- **Netlify** - Hosting and deployment
- **Simple Analytics** - Privacy-friendly visitor tracking

## Implementation Highlights

- Scroll-aware mobile header/footer with passive scroll listeners and thresholding
- CSS variable-based design tokens with a dark-first visual system
- Snapshot-tested 404 page with randomized cat imagery
- PWA manifest configuration via `gatsby-plugin-manifest`

## Prerequisites

- Node.js 18+ (recommended for Gatsby 5)
- npm 9+

## Running Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:8000`

## Building

```bash
npm run build
```

## Available Scripts

- `npm run dev` - Start local Gatsby development server
- `npm run build` - Build production static site
- `npm run clean` - Clear Gatsby build/cache artifacts
- `npm run lint` - Lint source files in `src/`
- `npm run lint:fix` - Lint and auto-fix issues where possible
- `npm run test:unit` - Run Jest unit/snapshot tests
- `npm run test:update` - Update Jest snapshots
- `npm run test` - Run lint + production build + unit tests
- `npm run perf` - Run performance checks from `scripts/perf.sh`
- `npm run release` - Run clean + full test + perf checks

## Configuration

No environment variables are required for local development.

## Project Structure

- `src/components` - Reusable UI components and layout primitives
- `src/pages` - Gatsby route pages and page-scoped CSS modules
- `src/styles` - Global fonts and design token variables
- `src/data` - Local content/data sources (for media links)
- `src/images` - Site image assets used by Gatsby
- `static` - Files served as-is (favicon, PDFs, robots.txt, fonts)
- `scripts` - Utility scripts for performance and maintenance checks
- `tests` - HTML snapshot/unit test coverage

## Deployment

Automatically deployed to Netlify on push to `main`.
Sitemap via `gatsby-plugin-sitemap`. Analytics via Simple Analytics.

## License

Code in this repository is licensed under the MIT License. See `LICENSE`.

All personal content (including written copy, resume files, images, and branding)
is excluded from the MIT License and may not be reused without explicit permission.

---

Built with [Gatsby](https://www.gatsbyjs.com) • Hosted on [Netlify](https://www.netlify.com)
