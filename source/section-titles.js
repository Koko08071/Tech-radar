const fs = require("node:fs");
const applyEditorialMedia = require("./editorial-media");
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


const stableStyle = "<style id=\"radar-stable-ui-v1\">\n/* Stable background composite: identical scrim on poster and decoded video. */\nhtml body .scene.radar-stable-scene,html body.light.editorial-refresh .scene.radar-stable-scene{background:#07111f!important;filter:none!important;transform:none!important;overflow:hidden!important}\nhtml body .scene.radar-stable-scene .radar-bg-fallback,html body .scene.radar-stable-scene.radar-video-playing .radar-bg-fallback{position:absolute!important;inset:0!important;z-index:0!important;background:var(--daily-scenery-photo) center/cover no-repeat!important;filter:none!important;opacity:1!important;transform:none!important;animation:none!important;transition:none!important}\nhtml body .scene.radar-stable-scene #radar-background-video.radar-bg-video{z-index:1!important;filter:none!important;transition:opacity .18s linear!important}\nhtml body:not(.light) .scene.radar-stable-scene::after,html body:not(.light) .scene.radar-stable-scene.radar-video-playing::after{content:\"\"!important;position:absolute!important;inset:0!important;z-index:2!important;opacity:1!important;background:linear-gradient(90deg,rgba(4,13,27,.65),rgba(5,13,26,.39) 55%,rgba(5,12,24,.22)),linear-gradient(180deg,rgba(4,12,24,.16),rgba(4,12,24,.32))!important;animation:none!important;transition:none!important;pointer-events:none!important}\nhtml body.light .scene.radar-stable-scene::after,html body.light.editorial-refresh .scene.radar-stable-scene::after,html body.light .scene.radar-stable-scene.radar-video-playing::after,html body.light.editorial-refresh .scene.radar-stable-scene.radar-video-playing::after{content:\"\"!important;position:absolute!important;inset:0!important;z-index:2!important;opacity:1!important;background:linear-gradient(90deg,rgba(12,30,47,.60),rgba(16,34,51,.35) 50%,rgba(20,40,57,.09) 100%)!important;animation:none!important;transition:none!important;pointer-events:none!important}\n@media(max-width:768px){html body:not(.light) .scene.radar-stable-scene::after,html body:not(.light) .scene.radar-stable-scene.radar-video-playing::after{background:linear-gradient(180deg,rgba(4,13,27,.65),rgba(4,13,27,.40))!important}html body.light .scene.radar-stable-scene::after,html body.light.editorial-refresh .scene.radar-stable-scene::after,html body.light .scene.radar-stable-scene.radar-video-playing::after,html body.light.editorial-refresh .scene.radar-stable-scene.radar-video-playing::after{background:linear-gradient(180deg,rgba(12,30,47,.62),rgba(14,32,50,.29))!important}}\n@media(prefers-reduced-motion:reduce){html body .scene.radar-stable-scene #radar-background-video.radar-bg-video{transition:none!important}}\n/* A text-only lesson is one column, not an empty half-width grid. */\nhtml body #academy .academy-story .lesson-pair:has(> .lesson-copy:only-child),html body #academy .academy-story .lesson-pair[data-radar-no-media]{grid-template-columns:minmax(0,1fr)!important;gap:0!important}\nhtml body #academy .academy-story .lesson-pair:has(> .lesson-evidence):not(:has(> .lesson-evidence :is(img[src]:not([src=\"\"]):not([data-radar-media-failed]),svg,video,iframe))){grid-template-columns:minmax(0,1fr)!important;gap:0!important}\nhtml body #academy .academy-story .lesson-pair[data-radar-no-media]>.lesson-evidence,html body #academy .academy-story .lesson-pair>.lesson-evidence:not(:has(:is(img[src]:not([src=\"\"]):not([data-radar-media-failed]),svg,video,iframe))){display:none!important}\nhtml body #academy .academy-story .lesson-pair[data-radar-no-media]>.lesson-copy,html body #academy .academy-story .lesson-pair>.lesson-copy:only-child{width:100%!important;max-width:none!important;min-width:0!important}\n</style>";
const firstPaint = "<script id=\"radar-first-paint\">(()=>{try{if(localStorage.getItem(\"radar-theme\")===\"light\")document.body.classList.add(\"light\");}catch(_){}const check=img=>{if(!(img instanceof HTMLImageElement)||!img.closest(\"#academy .lesson-evidence\"))return;if(!img.getAttribute(\"src\")||(img.complete&&!img.naturalWidth))img.setAttribute(\"data-radar-media-failed\",\"\");const fig=img.closest(\".lesson-evidence\"),pair=fig.closest(\".lesson-pair\");if(pair&&!fig.querySelector('img[src]:not([src=\"\"]):not([data-radar-media-failed]),svg,video,iframe'))pair.setAttribute(\"data-radar-no-media\",\"\");};document.addEventListener(\"error\",e=>{if(e.target instanceof HTMLImageElement){e.target.setAttribute(\"data-radar-media-failed\",\"\");check(e.target)}},true);document.addEventListener(\"DOMContentLoaded\",()=>document.querySelectorAll(\"#academy .lesson-evidence img\").forEach(check));})();</script>";

