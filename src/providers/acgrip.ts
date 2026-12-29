// ACG.RIP, a Chinese anime tracker, through its RSS search feed. Ported from the
// Jackett ACG.RIP definition (GPL-2.0). See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { parseFeed } from "./lib/torznab";

const BASE_URL = "https://acg.rip";

export const acgRip = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        if (Number(page) > 1) return [];
        const xml = await getText(`${BASE_URL}/.xml?term=${encodeURIComponent(query)}`);
        return parseFeed(xml).map((t) => ({ ...t, category: t.category || "Anime" }));
    });
