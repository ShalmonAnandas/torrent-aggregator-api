// FileMood, a DHT search engine. Ported from the Jackett FileMood definition
// (GPL-2.0). See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { buildMagnet, hashFrom, toNumber } from "./lib/format";

const BASE_URL = "https://filemood.com";

export const fileMood = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        if (Number(page) > 1) return [];
        const q = `${query.toLowerCase()} in:title`;
        const $ = load(await getText(`${BASE_URL}/result?q=${encodeURIComponent(q)}`, { headers: { Referer: BASE_URL + "/" } }));
        const rows: Torrent[] = [];
        $("table > tbody > tr:has(a.btn-success)").each((_, tr) => {
            const a = $(tr).find("a").first();
            const href = a.attr("href") || "";
            const name = a.attr("title") || a.text().trim();
            const infoHash = hashFrom(href);
            if (!name || !infoHash) return;
            const [seeds, peers] = $(tr).find("td.dn-status").text().split("/");
            rows.push({
                name,
                url: new URL(href, BASE_URL).toString(),
                magnet: buildMagnet(infoHash, name),
                infoHash,
                size: $(tr).find("td.dn-size").text().trim(),
                seeders: toNumber(seeds),
                leechers: toNumber(peers),
                category: "Other",
            });
        });
        return rows;
    });
