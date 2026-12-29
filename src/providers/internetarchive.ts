// Internet Archive items that have a BitTorrent file, through archive.org's public
// advanced search API. Ported from the Jackett Internet Archive definition (GPL-2.0).
// See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { getJson, safely } from "./lib/http";
import { buildMagnet, formatBytes } from "./lib/format";

const BASE_URL = "https://archive.org";

export const internetArchive = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(async () => {
        const params = new URLSearchParams({
            q: `title:(${query}) AND format:("Archive BitTorrent")`,
            "fl[]": "identifier,title,mediatype,item_size,downloads,btih,publicdate",
            sort: "downloads desc",
            rows: "50",
            page: String(Number(page) || 1),
            output: "json",
        });
        const body = await getJson<any>(`${BASE_URL}/advancedsearch.php?${params}`);
        return (body?.response?.docs || []).map((d: any) => {
            const name = Array.isArray(d.title) ? d.title[0] : d.title || d.identifier;
            return {
                name,
                url: `${BASE_URL}/details/${d.identifier}`,
                torrentLink: `${BASE_URL}/download/${d.identifier}/${d.identifier}_archive.torrent`,
                magnet: d.btih ? buildMagnet(d.btih, name) : undefined,
                infoHash: d.btih ? String(d.btih).toLowerCase() : undefined,
                size: formatBytes(d.item_size),
                downloads: d.downloads !== undefined ? String(d.downloads) : undefined,
                dateUploaded: (d.publicdate || "").split("T")[0],
                category: d.mediatype || "",
                seeders: 1,
            };
        });
    });
