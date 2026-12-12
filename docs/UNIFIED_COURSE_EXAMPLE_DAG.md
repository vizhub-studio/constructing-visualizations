# Unified course example dependency DAG

Planning snapshot: **2026-12-05** (after #128). Source coverage, not a publication ledger.

| Registered on main | Covered by merged cleanup PRs | New planned | Total |
| -----------------: | ----------------------------: | ----------: | ----: |
|                 45 |                            19 |          38 |    83 |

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
    A050["050 Species Scatter Plot"]
  end
  subgraph G4["4. Interaction"]
    A009["009 Clickable Circles"]
    A010["010 Hovering"]
    A011["011 Tooltips"]
    A012["012 Vanilla Tooltips"]
    A051["051 Accessible Scatter Plot"]
  end
  subgraph G5["5. Aggregation and Coordinated Views"]
    A013["013 Interactive Color Legend"]
    A014["014 Scatter Plot with Menus"]
    A015["015 Scatter Plot Explorer"]
    A016["016 Species Bar Chart"]
    A026["026 Ranked Population Bar Chart"]
    A017["017 Scatter Plot and Bar Chart"]
    A018["018 Brush Scatter to Bars"]
    V56["042 Ranked Languages by Census Population"]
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
    V78["043 Language Population Grouped Bars"]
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
    V910["044 Dendrogram"]
    A037["037 Treemap"]
    V912["045 Circle Packing"]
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
  A008 --> A050
  A025 --> A050
  A002 --> A025
  A003 --> A025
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
  A014 --> V101
  A022 --> V101
  A034 --> V101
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
  class V76,V56,V78,V910,A025,A026,A022,A023,A024,A027,A028,A029,A030,A031,A032,A033,A034,A040,A035,A036,A037,A038,A039,V912,V101,V102,V103 merged
  class V79,V83,V84,V85,V86,V92,V93,V94,V95,V96,V97,V98,V913,V914,V111,V112,V113,V114,V121,V122,V123,V124,V131,V132,V133,V134,V135,V136,V137,V141,V142,V143,V151,V152,V153 planned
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
- [x] **A025 — Labeled Marks and Channels** — Cleanup PR merged; enlarged marks and HCL hues in #109. Prerequisites: `A008`, `A002`, `A003`.

- [ ] **A050 — Species Scatter Plot** — Source proposed in F04; runtime and publication pending. Prerequisites: `A008`, `A025`.

### 4. Interaction

- [x] **A009 — Clickable Circles** — Merged. Prerequisites: `A008`.
- [x] **A010 — Hovering** — Merged. Prerequisites: `A009`.
- [x] **A011 — Tooltips** — Merged. Prerequisites: `A010`.
- [x] **A012 — Vanilla Tooltips** — Merged. Prerequisites: `A011`.

- [ ] **A051 — Accessible Scatter Plot** — Source proposed in F06; runtime and publication pending. Prerequisites: `A012`.

### 5. Aggregation and Coordinated Views

- [x] **A013 — Interactive Color Legend** — Merged. Prerequisites: `A010`, `A008`.
- [x] **A014 — Scatter Plot with Menus** — Merged. Prerequisites: `A013`.
- [x] **A015 — Scatter Plot Explorer** — Merged. Prerequisites: `A014`.
- [x] **A016 — Species Bar Chart** — Merged. Prerequisites: `A006`, `A002`.
- [x] **A026 — Ranked Population Bar Chart** — Cleanup PR merged. Prerequisites: `A016`.
- [x] **A017 — Scatter Plot and Bar Chart** — Merged. Prerequisites: `A015`, `A016`.
- [x] **A018 — Brush Scatter to Bars** — Merged. Prerequisites: `A017`.
- [x] **V56 — Ranked Languages by Census Population** — Registered as 042 (#94). Prerequisites: `A026`.

### 6. Histograms and Crossfiltering

- [x] **A020 — Basic Histogram** — Merged. Prerequisites: `A016`.
- [x] **A019 — Interactive Histogram** — Merged. Prerequisites: `A020`.
- [x] **A021 — Small Multiples of Histograms** — Merged. Prerequisites: `A019`.
- [x] **A022 — Histogram with Brushing** — Cleanup PR merged; animated in #102; grayscale in #107 (visual check pending, N14). Prerequisites: `A019`.
- [x] **A023 — Crossfiltered Histograms** — Cleanup PR merged; animated in #97; grayscale in #107 (visual check pending, N14). Prerequisites: `A021`, `A022`.
- [x] **A024 — Matching Records Table** — Cleanup PR merged; animated in #102 (visual check pending, N14). Prerequisites: `A023`.

### 7. Composition and Time

- [x] **A027 — Grouped Bar Chart** — Cleanup PR merged. Prerequisites: `A016`, `A026`.
- [x] **A028 — Stacked Bar Chart** — Cleanup PR merged. Prerequisites: `A027`.
- [x] **A029 — Normalized Stacked Bar Chart** — Cleanup PR merged. Prerequisites: `A028`.
- [x] **A030 — Simple Line Chart** — Cleanup PR merged. Prerequisites: `A006`, `A003`.
- [x] **A031 — Multiple-Line Chart** — Cleanup PR merged. Prerequisites: `A030`, `A013`.
- [x] **V76 — Quantized Voronoi Tooltip** — Registered as 041 (#72); V-key overlays in #110. Prerequisites: `A031`, `A012`.
- [x] **A032 — Stacked Area and Streamgraph** — Cleanup PR merged. Prerequisites: `A028`, `A031`.
- [x] **V78 — Language Population Grouped Bars** — Registered as 043 (#99). Prerequisites: `V56`, `A027`.
- [ ] **V79 — Linguistic Composition** — Planned; held by #92. Prerequisites: `V78`, `A029`.

### 8. Geography

- [x] **A033 — Simple County Map** — Cleanup PR merged. Prerequisites: `A008`.
- [x] **A034 — County Choropleth** — Cleanup PR merged. Prerequisites: `A033`, `A026`.
- [x] **A040 — Coordinated Map and Time Histogram** — Cleanup PR merged. Prerequisites: `A020`, `A034`.
- [ ] **V83 — Migrant Deaths Point Map** — Planned. Prerequisites: `A033`, `A011`.
- [ ] **V84 — Migrant Deaths Time Histogram** — Planned. Prerequisites: `V83`, `A020`.
- [ ] **V85 — Brush Time to Filter Map** — Planned. Prerequisites: `V84`, `A022`.
- [ ] **V86 — Geographic Distribution of Languages** — Planned; N15 (#112) gate passed in CI; next N25. Prerequisites: `V56`, `A034`.

### 9. Networks, Flows and Hierarchy

- [x] **A035 — Force-Directed Network** — Cleanup PR merged; Star Wars Episode IV in #100; black nodes and no persistent labels in #106. Prerequisites: `A008`.
- [ ] **V92 — Interactive Star Wars Network** — Planned; N17 after N39 (network refinements). Prerequisites: `A035`, `A010`.
- [ ] **V93 — Reorderable Adjacency Matrix** — Planned. Prerequisites: `A035`.
- [ ] **V94 — County Migration Flows** — Planned; N18 (#113) restricted NY subset pass; next N26. Prerequisites: `A034`.
- [ ] **V95 — Interactive Migration Arcs** — Planned. Prerequisites: `V94`.
- [ ] **V96 — Global Airport Network** — Planned. Prerequisites: `V95`.
- [ ] **V97 — US State Choropleth** — Planned. Prerequisites: `A034`.
- [ ] **V98 — State-to-County Drill-Down** — Planned. Prerequisites: `V97`.
- [x] **A036 — Tree of World Countries** — Cleanup PR merged. Prerequisites: `A006`.
- [x] **V910 — Dendrogram** — Registered as 044 (#103). Prerequisites: `A036`.
- [x] **A037 — Treemap** — Cleanup PR merged; reconciled to 2023 in #93. Prerequisites: `A036`.
- [x] **V912 — Circle Packing** — Registered as 045 (#111). Prerequisites: `A036`.
- [ ] **V913 — Icicle** — Planned. Prerequisites: `A036`.
- [ ] **V914 — Sunburst** — Planned. Prerequisites: `V913`.

### 10. Color and Perception

- [x] **V101 — Color-Scale Laboratory** — Example 054 source merged (#188, #202, #205); prerequisites: `A014`, `A022`, `A034`. Capture and VizHub publication pending.
- [x] **V102 — Choropleth Color Design** — Example 055 source recovered in #200; prerequisites: `V101`, `A034`. Capture and publication pending.
- [x] **V103 — Visual Encoding Laboratory** — Example 056 source recovered in #200; prerequisites: `A025`, `V101`. Capture and publication pending.

### 11. Scalable Computation

- [ ] **V111 — Performance Benchmark** — Planned. Prerequisites: `A023`.
- [ ] **V112 — Main-Thread Optimization** — Planned. Prerequisites: `V111`.
- [ ] **V113 — Web Worker Crossfiltering** — Planned. Prerequisites: `V112`.
- [ ] **V114 — Server-Side Aggregation** — Planned. Prerequisites: `V113`.

### 12. Exploratory Applications

- [x] **A038 — Scatterplot Matrix** — Cleanup PR merged; county indicators in #95. Prerequisites: `A015`, `A021`.
- [x] **A039 — Parallel Coordinates with Brushing** — Cleanup PR merged; OpenRouter in #96. Prerequisites: `A023`, `A015`.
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

- [ ] **V141 — Overview and Detail Time Series** — Planned; N19 (#114) annual-only pass, next N27; monthly held. Prerequisites: `A031`, `A022`.
- [ ] **V142 — Zoomable Hierarchy** — Planned. Prerequisites: `V914`.
- [ ] **V143 — Semantic Zoom** — Planned. Prerequisites: `V137`.

### 15. Integration and Architecture

- [ ] **V151 — From Dataset to Visualization System** — Planned. Prerequisites: `V121`.
- [ ] **V152 — Refactoring a Substantial Application** — Planned. Prerequisites: `V121`.
- [ ] **V153 — Visualization Architecture Ladder** — Planned. Prerequisites: `V151`, `V152`, `V114`.

## Engineering execution DAG

N0–N13 merged (#91–#104); N15, N16, N18–N24 merged (#106–#114). Main after #114 was `04a0e3c`, with 042–045 registered. Latest planning baseline is `90668530` after #116 (N34–N42); N43–N52 are the additive [publication refactor track](PUBLICATION_SOURCE_REFACTOR.md). See [active PR wave](POST_CLEANUP_PR_WAVE.md) for scope, acceptance and historical records. Registration serialization is an engineering constraint, not a pedagogical prerequisite.

```mermaid
flowchart TD
  M["Main after #129: 45/83"] --> N14["N14: maintainer test CI / visual verification"]
  M --> N15["N15 #112: language geography gate passed"]
  M --> N16["N16 #111: 045 Circle Packing"]
  M --> N18["N18 #113: restricted migration gate passed"]
  M --> N19["N19 #114: annual LAUS gate passed"]
  M --> N20["N20 #109: larger HCL marks"]
  M --> N21["N21 #108: stable sidebar"]
  M --> N22["N22 #107: grayscale histograms"]
  M --> N23["N23 #110: Voronoi overlay"]
  M --> N24["N24 #106: black network"]
  N16 --> N17["N17: V92 interactive network / 046"]
  N24 --> N39["N39: network pan/zoom/drag; remove isolates"]
  N39 --> N17
  M --> N34["N34: Tableau 10"]
  M --> N40["N40: tree and dendrogram"]
  M --> N41["N41: scatterplot matrix brushing"]
  M --> N42["N42: parallel coordinates"]
  M --> N38G["N38G: completed review, hold"]
  N38G -->|rights and FIPS coverage| N38["N38: replace 040"]
  N29 -->|metadata slot if ready| N38
  N29 -->|next free registration slot| N35["N35: horizontal grouped"]
  N34 --> N35
  N35 --> N36["N36: horizontal stacked"]
  N36 --> N37["N37: horizontal normalized stacked"]
  N17 --> N25["N25: V86 language map"]
  N15 --> N25
  N25 --> N26["N26: V94 migration flows"]
  N18 --> N26
  N26 --> N27["N27: V141 annual focus/context"]
  N19 --> N27
  N27 --> N28["N28: V913 Icicle"]
  N16 --> N28
  N28 --> N29["N29: V101 color-scale lab"]
  N20 --> N29
  M --> N30["N30: migrant deaths source gate"]
  M --> N31["N31: state choropleth data gate"]
  M --> N32["N32: benchmark design gate"]
  M --> N33["N33: language composition definition gate"]
  N17 --> V93
  N25 --> V124
  N26 --> V95 --> V122
  N28 --> V914 --> V142
  N29 --> V102
  N29 --> V103
  N30 -->|release rights and incident profile| V83
  N31 -->|state joins and coverage| V97
  N32 -->|release license| V111
  N33 -->|census definition| V79
  M --> N43["N43: publication readability standards"]
  N43 --> N44["N44: chart foundations"]
  N44 --> N45["N45: hover and tooltips"]
  N45 --> N46["N46: coordinated charts"]
  N46 --> N47["N47: histograms and crossfilter"]
  N14 -->|transition verification| N47
  N44 --> N48["N48: bar families"]
  N34 --> N48
  N48 --> N35
  N45 --> N49["N49: time series and quantized tooltip"]
  N34 --> N49
  N44 --> N50["N50: geography and 040"]
  N43 --> N51["N51: network and hierarchy modules"]
  N39 --> N51
  N40 --> N51
  N47 --> N52["N52: multidimensional modules"]
  N41 --> N52
  N42 --> N52
  M --> N53["N53: species bars black"]
  M --> N54["N54: grayscale scatter brush"]
  M --> N55["N55: ranked language title and axes"]
  M --> N56["N56: histogram hover grayscale"]
  M --> N57["N57: stable records table layout"]
  M --> N58["N58: streamgraph legend"]
  M --> N59["N59: grouped language explorer menus"]
  M --> N60["N60: county hover"]
  M --> N61["N61: choropleth title and legend"]
  N51 --> N62["N62: tree layout menus"]
  N51 --> N63["N63: tighter treemap"]
  N51 --> N64["N64: circle label halo"]
  N41 --> N65["N65: matrix brushing and layout"]
  N42 --> N66["N66: parallel light mode and brush"]
  N53 --> N46
  N54 --> N46
  N56 --> N47
  N57 --> N47
  N55 --> N48
  N59 --> N48
  N58 --> N49
  N60 --> N50
  N61 --> N50
  N65 --> N52
  N66 --> N52
  classDef refactor fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
  class N45,N46,N47,N48,N49,N50,N52 refactor
  classDef done fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N15,N16,N18,N19,N20,N21,N22,N23,N24,N30,N31,N32,N33,N34,N38G,N39,N40,N41,N42,N43 done
  classDef ready fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N44,N51,N17,N53,N54,N55,N56,N57,N58,N59,N60,N61,N65,N66 ready
  class N62,N63,N64 refactor
  classDef held fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N38,V79,V83,V97,V111 held
  classDef maintainer fill:#fef3c7,stroke:#d97706,color:#78350f
  class N14 maintainer
```

N17 owns the first registry slot after N39; N25–N29 follow one at a time from fresh main, using the next available ID after 046. N38 (if its data gate passes) then N35–N37 use serialized metadata/registration slots; if N38 is held, N35–N37 proceed and N38 takes a later free slot. The graph's two branches after N29 express eligibility, not permission to edit the registry concurrently. The five completed [data reviews](POST_CLEANUP_PR_WAVE.md#completed-data-reviews) retain their downstream holds. N14 owns browser verification. N15 uses direct upstream GeoJSON instead of world-atlas; V86 is ready with explicit incomplete coverage. N18 permits only its reviewed migration subset; N19 permits annual data only. No runtime verification, recording or publication inferred.

### Publication source refactor (N43–N52)

See the [milestone board and ten individual PR scopes](PUBLICATION_SOURCE_REFACTOR.md). N43 is merged and N44 and N51 are ready. Engineering progress preserves the canonical count. N43 establishes the standards gate; N44–N47 establish successive local patterns. N48/N49 follow N34 for palette parity, with N48 feeding N35–N37. N51 follows N39/N40 and N52 follows N41/N42 to avoid same-file conflicts; if an owner elects to reverse a feature/refactor pair, update this graph and require the later PR to inherit the earlier contract. N17's existing slot and N25–N29 serialization are unchanged. N50 owns all of 040, coordinating with N47's brush/histogram conventions; N38 and N50 must serialize their changes to 040, but source-rights holds on N38 must not block N50 from refactoring the current NOAA implementation. This conditional order is documented rather than encoded as a hard prerequisite. N14 still gates 022–024 transition changes. No changes to source/data or implied validation.

### December 5 manual review (N53–N66)

[Fourteen dedicated scopes and execution board](DEC05_MANUAL_COURSE_REVIEW.md) add engineering-only follow-ups. N53–N61 and N65–N66 are ready; N62–N64 await N51. Feature-first for N46–N50 and N52 as shown; preserve N44/N51/N17 eligibility and the original N14 transition gate. If an overlapping refactor lands first, reconcile the relevant ordering explicitly. No new pedagogical nodes, registry slots, or completion credit. The N40/N41/N42 milestones remain done. The 024 work is layout-only and does not bypass N14.

## Proposed pedagogical additions (December 2 review)

See [N34–N42 scope and acceptance criteria](DEC02_MAIN_REVIEW_REFINEMENTS.md). The existing canonical curriculum remains the source-of-truth snapshot until implementation. On registration, add three chapter 7 lessons immediately after their respective vertical counterparts, with stable unused DAG identities and next free example IDs. Replace A040's title and prerequisites only when the approved replacement lands.

```mermaid
flowchart LR
  A027 --> HGrouped["Horizontal Grouped Bar Chart"]
  A028 --> HStacked["Horizontal Stacked Bar Chart"]
  A029 --> HNormalized["Horizontal Normalized Stacked Bar Chart"]
  A034 --> A040New["A040: Choropleth with Multidimensional Filtering"]
  A023 --> A040New
```

These are proposed pedagogical edges, not the engineering registration order. The existing 83-node graph remains unchanged; the new lessons would bring it to 86 nodes. The A040 replacement retains its stable identity. No new directory numbers or canonical IDs are reserved.

## Validation

Previous graph audit: 83 unique nodes and 117 pedagogical edges. Reconciled against course-curriculum.json on #114: 83 unique nodes, 117 pedagogical edges, 45 registered (including V912 mapped to 045), 38 planned. All nine PR workflows reported success; combined main deployment pending at review. No runtime or Mermaid render checks performed in that reconciliation. December 3 planning addition retains the canonical pedagogical graph and all prior engineering nodes/edges, adding N43–N52 only; no implementation or runtime credit.

### December 10 code-quality reconciliation (CQ01–CQ06)

[PR #175](https://github.com/vizhub-studio/constructing-visualizations/pull/175)
records an engineering-only quality pass across the 51 registered examples.
See [quality audit](EXAMPLE_QUALITY_AUDIT.md) for evidence and remaining gates.
CQ01–CQ06 complement the existing publication and review scopes; they do
not add lesson IDs, alter pedagogical edges, or mark overlapping N scopes
complete. N14 browser verification remains a prerequisite for transition
changes; the existing animation timing and reference behavior are preserved.

```mermaid
flowchart LR
  N43 --> CQ01[Responsive correctness]
  CQ01 --> CQ02[Lifecycle]
  CQ02 --> CQ03[React and D3 ownership]
  CQ03 --> CQ04[CSS]
  CQ03 --> CQ05[Readability]
  CQ04 --> CQ06[Regression checks]
  CQ05 --> CQ06
  N14 --> CQ06
```

Reconciliation with main f377570f7bca4fcc0c20d9db2a41a8a727ba99b8: N47's histogram-family
implementation takes precedence over the overlapping CQ05 decomposition.
CQ01/CQ02 retain their invalid-dimension fixes in N47's local modules;
no duplicate helper families or new pedagogical IDs are introduced.

CV-H01 closes source-level residuals after N47 (#176): 019 invalid-size guard
and detached transition cleanup, 020 lesson-order comment, and test-only timing
helper cleanup across 022–024. The focused browser spec supplements existing
N1/N10 checks. No new DAG identity or edge; N14 browser/visual evidence and
VizHub/book synchronization remain outstanding. See the N47 scope for details.
