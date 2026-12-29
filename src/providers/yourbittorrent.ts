// YourBittorrent asks automated tools to use its API instead of scraping pages
// (yourbittorrent.com/api.html). Approach from Torrent-Api-py (MIT, Copyright (c)
// 2022 Neeraj Kumar), torrent_api/_sites/your_bittorrent.py. See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { torznabSearch } from "./lib/torznabSite";

const BASE_URL = "https://yourbittorrent.com";

export const yourBittorrent = (query: string, page: string = "1"): Promise<Torrent[]> => torznabSearch(BASE_URL, query, page);
