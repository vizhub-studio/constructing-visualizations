# Parallel coordinates data selection for 039

**Use the June 26, 2026 OpenRouter snapshot.** Plot a line per model across context length (tokens, log scale), input price and output price (USD per million tokens, linear scales with a shared zero-based domain). Multiply both per-token columns by one million. Keep the 26 zero-priced models. Exclude four rows with negative pricing from this price comparison, leaving 335 distinct models. Negative values are unusable for this lesson and their meaning is undocumented in the CSV. Keep the snapshot date visible.

| Snapshot and field                     |   Finite / rows | Range in source units | Zeros | Negatives |
| -------------------------------------- | --------------: | --------------------- | ----: | --------: |
| OpenRouter context_length (tokens)     |       339 / 339 | 4,095–10,000,000      |     0 |         0 |
| prompt_price_per_token (USD/token)     |       339 / 339 | −1–0.00015            |    26 |         4 |
| completion_price_per_token (USD/token) |       339 / 339 | −1–0.0006             |    26 |         4 |
| NASA pl_rade (Earth radii)             | 27,522 / 27,522 | 0.27–4,282.98         |     0 |         0 |
| pl_bmasse (Earth masses)               |  3,398 / 27,522 | 0.065–25,426.4        |     0 |         0 |
| pl_orbper (days)                       | 25,210 / 27,522 | 0.1120067–402,000,000 |     0 |         0 |
| st_teff (kelvin)                       | 26,354 / 27,522 | 575–27,730            |     0 |         0 |

All 339 model IDs are unique and complete on the three numeric axes. Requiring strictly positive prices would drop the free models and leave 309. The four negative-price IDs are openrouter/fusion, openrouter/pareto-code, openrouter/bodybuilder and openrouter/auto. Per-million linear prices cover $0–150 input and $0–600 output. Explain the visual compression of low prices or offer an explicitly labeled zero-preserving transform in a later lesson.

NASA has 27,522 parameter rows but only 4,740 distinct planet names. Its generator queries the Planetary Systems table with a radius filter and allows multiple parameter solutions per planet. Only 2,850 rows are complete and positive on all four proposed axes. A future planet-level chart needs a documented solution-selection rule, checks on extreme values, and coverage after that selection. A log scale alone cannot address repeated planets or incomplete mass estimates.

## Reproduction

Run from the repository root with DuckDB SQL. The summaries give numeric counts, extrema and missingness for each field.

```sql
CREATE VIEW models AS SELECT * FROM read_csv_auto('public/datasets/openrouter-models/openrouter_models.csv');
CREATE VIEW planets AS SELECT * FROM read_csv_auto('public/datasets/nasa-exoplanets/nasa_exoplanets.csv');
SUMMARIZE SELECT context_length, prompt_price_per_token, completion_price_per_token FROM models;
SUMMARIZE SELECT pl_rade, pl_bmasse, pl_orbper, st_teff FROM planets;
SELECT count(*), count(DISTINCT model_id), min(snapshot_date), max(snapshot_date),
  countif(context_length > 0 AND prompt_price_per_token >= 0 AND completion_price_per_token >= 0),
  countif(context_length > 0 AND prompt_price_per_token > 0 AND completion_price_per_token > 0),
  countif(prompt_price_per_token=0), countif(completion_price_per_token=0)
FROM models;
SELECT model_id FROM models WHERE least(prompt_price_per_token,completion_price_per_token)<0;
SELECT count(*), count(DISTINCT pl_name),
  countif(pl_rade>0 AND pl_bmasse>0 AND pl_orbper>0 AND st_teff>0) FROM planets;
```
