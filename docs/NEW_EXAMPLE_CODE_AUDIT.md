# New example code audit and remediation wave

Static review, 2026-12-02, of all 19 entry components 022–040, the local Histogram components in 022–024, representative Penguin loaders, and earlier reference implementations. Compared against [coding style](DATA_VISUALIZATION_CODING_STYLE.md) and the [example creation skill](../.pi/skills/example-creation/SKILL.md). This is not a complete helper-by-helper, manifest, runtime or schema audit.

## Canonical patterns

014 Scatter Plot with Menus is the primary reference for interactive charts: local dataset/dimensions/scale hooks, typed accessors, parent-owned state, named constants and React Marks/Axes/Labels/EncodingMenu layers calling typed D3 render helpers. 008 supplies the title (20px), axis labels (14px), explicit margin and offset conventions; 013 supplies interactive legend and hover coordination; 020 is the simpler static chart reference. Copy helpers locally; never import another numbered example. Avoid unnecessary wrappers and generic frameworks.

## Findings

| Example | Observed issue / strength and remediation                                                                                                                                                                                                                                                                                 |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 022     | Local loader and renderMarks, memoized plot, separate brush lifecycle/sync are good; selected bins fall back to empty before plot exists and loader only logs errors. Distinguish unavailable/empty/error; label axes and simplify single histogram wrapper.                                                              |
| 023     | Same histogram/brush structure; preserve stable full-data domains and independent filters; add axis labels, explicit load/error states, tests for intersection/reset/resize.                                                                                                                                              |
| 024     | Same histogram strengths; Object.values cells depend on property order while headers are hard-coded. Use typed column accessors and explicit row identity. HTML table JSX is appropriate.                                                                                                                                 |
| 025     | Dense effect and hard-coded mark geometry, fixed viewBox; static row labels via D3. Use larger marks, bordered panels, responsive layout, JSX static labels, typed render helper; preserve eight channels and vary only intended channel.                                                                                 |
| 026     | Inline multi-dataset fetch, scale creation and joins; incomplete row types to verify, no axis labels, blue bars. Local full-row loaders, memoized scales, named accessors/renderBars, black bars, 008 typography; labels Population and Country, preserve ranking.                                                        |
| 027     | Local Penguin loader and memoized rollup; scales and marks inline; missing axis labels, fallback band positions. Local renderBars, memoized nested bands, named margins, Island / Count labels while Penguins remains.                                                                                                    |
| 028     | Same inline scales/joins; manual accumulation instead of d3.stack; missing labels. Teach d3.stack using current Penguin counts, label Island / Count, preserve category order/color.                                                                                                                                      |
| 029     | Manual normalization, fallback positions and zero-denominator handling; missing labels. Use stackOffsetExpand with valid positive totals; Island / Share (%) labels, test totals.                                                                                                                                         |
| 030     | Inline FRED fetch, scale and joins; blue single series and redundant legend. Extract full-row loader, memoized scales/renderLine, black line, Date / Unemployment Rate (%) labels, preserve gaps and data.                                                                                                                |
| 031     | Same inline FRED architecture; static colored text legend. Port 013 local ColorLegend pattern with parent-owned hovered series, dim non-hovered lines and restore on leave; Date / Rate (%) labels; stable domains and keyboard focus parity.                                                                             |
| 032     | Inline ATUS loader, stack/scales/rendering mixed in effect; missing categories silently treated as zero. Separate local loader, memoized model and scales, renderAreas, named constants; verify zero semantics, meaningful labels/legend and stream offset.                                                               |
| 033     | Inline GeoJSON fetch and map rendering; blue fill and visible header/footer. Black county fills, thin white boundaries, map-only layout, remove visible title/subtext; preserve accessible name and move provenance to docs. Extract local geometry hook and renderCounties.                                              |
| 034     | Two inline loaders, projection/scale/rendering mixed; text-only color key. Local full-schema hooks, memoized FIPS join/projection/color scale, typed render helper; explicit missing values and readable legend.                                                                                                          |
| 035     | Simulation cleanup and cloned nodes are good; force constants and joins/ticks inline; repeated coordinate fallbacks. Extract local simulation/render helpers where useful, named parameters and guarded geometry. Keep synthetic baseline until Star Wars subset is verified.                                             |
| 036     | Memoized stratify and copied hierarchy are good; inline CSV loader casts without schema validation, layout/render joins mixed. Local typed full-row hook, named hierarchy accessors, memoized layout and typed link/node helpers; preserve Cartesian/radial modes.                                                        |
| 037     | Memoized aggregation and D3 hierarchy are good; unnamed accessors and inline layout/joins, implicit ordinal domain. Extract named accessors, memoized hierarchy/layout, renderCells; validate M49 population hierarchy before data substitution.                                                                          |
| 038     | Local loader and D3 nested joins; fallback fake domains, scale/filter recomputation inside render effect, implicit ordinal domain. Memoize per-field extents and per-cell data, typed render helper, meaningful labels; preserve current data pending ACS/CDC join validation.                                            |
| 039     | Parent brush state and memoized scales are good; selected rows default to [] when unloaded, fake extents, brush rebuilt on every filter change. Separate brush install/cleanup and sync as in 022; memoized complete-case data and typed render helpers; test reset/resize.                                               |
| 040     | Inline three-source loading, raw casts, derived state lookup in loader, mixed map/bar/axis effects; zero count shown before loading. Keep raw inputs intact, derive joins and counts in memo, separate map and histogram layers, stable color domain; preserve keyboard selection and state-level (not county) semantics. |

