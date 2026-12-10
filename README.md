# Varun Mangwani — Portfolio Website

A responsive, single-page developer portfolio built with plain HTML, CSS, and JavaScript. The navigation, typography, cards, buttons, gradients, decorative graphics, responsive layout, scroll reveals, and interactions are coded. The only raster image is the portrait artwork used in the hero section; it is not a screenshot of the website.

## Run locally

From this folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Files

- `index.html` — semantic page structure and portfolio content
- `about-varun-mangwani.html` — authoritative biography, identity table, FAQ, gallery, and structured data
- `varun_experience.html`, `varun_awards_certificates.html`, `varun_language_showcase.html` — dedicated experience, awards, and programming language pages
- `style.css`, `global.css` — visual system, page layout, responsive styles, and animations
- `script.js` — mobile navigation, active section tracking, reveal-on-scroll, and copy-profile action
- `assets/varun-mangwani-professional-portrait.webp` (and `assets/varun-hero.webp`) — portrait photo used in the hero section and gallery

## Customize

- Update text and project details in `index.html` and `about-varun-mangwani.html`.
- Update colors in the `:root` variables at the top of `style.css`.
- Replace `assets/varun-mangwani-professional-portrait.webp` (and `assets/varun-hero.webp`) with a portrait image of your choice, keeping the same filename or changing the image path in `index.html` and `about-varun-mangwani.html`.
- Update the GitHub URL in `index.html`, `about-varun-mangwani.html`, and `script.js` if the profile address changes.

No framework or build step is required.
