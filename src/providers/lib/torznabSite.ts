// A site searched through its own Torznab API ({base}/torznab/api).
// Ported from Torrent-Api-py (MIT, Copyright (c) 2022 Neeraj Kumar),
// torrent_api/_sites/torznab_site.py. See THIRD_PARTY_NOTICES.md.
import Torrent from "../../types";
import { getText, safely } from "./http";
import { parseFeed } from "./torznab";

const PAGE_SIZE = 50;

export const torznabSearch = (baseUrl: string, query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const offset = (Math.max(1, Number(page) || 1) - 1) * PAGE_SIZE;
        const params = new URLSearchParams({ t: "search", q: query, limit: String(PAGE_SIZE), offset: String(offset) });
        const xml = await getText(`${baseUrl}/torznab/api?${params}`);
        return parseFeed(xml);
    });
