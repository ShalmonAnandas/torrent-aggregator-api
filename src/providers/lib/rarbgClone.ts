// Search for sites running TheRARBG's software (therarbg.to and the TorrentGalaxy
// clone at torrentgalaxy.one). They return listings as JSON when ":format:json"
// is added to the path. Ported from Torrent-Api-py (MIT, Copyright (c) 2022
// Neeraj Kumar), torrent_api/_sites/therarbg.py. See THIRD_PARTY_NOTICES.md.
import Torrent from "../../types";
import { getJson } from "./http";
import { buildMagnet, formatBytes, isoDate } from "./format";

type Post = { pk: number; n: string; h: string; s?: number; se?: number; le?: number; a?: number; c?: string; u?: string; i?: string };

export const searchRarbgClone = async (baseUrl: string, query: string, page: string = "1"): Promise<Torrent[]> => {
    // ":" and "/" separate path parameters, so they can't appear in the keywords
    const keywords = encodeURIComponent(query.replace(/[:/]+/g, " ").trim());
    const pageNum = Math.max(1, Number(page) || 1);
    const url = `${baseUrl}/get-posts/keywords:${keywords}:format:json/?page=${pageNum}`;
    const body = await getJson<{ results?: Post[] }>(url);
    const posts = body && Array.isArray(body.results) ? body.results : [];
    return posts.map((r) => {
        const slug = r.n.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "torrent";
        return {
            name: r.n,
            url: `${baseUrl}/post-detail/${r.pk}/${slug}/`,
            magnet: buildMagnet(r.h, r.n),
            infoHash: r.h?.toLowerCase(),
            size: formatBytes(r.s),
            seeders: Number(r.se) || 0,
            leechers: Number(r.le) || 0,
            dateUploaded: isoDate(r.a),
            category: r.c || "",
            uploadedBy: r.u || "",
            imdb: r.i || undefined,
        };
    });
};
