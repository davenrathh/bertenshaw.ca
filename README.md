# bertenshaw.ca

The website for Bertenshaw Consulting, an IT consulting business. It is built with
[vinext](https://vinext.dev) and set up for Cloudflare Workers.

## Editing the site

All of the copy is in `content/site.ts`. Items with `placeholder: true` show a
"Placeholder" tag on the site. Replace the text and delete that line when it is ready.

The old-computer opening is in `components/retro-intro.tsx` (timing and scrolling) and
`components/retro-screen.ts` (drawing). Its words are in `content/intro.ts`. It plays once
per visit, and is off for people who turn animations off.

## Commands

- `npm run dev` runs the site locally and updates it as you edit.
- `npm run build` makes the production build.
- `npm run start` previews that build locally.
- `npm run deploy` publishes to Cloudflare. It needs `npx cf auth login` first.
