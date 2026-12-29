// 動漫花園 DMHY (share.dmhy.org), a Chinese anime tracker.
// Ported from Torrent-Api-py (MIT, Copyright (c) 2022 Neeraj Kumar),
// torrent_api/_sites/dmhy.py. See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { clean, hashFrom, toNumber } from "./lib/format";

const BASE_URL = "https://share.dmhy.org";

export const dmhy = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const $ = load(await getText(`${BASE_URL}/topics/list/page/${Number(page) || 1}?keyword=${encodeURIComponent(query)}`));
        const rows: Torrent[] = [];
        $("table#topic_list tbody tr").each((_, tr) => {
            const tds = $(tr).find("td");
            const title = $(tr).find("td.title > a").first();
            if (tds.length < 9 || !title.length) return;
            const magnet = $(tr).find("a.arrow-magnet").attr("href");
            rows.push({
                name: clean(title.text()),
                url: BASE_URL + title.attr("href"),
                magnet,
                infoHash: hashFrom(magnet),
                size: tds.eq(4).text().trim(),
                seeders: toNumber(tds.eq(5).text()),
                leechers: toNumber(tds.eq(6).text()),
                downloads: tds.eq(7).text().trim(),
                uploadedBy: tds.eq(8).text().trim(),
                category: tds.eq(1).text().trim(),
                dateUploaded: tds.eq(0).find("span").text().trim(),
            });
        });
        return rows;
    });
