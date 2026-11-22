// Build data/*.csv from archive/xkb8-kh2a.csv.gz (CDC NCHS VSRR Provisional
// Drug Overdose Death Counts). Deterministic; plain Node, no dependencies.
// Usage: node scripts/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const raw = gunzipSync(readFileSync(join(root, 'archive/xkb8-kh2a.csv.gz'))).toString('utf8');

function parseCsv(text) {
  const rows = []; let row = []; let field = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter(r => r.length > 1).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
// CDC indicator label -> short id (order = output order)
const INDICATORS = [
  ['Number of Drug Overdose Deaths', 'all_drugs'],
  ['Opioids (T40.0-T40.4,T40.6)', 'opioids'],
  ['Synthetic opioids, excl. methadone (T40.4)', 'synthetic_opioids'],
  ['Psychostimulants with abuse potential (T43.6)', 'psychostimulants'],
  ['Cocaine (T40.5)', 'cocaine'],
  ['Heroin (T40.1)', 'heroin'],
  ['Natural & semi-synthetic opioids (T40.2)', 'natural_semisynthetic_opioids'],
  ['Methadone (T40.3)', 'methadone'],
];
const IND = new Map(INDICATORS);
const ORDER = new Map(INDICATORS.map(([, id], i) => [id, i]));

function monthEnd(year, monthName) {
  const m = MONTHS.indexOf(monthName);
  if (m < 0) throw new Error(`Unknown month ${monthName}`);
  const last = new Date(Date.UTC(+year, m + 1, 0)).getUTCDate();
  return `${year}-${String(m + 1).padStart(2, '0')}-${String(last).padStart(2, '0')}`;
}
function int(v) {
  if (v === '') return '';
  const n = Number(v);
  if (!Number.isInteger(n)) throw new Error(`Not an integer: ${v}`);
  return String(n);
}
function num(v) { return v === '' ? '' : String(Number(Number(v).toFixed(2))); }
function note(fn) {
  if (/suppressed/i.test(fn)) return 'suppressed';
  if (/low data quality/i.test(fn)) return 'low_quality';
  return '';
}
const esc = v => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
const toCsv = (cols, rows) => [cols.join(','), ...rows.map(r => cols.map(c => esc(r[c])).join(','))].join('\n') + '\n';

const rows = parseCsv(raw);
for (const r of rows) if (r.period !== '12 month-ending') throw new Error(`Unexpected period ${r.period}`);

const deaths = [];
const quality = new Map();
for (const r of rows) {
  const date = monthEnd(r.year, r.month);
  const key = `${r.state}|${date}`;
  if (!quality.has(key)) quality.set(key, { date, jurisdiction: r.state, jurisdiction_name: r.state_name, all_cause_deaths: '', percent_complete: '', percent_pending_investigation: '', percent_with_drugs_specified: '' });
  const q = quality.get(key);
  if (r.indicator === 'Number of Deaths') q.all_cause_deaths = int(r.data_value);
  if (r.indicator === 'Percent with drugs specified') q.percent_with_drugs_specified = num(r.data_value);
  if (r.indicator === 'Number of Drug Overdose Deaths') {
    q.percent_complete = num(r.percent_complete);
    q.percent_pending_investigation = num(r.percent_pending_investigation);
  }
  const id = IND.get(r.indicator);
  if (!id) continue;
  deaths.push({
    date, jurisdiction: r.state, jurisdiction_name: r.state_name, indicator: id,
    reported_deaths: int(r.data_value), predicted_deaths: int(r.predicted_value),
    note: note(r.footnote),
    incomplete: /Underreported due to incomplete data/i.test(r.footnote) ? 'true' : 'false',
  });
}

const byJurDate = (a, b) => (a.jurisdiction === 'US' ? -1 : 0) - (b.jurisdiction === 'US' ? -1 : 0)
  || a.jurisdiction.localeCompare(b.jurisdiction) || a.date.localeCompare(b.date);
deaths.sort((a, b) => byJurDate(a, b) || ORDER.get(a.indicator) - ORDER.get(b.indicator));
const qrows = [...quality.values()].sort(byJurDate);

const seen = new Set();
for (const d of deaths) { const k = `${d.jurisdiction}|${d.date}|${d.indicator}`; if (seen.has(k)) throw new Error(`Duplicate ${k}`); seen.add(k); }

writeFileSync(join(root, 'data/overdose-deaths.csv'), toCsv(['date','jurisdiction','jurisdiction_name','indicator','reported_deaths','predicted_deaths','note','incomplete'], deaths));
writeFileSync(join(root, 'data/reporting-quality.csv'), toCsv(['date','jurisdiction','jurisdiction_name','all_cause_deaths','percent_complete','percent_pending_investigation','percent_with_drugs_specified'], qrows));
console.log(`overdose-deaths.csv: ${deaths.length} rows; reporting-quality.csv: ${qrows.length} rows`);
