# Conceptual diagrams

The Diagrams entry is a separate page, not a numbered runnable example. The
registry defines gallery order, descriptive slugs, chapter associations and
accessible descriptions. The SVGs under `public/diagrams/` are canonical.

Initial assets were extracted from the five inline SVGs at
https://vizhub.com/curran/textbook-diagrams (saved revision
`w83hbqxvgmOz7BJ2KuiPa`). Geometry and labels are preserved; each asset now
contains its own namespace, accessibility metadata and font styles. The
gallery border from the prototype was preview-only and is not part of the SVG.

Use a stable filename, viewBox, standalone styles, local marker definitions,
and no scripts or external resources. Use DejaVu Sans and DejaVu Sans Mono
for consistent browser and vector conversion where those fonts are installed.
Test printed label sizes and alignment before approving publication changes.

Open `?page=diagrams` or `?page=diagrams#channel-choice` on the course site.
Download the SVG or open its permalink from the gallery.

Validation: run the existing unit tests and the Playwright diagrams spec.
Verify the deployed base path, keyboard traversal, and SVG image rendering.
No example IDs or curriculum nodes are allocated by this feature.
