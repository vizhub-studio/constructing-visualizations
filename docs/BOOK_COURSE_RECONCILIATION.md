# Book and course reconciliation

The private v6 manuscript targets about 400 pages; the course targets up to 20 hours including existing videos. This supersedes the five-video constraint, not its useful dependency graph. Core lessons require no AI service.

## Identity and publication

Keep numbered IDs stable. `example-registry.json` maps implemented examples to verified public VizHub identities; runtime and source parity are separate acceptance checks. Use GitHub as reviewed engineering source, VizHub as reader-facing distribution, and archived VizHub exports as manuscript source. Example 015 has a duplicate alternate VizHub copy; keep both, choose the numbered copy until runtime review. 021 was implemented and merged in #49; no reuse of its number.

## Curriculum alignment

The canonical [course curriculum](course-curriculum.json) is identical to the definition in [PR #55](https://github.com/vizhub-studio/constructing-visualizations/pull/55). Its 78 nodes cover 21 merged examples, 19 source drafts in this PR, and 38 planned lessons. The registry maps all 40 source implementations to DAG nodes and chapter-local spaced integer teaching orders. Existing source IDs, directories and VizHub mappings remain stable. Chapter order governs navigation; chapter 3 teaches 025 after 008, chapter 7 teaches 020 before 019, chapter 8 teaches 026 first, then 042 (V56), chapter 9 teaches the time series 030, 031, 041 and 032, and chapter 13 teaches 040. The Visual Encoding Laboratory (V10.3) remains separate from 025. The remaining planned nodes are not runtime registrations.

## Remaining implementation

- 021 small multiples (merged in #49); 022 interval brush; 023 crossfiltered histograms; 024 matching records.
- 025 marks/channels; 026 ranked population; 027 grouped bars; 028 stacked bars; 029 normalized bars; 030 line; 031 multiline; 032 stacked areas/streamgraph.
- 033 county map; 034 choropleth; 035 force network; 036 country hierarchy (Cartesian and radial layouts); 037 treemap.
- 038 SPLOM; 039 parallel coordinates; 040 linked map/time histogram (chapter 13, discrete month selection, not interval brushing).
- Follow-up: color laboratories, flows, radial forms, spatial projections, Canvas/workers, embeddings, focus/context, integrated explorer.

IDs 021–040 are reconciled on this branch; source availability is distinct from verified runtime and merge status. Verify datasets and rights before import. Population course file is World Bank-derived despite directory name; county boundary CSV is metadata, not polygon geometry. Verify Pew rounded/suppressed categories and denominator; verify NOAA source; Canadian exports and Missing Migrants require source and rights review.

## Recording

Track example, episode, exact code revision, recorded/published status, URL and duration separately. #51 records instructor-confirmed coverage through 020, but URLs and durations remain unaudited. No new recording or publication is asserted. Preserve broad syllabus and record only after verified runtime.

## Implementation snapshot

021–040 have source implementations and registry entries on this branch, bringing the registry to 40 examples. Example 021 comes from merged #49; its VizHub publication status remains unverified. The 19 new examples are unvalidated source drafts, not claims of successful runtime, published VizHub examples or recorded videos. Data substitutions and provenance gates are in RECOVERED_EXAMPLES_DATA_NOTES.md. The PR validation workflow checks install, registry, example manifest, lint, TypeScript/Vite build and representative packaging; interactive browser checks remain required.
