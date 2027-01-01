# My Portfolio — Abhinav Patil

A personal portfolio website built as part of the Programming for Web
Development - I (BTBC123 / Lab BTBC124) practical lab, Module 1:
Developer Tooling & Version Control.

## Project Description

This repository contains a small, dependency-free personal portfolio site.
It demonstrates setting up a web project from the terminal, initialising a
Git repository, working on a feature branch, merging it into `main`, and
publishing the result to GitHub with a version tag.

The site presents a short introduction, an About section, a list of
projects, and contact information, with styling and behaviour kept in
separate CSS and JavaScript files.

## Features

- Semantic HTML5 structure (`header`, `nav`, `main`, `section`, `footer`)
- Separate stylesheet (`css/style.css`) using CSS custom properties
- Separate JavaScript file (`js/script.js`) that sets the footer year
  dynamically
- Linked navigation between Home, About, Projects and Contact sections
- Feature-branch workflow: the About section was added on
  `feature/add-about-section`, merged into `main`, and pushed to GitHub

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6)
- Git and GitHub (version control and remote hosting)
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

3. (Optional) Look at the project structure:

   ```bash
   tree
   ```

   Expected structure:

   ```text
   .
   ├── css
   │   └── style.css
   ├── images
   ├── index.html
   └── js
       └── script.js
   ```

4. Open the website in your browser (no build step or server required):

   ```bash
   open index.html        # macOS
   ```

   On Windows, double-click `index.html` or run `start index.html`.
   Alternatively, serve the folder with any static server, for example:

   ```bash
   python3 -m http.server 8000
   ```

   then visit `http://localhost:8000`.

5. To work on the code, edit `index.html`, `css/style.css` or
   `js/script.js`, then commit with a meaningful message, for example:

   ```bash
   git add .
   git commit -m "Describe your change"
   git push origin main
   ```

## Version

Current release: **v1.0.0** (annotated tag, pushed to GitHub).
