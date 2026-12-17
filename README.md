# Nigam Siddiqui: Personal Portfolio

The personal portfolio of **Nigam Siddiqui**, a Computer Science student at Mohammad Ali Jinnah University (MAJU), Karachi, and an aspiring AI/ML engineer.

- **Live site:** https://nigamm673.github.io/
- **Run locally with Docker:** `docker compose up --build -d`, then open http://localhost:8080

This project is also my **Operating Systems lab project**: it is containerised with Docker, served by Nginx on Ubuntu, published to GitHub from the Ubuntu terminal, and deployed with GitHub Pages.
The complete step-by-step lab walkthrough is in **[docs/LAB-GUIDE.md](docs/LAB-GUIDE.md)**.

---

## Tech stack

| Purpose | Technology |
|---|---|
| User interface | React + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS (custom "lab notebook" design system) |
| Animation | Framer Motion (respects "reduced motion") |
| Icons | Lucide React |
| Local hosting | Docker + Nginx |
| Public hosting | GitHub Pages via GitHub Actions |

> These technologies were used to build the portfolio, with AI-assisted development. Using them here does not mean I claim independent proficiency in React or TypeScript.

## Features

- Animated neural-network hero background (canvas; pauses when hidden; still image with reduced motion)
- Clickable skill explorer with honest status tags: *Can use*, *Studying*, *With AI assistance*
- Project cards that open full project pages with a development story (problem, approach, technologies, challenges, learnings)
- SVG architecture diagram and model workflow for the featured project
- Animated academic timeline and interactive learning journey
- A working terminal (`help`, `about`, `skills`, `projects`, `education`, `contact`, plus `open`, `goto`, `theme`, `clear`)
- Light/dark theme saved between visits, scroll progress bar, back-to-top button, responsive navigation with a mobile menu
- SEO: title, description, Open Graph preview image, favicon, structured data, semantic HTML

## Project structure

```
portfolio/
├── src/
│   ├── content/          ← ALL personal text lives here: edit these to update the site
│   │   ├── profile.ts        name, intro, about, links, photo, resume
│   │   ├── skills.ts         skills and their status tags
│   │   ├── projects.ts       projects, lab notes, planned ideas
│   │   ├── education.ts      timeline and courses
│   │   ├── learning.ts       learning-journey milestones
│   │   ├── community.ts      GDG on Campus MAJU
│   │   ├── certifications.ts certificates (add new ones here)
│   │   └── types.ts          the "shape" of the content (rarely edited)
│   ├── sections/         ← each homepage section (Hero, About, Skills, ...)
│   ├── pages/            ← the homepage, project pages, 404 page
│   ├── features/         ← interactive parts (terminal, navbar, theme toggle, animation)
│   ├── components/       ← small reusable pieces (buttons, tags, headings)
│   ├── hooks/ lib/       ← helper code
│   └── styles/index.css  ← colours, fonts and design tokens for both themes
├── public/               ← files served as-is: favicon, social image, photo, CV, screenshots
├── index.html            ← page title, SEO and social-sharing tags
├── Dockerfile            ← how Docker builds the website image
├── nginx.conf            ← how Nginx serves the site inside the container
├── docker-compose.yml    ← one-command build and run
├── .dockerignore         ← files Docker must not copy into the image
├── .gitignore            ← files Git must not track
├── .github/workflows/deploy.yml ← automatic GitHub Pages deployment
└── docs/LAB-GUIDE.md     ← Ubuntu / Docker / Git / GitHub Pages walkthrough
```

## Updating the content

You don't need to know React. Open a file in `src/content/`, change the text between the quotes, save, and rebuild or push.

| I want to... | Do this |
|---|---|
| Add my photo | Put it in `public/images/` (e.g. `nigam.jpg`), then in `profile.ts` set `photo: 'images/nigam.jpg'` |
| Add a certificate | Add an entry to the list in `certifications.ts` (an example is at the top of the file) |
| Update my CV | Replace `public/Nigam-Siddiqui-CV.pdf` with the new PDF (same file name) |
| Add a project's GitHub link | In `projects.ts`, replace `githubUrl: null` with `githubUrl: 'https://github.com/...'` |
| Add screenshots | Put images in `public/projects/`, then set `src: 'projects/my-image.png'` |
| Fill in a missing story part | Replace `null` (e.g. `challenges: null`) with your text. Parts left as `null` are hidden |
| Mark a skill as usable | In `skills.ts`, change its `status` to `'use'` |
| Tick off a learning milestone | In `learning.ts`, change `done: false` to `done: true` |

**Accuracy rule:** the site only states what is true. Placeholders say "to be added" instead of inventing details.

## Running it locally

### With Docker (this is what the lab requires)
```bash
docker compose up --build -d
```
Open http://localhost:8080. Stop it with `docker compose down`.

### With Node.js (optional, for editing with live reload)
Requires Node.js 22+.
```bash
npm install
npm run dev
```
Open the address it prints (usually http://localhost:5173). `npm run build` creates the production files in `dist/`.

## Deployment

Every push to the `main` branch triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The footer of the live site shows `build abc1234`, the commit it was built from.

The repository is named `Nigamm673.github.io`, so the site is served from the root (`/`). If it is ever moved to a repository with another name (for example `portfolio`), change `VITE_BASE` in the workflow to `/portfolio/` and update the URLs in `index.html`.

> GitHub Pages hosts only static files. It does not run Docker containers or Python APIs, so the Insurance Premium Prediction model is described here but not hosted.

## Contact

- Email: nigamsiddiqui376@gmail.com
- LinkedIn: https://www.linkedin.com/in/nigam-siddiqui-11303932a/
- GitHub: https://github.com/Nigamm673
