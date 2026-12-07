const fs = require("node:fs");
const path = require("node:path");

const styles = fs.readFileSync(path.join(__dirname, "archive-layout.css"), "utf8");
const recentArchiveCount = 6;

function addArchiveDisclosure(section) {
  const older = /<details\b(?=[^>]*\bclass="[^"]*\barchive-more\b[^"]*")[^>]*>[\s\S]*?<div class="archive-grid">([\s\S]*?)<\/div>\s*<\/details>/i;
  const previousCards = section.match(older)?.[1] ?? "";
  const grid = /(<div class="archive-grid">)([\s\S]*?)(<\/div>)/;
  return section.replace(older, "").replace(grid, (original, opening, cards, closing) => {
    const allCards = cards + previousCards;
    const cardPattern = /<a\b[^>]*\barchive-item\b[^>]*>[\s\S]*?<\/a>/g;
    const entries = allCards.match(cardPattern) ?? [];
    if (allCards.replace(cardPattern, "").trim()) return original;
    if (entries.length <= recentArchiveCount) return opening + allCards + closing;
    return opening + "\n" + entries.slice(0, recentArchiveCount).join("\n") + "\n" + closing +
      '<details class="archive-more"><summary lang="en"><span class="archive-expand">Show all ' +
      entries.length + ' issues</span><span class="archive-collapse">Collapse archive</span></summary>' +
      opening + "\n" + entries.slice(recentArchiveCount).join("\n") + "\n" + closing + "</details>";
  });
}

function applyArchiveLayout(page) {
  if (!page.includes('class="archive-grid"')) return page;

  const archiveSection = /<section\b[^>]*\bid="archive"[^>]*>[\s\S]*?<\/section>/i;
  const dateSpan = /(<a\b[^>]*\bclass="[^"]*\barchive-item\b[^"]*"[^>]*>\s*)<span(?: class="archive-date")?>(\d{4}\.\d{2}\.\d{2})(?:\s*·\s*已归档|\s*<i>已归档<\/i>)<\/span>/g;
  const oldStyles = /<style id="archive-layout">[\s\S]*?<\/style>\r?\n?/;
  const formatted = page.replace(archiveSection, section => addArchiveDisclosure(section
    .replace(/<section\b(?![^>]*\bdata-archive-layout\b)/i, "<section data-archive-layout")
    .replace(dateSpan, (_, opening, date) =>
      opening + '<span class="archive-date"><time datetime="' + date.replaceAll(".", "-") +
      '">' + date + '</time> <span class="archive-status">已归档</span></span>')));

  if (!formatted.includes("data-archive-layout")) return page;
  return formatted.replace(oldStyles, "").replace(/<\/head>/i,
    '<style id="archive-layout">\n' + styles + "</style>\n</head>");
}

function installArchiveLayout(directory) {
  const archive = path.join(directory, "archive");
  const files = [path.join(directory, "index.html"), ...fs.readdirSync(archive)
    .filter(file => file.endsWith(".html")).map(file => path.join(archive, file))];
  return files.map(file => {
    const original = fs.readFileSync(file, "utf8");
    const page = applyArchiveLayout(original);
    if (page !== original) fs.writeFileSync(file, page);
    return page;
  });
}

if (require.main === module) {
  if (!process.argv[2]) throw Error("Usage: node source/archive-layout-build.js <site directory>");
  installArchiveLayout(path.resolve(process.argv[2]));
}

module.exports = installArchiveLayout;
