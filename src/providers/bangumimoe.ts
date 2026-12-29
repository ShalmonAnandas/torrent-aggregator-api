// Bangumi Moe (bangumi.moe), an anime tracker, through its JSON search API.
// Ported from the Jackett Bangumi Moe definition (GPL-2.0). See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { getJson, safely } from "./lib/http";
import { buildMagnet } from "./lib/format";

const BASE_URL = "https://bangumi.moe";

export const bangumiMoe = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const params = new URLSearchParams({ query, p: String(Number(page) || 1) });
        const body = await getJson<any>(`${BASE_URL}/api/v2/torrent/search?${params}`);
        return (body?.torrents || []).map((t: any) => ({
            name: t.title,
            url: t._id ? `${BASE_URL}/torrent/${t._id}` : BASE_URL,
            magnet: t.magnet || (t.infoHash ? buildMagnet(t.infoHash, t.title) : undefined),
            infoHash: t.infoHash ? String(t.infoHash).toLowerCase() : undefined,
            size: t.size || "",
            seeders: Number(t.seeders) || 0,
            leechers: Number(t.leechers) || 0,
            downloads: t.downloads !== undefined ? String(t.downloads) : undefined,
            dateUploaded: t.publish_time ? String(t.publish_time).split("T")[0] : "",
            category: t.category_tag?.locale?.en || "Anime",
        }));
    });
