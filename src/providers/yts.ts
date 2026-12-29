// YTS movies through its official JSON API (yts.pw, the domain Jackett and
// Torrent-Api-py both use). One row per quality. Ported from Torrent-Api-py
// (MIT, Copyright (c) 2022 Neeraj Kumar), torrent_api/_sites/yts.py, and the
// Jackett YTS definition (GPL-2.0). See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { getJson, safely } from "./lib/http";
import { buildMagnet, isoDate } from "./lib/format";

const BASE_URL = "https://yts.pw";

export const ytsTorrents = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const params = new URLSearchParams({ query_term: query, page, limit: "50", sort_by: "seeds" });
        const body = await getJson<any>(`${BASE_URL}/api/v2/list_movies.json?${params}`);
        const movies: any[] = body?.data?.movies || [];
        const rows: Torrent[] = [];
        for (const m of movies) {
            for (const t of m.torrents || []) {
                const name = `${m.title_long} [${t.quality}] [${t.type || ""}] [YTS]`;
                rows.push({
                    name,
                    url: m.url,
                    magnet: buildMagnet(t.hash, name),
                    torrentLink: t.url,
                    infoHash: String(t.hash || "").toLowerCase(),
                    size: t.size,
                    seeders: Number(t.seeds) || 0,
                    leechers: Number(t.peers) || 0,
                    dateUploaded: isoDate(t.date_uploaded_unix) || String(m.year || ""),
                    category: "Movies",
                    poster: m.medium_cover_image,
                    imdb: m.imdb_code,
                });
            }
        }
        return rows;
    });
