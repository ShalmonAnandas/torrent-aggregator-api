// nekoBT, an anime tracker, through its public JSON API (nekobt.to/api/v1, no key
// needed for search). Written from the API's own documentation; listed on fmhy.net.
import Torrent from "../types";
import { getJson, safely } from "./lib/http";
import { buildMagnet, formatBytes, hashFrom } from "./lib/format";

const BASE_URL = "https://nekobt.to";
const PAGE_SIZE = 50;

export const nekoBT = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const offset = (Math.max(1, Number(page) || 1) - 1) * PAGE_SIZE;
        const params = new URLSearchParams({ query, limit: String(PAGE_SIZE), offset: String(offset) });
        const body = await getJson<any>(`${BASE_URL}/api/v1/torrents/search?${params}`);
        const results: any[] = body?.data?.results || [];
        return results
            .filter((t) => !t.deleted && !t.hidden)
            .map((t) => {
                const infoHash = String(t.infohash || hashFrom(t.magnet) || "").toLowerCase();
                return {
                    name: t.title || t.auto_title,
                    url: `${BASE_URL}/torrents/${t.id}`,
                    magnet: t.magnet || (infoHash ? buildMagnet(infoHash, t.title) : undefined),
                    infoHash,
                    size: formatBytes(t.filesize),
                    seeders: Number(t.seeders) || 0,
                    leechers: Number(t.leechers) || 0,
                    downloads: t.completed !== undefined ? String(t.completed) : undefined,
                    category: "Anime",
                };
            });
    });
