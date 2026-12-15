# jpunlay-portfolio

Personal site at <https://jpunlay.github.io/home-ui>: a black stage of zooming image cards
(Hello World, hobbies, about, articles, life) that open into their sections, plus a resume and
feedback form.

Built with [Vite](https://vite.dev) and React 19, React Bootstrap for the navbar and modals, and
Font Awesome for the social icons.

## Scripts

Needs Node 22 or newer (`.nvmrc`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at <http://localhost:5173/home-ui/> |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Vitest + Testing Library |
| `npm run lint` | ESLint |
| `npm run deploy` | Build and publish `dist/` to the `gh-pages` branch by hand |

Every push to `main` deploys on its own: CI lints, tests and builds, then publishes `dist/`
to `gh-pages`. `npm run deploy` is only needed to publish from your machine.

## Where things live

- `src/content.js`: every card, the projects (noroom, FCSpot) and the social links. The Hello
  World section and the resume both read the projects from here.
- `src/components/`: `CardGrid` (the zooming cards), `SectionDetail` (an opened card),
  `ProjectList`, `Resume`, `Feedback`, `TopNav`, `Footer`.
- `src/styles.css`: the whole look, as CSS custom properties at the top.
- Opening a card uses the View Transitions API so the card image zooms into the section banner;
  browsers without it, and anyone with reduced motion on, just switch instantly.

## Tab icon

The favicon and app icons are the “J” and “P” cut from the handwritten signature in
`src/images/sign.jpg`. To rebuild them (needs Pillow, NumPy and SciPy):

```bash
python3 scripts/make-icons.py
```
