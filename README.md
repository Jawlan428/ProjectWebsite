# AgriMentor VR — Project Showcase

A modern, animated single-page site showcasing **AgriMentor VR**, an immersive
smart-agriculture training world built in Unity. Built with **Vite + React**.

**Smart Farm. Smart Future.**

## Features of the site

- Animated hero with a 3D-tilt overview banner and floating HUD chips
- Vision & feature breakdown (8 VR features)
- **Interactive Farm Guide** — pick a destination and "teleport" to the matching scene
- **Interactive Apple Harvest** — toggle between the live "Not Ready Yet" / "Ready to Harvest" states
- Screenshot gallery with click-to-zoom lightbox
- 9-step user workflow
- Animated epics/hours chart and count-up metrics
- Sustainability highlights
- Fully responsive, with a mobile dropdown menu and reduced-motion support

## Requirements

- Node.js 18+ (recommended)
- npm

## Getting started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# build for production (outputs to dist/)
npm run build

# preview the production build locally
npm run preview
```

## Project structure

```
.
├── index.html                 # Vite entry HTML
├── package.json
├── vite.config.js
├── public/
│   └── favicon.png
└── src/
    ├── main.jsx               # React entry
    ├── App.jsx                # Assembles all sections
    ├── hooks.js               # Scroll-reveal & count-up hooks
    ├── styles/
    │   └── index.css          # All styling (design tokens + components)
    ├── data/
    │   ├── assets.js          # Image imports (bundled & hashed by Vite)
    │   └── content.js         # All copy/data (features, gallery, epics, etc.)
    ├── assets/                # Image files (jpg/png)
    └── components/
        ├── Nav.jsx
        ├── Hero.jsx
        ├── SectionHead.jsx
        ├── Vision.jsx
        ├── Features.jsx
        ├── FarmGuide.jsx      # Interactive teleport demo
        ├── Harvest.jsx        # Interactive readiness demo
        ├── Gallery.jsx        # Lightbox gallery
        ├── Workflow.jsx
        ├── Epics.jsx          # Animated bars + metrics
        └── Closing.jsx        # Sustainability + CTA + Footer
```

## Editing content

Almost all text and data lives in `src/data/content.js` — features, gallery
captions, workflow steps, epic hours, sustainability cards, and nav links.
Images are imported in `src/data/assets.js`; drop a new file into `src/assets/`
and add an import to use it.

## Deployment

Any static host works (Netlify, Vercel, GitHub Pages, etc.). Run `npm run build`
and deploy the `dist/` folder. The Vite `base` is set to `'./'` so the build
works from any subpath.
