# Conceptual diagrams

The Diagrams entry is a separate page, not a numbered runnable example. The
registry defines gallery order, descriptive slugs, chapter associations and
accessible descriptions. The SVGs under `public/diagrams/` are canonical.

Initial assets were extracted from the five inline SVGs at
https://vizhub.com/curran/textbook-diagrams (saved revision
`w83hbqxvgmOz7BJ2KuiPa`). The expanded collection redraws these concepts with small worked examples.

Use a stable filename, viewBox, standalone styles, local marker definitions,
and no scripts or external resources. Use DejaVu Sans and DejaVu Sans Mono
for consistent browser and vector conversion where those fonts are installed.
Test printed label sizes and alignment before approving publication changes.

Open `?page=diagrams` or `?page=diagrams#channel-choice` on the course site.
Download the SVG or open its permalink from the gallery.

Validation: run the existing unit tests and the Playwright diagrams spec.
Verify the deployed base path, keyboard traversal, and SVG image rendering.
No example IDs or curriculum nodes are allocated by this feature.

## Authoring a figure

1. Decide what the reader should be able to predict. Draw the marks, scales,
   boundaries or intermediate values that let them check the prediction.
2. Add a chapter-ordered entry with a unique lowercase slug, title, chapter,
   description and matching slug.svg filename. Keep published slugs stable.
3. Write standalone UTF-8 SVG with a 400 by 126 viewBox and matching dimensions.
   Use title and desc elements referenced by aria-labelledby. Match their text
   to the registry. Use inline presentation attributes, no CSS, active content,
   embedded images, links, remote fonts or other resource references.
4. At 33 picas wide, 10 SVG units give roughly 10 pt labels. Use 9 for notes.
   Set DejaVu Sans for prose and DejaVu Sans Mono for code. Use 1.5–1.6 unit
   strokes, 6 by 4 arrow wings pointing toward the result, and dashed guides.
   Prefer ink #192e40 on white, with #d6dfe5 for context. Use hue only when
   it carries meaning. Repeat distinctions in labels, position or outlines.
5. Check the arithmetic, read the description independently, and review the
   vector conversion in grayscale for overlaps, clipping and missing glyphs.
   Leave enough space for font substitution and keep bounds close to the art.

Open ?page=diagrams&diagram=ownership for one asset. The preview limits
width to 33 CSS picas or the available space on narrow devices. Check the
actual page proof for physical dimensions. Update the inventory assertion
when adding a chapter or figure.
