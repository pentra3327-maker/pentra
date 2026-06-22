# PENTRA — Landing Page

A faithful 1:1 static rebuild of the PENTRA portfolio site (originally a
React + Tailwind Figma project), converted to plain **HTML + CSS + JS** so it
can be hosted for free on **GitHub Pages**. The custom CSS mirrors the original
`theme.css` exactly, and the markup mirrors the original `App.tsx` section by section.

> PENTRA builds **ADIS** — an Adaptive Digital Immune System for the MENA region.
> Built in Amman, Jordan.

## Sections (top → bottom)

1. **Hero** — "YOUR NETWORK DESERVES AN IMMUNE SYSTEM." + animated network background + ticker
2. **Stats** — 207 days · 95% · 3.5M · 4.4M (animated counters)
3. **The Problem** (`#problem`) — "While you sleep…" + 207-day breach timeline + 3 cards
4. **The Solution** (`#solution`) — "Meet ADIS." + LEARN / DETECT / DEFEND
5. **The Founders** (`#founders`) — two flip cards (Abdulaziz & Mohammad) + note + trust badges
6. **Why PENTRA** — 5 differentiation cards
7. **Who We Protect** — Financial / Healthcare / Critical Infrastructure / Enterprise & Gov
8. **Contact** (`#contact`) — direct contact panel + what-to-expect + CTA
9. **Footer** + mobile WhatsApp floating button

## Tech

- **HTML5** — semantic, multi-section landing page
- **Tailwind CSS** via the official Play CDN (theme configured inline in each page)
- **Custom CSS** — bespoke component classes in [`assets/css/styles.css`](assets/css/styles.css)
  (info cards, notch corners, flip cards, reveal animations, marquee, timeline…)
- **Vanilla JS** — [`assets/js/main.js`](assets/js/main.js) handles scroll reveals,
  animated stat counters, the mobile menu, the navbar scroll state, and the flip cards
- **Fonts** — Bebas Neue (display), Inter (body), JetBrains Mono (labels) from Google Fonts

No build step. No dependencies to install.

## Project structure

```
.
├── index.html          # main landing page (all sections)
├── privacy.html        # privacy policy page (linked in footer)
├── assets/
│   ├── css/
│   │   └── styles.css   # custom component styles + theme tokens
│   └── js/
│       └── main.js      # all interactions
└── README.md
```

CSS and JS are kept in separate files under `assets/`, and the content is split
across two pages (`index.html` + `privacy.html`).

## Run locally

Because the pages reference local assets, open them through a tiny web server
(not `file://`):

```bash
# Python 3
python3 -m http.server 8000
# then visit http://localhost:8000
```

Or use any static server (e.g. `npx serve`, the VS Code "Live Server" extension, etc.).

## Deploy to GitHub Pages

1. Create a new GitHub repository and push these files to it:

   ```bash
   git init
   git add .
   git commit -m "PENTRA landing page"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```

2. In the repo on GitHub: **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then **Save**.
5. After a minute the site is live at `https://<you>.github.io/<repo>/`.

`index.html` is at the repo root, so no extra configuration is needed.

## Customizing

- **Colors / fonts** — edit the `tailwind.config` block at the top of each HTML
  file and the `:root` tokens in `assets/css/styles.css`.
- **Content** — all copy lives directly in `index.html`.
- **Stat counters** — change the `data-count="…"` attribute on a stat number;
  the JS animates from 0 to that value on scroll.

## Contact channels referenced

- WhatsApp / phone: +962 78 051 9993
- LinkedIn: <https://www.linkedin.com/company/pentra-cyber/>
