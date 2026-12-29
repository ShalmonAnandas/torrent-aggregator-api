// Calls every endpoint of the API and reports the status code, result count and
// a short excerpt of each response.
//
// Usage: BASE_URL=http://localhost:3000 node scripts/smoke-test.js
//
// The script exits with code 1 only when an endpoint answers with the wrong
// status code or the wrong JSON shape (a bug in this API). A provider that
// answers 200 with zero results is reported as a warning, because that depends
// on the third-party site, not on this code.

const fs = require('fs');

const BASE_URL = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const TIMEOUT_MS = Number(process.env.SMOKE_TIMEOUT_MS) || 120000;
const REPORT_JSON = process.env.SMOKE_REPORT_JSON || 'smoke-report.json';

// Same probe queries the /status endpoint uses.
// Same probe queries as the /status health check (src/services/aggregator.ts).
const PROVIDER_QUERIES = {
    acgrip: { query: 'one piece' },
    anibt: { query: 'one piece' },
    bangumimoe: { query: 'one piece' },
    dmhy: { query: 'one piece' },
    mikan: { query: 'one piece' },
    nekobt: { query: 'one piece' },
    nyaasi: { query: 'one piece' },
    shanaproject: { query: 'one piece' },
    subsplease: { query: 'one piece' },
    tokyotosho: { query: 'one piece' },
    internetarchive: { query: 'night of the living dead' },
    showrss: { query: 'the' },
    yts: { query: 'matrix' },
};

const excerptOf = (json, text) => {
    if (json && Array.isArray(json.data)) {
        const first = json.data[0];
        if (first === undefined) return 'data: []';
        if (typeof first === 'string') return `data: [${json.data.join(', ')}]`;
        if (first && first.name && first.status) {
            return json.data.map((p) => `${p.name}=${p.status}${p.results !== undefined ? `(${p.results})` : ''}${p.error ? ` [${p.error}]` : ''}`).join(', ');
        }
        if (first && first.name) {
            return `first: "${String(first.name).slice(0, 60)}" seeders=${first.seeders ?? '-'} size=${first.size ?? '-'} magnet=${first.magnet ? 'yes' : 'no'}`;
        }
    }
    if (json && json.error) return `error: ${json.error}`;
    return (text || '').replace(/\s+/g, ' ').slice(0, 120);
};

const call = async ({ name, method = 'GET', path, body, expectStatus, provider }) => {
    const url = `${BASE_URL}${path}`;
    const start = Date.now();
    const row = { name, method, path, body, expectStatus, provider };
    try {
        const res = await fetch(url, {
            method,
            headers: body ? { 'Content-Type': 'application/json' } : undefined,
            body: body ? JSON.stringify(body) : undefined,
            signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        const text = await res.text();
        let json = null;
        try { json = JSON.parse(text); } catch (_) { /* not JSON */ }
        row.status = res.status;
        row.ms = Date.now() - start;
        row.count = json && Array.isArray(json.data) ? json.data.length : undefined;
        row.excerpt = excerptOf(json, text);
        const shapeOk = expectStatus === 200 ? Boolean(json && Array.isArray(json.data)) : Boolean(json && json.error);
        if (res.status !== expectStatus || !shapeOk) {
            row.verdict = 'FAIL';
        } else if (expectStatus === 200 && row.count === 0) {
            row.verdict = 'WARN (0 results)';
        } else {
            row.verdict = 'PASS';
        }
    } catch (err) {
        row.status = 'ERR';
        row.ms = Date.now() - start;
        row.excerpt = err.message;
        row.verdict = 'FAIL';
    }
    return row;
};

const main = async () => {
    // Used only when /providers does not answer with JSON, so the remaining
    // endpoints are still called and reported.
    const FALLBACK_PROVIDERS = ['nyaasi', 'therarbg', 'yts', 'knaben', 'torrentscsv'];
    let providers = FALLBACK_PROVIDERS;
    try {
        const providersRes = await fetch(`${BASE_URL}/providers`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
        const text = await providersRes.text();
        const list = JSON.parse(text).data;
        if (Array.isArray(list) && list.length) providers = list;
    } catch (err) {
        console.log(`GET /providers did not return the provider list (${err.message}); using the built-in list.`);
    }

    const checks = [
        { name: 'List providers', path: '/providers', expectStatus: 200 },
        { name: 'Global search', path: '/?query=ubuntu', expectStatus: 200 },
        { name: 'Global search, page 2', path: '/?query=ubuntu&page=2', expectStatus: 200 },
        { name: 'Global search without query', path: '/', expectStatus: 400 },
        ...providers.map((p) => {
            const cfg = PROVIDER_QUERIES[p] || {};
            const q = encodeURIComponent(cfg.query || 'ubuntu');
            const page = cfg.page ? `&page=${cfg.page}` : '';
            return { name: `Provider ${p}`, path: `/providers/${p}?query=${q}${page}`, expectStatus: 200, provider: p };
        }),
        { name: 'Provider without query', path: '/providers/nyaasi', expectStatus: 400 },
        { name: 'Unknown provider', path: '/providers/doesnotexist?query=ubuntu', expectStatus: 404 },
        { name: 'Custom search (POST)', method: 'POST', path: '/search', body: { query: 'ubuntu', providers: ['nyaasi', 'therarbg', 'knaben', 'torrentscsv'] }, expectStatus: 200 },
        { name: 'Custom search without query', method: 'POST', path: '/search', body: { providers: ['nyaasi'] }, expectStatus: 400 },
        { name: 'Custom search without providers', method: 'POST', path: '/search', body: { query: 'ubuntu' }, expectStatus: 400 },
        { name: 'Provider status', path: '/status', expectStatus: 200 },
    ];

    const rows = [];
    for (const check of checks) {
        const row = await call(check);
        rows.push(row);
        console.log(`[${row.verdict}] ${row.method} ${row.path} -> ${row.status} (${row.ms}ms, ${row.count ?? '-'} items) ${row.excerpt}`);
    }

    fs.writeFileSync(REPORT_JSON, JSON.stringify({ baseUrl: BASE_URL, at: new Date().toISOString(), rows }, null, 2));

    const esc = (s) => String(s ?? '-').replace(/\|/g, '\\|');
    const md = [
        `### API smoke test against ${BASE_URL}`,
        '',
        '| Check | Request | Expected | Got | Items | Time | Verdict | Excerpt |',
        '|---|---|---|---|---|---|---|---|',
        ...rows.map((r) => `| ${esc(r.name)} | ${r.method} ${esc(r.path)}${r.body ? ` ${esc(JSON.stringify(r.body))}` : ''} | ${r.expectStatus} | ${r.status} | ${r.count ?? '-'} | ${r.ms}ms | ${r.verdict} | ${esc(r.excerpt).slice(0, 200)} |`),
    ].join('\n');
    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${md}\n`);

    const failed = rows.filter((r) => r.verdict === 'FAIL');
    const warned = rows.filter((r) => r.verdict.startsWith('WARN'));
    console.log(`\n${rows.length} checks: ${rows.length - failed.length - warned.length} pass, ${warned.length} warn, ${failed.length} fail`);
    if (failed.length) process.exit(1);
};

main().catch((err) => {
    console.error('Smoke test crashed:', err);
    process.exit(1);
});
