# Unified course example dependency DAG

Planning snapshot: **2026-12-02**. Source coverage, not a publication ledger.

| Registered on main | Covered by merged cleanup PRs | New planned | Total |
| ---: | ---: | ---: | ---: |
| 41 | 19 | 42 | 83 |

[PR #55](https://github.com/vizhub-studio/constructing-visualizations/pull/55) established the curriculum; [#52](https://github.com/vizhub-studio/constructing-visualizations/pull/52) merged examples 022–040. [#53](https://github.com/vizhub-studio/constructing-visualizations/pull/53) supplied the language dataset. Earlier [roadmap](UPDATED_COURSE_ROADMAP.md) and [progress DAG](PROGRESS_AND_VIDEO_PR_DAG.md) remain context. [course-curriculum.json](course-curriculum.json) is authoritative for stable identities, chapter order and pedagogical prerequisites. V nodes do not reserve directory IDs. No renumbering. See [dataset matrix](DATASET_EXAMPLE_MATRIX.md) and [code audit](NEW_EXAMPLE_CODE_AUDIT.md) for execution.

## Full dependency graph

Green indicates registered examples. Gray indicates planned lessons.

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
    V56["Ranked Languages by Census Population"]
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
    V76["041 Quantized Voronoi Tooltip"]
    A032["032 Stacked Area and Streamgraph"]
    V78["Language Population Grouped Bars"]
    V79["Linguistic Composition"]
  end
  subgraph G8["8. Geography"]
    A033["033 Simple County Map"]
    A034["034 County Choropleth"]
    A040["040 Coordinated Map and Time Histogram"]
    V83["Migrant Deaths Point Map"]
    V84["Migrant Deaths Time Histogram"]
    V85["Brush Time to Filter Map"]
    V86["Geographic Distribution of Languages"]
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
    V124["Language Population Explorer"]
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
  A008 --> A025
  A002 --> A025
  A003 --> A025
  A008 --> A009
  A009 --> A010
  A010 --> A011
  A011 --> A012
  A010 --> A013
  A008 --> A013
  A013 --> A014
  A014 --> A015
  A006 --> A016
  A002 --> A016
  A016 --> A026
  A015 --> A017
  A016 --> A017
  A017 --> A018
  A026 --> V56
  A016 --> A020
  A020 --> A019
  A019 --> A021
  A019 --> A022
  A021 --> A023
  A022 --> A023
  A023 --> A024
  A016 --> A027
  A026 --> A027
  A027 --> A028
  A028 --> A029
  A006 --> A030
  A003 --> A030
  A030 --> A031
  A013 --> A031
  A031 --> V76
  A012 --> V76
  A028 --> A032
  A031 --> A032
  V56 --> V78
  A027 --> V78
  V78 --> V79
  A029 --> V79
  A008 --> A033
  A033 --> A034
  A026 --> A034
  A020 --> A040
  A034 --> A040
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
  A013 --> V101
  A025 --> V101
  V101 --> V102
  A034 --> V102
  A025 --> V103
  V101 --> V103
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
  V78 --> V124
  V86 --> V124
  A024 --> V124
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
  class A001,A002,A003,A004,A005,A006,A007,A008,A009,A010,A011,A012,A013,A014,A015,A016,A017,A018,A020,A019,A021 merged
  class V76,A025,A026,A022,A023,A024,A027,A028,A029,A030,A031,A032,A033,A034,A040,A035,A036,A037,A038,A039 merged
  class V56,V78,V79,V83,V84,V85,V86,V92,V93,V94,V95,V96,V97,V98,V910,V912,V913,V914,V101,V102,V103,V111,V112,V113,V114,V121,V122,V123,V124,V131,V132,V133,V134,V135,V136,V137,V141,V142,V143,V151,V152,V153 planned
```

## Master checklist and adjacency list

A check means source merged and registered, not CI, runtime, recording, or publication.

### 1. Foundations

- [x] **A001 — Pseudo Scatter Plot** — Merged. Prerequisites: none.
- [x] **A002 — Pseudo Bar Chart** — Merged. Prerequisites: `A001`.
- [x] **A003 — Pseudo Line Chart** — Merged. Prerequisites: `A001`.
- [x] **A004 — Responding to Resize** — Merged. Prerequisites: `A001`.
- [x] **A005 — Responsive Pseudo Scatter Plot** — Merged. Prerequisites: `A004`.

### 2. Data Loading and Abstraction

- [x] **A006 — Loading and Summarizing Data** — Merged. Prerequisites: none.

### 3. Marks and Channels

- [x] **A007 — Basic Scatter Plot** — Merged. Prerequisites: `A005`, `A006`.
- [x] **A008 — Scatter Plot** — Merged. Prerequisites: `A007`.
- [x] **A025 — Labeled Marks and Channels** — Cleanup PR merged. Prerequisites: `A008`, `A002`, `A003`.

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
- [x] **A026 — Ranked Population Bar Chart** — Cleanup PR merged. Prerequisites: `A016`.
- [x] **A017 — Scatter Plot and Bar Chart** — Merged. Prerequisites: `A015`, `A016`.
- [x] **A018 — Brush Scatter to Bars** — Merged. Prerequisites: `A017`.
- [ ] **V56 — Ranked Languages by Census Population** — Planned. Prerequisites: `A026`.

### 6. Histograms and Crossfiltering

- [x] **A020 — Basic Histogram** — Merged. Prerequisites: `A016`.
- [x] **A019 — Interactive Histogram** — Merged. Prerequisites: `A020`.
- [x] **A021 — Small Multiples of Histograms** — Merged. Prerequisites: `A019`.
- [x] **A022 — Histogram with Brushing** — Cleanup PR merged. Prerequisites: `A019`.
- [x] **A023 — Crossfiltered Histograms** — Cleanup PR merged. Prerequisites: `A021`, `A022`.
- [x] **A024 — Matching Records Table** — Cleanup PR merged. Prerequisites: `A023`.

### 7. Composition and Time

- [x] **A027 — Grouped Bar Chart** — Cleanup PR merged. Prerequisites: `A016`, `A026`.
- [x] **A028 — Stacked Bar Chart** — Cleanup PR merged. Prerequisites: `A027`.
- [x] **A029 — Normalized Stacked Bar Chart** — Cleanup PR merged. Prerequisites: `A028`.
- [x] **A030 — Simple Line Chart** — Cleanup PR merged. Prerequisites: `A006`, `A003`.
- [x] **A031 — Multiple-Line Chart** — Cleanup PR merged. Prerequisites: `A030`, `A013`.
- [x] **V76 — Quantized Voronoi Tooltip** — Registered as 041 (#72). Prerequisites: `A031`, `A012`.
- [x] **A032 — Stacked Area and Streamgraph** — Cleanup PR merged. Prerequisites: `A028`, `A031`.
- [ ] **V78 — Language Population Grouped Bars** — Planned. Prerequisites: `V56`, `A027`.
- [ ] **V79 — Linguistic Composition** — Planned. Prerequisites: `V78`, `A029`.

### 8. Geography

- [x] **A033 — Simple County Map** — Cleanup PR merged. Prerequisites: `A008`.
- [x] **A034 — County Choropleth** — Cleanup PR merged. Prerequisites: `A033`, `A026`.
- [x] **A040 — Coordinated Map and Time Histogram** — Cleanup PR merged. Prerequisites: `A020`, `A034`.
- [ ] **V83 — Migrant Deaths Point Map** — Planned. Prerequisites: `A033`, `A011`.
- [ ] **V84 — Migrant Deaths Time Histogram** — Planned. Prerequisites: `V83`, `A020`.
- [ ] **V85 — Brush Time to Filter Map** — Planned. Prerequisites: `V84`, `A022`.
- [ ] **V86 — Geographic Distribution of Languages** — Planned. Prerequisites: `V56`, `A034`.

### 9. Networks, Flows and Hierarchy

- [x] **A035 — Force-Directed Network** — Cleanup PR merged. Prerequisites: `A008`.
- [ ] **V92 — Interactive Star Wars Network** — Planned. Prerequisites: `A035`, `A010`.
- [ ] **V93 — Reorderable Adjacency Matrix** — Planned. Prerequisites: `A035`.
- [ ] **V94 — County Migration Flows** — Planned. Prerequisites: `A034`.
- [ ] **V95 — Interactive Migration Arcs** — Planned. Prerequisites: `V94`.
- [ ] **V96 — Global Airport Network** — Planned. Prerequisites: `V95`.
- [ ] **V97 — US State Choropleth** — Planned. Prerequisites: `A034`.
- [ ] **V98 — State-to-County Drill-Down** — Planned. Prerequisites: `V97`.
- [x] **A036 — Tree of World Countries** — Cleanup PR merged. Prerequisites: `A006`.
- [ ] **V910 — Dendrogram** — Planned. Prerequisites: `A036`.
- [x] **A037 — Treemap** — Cleanup PR merged. Prerequisites: `A036`.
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

- [x] **A038 — Scatterplot Matrix** — Cleanup PR merged. Prerequisites: `A015`, `A021`.
- [x] **A039 — Parallel Coordinates with Brushing** — Cleanup PR merged. Prerequisites: `A023`, `A015`.
- [ ] **V121 — Migrant Deaths Explorer** — Planned. Prerequisites: `V85`, `A024`.
- [ ] **V122 — County Migration Explorer** — Planned. Prerequisites: `V95`, `A024`.
- [ ] **V123 — Global Airport Explorer** — Planned. Prerequisites: `V96`, `A024`.
- [ ] **V124 — Language Population Explorer** — Planned. Prerequisites: `V78`, `V86`, `A024`.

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


## Engineering execution DAG

PRs #58–#88 merged; 041 is registered and the six prior scopes are accounted for. See [next PR wave](POST_CLEANUP_PR_WAVE.md) for independent scopes and acceptance criteria. Data gates are not pedagogical edges.

```mermaid
flowchart TD
  M["Main after #90"] --> N0["N0: green CI baseline"]
  N0 --> N1["N1: Animate 023 histograms"]
  N0 --> N2["N2: V56 ranked languages"]
  N0 --> N3["N3: 038 county indicators"]
  N0 --> N4["N4: 039 OpenRouter"]
  N0 --> N5["N5: 037 population year reconciliation"]
  N0 --> N7["N7: Language comparison and composition review"]
  N2 --> V78
  N7 --> V78
  N7 --> V79
  V78 --> V79
  N2 --> V86
  G["Geographic concordance gate"] --> V86
  V78 --> V124
  V86 --> V124
  L["Star Wars license and structure cleared"] --> S["035 Episode IV substitution"]
  S --> V92
  S --> V93
```

N1 ports the reference animation from [Multidimensional Filtering](https://vizhub.com/curran/multidimensional-filtering) into 023 without changing data or brush semantics. N5 reconciles #81's 2023 review with #88's implementation. V76 is implemented, not a future task. N6 is completed outside the upcoming wave; CC BY 3.0 evidence and attribution are recorded in the dataset notice. Six scopes remain, retaining N7 as a stable ID. N0 is the required engineering prerequisite; it does not change pedagogical edges. Pew 027–029 use the existing snapshot; refreshing the dataset remains blocked on licensing. V79 requires mutually exclusive categories and a validated denominator; V86 requires verified geometry and country concordance. CI, browser verification, recording and publication are tracked separately.

## Validation

Previous graph audit: 83 unique nodes and 117 pedagogical edges. Registration count changes to 41 with V76 mapped to 041 in course-curriculum.json. No runtime or Mermaid render checks performed in this reconciliation.
