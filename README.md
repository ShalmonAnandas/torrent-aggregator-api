# Torrent Aggregator API

A powerful API to aggregate torrent search results from multiple providers.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FShalmonAnandas%2Ftorrent-aggregator-api)

## Features

- Search for torrents across multiple providers.
- Unified JSON response format.
- Caching for faster responses.
- Easy to extend with new providers.

## Provider Status

Check the live status of all providers at: [https://aggregatorapi.shalmon.online/status](https://aggregatorapi.shalmon.online/status)

Status legend: ✅ working, ⚠️ no results for the probe query, ❌ failed/timeout, ⚪ retired provider.

<!-- STATUS_TABLE_START -->
| Provider | Status | Results | Latency | Note |
|----------|--------|---------|---------|------|
| 1337x | ❌ | 0 | 145ms | HTTP 403 from 1337x.to |
| Bitsearch | ❌ | 0 | 100ms | HTTP 403 from bitsearch.to |
| Ettv | ❌ | 0 | 264ms | UNABLE_TO_GET_ISSUER_CERT_LOCALLY from www.ettvcentral.com |
| Eztv | ❌ | 0 | 127ms | HTTP 403 from eztvx.to |
| Glodls | ❌ | 0 | 472ms | DEPTH_ZERO_SELF_SIGNED_CERT from glodls.to |
| Kickass | ❌ | 0 | 216ms | HTTP 403 from kickasstorrents.to |
| Limetorrents | ❌ | 0 | 431ms | HTTP 403 from www.limetorrents.lol |
| Magnetdl | ❌ | 0 | 159ms | HTTP 403 from www.magnetdl.com |
| Nyaasi | ✅ | 75 | 1076ms |  |
| Piratebay | ❌ | 0 | 500ms | HTTP 403 from apibay.org |
| Rarbg | ⚪ | 0 | 0ms |  |
| Torlock | ❌ | 0 | 554ms | HTTP 403 from www.torlock.com |
| Torrentfunk | ❌ | 0 | 609ms | HTTP 403 from www.torrentfunk.com |
| Torrentgalaxy | ❌ | 0 | 561ms | ENOTFOUND from torrentgalaxy.to |
| Torrentproject | ⚠️ | 0 | 1299ms |  |
| Zooqle | ❌ | 0 | 675ms | HTTP 403 from zooqle.com |
<!-- STATUS_TABLE_END -->

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ShalmonAnandas/torrent-aggregator-api.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

```bash
npm start
```

The server will start at `http://localhost:3000`.

## API Documentation

You can import the Postman collection to explore the API:

[Download Postman Collection](./torrent_aggregator_postman_collection.json)

## Acknowledgements

Special thanks to [Nachiket Bhuta](https://github.com/nachiketbhuta) for providing the base for this project in [torrent-aggregator-api](https://github.com/nachiketbhuta/torrent-aggregator-api.git).
