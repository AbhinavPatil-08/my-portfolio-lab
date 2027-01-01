# My Portfolio — Abhinav Patil

A personal portfolio website built for Programming for Web Development - I
(BTBC123 / Lab BTBC124): first set up with terminal, Git and GitHub
(Module 1, tag `v1.0.0`), then grown into a complete capstone portfolio
application (tag `v2.0.0`).

**Live site:** https://abhinavpatil-08.github.io/my-portfolio-lab/

## Project Description

This repository contains a dependency-free personal portfolio site. It
demonstrates setting up a web project from the terminal, initialising a
Git repository, working on a feature branch, merging into `main`,
publishing to GitHub with version tags, and deploying with GitHub Pages.

The site has Home, About, Skills, Projects, Education and Contact
sections. Project cards, skills and education entries are rendered from a
JavaScript data module. The navigation is sticky and collapsible on
mobile, a light/dark theme toggle persists in `localStorage`, and the
contact form validates required fields with inline feedback and a success
dialog.

## Features

- Semantic HTML5 structure (`header`, `nav`, `main`, `section`, `footer`), skip link, labelled form controls
- ES6 modules: `js/data.js` (content), `js/render.js` (DOM rendering), `js/utils.js` (validation/theming helpers), `js/script.js` (entry point)
- Dynamic rendering of projects, skills and education from the data module
- Sticky navigation with a mobile menu, plus scroll-spy highlighting
- Light/dark theme toggle persisted with `localStorage` (no theme flash on load)
- Contact form with client-side validation, inline error messages and a success dialog
- Responsive layout (mobile / tablet / desktop), smooth animations that respect `prefers-reduced-motion`
- Deployed on GitHub Pages; every push to `main` redeploys automatically

## Technologies Used

- HTML5
- CSS3 (custom properties, Flexbox, Grid, media queries)
- Vanilla JavaScript (ES6 modules, DOM, IntersectionObserver, localStorage)
- Git and GitHub (version control and remote hosting)
- GitHub Pages (deployment)
- Google Lighthouse (performance/accessibility audits)
- Terminal (project setup, navigation and inspection)

## Setup Instructions

1. Clone this repository:

   ```bash
   git clone https://github.com/AbhinavPatil-08/my-portfolio-lab.git
   ```

2. Move into the project directory:

   ```bash
   cd my-portfolio-lab
   ```

3. Serve the folder over HTTP. ES6 modules do not load from `file://`, so
   use a local development server, for example:

   ```bash
   python3 -m http.server 8000
   ```

   then open `http://localhost:8000` in your browser (or just visit the
   deployed URL above).

4. To work on the code, edit `index.html`, `css/style.css`, or the modules
   in `js/` (`data.js` for content, `render.js` for rendering, `utils.js`
   for helpers), then commit with a meaningful message and push:

   ```bash
   git add .
   git commit -m "Describe your change"
   git push origin main
   ```

Project structure:

```text
.
├── css
│   └── style.css
├── images
│   ├── favicon.svg
│   └── profile.svg
├── index.html
└── js
    ├── data.js
    ├── render.js
    ├── script.js
    └── utils.js
```

## Deployment

The site is deployed with **GitHub Pages** from the `main` branch (root)
and is publicly accessible without sign-in at
https://abhinavpatil-08.github.io/my-portfolio-lab/

## Lighthouse Results (mobile, same page/settings)

| Metric | Before (pre-capstone) | After (capstone) |
| --- | --- | --- |
| Performance | 100 | 100 |
| Accessibility | 92 | 100 |
| Best Practices | 96 | 100 |
| SEO | 90 | 100 |
| LCP | 1.1 s | 1.0 s |
| CLS | 0 | 0 |
| Total Blocking Time | 20 ms | 20 ms |

Issues found in the before-audit and fixed: a link with only 1.89:1 colour
contrast, a missing favicon (404 console error), and a missing meta
description. Optimisations added: system font stack (no web-font downloads),
sized/lazy imagery, space reserved for JS-rendered content to avoid layout
shift, and a tiny inline theme script to avoid a flash of the wrong theme.
These are Lighthouse **lab** measurements; field Core Web Vitals (real-user
LCP/INP/CLS) come from CrUX/PageSpeed field data and can only be measured
with real visits.

## Version

Current release: **v2.0.0** (annotated tag, pushed to GitHub).
Module 1 release: `v1.0.0`.
