# Mustafa Saleem — Portfolio

Vite + React + Tailwind CSS. Single page, dark theme, matches the reference
screenshots you sent (violet/magenta glow, monospace eyebrow labels, bordered
cards, full-bleed photo hero). Motion layer: Lenis smooth scroll, GSAP
scroll-triggered reveals, a custom cursor on desktop, and a staggered hero
load-in. All motion respects `prefers-reduced-motion` and is skipped
entirely for anyone with that setting on.

## File tree

```
portfolio/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── headshot.jpg        ← placeholder, replace with your real photo
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── hooks/
    │   └── useSmoothScroll.js
    └── components/
        ├── Nav.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Projects.jsx
        ├── Skills.jsx
        ├── Contact.jsx
        ├── Reveal.jsx       ← scroll-reveal wrapper, reused across sections
        └── Cursor.jsx       ← custom cursor, desktop only
```

## Run locally

```
npm install
npm run dev
```

## Deploy to Vercel

1. Create a new GitHub repo, push this folder's contents to it:
   ```
   git init
   git add .
   git commit -m "portfolio"
   git branch -M main
   git remote add origin https://github.com/mustafasaleem22/YOUR_REPO_NAME.git
   git push -u origin main
   ```
2. Go to vercel.com → New Project → import that repo.
3. Framework preset: Vite (auto-detected). Build command `npm run build`,
   output directory `dist` — Vercel fills these in automatically.
4. Deploy. Add a custom domain later from the project's Settings tab if you
   want one.

## Placeholders to replace before publishing

- `public/headshot.jpg` — currently a generated gradient placeholder. Drop
  your real photo in at the same filename and size (or update the path in
  `src/components/Hero.jsx`).
- `public/cv.pdf` — does not exist yet. Add your CV file here, or update the
  `href` in `Hero.jsx`'s "Download CV" button if you want a different path.
- `src/components/Contact.jsx` — the LinkedIn URL is a placeholder
  (`linkedin.com/in/REPLACE_ME`) in two places (label text and `href`).
- `src/components/Contact.jsx` — confirm the email address
  (`mustafasaleem244@gmail.com`) is the one you want public; you flagged this
  as unconfirmed in your brief.
- `src/components/Projects.jsx` — the seven screenshot slots under MGCOps are
  framed placeholder boxes with labels. Replace each `ScreenshotFrame` with an
  `<img>` once you have real screenshots exported.
- `src/components/About.jsx` — the two paragraphs are a rough draft, marked
  in a code comment. Rewrite in your own words before publishing.
