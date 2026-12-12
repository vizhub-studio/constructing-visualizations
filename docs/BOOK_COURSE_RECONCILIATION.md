# Book and course reconciliation

The private v6 manuscript targets about 400 pages; the course targets up to 20 hours including existing videos. This supersedes the five-video constraint, not its useful dependency graph. Core lessons require no AI service.

## Identity and publication

Examples are named by title: the app's sidebar shows only the title, and directories are descriptive slugs since #208. Each registered example keeps a stable numeric ID as an internal key. `example-registry.json` maps implemented examples to verified public VizHub identities, and the registry `id`, the `?example=` parameter, the packaging scripts and the book's manifest all use the ID. Never reuse or renumber an ID. Runtime and source parity are separate acceptance checks. Use GitHub as reviewed engineering source, VizHub as reader-facing distribution, and archived VizHub exports as manuscript source. Scatter Plot Explorer has a duplicate alternate VizHub copy; keep both, choose the numbered copy until runtime review. Small Multiples of Histograms was implemented and merged in #49; its ID (021) is never reused.

## Curriculum alignment

The canonical [course curriculum](course-curriculum.json) has 15 chapters and 89 nodes: 56 registered examples and 33 planned lessons. The chapter titles match the book: Foundations; Data Loading and Abstraction; Marks and Channels; Interaction; Legends, Menus, and Aggregation; Coordinated Views; Histograms and Crossfiltering; Composition; Time Series; Geography; Networks, Flows and Hierarchy; Color and Perception; Exploratory Applications; Embeddings and Semantic Space; Focus and Context. The curriculum was renumbered to match the book in #172 and #181.

Chapter order governs navigation. Chapter 3 teaches Labeled Marks and Channels after Scatter Plot. Chapter 7 teaches Basic Histogram before Interactive Histogram. Chapter 8 teaches Ranked Population Bar Chart, then Ranked Languages by Census Population, then the grouped, stacked and normalized bar charts and Language Population Grouped Bars. Chapter 9 teaches Simple Line Chart, Multiple-Line Chart, Quantized Voronoi Tooltip, Stacked Area and Streamgraph and RIAA Music Format Streamgraph. Chapter 12 teaches Color-Scale Laboratory, then D3 Color Scale Types, D3 Color Scheme Gallery and Color Vision Deficiency Simulation, then Choropleth Color Design and Visual Encoding Laboratory. Chapter 13 teaches Scatterplot Matrix, Parallel Coordinates with Brushing, Coordinated Map and Time Histogram and Migrant Deaths Explorer, with the planned explorers and the Scalable Computation lessons after them. Scalable Computation is no longer a chapter. Visual Encoding Laboratory remains separate from Labeled Marks and Channels. Planned nodes are not runtime registrations.

## Book scope decisions

- **Coordinated Map and Time Histogram is out of the book's chapter 13 for now** (maintainer decision, 2026-12-12). It stays in the course as chapter 13, teaching order 30. Its replacement (the N38 choropleth with multidimensional filtering) remains held.
- Book chapters 8 (Composition) and 9 (Time Series) are separate, matching the curriculum. Scalable Computation material is part of Exploratory Applications, so the book stays at 15 chapters.
- Book exports pin one merged course commit. Do not revert upstream changes to match older listings.

## Remaining implementation

See [POST_CLEANUP_PR_WAVE.md](POST_CLEANUP_PR_WAVE.md) for the lessons that are ready, the lessons that are held and their specifications, and [UNIFIED_COURSE_EXAMPLE_DAG.md](UNIFIED_COURSE_EXAMPLE_DAG.md) for status by chapter.

Source availability is distinct from verified runtime and merge status. Verify datasets and rights before import. Population course file is World Bank-derived despite directory name; county boundary CSV is metadata, not polygon geometry. Verify Pew rounded/suppressed categories and denominator; verify NOAA source; Canadian exports and Missing Migrants require source and rights review.

## Recording

Track example, episode, exact code revision, recorded/published status, URL and duration separately. #51 records instructor-confirmed coverage through Basic Histogram, but URLs and durations remain unaudited. No new recording or publication is asserted. Preserve broad syllabus and record only after verified runtime.

## Implementation snapshot

The registry has 56 examples. VizHub identities are recorded for the first 20 (`located-not-runtime-verified`); the other 36 are `not-published`, so the book's QR codes for those examples will not resolve until they are published. Source presence is not a claim of successful runtime, published VizHub examples or recorded videos. Data substitutions and provenance gates are in RECOVERED_EXAMPLES_DATA_NOTES.md. Interactive browser checks remain required.
