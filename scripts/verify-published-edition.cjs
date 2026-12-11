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

function verifyArchiveIndex(html, dates, edition, page) {
  const section = html.match(/<section\b[^>]*\bid="archive"[^>]*>[\s\S]*?<\/section>/i)?.[0];
  assert.ok(section, "Missing archive section on " + page);
  const cards = section.matchAll(/<a\b([^>]*\bclass="[^"]*\barchive-item\b[^"]*"[^>]*)>([\s\S]*?)<\/a>/g);
  const links = Array.from(cards, ([, attrs, body]) => ({
    date: body.match(/<time\b[^>]*\bdatetime="([^"]+)"/)?.[1],
    href: attrs.match(/\bhref="([^"]+)"/)?.[1],
    current: /\baria-current="page"/.test(attrs)
  }));
  const expected = dates.map(date => {
    const href = date === edition ? "/" : "/archive/" + date + ".html";
    return {date, href, current: href === page};
  });
  assert.deepEqual(links, expected, "Incorrect edition links on " + page);
}

async function main() {
  const homepage = read("index.html").toString("utf8");
  const expected = title(homepage);
  const edition = expected.match(/\d{4}\.\d{2}\.\d{2}/)[0].replaceAll(".", "-");
  const live = (await download("/")).toString("utf8");
  assert.equal(title(live), expected);
  const archiveDates = fs.readdirSync(path.join(site, "archive"))
    .filter(name => /^\d{4}-\d{2}-\d{2}\.html$/.test(name))
    .map(name => path.basename(name, ".html")).filter(date => date !== edition).sort().reverse();
  verifyArchiveIndex(live, archiveDates, edition, "/");
  const boundaries = new Set(archiveDates.length ? [archiveDates[0], archiveDates.at(-1)] : []);
  for (const date of boundaries) {
    const file = "/archive/" + date + ".html";
    const html = (await download(file)).toString("utf8");
    assert.equal(title(html), title(read(file).toString("utf8")), file);
    verifyArchiveIndex(html, [edition, ...archiveDates], edition, file);
  }

  const manifestFile = "/assets/" + edition + "/sources.json";
  const manifest = JSON.parse(await download(manifestFile));
  assert.deepEqual(manifest, JSON.parse(read(manifestFile)));
  const media = [...manifest.items, ...manifest.tools, ...(manifest.analysis_images ?? []), ...(manifest.framework?.images ?? [])];
  const files = [...new Set(media.map(entry => entry.local))];
  for (const file of files) {
    assert.ok(live.includes(file), "Missing homepage image " + file);
    assert.ok((await download(file)).equals(read(file)), "Production image differs from GitHub " + file);
  }
  console.log(edition, "verified at", origin, "with", files.length, "distinct illustrations and", archiveDates.length, "archived editions");
}

main().catch(error => { console.error(error); process.exitCode = 1; });
