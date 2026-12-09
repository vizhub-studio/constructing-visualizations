# UN language census for ranked bars

**Use Åland Islands, census year 2020, for V56.** In the checked-in UNSD table 27 export, select area `Total` and sex `Both Sexes`. The four records are final de jure census figures with complete tabulation, published in 2024. Their footnote cells are empty. Label the residual category explicitly.

| Reported category | Population |
| ----------------- | ---------: |
| Swedish           |     25,986 |
| Other             |      2,738 |
| Finnish           |      1,405 |

The three rows sum to the reported total of 30,129. Display that total separately. Including it as a fourth bar would compare the whole census with its parts. Comparisons within this country and census use the same area, sex and method. Cross-country rankings require compatible language definitions and census dates.

## Snapshot checks

The full CSV at `c3f3400` has 43,861 observations across 92 countries or areas. There are zero blank population values, zero repeated country/year/area/sex/language keys, and 30,710 rows with footnotes. Preserve the source notes, raw values and reliability fields through filtering. Keep missing or suppressed values distinct from zero on refresh. Counts can be fractional in some other censuses.

Reproduce from the repository root with DuckDB SQL. Reading all fields as text preserves source values.

```sql
CREATE VIEW census AS SELECT * FROM read_csv(
  'public/datasets/un-population-by-language/un_population_by_language.csv', all_varchar=true);
SELECT count(*), count(DISTINCT country), count(*) - count(population),
  count(*) - count(DISTINCT (country, year, area, sex, language)), count(footnotes)
FROM census;
SELECT language, population, recordType, reliability, sourceYear, footnotes
FROM census WHERE country = 'Åland Islands' AND year = '2020'
  AND area = 'Total' AND sex = 'Both Sexes'
ORDER BY CAST(population AS DOUBLE) DESC;
```

For V78, review sex or residence categories within each census and exclude their total when comparing components. For V79, arithmetic agreement alone cannot establish mutually exclusive responses. Require the census definition and denominator. V86 still needs a verified country concordance and geometry. Retain UNSD attribution and review the [source notes and terms](../../public/datasets/un-population-by-language/README.md) before redistribution.
