// TorrentGalaxy: torrentgalaxy.to is gone. torrentgalaxy.one is a clone that runs
// TheRARBG's software, so it is searched through the same JSON listings.
// Ported from Torrent-Api-py (MIT, Copyright (c) 2022 Neeraj Kumar),
// torrent_api/_sites/tgx.py. See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { safely } from "./lib/http";
import { searchRarbgClone } from "./lib/rarbgClone";

export const torrentGalaxy = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(() => searchRarbgClone("https://torrentgalaxy.one", query, page));
