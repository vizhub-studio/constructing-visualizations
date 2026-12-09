# N51 — Networks and hierarchy layouts

**Status:** planned; no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 035–037, 044–045. **Predecessors / coordination:** N43; N39 and N40 before overlapping source edits (or explicitly serialize/refactor first and require their scopes to inherit modules).

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 035 ForceDirectedNetwork.tsx (61), network.ts, starWarsNetwork.ts; 036 TreeOfWorldCountries.tsx (118); 037 Treemap.tsx (76), treemapModel.ts (111); 044 Dendrogram.tsx (75), dendrogram.ts; 045 CirclePacking.tsx (66), populationModel.ts (111).

- Extract renderNetwork and simulation lifecycle where substantial, preserving N39 pan/zoom/drag, transformed coordinates, isolate filtering and cleanup; N17 keeps its 046 slot and inherits the architecture when possible.
- Separate hierarchy construction, layout, nodes/links/labels and geometry in 036/044; preserve N40 smooth reversible Cartesian/radial changes and reduced motion, black nodes, gray links and dendrogram scroll/label behavior.
- 037/045 should use identical local population parsing, populationByCode and buildPopulationHierarchy modules where semantically identical; keep layout-specific treemap/pack and mark rendering separate. Preserve 2023 matched root/region totals, missing leaves, order and credits. Apply same architecture to future icicle/sunburst; audit any already landed derived examples without changing registration.
- Do not turn hierarchy model into an opaque generic framework; retain types near their meaningful boundaries.

## Tests and acceptance

Test simulation/tick cleanup, pan/zoom/reset and drag under transforms, hierarchy identities/topology, layout interpolation, reduced motion, population totals/missing leaves, rectangular containment and circle containment, labels and resize. Verify identical shared model logic and independent packaging.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.
