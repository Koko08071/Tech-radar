const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const site = path.resolve(__dirname, "../site");
const origin = "https://tech-radar-daily.vercel.app";
const read = (file) => fs.readFileSync(path.join(site, file));
const title = (html) => html.match(/<title>([^<]+)<\/title>/i)?.[1];

async function download(file) {
  const response = await fetch(new URL(file, origin), { signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200, file);
  return Buffer.from(await response.arrayBuffer());
}

async function main() {
  const homepage = read("index.html").toString("utf8");
  const expected = title(homepage);
  const edition = expected.match(/\d{4}\.\d{2}\.\d{2}/)[0].replaceAll(".", "-");
  const live = (await download("/")).toString("utf8");
  assert.equal(title(live), expected);
  const latestArchive = homepage.match(/<a\b[^>]*\bclass="[^"]*\barchive-item\b[^"]*"[^>]*\bhref="(\/archive\/[^"]+)"/)[1];
  assert.ok(live.includes('href="' + latestArchive + '"'), "Missing latest archive link");
  assert.equal(title((await download(latestArchive)).toString("utf8")), title(read(latestArchive).toString("utf8")));

  const manifestFile = "/assets/" + edition + "/sources.json";
  const manifest = JSON.parse(await download(manifestFile));
  assert.deepEqual(manifest, JSON.parse(read(manifestFile)));
  const media = [...manifest.items, ...manifest.tools, ...(manifest.analysis_images ?? []), ...(manifest.framework?.images ?? [])];
  const files = [...new Set(media.map(entry => entry.local))];
  for (const file of files) {
    assert.ok(live.includes(file), "Missing homepage image " + file);
    assert.ok((await download(file)).equals(read(file)), "Production image differs from GitHub " + file);
  }
  console.log(edition, "verified at", origin, "with", files.length, "distinct illustrations and archive", latestArchive);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
