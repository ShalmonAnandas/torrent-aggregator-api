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
        return parseFeed(xml).map((t) => ({ ...t, category: t.category || "Anime" }));
    });
