This file records the first snapshot; later monthly refreshes replace the archived files.

# Provenance

## Files

| File | Source URL | Retrieved | sha256 |
|---|---|---|---|
| xkb8-kh2a.csv.gz | https://data.cdc.gov/resource/xkb8-kh2a.csv?$limit=200000&$order=state,year,month,indicator (gzipped here; the uncompressed CSV is 17,866,258 bytes, 88,182 rows) | 2026-11-22 | 4f238f93a8d780edc8948d6d27b6278c2a52f98c5c0f437a6f2eeb9bee53808a (gzip); uncompressed CSV 0863901b3b71c4f7bfd77c63cd8a01fd30edf3d2a3a42f345e90dfcf17711ef2 |
| xkb8-kh2a-metadata.json | https://data.cdc.gov/api/views/xkb8-kh2a.json | 2026-11-22 | 37569a3d77c0b675cdb20d6e45ad36b1c00cd3359746d0353e77b98ab82da48b |

Dataset: National Center for Health Statistics, "VSRR Provisional Drug Overdose Death Counts", data.cdc.gov dataset xkb8-kh2a (https://data.cdc.gov/d/xkb8-kh2a). Rows last updated by CDC: 2026-11-10 15:03 UTC (`rowsUpdatedAt` 1794323014 in the metadata). Temporal coverage stated by CDC: 2015-01-01/2026-06-30. Update frequency stated by CDC: Monthly.

Fetched with a generic User-Agent (`datasets-commons-wrangler`) through the Socrata API, which data.cdc.gov provides for programmatic access. `scripts/fetch.mjs` repeats this (with `$limit=500000`) and replaces both files; compressed with Node `zlib.gzipSync` (level 9).

## Licence

The licence field of the data.cdc.gov dataset (shown on https://data.cdc.gov/d/xkb8-kh2a and in the API metadata at https://data.cdc.gov/api/views/xkb8-kh2a.json), quoted verbatim:

> "license": {"name": "Public Domain U.S. Government", "termsLink": "https://www.usa.gov/government-works"}

and `"licenseId": "USGOV_WORKS"`. The terms link redirects to https://www.usa.gov/government-copyright, which says (retrieved 2026-11-22): "Government work is something created by a U.S. government officer or employee as part of their official duties." and "You cannot use government materials in a way that implies endorsement by a government agency, official, or employee."

Publisher: National Center for Health Statistics (CDC), a US federal agency. Suggested citation (from the metadata): "National Center for Health Statistics. VSRR Provisional Drug Overdose Death Counts. Date accessed [Last accessed date]. Available from https://data.cdc.gov/d/xkb8-kh2a."

Note: CDC's general reuse page (https://www.cdc.gov/other/agencymaterials.html) returned HTTP 403 to our generic User-Agent on 2026-11-22, so it was not read or quoted; the licence above is from the dataset's own licence field.
