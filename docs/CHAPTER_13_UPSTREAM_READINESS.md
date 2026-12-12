# Chapter 13 upstream readiness — Exploratory Applications

Base: course `main` `ed563c7` (2026-12-12). Planning only: this file changes no example, registry or curriculum entry. Book scope decisions live in the book repository; this file records what the course has to provide. The model is [CHAPTER_12_UPSTREAM_READINESS.md](CHAPTER_12_UPSTREAM_READINESS.md). Examples are named by title; the curriculum node and the registry ID are shown for lookup (see "How examples are named" in [UNIFIED_COURSE_EXAMPLE_DAG.md](UNIFIED_COURSE_EXAMPLE_DAG.md)).

## Composition of the chapter

Curriculum chapter 13 has eleven nodes. Scalable Computation was folded in when the chapters were renumbered (#181).

| Order | Title | Node | Registry ID | Status |
| ----: | ----- | ---- | ----------- | ------ |
| 10 | Scatterplot Matrix | A038 | 038 | Registered |
| 20 | Parallel Coordinates with Brushing | A039 | 039 | Registered |
| 30 | Coordinated Map and Time Histogram | A040 | 040 | Registered; **not in the book's chapter 13 for now** |
| 40 | Migrant Deaths Explorer | V121 | 052 | Registered |
| 50 | County Migration Explorer | V122 | none | Planned |
| 60 | Global Airport Explorer | V123 | none | Planned |
| 70 | Language Population Explorer | V124 | none | Planned |
| 80 | Performance Benchmark | V111 | none | Planned; publication held |
| 90 | Main-Thread Optimization | V112 | none | Planned |
| 100 | Web Worker Crossfiltering | V113 | none | Planned |
| 110 | Server-Side Aggregation | V114 | none | Planned |

None of the registered examples has a VizHub identity yet (`not-published`).

## What exists

- **Scatterplot Matrix.** County indicators (3,144 joined counties; poverty, obesity and diabetes) from #95. Linked cell brushing in #122. Fast brushing and a centered layout in #140. #204 added `brushCoordinates.ts`, `installCellBrush.ts`, `matrixSummary.ts`, `renderCellFrame.ts`, `renderCellPoints.ts` and `useMatrixModel.ts`.
- **Parallel Coordinates with Brushing.** OpenRouter model snapshot, 335 eligible models (#96). Live filtering while brushing in #123. Light mode and stable brushing in #141.
- **Coordinated Map and Time Histogram.** NOAA Storm Events on county geometry, with discrete month selection rather than interval brushing. Excluded from the book's chapter 13 for now (maintainer decision, 2026-12-12). It stays in the course. Its replacement, the choropleth with multidimensional filtering (N38), is held on rights and FIPS coverage.
- **Migrant Deaths Explorer.** A map and a monthly histogram only (#184, #186). Date filtering is a half-open interval, and the monthly histogram shows the full timeline. The data is the October 2019 Missing Migrants snapshot, which is not checked in; `npm run validate:datasets:prepare` downloads it (#183). The removed date inputs were its keyboard alternative; restoring that interaction or designing keyboard brush controls is a separate accessibility decision.

## What is missing

| Lesson | Needs | Gate |
| ------ | ----- | ---- |
| Language Population Explorer | Geographic Distribution of Languages (specification ready). Language Population Grouped Bars and Matching Records Table are registered. | N15 pass (#112) |
| County Migration Explorer | County Migration Flows, then Interactive Migration Arcs. Matching Records Table is registered. | N18 restricted pass (#113): 207 flows into New York counties |
| Global Airport Explorer | County Migration Flows, Interactive Migration Arcs, then Global Airport Network | A global airport coverage review has not been written. Domestic data is not a global network. |
| Performance Benchmark through Server-Side Aggregation | Performance Benchmark first, then each in turn | Publication held on release-specific license text for the retail input (N32, #126). The benchmark design is complete. |

The three explorers are explorer-style applications: each pairs a main view with the Matching Records Table pattern. Their specifications have not been written; only the titles and prerequisites exist. The ready lessons that lead to them are in [POST_CLEANUP_PR_WAVE.md](POST_CLEANUP_PR_WAVE.md).

## Open decisions

1. **The Migrant Deaths Explorer's prerequisites.** The registry and curriculum list Brush Time to Filter Map as a prerequisite, but the three Migrant Deaths lessons are not registered. Register them as stepping stones or change the prerequisites.
2. **Migrant deaths data review.** `data-reviews/migrant-deaths.md` still says Hold for the three Migrant Deaths lessons, the Migrant Deaths Explorer and Semantic Scatter Plot with UMAP. Record what the fetch-on-demand snapshot behind the Explorer means for that hold, since it affects whether the Explorer can be published.
3. **Keyboard alternative for the Migrant Deaths Explorer's brush.**
4. **Explorer specifications.** Write specifications for County Migration Explorer, Global Airport Explorer and Language Population Explorer once their upstream lessons are scheduled, so the book's chapter 13 text can describe them.

## Checks before the book describes the chapter

- Pin one merged course commit at or after `ed563c7`, export and capture at the same ref, and use the capture, not memory, for anything visual.
- Capture Scatterplot Matrix and Parallel Coordinates with Brushing at the pinned commit, including their brushed states, since #140, #141 and #204 changed both.
- Run `npm run validate:datasets:prepare` before capturing the Migrant Deaths Explorer.
- #209 added a screenshot capture script to the course repository. Check whether it covers the book's capture scenarios before relying on it.
- The QR codes for Scatterplot Matrix, Parallel Coordinates with Brushing and Migrant Deaths Explorer will not resolve until the examples are published to VizHub.
