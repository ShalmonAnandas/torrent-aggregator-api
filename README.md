# Torrent Aggregator API

A powerful API to aggregate torrent search results from multiple providers.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FShalmonAnandas%2Ftorrent-aggregator-api)

## Features

- Search for torrents across multiple providers.
- Unified JSON response format.
- Caching for faster responses.
- Easy to extend with new providers.
- Each result says which provider it came from (`source`).

## Sources

26 providers. Every one answers plain server requests or offers an official API; none
depends on getting past bot protection.

| Provider | Site | How it is searched | Content |
|----------|------|--------------------|---------|
| acgrip | acg.rip | RSS search feed | Anime (Chinese) |
| anibt | anibt.net | RSS search feed | Anime |
| bangumimoe | bangumi.moe | JSON API | Anime |
| bt4g | bt4gprx.com | RSS search feed | General (DHT search) |
| dmhy | share.dmhy.org | HTML | Anime (Chinese) |
| filemood | filemood.com | HTML | General (DHT search) |
| internetarchive | archive.org | Advanced search JSON API | Public domain and archives |
| knaben | api.knaben.org | JSON API | General (indexes many trackers) |
| limetorrents | limetorrents.fun | HTML | General |
| linuxtracker | linuxtracker.org | HTML | Linux distributions |
| mikan | mikanani.me | HTML | Anime (Chinese) |
| nekobt | nekobt.to | JSON API | Anime |
| nnmclub | nnmclub.to | HTML (windows-1251) | General (Russian) |
| nyaasi | nyaa.si | HTML | Anime |
| rutor | rutor.info | HTML | General (Russian) |
| shanaproject | shanaproject.com | HTML | Anime |
| showrss | showrss.info | RSS feed, filtered by the query | TV |
| subsplease | subsplease.org | JSON API | Anime |
| therarbg | therarbg.to | JSON listings | General (RARBG successor) |
| tokyotosho | tokyo-tosho.net | HTML | Japanese media |
| torlock | torlock.com | Official Torznab API | General |
| torrentfunk | torrentfunk.com | Official Torznab API | General |
| torrentgalaxy | torrentgalaxy.one | JSON listings | General |
| torrentscsv | torrents-csv.com | JSON API | General |
| yourbittorrent | yourbittorrent.com | Official Torznab API | General |
| yts | yts.pw | Official JSON API | Movies |

## Provider Status

Check the live status of all providers at: [https://aggregatorapi.shalmon.online/status](https://aggregatorapi.shalmon.online/status)

Status legend: ✅ working, ⚠️ no results for the probe query, ❌ failed/timeout, ⚪ retired provider.

<!-- STATUS_TABLE_START -->
| Provider | Status | Results | Latency | Note |
|----------|--------|---------|---------|------|
| 1337x | ❌ | 0 | 109ms | HTTP 403 from 1337x.to |
| Bitsearch | ❌ | 0 | 77ms | HTTP 403 from bitsearch.to |
| Ettv | ❌ | 0 | 348ms | UNABLE_TO_GET_ISSUER_CERT_LOCALLY from www.ettvcentral.com |
| Eztv | ❌ | 0 | 114ms | HTTP 403 from eztvx.to |
| Glodls | ❌ | 0 | 871ms | HTTP 401 from glodls.to |
| Kickass | ❌ | 0 | 226ms | HTTP 403 from kickasstorrents.to |
| Limetorrents | ❌ | 0 | 302ms | HTTP 403 from www.limetorrents.lol |
| Magnetdl | ❌ | 0 | 161ms | HTTP 403 from www.magnetdl.com |
| Nyaasi | ✅ | 75 | 1139ms |  |
| Piratebay | ❌ | 0 | 355ms | HTTP 403 from apibay.org |
| Rarbg | ⚪ | 0 | 0ms |  |
| Torlock | ❌ | 0 | 429ms | HTTP 403 from www.torlock.com |
| Torrentfunk | ❌ | 0 | 511ms | HTTP 403 from www.torrentfunk.com |
| Torrentgalaxy | ❌ | 0 | 489ms | ENOTFOUND from torrentgalaxy.to |
| Torrentproject | ⚠️ | 0 | 1296ms |  |
| Zooqle | ❌ | 0 | 661ms | HTTP 403 from zooqle.com |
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

Many providers are ported from [Jackett](https://github.com/Jackett/Jackett)'s indexer definitions (GPL-2.0) and from [Torrent-Api-py](https://github.com/Ryuk-me/Torrent-Api-py) (MIT). See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

## License

GNU General Public License v2.0 only. See [LICENSE](./LICENSE). The project moved from ISC to GPL-2.0 because it now includes code ported from Jackett.
