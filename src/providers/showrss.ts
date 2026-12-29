// showRSS, a TV release feed. It has no search, so its feed of all recent shows is
// filtered by the query words. Ported from the Jackett showRSS definition (GPL-2.0).
// See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { hashFrom } from "./lib/format";

const BASE_URL = "https://showrss.info";

export const showRss = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        if (Number(page) > 1) return [];
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        const $ = load(await getText(`${BASE_URL}/other/all.rss`), { xmlMode: true });
        const rows: Torrent[] = [];
        $("item").each((_, el) => {
            const item = $(el);
            const name = (item.find("tv\\:raw_title").text() || item.find("title").text()).trim();
            const link = item.find("link").first().text().trim();
            if (!name || !words.every((w) => name.toLowerCase().includes(w))) return;
            const pub = item.find("pubDate").text().trim();
            rows.push({
                name,
                url: BASE_URL,
                magnet: link.startsWith("magnet:") ? link : undefined,
                infoHash: (item.find("tv\\:info_hash").text() || hashFrom(link) || "").toLowerCase() || undefined,
                dateUploaded: pub ? new Date(pub).toISOString().split("T")[0] : "",
                category: "TV",
            });
        });
        return rows;
    });
