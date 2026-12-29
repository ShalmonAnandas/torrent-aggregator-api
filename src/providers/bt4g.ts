// BT4G, a DHT search engine listed on fmhy.net, through the RSS version of its
// search results (search?q=...&page=rss). Written for this project.
import Torrent from "../types";
import { getText, safely } from "./lib/http";
import { parseFeed } from "./lib/torznab";

const BASE_URL = "https://bt4gprx.com";

export const bt4g = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const p = Number(page) || 1;
        const xml = await getText(`${BASE_URL}/search?q=${encodeURIComponent(query)}&page=rss${p > 1 ? `&p=${p}` : ""}`);
        return parseFeed(xml).map((t) => {
            // the description holds the size, e.g. "... Size 4.70GB ..."
            return { ...t, category: t.category || "Other" };
        });
    });
