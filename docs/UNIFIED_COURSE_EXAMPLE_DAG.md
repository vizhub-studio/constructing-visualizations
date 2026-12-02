# Unified course example dependency DAG

Planning snapshot: **2026-12-02**. This is the proposed course-wide example inventory for the year-end sprint, not a video publication ledger.

| Registered on main | Implementations in open PRs | Planned | Total |
| ---: | ---: | ---: | ---: |
| 21 | 19 | 38 | 78 |

## Source reconciliation

- [Course outline](COURSE_OUTLINE.md): original pedagogical framework.
- [Updated course roadmap](UPDATED_COURSE_ROADMAP.md): chapter scopes.
- [Progress and video PR DAG](PROGRESS_AND_VIDEO_PR_DAG.md): historical baseline, roadmap dependencies, acceptance gates, data prerequisites and optional crossfilter stepladder.
- [Five-video completion proposal (#51)](https://github.com/vizhub-studio/constructing-visualizations/pull/51): parallel waves, not a hard cap on curriculum or video count.
- [Book-course reconciliation (#52)](https://github.com/vizhub-studio/constructing-visualizations/pull/52): textbook expansion and VizHub synchronization.
- [Example registry on main](../src/examples/index.ts): confirmed 001–021, including merged [PR #49](https://github.com/vizhub-studio/constructing-visualizations/pull/49); #52 contains drafts 022–040. Changed paths were inspected; working behavior and CI are not inferred from presence of files.
- Dataset preparation [#53](https://github.com/vizhub-studio/constructing-visualizations/pull/53) and [#54](https://github.com/vizhub-studio/constructing-visualizations/pull/54) are enabling work, not extra example nodes.

The target is a coherent React/D3 course and companion textbook (planning scale: up to 20 hours of video and roughly 400 pages), with independently runnable examples published to VizHub. The graph preserves the 78-node scope, restoring the missing Visual Encoding Laboratory (V10.3) from the roadmap. Numbered A nodes are existing or proposed source identities; V nodes refer to roadmap topics and do not reserve directory numbers. Each arrow is a pedagogical/implementation prerequisite, never a cross-example import. All incoming prerequisites must be satisfied for an example to be ready.

## Canonical organization

[course-curriculum.json](course-curriculum.json) is the machine-readable authority for chapter names, stable DAG node IDs, teaching order and prerequisite edges. Numbered example identities are permanent, not ordinal positions; chapter-local teaching order uses spaced integers. Planned V nodes do not reserve directory IDs. Merge #55 first, then incorporate main into #52; both branches carry the identical curriculum definition so either branch can be checked independently. Keep this diagram and checklist synchronized with the JSON on future changes. Status remains a dated review, separate from the curriculum definition.

## Full dependency graph

Green: registered on main. Amber: implementation in an open PR. Gray: planned.

```mermaid
flowchart TD
  subgraph G1["1. Foundations"]
    A001["001 Pseudo Scatter Plot"]
    A002["002 Pseudo Bar Chart"]
    A003["003 Pseudo Line Chart"]
    A004["004 Responding to Resize"]
    A005["005 Responsive Pseudo Scatter Plot"]
  end
  subgraph G2["2. Data Loading and Abstraction"]
    A006["006 Loading and Summarizing Data"]
  end
  subgraph G3["3. Marks and Channels"]
    A007["007 Basic Scatter Plot"]
    A008["008 Scatter Plot"]
    A025["025 Labeled Marks and Channels"]
  end
  subgraph G4["4. Interaction"]
    A009["009 Clickable Circles"]
    A010["010 Hovering"]
    A011["011 Tooltips"]
    A012["012 Vanilla Tooltips"]
  end
  subgraph G5["5. Aggregation and Coordinated Views"]
    A013["013 Interactive Color Legend"]
    A014["014 Scatter Plot with Menus"]
    A015["015 Scatter Plot Explorer"]
    A016["016 Species Bar Chart"]
    A026["026 Ranked Population Bar Chart"]
    A017["017 Scatter Plot and Bar Chart"]
    A018["018 Brush Scatter to Bars"]
  end
  subgraph G6["6. Histograms and Crossfiltering"]
    A020["020 Basic Histogram"]
    A019["019 Interactive Histogram"]
    A021["021 Small Multiples of Histograms"]
    A022["022 Histogram with Brushing"]
    A023["023 Crossfiltered Histograms"]
    A024["024 Matching Records Table"]
  end
  subgraph G7["7. Composition and Time"]
    A027["027 Grouped Bar Chart"]
    A028["028 Stacked Bar Chart"]
    A029["029 Normalized Stacked Bar Chart"]
    A030["030 Simple Line Chart"]
    A031["031 Multiple-Line Chart"]
    V76["Quantized Voronoi Tooltip"]
    A032["032 Stacked Area and Streamgraph"]
  end
  subgraph G8["8. Geography"]
    A033["033 Simple County Map"]
    A034["034 County Choropleth"]
    A040["040 Coordinated Map and Time Histogram"]
    V83["Migrant Deaths Point Map"]
    V84["Migrant Deaths Time Histogram"]
    V85["Brush Time to Filter Map"]
  end
  subgraph G9["9. Networks, Flows and Hierarchy"]
    A035["035 Force-Directed Network"]
    V92["Interactive Star Wars Network"]
    V93["Reorderable Adjacency Matrix"]
    V94["County Migration Flows"]
    V95["Interactive Migration Arcs"]
    V96["Global Airport Network"]
    V97["US State Choropleth"]
    V98["State-to-County Drill-Down"]
    A036["036 Tree of World Countries"]
    V910["Dendrogram"]
    A037["037 Treemap"]
    V912["Circle Packing"]
    V913["Icicle"]
    V914["Sunburst"]
  end
  subgraph G10["10. Color and Perception"]
    V101["Color-Scale Laboratory"]
    V102["Choropleth Color Design"]
    V103["Visual Encoding Laboratory"]
  end
  subgraph G11["11. Scalable Computation"]
    V111["Performance Benchmark"]
    V112["Main-Thread Optimization"]
    V113["Web Worker Crossfiltering"]
    V114["Server-Side Aggregation"]
  end
  subgraph G12["12. Exploratory Applications"]
    A038["038 Scatterplot Matrix"]
    A039["039 Parallel Coordinates with Brushing"]
    V121["Migrant Deaths Explorer"]
    V122["County Migration Explorer"]
    V123["Global Airport Explorer"]
  end
  subgraph G13["13. Embeddings and Semantic Space"]
    V131["Semantic Scatter Plot with UMAP"]
    V132["Zoomable Embedding Visualization"]
    V133["Embedding Tooltips"]
    V134["Clustering"]
    V135["NPM Semantic Landscape"]
    V136["Semantic Neighbors"]
    V137["Semantic Crossfiltering"]
  end
  subgraph G14["14. Focus and Context"]
    V141["Overview and Detail Time Series"]
    V142["Zoomable Hierarchy"]
    V143["Semantic Zoom"]
  end
  subgraph G15["15. Integration and Architecture"]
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
  A008 --> A009
  A009 --> A010
  A010 --> A011
  A011 --> A012
  A008 --> A025
  A002 --> A025
  A003 --> A025
  A010 --> A013
  A008 --> A013
  A013 --> A014
  A014 --> A015
  A006 --> A016
  A002 --> A016
  A015 --> A017
  A016 --> A017
  A017 --> A018
  A016 --> A026
  A016 --> A020
  A020 --> A019
  A019 --> A021
  A019 --> A022
  A021 --> A023
  A022 --> A023
  A023 --> A024
  A016 --> A027
  A027 --> A028
  A028 --> A029
  A006 --> A030
  A003 --> A030
  A030 --> A031
  A031 --> V76
  A012 --> V76
  A028 --> A032
  A031 --> A032
  A013 --> V101
  A025 --> V101
  V101 --> V102
  A034 --> V102
  A008 --> A033
  A033 --> A034
  A026 --> A034
  A033 --> V83
  A011 --> V83
  V83 --> V84
  A020 --> V84
  V84 --> V85
  A022 --> V85
  A020 --> A040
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
  A023 --> V111
  V111 --> V112
  V112 --> V113
  V113 --> V114
  A015 --> A038
  A021 --> A038
  A023 --> A039
  A015 --> A039
  V85 --> V121
  A024 --> V121
  V95 --> V122
  A024 --> V122
  V96 --> V123
  A024 --> V123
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
  A034 --> A040
  A025 --> V103
  V101 --> V103
  classDef merged fill:#dcfce7,stroke:#16a34a,color:#14532d
  classDef draft fill:#fef3c7,stroke:#ca8a04,color:#713f12
  classDef planned fill:#f3f4f6,stroke:#9ca3af,color:#374151
  class A001,A002,A003,A004,A005,A006,A007,A008,A009,A010,A011,A012,A013,A014,A015,A016,A017,A018,A020,A019,A021 merged
  class A025,A026,A022,A023,A024,A027,A028,A029,A030,A031,A032,A033,A034,A040,A035,A036,A037,A038,A039 draft
  class V76,V83,V84,V85,V92,V93,V94,V95,V96,V97,V98,V910,V912,V913,V914,V101,V102,V103,V111,V112,V113,V114,V121,V122,V123,V131,V132,V133,V134,V135,V136,V137,V141,V142,V143,V151,V152,V153 planned
```

## Master checklist and adjacency list

Check an item only after its implementation is merged and registered. Prerequisites correspond exactly to the JSON and Mermaid graph. Source availability is not proof of CI, visual verification, recording, or publication.

### 1. Foundations

- [x] **A001 — Pseudo Scatter Plot** — Merged. Prerequisites: none in this graph.
- [x] **A002 — Pseudo Bar Chart** — Merged. Prerequisites: `A001`.
- [x] **A003 — Pseudo Line Chart** — Merged. Prerequisites: `A001`.
- [x] **A004 — Responding to Resize** — Merged. Prerequisites: `A001`.
- [x] **A005 — Responsive Pseudo Scatter Plot** — Merged. Prerequisites: `A004`.

### 2. Data Loading and Abstraction

- [x] **A006 — Loading and Summarizing Data** — Merged. Prerequisites: none in this graph.

### 3. Marks and Channels

- [x] **A007 — Basic Scatter Plot** — Merged. Prerequisites: `A005`, `A006`.
- [x] **A008 — Scatter Plot** — Merged. Prerequisites: `A007`.
- [ ] **A025 — Labeled Marks and Channels** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A008`, `A002`, `A003`.

### 4. Interaction

- [x] **A009 — Clickable Circles** — Merged. Prerequisites: `A008`.
- [x] **A010 — Hovering** — Merged. Prerequisites: `A009`.
- [x] **A011 — Tooltips** — Merged. Prerequisites: `A010`.
- [x] **A012 — Vanilla Tooltips** — Merged. Prerequisites: `A011`.

### 5. Aggregation and Coordinated Views

- [x] **A013 — Interactive Color Legend** — Merged. Prerequisites: `A010`, `A008`.
- [x] **A014 — Scatter Plot with Menus** — Merged. Prerequisites: `A013`.
- [x] **A015 — Scatter Plot Explorer** — Merged. Prerequisites: `A014`.
- [x] **A016 — Species Bar Chart** — Merged. Prerequisites: `A006`, `A002`.
- [ ] **A026 — Ranked Population Bar Chart** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A016`.
- [x] **A017 — Scatter Plot and Bar Chart** — Merged. Prerequisites: `A015`, `A016`.
- [x] **A018 — Brush Scatter to Bars** — Merged. Prerequisites: `A017`.

### 6. Histograms and Crossfiltering

- [x] **A020 — Basic Histogram** — Merged. Prerequisites: `A016`.
- [x] **A019 — Interactive Histogram** — Merged. Prerequisites: `A020`.
- [x] **A021 — Small Multiples of Histograms** — Merged in [#49](https://github.com/vizhub-studio/constructing-visualizations/pull/49). Prerequisites: `A019`.
- [ ] **A022 — Histogram with Brushing** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A019`.
- [ ] **A023 — Crossfiltered Histograms** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A021`, `A022`.
- [ ] **A024 — Matching Records Table** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A023`.

### 7. Composition and Time

- [ ] **A027 — Grouped Bar Chart** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A016`.
- [ ] **A028 — Stacked Bar Chart** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A027`.
- [ ] **A029 — Normalized Stacked Bar Chart** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A028`.
- [ ] **A030 — Simple Line Chart** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A006`, `A003`.
- [ ] **A031 — Multiple-Line Chart** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A030`.
- [ ] **V76 — Quantized Voronoi Tooltip** — Planned. Prerequisites: `A031`, `A012`.
- [ ] **A032 — Stacked Area and Streamgraph** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A028`, `A031`.

### 8. Geography

- [ ] **A033 — Simple County Map** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A008`.
- [ ] **A034 — County Choropleth** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A033`, `A026`.
- [ ] **A040 — Coordinated Map and Time Histogram** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A020`, `A034`.
- [ ] **V83 — Migrant Deaths Point Map** — Planned. Prerequisites: `A033`, `A011`.
- [ ] **V84 — Migrant Deaths Time Histogram** — Planned. Prerequisites: `V83`, `A020`.
- [ ] **V85 — Brush Time to Filter Map** — Planned. Prerequisites: `V84`, `A022`.

### 9. Networks, Flows and Hierarchy

- [ ] **A035 — Force-Directed Network** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A008`.
- [ ] **V92 — Interactive Star Wars Network** — Planned. Prerequisites: `A035`, `A010`.
- [ ] **V93 — Reorderable Adjacency Matrix** — Planned. Prerequisites: `A035`.
- [ ] **V94 — County Migration Flows** — Planned. Prerequisites: `A034`.
- [ ] **V95 — Interactive Migration Arcs** — Planned. Prerequisites: `V94`.
- [ ] **V96 — Global Airport Network** — Planned. Prerequisites: `V95`.
- [ ] **V97 — US State Choropleth** — Planned. Prerequisites: `A034`.
- [ ] **V98 — State-to-County Drill-Down** — Planned. Prerequisites: `V97`.
- [ ] **A036 — Tree of World Countries** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A006`.
- [ ] **V910 — Dendrogram** — Planned. Prerequisites: `A036`.
- [ ] **A037 — Treemap** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A036`.
- [ ] **V912 — Circle Packing** — Planned. Prerequisites: `A036`.
- [ ] **V913 — Icicle** — Planned. Prerequisites: `A036`.
- [ ] **V914 — Sunburst** — Planned. Prerequisites: `V913`.

### 10. Color and Perception

- [ ] **V101 — Color-Scale Laboratory** — Planned. Prerequisites: `A013`, `A025`.
- [ ] **V102 — Choropleth Color Design** — Planned. Prerequisites: `V101`, `A034`.
- [ ] **V103 — Visual Encoding Laboratory** — Planned. Prerequisites: `A025`, `V101`.

### 11. Scalable Computation

- [ ] **V111 — Performance Benchmark** — Planned. Prerequisites: `A023`.
- [ ] **V112 — Main-Thread Optimization** — Planned. Prerequisites: `V111`.
- [ ] **V113 — Web Worker Crossfiltering** — Planned. Prerequisites: `V112`.
- [ ] **V114 — Server-Side Aggregation** — Planned. Prerequisites: `V113`.

### 12. Exploratory Applications

- [ ] **A038 — Scatterplot Matrix** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A015`, `A021`.
- [ ] **A039 — Parallel Coordinates with Brushing** — Open PR [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52). Prerequisites: `A023`, `A015`.
- [ ] **V121 — Migrant Deaths Explorer** — Planned. Prerequisites: `V85`, `A024`.
- [ ] **V122 — County Migration Explorer** — Planned. Prerequisites: `V95`, `A024`.
- [ ] **V123 — Global Airport Explorer** — Planned. Prerequisites: `V96`, `A024`.

### 13. Embeddings and Semantic Space

- [ ] **V131 — Semantic Scatter Plot with UMAP** — Planned. Prerequisites: `V83`.
- [ ] **V132 — Zoomable Embedding Visualization** — Planned. Prerequisites: `V131`.
- [ ] **V133 — Embedding Tooltips** — Planned. Prerequisites: `V132`.
- [ ] **V134 — Clustering** — Planned. Prerequisites: `V131`.
- [ ] **V135 — NPM Semantic Landscape** — Planned. Prerequisites: `V133`, `V134`.
- [ ] **V136 — Semantic Neighbors** — Planned. Prerequisites: `V135`.
- [ ] **V137 — Semantic Crossfiltering** — Planned. Prerequisites: `V135`, `A023`.

### 14. Focus and Context

- [ ] **V141 — Overview and Detail Time Series** — Planned. Prerequisites: `A031`, `A022`.
- [ ] **V142 — Zoomable Hierarchy** — Planned. Prerequisites: `V914`.
- [ ] **V143 — Semantic Zoom** — Planned. Prerequisites: `V137`.

### 15. Integration and Architecture

- [ ] **V151 — From Dataset to Visualization System** — Planned. Prerequisites: `V121`.
- [ ] **V152 — Refactoring a Substantial Application** — Planned. Prerequisites: `V121`.
- [ ] **V153 — Visualization Architecture Ladder** — Planned. Prerequisites: `V151`, `V152`, `V114`.

## Parallel execution

```mermaid
flowchart TD
  A["21 registered examples"] --> B["Reconcile 19 open-PR examples"]
  B --> C["Crossfiltering"]
  B --> D["Composition and Time"]
  B --> E["Geography and Networks"]
  B --> F["Hierarchy and Color"]
  C --> G["Scalable Computation"]
  D --> H["Overview and Detail"]
  E --> I["Embeddings and Semantic Space"]
  E --> J["Flagship Explorers"]
  C --> J
  F --> K["Hierarchical Navigation"]
  G --> L["Architecture Synthesis"]
  H --> L
  I --> L
  J --> L
  K --> L
  L --> M["Completed Course and Textbook"]
```

This overview groups workstreams, not global barriers. Example 021 is now merged; #52 integrates it. Reconcile and validate the 19 draft examples before duplicating work. From main alone, graph-ready nonmerged nodes are `A025`, `A026`, `A022`, `A027`, `A030`, `A033`, `A035`, `A036`, `A038`; all are already drafted in #52. Recompute readiness after every merge. Prefer independent PRs off latest main and use GitHub CI.

## Implementation reconciliation for PR #52

All 19 drafted examples map one-to-one to A022–A040. No directory or URL renumbering is necessary. A025 follows A008 in chapter 3; A026 follows A016 in chapter 5; A020 precedes A019 and A021–A024 in chapter 6. A040 moves from chapter 12 into chapter 8, after the county choropleth. A038 and A039 remain in chapter 12.

| Example | Accepted scope and follow-up |
| --- | --- |
| 025 | Static synthetic marks/channels illustration. V10.3 is a distinct controlled perceptual comparison laboratory, after V10.1 and A025. |
| 026 | World Bank-derived population data; validate units and provenance. |
| 027–029 | Penguins island × species counts are the canonical composition introduction; Pew is an optional adaptation once verified. |
| 030–031 | FRED rates are the canonical line-chart introduction, subject to source and coverage validation. |
| 032 | ATUS shares; validate category semantics and totals. |
| 033–034 | County polygons and income join, a concrete geographic introduction; verify boundary vintage and unmatched regions. |
| 035 | Synthetic ten-node force network; V9.2/V9.3 use the actual Star Wars dataset. |
| 036 | M49 country tree; add Cartesian/radial comparison in #52 to cover tidy tree foundations. |
| 037 | Penguins island/species hierarchy; document how it differs from M49 and prefer shared hierarchy data for later comparisons. |
| 038–039 | Penguins scatterplot matrix and parallel coordinates; verify finite-value semantics and brushing. |
| 040 | NOAA 2024 state-level report counts using county polygons shaded by state; click a month, not interval brushing. Depends on A034 and A020, not A022. Distinct from Migrant Deaths point-map/time-brush sequence V8.3–V8.5. |

## Coverage and acceptance caveats

- Data gates remain: migrant incident provenance/license, global airport route coverage, geographic identifiers, hierarchy and time-series data, reproducible UMAP artifacts, server/backend choice. PRs #53 and #54 are enabling dataset work, not example nodes or proof of data readiness.
- Optional crossfilter stepladder decompositions, Flights Explorer, Pew adaptation, other spatial projections and standalone Canvas lessons remain optional/extensions, not double-counted core nodes; review with the textbook before expanding the 78-node target.
- Track implementation PR, merge SHA, CI/visual validation, VizHub URL and revision, textbook section, video recording and publication independently. A merge does not establish any of the latter.
- Each example must be independently runnable, registered, use local hooks and documented datasets, and follow [coding style](DATA_VISUALIZATION_CODING_STYLE.md). Preserve earlier dated planning documents as historical context.

## Graph validation

Static programmatic validation of the revised definition: 78 unique nodes, 105 unique directed edges, all predecessor IDs resolve, chapter-local order is unique, and every edge points forward in the complete chapter/teaching sequence (a topological order, zero cycles). Counts: 21 merged, 19 drafted, 38 planned. Mermaid rendering and application runtime are not asserted by this docs-only change.
