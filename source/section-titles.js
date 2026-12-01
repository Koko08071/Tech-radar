const fs = require("node:fs");
const path = require("node:path");

const titles = {
  try: "工具实验室",
  radar: "前沿雷达",
  insight: "科技洞察",
  academy: "产品研习",
  archive: "往期档案",
};

const mobileStyle = `<style id="radar-section-titles">
@media (max-width: 760px) {
  html body header.top .nav nav.links {
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
  }
  html body header.top .nav nav.links > a[lang="zh-CN"] {
    min-width: min-content !important;
    padding-inline: 2px !important;
    font-size: clamp(10px, 2.8vw, 13px) !important;
    white-space: normal !important;
    text-align: center;
    text-wrap: balance;
  }
}
</style>`;

function applySectionTitles(page) {
  const nav = /<nav\b[^>]*>[\s\S]*?<\/nav>/gi;
  const link = /(<a\b[^>]*\bhref="#(try|radar|insight|academy|archive)"[^>]*?)(?: lang="(?:en|zh-CN)")?>[^<]*(<\/a>)/g;
  const sectionHeading = /(<section\b[^>]*\bid="(try|radar|insight|academy|archive)"[^>]*>(?:(?!<\/section>)[\s\S])*?<h2\b[^>]*?)(?: lang="(?:en|zh-CN)")?>[^<]*(<\/h2>)/g;
  const useTitle = (_, opening, id, closing) => `${opening} lang="zh-CN">${titles[id]}${closing}`;
  const updated = page.replace(nav, markup => markup.replace(link, useTitle))
    .replace(sectionHeading, useTitle);

  const previousStyle = /<style id="radar-section-titles">[\s\S]*?<\/style>/;
  if (previousStyle.test(updated)) return updated.replace(previousStyle, mobileStyle);
  if (updated === page) return page;
  return updated.replace(/<\/head>/i, `${mobileStyle}\n</head>`);
}

function installSectionTitles(directory) {
  const archive = path.join(directory, "archive");
  const files = [path.join(directory, "index.html"), ...fs.readdirSync(archive)
    .filter(file => file.endsWith(".html")).map(file => path.join(archive, file))];
  return files.map(file => {
    const original = fs.readFileSync(file, "utf8");
    const page = applySectionTitles(original);
    if (page !== original) fs.writeFileSync(file, page);
    return page;
  });
}

module.exports = { applySectionTitles, installSectionTitles };
