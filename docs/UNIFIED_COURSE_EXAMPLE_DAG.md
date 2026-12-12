# Unified course example dependency DAG

Planning snapshot: **2026-12-12**, against course `main` at `ed563c7` (after #208). Source coverage, not a publication ledger.

| Registered on main | Planned | Total nodes | Chapters |
| -----------------: | ------: | ----------: | -------: |
|                 56 |      33 |          89 |       15 |

Registered examples are 001 to 056, contiguous. **The next free numeric ID is 057.** "Registered" means the source is merged and listed in [example-registry.json](example-registry.json). VizHub status in the registry: 001 to 020 are `located-not-runtime-verified`; 021 to 056 are `not-published`. No runtime verification, recording or publication is inferred from a check mark below.

[course-curriculum.json](course-curriculum.json) is authoritative for stable identities, chapter order, teaching order and pedagogical prerequisites. V nodes do not reserve directory IDs. Directories are descriptive slugs since [#208](https://github.com/vizhub-studio/constructing-visualizations/pull/208); see [EXAMPLE_DIRECTORY_SLUG_MIGRATION.md](EXAMPLE_DIRECTORY_SLUG_MIGRATION.md). Numeric IDs, DAG node IDs and prerequisites did not change. See the [dataset matrix](DATASET_EXAMPLE_MATRIX.md) for data, [POST_CLEANUP_PR_WAVE.md](POST_CLEANUP_PR_WAVE.md) for the next wave and [CHAPTER_13_UPSTREAM_READINESS.md](CHAPTER_13_UPSTREAM_READINESS.md) for chapter 13.

## Chapter numbering since the December 5 snapshot

The curriculum was renumbered in [#172](https://github.com/vizhub-studio/constructing-visualizations/pull/172) and [#181](https://github.com/vizhub-studio/constructing-visualizations/pull/181) to match the book. Earlier copies of this file use the old numbers.

| Current chapter | Title | Earlier (December 5) chapter |
| --------------: | ----- | ---------------------------- |
| 5 | Legends, Menus, and Aggregation | 5, first part |
| 6 | Coordinated Views | 5, 017 and 018 |
| 7 | Histograms and Crossfiltering | 6 |
| 8 | Composition | 7, bars; 026 and 042 moved here from 5 |
| 9 | Time Series | 7, time |
| 10 | Geography | 8, except 040 |
| 11 | Networks, Flows and Hierarchy | 9 |
| 12 | Color and Perception | 10, plus 047 to 049 |
| 13 | Exploratory Applications | 12, plus 040 from 8 and Scalable Computation (old 11) |
| 14 | Embeddings and Semantic Space | 13 |
| 15 | Focus and Context | 14, plus Integration and Architecture (old 15) |

Chapters 1 to 4 keep their numbers. Scalable Computation no longer exists as a chapter: V111 to V114 are in chapter 13.

## Full dependency graph

Green indicates registered examples. Gray indicates planned lessons. Red indicates a planned lesson with a direct data or rights gate (see the gate table).

```mermaid
flowchart TD
  subgraph C1["1. Foundations"]
    A001["001 Pseudo Scatter Plot"]
    A002["002 Pseudo Bar Chart"]
    A003["003 Pseudo Line Chart"]
    A004["004 Responding to Resize"]
    A005["005 Responsive Pseudo Scatter Plot"]
  end
  subgraph C2["2. Data Loading and Abstraction"]
    A006["006 Loading and Summarizing Data"]
  end
  subgraph C3["3. Marks and Channels"]
    A007["007 Basic Scatter Plot"]
    A008["008 Scatter Plot"]
    A025["025 Labeled Marks and Channels"]
    A050["050 Species Scatter Plot"]
  end
  subgraph C4["4. Interaction"]
    A009["009 Clickable Circles"]
    A010["010 Hovering"]
    A011["011 Tooltips"]
    A012["012 Vanilla Tooltips"]
    A051["051 Accessible Scatter Plot"]
  end
  subgraph C5["5. Legends, Menus, and Aggregation"]
    A013["013 Interactive Color Legend"]
    A014["014 Scatter Plot with Menus"]
    A015["015 Scatter Plot Explorer"]
    A016["016 Species Bar Chart"]
  end
  subgraph C6["6. Coordinated Views"]
    A017["017 Scatter Plot and Bar Chart"]
    A018["018 Brush Scatter to Bars"]
  end
  subgraph C7["7. Histograms and Crossfiltering"]
    A020["020 Basic Histogram"]
    A019["019 Interactive Histogram"]
    A021["021 Small Multiples of Histograms"]
    A022["022 Histogram with Brushing"]
    A023["023 Crossfiltered Histograms"]
    A024["024 Matching Records Table"]
  end
  subgraph C8["8. Composition"]
    A026["026 Ranked Population Bar Chart"]
    V56["042 Ranked Languages by Census Population"]
    A027["027 Grouped Bar Chart"]
    A028["028 Stacked Bar Chart"]
    A029["029 Normalized Stacked Bar Chart"]
    V78["043 Language Population Grouped Bars"]
    V79["Linguistic Composition"]
  end
  subgraph C9["9. Time Series"]
    A030["030 Simple Line Chart"]
    A031["031 Multiple-Line Chart"]
    V76["041 Quantized Voronoi Tooltip"]
    A032["032 Stacked Area and Streamgraph"]
    A053["053 RIAA Music Format Streamgraph"]
  end
  subgraph C10["10. Geography"]
    A033["033 Simple County Map"]
    A034["034 County Choropleth"]
    V83["Migrant Deaths Point Map"]
    V84["Migrant Deaths Time Histogram"]
    V85["Brush Time to Filter Map"]
    V86["Geographic Distribution of Languages"]
  end
  subgraph C11["11. Networks, Flows and Hierarchy"]
    A035["035 Force-Directed Network"]
    V92["046 Interactive Star Wars Network"]
    V93["Reorderable Adjacency Matrix"]
    V94["County Migration Flows"]
    V95["Interactive Migration Arcs"]
    V96["Global Airport Network"]
    V97["US State Choropleth"]
    V98["State-to-County Drill-Down"]
    A036["036 Tree of World Countries"]
    V910["044 Dendrogram"]
    A037["037 Treemap"]
    V912["045 Circle Packing"]
    V913["Icicle"]
    V914["Sunburst"]
  end
  subgraph C12["12. Color and Perception"]
    V101["054 Color-Scale Laboratory"]
    A047["047 D3 Color Scale Types"]
    A048["048 D3 Color Scheme Gallery"]
    A049["049 Color Vision Deficiency Simulation"]
    V102["055 Choropleth Color Design"]
    V103["056 Visual Encoding Laboratory"]
  end
  subgraph C13["13. Exploratory Applications"]
    A038["038 Scatterplot Matrix"]
    A039["039 Parallel Coordinates with Brushing"]
    A040["040 Coordinated Map and Time Histogram"]
    V121["052 Migrant Deaths Explorer"]
    V122["County Migration Explorer"]
    V123["Global Airport Explorer"]
    V124["Language Population Explorer"]
    V111["Performance Benchmark"]
    V112["Main-Thread Optimization"]
    V113["Web Worker Crossfiltering"]
    V114["Server-Side Aggregation"]
  end
  subgraph C14["14. Embeddings and Semantic Space"]
    V131["Semantic Scatter Plot with UMAP"]
    V132["Zoomable Embedding Visualization"]
    V133["Embedding Tooltips"]
    V134["Clustering"]
    V135["NPM Semantic Landscape"]
    V136["Semantic Neighbors"]
    V137["Semantic Crossfiltering"]
  end
  subgraph C15["15. Focus and Context"]
    V141["Overview and Detail Time Series"]
    V142["Zoomable Hierarchy"]
    V143["Semantic Zoom"]
    V151["From Dataset to Visualization System"]
    V152["Refactoring a Substantial Application"]
    V153["Visualization Architecture Ladder"]
  end
  A001 --> A002
  A001 --> A003
  A001 --> A004
  A004 --> A005
  A005 --> A007
  A006 --> A007
  A007 --> A008
  A008 --> A025
  A002 --> A025
  A003 --> A025
  A008 --> A050
  A025 --> A050
  A008 --> A009
  A009 --> A010
  A010 --> A011
  A011 --> A012
  A012 --> A051
  A010 --> A013
  A008 --> A013
  A013 --> A014
  A014 --> A015
  A006 --> A016
  A002 --> A016
  A015 --> A017
  A016 --> A017
  A017 --> A018
  A016 --> A020
  A020 --> A019
  A019 --> A021
  A019 --> A022
  A021 --> A023
  A022 --> A023
  A023 --> A024
  A016 --> A026
  A026 --> V56
  A016 --> A027
  A026 --> A027
  A027 --> A028
  A028 --> A029
  V56 --> V78
  A027 --> V78
  V78 --> V79
  A029 --> V79
  A006 --> A030
  A003 --> A030
  A030 --> A031
  A013 --> A031
  A031 --> V76
  A012 --> V76
  A028 --> A032
  A031 --> A032
  A032 --> A053
  A008 --> A033
  A033 --> A034
  A026 --> A034
  A033 --> V83
  A011 --> V83
  V83 --> V84
  A020 --> V84
  V84 --> V85
  A022 --> V85
  V56 --> V86
  A034 --> V86
  A008 --> A035
  A035 --> V92
  A010 --> V92
  A035 --> V93
  A034 --> V94
  V94 --> V95
  V95 --> V96
  A034 --> V97
  V97 --> V98
  A006 --> A036
  A036 --> V910
  A036 --> A037
  A036 --> V912
  A036 --> V913
  V913 --> V914
  A014 --> V101
  A022 --> V101
  A034 --> V101
  V101 --> A047
  A047 --> A048
  A048 --> A049
  V101 --> V102
  A034 --> V102
  A025 --> V103
  V101 --> V103
  A015 --> A038
  A021 --> A038
  A023 --> A039
  A015 --> A039
  A020 --> A040
  A034 --> A040
  V85 --> V121
  A024 --> V121
  V95 --> V122
  A024 --> V122
  V96 --> V123
  A024 --> V123
  V78 --> V124
  V86 --> V124
  A024 --> V124
  A023 --> V111
  V111 --> V112
  V112 --> V113
  V113 --> V114
  V83 --> V131
  V131 --> V132
  V132 --> V133
  V131 --> V134
  V133 --> V135
  V134 --> V135
  V135 --> V136
  V135 --> V137
  A023 --> V137
  A031 --> V141
  A022 --> V141
  V914 --> V142
  V137 --> V143
  V121 --> V151
  V121 --> V152
  V151 --> V153
  V152 --> V153
  V114 --> V153
  classDef merged fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef planned fill:#f3f4f6,stroke:#9ca3af,color:#374151
  classDef held fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class A001,A002,A003,A004,A005,A006,A007,A008,A009,A010,A011,A012,A013,A014,A015,A016,A017,A018,A019,A020,A021,A022,A023,A024,A025,A026,A027,A028,A029,A030,A031,A032,A033,A034,A035,A036,A037,A038,A039,A040 merged
  class V76,V56,V78,V910,V912,V92,V101,V102,V103,V121,A047,A048,A049,A050,A051,A053 merged
  class V84,V85,V86,V93,V94,V95,V98,V112,V113,V114,V122,V123,V124,V131,V132,V133,V134,V136,V137,V141,V142,V143,V151,V152,V153,V913,V914 planned
  class V79,V83,V96,V97,V111,V135 held
```

## Master checklist and adjacency list

A check means source merged and registered, not CI, runtime, recording or publication. Parenthesized numbers are registry IDs. Notes cite merged pull requests.

### 1. Foundations

- [x] **A001 — Pseudo Scatter Plot** (001). Prerequisites: none.
- [x] **A002 — Pseudo Bar Chart** (002). Prerequisites: `A001`.
- [x] **A003 — Pseudo Line Chart** (003). Prerequisites: `A001`.
- [x] **A004 — Responding to Resize** (004). Prerequisites: `A001`.
- [x] **A005 — Responsive Pseudo Scatter Plot** (005). Prerequisites: `A004`.

### 2. Data Loading and Abstraction

- [x] **A006 — Loading and Summarizing Data** (006). Prerequisites: none.

### 3. Marks and Channels

- [x] **A007 — Basic Scatter Plot** (007). Prerequisites: `A005`, `A006`.
- [x] **A008 — Scatter Plot** (008). Prerequisites: `A007`.
- [x] **A025 — Labeled Marks and Channels** (025). Larger marks and HCL hues in #109; spacing in #159; centered panels in #146. Prerequisites: `A008`, `A002`, `A003`.
- [x] **A050 — Species Scatter Plot** (050). Added in #165. Prerequisites: `A008`, `A025`.

### 4. Interaction

- [x] **A009 — Clickable Circles** (009). Prerequisites: `A008`.
- [x] **A010 — Hovering** (010). Prerequisites: `A009`.
- [x] **A011 — Tooltips** (011). Prerequisites: `A010`.
- [x] **A012 — Vanilla Tooltips** (012). Prerequisites: `A011`.
- [x] **A051 — Accessible Scatter Plot** (051). Added in #167. Prerequisites: `A012`.

### 5. Legends, Menus, and Aggregation

- [x] **A013 — Interactive Color Legend** (013). Prerequisites: `A010`, `A008`.
- [x] **A014 — Scatter Plot with Menus** (014). Prerequisites: `A013`.
- [x] **A015 — Scatter Plot Explorer** (015). Prerequisites: `A014`.
- [x] **A016 — Species Bar Chart** (016). Black bars in #131. Prerequisites: `A006`, `A002`.

### 6. Coordinated Views

- [x] **A017 — Scatter Plot and Bar Chart** (017). Prerequisites: `A015`, `A016`.
- [x] **A018 — Brush Scatter to Bars** (018). Grayscale brush in #132. Prerequisites: `A017`.

### 7. Histograms and Crossfiltering

- [x] **A020 — Basic Histogram** (020). Prerequisites: `A016`.
- [x] **A019 — Interactive Histogram** (019). Gray bars and black hover in #133. Prerequisites: `A020`.
- [x] **A021 — Small Multiples of Histograms** (021). Prerequisites: `A019`.
- [x] **A022 — Histogram with Brushing** (022). Grayscale in #107. Prerequisites: `A019`.
- [x] **A023 — Crossfiltered Histograms** (023). Grayscale in #107. Prerequisites: `A021`, `A022`.
- [x] **A024 — Matching Records Table** (024). Stable layout in #135. Prerequisites: `A023`.

The browser check of the 022 to 024 transitions (maintainer gate N14) is not recorded in the course docs. Do not change 022 to 024 transition logic until it is.

### 8. Composition

- [x] **A026 — Ranked Population Bar Chart** (026). Prerequisites: `A016`.
- [x] **V56 — Ranked Languages by Census Population** (042). #94; simplified labels in #136. Prerequisites: `A026`.
- [x] **A027 — Grouped Bar Chart** (027). Prerequisites: `A016`, `A026`.
- [x] **A028 — Stacked Bar Chart** (028). Prerequisites: `A027`.
- [x] **A029 — Normalized Stacked Bar Chart** (029). Prerequisites: `A028`.
- [x] **V78 — Language Population Grouped Bars** (043). #99; explorer menus in #137. Prerequisites: `V56`, `A027`.
- [ ] **V79 — Linguistic Composition** — Planned; held by the census definition gate (N33, #127). Prerequisites: `V78`, `A029`.

### 9. Time Series

- [x] **A030 — Simple Line Chart** (030). Prerequisites: `A006`, `A003`.
- [x] **A031 — Multiple-Line Chart** (031). Prerequisites: `A030`, `A013`.
- [x] **V76 — Quantized Voronoi Tooltip** (041). #72; V-key overlays in #110. Prerequisites: `A031`, `A012`.
- [x] **A032 — Stacked Area and Streamgraph** (032). Allocated legend in #139. Prerequisites: `A028`, `A031`.
- [x] **A053 — RIAA Music Format Streamgraph** (053). #185; simplified in #193. Prerequisites: `A032`.

### 10. Geography

- [x] **A033 — Simple County Map** (033). Neutral hover in #134. Prerequisites: `A008`.
- [x] **A034 — County Choropleth** (034). Centered title and legend in #138. Prerequisites: `A033`, `A026`.
- [ ] **V83 — Migrant Deaths Point Map** — Planned. Data review decision is Hold (N30, #124); see the 052 note under chapter 13. Prerequisites: `A033`, `A011`.
- [ ] **V84 — Migrant Deaths Time Histogram** — Planned. Prerequisites: `V83`, `A020`.
- [ ] **V85 — Brush Time to Filter Map** — Planned. Prerequisites: `V84`, `A022`.
- [ ] **V86 — Geographic Distribution of Languages** — Planned; gate passed (N15, #112). Next lesson to register. Prerequisites: `V56`, `A034`.

### 11. Networks, Flows and Hierarchy

- [x] **A035 — Force-Directed Network** (035). Episode IV in #100; black nodes in #106; pan, zoom and drag in #120. Prerequisites: `A008`.
- [x] **V92 — Interactive Star Wars Network** (046). #144. Prerequisites: `A035`, `A010`.
- [ ] **V93 — Reorderable Adjacency Matrix** — Planned; prerequisite `A035` is met. Adds a Reorder.js dependency that needs approval. Prerequisites: `A035`.
- [ ] **V94 — County Migration Flows** — Planned; restricted gate passed (N18, #113). Prerequisites: `A034`.
- [ ] **V95 — Interactive Migration Arcs** — Planned. Prerequisites: `V94`.
- [ ] **V96 — Global Airport Network** — Planned; global coverage has no data review yet. Prerequisites: `V95`.
- [ ] **V97 — US State Choropleth** — Planned; held (N31, #125). Prerequisites: `A034`.
- [ ] **V98 — State-to-County Drill-Down** — Planned. Prerequisites: `V97`.
- [x] **A036 — Tree of World Countries** (036). Animated layouts in #121. Prerequisites: `A006`.
- [x] **V910 — Dendrogram** (044). #103. Prerequisites: `A036`.
- [x] **A037 — Treemap** (037). Reconciled to 2023 in #93. Prerequisites: `A036`.
- [x] **V912 — Circle Packing** (045). #111. Prerequisites: `A036`.
- [ ] **V913 — Icicle** — Planned; no gate. Prerequisites: `A036`.
- [ ] **V914 — Sunburst** — Planned. Prerequisites: `V913`.

### 12. Color and Perception

- [x] **V101 — Color-Scale Laboratory** (054). #188, #202, #205. Prerequisites: `A014`, `A022`, `A034`.
- [x] **A047 — D3 Color Scale Types** (047). #149. Prerequisites: `V101`.
- [x] **A048 — D3 Color Scheme Gallery** (048). #150. Prerequisites: `A047`.
- [x] **A049 — Color Vision Deficiency Simulation** (049). #151. Prerequisites: `A048`.
- [x] **V102 — Choropleth Color Design** (055). Recovered in #200. Prerequisites: `V101`, `A034`.
- [x] **V103 — Visual Encoding Laboratory** (056). Recovered in #200. Prerequisites: `A025`, `V101`.

Upstream readiness for the six examples is recorded in [CHAPTER_12_UPSTREAM_READINESS.md](CHAPTER_12_UPSTREAM_READINESS.md) (#206).

### 13. Exploratory Applications

- [x] **A038 — Scatterplot Matrix** (038). County indicators in #95; linked brushing in #122; fast brushing and layout in #140. Prerequisites: `A015`, `A021`.
- [x] **A039 — Parallel Coordinates with Brushing** (039). OpenRouter in #96; live filtering in #123; light mode in #141. Prerequisites: `A023`, `A015`.
- [x] **A040 — Coordinated Map and Time Histogram** (040). Discrete month selection, not interval brushing. Its replacement (N38) is held. Prerequisites: `A020`, `A034`.
- [x] **V121 — Migrant Deaths Explorer** (052). Map and histogram only (#184, #186); data fetched at validation time from an archived snapshot (#183). Prerequisites: `V85`, `A024`. **V85 is still planned**; see Open items.
- [ ] **V122 — County Migration Explorer** — Planned. Prerequisites: `V95`, `A024`.
- [ ] **V123 — Global Airport Explorer** — Planned. Prerequisites: `V96`, `A024`.
- [ ] **V124 — Language Population Explorer** — Planned. Prerequisites: `V78`, `V86`, `A024`.
- [ ] **V111 — Performance Benchmark** — Planned; publication held (N32, #126). Prerequisites: `A023`.
- [ ] **V112 — Main-Thread Optimization** — Planned. Prerequisites: `V111`.
- [ ] **V113 — Web Worker Crossfiltering** — Planned. Prerequisites: `V112`.
- [ ] **V114 — Server-Side Aggregation** — Planned. Prerequisites: `V113`.

### 14. Embeddings and Semantic Space

- [ ] **V131 — Semantic Scatter Plot with UMAP** — Planned; follows V83. Prerequisites: `V83`.
- [ ] **V132 — Zoomable Embedding Visualization** — Planned. Prerequisites: `V131`.
- [ ] **V133 — Embedding Tooltips** — Planned. Prerequisites: `V132`.
- [ ] **V134 — Clustering** — Planned. Prerequisites: `V131`.
- [ ] **V135 — NPM Semantic Landscape** — Planned; partial CSV and embeddings gate. Prerequisites: `V133`, `V134`.
- [ ] **V136 — Semantic Neighbors** — Planned. Prerequisites: `V135`.
- [ ] **V137 — Semantic Crossfiltering** — Planned. Prerequisites: `V135`, `A023`.

### 15. Focus and Context

- [ ] **V141 — Overview and Detail Time Series** — Planned; annual gate passed (N19, #114); monthly held. Prerequisites: `A031`, `A022`.
- [ ] **V142 — Zoomable Hierarchy** — Planned. Prerequisites: `V914`.
- [ ] **V143 — Semantic Zoom** — Planned. Prerequisites: `V137`.
- [ ] **V151 — From Dataset to Visualization System** — Planned; prerequisite 052 is registered, no scope document yet. Prerequisites: `V121`.
- [ ] **V152 — Refactoring a Substantial Application** — Planned; same. Prerequisites: `V121`.
- [ ] **V153 — Visualization Architecture Ladder** — Planned. Prerequisites: `V151`, `V152`, `V114`.

## Data and rights gates

Gates are separate from pedagogical prerequisites and do not reserve example IDs. Evidence is in [data-reviews](data-reviews/).

| Gate | Lessons | Decision and what is still needed |
| ---- | ------- | --------------------------------- |
| N15 (#112) | V86, V124 | Pass. Reviewed aliases, pinned Natural Earth 1:110m GeoJSON, zero unmatched names. Coverage is incomplete and disclosed. |
| N18 (#113) | V94, V95, V122 | Pass, restricted: ACS 2016 to 2020 flows into New York counties, 207 directed flows. Not national coverage. |
| N19 (#114) | V141 | Pass, annual only: 62 New York counties by 26 years. Monthly held. |
| N30 (#124) | V83, V84, V85, V131; V121 per the review | **Hold.** The review wants release-specific redistribution terms and a precision profile. 052 shipped from an archived October 2019 snapshot that is fetched, not checked in. The review has not been updated to say what that means. |
| N31 (#125) | V97, V98 | Hold. Needs 2023 state boundaries, ACS B17001 state estimates, a versioned manifest and the anti-join check. |
| N32 (#126) | V111 to V114 | Hold on publication pending release-specific license text. The benchmark design is complete. |
| N33 (#127) | V79 | Hold. No cited single-response census definition. |
| N38G (#128) | Replacement for 040 | Hold. Needs versioned county inputs, reuse rights and three-way FIPS coverage. 040 stays as it is. |
| none yet | V96, V123 | Global airport coverage needs its own review. Domestic data first. |
| dataset matrix | V135 to V137 | Partial NPM CSV and an embeddings gate. |
| Pew | refresh of 027 to 029 | Blocked on licensing. The checked-in snapshot is cleared to use. |

## Engineering scope status

Checked against merged pull request titles on 2026-12-12. A scope marked "not found" has no merged PR carrying that label; it may have been absorbed under another label.

| Scope | Status | Pull requests |
| ----- | ------ | ------------- |
| N34 Tableau 10 | Merged | #119 |
| N39 to N42 network, tree, matrix and parallel-coordinates behavior | Merged | #120 to #123 |
| N43 audit | Merged | #118 |
| N44 foundations | Merged | #142 |
| N45 hover and tooltips | Merged | #160 (scope), #161 |
| N46 coordinated charts | Merged | #169, #171 |
| N47 histograms and crossfiltering | Merged | #176, then #177 (CV-H01) |
| N48 bar families | Merged | #179, then #198 |
| N49 time series | Merged | #178 |
| N51 networks and hierarchies | Merged | #143, then #187 |
| N50 geography | Not found under this label. #148 refactored the county maps. | confirm |
| N52 multidimensional | Not found under this label. #140, #141 and #204 changed 038 and 039. | confirm |
| N53 to N61, N65, N66 manual review fixes | Merged | #131 to #141 |
| N62 to N64 (036, 037, 045 polish) | Not found under these labels. #187 and #192 touched 037 and 045. | confirm |
| N67 one penguin loader | Scoped in #168. Implementation not found. | confirm |
| N35 to N37 horizontal bar variants | Not started. No registry entries. | none |
| N38 replacement of 040 | Held (N38G) | #128 |
| N17 / V92 | Merged as 046 | #144 |
| N29 / V101 | Merged as 054 | #188, #202, #205 |
| N25, N26, N27, N28 lessons (V86, V94, V141, V913) | Planned; specs in POST_CLEANUP_PR_WAVE.md | none |
| N14 browser verification | Maintainer gate; no result recorded in the course docs | none |

### Scope labels are reused

The labels N25 to N28 were assigned on December 2 to the planned lessons V86, V94, V141 and V913. On December 8 the PRs [#157](https://github.com/vizhub-studio/constructing-visualizations/pull/157) (N27, worked-example audit) and [#158](https://github.com/vizhub-studio/constructing-visualizations/pull/158) (N26, early-example defect fixes) reused N26 and N27 for other work. N03, N06 to N09 were reused the same way (#152 to #156). The December 11 corrections use C01 twice (#182 and #191). **Refer to lessons by DAG node ID, not by N label.**

## Open items for the maintainer

1. **052 and its prerequisites.** Registry and curriculum list `V85` as a prerequisite of 052, but V83 to V85 are not registered. Either register them as stepping stones or change 052's prerequisites in `course-curriculum.json` and `example-registry.json`. This file follows the curriculum as it is.
2. **Migrant deaths data review.** Record in `data-reviews/migrant-deaths.md` what the fetch-on-demand snapshot of 052 means for the hold.
3. **N50, N52, N62 to N64, N67.** Confirm whether each is closed, absorbed or open.
4. **VizHub publication.** The 36 registry entries from 021 to 056 are `not-published`; see [VIZHUB_SYNC.md](VIZHUB_SYNC.md).

## Validation

Read from main at `ed563c7`: `docs/course-curriculum.json` has 89 unique nodes in 15 chapters. 56 nodes carry an `exampleId` and match the 56 entries of `docs/example-registry.json` (001 to 056); every registry `dagNodeId` appears in the curriculum. 33 nodes have no `exampleId`. The Mermaid graph and the prerequisite lines above were transcribed by hand from the curriculum JSON and were not machine-checked; the JSON is authoritative and the curriculum tests in CI check identities and prerequisites. No runtime, browser or Mermaid render checks were performed in this reconciliation.
