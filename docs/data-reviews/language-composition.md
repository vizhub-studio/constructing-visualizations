# Language comparison and composition gate (N7)

**Scope:** within-census sex and residence comparability, overlapping categories
and denominators for V78 (compare language groups across sex or residence) and
V79 (part-to-whole composition). No lesson is implemented here. Builds on the
[language census review](language-census.md); V56 uses only its Total / Both
Sexes slice.

## Decision

| Lesson | Outcome | Condition |
| --- | --- | --- |
| V78 | **Pass, conditional on CI** | Use Åland Islands 2020 only. `tests/unit/n7-language-composition.test.mjs` must pass: complete 3 × 3 × 4 grid, one methodology, sex and residence additivity. If any assertion fails, V78 is on hold and this table must be updated. |
| V79 | **Hold** | Arithmetic closure is necessary but not sufficient. Cite the census definition showing one reported language per person (no multiple responses) and that `Total` is the population denominator before implementation. |

## Slice and grid

UNSD table 27, country `Åland Islands`, year `2020`. The census reports three
areas (`Total`, `Urban`, `Rural`), three sexes (`Both Sexes`, `Male`, `Female`)
and four language categories (`Swedish`, `Finnish`, `Other`, `Total`), 36
observations. The 2000 census has only the `Total` area and is not combined with
2020.

The tests assert, for this census:

1. Exactly one observation for each area × sex × language cell, with a finite,
   non-negative population. Missing values would be a hold, never zero.
2. One record type, reliability and source year across all 36 cells, so cells
   are comparable without method adjustment.
3. `Male + Female = Both Sexes` for every area and language.
4. `Urban + Rural = Total` for every sex and language.
5. `Swedish + Finnish + Other = Total` language for every area and sex.

## Rules for V78

- Compare components only: never plot `Both Sexes` beside `Male`/`Female`, or
  `Total` area beside `Urban`/`Rural`. Those totals are sums of the parts shown.
- Never show the `Total` language category as a bar.
- When comparing groups of different size, use shares whose denominator is the
  `Total` language row of the same area and sex, and label the denominator.
- Do not compare across countries or census years. Definitions and dates differ
  (see the language census review).
- `Other` is a residual category; label it as such.

## Why V79 is held

Check 5 shows the parts add up to the total, but that alone does not show the
categories are mutually exclusive. A census that records several languages per
person can still publish a residual that forces closure. The UNSD export does
not carry the language definition (mother tongue, main language or languages
spoken). Required to lift the hold: a citation from UNSD metadata or the national
statistical office defining the variable as a single reported language, and
confirmation that the denominator is the de jure population. Then a part-to-whole
encoding (stacked or normalized bars) is valid within this census.

## Reproduction

```sh
npm run test:unit
```

The tests read the checked-in CSV directly; they do not depend on any example
code. CI runs them as part of `npm run validate:examples`.
