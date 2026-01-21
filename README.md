# China Lifts (static site)

Static, mobile-first marketing + guide site built with plain HTML/CSS/JavaScript.

## Routes

This site uses hash-based routing for easy static hosting:

- `#/` — Landing page
- `#/preview` — Preview/intro pages + sample workouts
- `#/guide` — Full guide content (currently fully accessible)

**CTA behavior**
- “Buy Now” routes directly to `#/guide` (no payments / no gating yet).

## Where to edit content

All core copy and section structure lives in:

- `src/content/guideContent.js`

Replace the `TODO:` placeholders with the exact text from the PDF, **verbatim** (especially disclaimers and training instructions).

### How screenshots/PDF pages map to sections

- Each object in `previewSections` should map 1:1 to the “intro/preview” pages you provided.
- Each object in `guideSections` should map to a “page” or “chapter” section in the PDF.

If you want perfect page-by-page fidelity, add more section objects and keep each section short (like a single PDF page).

## Styling

- Theme tokens: `src/styles/tokens.css`
- Base styles: `src/styles/base.css`
- Components: `src/styles/components.css`
- Page layouts: `src/styles/pages.css`

Adjust `--accent` / `--accent-2` after we extract the dominant accents from the PDF.

## Run locally

Because this uses ES modules, run via any static server.

Example (macOS):

- `python3 -m http.server 5173`

Then open:

- http://localhost:5173/#/

## Next step

Provide screenshots (or text) of each PDF page and I’ll:

1. Extract section titles and exact copy.
2. Update typography (fonts, sizes), accents, and spacing to match the PDF more closely.
3. Replace all placeholders with the real guide content.
