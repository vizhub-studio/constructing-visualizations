# Natural Earth world country geometry

Natural Earth 1:110m Admin 0 Countries, upstream tag v5.1.2 (blob 1e6ab74c7042f97013be69ceec798be8e1aff27d), public domain. Source: https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_110m_admin_0_countries.geojson . Direct upstream GeoJSON substitutes for planned world-atlas v2.0.2 because its npm artifact is not in its GitHub tag. No world-atlas package data is redistributed. The generator strips unrelated properties, keeps native geometry and NE_ID, and uses only valid ISO_N3 numeric codes for M49 joins; unassigned IDs remain null. The source's geopolitical representations and coarse resolution are limitations. See unmatched.json for features without an M49 leaf. Not every M49 area has a polygon.

Reproduce with Node 24: `node public/datasets/world-country-geometry/generate.mjs` from repository root. No runtime dependency.
