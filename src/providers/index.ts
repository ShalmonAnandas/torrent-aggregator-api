import { aniBT } from "./anibt";
import { acgRip } from "./acgrip";
import { animeTosho } from "./animetosho";
import { bangumiMoe } from "./bangumimoe";
import { bt4g } from "./bt4g";
import { dmhy } from "./dmhy";
import { fileMood } from "./filemood";
import { internetArchive } from "./internetarchive";
import { knaben } from "./knaben";
import { limeTorrents } from "./limetorrents";
import { linuxTracker } from "./linuxtracker";
import { mikan } from "./mikan";
import { nekoBT } from "./nekobt";
import { nnmClub } from "./nnmclub";
import { nyaaSITorrents } from "./nyaasi";
import { ruTor } from "./rutor";
import { shanaProject } from "./shanaproject";
import { showRss } from "./showrss";
import { subsPlease } from "./subsplease";
import { theRarbg } from "./therarbg";
import { tokyoTosho } from "./tokyotosho";
import { torLock } from "./torlock";
import { torrentDownload } from "./torrentdownload";
import { torrentFunk } from "./torrentfunk";
import { torrentGalaxy } from "./torrentgalaxy";
import { torrentsCsv } from "./torrentscsv";
import { ytsTorrents } from "./yts";
import { yourBittorrent } from "./yourbittorrent";
import Torrent from "../types";

// Define the type for the provider function
type ProviderFunction = (query: string, page?: string) => Promise<Torrent[]>;

// Map of provider names to their functions
export const providersMap: Record<string, ProviderFunction> = {
    acgrip: acgRip,
    anibt: aniBT,
    animetosho: animeTosho,
    bangumimoe: bangumiMoe,
    bt4g: bt4g,
    dmhy: dmhy,
    filemood: fileMood,
    internetarchive: internetArchive,
    knaben: knaben,
    limetorrents: limeTorrents,
    linuxtracker: linuxTracker,
    mikan: mikan,
    nekobt: nekoBT,
    nnmclub: nnmClub,
    nyaasi: nyaaSITorrents,
    rutor: ruTor,
    shanaproject: shanaProject,
    showrss: showRss,
    subsplease: subsPlease,
    therarbg: theRarbg,
    tokyotosho: tokyoTosho,
    torlock: torLock,
    torrentdownload: torrentDownload,
    torrentfunk: torrentFunk,
    torrentgalaxy: torrentGalaxy,
    torrentscsv: torrentsCsv,
    yourbittorrent: yourBittorrent,
    yts: ytsTorrents,
};

export const getProvider = (name: string): ProviderFunction | undefined => {
    return providersMap[name.toLowerCase()];
};

export const getProvidersList = (): string[] => {
    return Object.keys(providersMap);
};
