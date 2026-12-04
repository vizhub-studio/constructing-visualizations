# N45 — Hover, Voronoi and tooltip extraction

**Status:** planned; no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 010–012. **Predecessors / coordination:** N43; N44 for settled foundational conventions (branch from fresh main).

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 010 Hovering.tsx (80), 011 Tooltips.tsx (104), Tooltip.tsx (79), 012 VanillaTooltips.tsx (104), renderVoronoiOverlay.ts (80).
- Extract local point data/config/scales, useVoronoiToggle.ts, hover state/derived datum where substantial, and PenguinTooltipContent.tsx. Split view composition and layer props only when it improves readability.
- In 011 extract useVirtualReference.ts (visualization-local anchor to viewport rectangle) from Floating UI Tooltip; retain portal, middleware, pointer-event behavior. In 012 preserve direct DOMPoint/getScreenCTM viewport coordinate conversion; extract coordinate helper and rendering logic if needed. Do not unify away the instructional contrast.
- Align equivalent copies with N46 (015) and N49 (041) via the documented conventions; keep distinct overlay geometry and local modules. Preserve actual V-key and focus semantics in each example, not a new interaction feature.

## Tests and acceptance

Tests for finite anchors under resize/scroll, hover clear, debug toggle and listener cleanup, clipping and viewport positioning, null data, mark/overlay layering. Compare both tooltip approaches, including live hover. Package each example independently.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.
