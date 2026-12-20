# ELWGAR — Visual Studio

Static one-page website built with plain **HTML, CSS and JavaScript** — no frameworks, no build step, no server.

## Layout

- `index.html` — default Polish page, readable even without JavaScript.
- `styles.css` — all styles (utility-style rules plus custom components).
- `app.js` — language switch, mobile menu, cookie consent, portfolio hydration.
- `translations.js` — PL/EN page markup and dictionaries, plus `window.ELWGAR_CONFIG` (portfolio settings).
- `brand/`, `fonts/`, `icon.svg` — logos, self-hosted fonts with licenses, favicon.
- `.github/workflows/static.yml` — deploys the repository root to GitHub Pages on every push to `main`.

## Preview

Open `index.html` directly, or serve this folder with any static host. GitHub Pages publishes automatically from `main`.

## Contact

Contact is a plain `mailto:` — [hello@elwgar.com](mailto:hello@elwgar.com).

## Portfolio (Google Drive)

Configure the six tiles in `window.ELWGAR_CONFIG` at the top of `translations.js`:

- `driveLinks` — six Google Drive URLs in page order (`""` keeps the contact fallback). Set each link's sharing to **"Anyone with the link – Viewer"** (pl: „Każdy, kto ma link – czytelnik") or visitors hit an access-denied page.
- `drivePhotos` — optional thumbnails `{ src: "photos/01.webp", alt: "…" }`, WebP/AVIF around 1200×900 (4:3).

The cookie banner and consent-gated visit logging are kept as-is; on static hosting the visit endpoint has nothing to store, so it simply does nothing.
