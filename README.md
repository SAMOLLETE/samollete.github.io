# Alejandro Zamora | Information Technology Portfolio

Personal portfolio for FIU's COP 3835 final project. The site introduces Alejandro Zamora, a B.S. in Information Technology student, and highlights civic technology and web development work.

## Features

- Home, About Me, Skills, Projects, and Contact sections with working in-page navigation.
- Mobile-first CSS with Flexbox, Grid, and a keyboard-operable menu that exposes its open state.
- Semantic HTML, a skip link, visible focus, a structured skills table, labeled form controls, and JPG images with alternative text. Gallery images are lazy-loaded and served in multiple widths.
- A project gallery generated from a JavaScript array of objects. The gallery renders data after a JSON round trip.
- Light and dark themes with the choice saved in the browser when local storage is available.
- A contact form with HTML constraints, JavaScript validation, and an on-page preview. Use sample details. The form runs locally in the browser.

## Technologies and local use

The site uses HTML5, CSS3, and vanilla JavaScript. Open `index.html` in a modern browser. For an HTTP preview, run `python -m http.server 4173 --bind 127.0.0.1` in this folder and open `http://127.0.0.1:4173/`. There is no build step.

The homepage is at the repository root. The `images/` folder stores JPG assets, `wireframes/` holds homepage wireframes, and `documentation/` holds testing reports.

## Projects and image sources

- The Coral Gables kiosk description and welcome-screen screenshot come from the [kiosk section of Alejandro’s Google Sites portfolio](https://sites.google.com/view/alejandrosportfoliodraft/academicprofessional-development). The screenshot is the second image in the kiosk carousel.
- The profile portrait comes from the [portfolio homepage](https://sites.google.com/view/alejandrosportfoliodraft/p%C3%A1gina-principal).
- Centoria and Zmora Technologies use screenshots of Alejandro’s COP 3835 assignments.

## GitHub links

- GitHub repository: https://github.com/SAMOLLETE/samollete.github.io
- Published website: https://samollete.github.io/

GitHub Pages publishes from the root of the `main` branch. Both URLs above were verified publicly. See the performance report for browser checks and Lighthouse results from the published site.
