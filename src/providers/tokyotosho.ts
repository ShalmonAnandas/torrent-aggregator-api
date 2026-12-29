// Tokyo Toshokan, a BitTorrent library for Japanese media. Each torrent spans two
// table rows. Ported from Torrent-Api-py (MIT, Copyright (c) 2022 Neeraj Kumar),
// torrent_api/_sites/tokyotosho.py, and the Jackett Tokyo Toshokan definition
// (GPL-2.0). See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { hashFrom, toNumber } from "./lib/format";

// tokyotosho.info and .se redirect to a Cloudflare check, per Torrent-Api-py
const BASE_URL = "https://www.tokyo-tosho.net";

export const tokyoTosho = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const params = new URLSearchParams({ terms: query, type: "0", page });
        const $ = load(await getText(`${BASE_URL}/search.php?${params}`));
        const rows: Torrent[] = [];
        let item: Torrent | null = null;
        $("table.listing tr").each((_, tr) => {
            const row = $(tr);
            const top = row.find("td.desc-top");
            const bottom = row.find("td.desc-bot");
            if (top.length) {
                const torrent = top.find('a[type="application/x-bittorrent"]').first();
                if (!torrent.length) {
                    item = null;
                    return;
                }
                const magnet = top.find('a[href^="magnet:"]').attr("href");
                const details = row.find("td.web a[href*='details.php']").attr("href");
                item = {
                    name: torrent.text().trim(),
                    url: details ? new URL(details, BASE_URL + "/").toString() : undefined,
                    magnet,
                    torrentLink: torrent.attr("href"),
                    infoHash: hashFrom(magnet),
                    category: (row.find("span[class^=sprite_cat-]").attr("class") || "").replace("sprite_cat-", ""),
                };
                rows.push(item);
            } else if (bottom.length && item) {
                const text = bottom.text();
                const size = /Size:\s*([\d.]+\s*[KMGT]?i?B)/.exec(text);
                const date = /Date:\s*([\d-]+ [\d:]+) UTC/.exec(text);
                const by = /Submitter:\s*([^|]+)/.exec(text);
                if (size) item.size = size[1];
                if (date) item.dateUploaded = date[1];
                if (by) item.uploadedBy = by[1].trim();
                const stats = /S:\s*(\d+)\s*L:\s*(\d+)\s*C:\s*(\d+)/.exec(row.find("td.stats").text());
                if (stats) {
                    item.seeders = toNumber(stats[1]);
                    item.leechers = toNumber(stats[2]);
                    item.downloads = stats[3];
                }
                item = null;
            }
        });
        return rows;
    });
