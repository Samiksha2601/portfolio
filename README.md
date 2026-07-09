# Samiksha Gnawali — Portfolio

Personal portfolio built with React + Vite + Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Pages

- **Home** — intro + "See My Work" button
- **About** — bio, photo, skill badges
- **Projects** — 3 project cards with GitHub links
- **Contact** — form UI (not wired to a backend yet — see comment in `src/pages/Contact.jsx`)

## Stretch goals already included

- Dark mode toggle (persists via localStorage)
- Mobile responsive (Tailwind `sm:` / `md:` breakpoints)

## Deploy

Push this to GitHub, then import the repo at vercel.com — it auto-detects Vite and deploys in about a minute.
