// TheRARBG (therarbg.to), a successor index to the retired RARBG, through its JSON listings.
// Ported from Torrent-Api-py (MIT, Copyright (c) 2022 Neeraj Kumar). See THIRD_PARTY_NOTICES.md.
import Torrent from "../types";
import { safely } from "./lib/http";
import { searchRarbgClone } from "./lib/rarbgClone";

export const theRarbg = (query: string, page: string = "1"): Promise<Torrent[]> =>
    safely(() => searchRarbgClone("https://therarbg.to", query, page));
