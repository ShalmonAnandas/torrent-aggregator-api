// Reads Torznab and plain RSS feeds into Torrent rows.
// Torznab parsing ported from Torrent-Api-py (MIT, Copyright (c) 2022 Neeraj Kumar),
// torrent_api/_core/torznab.py. See THIRD_PARTY_NOTICES.md.
import { load } from "cheerio";
import Torrent from "../../types";
import { formatBytes, hashFrom } from "./format";

const CATEGORY_NAMES: Record<number, string> = {
    2000: "Movies", 3000: "Music", 3030: "Audiobooks", 4000: "Software", 4050: "Games",
    5000: "TV", 5070: "Anime", 6000: "Adult", 7000: "Books", 7020: "eBooks", 8000: "Other",
};

export const parseFeed = (xml: string): Torrent[] => {
    const $ = load(xml, { xmlMode: true });
    const rows: Torrent[] = [];
    $("item").each((_, el) => {
        const item = $(el);
        const attr = (name: string) => item.find(`torznab\\:attr[name="${name}"], attr[name="${name}"]`).attr("value");
        const title = item.find("title").first().text().trim();
        if (!title) return;
        const enclosure = item.find("enclosure").attr("url") || "";
        const link = item.find("link").first().text().trim();
        const magnet = attr("magneturl") || [enclosure, link].find((u) => u.startsWith("magnet:"));
        const torrentLink = [enclosure, link].find((u) => u && !u.startsWith("magnet:") && /\.torrent|download/i.test(u));
        const sizeBytes = Number(item.find("size").first().text() || attr("size") || item.find("enclosure").attr("length") || 0);
        const catId = Number(attr("category") || item.find("category").first().text() || 0);
        const pub = item.find("pubDate").first().text().trim();
        const infoHash = (attr("infohash") || hashFrom(magnet) || "").toLowerCase() || undefined;
        rows.push({
            name: title,
            url: item.find("comments").first().text().trim() || item.find("guid").first().text().trim() || link,
            magnet,
            torrentLink,
            infoHash,
            size: formatBytes(sizeBytes),
            category: CATEGORY_NAMES[catId] || CATEGORY_NAMES[Math.floor(catId / 1000) * 1000] || item.find("category").first().text().trim() || "",
            seeders: attr("seeders") !== undefined ? Number(attr("seeders")) : undefined,
            leechers: attr("leechers") !== undefined ? Number(attr("leechers")) : attr("peers") !== undefined ? Number(attr("peers")) : undefined,
            downloads: attr("grabs"),
            dateUploaded: pub ? new Date(pub).toISOString().split("T")[0] : "",
        });
    });
    return rows;
};
