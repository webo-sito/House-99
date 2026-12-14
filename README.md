# HOUSE 99 — The Art of the Cut
Static website (HTML + CSS + vanilla JS). No build step, no backend. Works on GitHub Pages as-is.

Files: `index.html`, `style.css`, `script.js`, `config.js`, `assets/` (logo, icon, texture).

## 1. Replace the logo
Replace `assets/logo.webp` with your new logo (square, white artwork on transparent background works best; keep the same file name).
The intro, hero and footer all use that one file.

## 2. Add the real links
Open `config.js` and paste each URL between the quotes. WhatsApp can be a `https://wa.me/...` link or just the number with country code.
Any link left as `""` is hidden. Extra links: add rows to `extra` (see the example in the file).
Until you add at least one link the page shows a *preview* of all cards so you can see the design.

## 3. Preview locally
Double-click `index.html`, or run `python3 -m http.server 8000` in this folder and open http://localhost:8000

## 4. Upload to GitHub
1. Sign in at github.com → **New repository** → name it (e.g. `house99`) → **Public** → *Create*.
2. Click **uploading an existing file**, drag ALL files and the `assets` folder in, then **Commit changes**. `index.html` must be in the root.

## 5. Enable GitHub Pages
Repository → **Settings → Pages** → Source: **Deploy from a branch** → Branch **main**, folder **/(root)** → **Save**.
After ~1 minute your site is live at `https://YOUR-USERNAME.github.io/house99/` — use it for the QR code.

Notes: intro is 2 s max (tap or SKIP to jump), no audio, reduced-motion users skip the intro. Fonts (Anton, Playfair Display) load from Google Fonts with system fallbacks.
