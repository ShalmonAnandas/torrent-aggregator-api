// Knaben indexes many public trackers and answers through a JSON API (api.knaben.org/v1).
// Ported from Torrent-Api-py (MIT, Copyright (c) 2022 Neeraj Kumar),
// torrent_api/_sites/knaben.py. See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { postJson, safely } from "./lib/http";
import { formatBytes } from "./lib/format";

const API_URL = "https://api.knaben.org/v1";
const PAGE_SIZE = 50;

export const knaben = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const from = (Math.max(1, Number(page) || 1) - 1) * PAGE_SIZE;
        const body = await postJson<any>(API_URL, {
            query, search_type: "100%", search_field: "title", order_by: "seeders", order_direction: "desc",
            from, size: PAGE_SIZE, hide_unsafe: true, hide_xxx: true,
        });
        return (body?.hits || []).map((h: any) => ({
            name: h.title,
            url: h.details,
            magnet: h.magnetUrl,
            torrentLink: h.link,
            infoHash: h.hash ? String(h.hash).toLowerCase() : undefined,
            size: formatBytes(h.bytes),
            seeders: Number(h.seeders) || 0,
            leechers: Number(h.peers) || 0,
            dateUploaded: (h.date || "").split("T")[0],
            category: h.category || "",
            tracker: h.tracker || h.cachedOrigin,
        }));
    });
