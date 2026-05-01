# Eduskema — Landing Page

Frontend assignment built from a Figma design. A responsive marketing page for an
education platform with a hero, feature grid, teachers carousel, newsletter signup
(with inline validation) and a multi-column footer.

Stack: **React 18 + Vite + Bootstrap 5 + SCSS**.

## Getting started

```bash
npm install && npm run dev
```

That's it — Vite will start on http://localhost:3000 and open the browser.

### Other scripts

| Command          | What it does                          |
| ---------------- | ------------------------------------- |
| `npm run dev`    | Start dev server with HMR             |
| `npm run build`  | Production build into `dist/`         |
| `npm run preview`| Preview the production build locally  |
| `npm run lint`   | Run ESLint over `src/`                |

## Project structure

```
src/
├── App.jsx                     // composes the page sections
├── main.jsx                    // app entry, mounts <App /> + global styles
├── components/
│   ├── Navbar/                 // sticky header with mobile drawer
│   ├── Hero/                   // headline + CTAs + inline SVG illustration
│   ├── Approach/               // feature cards (arrow shifts 5px on hover)
│   ├── QualityEducation/       // teacher carousel
│   ├── TeacherCard/            // single teacher card (used by carousel)
│   ├── Newsletter/             // email signup with validation
│   └── Footer/                 // contact + link columns
├── data/                       // static data (cards, teachers, links)
├── hooks/
│   └── useCarousel.js          // tiny responsive carousel hook
└── styles/
    ├── _tokens.scss            // colors, fonts, breakpoints from the Figma
    └── main.scss               // bootstrap import + globals
```

Content is intentionally kept in `src/data/*.js` so adding a teacher or feature
card is a single object push — no JSX changes required.

## Design notes

- **Colors** come straight from the Figma palette (`_tokens.scss`).
- **Typography**: Montserrat via Google Fonts, preconnected in `index.html`.
- **Assets**: hero PNG, teacher photos, and footer / social SVGs all live in
  `src/assets/` and are imported through Vite so they get hashed at build time.
- **Hover detail** flagged in the Figma: the "Learn more" arrow on each Approach
  card translates right by 5px on hover.
- **Form validation**: the newsletter validates on submit and shows an inline
  error below the field, per the Figma annotation.
- **Mobile** wasn't in the Figma — the layout collapses to a single column,
  the nav becomes a slide-in drawer, and the carousel shows one card at a time.

## Deploying

The build output is a static `dist/` folder, so any static host works.

**Vercel / Netlify** — point at this repo and accept the defaults
(`npm run build`, output `dist`).

**Manual**:

```bash
npm run build
npx serve dist
```

## What I'd do next given more time

- Add a small e2e check around the newsletter validation (Playwright).
- Lazy-load the teacher photos with `<picture>` + AVIF/WebP variants — the
  hero PNG is currently ~480kb and would be a good candidate for compression.
- Wire the newsletter submit to a real endpoint (currently stubbed with a
  setTimeout for the success state).
