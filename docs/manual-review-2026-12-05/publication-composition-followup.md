# Publication composition follow-up

- Example 009 has focusable SVG buttons with names, visible focus, aria-pressed state and Enter/Space activation; pointer selection is retained.
- Examples 026, 027, 028, 029, 042 and 043 have local DataStatus copies and independent Marks and Axes components.
- Local imports in all six Composition examples use explicit source extensions. This differs from the initial extensionless proposal: Node's native TypeScript unit tests directly import model files and require explicit runtime extensions; the existing VizHub packager rewrites TS/TSX extensions to JS.
- Example 026 formats the population scale's SI ticks with G replaced by B.

Deferred validation: build, lint, validate:examples, unit and browser tests, format check, source-readability, VizHub packaging/publication, visual comparisons and keyboard/screen-reader review. No clone, commands, builds or deployment performed.
