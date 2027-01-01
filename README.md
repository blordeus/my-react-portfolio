# bryanlordeus.com

Bryan Lordeus's portfolio. Next.js (App Router), React, and Tailwind CSS 4.

## Run it

```bash
yarn install
yarn dev
```

Open http://localhost:3000.

## Where to edit

| To change | Open |
| --- | --- |
| Any wording, links, or the menu | `content/site.js` |
| Projects and categories | `content/projects.js` |
| Colors and fonts | `app/globals.css` (the `@theme` block) |
| The order of the sections | `app/page.jsx` |
| The layout of one section | the file with its name in `components/` |

## Add a project

1. Copy a block in `content/projects.js` and give it a new `id`.
2. Run `yarn screenshots`.

The thumbnail is saved as `public/projects/<id>.webp`, and the card finds it from the `id`.

## Retake screenshots

The first time, install the browser it uses: `yarn playwright install chromium`.

```bash
yarn screenshots              # only projects without a thumbnail
yarn screenshots fylo huddle  # just these two
yarn screenshots --all        # all of them
```

It skips a site that is down or that redirects to another domain, and tells you which.
To use your own image instead, save a 1200 x 750 `.webp` in `public/projects/` with the project's `id` as its name.

## Check before you deploy

```bash
yarn lint
yarn build
```
