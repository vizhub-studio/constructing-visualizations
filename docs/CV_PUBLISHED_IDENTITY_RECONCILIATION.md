# CV-PUB-01 — Published identity reconciliation

Status: draft implementation scope, gated on VizHub AI Studio CV-IMP-01 and CV-IMP-02 verified inventory. 2026-12-12.

The registry has 56 examples and 36 stale not-published entries (021–056), despite many matching published numbered vizzes. Sidebar `src/App.tsx` only renders Open in VizHub when the registry has a URL. Example 001 has a confirmed duplicate under a new unnumbered ID after course #208. Do not choose new duplicate IDs or fabricate missing URLs.

## Scope
- Use the corrected import's verified inventory keyed by stable numeric example ID; inspect public owner, canonical ID and provenance, source parity and runtime separately. Preserve existing URLs, do not change directories, titles, curriculum or teaching order.
- Populate `docs/example-registry.json` vizhub id/url/status for confirmed canonical objects; keep unresolved examples explicitly unresolved with reasons. Distinguish located from runtime verified and source revision. Examples already observed include 021–051 (where present), 054–056; check every row, especially 052/053, whose book currently points to existing legacy visualizations rather than verified canonical imports. Do not use legacy examples as canonical source parity without review.
- Update stale publication counts in `docs/BOOK_COURSE_RECONCILIATION.md` and relevant DAG/status docs. Preserve 040 in course chapter 13; book deliberately excludes it.
- Add regression validation for unique canonical viz IDs/URLs, consistent status and stable IDs, and sidebar link rendering. Produce machine-readable reconciliation receipt for book and collections including verified ID, title, chapter, teachingOrder and source revision.

## Acceptance
All 56 entries accounted for; every asserted public link resolves to its intended canonical example, unresolved rows have explicit status, existing numbered links unchanged, no accidental duplicate links. Validate registry and browser navigation/link behavior, sample runtime and source parity (record unverified results, do not claim tests ran). No new examples or unrelated source changes.
