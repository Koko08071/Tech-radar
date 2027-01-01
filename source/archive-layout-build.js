const fs = require("node:fs");
const path = require("node:path");
const installCover = require("./orbit-build");

const styles = fs.readFileSync(path.join(__dirname, "archive-layout.css"), "utf8");
const recentArchiveCount = 6;
const archiveSection = /<section\b[^>]*\bid="archive"[^>]*>[\s\S]*?<\/section>/i;
const archiveGrids = /<div class="archive-grid">[\s\S]*?<\/div>(?:\s*<details\b[^>]*class="archive-more"[^>]*>[\s\S]*?<\/details>)?/i;

function publishedIssues(directory, homepage, filenames) {
  const stamp = homepage.match(/<title>[^<]*?(\d{4}\.\d{2}\.\d{2})[^<]*<\/title>/i)?.[1];
  if (!stamp) throw Error("Missing edition date in homepage title");
  const latest = stamp.replaceAll(".", "-");
  const section = homepage.match(archiveSection)?.[0] || "";
  const captions = new Map();
  for (const [card, date] of section.matchAll(/<a\b[^>]*href="\/archive\/(\d{4}-\d{2}-\d{2})\.html"[^>]*>[\s\S]*?<\/a>/g)) {
    captions.set(date, card.match(/<small>([\s\S]*?)<\/small>/i)?.[1] || "");
  }

  // The homepage is a published issue too, even before it gets an archive file.
  const manifest = path.join(directory, "assets", latest, "sources.json");
  if (fs.existsSync(manifest)) {
    const {items, framework} = JSON.parse(fs.readFileSync(manifest, "utf8"));
    if (Array.isArray(items)) {
      const topic = framework?.title?.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
      captions.set(latest, items.length + " 款精选" + (topic ? " · " + topic : ""));
    }
  }
  const dates = new Set([latest, ...filenames.map(file => path.basename(file, ".html"))]);
  return [...dates].sort().reverse().map(date => ({
    date, latest: date === latest, caption: captions.get(date) || ""
  }));
}

function archiveCards(issues, reading) {
  const cards = issues.map(({date, latest, caption}) => {
    const [, month, day] = date.split("-").map(Number);
    const current = date === reading;
    const status = latest ? (current ? "最新刊 · 正在阅读" : "最新刊") : (current ? "正在阅读" : "已归档");
    const href = latest ? "/" : "/archive/" + date + ".html";
    return '<a class="panel archive-item" href="' + href + '"' + (current ? ' aria-current="page"' : '') +
      '><span class="archive-date"><time datetime="' + date + '">' + date.replaceAll("-", ".") +
      '</time> <span class="archive-status">' + status + '</span></span><strong>科技新品雷达 · ' +
      month + '月' + day + '日</strong>' + (caption ? '<small>' + caption + '</small>' : '') + '</a>';
  });
  const grid = entries => '<div class="archive-grid">\n' + entries.join("\n") + '\n</div>';
  const recent = grid(cards.slice(0, recentArchiveCount));
  if (cards.length <= recentArchiveCount) return recent;
  return recent + '<details class="archive-more"><summary lang="en"><span class="archive-expand">Show all ' +
    cards.length + ' issues</span><span class="archive-collapse">Collapse archive</span></summary>' +
    grid(cards.slice(recentArchiveCount)) + '</details>';
}

function addCalendarLink(page) {
  // The oldest three editions have no calendar. Later ones render their date detail inline.
  if (!page.includes("function renderDetail()") || page.includes("var archiveDate=")) return page;
  const anchor = "detail.append(head,lunarLine);";
  return page.replace(anchor, anchor + `
 var archiveDate=document.querySelector('#archive .archive-item time[datetime="'+key+'"]');
 if(archiveDate){
   var issueLink=document.createElement("a");
   issueLink.href=archiveDate.closest("a").href;
   issueLink.textContent="阅读当期日报";
   var issueLine=document.createElement("p");
   issueLine.appendChild(issueLink);
   detail.appendChild(issueLine);
 }`);
}

function applyArchiveLayout(page, issues, reading) {
  if (!page.includes('class="archive-grid"')) return page;
  const formatted = page.replace(archiveSection, section => section
    .replace(/<section\b(?![^>]*\bdata-archive-layout\b)/i, "<section data-archive-layout")
    .replace(archiveGrids, () => archiveCards(issues, reading)));
  const oldStyles = /<style id="archive-layout">[\s\S]*?<\/style>\r?\n?/;
  const layoutLink = '<link rel="stylesheet" href="/edition-layout.css">';
  return addCalendarLink(formatted).replaceAll(layoutLink, "").replace(oldStyles, "").replace(/<\/head>/i,
    '<style id="archive-layout">\n' + styles + "</style>\n" + layoutLink + "</head>");
}

function installArchiveLayout(directory) {
  const archive = path.join(directory, "archive");
  const filenames = fs.readdirSync(archive).filter(file => /^\d{4}-\d{2}-\d{2}\.html$/.test(file));
  const index = path.join(directory, "index.html");
  const homepage = fs.readFileSync(index, "utf8");
  const issues = publishedIssues(directory, homepage, filenames);
  const latest = issues.find(issue => issue.latest).date;
  return [index, ...filenames.map(file => path.join(archive, file))].map(file => {
    const original = file === index ? homepage : fs.readFileSync(file, "utf8");
    const page = installCover(file === index
      ? applyArchiveLayout(original, issues.filter(issue => !issue.latest), latest)
      : applyArchiveLayout(original, issues, path.basename(file, ".html")));
    if (page !== original) fs.writeFileSync(file, page);
    return page;
  });
}

if (require.main === module) {
  if (!process.argv[2]) throw Error("Usage: node source/archive-layout-build.js <site directory>");
  installArchiveLayout(path.resolve(process.argv[2]));
}

module.exports = installArchiveLayout;
