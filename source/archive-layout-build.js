const fs = require("node:fs");
const path = require("node:path");

const styles = fs.readFileSync(path.join(__dirname, "archive-layout.css"), "utf8");

function applyArchiveLayout(page) {
  if (!page.includes('class="archive-grid"')) return page;

  const archiveSection = /<section\b[^>]*\bid="archive"[^>]*>[\s\S]*?<\/section>/i;
  const dateSpan = /(<a\b[^>]*\bclass="[^"]*\barchive-item\b[^"]*"[^>]*>\s*)<span(?: class="archive-date")?>(\d{4}\.\d{2}\.\d{2})(?:\s*·\s*已归档|\s*<i>已归档<\/i>)<\/span>/g;
  const oldStyles = /<style id="archive-layout">[\s\S]*?<\/style>\r?\n?/;
  const formatted = page.replace(archiveSection, section => section
    .replace(/<section\b(?![^>]*\bdata-archive-layout\b)/i, "<section data-archive-layout")
    .replace(dateSpan, (_, opening, date) =>
      opening + '<span class="archive-date"><time datetime="' + date.replaceAll(".", "-") +
      '">' + date + '</time> <span class="archive-status">已归档</span></span>'));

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
