// Mikan Project (mikanani.me), a Chinese anime index. Ported from the Jackett
// Mikan definition (GPL-2.0). See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { hashFrom } from "./lib/format";

const BASE_URL = "https://mikanani.me";

export const mikan = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        if (Number(page) > 1) return [];
        const $ = load(await getText(`${BASE_URL}/Home/Search?searchstr=${encodeURIComponent(query)}`));
        const rows: Torrent[] = [];
        const seen = new Set<string>();
        $("table.table-striped tbody tr").each((_, tr) => {
            if (rows.length >= 100) return false;
            const a = $(tr).find('a[href^="/Home/Episode/"]').first();
            const name = a.text().trim();
            if (!name) return;
            const magnet = $(tr).find("a[data-clipboard-text]").attr("data-clipboard-text");
            // the page lists some releases twice; keep the first
            const key = hashFrom(magnet) || name;
            if (seen.has(key)) return;
            seen.add(key);
            const download = $(tr).find('a[href^="/Download/"]').attr("href");
            const date = /(\d{4}\/\d{1,2}\/\d{1,2}\s+\d{1,2}:\d{2})/.exec($(tr).text());
            rows.push({
                name,
                url: BASE_URL + a.attr("href"),
                magnet,
                torrentLink: download ? BASE_URL + download : undefined,
                infoHash: hashFrom(magnet),
                size: $(tr).find("td:has(a[data-clipboard-text]) ~ td").first().text().trim(),
                dateUploaded: date ? date[1] : "",
                category: "Anime",
            });
        });
        return rows;
    });
