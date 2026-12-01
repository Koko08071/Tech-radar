const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const installReloadHome = require("./reload-home-build");
const installArchiveLayout = require("./archive-layout-build");
const { installSectionTitles } = require("./section-titles");

const output = path.resolve(__dirname, "src");
const snapshot = path.resolve(__dirname, "../site");
const production = "https://tech-radar-daily.vercel.app";
const archive = path.join(output, "archive");
const latest = fs.readFileSync(path.join(__dirname, "dec01-final.html"), "utf8");

function restore(relative) {
  const dest = path.join(output, relative);
  if (fs.existsSync(dest)) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const temp = dest + ".partial";
  try {
    execFileSync("curl", ["-fsSL", "--retry", "3", "--max-time", "90",
      production + "/" + relative, "-o", temp]);
    if (!fs.statSync(temp).size || /^\s*<!doctype html/i.test(
        fs.readFileSync(temp).subarray(0, 80).toString()) && !relative.endsWith(".html")) {
      throw Error("Unexpected response for " + relative);
    }
    fs.renameSync(temp, dest);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}

fs.mkdirSync(archive, { recursive: true });
if (fs.existsSync(snapshot)) fs.cpSync(snapshot, output, { recursive: true });
fs.copyFileSync(path.join(__dirname, "nov29-archive.html"), path.join(archive, "2026-11-29.html"));
fs.copyFileSync(path.join(__dirname, "nov28-archive.html"), path.join(archive, "2026-11-28.html"));
fs.copyFileSync(path.join(__dirname, "daily-background.js"), path.join(output, "daily-background.js"));
fs.cpSync(path.join(__dirname, "daily-media"), path.join(output, "assets/daily-motion"), { recursive: true });
fs.cpSync(path.join(__dirname, "issue30-assets"), path.join(output, "assets/2026-11-30"), { recursive: true });
fs.cpSync(path.join(__dirname, "dec01-assets"), path.join(output, "assets/2026-12-01"), { recursive: true });
fs.writeFileSync(path.join(output, "index.html"), latest);

// Standalone Vercel uploads may contain only source/. Restore published snapshots
// and their media before the production alias moves to this deployment.
for (const match of latest.matchAll(/href="\/(archive\/\d{4}-\d{2}-\d{2}\.html)"/g)) {
  const rel = match[1];
  if (!fs.existsSync(snapshot) && !rel.endsWith("11-28.html") && !rel.endsWith("11-29.html")) {
    // Older source/src archives include abbreviated recovery placeholders.
    const file = path.join(output, rel);
    if (fs.existsSync(file) && fs.statSync(file).size < 10000) fs.rmSync(file);
  }
  restore(rel);
}
installReloadHome(output);
installArchiveLayout(output);
const pages = installSectionTitles(output);
const resources = new Set();
for (const page of pages) {
  for (const match of page.matchAll(/["'(]\/(assets\/[\w./-]+|[\w-]+\.(?:css|js))(?=["')?#])/g)) {
    resources.add(match[1]);
  }
}
for (const rel of resources) { if (!rel.startsWith("assets/brand-logos/")) restore(rel); }
console.log("Built December 1 edition, " + (pages.length - 1) + " archives, and fixed November 27 background.");

