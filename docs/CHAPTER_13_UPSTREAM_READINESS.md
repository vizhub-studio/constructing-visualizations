# Chapter 13 upstream readiness — Exploratory Applications

Base: course `main` `ed563c7` (2026-12-12). Planning only: this file changes no example, registry or curriculum entry. Book scope decisions live in the book repository; this file records what the course has to provide. The model is [CHAPTER_12_UPSTREAM_READINESS.md](CHAPTER_12_UPSTREAM_READINESS.md).

## Composition of the chapter

Curriculum chapter 13 has eleven nodes. Scalable Computation (V111 to V114) was folded in when the chapters were renumbered (#181).

| Order | Node | Example | Title | Status |
| ----: | ---- | ------- | ----- | ------ |
| 10 | A038 | 038 | Scatterplot Matrix | Registered |
| 20 | A039 | 039 | Parallel Coordinates with Brushing | Registered |
| 30 | A040 | 040 | Coordinated Map and Time Histogram | Registered; **not in the book's chapter 13 for now** |
| 40 | V121 | 052 | Migrant Deaths Explorer | Registered |
| 50 | V122 | — | County Migration Explorer | Planned |
| 60 | V123 | — | Global Airport Explorer | Planned |
| 70 | V124 | — | Language Population Explorer | Planned |
| 80 | V111 | — | Performance Benchmark | Planned; publication held |
| 90 | V112 | — | Main-Thread Optimization | Planned |
| 100 | V113 | — | Web Worker Crossfiltering | Planned |
| 110 | V114 | — | Server-Side Aggregation | Planned |

None of the registered examples has a VizHub identity yet (`not-published`).

## What exists

- **038 Scatterplot Matrix.** County indicators (3,144 joined counties; poverty, obesity and diabetes) from #95. Linked cell brushing in #122. Fast brushing and a centered layout in #140. #204 added `brushCoordinates.ts`, `installCellBrush.ts`, `matrixSummary.ts`, `renderCellFrame.ts`, `renderCellPoints.ts` and `useMatrixModel.ts`.
- **039 Parallel Coordinates with Brushing.** OpenRouter model snapshot, 335 eligible models (#96). Live filtering while brushing in #123. Light mode and stable brushing in #141.
- **040 Coordinated Map and Time Histogram.** NOAA Storm Events on county geometry, with discrete month selection rather than interval brushing. Excluded from the book's chapter 13 for now (maintainer decision, 2026-12-12). It stays in the course. Its replacement, the choropleth with multidimensional filtering (N38), is held on rights and FIPS coverage.
- **052 Migrant Deaths Explorer.** A map and a monthly histogram only (#184, #186). Date filtering is a half-open interval, and the monthly histogram shows the full timeline. The data is the October 2019 Missing Migrants snapshot, which is not checked in; `npm run validate:datasets:prepare` downloads it (#183). The removed date inputs were its keyboard alternative; restoring that interaction or designing keyboard brush controls is a separate accessibility decision.

## What is missing

| Lesson | Needs | Gate |
| ------ | ----- | ---- |
| V124 Language Population Explorer | V86 (specification ready). V78 (043) and A024 are registered. | N15 pass (#112) |
| V122 County Migration Explorer | V94, then V95. A024 is registered. | N18 restricted pass (#113): 207 flows into New York counties |
| V123 Global Airport Explorer | V94, V95, then V96 | A global airport coverage review has not been written. Domestic data is not a global network. |
| V111 to V114 | V111 first, then each in turn | Publication held on release-specific license text for the retail input (N32, #126). The benchmark design is complete. |

The three explorers are explorer-style applications: each pairs a main view with the matching records table of A024. Their specifications have not been written; only the node titles and prerequisites exist. The ready lessons that lead to them are in [POST_CLEANUP_PR_WAVE.md](POST_CLEANUP_PR_WAVE.md).

## Open decisions

1. **052's prerequisites.** The registry and curriculum list V85 as a prerequisite of 052, but V83 to V85 are not registered. Register them as stepping stones or change the prerequisites.
2. **Migrant deaths data review.** `data-reviews/migrant-deaths.md` still says Hold for V83, V84, V85, V121 and V131. Record what the fetch-on-demand snapshot behind 052 means for that hold, since it affects whether 052 can be published.
3. **Keyboard alternative for 052's brush.**
4. **Explorer specifications.** Write specifications for V122, V123 and V124 once their upstream lessons are scheduled, so the book's chapter 13 text can describe them.

## Checks before the book describes the chapter

- Pin one merged course commit at or after `ed563c7`, export and capture at the same ref, and use the capture, not memory, for anything visual.
- Capture 038 and 039 at the pinned commit, including their brushed states, since #140, #141 and #204 changed both.
- Run `npm run validate:datasets:prepare` before capturing 052.
- The QR codes for 038, 039 and 052 will not resolve until the examples are published to VizHub.
