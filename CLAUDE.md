# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm run dev       # Vite dev server (http://localhost:5173)
npm run build     # production build to dist/
npm run preview   # serve the built output
npm run lint      # ESLint over the repo (passes cleanly; keep it that way)
npx eslint src/pages/AllProjects.jsx   # lint a single file
```

There is no test framework.

## Architecture

Personal portfolio SPA: React 19, React Router 7, Tailwind CSS 4, Framer Motion, plain JavaScript. Deployed on Netlify at https://mehboobali.netlify.app/ (`public/_redirects` provides the SPA fallback).

### Routing and page composition

`main.jsx` (BrowserRouter) → `App.jsx` (DarkModeProvider → LazyMotion → Layout → routes):

- `/`: `pages/Home.jsx` stacks the sections (Hero, About, Projects, Resume, Experience, Contact) in one scrolling page.
- `/projects`: `pages/AllProjects.jsx`, the filterable grid.
- `/projects/:id`: `pages/ProjectDetail.jsx`.
- `*`: `pages/NotFound.jsx`.

### Animations

`LazyMotion` runs in `strict` mode with `domAnimation`. Use `<m.div>` (imported as `m`), never `<motion.div>`, which throws at runtime. Features outside `domAnimation` (layout animations, drag) need a different feature bundle. Endlessly repeating effects are CSS animations defined in `App.css` (transform and opacity only, disabled under `prefers-reduced-motion`), not Framer Motion loops.

### Navbar and section navigation

Each home section is a `<div id="...">` in `Home.jsx`, and `navItems` in `Navbar.jsx` maps to those ids by lowercased name. Adding or renaming a section means updating both. The order of `navItems` must match the page order, because the active highlight is the last section scrolled past.

Section links go to `/#id` and `ScrollToTop` performs the scroll, so they work from any route. "Home" and "Projects" are routes (`/`, `/projects`) rather than hashes.

### Theming

`context/DarkModeProvider.jsx` holds the theme (default dark, persisted in `localStorage` under `theme`) and toggles the `dark` class on `<html>`. The hook is in `context/DarkModeContext.js`. An inline script in `index.html` applies the class before first paint and must stay in sync with the provider.

Components mostly pick classes with `darkMode ? "..." : "..."` ternaries; pages read the context and pass `darkMode` down to section components. Tailwind `dark:` variants also follow the toggle (via `@custom-variant` in `App.css`).

Tailwind 4 has no config file: theme extensions go in `@theme` in `App.css`.

### Project data

`components/Project/project.json` is the single source for all project views:

- The home page (`Project.jsx`) shows the **first four** entries as large rows using `problem` and `role` (optional), so order matters.
- `id` is the URL slug (falls back to a slug of `title`, see `utils/projectUtils.js`).
- A project with `website` is "live"; without it, it is treated as a GitHub project. This drives badges and the type filter.
- `status` is `"Active"` or `"Working"`; the filter buttons in `AllProjects.jsx` are hardcoded to those.
- `thumbnail` is a screenshot in `public/projects/` (e.g. `/projects/roomsy.webp`). Without one, the GitHub Open Graph image is used.
- `longDescription`, `features`, `challenges`, and `images` are optional extras rendered only on the detail page.

The home rows in `Project.jsx` have their own markup; `ProjectCard.jsx` is used only by `/projects`. A card design change may need both.

`ProjectThumbnail` is often placed inside a link, so pass `linkToProject` only where it is not, to avoid nested anchors.

Experience entries live in `components/Experience/experiences.js`. Skill groups live in `components/Resume/skills.js`; `SkillGlobe.jsx` paints them on a canvas as a draggable globe (each skill has a unique icon, which must be made of filled SVG paths only). Do not name files that differ only by case or extension (Windows resolves `./Skills` to `skills.js`).
