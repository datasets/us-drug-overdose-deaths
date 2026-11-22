// Download the latest CDC NCHS "VSRR Provisional Drug Overdose Death Counts"
// (data.cdc.gov dataset xkb8-kh2a) via its Socrata API into archive/.
// Usage: node scripts/fetch.mjs   (then: node scripts/build.mjs)
import { writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const UA = { 'User-Agent': 'datasets-commons-wrangler' };
const DATA_URL = 'https://data.cdc.gov/resource/xkb8-kh2a.csv?$limit=500000&$order=state,year,month,indicator';
const META_URL = 'https://data.cdc.gov/api/views/xkb8-kh2a.json';

async function get(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

const csv = await get(DATA_URL);
const lines = csv.toString('utf8').split('\n').filter(Boolean).length - 1;
if (lines < 50000) throw new Error(`Only ${lines} rows returned; refusing to overwrite archive`);
const meta = await get(META_URL);
JSON.parse(meta.toString('utf8')); // must be valid JSON

writeFileSync(join(root, 'archive/xkb8-kh2a.csv.gz'), gzipSync(csv, { level: 9 }));
writeFileSync(join(root, 'archive/xkb8-kh2a-metadata.json'), meta);
console.log(`Fetched ${lines} rows`);