## First wave (merged)

Q1 merged in #59, Q2 in #58, and Q3–Q13 in #60–#70 respectively. Browser and CI acceptance remains unverified here. See the [next PR wave](POST_CLEANUP_PR_WAVE.md) for follow-up.

These are engineering tasks, not extra curriculum nodes. Each targets main, preserves permanent IDs, datasets and existing behavior except requested improvements, and includes relevant tests. No cross-example imports. Parallel where file scopes are disjoint.

| Task | Scope                                                                   | Prerequisites          |
| ---- | ----------------------------------------------------------------------- | ---------------------- |
| Q1   | 022–024 crossfiltering, histogram and records-table cleanup             | none                   |
| Q2   | 025 larger marks and bordered channel panels                            | none                   |
| Q3   | 026 ranked population styling, labels and architecture                  | none                   |
| Q4   | 027–029 composition architecture and X/Y labels using existing Penguins | none; **Pew excluded** |
| Q5   | 030 single black line, labels and architecture                          | none                   |
| Q6   | 031 interactive legend from 013, labels and architecture                | none; copy locally     |
| Q7   | 032 streamgraph architecture and missing-category validation            | none                   |
| Q8   | 033 black map, no title or subtitle, local hooks/render helper          | none                   |
| Q9   | 034 county choropleth architecture and legend                           | none                   |
| Q10  | 035 force simulation/render lifecycle                                   | none                   |
| Q11  | 036–037 hierarchy architecture                                          | none                   |
| Q12  | 038–039 multivariate scales, filtering and brush lifecycle              | none                   |
| Q13  | 040 coordinated map/histogram layers and loaders                        | none                   |

After the relevant cleanup, dataset substitutions can be separate PRs: Star Wars for 035 (after provenance/subset validation), M49 population for 037 (after join validation), ACS/CDC county data for 038 (after FIPS and vintage validation), NASA Exoplanets or OpenRouter for 039 (choose after schema and missing-value review). Do not require unrelated cleanup tasks to merge first.

The initial wave retained Penguins; subsequent #79, #80 and #82 migrated 027–029 to the existing Pew snapshot with explicit authorization. Newer data refresh remains blocked on licensing; this does not establish broader redistribution rights.

## Follow-up reconciliation

PRs #72–#88 are merged. V76 is 041; #73 adds sidebar arrows, #74 refines marks/channels, #76–#77 and #83/#85/#86 standardize chart layout, #79/#80/#82 switch composition examples to the existing Pew snapshot, and #88 switches 037 to world population. Dataset reviews #75/#78/#81/#84/#87 establish their respective gates, not blanket runtime acceptance. The findings above are historical observations, not a current defect list.

Next PR N1 ports animation from [Multidimensional Filtering](https://vizhub.com/curran/multidimensional-filtering) into 023: staggered 750 ms enter, 40 ms per bin, 70 ms linear updates/exits, interruption and cleanup, stable scales, existing React/D3 architecture. See [next-wave scope](POST_CLEANUP_PR_WAVE.md).

## Acceptance

Follow the style guide; verify full rows/columns and null versus empty/error semantics, valid finite domains and named accessors; local resize/data hooks, React-owned structure and static labels, typed D3 joins; stable interaction state and cleanup. Run registry validation, lint, build, formatting and relevant unit/browser checks in GitHub CI; visually verify at desktop/mobile sizes before recording. Source audit does not establish passing CI or rendering.
