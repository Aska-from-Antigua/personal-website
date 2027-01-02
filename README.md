# jerryaska.com

Personal website built with Gatsby and deployed on Netlify.
It has two sides: work and fun.
Live site: https://jerryaska.com

## What's Here

- **Homepage** – A photo that flips between the two sides, with icons to tap and throw
- **Experience** and **Resume** – The work side: jobs and schools with their press, and the resume as a PDF
- **Aska Awards** – Also on the work side: the awards for top students at Villa Primary School
- **About** and **Poems** – The fun side: a short life story, and poems with the stories behind them
- **Games** – Also on the fun side: a small game for each poem. The rules are in `src/games/*Rules.js`, and `tests/balance.test.js` plays them to check that 100 points take about a minute
- **404 page** – A lost page, and a random poem

## Tech Stack

- **Gatsby** - Gatsby chosen for static-first architecture and minimal operational overhead
- **React** - Component architecture
- **Sanity** - Content, edited in a hosted Studio and read at build time
- **CSS Modules** - Scoped styling with CSS variables for theming
- **Netlify** - Hosting and deployment
- **Simple Analytics** - Privacy-friendly visitor tracking

## Implementation Highlights

- Homepage sky drawn with WebGL, over plain CSS gradients for browsers without it
- Icons that orbit, can be thrown, and stay still for visitors who prefer reduced motion
- Every page's HTML is snapshot-tested, from a saved copy of the content
- PWA manifest configuration via `gatsby-plugin-manifest`

## Prerequisites

- Node.js 18.17+ (22.12+ to work on the Studio)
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
- `npm run build:saved` - Build with the saved content, without contacting Sanity
- `npm run content:refresh` - Update the saved content from Sanity
- `npm run clean` - Clear Gatsby build/cache artifacts
- `npm run lint` - Lint source files in `src/`
- `npm run lint:fix` - Lint and auto-fix issues where possible
- `npm run test:unit` - Run Jest unit/snapshot tests
- `npm run test:update` - Update Jest snapshots
- `npm run test` - Run lint + build with the saved content + unit tests

## Configuration

No environment variables are required for local development: without them the site uses the saved content.
See [Content](#content) for the ones that connect it to Sanity.

## Content

Text, photos, media links and the resume PDF live in [Sanity](https://www.sanity.io) and are edited in the Studio.
Layout, styling, animations and the built-in icons stay in this repository.

`src/data/content.js` is the only place that talks to Sanity. It runs during the build, copies photos and the resume
into the site, and `gatsby-node.js` turns the rest into GraphQL nodes for the pages. The deployed site never calls Sanity.

Anything with nothing published is left out: the About story, and Poems with its link in the menu. A media item
appears in the Experience chapter picked under **Show with**, and nowhere while that is empty.

The Aska Awards are edited with the Experience chapters, but `experience-aska-awards` is shown on its own page.

### From publish to live

1. Someone presses Publish in the Studio.
2. A Sanity webhook calls a Netlify build hook.
3. Netlify builds the site with the published content and deploys it.

If Sanity can't be reached, its token is missing or the Profile isn't published, the build fails and the current site stays up.
Netlify previews without a token use the saved content instead.

### Environment variables

| Name | Where | Purpose |
| --- | --- | --- |
| `SANITY_PROJECT_ID` | `.env`, Netlify | The Sanity project |
| `SANITY_DATASET` | `.env`, Netlify | Defaults to `production` |
| `SANITY_READ_TOKEN` | `.env`, Netlify | Read-only (Viewer) token. Secret |
| `CONTENT_SOURCE` | optional | `saved` uses the saved content even when a token is set |
| `SANITY_STUDIO_PROJECT_ID` | `studio/.env` | The Sanity project, for the Studio |
| `SANITY_STUDIO_DATASET` | `studio/.env` | Defaults to `production` |
| `SANITY_WRITE_TOKEN` | your shell, only while seeding | Editor token. Delete it afterwards |

Copy `.env.example` to `.env` and `studio/.env.example` to `studio/.env`. Both `.env` files are ignored by git.
Never give a token a name starting with `GATSBY_` or `SANITY_STUDIO_`: those are published in the site's or Studio's JavaScript.

### Working locally

- `npm run dev` uses Sanity when `.env` has a token, and the saved content otherwise. Restart it to pick up newly published content.
- `cd studio && npm install && npm run dev` runs the Studio at `http://localhost:3333`.
- After changing a model in `studio/schemas`, update the query in `src/data/content.js` and the types in `gatsby-node.js`, then run `npm run validate` in `studio`.

### Saved content

`tests/fixtures` holds a copy of the content and its files. `npm test` and the pre-commit hook always build from it, so
they work offline and publishing never breaks a snapshot. Live builds also take a media link's saved title from here
when its site blocks previews. To bring it up to date:

```bash
npm run content:refresh
npm run build:saved
npm run test:update
```

### Deploying the Studio

```bash
cd studio
npx sanity login
npm run deploy
```

The first deploy asks for a hostname (`<name>.sanity.studio`) and prints an app id to add to `sanity.cli.js`. Deploy again after changing anything in `studio`.

### Seeding a dataset

`npm run seed` in `studio` copies the saved content into Sanity, using fixed ids. It needs an Editor token in
`SANITY_WRITE_TOKEN`, and stops if the documents already exist. `npm run seed -- --overwrite` replaces them, losing
edits made in the Studio since. `npm run seed -- --dry-run` only lists them.

### Reusing this for another site

Copy `studio/` without `scripts/`, along with `src/data/icons.js`, which the Studio's icon picker draws from. Point `studio/.env` at a new Sanity project, and trim `studio/schemas/iconKeys.js` to the icons that site has.
The fixed addresses of the photos and resume are at the top of `src/data/content.js`.

## Project Structure

- `src/components` - Reusable UI components and layout primitives
- `src/games` - The games: for each one its rules (`*Rules.js`) and its drawing (`*Board.js`), in the shared `gameFrame.js`
- `src/pages` - Gatsby route pages and page-scoped CSS modules
- `src/styles` - Global fonts and design token variables
- `src/data` - Content loading (`content.js`) and the built-in icons (`icons.js`)
- `studio` - Sanity Studio: content models, sidebar and seed script
- `static` - Files served as-is (favicon, robots.txt, fonts)
- `scripts` - Updates the saved content from Sanity
- `tests` - HTML snapshot/unit test coverage, and the saved content in `tests/fixtures`

## Deployment

Automatically deployed to Netlify on push to `main`, and whenever content is published in Sanity.
Sitemap via `gatsby-plugin-sitemap`. Analytics via Simple Analytics, left out of Netlify previews.

## License

Code in this repository is licensed under the MIT License. See `LICENSE`.

All personal content (including written copy, resume files, images, and branding)
is excluded from the MIT License and may not be reused without explicit permission.

---

Built with [Gatsby](https://www.gatsbyjs.com) • Hosted on [Netlify](https://www.netlify.com)