const sourceLinksStyle = "<style id=\"radar-source-links-v1\">\nhtml body #radar .product .radar-source-links{display:flex!important;flex-flow:row wrap!important;align-items:center!important;justify-content:flex-start!important;align-self:stretch!important;gap:6px 20px!important;margin:12px 0 0!important;padding:0!important;width:100%!important;min-width:0!important}\nhtml body #radar .product .radar-source-links>a.source{display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;align-self:center!important;white-space:nowrap!important;width:auto!important;margin:0!important;padding:2px 0!important;line-height:1.5!important}\n@media(max-width:480px){html body #radar .product .radar-source-links{gap:6px 16px!important}}\n</style>";
const sourceLinksScript = "<script id=\"radar-source-links-script\">(()=>{function group(){document.querySelectorAll(\"#radar .product .body\").forEach(body=>{const links=Array.from(body.children).filter(el=>el.matches(\"a.source\"));if(!links.length)return;const row=document.createElement(\"div\");row.className=\"radar-source-links\";row.setAttribute(\"role\",\"group\");row.setAttribute(\"aria-label\",\"产品资料链接\");links[0].before(row);links.forEach(link=>row.append(link));});}if(document.readyState===\"complete\")group();else document.addEventListener(\"DOMContentLoaded\",()=>requestAnimationFrame(group),{once:true});})();</script>";
function applySourceLinks(page){return page.replace(/<style id="radar-source-links-v1">[\s\S]*?<\/style>\s*/g,"").replace(/<script id="radar-source-links-script">[\s\S]*?<\/script>/g,"").replace(/<\/head>/i,sourceLinksStyle+"\n</head>").replace(/<\/body>/i,sourceLinksScript+"</body>");}


