# ANSH.md — Ansh Kumar's Portfolio

Personal developer portfolio for **Ansh Kumar** (Backend / Full Stack Developer), built with React 19 and Vite 7.

## Features

- **Editorial Color Rooms**: Cobalt blue hero, warm cream `## about`, forest green `## skills`, warm ochre `## projects`, and midnight navy `## socials` footer.
- **Interactive HUD**: Fixed top bar with `ANSH.md` lockup, live scroll-tracked section breadcrumb, an `index =` section jump overlay, and a `read .md` raw Markdown viewer modal.
- **Data-Driven Content**: Profile, education, grouped skills, projects (`BookMyEvent`, `MuleNet`, `Campus Eye`), and social links centralized in `src/data.js`.
- **Accessible & Responsive**: Semantic landmarks (`header`, `main`, `section`, `footer`), keyboard focus outlines, `prefers-reduced-motion` support, and SEO/Open Graph metadata.

## Project Structure

```text
portfolio/
├── public/
│   ├── bookmyevent.jpg
│   ├── campus-eye.jpg
│   ├── mulenet.jpg
│   ├── favicon.svg
│   ├── resume.pdf
│   └── ...icons & avatar
├── src/
│   ├── App.jsx          # Page layout, HUD, index overlay, and raw .md modal
│   ├── ProjectCard.jsx  # Project card with screenshot, tech tags, and links
│   ├── data.js          # Profile, education, skills, projects, and socials
│   ├── index.css        # Design tokens, room themes, and responsive layout
│   └── main.jsx         # React entry point
├── index.html           # SEO, Open Graph tags, and Google Fonts
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build for production into `dist/`
- `npm run lint` — Run ESLint across the project
- `npm run preview` — Preview the production build locally
