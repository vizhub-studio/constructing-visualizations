# Example directory slugs: migration plan

Status: **implemented.** Planned in #207 and implemented by CV-SLUG-01 in #208 (merged 2026-12-12). The acceptance-gate results and the post-merge deployment check for #208 were not re-read when this status was recorded. Planning inspected main 7f3753dc25b003b3e190340abaf95f79df976a37 on 2026-12-12.

## Objective and contract

Separate physical source paths from stable example identity and pedagogical order. Rename all 56 currently registered directories under `src/examples/` by stripping exactly the leading three digits and hyphen; e.g. `008-scatter-plot` becomes `scatter-plot`, and `011-tooltips` becomes `tooltips`. The inspected tree contains 56 numbered directories and no collisions after stripping. Recompute the mapping against current main before implementation; abort on collisions or unmapped entries. Keep existing slug spelling and component filenames.

Keep registry IDs (e.g. `008`), runtime IDs (e.g. `8`), chapter/teachingOrder, DAG node IDs and prerequisites, titles, default selection, `?example=8` and `hideSidebar` behavior, VizHub IDs and URLs, dataset paths and visualization behavior unchanged. No renumbering, new routing scheme, visual redesign, or lesson additions. Historical URLs to numbered GitHub paths at immutable revisions still work; old main-branch filesystem links may break, so update active links and publish the old-to-new mapping. Do not retain duplicate example directories.

## Implementation PR CV-SLUG-01 (atomic)

1. Generate a bijective old-to-new mapping from `docs/example-registry.json`; validate unique lowercase kebab-case slugs and check each directory exists. Rename entire directories in a single changeset, preserving file contents, modes and internal relative paths. Use the same mapping for reference changes.
2. Update directory fields in the registry and static imports in `src/examples/index.ts`. Retain index entries, IDs and component mappings; `src/App.tsx` already orders by chapter and teachingOrder. Do not change curriculum identities. Keep packaging and comparison by numeric ID; they already read registry directories.
3. Decouple tooling from filename prefixes:
   - `scripts/validate-vizhub-registry.mjs`: replace the ID-prefix requirement with valid unique slug/directory and one-to-one registry/runtime/filesystem checks.
   - `scripts/format-publication-sources.mjs`: discover every registered directory, not just three-digit-prefixed names. `scripts/publication-format-audit.mjs`: resolve stable ID from registry directory, not the first three characters of a path.
   - `scripts/validate-source-readability.mjs`: enforce cross-example import isolation by resolved directory membership independent of names; migrate all `docs/source-baseline.json` keys with unchanged budgets. Preserve checks for aliases and relative imports as applicable; do not weaken existing validators.
   - Audit `docs/publication-format-audit.json`, `docs/publication-teaching-modules.json`, other manifests, scripts, CI workflows, tests and active docs for path assumptions. Regenerate derived outputs where appropriate; preserve historical snapshot provenance and immutable links rather than relabeling them.
4. Update `AGENTS.md` and `.pi/skills/example-creation/SKILL.md`: new example directories use descriptive slugs; allocate the next unused stable numeric ID from registry policy, never folder sorting. Preserve local modules and dataset manifests. Update README/active course instructions and include the migration mapping.
5. Search all tracked source and docs for old directory paths, hard-coded imports, prefix regular expressions and numeric path slicing. Classify historical references separately. Serialize this change against other example-registration/refactoring PRs; rebase overlapping work after merge.

## Acceptance gates

- Exact bijection of registry IDs and old/new paths; no numbered example dirs, no duplicate slugs, no missing or extra runtime/registry entries. Verify all moved source/data-manifest file hashes against the pre-migration tree; document any necessary reference-only edits.
- Assert registry invariants, titles, chapter/teaching order, prerequisites and VizHub IDs/URLs are unchanged. Browser regression checks every existing numeric deep link, default example, sidebar order and click/arrow navigation, and hideSidebar mode. Verify representative interactive examples and no console errors; run existing browser regression suite.
- Run `npm ci`, `npm run validate:datasets:prepare`, `npm run validate:examples`, `npm run vizhub:validate`, `npm run lint`, `npm run build`, `npm run format:examples:check`, and the existing packaging matrix (020, 024, 033, 036, 040). Check packaging/compare resolve correct sources and dataset bytes; verify source-path metadata uses new names. Test formatter discovery and audit grouping, cross-example isolation, stale baseline detection and invalid/duplicate directory rejection.
- Require the course PR validation matrix and post-merge deployment smoke check to pass. Record actual test results and any gaps; do not claim validation from this plan alone.

## Sequence and rollback

Planning merge (#207) → CV-SLUG-01 implementation (#208, done) → validation and deployment verification (not re-read here). This is an engineering-only migration; no pedagogical DAG edges or canonical lesson counts change. A single revert of the implementation commit restores paths and consumers together if deployment fails. Do not split directory moves and consumers into independently mergeable changes.
