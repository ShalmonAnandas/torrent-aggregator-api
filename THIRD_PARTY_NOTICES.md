# Third-party notices

This project is licensed under the GNU General Public License, version 2 (see
`LICENSE`). Some providers are ported from the projects below. Each ported file
says at the top which project it came from.

## Jackett

- Project: https://github.com/Jackett/Jackett (indexer definitions in
  `src/Jackett.Common/Definitions`, read at commit `7c07d19`)
- License: GNU General Public License v2.0
- Ported definitions (site URLs, search paths, CSS selectors and field rules):
  acgrip, anibt, bangumi-moe, filemood, internetarchive,
  linuxtracker, mikan, noname-club, rutor, shanaproject, showrss,
  tokyotosho, yts.

Because these definitions are GPL-2.0, this repository moved from ISC to GPL-2.0.

## Torrent-Api-py

- Project: https://github.com/Ryuk-me/Torrent-Api-py (read at commit `3ece4cd`)
- Ported: the Torznab feed reader and the Torlock, TorrentFunk and
  YourBittorrent Torznab sites, TheRARBG and TorrentGalaxy (torrentgalaxy.one)
  JSON listings, YTS, Knaben, Torrents-CSV, SubsPlease, Tokyo Toshokan and DMHY,
  and the LimeTorrents domain change.
- License: MIT, reproduced below. MIT-licensed code may be included in a
  GPL-2.0 project as long as this notice is kept.

```
MIT License

Copyright (c) 2022 Neeraj Kumar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## torrent-aggregator-api by Nachiket Bhuta

- Project: https://github.com/nachiketbhuta/torrent-aggregator-api, the base of
  this project. Its package.json declares the ISC license, which permits reuse
  under GPL-2.0 with this notice kept:

```
Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

## Written for this project

nekoBT (from nekoBT's published API documentation) and BT4G (its RSS search
results). Both sites are listed on fmhy.net.
