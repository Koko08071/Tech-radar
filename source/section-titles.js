const fs = require("node:fs");
const path = require("node:path");

const titles = {
  "try": "Tool Directory",
  "radar": "Innovation Briefs",
  "insight": "Technology Analysis",
  "academy": "Product Frameworks",
  "archive": "Edition Archive"
};

const mobileStyle = `<style id="radar-section-titles">
/* Compact editorial rhythm; keep the content cards readable. */
html body #home > section.section{padding-top:clamp(18px,2.2vw,32px)!important;padding-bottom:clamp(14px,1.8vw,26px)!important}
html body #home .hero.hero-interactive{padding-top:clamp(30px,4.2vw,65px)!important;padding-bottom:clamp(12px,2vw,28px)!important}
html body #home .hero-copy h1.radar-cinematic-title,html body.light #home .hero-copy h1.radar-cinematic-title{margin:clamp(18px,2.5vw,36px) auto clamp(18px,2.5vw,36px)!important}
html body #home :is(#try,#radar,#insight,#academy,#archive) .section-head{display:block!important;padding-bottom:10px!important;margin-bottom:16px!important}
html body #home :is(#try,#radar,#insight,#academy,#archive) .section-head h2{margin:0!important;font-size:clamp(25px,3vw,38px)!important;letter-spacing:-.035em!important;line-height:1.18!important}
html body #home #try :is(.issue24-try-card,.try-card){min-height:0!important}
html body #home #try :is(.issue24-try-img,.try-visual){min-height:0!important}
@media(max-width:768px){
  html body header.top .nav nav.links{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:2px!important}
  html body:not(.light) header.top .nav nav.links>a[lang="en"],html body.light header.top .nav nav.links>a[lang="en"]{font-size:clamp(10px,2.7vw,12px)!important;white-space:normal!important;text-wrap:balance;text-align:center;line-height:1.2!important;height:34px!important;padding:2px 3px!important}
  html body #home > section.section{padding-top:20px!important;padding-bottom:16px!important}
}
@media(min-width:769px) and (max-width:1100px){html body:not(.light) header.top .nav nav.links>a[lang="en"],html body.light header.top .nav nav.links>a[lang="en"]{font-size:12px!important;padding-inline:4px!important;letter-spacing:0!important}}

/* Final editorial overrides: compact, neutral, and mobile-safe */
.metric{border:0!important;border-left:0!important;background:transparent!important;box-shadow:none!important;border-radius:0!important}
.metric+.metric{border-left:0!important}
.lf-ecosystem-row{flex-wrap:nowrap!important;overflow-x:auto!important;justify-content:flex-start!important;scrollbar-width:none;overscroll-behavior-x:contain}
.lf-ecosystem-row::-webkit-scrollbar{display:none}
.lf-pill{background:rgba(255,255,255,.035)!important;border:1px solid rgba(185,204,230,.13)!important;box-shadow:none!important;border-radius:999px!important;color:var(--ink)!important}
.lf-pill:hover{background:rgba(255,255,255,.075)!important;box-shadow:none!important;transform:none!important}
</style>`;

function applySectionTitles(page) {
  const nav = /<nav\b[^>]*>[\s\S]*?<\/nav>/gi;
  const link = /(<a\b[^>]*\bhref="#(try|radar|insight|academy|archive)"[^>]*?)(?: lang="(?:en|zh-CN)")?>[^<]*(<\/a>)/g;
  const sectionHeading = /(<section\b[^>]*\bid="(try|radar|insight|academy|archive)"[^>]*>(?:(?!<\/section>)[\s\S])*?<h2\b[^>]*?)(?: lang="(?:en|zh-CN)")?>[^<]*(<\/h2>)/g;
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
