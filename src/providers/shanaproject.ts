// Shana Project, an anime release index. Ported from the Jackett Shana Project
// definition (GPL-2.0). It links .torrent files, not magnets. See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { clean } from "./lib/format";

const BASE_URL = "https://www.shanaproject.com";

export const shanaProject = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        if (Number(page) > 1) return [];
        const params = new URLSearchParams({ title: query, subber: "" });
        const $ = load(await getText(`${BASE_URL}/search/?${params}`));
        const rows: Torrent[] = [];
        $("div.release_block").not(".release_head").each((_, el) => {
            const name = clean($(el).find("div.release_original_text").text());
            const download = $(el).find("a.release_download").attr("href");
            if (!name || !download) return;
            const series = $(el).find('a[href^="/series/"]').attr("href");
            rows.push({
                name,
                url: series ? BASE_URL + series : BASE_URL,
                torrentLink: new URL(download, BASE_URL).toString(),
                size: clean($(el).find("div.release_size").text()),
                category: "Anime",
            });
        });
        return rows;
    });
