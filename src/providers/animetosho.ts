// Anime Tosho through its Torznab feed. Ported from the Jackett Anime Tosho
// definition (GPL-2.0) and Torrent-Api-py's feed host (MIT). See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { parseFeed } from "./lib/torznab";

const FEED_URL = "https://feed.animetosho.net";

export const animeTosho = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const offset = (Math.max(1, Number(page) || 1) - 1) * 75;
        const params = new URLSearchParams({ t: "search", q: query, limit: "75", offset: String(offset) });
        return parseFeed(await getText(`${FEED_URL}/api/torznab?${params}`)).map((t) => ({ ...t, category: "Anime" }));
    });
