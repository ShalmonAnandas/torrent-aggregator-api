// Probe candidate torrent sources from a CI runner. Records status, redirects,
// content type, size, page title and signs of a bot challenge. Saves bodies.
import fs from "fs";
import path from "path";
const OUT = process.argv[2] || "probe-results";
const LIST = process.argv[3] || "diag/candidates.json";
fs.mkdirSync(path.join(OUT, "bodies"), { recursive: true });
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
const cands = JSON.parse(fs.readFileSync(LIST, "utf8"));
const results = [];
const probe = async (c) => {
  const start = Date.now();
  const r = { id: c.id, url: c.url, method: c.method || "GET" };
  try {
    const hops = [];
    let url = c.url, res;
    for (let i = 0; i < 6; i++) {
      res = await fetch(url, {
        method: c.method || "GET",
        headers: { "User-Agent": UA, Accept: "*/*", ...(c.headers || {}) },
        body: c.body ? JSON.stringify(c.body) : undefined,
        redirect: "manual",
        signal: AbortSignal.timeout(20000),
      });
      if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
        const next = new URL(res.headers.get("location"), url).toString();
        hops.push(`${res.status} -> ${next}`);
        url = next;
        continue;
      }
      break;
    }
    const text = await res.text();
    r.status = res.status;
    r.finalUrl = url;
    r.hops = hops;
    r.server = res.headers.get("server");
    r.contentType = res.headers.get("content-type");
    r.bytes = text.length;
    r.title = (text.match(/<title[^>]*>([^<]*)</i) || [])[1]?.trim().slice(0, 120);
    r.challenge = /just a moment|cf-chl|challenge-platform|captcha|ddos-guard|attention required/i.test(text);
    r.magnets = (text.match(/magnet:\?xt=urn:btih:/gi) || []).length;
    r.hashes = (text.match(/\b[a-f0-9]{40}\b/gi) || []).length;
    r.snippet = text.replace(/\s+/g, " ").slice(0, 300);
    fs.writeFileSync(path.join(OUT, "bodies", `${c.id}.txt`), text.slice(0, 400000));
  } catch (e) {
    r.error = `${e.name}: ${e.cause?.code || ""} ${e.cause?.message || e.message}`.trim();
  }
  r.ms = Date.now() - start;
  results.push(r);
};
const queue = [...cands];
await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) await probe(queue.shift()); }));
results.sort((a, b) => a.id.localeCompare(b.id));
fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify(results, null, 2));
for (const r of results) console.log([r.id, r.status ?? "ERR", r.bytes ?? "", r.challenge ? "CHALLENGE" : "", `mag=${r.magnets ?? ""}`, r.title || r.error || "", r.hops?.join(" ") || ""].join(" | "));