const brandLogos = [["mistral.ai/","mistral","https://avatars.githubusercontent.com/u/132372032?s=200&v=4","https://github.com/mistralai","png"],["research.ibm.com/","ibm-granite","https://avatars.githubusercontent.com/u/167822367?s=200&v=4","https://github.com/ibm-granite","png"],["aboutamazon.com/news/aws/","aws","https://avatars.githubusercontent.com/u/2232217?s=200&v=4","https://github.com/aws","png"],["seed.bytedance.com/","seed","https://avatars.githubusercontent.com/u/202897071?s=200&v=4","https://github.com/ByteDance-Seed","png"],["docs.qwencloud.com/","qwen","https://avatars.githubusercontent.com/u/141221163?s=200&v=4","https://github.com/QwenLM","png"],["mi.com/","xiaomi","https://www.mi.com/favicon.ico","https://www.mi.com/","ico"],["jakearchibald.github.io/svgomg/","svgomg","https://jakearchibald.github.io/svgomg/imgs/icon.png","https://github.com/jakearchibald/svgomg/blob/main/gulpfile.js","png"],["play.d2lang.com/","d2","https://play.d2lang.com/assets/icons/d2-logo.svg","https://play.d2lang.com/","svg"]];
const realLogosStyle = "<style id=\"radar-real-logos-v1\">\nhtml body #home .lf-ecosystem a.lf-pill .lf-mark{display:none!important}\nhtml body #home .lf-ecosystem a.lf-pill .radar-brand-logo{display:block!important;width:24px!important;height:24px!important;min-width:0!important;flex:0 0 auto!important;object-fit:contain!important;object-position:center!important;border:0!important;border-radius:4px!important;background:transparent!important;box-shadow:none!important;filter:none!important}\nhtml body #home .lf-ecosystem a.lf-pill .radar-brand-logo[data-logo=\"seed\"]{width:48px!important;height:24px!important}\nhtml body #home .lf-ecosystem a.lf-pill .radar-brand-logo[hidden]{display:none!important}\n</style>";
const realLogosScript = "<script id=\"radar-real-logos-script\">(()=>{function fix(img){if(img.dataset.logoRetried||!img.dataset.logoAsset){img.hidden=true;return;}img.dataset.logoRetried=\"1\";img.src=img.dataset.logoAsset;}document.addEventListener(\"error\",e=>{if(e.target.matches?.(\"img.radar-brand-logo\"))fix(e.target)},true);document.addEventListener(\"DOMContentLoaded\",()=>document.querySelectorAll(\"img.radar-brand-logo\").forEach(i=>{if(i.complete&&!i.naturalWidth&&!i.hidden)fix(i)}));})();</script>";
function applyRealLogos(page){
 const escapeAttr=s=>s.replace(/&/g,"&amp;").replace(/"/g,"&quot;");
 return page.replace(/<section\b[^>]*\bclass="[^"]*\blf-ecosystem\b[^"]*"[^>]*>[\s\S]*?<\/section>/gi,section=>section.replace(/(<a\b[^>]*\bclass="[^"]*\blf-pill\b[^"]*"[^>]*>)([\s\S]*?)(<\/a>)/gi,(full,opening,inner,close)=>{
   const href=opening.match(/\bhref="([^"]+)"/)?.[1]||"";
   const key=href.replace(/^https?:\/\/(?:www\.)?/i,"");
   const found=brandLogos.find(x=>key.startsWith(x[0]));
   const existing=inner.match(/<img\b[^>]*\bclass="[^"]*\bradar-brand-logo\b[^"]*"[^>]*>/i)?.[0];
   inner=inner.replace(/<span\b[^>]*\bclass="[^"]*\blf-mark\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi,"").replace(/<img\b[^>]*\bclass="[^"]*\bradar-brand-logo\b[^"]*"[^>]*>/gi,"");
   const img=found?'<img class="radar-brand-logo" data-logo="'+found[1]+'" src="/assets/brand-logos/'+found[1]+'.'+found[4]+'" data-logo-asset="'+escapeAttr(found[2])+'" data-logo-source="'+escapeAttr(found[3])+'" alt="" decoding="async" referrerpolicy="no-referrer">':(existing&&/data-logo-source="https:\/\//.test(existing)?existing:"");
   return opening+img+inner+close;
 })).replace(/<style id="radar-real-logos-v1">[\s\S]*?<\/style>\s*/g,"").replace(/<script id="radar-real-logos-script">[\s\S]*?<\/script>/g,"").replace(/<\/head>/i,realLogosStyle+"\n</head>").replace(/<\/body>/i,realLogosScript+"</body>");
}
function cacheBrandLogos(directory){
 const {execFileSync}=require("node:child_process");
 const target=path.join(directory,"assets","brand-logos");
 fs.mkdirSync(target,{recursive:true});
 for(const [,name,url,,ext] of brandLogos){
   const file=path.join(target,name+"."+ext),tmp=file+".part";
   if(fs.existsSync(file)&&fs.statSync(file).size>0)continue;
   try{
     execFileSync("curl",["-fsSL","--connect-timeout","4","--max-time","8",url,"-o",tmp],{stdio:"ignore"});
     const b=fs.readFileSync(tmp);
     const isImage=ext==="svg"?/<svg[\s>]/i.test(b.toString("utf8")):ext==="ico"?b.length>4&&b[0]===0&&b[1]===0&&b[2]===1&&b[3]===0:b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))||b[0]===255&&b[1]===216;
     if(!isImage||b.length>2000000)throw Error("Invalid image");
     fs.renameSync(tmp,file);
     console.log("Brand logo cached: "+name);
   }catch(e){console.warn("Brand logo not cached, use original URL or omit: "+name);}
   finally{fs.rmSync(tmp,{force:true});}
 }
 fs.writeFileSync(path.join(target,"sources.json"),JSON.stringify(brandLogos.map(([match,brand,asset,source,format])=>({brand,asset,source,format,cached:fs.existsSync(path.join(target,brand+"."+format))})),null,2)+"\n");
}

