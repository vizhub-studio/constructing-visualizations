# N66 — Parallel coordinates: light mode and reliable crossfiltering

Status: planned (manual review 2026-12-05). Own example 039 only. Scheduling: N52 follows.

## Source and reference

- [Example source](../../src/examples/039-parallel-coordinates-with-brushing)
- Starting files/patterns at planning baseline: ParallelCoordinatesWithBrushing.tsx, openRouterModels.ts; 023 Histogram.tsx, config.ts, transitions.ts and 022/024 references. Re-resolve paths if a refactor lands first.

## Implementation

Use white/light background, dark readable axes and labels, neutral gray background context and black selected foreground where useful; remove dark-mode screen blending and incompatible text halo. Audit brush behavior against 023: immutable per-axis domain intervals, normalized bounds and AND filtering, source-event guard, idempotent pixel synchronization after resize, keyed joins, interruptible/reduced-motion updates and correct clear. Keep brush instances stable during filtering and cancel stale transition/gesture work. Reproduce interaction glitches before fixing; inspect zero-priced values/log context axis and domain edges; no fabricated data or changes to shared price domain. Keep count/reset controls; reduce visual clutter without losing essential price/eligibility context (move explanatory prose to metadata if appropriate).

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Browser test live movement, multiple axes, move/resize/reverse and clear individual/all, empty selection, resize with active filters, rapid rebrush/transition interruption and reduced motion. Compare actual selected IDs/count to pure predicate including free models, excluded negative prices and log/linear mapping. Assert light styles, readable ticks and no dark blend; extend n42/n4 tests.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
