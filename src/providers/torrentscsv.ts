// Torrents-CSV: an open database of torrents with a JSON search API. It has no paging.
// Ported from Torrent-Api-py (MIT, Copyright (c) 2022 Neeraj Kumar),
// torrent_api/_sites/torrents_csv.py. See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { getJson, safely } from "./lib/http";
import { buildMagnet, formatBytes, isoDate } from "./lib/format";

const BASE_URL = "https://torrents-csv.com";

export const torrentsCsv = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        // one page only; the API needs 3 or more characters
        if (Number(page) > 1 || query.trim().length < 3) return [];
        const params = new URLSearchParams({ q: query, size: "50" });
        const body = await getJson<any>(`${BASE_URL}/service/search?${params}`);
        const list: any[] = Array.isArray(body) ? body : body?.torrents || [];
        return list.map((t) => ({
            name: t.name,
            magnet: buildMagnet(t.infohash, t.name),
            infoHash: String(t.infohash || "").toLowerCase(),
            size: formatBytes(t.size_bytes),
            seeders: Number(t.seeders) || 0,
            leechers: Number(t.leechers) || 0,
            downloads: t.completed !== undefined ? String(t.completed) : undefined,
            dateUploaded: isoDate(t.created_unix),
        }));
    });
