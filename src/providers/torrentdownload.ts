// TorrentDownload (torrentdownload.info). Ported from the Jackett TorrentDownload
// definition (GPL-2.0). Detail links carry the info hash, so no second request is needed.
// See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { buildMagnet, hashFrom, toNumber } from "./lib/format";

const BASE_URL = "https://www.torrentdownload.info";

export const torrentDownload = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const $ = load(await getText(`${BASE_URL}/search?q=${encodeURIComponent(query)}&p=${Number(page) || 1}`));
        const rows: Torrent[] = [];
        $("table.table2 > tbody > tr:has(span.smallish)").each((_, tr) => {
            const link = $(tr).find('div.tt-name > a[href^="/"]').first();
            const href = link.attr("href") || "";
            const name = link.text().trim();
            if (!name) return;
            const infoHash = hashFrom(href);
            rows.push({
                name,
                url: BASE_URL + href,
                magnet: infoHash ? buildMagnet(infoHash, name) : undefined,
                infoHash,
                category: $(tr).find("div.tt-name > span.smallish").text().replace(/[^A-Za-z0-9 ]+/g, "").trim(),
                dateUploaded: $(tr).find("td:nth-child(2)").text().trim(),
                size: $(tr).find("td:nth-child(3)").text().trim(),
                seeders: toNumber($(tr).find("td.tdseed").text()),
                leechers: toNumber($(tr).find("td.tdleech").text()),
            });
        });
        return rows;
    });
