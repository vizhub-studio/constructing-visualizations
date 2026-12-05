# Retail crossfilter benchmark

**Hold V111 publication pending release-specific license documentation.** The repository README identifies UCI and educational use. Retain a copy of the license and attribution for the exact release before distributing a benchmark package. The benchmark design is ready for comparison on the existing snapshot.

## Fixed input

Use `public/datasets/online-retail-ii/online_retail_ii.csv`, Git blob `485989bdd0352ab33990249b163a2f29bd4f28c8`, 8,406,274 bytes. The generator documents 127,530 month × country × stock-code groups. Raw workbook transaction counts would overstate the number of records scanned. Parse quoted CSV, preserve stock codes and country/month as strings, and validate the numeric quantity, revenue, invoice count and customer count. Preserve description. For a small comparison take every tenth parsed data row from offset zero; retain the full file for the primary result.

## Workload and oracle

Run the same ordered filters in each trial: all groups; July–December 2010 inclusive; add United Kingdom; replace country with France; clear month; clear all. For each state return selected row count, total quantity and revenue grouped by month, ordered by month. The reference implementation scans every row for each state. Compare results at every step before timing: keys, counts and quantities must match exactly; absolute error in each revenue total must be below £0.005. Distinct invoice/customer counts from different product groups cannot be added to count unique people or transactions.

## Measurement

Use identical production build, data, browser version, viewport, device scale, machine, OS, power mode and throttling settings. Record all of them and the commit in a run manifest. Alternate algorithm order. Run 30 independent cold page loads per algorithm with caches cleared; separately warm up five sequences and measure 30 more in the same tab. Report load/parse/index time separately from update compute time and event-to-next-painted-frame latency. Drive identical pointer inputs for the rendering trial. Record long tasks and missed frames. Compare DOM output and active filters after reset.

Report median and nearest-rank p95 for each step and trial class, trial count and raw timings. Measure heap after parsing, after indexing, at peak and after repeated resets using the same browser memory facility and isolation settings; record unavailable readings explicitly. Never compare heap readings across different APIs. Archive manifest, input identity, raw timings, expected totals and any equivalence failure. Runtime and memory claims await measured trials.
