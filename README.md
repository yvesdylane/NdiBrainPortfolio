# NDI BRAIN WEBJE — Portfolio

The portfolio of **Ndi Brain Webje (Ndi Brian W.)**, graphic designer, visual communicator and creative entrepreneur. Built with NestJS (TypeScript), server-rendered, in English and French, with light and dark modes.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — doodle hero, portals, selected work, about, ecosystem, services |
| `/work` | Projects + every design piece (filters `?category=`, viewer `?piece=`) |
| `/work/<slug>` | One project |
| `/photography` | Events |
| `/photography/<slug>` | One event (filters `?moment=`) |
| `/ecosystem` | B GRAPHFIX, YAJE Group, YAJE Academy, future ventures |
| `/about` | Story, vision, facts, experience, CV |
| `/work-with-me` | Services + enquiry form (`POST /work-with-me`) |

## Run it

```bash
npm install
npm run start:dev      # http://localhost:3000
npm test               # unit tests
npm run test:e2e       # page tests
npm run build && npm run start:prod
```

## Add or change content

Everything shown on the site lives in two files:

- `src/content/data.ts` — projects, design pieces, photo events, services, ventures, experience. Add an entry and the pages, filters and counts follow. Put images in `public/img/…` and set `image: '/img/…'`; until then a coloured placeholder of the same shape is shown.
- `src/content/ui.ts` — words shared by every page, and the contact links (`CONTACT`: WhatsApp, email, Instagram, Facebook, LinkedIn, CV). An empty link shows as `#` until it is filled in.

Page-specific words sit at the top of each `src/pages/*.view.ts`, in English and French.

## How it works

- **Language**: the EN/FR switch stores a `lang` cookie; without it, the browser's `Accept-Language` decides (`src/site/i18n.ts`).
- **Theme**: follows the system until the visitor toggles it (stored in `localStorage`); a tiny script in `<head>` prevents a flash of the wrong theme.
- **HTML**: built with a small escaping tagged template (`src/site/html.ts`); the shared header, contact block and footer are in `src/site/layout.ts`.
- **Front end**: `public/css/site.css` and `public/js/site.js` (filters, viewer, theme and language switches). Everything works without JavaScript.
- **Enquiries** are validated on the server and logged; email delivery can be added once an address is set up.

Fonts (Bebas Neue, Inter, JetBrains Mono) are self-hosted under the SIL Open Font License — see `public/fonts/`.
