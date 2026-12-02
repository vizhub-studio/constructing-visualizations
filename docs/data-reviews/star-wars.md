# Star Wars episode network review

**Episode IV passes the structural checks. Hold redistribution in 035, V92 and V93 pending a dataset-specific license record.** Use episode `4` from both CSVs. Its 22 characters and 60 undirected pairs make a manageable node-link diagram or symmetric 22 × 22 matrix. Keep 035's synthetic input in place.

The two CSVs contain 298 node rows and 1013 edge rows across eight partitions. Episode counts (nodes/edges) are I 38/135, II 33/101, III 25/65, IV 22/60, V 21/55, VI 20/55, VII 27/92 and aggregate 112/450. Each partition had zero duplicate character IDs, duplicate unordered pairs, self-links or edges with missing endpoints. Every weight is a positive integer. Episode IV weights range from 1 to 26 shared scenes. Character IDs are episode-scoped. Stacking the aggregate partition with film partitions would count overlapping interactions.

Gabasova's generator data represent joint scene interactions. The allCharacters variant supplements R2-D2 and Chewbacca with mentions. An edge's ordering is arbitrary. Use its weight for both symmetric cells in V93 and one link in 035/V92. Node value counts scenes and is a separate measure.

Neither checked upstream README documents the MIT data license previously asserted in the course README. Record the license attached to the DOI release or an explicit permission statement and the required attribution before redistribution. Citation requested by the author: Evelina Gabasova (2016), *Star Wars social network*, DOI 10.5281/zenodo.1411479. [Generation repository](https://github.com/evelinag/StarWars-social-network) · [Author's data repository](https://github.com/evelinag/star-wars-network-data).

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
