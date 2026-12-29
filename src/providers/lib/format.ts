// Small formatting helpers shared by providers.

export const formatBytes = (bytes: number | string | undefined | null): string => {
    const n = Number(bytes);
    if (!n || !Number.isFinite(n) || n <= 0) return "";
    const units = ["B", "KB", "MB", "GB", "TB"];
    const i = Math.min(Math.floor(Math.log(n) / Math.log(1024)), units.length - 1);
    return i === 0 ? `${n} B` : `${(n / Math.pow(1024, i)).toFixed(2)} ${units[i]}`;
};

export const DEFAULT_TRACKERS = [
    "udp://tracker.opentrackr.org:1337/announce",
    "udp://open.stealth.si:80/announce",
    "udp://tracker.torrent.eu.org:451/announce",
    "udp://exodus.desync.com:6969/announce",
    "udp://explodie.org:6969/announce",
];

export const buildMagnet = (infoHash: string, name: string, trackers: string[] = DEFAULT_TRACKERS): string =>
    `magnet:?xt=urn:btih:${infoHash}&dn=${encodeURIComponent(name)}` +
    trackers.map((t) => `&tr=${encodeURIComponent(t)}`).join("");

export const hashFrom = (text: string | undefined | null): string | undefined => {
    const m = (text || "").match(/\b([a-fA-F0-9]{40})\b/);
    return m ? m[1].toLowerCase() : undefined;
};

export const toNumber = (text: unknown): number => {
    const n = Number(String(text ?? "").replace(/[^0-9]/g, ""));
    return Number.isFinite(n) ? n : 0;
};

export const isoDate = (unixSeconds: number | string | undefined | null): string => {
    const n = Number(unixSeconds);
    if (!n) return "";
    return new Date(n * 1000).toISOString().split("T")[0];
};

export const clean = (text: string | undefined | null): string => (text || "").replace(/\s+/g, " ").trim();
