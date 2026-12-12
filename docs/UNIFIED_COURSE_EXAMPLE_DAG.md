# Unified course example dependency DAG

Planning snapshot: **2026-12-12**. Facts were read from course `main` at `ed563c7` (after #208); since then only #209 (a screenshot capture script) and #210 (docs only) have merged. Source coverage, not a publication ledger.

| Registered on main | Planned | Total nodes | Chapters |
| -----------------: | ------: | ----------: | -------: |
|                 56 |      33 |          89 |       15 |

"Registered" means the source is merged and listed in [example-registry.json](example-registry.json). VizHub status in the registry: the first 20 registered examples are `located-not-runtime-verified`; the other 36 are `not-published`. No runtime verification, recording or publication is inferred from a check mark below.

[course-curriculum.json](course-curriculum.json) is authoritative for stable identities, chapter order, teaching order and pedagogical prerequisites. See the [dataset matrix](DATASET_EXAMPLE_MATRIX.md) for data, [POST_CLEANUP_PR_WAVE.md](POST_CLEANUP_PR_WAVE.md) for the next wave and [CHAPTER_13_UPSTREAM_READINESS.md](CHAPTER_13_UPSTREAM_READINESS.md) for chapter 13.

## How examples are named

Readers see titles. The app's sidebar shows only the title, and example directories under `src/examples/` are descriptive slugs since [#208](https://github.com/vizhub-studio/constructing-visualizations/pull/208). **These docs name an example by its title.**

Each registered example still has a numeric ID. It is an internal key, not a name: the registry `id`, the `?example=` URL parameter, the packaging and comparison scripts, VizHub identities and the book's manifest all use it. IDs are never reused and never renumbered. The next free ID is **057**; it is allocated from the registry, never from folder names or sort order. When an ID is shown in this file it is in parentheses after the title.

A lesson that is not built yet has no ID. It is identified by its curriculum node ID (for example `V86`), which is also the key used in `course-curriculum.json`. Older documents, including the dataset matrix, the chapter 12 readiness note and the scope files, still cite examples by registry ID; read those numbers as registry IDs and look the title up in the registry.

## Chapter numbering since the December 5 snapshot

The curriculum was renumbered in [#172](https://github.com/vizhub-studio/constructing-visualizations/pull/172) and [#181](https://github.com/vizhub-studio/constructing-visualizations/pull/181) to match the book. Earlier copies of this file use the old numbers.

| Current chapter | Title | Earlier (December 5) chapter |
| --------------: | ----- | ---------------------------- |
| 5 | Legends, Menus, and Aggregation | 5, first part |
| 6 | Coordinated Views | 5, the two coordinated-view examples |
| 7 | Histograms and Crossfiltering | 6 |
| 8 | Composition | 7, bars; Ranked Population Bar Chart and Ranked Languages by Census Population moved here from 5 |
| 9 | Time Series | 7, time |
| 10 | Geography | 8, except Coordinated Map and Time Histogram |
| 11 | Networks, Flows and Hierarchy | 9 |
| 12 | Color and Perception | 10, plus the three D3 color and vision examples |
| 13 | Exploratory Applications | 12, plus Coordinated Map and Time Histogram from 8 and Scalable Computation (old 11) |
| 14 | Embeddings and Semantic Space | 13 |
| 15 | Focus and Context | 14, plus Integration and Architecture (old 15) |

Chapters 1 to 4 keep their numbers. Scalable Computation no longer exists as a chapter: Performance Benchmark, Main-Thread Optimization, Web Worker Crossfiltering and Server-Side Aggregation are in chapter 13.

## Full dependency graph

Green indicates registered examples. Gray indicates planned lessons. Red indicates a planned lesson with a direct data or rights gate (see the gate table). Mermaid node keys are curriculum node IDs.

```mermaid
flowchart TD
  subgraph C1["1. Foundations"]
    A001["Pseudo Scatter Plot"]
    A002["Pseudo Bar Chart"]
    A003["Pseudo Line Chart"]
    A004["Responding to Resize"]
    A005["Responsive Pseudo Scatter Plot"]
  end
  subgraph C2["2. Data Loading and Abstraction"]
    A006["Loading and Summarizing Data"]
  end
  subgraph C3["3. Marks and Channels"]
    A007["Basic Scatter Plot"]
    A008["Scatter Plot"]
    A025["Labeled Marks and Channels"]
    A050["Species Scatter Plot"]
  end
  subgraph C4["4. Interaction"]
    A009["Clickable Circles"]
    A010["Hovering"]
    A011["Tooltips"]
    A012["Vanilla Tooltips"]
    A051["Accessible Scatter Plot"]
  end
  subgraph C5["5. Legends, Menus, and Aggregation"]
    A013["Interactive Color Legend"]
    A014["Scatter Plot with Menus"]
    A015["Scatter Plot Explorer"]
    A016["Species Bar Chart"]
  end
  subgraph C6["6. Coordinated Views"]
    A017["Scatter Plot and Bar Chart"]
    A018["Brush Scatter to Bars"]
  end
  subgraph C7["7. Histograms and Crossfiltering"]
    A020["Basic Histogram"]
    A019["Interactive Histogram"]
    A021["Small Multiples of Histograms"]
    A022["Histogram with Brushing"]
    A023["Crossfiltered Histograms"]
    A024["Matching Records Table"]
  end
  subgraph C8["8. Composition"]
    A026["Ranked Population Bar Chart"]
    V56["Ranked Languages by Census Population"]
    A027["Grouped Bar Chart"]
    A028["Stacked Bar Chart"]
    A029["Normalized Stacked Bar Chart"]
    V78["Language Population Grouped Bars"]
    V79["Linguistic Composition"]
  end
  subgraph C9["9. Time Series"]
    A030["Simple Line Chart"]
    A031["Multiple-Line Chart"]
    V76["Quantized Voronoi Tooltip"]
    A032["Stacked Area and Streamgraph"]
    A053["RIAA Music Format Streamgraph"]
  end
  subgraph C10["10. Geography"]
    A033["Simple County Map"]
    A034["County Choropleth"]
    V83["Migrant Deaths Point Map"]
    V84["Migrant Deaths Time Histogram"]
    V85["Brush Time to Filter Map"]
    V86["Geographic Distribution of Languages"]
  end
  subgraph C11["11. Networks, Flows and Hierarchy"]
    A035["Force-Directed Network"]
    V92["Interactive Star Wars Network"]
    V93["Reorderable Adjacency Matrix"]
    V94["County Migration Flows"]
    V95["Interactive Migration Arcs"]
    V96["Global Airport Network"]
    V97["US State Choropleth"]
    V98["State-to-County Drill-Down"]
    A036["Tree of World Countries"]
    V910["Dendrogram"]
    A037["Treemap"]
    V912["Circle Packing"]
    V913["Icicle"]
    V914["Sunburst"]
  end
  subgraph C12["12. Color and Perception"]
    V101["Color-Scale Laboratory"]
    A047["D3 Color Scale Types"]
    A048["D3 Color Scheme Gallery"]
    A049["Color Vision Deficiency Simulation"]
    V102["Choropleth Color Design"]
    V103["Visual Encoding Laboratory"]
  end
  subgraph C13["13. Exploratory Applications"]
    A038["Scatterplot Matrix"]
    A039["Parallel Coordinates with Brushing"]
    A040["Coordinated Map and Time Histogram"]
    V121["Migrant Deaths Explorer"]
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

A check means source merged and registered, not CI, runtime, recording or publication. Each line gives the title, then the curriculum node and, for registered examples, the registry ID in parentheses. Prerequisites are named by title. Notes cite merged pull requests.

### 1. Foundations

- [x] **Pseudo Scatter Plot** (A001, 001). Prerequisites: none.
- [x] **Pseudo Bar Chart** (A002, 002). Prerequisites: Pseudo Scatter Plot.
- [x] **Pseudo Line Chart** (A003, 003). Prerequisites: Pseudo Scatter Plot.
- [x] **Responding to Resize** (A004, 004). Prerequisites: Pseudo Scatter Plot.
- [x] **Responsive Pseudo Scatter Plot** (A005, 005). Prerequisites: Responding to Resize.

### 2. Data Loading and Abstraction

- [x] **Loading and Summarizing Data** (A006, 006). Prerequisites: none.

### 3. Marks and Channels

- [x] **Basic Scatter Plot** (A007, 007). Prerequisites: Responsive Pseudo Scatter Plot, Loading and Summarizing Data.
- [x] **Scatter Plot** (A008, 008). Prerequisites: Basic Scatter Plot.
- [x] **Labeled Marks and Channels** (A025, 025). Larger marks and HCL hues in #109; spacing in #159; centered panels in #146. Prerequisites: Scatter Plot, Pseudo Bar Chart, Pseudo Line Chart.
- [x] **Species Scatter Plot** (A050, 050). Added in #165. Prerequisites: Scatter Plot, Labeled Marks and Channels.

### 4. Interaction

- [x] **Clickable Circles** (A009, 009). Prerequisites: Scatter Plot.
- [x] **Hovering** (A010, 010). Prerequisites: Clickable Circles.
- [x] **Tooltips** (A011, 011). Prerequisites: Hovering.
- [x] **Vanilla Tooltips** (A012, 012). Prerequisites: Tooltips.
- [x] **Accessible Scatter Plot** (A051, 051). Added in #167. Prerequisites: Vanilla Tooltips.

### 5. Legends, Menus, and Aggregation

- [x] **Interactive Color Legend** (A013, 013). Prerequisites: Hovering, Scatter Plot.
- [x] **Scatter Plot with Menus** (A014, 014). Prerequisites: Interactive Color Legend.
- [x] **Scatter Plot Explorer** (A015, 015). Prerequisites: Scatter Plot with Menus.
- [x] **Species Bar Chart** (A016, 016). Black bars in #131. Prerequisites: Loading and Summarizing Data, Pseudo Bar Chart.

### 6. Coordinated Views

- [x] **Scatter Plot and Bar Chart** (A017, 017). Prerequisites: Scatter Plot Explorer, Species Bar Chart.
- [x] **Brush Scatter to Bars** (A018, 018). Grayscale brush in #132. Prerequisites: Scatter Plot and Bar Chart.

### 7. Histograms and Crossfiltering

- [x] **Basic Histogram** (A020, 020). Prerequisites: Species Bar Chart.
- [x] **Interactive Histogram** (A019, 019). Gray bars and black hover in #133. Prerequisites: Basic Histogram.
- [x] **Small Multiples of Histograms** (A021, 021). Prerequisites: Interactive Histogram.
- [x] **Histogram with Brushing** (A022, 022). Grayscale in #107. Prerequisites: Interactive Histogram.
- [x] **Crossfiltered Histograms** (A023, 023). Grayscale in #107. Prerequisites: Small Multiples of Histograms, Histogram with Brushing.
- [x] **Matching Records Table** (A024, 024). Stable layout in #135. Prerequisites: Crossfiltered Histograms.

The browser check of the transitions in Histogram with Brushing, Crossfiltered Histograms and Matching Records Table (maintainer gate N14) is not recorded in the course docs. Do not change those transitions until it is.

### 8. Composition

- [x] **Ranked Population Bar Chart** (A026, 026). Prerequisites: Species Bar Chart.
- [x] **Ranked Languages by Census Population** (V56, 042). #94; simplified labels in #136. Prerequisites: Ranked Population Bar Chart.
- [x] **Grouped Bar Chart** (A027, 027). Prerequisites: Species Bar Chart, Ranked Population Bar Chart.
- [x] **Stacked Bar Chart** (A028, 028). Prerequisites: Grouped Bar Chart.
- [x] **Normalized Stacked Bar Chart** (A029, 029). Prerequisites: Stacked Bar Chart.
- [x] **Language Population Grouped Bars** (V78, 043). #99; explorer menus in #137. Prerequisites: Ranked Languages by Census Population, Grouped Bar Chart.
- [ ] **Linguistic Composition** (V79). Planned; held by the census definition gate (N33, #127). Prerequisites: Language Population Grouped Bars, Normalized Stacked Bar Chart.

### 9. Time Series

- [x] **Simple Line Chart** (A030, 030). Prerequisites: Loading and Summarizing Data, Pseudo Line Chart.
- [x] **Multiple-Line Chart** (A031, 031). Prerequisites: Simple Line Chart, Interactive Color Legend.
- [x] **Quantized Voronoi Tooltip** (V76, 041). #72; V-key overlays in #110. Prerequisites: Multiple-Line Chart, Vanilla Tooltips.
- [x] **Stacked Area and Streamgraph** (A032, 032). Allocated legend in #139. Prerequisites: Stacked Bar Chart, Multiple-Line Chart.
- [x] **RIAA Music Format Streamgraph** (A053, 053). #185; simplified in #193. Prerequisites: Stacked Area and Streamgraph.

### 10. Geography

- [x] **Simple County Map** (A033, 033). Neutral hover in #134. Prerequisites: Scatter Plot.
- [x] **County Choropleth** (A034, 034). Centered title and legend in #138. Prerequisites: Simple County Map, Ranked Population Bar Chart.
- [ ] **Migrant Deaths Point Map** (V83). Planned. The data review decision is Hold (N30, #124); see the Migrant Deaths Explorer note under chapter 13. Prerequisites: Simple County Map, Tooltips.
- [ ] **Migrant Deaths Time Histogram** (V84). Planned. Prerequisites: Migrant Deaths Point Map, Basic Histogram.
- [ ] **Brush Time to Filter Map** (V85). Planned. Prerequisites: Migrant Deaths Time Histogram, Histogram with Brushing.
- [ ] **Geographic Distribution of Languages** (V86). Planned; gate passed (N15, #112). The next lesson to register. Prerequisites: Ranked Languages by Census Population, County Choropleth.

### 11. Networks, Flows and Hierarchy

- [x] **Force-Directed Network** (A035, 035). Episode IV in #100; black nodes in #106; pan, zoom and drag in #120. Prerequisites: Scatter Plot.
- [x] **Interactive Star Wars Network** (V92, 046). #144. Prerequisites: Force-Directed Network, Hovering.
- [ ] **Reorderable Adjacency Matrix** (V93). Planned; its prerequisite is met. Adds a Reorder.js dependency that needs approval. Prerequisites: Force-Directed Network.
- [ ] **County Migration Flows** (V94). Planned; restricted gate passed (N18, #113). Prerequisites: County Choropleth.
- [ ] **Interactive Migration Arcs** (V95). Planned. Prerequisites: County Migration Flows.
- [ ] **Global Airport Network** (V96). Planned; global coverage has no data review yet. Prerequisites: Interactive Migration Arcs.
- [ ] **US State Choropleth** (V97). Planned; held (N31, #125). Prerequisites: County Choropleth.
- [ ] **State-to-County Drill-Down** (V98). Planned. Prerequisites: US State Choropleth.
- [x] **Tree of World Countries** (A036, 036). Animated layouts in #121. Prerequisites: Loading and Summarizing Data.
- [x] **Dendrogram** (V910, 044). #103. Prerequisites: Tree of World Countries.
- [x] **Treemap** (A037, 037). Reconciled to 2023 in #93. Prerequisites: Tree of World Countries.
- [x] **Circle Packing** (V912, 045). #111. Prerequisites: Tree of World Countries.
- [ ] **Icicle** (V913). Planned; no gate. Prerequisites: Tree of World Countries.
- [ ] **Sunburst** (V914). Planned. Prerequisites: Icicle.

### 12. Color and Perception

- [x] **Color-Scale Laboratory** (V101, 054). #188, #202, #205. Prerequisites: Scatter Plot with Menus, Histogram with Brushing, County Choropleth.
- [x] **D3 Color Scale Types** (A047, 047). #149. Prerequisites: Color-Scale Laboratory.
- [x] **D3 Color Scheme Gallery** (A048, 048). #150. Prerequisites: D3 Color Scale Types.
- [x] **Color Vision Deficiency Simulation** (A049, 049). #151. Prerequisites: D3 Color Scheme Gallery.
- [x] **Choropleth Color Design** (V102, 055). Recovered in #200. Prerequisites: Color-Scale Laboratory, County Choropleth.
- [x] **Visual Encoding Laboratory** (V103, 056). Recovered in #200. Prerequisites: Labeled Marks and Channels, Color-Scale Laboratory.

Upstream readiness for these six is recorded in [CHAPTER_12_UPSTREAM_READINESS.md](CHAPTER_12_UPSTREAM_READINESS.md) (#206).

### 13. Exploratory Applications

- [x] **Scatterplot Matrix** (A038, 038). County indicators in #95; linked brushing in #122; fast brushing and layout in #140. Prerequisites: Scatter Plot Explorer, Small Multiples of Histograms.
- [x] **Parallel Coordinates with Brushing** (A039, 039). OpenRouter in #96; live filtering in #123; light mode in #141. Prerequisites: Crossfiltered Histograms, Scatter Plot Explorer.
- [x] **Coordinated Map and Time Histogram** (A040, 040). Discrete month selection, not interval brushing. Its replacement (N38) is held. Prerequisites: Basic Histogram, County Choropleth.
- [x] **Migrant Deaths Explorer** (V121, 052). Map and histogram only (#184, #186); data fetched at validation time from an archived snapshot (#183). Prerequisites: Brush Time to Filter Map, Matching Records Table. **Brush Time to Filter Map is still planned**; see Open items.
- [ ] **County Migration Explorer** (V122). Planned. Prerequisites: Interactive Migration Arcs, Matching Records Table.
- [ ] **Global Airport Explorer** (V123). Planned. Prerequisites: Global Airport Network, Matching Records Table.
- [ ] **Language Population Explorer** (V124). Planned. Prerequisites: Language Population Grouped Bars, Geographic Distribution of Languages, Matching Records Table.
- [ ] **Performance Benchmark** (V111). Planned; publication held (N32, #126). Prerequisites: Crossfiltered Histograms.
- [ ] **Main-Thread Optimization** (V112). Planned. Prerequisites: Performance Benchmark.
- [ ] **Web Worker Crossfiltering** (V113). Planned. Prerequisites: Main-Thread Optimization.
- [ ] **Server-Side Aggregation** (V114). Planned. Prerequisites: Web Worker Crossfiltering.

### 14. Embeddings and Semantic Space

- [ ] **Semantic Scatter Plot with UMAP** (V131). Planned; follows Migrant Deaths Point Map. Prerequisites: Migrant Deaths Point Map.
- [ ] **Zoomable Embedding Visualization** (V132). Planned. Prerequisites: Semantic Scatter Plot with UMAP.
- [ ] **Embedding Tooltips** (V133). Planned. Prerequisites: Zoomable Embedding Visualization.
- [ ] **Clustering** (V134). Planned. Prerequisites: Semantic Scatter Plot with UMAP.
- [ ] **NPM Semantic Landscape** (V135). Planned; partial CSV and embeddings gate. Prerequisites: Embedding Tooltips, Clustering.
- [ ] **Semantic Neighbors** (V136). Planned. Prerequisites: NPM Semantic Landscape.
- [ ] **Semantic Crossfiltering** (V137). Planned. Prerequisites: NPM Semantic Landscape, Crossfiltered Histograms.

### 15. Focus and Context

- [ ] **Overview and Detail Time Series** (V141). Planned; annual gate passed (N19, #114); monthly held. Prerequisites: Multiple-Line Chart, Histogram with Brushing.
- [ ] **Zoomable Hierarchy** (V142). Planned. Prerequisites: Sunburst.
- [ ] **Semantic Zoom** (V143). Planned. Prerequisites: Semantic Crossfiltering.
- [ ] **From Dataset to Visualization System** (V151). Planned; its prerequisite is registered, no scope document yet. Prerequisites: Migrant Deaths Explorer.
- [ ] **Refactoring a Substantial Application** (V152). Planned; same. Prerequisites: Migrant Deaths Explorer.
- [ ] **Visualization Architecture Ladder** (V153). Planned. Prerequisites: From Dataset to Visualization System, Refactoring a Substantial Application, Server-Side Aggregation.

## Data and rights gates

Gates are separate from pedagogical prerequisites and do not reserve example IDs. Evidence is in [data-reviews](data-reviews/).

| Gate | Lessons | Decision and what is still needed |
| ---- | ------- | --------------------------------- |
| N15 (#112) | Geographic Distribution of Languages, Language Population Explorer | Pass. Reviewed aliases, pinned Natural Earth 1:110m GeoJSON, zero unmatched names. Coverage is incomplete and disclosed. |
| N18 (#113) | County Migration Flows, Interactive Migration Arcs, County Migration Explorer | Pass, restricted: ACS 2016 to 2020 flows into New York counties, 207 directed flows. Not national coverage. |
| N19 (#114) | Overview and Detail Time Series | Pass, annual only: 62 New York counties by 26 years. Monthly held. |
| N30 (#124) | The three Migrant Deaths lessons, Semantic Scatter Plot with UMAP; Migrant Deaths Explorer per the review | **Hold.** The review wants release-specific redistribution terms and a precision profile. The Migrant Deaths Explorer shipped from an archived October 2019 snapshot that is fetched, not checked in. The review has not been updated to say what that means. |
| N31 (#125) | US State Choropleth, State-to-County Drill-Down | Hold. Needs 2023 state boundaries, ACS B17001 state estimates, a versioned manifest and the anti-join check. |
| N32 (#126) | Performance Benchmark through Server-Side Aggregation | Hold on publication pending release-specific license text. The benchmark design is complete. |
| N33 (#127) | Linguistic Composition | Hold. No cited single-response census definition. |
| N38G (#128) | Replacement for Coordinated Map and Time Histogram | Hold. Needs versioned county inputs, reuse rights and three-way FIPS coverage. The existing example stays as it is. |
| none yet | Global Airport Network, Global Airport Explorer | Global airport coverage needs its own review. Domestic data first. |
| dataset matrix | NPM Semantic Landscape, Semantic Neighbors, Semantic Crossfiltering | Partial NPM CSV and an embeddings gate. |
| Pew | refresh of the grouped, stacked and normalized bar charts | Blocked on licensing. The checked-in snapshot is cleared to use. |

## Engineering scope status

Checked against merged pull request titles on 2026-12-12. A scope marked "not found" has no merged PR carrying that label; it may have been absorbed under another label. N labels name engineering scopes, not examples.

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
| N52 multidimensional | Not found under this label. #140, #141 and #204 changed Scatterplot Matrix and Parallel Coordinates with Brushing. | confirm |
| N53 to N61, N65, N66 manual review fixes | Merged | #131 to #141 |
| N62 to N64 (Tree of World Countries, Treemap and Circle Packing polish) | Not found under these labels. #187 and #192 touched Treemap and Circle Packing. | confirm |
| N67 one penguin loader | Scoped in #168. Implementation not found. | confirm |
| N35 to N37 horizontal bar variants | Not started. No registry entries. | none |
| N38 replacement of Coordinated Map and Time Histogram | Held (N38G) | #128 |
| N17, Interactive Star Wars Network | Merged | #144 |
| N29, Color-Scale Laboratory | Merged | #188, #202, #205 |
| Geographic Distribution of Languages, County Migration Flows, Overview and Detail Time Series, Icicle (formerly N25 to N28) | Planned; specs in POST_CLEANUP_PR_WAVE.md | none |
| Screenshot capture script | Merged | #209 |
| N14 browser verification | Maintainer gate; no result recorded in the course docs | none |

### Scope labels are reused

The labels N25 to N28 were assigned on December 2 to four planned lessons. On December 8 the PRs [#157](https://github.com/vizhub-studio/constructing-visualizations/pull/157) (N27, worked-example audit) and [#158](https://github.com/vizhub-studio/constructing-visualizations/pull/158) (N26, early-example defect fixes) reused N26 and N27 for other work. N03, N06 to N09 were reused the same way (#152 to #156). The December 11 corrections use C01 twice (#182 and #191). **Refer to lessons by title, or by curriculum node ID where a key is needed, not by N label.**

## Open items for the maintainer

1. **Migrant Deaths Explorer and its prerequisites.** The registry and curriculum list Brush Time to Filter Map as a prerequisite, but the three Migrant Deaths lessons are not registered. Either register them as stepping stones or change the Explorer's prerequisites in `course-curriculum.json` and `example-registry.json`. This file follows the curriculum as it is.
2. **Migrant deaths data review.** Record in `data-reviews/migrant-deaths.md` what the fetch-on-demand snapshot behind the Migrant Deaths Explorer means for the hold.
3. **N50, N52, N62 to N64, N67.** Confirm whether each is closed, absorbed or open.
4. **VizHub publication.** The 36 registered examples after the first twenty are `not-published`; see [VIZHUB_SYNC.md](VIZHUB_SYNC.md).
5. **IDs.** Decide whether the numeric ID stays as the internal key (the current state) or is replaced. It is used by the registry, `?example=`, packaging, VizHub identities and the book manifest.

## Validation

Read from main at `ed563c7`: `docs/course-curriculum.json` has 89 unique nodes in 15 chapters. 56 nodes carry an `exampleId` and match the 56 entries of `docs/example-registry.json`; every registry `dagNodeId` appears in the curriculum. 33 nodes have no `exampleId`. The sidebar in `src/App.tsx` shows only each example's title. The Mermaid graph and the prerequisite lines above were transcribed by hand from the curriculum JSON and were not machine-checked; the JSON is authoritative and the curriculum tests in CI check identities and prerequisites. No runtime, browser or Mermaid render checks were performed in this reconciliation.

## Conceptual diagram assets (separate from numbered examples)

DG-01 adds the five standalone SVGs and a gallery, independently of the
curriculum graph. See [diagram conventions](DIAGRAMS.md).

```mermaid
flowchart LR
  Prototype["VizHub prototype: five SVGs"] --> DG01["DG-01 canonical assets and gallery"]
  DG01 --> DG02["DG-02 chapter gallery and 40 standalone diagrams"]
```

Registration does not imply browser or publication validation.
