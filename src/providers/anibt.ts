// AniBT (anibt.net), an anime index, through its RSS search feed. Ported from the
// Jackett Anibt definition (GPL-2.0). See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { parseFeed } from "./lib/torznab";

const BASE_URL = "https://anibt.net";

export const aniBT = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        if (Number(page) > 1) return [];
        const xml = await getText(`${BASE_URL}/rss/magnets.xml?q=${encodeURIComponent(query)}`);
        // the feed's links are release ids, not addresses
        return parseFeed(xml).map((t) => ({
            ...t,
            url: t.url && /^https?:/.test(t.url) ? t.url : BASE_URL,
            category: t.category || "Anime",
        }));
    });
