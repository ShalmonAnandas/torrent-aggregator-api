// SubsPlease lists its anime releases through a small JSON API (no seeder counts).
// Ported from Torrent-Api-py (MIT, Copyright (c) 2022 Neeraj Kumar),
// torrent_api/_sites/subsplease.py. See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { getJson, safely } from "./lib/http";
import { formatBytes } from "./lib/format";

const BASE_URL = "https://subsplease.org";

export const subsPlease = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        if (Number(page) > 1) return []; // the API has no paging
        const body = await getJson<any>(`${BASE_URL}/api/?f=search&tz=UTC&s=${encodeURIComponent(query)}`);
        const rows: Torrent[] = [];
        // an object keyed by "Show - Episode", or [] when nothing matches
        for (const ep of body && !Array.isArray(body) ? Object.values<any>(body) : []) {
            for (const dl of ep.downloads || []) {
                const xl = /[?&]xl=(\d+)/.exec(dl.magnet || "");
                rows.push({
                    name: `[SubsPlease] ${ep.show} - ${ep.episode} (${dl.res}p)`,
                    url: ep.page ? `${BASE_URL}/shows/${ep.page}/` : BASE_URL,
                    magnet: dl.magnet,
                    size: xl ? formatBytes(xl[1]) : "",
                    dateUploaded: ep.release_date ? new Date(ep.release_date).toISOString().split("T")[0] : "",
                    category: "Anime",
                    uploadedBy: "SubsPlease",
                });
            }
        }
        return rows;
    });
