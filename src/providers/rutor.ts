// RuTor, a Russian tracker. Ported from the Jackett RuTor definition (GPL-2.0).
// See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { clean, hashFrom, toNumber } from "./lib/format";

const BASE_URL = "https://rutor.info";

export const ruTor = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const p = Math.max(0, (Number(page) || 1) - 1);
        // search/<page>/<category>/<method>/<sort>/<query>; sort 0 is newest first
        const $ = load(await getText(`${BASE_URL}/search/${p}/0/000/0/${encodeURIComponent(query)}`));
        const rows: Torrent[] = [];
        $('tr:has(td:has(a[href^="magnet:?xt="]))').each((_, tr) => {
            const link = $(tr).find('td:nth-of-type(2) a[href^="/torrent/"]').first();
            const name = clean(link.text());
            if (!name) return;
            const magnet = $(tr).find('a[href^="magnet:?xt="]').attr("href");
            const size = $(tr).find("td").filter((_, td) => /\u00a0(TB|GB|MB|kB|B)$/.test($(td).text().trim())).first().text();
            rows.push({
                name,
                url: BASE_URL + link.attr("href"),
                magnet,
                // the download link is protocol-relative (//d.rutor.info/download/...)
                torrentLink: new URL($(tr).find("a.downgif").attr("href") || "/", "https://rutor.info").toString(),
                infoHash: hashFrom(magnet),
                size: clean(size),
                seeders: toNumber($(tr).find("td span.green").text()),
                leechers: toNumber($(tr).find("td span.red").text()),
                dateUploaded: clean($(tr).find("td:nth-of-type(1)").text()),
            });
        });
        return rows;
    });
