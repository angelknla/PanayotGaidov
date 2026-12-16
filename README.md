# Panayot Gaidov — Portfolio

A bilingual portfolio for screenwriter, writer, and narrative designer Panayot Gaidov. It brings together screen credits, film and game projects, and excerpts from his writing.

## Tech stack

Next.js 16 · React 19 · TypeScript · CSS Modules · Vitest · Biome

## What it includes

- English and Bulgarian pages with a language switcher that keeps visitors on the same project.
- Screen credits and a selected work gallery with film stills, game artwork, and writing excerpts.
- Project pages for an independent screendance film, a playable narrative prototype, and writing samples.
- Downloadable writer and full CVs, with email and LinkedIn links in the shared footer.

## Engineering decisions

- **Prerendered pages.** Next.js generates the localized homepages and project routes at build time. [App Router pages](app)
- **Content separated from presentation.** Typed data modules hold translations and project details. Writing samples stay in their original English in both languages. [Content modules](data)
- **Responsive images.** Next.js serves WebP artwork at responsive sizes. The lead portrait is preloaded, and gallery images load as visitors approach them. [ProjectImage](components/ProjectImage/ProjectImage.tsx)
- **Shared branding.** The header, footer, and browser icon use the same PG monogram. [BrandMark](components/BrandMark/BrandMark.tsx)

## Run locally

Use Node.js 26 or later and Yarn Classic with the committed lockfile.

```sh
nvm use
yarn install --frozen-lockfile
yarn dev
```

Open `http://localhost:3000/en` for English or `http://localhost:3000/bg` for Bulgarian.

## Checks and build

```sh
yarn test
yarn typecheck
yarn lint
yarn build
```

The production build writes to `.next/`. Use `yarn start` to preview it locally.

## Source and license

The application code uses the AGPL-3.0-only license. The scaffold was adapted from Caelum. [License](LICENSE) · [Caelum](https://github.com/angelknla/Caelum)
