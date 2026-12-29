// Emit probe results as workflow notice annotations (readable via the checks API).
import fs from "fs";
import zlib from "zlib";
const [dir, mode, ...ids] = process.argv.slice(2);
const esc = (s) => s.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
if (mode === "summary") {
  const res = JSON.parse(fs.readFileSync(`${dir}/results.json`, "utf8"));
  const lines = res.map((r) => JSON.stringify(r));
  let chunk = "", n = 0;
  for (const l of lines) {
    if (chunk.length + l.length > 30000) { console.log(`::notice title=summary-${n++}::${esc(chunk)}`); chunk = ""; }
    chunk += l + "\n";
  }
  if (chunk) console.log(`::notice title=summary-${n++}::${esc(chunk)}`);
} else {
  for (const id of ids) {
    const p = `${dir}/bodies/${id}.txt`;
    if (!fs.existsSync(p)) continue;
    let t = fs.readFileSync(p, "utf8").replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<svg[\s\S]*?<\/svg>/gi, "").replace(/\s+/g, " ");
    const b = zlib.gzipSync(t).toString("base64");
    console.log(`::notice title=body-${id}::${b.slice(0, 60000)}`);
  }
}
