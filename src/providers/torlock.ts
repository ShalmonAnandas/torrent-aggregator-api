// Torlock asks automated tools to use its Torznab API instead of scraping pages
// (torlock.com/apis.html). Approach from Torrent-Api-py (MIT, Copyright (c) 2022
// Neeraj Kumar), torrent_api/_sites/torlock.py. See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { torznabSearch } from "./lib/torznabSite";

const BASE_URL = "https://www.torlock.com";

export const torLock = (query: string, page: string = "1"): Promise<Torrent[]> => torznabSearch(BASE_URL, query, page);
