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
| Acgrip | ✅ | 30 | 969ms |  |
| Anibt | ✅ | 73 | 1197ms |  |
| Bangumimoe | ✅ | 27 | 398ms |  |
| Bt4g | ✅ | 15 | 318ms |  |
| Dmhy | ✅ | 80 | 607ms |  |
| Filemood | ❌ | 0 | 669ms | HTTP 429 from filemood.com |
| Internetarchive | ✅ | 50 | 662ms |  |
| Knaben | ✅ | 50 | 820ms |  |
| Limetorrents | ❌ | 0 | 393ms | HTTP 403 from www.limetorrents.fun |
| Linuxtracker | ❌ | 0 | 10016ms | ECONNABORTED from linuxtracker.org |
| Mikan | ✅ | 100 | 2107ms |  |
| Nekobt | ✅ | 50 | 1499ms |  |
| Nnmclub | ✅ | 50 | 1038ms |  |
| Nyaasi | ✅ | 75 | 1195ms |  |
| Rutor | ✅ | 100 | 1220ms |  |
| Shanaproject | ✅ | 50 | 1098ms |  |
| Showrss | ✅ | 41 | 733ms |  |
| Subsplease | ✅ | 90 | 1042ms |  |
| Therarbg | ❌ | 0 | 735ms | HTTP 403 from therarbg.to |
| Tokyotosho | ✅ | 49 | 1730ms |  |
| Torlock | ✅ | 50 | 1337ms |  |
| Torrentfunk | ✅ | 50 | 1428ms |  |
| Torrentgalaxy | ✅ | 42 | 1099ms |  |
| Torrentscsv | ✅ | 25 | 1215ms |  |
| Yourbittorrent | ✅ | 50 | 1484ms |  |
| Yts | ✅ | 24 | 1222ms |  |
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
