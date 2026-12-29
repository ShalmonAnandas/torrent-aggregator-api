// NoNaMe Club (nnmclub.to), a Russian tracker whose search is open without an account.
// The page is windows-1251 encoded. Ported from the Jackett NoNaMe Club definition
// (GPL-2.0). See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { clean, toNumber } from "./lib/format";

const BASE_URL = "https://nnmclub.to/forum";

export const nnmClub = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        if (Number(page) > 1) return [];
        const params = new URLSearchParams({ "f[]": "-1", nm: query, o: "10", s: "2", tm: "-1", shf: "1", sha: "1", ta: "-1", sns: "-1", sds: "4" });
        const raw = await getText(`${BASE_URL}/tracker.php?${params}`, {
            responseType: "arraybuffer",
            transformResponse: (d) => new TextDecoder("windows-1251").decode(d),
        });
        const $ = load(raw);
        const rows: Torrent[] = [];
        $('table.forumline.tablesorter > tbody > tr:has(a[href^="viewtopic.php?t="]):has(a[href^="download.php?id="])').each((_, tr) => {
            const topic = $(tr).find('a[href^="viewtopic.php?t="]').first();
            const name = clean(topic.find("b").text() || topic.text());
            if (!name) return;
            rows.push({
                name,
                url: `${BASE_URL}/${topic.attr("href")}`,
                torrentLink: `${BASE_URL}/${$(tr).find('a[href^="download.php?id="]').attr("href")}`,
                // the cell starts with a hidden byte count in <u> for sorting
                size: clean($(tr).find("td:nth-child(6)").clone().find("u").remove().end().text()),
                seeders: toNumber($(tr).find("td.seedmed > b").text()),
                leechers: toNumber($(tr).find("td.leechmed > b").text()),
                downloads: clean($(tr).find("td:nth-child(9)").text()),
            });
        });
        return rows;
    });
