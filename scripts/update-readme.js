const fs = require('fs');
const path = require('path');

// The status endpoint to read. The workflow starts the API inside the runner and
// points this at http://localhost:3000/status, so the job no longer depends on a
// custom domain staying online. Set STATUS_URL to read a deployed instance instead.
const STATUS_URL = process.env.STATUS_URL || 'http://localhost:3000/status';
const REQUEST_TIMEOUT_MS = Number(process.env.STATUS_TIMEOUT_MS) || 120000;
const README_PATH = path.join(__dirname, '..', 'README.md');

const fetchStatus = async () => {
    const res = await fetch(STATUS_URL, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const body = await res.text();
    if (!res.ok) {
        throw new Error(`GET ${STATUS_URL} returned HTTP ${res.status}: ${body.slice(0, 300)}`);
    }
    let json;
    try {
        json = JSON.parse(body);
    } catch (e) {
        throw new Error(`GET ${STATUS_URL} did not return JSON: ${body.slice(0, 300)}`);
    }
    if (!json || !Array.isArray(json.data)) {
        throw new Error(`GET ${STATUS_URL} returned JSON without a data array: ${body.slice(0, 300)}`);
    }
    return json;
};

const generateTable = (statusData) => {
    // statusData is expected to be { data: [ { name: '...', status: 'working'|'zero_results'|'failed'|'retired', results: 0, latency: 0 }, ... ] }

    const providers = statusData.data || [];
    const statusIcons = {
        working: '✅',
        zero_results: '⚠️',
        failed: '❌',
        retired: '⚪',
    };

    // Sort providers by name for consistency
    providers.sort((a, b) => a.name.localeCompare(b.name));

    const header = '| Provider | Status | Results | Latency | Note |\n|----------|--------|---------|---------|------|';

    const rows = providers.map(provider => {
        const statusIcon = statusIcons[provider.status] || '❌';
        const displayName = provider.name.charAt(0).toUpperCase() + provider.name.slice(1);
        const results = provider.results !== undefined ? provider.results : '-';
        const latency = provider.latency !== undefined ? `${provider.latency}ms` : '-';

        const note = provider.error ? String(provider.error).replace(/\|/g, '\\|') : '';

        return `| ${displayName} | ${statusIcon} | ${results} | ${latency} | ${note} |`;
    });

    return `${header}\n${rows.join('\n')}`;
};

const updateReadme = async () => {
    try {
        console.log(`Fetching status from ${STATUS_URL}...`);
        const statusData = await fetchStatus();
        console.log(`Status fetched for ${statusData.data.length} providers.`);

        const newTableContent = generateTable(statusData);

        console.log('Reading README.md...');
        let readmeContent = fs.readFileSync(README_PATH, 'utf8');

        const startMarker = '<!-- STATUS_TABLE_START -->';
        const endMarker = '<!-- STATUS_TABLE_END -->';

        const startIndex = readmeContent.indexOf(startMarker);
        const endIndex = readmeContent.indexOf(endMarker);

        if (startIndex === -1 || endIndex === -1) {
            console.error('Markers not found in README.md');
            process.exit(1);
        }

        const before = readmeContent.substring(0, startIndex + startMarker.length);
        const after = readmeContent.substring(endIndex);

        const newReadmeContent = `${before}\n${newTableContent}\n${after}`;

        console.log('Writing to README.md...');
        fs.writeFileSync(README_PATH, newReadmeContent);
        console.log(newTableContent);
        console.log('README.md updated successfully.');

    } catch (error) {
        console.error('Error updating README:', error);
        process.exit(1);
    }
};

updateReadme();
