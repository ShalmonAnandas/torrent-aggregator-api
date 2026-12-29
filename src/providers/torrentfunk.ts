// TorrentFunk asks automated tools to use its Torznab API instead of scraping pages
// (torrentfunk.com/apis.html). Approach from Torrent-Api-py (MIT, Copyright (c) 2022
// Neeraj Kumar), torrent_api/_sites/torrentfunk.py. See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { torznabSearch } from "./lib/torznabSite";

const BASE_URL = "https://www.torrentfunk.com";

export const torrentFunk = (query: string, page: string = "1"): Promise<Torrent[]> => torznabSearch(BASE_URL, query, page);
