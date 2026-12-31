# bertenshaw.ca

The website for Bertenshaw Consulting, an IT consulting business. It is built with
[vinext](https://vinext.dev) and set up for Cloudflare Workers.

## Editing the site

All of the copy is in `content/site.ts`. Items with `placeholder: true` are hidden from
visitors. Replace the text and delete that line to publish one. The Past work page and its
menu link appear once at least one job is finished.

The before-and-after order screen on the home page is in `components/before-after.tsx`. The
order in it is made up.

The About page effects are in `components/portrait.tsx` (the photo) and
`components/contact-terminal.tsx` (the screen that drafts an email). The choices on that
screen are in `content/site.ts`.

The old-computer opening is in `components/retro-intro.tsx` (timing and scrolling) and
`components/retro-screen.ts` (drawing). Its words are in `content/intro.ts`. It plays once
per visit, and is off for people who turn animations off.

## Running it locally

You need Node.js (20.19 or later, or 22.12 or later). Install the dependencies once:

```sh
npm ci
```

- `npm run dev` runs the site locally and updates it as you edit.
- `npm run build` makes the production build.
- `npm run start` previews that build locally.

## Deploying

The site runs on the Cloudflare Worker `bertenshaw-ca`, at <https://bertenshaw.ca>. The
domain is set by `domains` in `cloudflare.config.ts`, and each deploy applies it. The live
site is not served on `workers.dev`; only branch previews are.

### Automatic (the usual way)

Pushing to `main` builds and publishes the live site with Cloudflare Workers Builds:

```sh
git push origin main
```

To check a build, open the Cloudflare dashboard and go to **Workers & Pages >
bertenshaw-ca**, then open its builds.

These settings are stored in Cloudflare (under the Worker's **Settings > Builds**),
not in this repository:

| Setting | `main` | Other branches (previews) |
| --- | --- | --- |
| Build command | `npx cf build` | (empty) |
| Deploy command | `npx cf deploy --prebuilt` | `npx cf previews deploy` |
| Root directory | `/` | `/` |

### By hand

This publishes whatever is in your local folder straight to the live site, including
changes you have not committed.

```sh
npx cf auth login
npm run deploy
```

### Configuration

The Worker's settings are in `cloudflare.config.ts`. Its `name` must stay the same as
the Worker's name in Cloudflare.
