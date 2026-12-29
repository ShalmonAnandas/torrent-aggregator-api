// LinuxTracker, a tracker for Linux distributions. Ported from the Jackett
// LinuxTracker definition (GPL-2.0). See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { buildMagnet, toNumber } from "./lib/format";

const BASE_URL = "https://linuxtracker.org";

export const linuxTracker = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        if (Number(page) > 1) return [];
        const $ = load(await getText(`${BASE_URL}/torrents/?q=${encodeURIComponent(query)}`));
        const rows: Torrent[] = [];
        $("table.torrent-table > tbody > tr").each((_, tr) => {
            const a = $(tr).find("a.torrent-name").first();
            const href = a.attr("href") || "";
            const name = a.text().trim();
            if (!name) return;
            const m = /\/torrents\/(\w+)\//.exec(href);
            const infoHash = m && /^[a-fA-F0-9]{40}$/.test(m[1]) ? m[1].toLowerCase() : undefined;
            rows.push({
                name,
                url: new URL(href, BASE_URL).toString(),
                magnet: infoHash ? buildMagnet(infoHash, name) : undefined,
                infoHash,
                category: $(tr).find("span.category-badge").text().trim(),
                dateUploaded: $(tr).find("td:nth-child(3)").text().trim(),
                size: $(tr).find("td:nth-child(4)").text().trim(),
                seeders: toNumber($(tr).find("td.seeds").text()),
                leechers: toNumber($(tr).find("td.leeches").text()),
                downloads: $(tr).find("td:last-child").text().trim(),
            });
        });
        return rows;
    });
