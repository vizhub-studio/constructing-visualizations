# Book and course reconciliation

The private v6 manuscript targets about 400 pages; the course targets up to 20 hours including existing videos. This supersedes the five-video constraint, not its useful dependency graph. Core lessons require no AI service.

## Identity and publication

Keep numbered IDs stable. `example-registry.json` maps implemented examples to verified public VizHub identities; runtime and source parity are separate acceptance checks. Directories are descriptive slugs since #208, so the numeric ID, not the folder name, is the identity. Use GitHub as reviewed engineering source, VizHub as reader-facing distribution, and archived VizHub exports as manuscript source. Example 015 has a duplicate alternate VizHub copy; keep both, choose the numbered copy until runtime review. 021 was implemented and merged in #49; no reuse of its number.

## Curriculum alignment

The canonical [course curriculum](course-curriculum.json) has 15 chapters and 89 nodes: 56 registered examples (001 to 056) and 33 planned lessons. The chapter titles match the book: Foundations; Data Loading and Abstraction; Marks and Channels; Interaction; Legends, Menus, and Aggregation; Coordinated Views; Histograms and Crossfiltering; Composition; Time Series; Geography; Networks, Flows and Hierarchy; Color and Perception; Exploratory Applications; Embeddings and Semantic Space; Focus and Context. The curriculum was renumbered to match the book in #172 and #181.

Chapter order governs navigation. Chapter 3 teaches 025 after 008. Chapter 7 teaches 020 before 019. Chapter 8 teaches 026, then 042, then 027 to 029 and 043. Chapter 9 teaches 030, 031, 041, 032 and 053. Chapter 12 teaches 054, then 047 to 049, then 055 and 056. Chapter 13 teaches 038, 039, 040 and 052, with the planned explorers and the Scalable Computation lessons after them. Scalable Computation is no longer a chapter. The Visual Encoding Laboratory (056) remains separate from 025. Planned nodes are not runtime registrations.

## Book scope decisions

- **Example 040 is out of the book's chapter 13 for now** (maintainer decision, 2026-12-12). 040, Coordinated Map and Time Histogram, stays in the course as chapter 13, teaching order 30. Its replacement (the N38 choropleth with multidimensional filtering) remains held.
- Book chapters 8 (Composition) and 9 (Time Series) are separate, matching the curriculum. Scalable Computation material is part of Exploratory Applications, so the book stays at 15 chapters.
- Book exports pin one merged course commit. Do not revert upstream changes to match older listings.

## Remaining implementation

See [POST_CLEANUP_PR_WAVE.md](POST_CLEANUP_PR_WAVE.md) for the lessons that are ready, the lessons that are held and their specifications, and [UNIFIED_COURSE_EXAMPLE_DAG.md](UNIFIED_COURSE_EXAMPLE_DAG.md) for status by chapter.

Source availability is distinct from verified runtime and merge status. Verify datasets and rights before import. Population course file is World Bank-derived despite directory name; county boundary CSV is metadata, not polygon geometry. Verify Pew rounded/suppressed categories and denominator; verify NOAA source; Canadian exports and Missing Migrants require source and rights review.

## Recording

Track example, episode, exact code revision, recorded/published status, URL and duration separately. #51 records instructor-confirmed coverage through 020, but URLs and durations remain unaudited. No new recording or publication is asserted. Preserve broad syllabus and record only after verified runtime.

## Implementation snapshot

The registry has 56 examples, 001 to 056. VizHub identities are recorded for 001 to 020 (`located-not-runtime-verified`); 021 to 056 are `not-published`, so the book's QR codes for those examples will not resolve until they are published. Source presence is not a claim of successful runtime, published VizHub examples or recorded videos. Data substitutions and provenance gates are in RECOVERED_EXAMPLES_DATA_NOTES.md. Interactive browser checks remain required.
