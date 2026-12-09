# Varun Mangwani — Portfolio Website

A responsive, single-page developer portfolio built with plain HTML, CSS, and JavaScript. The navigation, typography, cards, buttons, gradients, decorative graphics, responsive layout, scroll reveals, and interactions are coded. Raster images are used for the hero artwork and the photo gallery.

## Run locally

From this folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Files

- `index.html` — semantic page structure and portfolio content
- `style.css` — visual system, page layout, responsive styles, and animations
- `script.js` — mobile navigation, active section tracking, reveal-on-scroll, and copy-profile action
- `varun-hero.webp` — portrait visual used in the hero section
- `images/` — optimized WebP photos displayed in the portfolio gallery; original PNG files are retained
- `robots.txt` and `sitemap.xml` — search crawler instructions and the canonical public page
- `llms.txt` — concise, factual site summary for AI systems

## Customize

- Update text and project details in `index.html`.
- Update colors in the `:root` variables at the top of `css/style.css`.
- Replace `assets/varun-hero.webp` with a portrait image of your choice, keeping the same filename or changing the image path in `index.html`.
- Update the GitHub URL in `index.html` and `js/script.js` if the profile address changes.
- If the public site domain changes, update the canonical URL, structured data, sitemap, `robots.txt`, and `llms.txt` together.

No framework or build step is required.
