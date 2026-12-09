# N43 — Publication source standards and audit

**Status:** planned; no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** All 001–045; future numbered examples. **Predecessors / coordination:** None; first refactor PR.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Update AGENTS.md, docs/DATA_VISUALIZATION_CODING_STYLE.md and .pi/skills/example-creation/SKILL.md at implementation time. Establish whole-file publication as a design constraint; target 20–40 physical lines, proposed maximum 50, and 80 printable columns where practical. Calibrate against a 9–10 pt actual print proof, including imports, comments, blank lines and formatted wrapping. Do not truncate, minify, remove meaningful comments, or create trivial wrappers to game metrics.

- Add npm run validate:source-readability; audit all authored TS/TSX/JS/JSX within numbered directories after repository formatting. Record path, physical line count, longest line, family, exceptions and owner. Count terminal newline correctly. Exclude generated files and non-numbered registry infrastructure, not hand-authored helpers.
- Maintain a checked-in, path-specific baseline of existing violations; fail new violations or increases, and require resolved entries to be removed. Document justified exceptions with actual print treatment (whole-file multipage listing if needed); no blanket family exceptions.
- Check cross-example imports, including re-exports and type imports, using existing validation where available. Include exporter-generated source or wrappers in a separate publication audit, not the upstream line budget.
- Add CI integration without weakening existing checks; preserve N14's maintainer browser setup and all required CI policies. Produce a family inventory for all existing examples; include smaller files with the same patterns.

## Tests and acceptance

Fixture tests for trailing newline, blank lines, Unicode width/tabs, long imports, exclusion boundaries, nested files, baseline shrink/new violation, cross-example imports, deterministic sorted output; verify sample print sizing and record threshold decision. Do not assert the current tree is compliant.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.
