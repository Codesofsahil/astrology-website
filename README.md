# Jyotirmaya — Vedic Astrology Website (Client Demo)

Premium, responsive front-end demo for an Indian Vedic astrology business.
Pure **HTML, CSS and vanilla JavaScript** (ES modules). No framework, npm or build step.
"Jyotirmaya" is a placeholder brand.

> Demo build: astrologer profiles, testimonials, horoscopes, Panchang, Kundli charts and
> compatibility scores are labelled **sample** content. No booking, payment, login or
> astrological calculation takes place.

## Run locally with VS Code Live Server

1. Open the `astrology-website` folder in VS Code (**File → Open Folder…**).
2. Install the **Live Server** extension (Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server** (or click **Go Live** in the status bar).
4. The site opens at `http://127.0.0.1:5500/index.html`.

The site must be served over HTTP. Opening `index.html` directly from disk will not load the
shared navbar and footer. Alternative: `python3 -m http.server 8000`.

## Deploy to Vercel

Static site with no build:
- **Dashboard:** import the repo, set **Root Directory** to `astrology-website`, set
  **Framework Preset** to *Other*, and leave the build command and output directory empty.
- **CLI:** run `vercel` from inside `astrology-website/`.

`vercel.json` adds caching and security headers. `404.html` is served automatically for missing URLs.

## Project layout

- `index.html` plus 9 pages: about, services, astrologers, kundli, horoscope, contact, privacy, terms, 404
- `components/`: shared navbar and footer, injected by `js/components.js`
- `css/main.css`: stylesheet entry. Tokens live in `css/variables.css`, components in `css/components/`
- `js/main.js`: entry point. Also contains `config/`, `data/`, `modules/`, `pages/` and `utils/`
- `assets/`: original SVG and WebP imagery, icon sprites and logos

## Rebranding

Edit `js/config/site-config.js` (name, contact details, socials, CTAs) and
`js/config/navigation-config.js` (menus). Replace the files in `assets/logos/`, then find and
replace "Jyotirmaya" in the `*.html` titles and meta tags. Colours and fonts are in `css/variables.css`.

See `PROJECT_STATUS.md` for completed and pending work.
