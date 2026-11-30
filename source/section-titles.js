const fs = require("node:fs");
const path = require("node:path");

const titles = {
  try: "Tool Directory",
  radar: "Innovation Briefs",
  insight: "Technology Analysis",
  academy: "Product Frameworks",
  archive: "Edition Archive",
};

const mobileStyle = `<style id="radar-section-titles">
@media (max-width: 760px) {
  html body header.top .nav nav.links {
    grid-template-columns: repeat(5, minmax(min-content, 1fr)) !important;
  }
  html body header.top .nav nav.links > a[lang="en"] {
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
  const link = /(<a\b[^>]*\bhref="#(try|radar|insight|academy|archive)"[^>]*?)(?: lang="en")?>[^<]*(<\/a>)/g;
  const sectionHeading = /(<section\b[^>]*\bid="(try|radar|insight|academy|archive)"[^>]*>(?:(?!<\/section>)[\s\S])*?<h2\b[^>]*?)(?: lang="en")?>[^<]*(<\/h2>)/g;
  const useTitle = (_, opening, id, closing) => `${opening} lang="en">${titles[id]}${closing}`;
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