const clockStyle = "<style id=\"radar-clock-distinct-v1\">\n/* Treat the live date/time as a utility control, not another section label. */\nhtml body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock{\n  box-sizing:border-box!important;height:38px!important;min-height:38px!important;\n  padding:0 11px!important;gap:9px!important;\n  border:1px solid rgba(105,178,248,.38)!important;border-radius:11px!important;\n  background:linear-gradient(135deg,rgba(25,54,83,.91),rgba(9,24,43,.92))!important;\n  box-shadow:inset 0 1px 0 rgba(225,241,255,.11),0 4px 14px rgba(0,0,0,.16)!important;\n  color:#eaf4ff!important;\n}\nhtml body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock .clock-date{\n  display:inline-flex!important;align-items:center!important;\n  font-size:10px!important;font-weight:600!important;line-height:1!important;\n  letter-spacing:.025em!important;color:#a9c3df!important;white-space:nowrap!important;\n}\nhtml body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock time{\n  display:inline-flex!important;align-items:center!important;\n  width:auto!important;min-width:0!important;max-width:none!important;flex:0 0 auto!important;\n  padding-left:10px!important;border-left:1px solid rgba(150,190,230,.27)!important;\n  font-size:13px!important;font-weight:750!important;line-height:1!important;\n  letter-spacing:.015em!important;font-variant-numeric:tabular-nums!important;\n  color:#f3f8ff!important;text-shadow:none!important;\n}\nhtml body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock time::before{\n  content:'•';display:inline-block;margin-right:6px;color:#7dc8ff;font-size:12px;line-height:1;\n}\nhtml body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock .cal-caret{\n  margin-left:1px!important;color:#8ebbe9!important;opacity:.9!important;\n}\nhtml body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock:hover{\n  border-color:rgba(125,195,255,.65)!important;\n  background:linear-gradient(135deg,rgba(31,66,101,.96),rgba(11,30,53,.96))!important;\n}\nhtml body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock:focus-visible{\n  outline:2px solid rgba(125,195,255,.8)!important;outline-offset:2px!important;\n}\nhtml body.light header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock{\n  border-color:rgba(74,139,207,.30)!important;\n  background:linear-gradient(135deg,rgba(246,251,255,.98),rgba(222,238,253,.96))!important;\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.95),0 3px 12px rgba(39,83,130,.10)!important;\n  color:#193d61!important;\n}\nhtml body.light header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock .clock-date{color:#5c7693!important}\nhtml body.light header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock time{\n  color:#193d61!important;border-left-color:rgba(74,139,207,.25)!important;\n}\nhtml body.light header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock time::before{color:#398bd3!important}\nhtml body.light header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock .cal-caret{color:#527da8!important}\n@media(max-width:768px){\n  html body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock{\n    height:34px!important;min-height:34px!important;padding:0 8px!important;gap:7px!important;\n  }\n  html body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock .clock-date{font-size:9px!important}\n  html body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock time{font-size:12px!important;padding-left:7px!important}\n  html body header.top .radar-nav-controls #calendar-wrap #calendar-toggle.clock time::before{font-size:10px!important;margin-right:4px!important}\n}\n</style>";

function applyStableUI(page) {
  return applyEditorialMedia(applyRealLogos(applySourceLinks(page.replace(/<style id="radar-stable-ui-v1">[\s\S]*?<\/style>\s*/g, "").replace(/<\/head>/i, stableStyle+"\n"+clockStyle+"\n</head>")
    .replace(/<script id="radar-first-paint">[\s\S]*?<\/script>/g,"").replace(/<body\b[^>]*>/i,m=>m+firstPaint)
    .replace(/<div class="scene(?: radar-stable-scene)?">(?=<div class="radar-bg-fallback")/g,'<div class="scene radar-stable-scene">'))));
}

function applySectionTitles(page) {
  const nav = /<nav\b[^>]*>[\s\S]*?<\/nav>/gi;
  const link = /(<a\b[^>]*\bhref="#(try|radar|insight|academy|archive)"[^>]*?)(?: lang="(?:en|zh-CN)")?>[^<]*(<\/a>)/g;
  const sectionHeading = /(<section\b[^>]*\bid="(try|radar|insight|academy|archive)"[^>]*>(?:(?!<\/section>)[\s\S])*?<h2\b[^>]*?)(?: lang="(?:en|zh-CN)")?>[^<]*(<\/h2>)/g;
  const useTitle = (_, opening, id, closing) => `${opening} lang="en">${titles[id]}${closing}`;
  const updated = page.replace(nav, markup => markup.replace(link, useTitle))
    .replace(sectionHeading, useTitle);

  const previousStyle = /<style id="radar-section-titles">[\s\S]*?<\/style>/;
  if (previousStyle.test(updated)) return applyStableUI(updated.replace(previousStyle, mobileStyle));
  if (updated === page) return applyStableUI(page);
  return applyStableUI(updated.replace(/<\/head>/i, `${mobileStyle}\n</head>`));
}

function installSectionTitles(directory) {
  cacheBrandLogos(directory);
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
