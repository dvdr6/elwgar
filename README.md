# ELWGAR — Visual Studio

Static one-page website built with plain **HTML, CSS and JavaScript** — no frameworks, no build step, no server.

## Layout

- `index.html` — default Polish page, readable even without JavaScript.
- `styles.css` — all styles (utility-style rules plus custom components).
- `app.js` — renders the page from the dictionary, then: language switch, mobile menu, cookie consent, portfolio hydration.
- `translations.js` — the single source of truth: PL/EN copy in `window.ELWGAR_MESSAGES`, plus `window.ELWGAR_CONFIG` (portfolio settings).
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

## Editing copy

Every visible string — both the Polish and English page — lives in `window.ELWGAR_MESSAGES` in `translations.js`. Change a value there and it renders on the next page load, including on the language toggle. The static `index.html` is the no-JS Polish fallback: it stays equivalent to the Polish page the script renders (content only — whitespace may differ). If you change copy, change it in `translations.js`, then let `index.html` follow (or regenerate it from the same strings).

The cookie banner and consent-gated visit logging are kept as-is; on static hosting the visit endpoint has nothing to store, so it simply does nothing.
