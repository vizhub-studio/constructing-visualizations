# Star Wars episode network review

**Episode IV passes structural and dataset licensing checks.** Use episode `4` from both CSVs. Its 22 characters and 60 undirected pairs make a manageable node-link diagram or symmetric 22 × 22 matrix. 035 remains synthetic until its separate implementation PR; then unlock V92/V93 with local attribution.

The two CSVs contain 298 node rows and 1013 edge rows across eight partitions. Episode counts (nodes/edges) are I 38/135, II 33/101, III 25/65, IV 22/60, V 21/55, VI 20/55, VII 27/92 and aggregate 112/450. Each partition had zero duplicate character IDs, duplicate unordered pairs, self-links or edges with missing endpoints. Every weight is a positive integer. Episode IV weights range from 1 to 26 shared scenes. Character IDs are episode-scoped. Stacking the aggregate partition with film partitions would count overlapping interactions.

Gabasova's generator data represent joint scene interactions. The allCharacters variant supplements R2-D2 and Chewbacca with mentions. An edge's ordering is arbitrary. Use its weight for both symmetric cells in V93 and one link in 035/V92. Node value counts scenes and is a separate measure.

The [Zenodo dataset record](https://zenodo.org/records/1411479) explicitly identifies [CC BY 3.0 Unported](https://creativecommons.org/licenses/by/3.0/) for version 1.0.1, and links the corresponding tagged [data repository](https://github.com/evelinag/star-wars-network-data/tree/1.0.1). Citation: Evelina Gabasova (2016), _Star Wars social network_, DOI 10.5281/zenodo.1411479. On 2026-12-02, all eight allCharacters interaction JSON files used by the previous generator had identical Git blob SHAs in the original generation repository and the licensed tag. Independently applying the existing JSON-to-CSV transformation to the tagged files reproduced both checked-in CSVs byte-for-byte (298 node rows, 1,013 edge rows). The generator now points to the tagged release. No CSV bytes changed.

CC BY 3.0 permits adaptation and redistribution, including commercial use, with attribution, source and license links, indication of changes, no implied endorsement and no additional restrictions. Retain the [dataset notice](../../public/datasets/starwars-social-network/LICENSE.md) with downloads and include credit in each lesson and exported derivative. This clearance is for the dataset, not unrelated Star Wars artwork or other IP. The former license hold is resolved; no further N6 investigation is required.

## Reproduce the graph checks

Run from the repository root using DuckDB SQL.

```sql
CREATE VIEW nodes AS SELECT * FROM read_csv_auto('public/datasets/starwars-social-network/starwars_nodes.csv');
CREATE VIEW edges AS SELECT * FROM read_csv_auto('public/datasets/starwars-social-network/starwars_edges.csv');
SELECT episode, count(*), count(*) - count(DISTINCT name) AS repeated_ids
FROM nodes GROUP BY episode ORDER BY episode;
SELECT e.episode, count(*) AS edges,
  count(*) - count(DISTINCT (least(source,target), greatest(source,target))) AS repeated_pairs,
  count(*) FILTER (WHERE source = target) AS loops,
  count(*) FILTER (WHERE a.name IS NULL OR b.name IS NULL) AS dangling,
  min(e.value), max(e.value),
  count(*) FILTER (WHERE e.value IS NULL OR e.value <= 0 OR e.value != floor(e.value)) AS invalid_weights
FROM edges e LEFT JOIN nodes a ON (a.episode,a.name) = (e.episode,e.source)
LEFT JOIN nodes b ON (b.episode,b.name) = (e.episode,e.target)
GROUP BY e.episode ORDER BY e.episode;
```
