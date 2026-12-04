const fs=require("node:fs"),path=require("node:path"),{execFile}=require("node:child_process"),{promisify}=require("node:util");
const run=promisify(execFile),applyMedia=require("./editorial-media"),base="https://tech-radar-daily.vercel.app/",raw="https://raw.githubusercontent.com/Koko08071/Tech-radar/main/site/";
process.chdir(__dirname);
const files=["src/ambient.css","src/ambient.js","src/archive/2026-11-17.html","src/archive/2026-11-18.html","src/archive/2026-11-19.html","src/archive/2026-11-20.html","src/archive/2026-11-21.html","src/archive/2026-11-22.html","src/archive/2026-11-23.html","src/archive/2026-11-24.html","src/archive/2026-11-25.html","src/archive/2026-11-26.html","src/archive/2026-11-27.html","src/archive/2026-11-28.html","src/archive/2026-11-29.html","src/archive/2026-11-30.html","src/assets/2026-11-25-image-sources.json","src/assets/2026-11-26-adoption-curve.png","src/assets/2026-11-26-background-tech.jpeg","src/assets/2026-11-26-image-sources.json","src/assets/2026-11-26-iron.jpeg","src/assets/2026-11-26-krita.webp","src/assets/2026-11-26-mellum.png","src/assets/2026-11-26-nwm.jpg","src/assets/2026-11-26-p3c.jpg","src/assets/2026-11-26-photopea.webp","src/assets/2026-11-26-voicepad.jpg","src/assets/2026-11-26-xlflash.jpg","src/assets/2026-11-27-background-robotics.jpg","src/assets/2026-11-27-background-robotics.mp4","src/assets/2026-11-27-datacanvas.jpg","src/assets/2026-11-27-engineai-t800.png","src/assets/2026-11-27-iplay80h.jpg","src/assets/2026-11-27-n8n.jpg","src/assets/2026-11-27-openscad.png","src/assets/2026-11-27-service-blueprint.webp","src/assets/2026-11-27-spire2.jpg","src/assets/2026-11-27-watch-gt2.png","src/assets/2026-11-27-x500.jpg","src/assets/2026-11-28-aura.jpg","src/assets/2026-11-28-b65.jpg","src/assets/2026-11-28-background.jpg","src/assets/2026-11-28-excalidraw.png","src/assets/2026-11-28-g2.jpg","src/assets/2026-11-28-kt.jpg","src/assets/2026-11-28-ling.png","src/assets/2026-11-28-ollo.png","src/assets/2026-11-28-squoosh.jpg","src/assets/2026-11-29-background.jpg","src/assets/2026-11-29-hmd.jpg","src/assets/2026-11-29-lecoo.jpg","src/assets/2026-11-29-matebook.jpg","src/assets/2026-11-29-mermaid.png","src/assets/2026-11-29-robooh.png","src/assets/2026-11-29-rog.jpg","src/assets/2026-11-29-storm.jpg","src/assets/2026-11-29-wokwi.png","src/assets/2026-11-30/chatterfly.webp","src/assets/2026-11-30/contrast.jpg","src/assets/2026-11-30/gmail-undo-send.webp","src/assets/2026-11-30/keychron.webp","src/assets/2026-11-30/led.webp","src/assets/2026-11-30/mijia.webp","src/assets/2026-11-30/pico.webp","src/assets/2026-11-30/sources.json","src/assets/2026-11-30/system-status-feedback.webp","src/assets/2026-11-30/testufo.jpg","src/assets/2026-11-30/walker.webp","src/assets/2026-12-01/aws-quick-workflow.svg","src/assets/2026-12-01/granite-docling-v2-flow.svg","src/assets/2026-12-01/hick-law-curve.svg","src/assets/2026-12-01/qwen-audio-3-1-live-flow.svg","src/assets/2026-12-01/seed-audio-1-5-flow.svg","src/assets/2026-12-01/sources.json","src/assets/22-nasa.jpg","src/assets/23-nasa-ngc7129.jpg","src/assets/daily-motion/antarctic-sea-ice.jpg","src/assets/daily-motion/antarctic-sea-ice.mp4","src/assets/daily-motion/carbon-dioxide.jpg","src/assets/daily-motion/carbon-dioxide.mp4","src/assets/daily-motion/deep-star-map.jpg","src/assets/daily-motion/deep-star-map.mp4","src/assets/daily-motion/lunar-libration.jpg","src/assets/daily-motion/lunar-libration.mp4","src/assets/daily-motion/solar-flare.jpg","src/assets/daily-motion/solar-flare.mp4","src/assets/daily-motion/sources.json","src/assets/daily-motion/stereo-flyby.jpg","src/assets/daily-motion/stereo-flyby.mp4","src/assets/daily-motion/water-cycle.jpg","src/assets/daily-motion/water-cycle.mp4","src/assets/radar-motion-hd-v6.webp","src/assets/radar-motion-mobile-hd-v6.webp","src/calendar-lunar.js","src/daily-background.js","src/editorial.css","src/editorial.js","src/licensed-fogg.css","src/polish.js","src/site-polish.css","src/assets/brand-logos/mistral.png","src/assets/brand-logos/ibm-granite.png","src/assets/brand-logos/aws.png","src/assets/brand-logos/seed.png","src/assets/brand-logos/qwen.png","src/assets/brand-logos/xiaomi.ico","src/assets/brand-logos/svgomg.png","src/assets/brand-logos/d2.svg","src/assets/brand-logos/sources.json","src/archive/2026-12-01.html","src/assets/2026-12-02/sources.json","src/assets/2026-12-02/lens.gif","src/assets/2026-12-02/obvious-logo.ico","src/assets/2026-12-02/recpix.jpg","src/assets/2026-12-02/voicecursor.jpg","src/assets/2026-12-02/wim-ex.jpg","src/assets/2026-12-02/voicecursor-logo.png","src/assets/2026-12-02/recpix-logo.png","src/assets/2026-12-02/hexby.png","src/assets/2026-12-02/hexby-logo.png","src/assets/2026-12-02/lens-logo.png","src/assets/2026-12-02/trae.png","src/assets/2026-12-02/pocket.webp","src/assets/2026-12-02/lens-display-v2.webp","src/assets/2026-12-02/recpix-display-v2.webp","src/assets/2026-12-02/voicecursor-display-v2.webp","src/assets/2026-12-02/wim-ex-display-v2.webp","src/assets/2026-12-02/hexby-display-v2.webp","src/assets/2026-12-02/trae-display-v2.webp","src/assets/2026-12-02/pocket-display-v2.webp","src/assets/2026-12-02/obvious-autobuild-ui.png"];
const external={"src/assets/2026-12-02/lens-display-v2.webp":"https://raw.githubusercontent.com/xiaomi-research/xiaomi-lens-0/main/docs/assets/samples/showcase_all_domains.gif","src/assets/2026-12-02/lens.gif":"https://raw.githubusercontent.com/xiaomi-research/xiaomi-lens-0/main/docs/assets/samples/showcase_all_domains.gif","src/assets/2026-12-02/obvious-logo.ico":"https://www.obvious.ai/favicon.ico?favicon.1tofr5xzhm0gk.ico","src/assets/2026-12-02/recpix-display-v2.webp":"https://recpix.app/assets/hero/final1.jpg","src/assets/2026-12-02/recpix.jpg":"https://recpix.app/assets/hero/final1.jpg","src/assets/2026-12-02/voicecursor-display-v2.webp":"https://voicecursor.ai/_next/image?url=%2Fimages%2Faction-mode%2Fhero.webp&w=3840&q=75","src/assets/2026-12-02/voicecursor.jpg":"https://voicecursor.ai/_next/image?url=%2Fimages%2Faction-mode%2Fhero.webp&w=3840&q=75","src/assets/2026-12-02/wim-ex-display-v2.webp":"https://mmx.prnewswire.com/media/MS2045426/WIM-EX.jpg?id=OA3107758","src/assets/2026-12-02/wim-ex.jpg":"https://mmx.prnewswire.com/media/MS2045426/WIM-EX.jpg?id=OA3107758","src/assets/2026-12-02/voicecursor-logo.png":"https://voicecursor.ai/icons/favicon.ico","src/assets/2026-12-02/recpix-logo.png":"https://recpix.app/icon.png?icon.3109dbdx042rr.png","src/assets/2026-12-02/hexby-display-v2.webp":"https://hexby.ai/shots/all-components.png?v=4","src/assets/2026-12-02/hexby.png":"https://hexby.ai/shots/all-components.png?v=4","src/assets/2026-12-02/hexby-logo.png":"https://hexby.ai/shortcut-icon.png","src/assets/2026-12-02/lens-logo.png":"https://i02.appmifile.com/i18n/scm/favicon.ico","src/assets/2026-12-02/trae-display-v2.webp":"https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/f5cd1485db3b4f328599afe28a1b54d9~tplv-goo7wpa0wc-topic.png","src/assets/2026-12-02/trae.png":"https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/f5cd1485db3b4f328599afe28a1b54d9~tplv-goo7wpa0wc-topic.png","src/assets/2026-12-02/pocket-display-v2.webp":"https://ppaiagent.com/uploads/news/2568/a6c4475194f9.webp","src/assets/2026-12-02/pocket.webp":"https://ppaiagent.com/uploads/news/2568/a6c4475194f9.webp"};

const snapshot=path.resolve("../site");fs.mkdirSync("src/archive",{recursive:true});
if(fs.existsSync(snapshot))fs.cpSync(snapshot,"src",{recursive:true});
function valid(file){if(!fs.existsSync(file)||!fs.statSync(file).size)return false;if(/\.(webp|jpe?g|png|gif|ico|svg)$/i.test(file)){const b=fs.readFileSync(file).subarray(0,80);return b[0]===255&&b[1]===216||b[0]===137&&b[1]===80||b.toString("ascii",0,4)==="RIFF"&&b.toString("ascii",8,12)==="WEBP"||b.toString("ascii",0,3)==="GIF"||b[0]===0&&b[1]===0&&b[2]===1||/^\s*(?:<\?xml|<svg)/i.test(b.toString())}return true}
async function restore(file){if(valid(file))return;fs.mkdirSync(path.dirname(file),{recursive:true});const tmp=file+".partial";for(const url of [base+file.slice(4),raw+file.slice(4),external[file]].filter(Boolean)){try{await run("curl",["-fsSL","--retry","1","--max-time","30","-A","Mozilla/5.0",url,"-o",tmp]);fs.renameSync(tmp,file);if(valid(file))return;fs.rmSync(file,{force:true})}catch{fs.rmSync(tmp,{force:true})}}if(/\.(html|css|js|mp4)$/i.test(file))throw Error("Required resource unavailable: "+file);console.warn("Optional resource unavailable: "+file)}

async function fetchDailyCovers(){
 const specs=[
  {key:"muse-charm",section:"product",pages:["https://www.meta.com/muse-charm/","https://www.meta.com/blog/meet-muse-charm-the-first-device-made-for-your-muse/","https://www.01net.com/actualites/meta-devoile-muse-charm-gadget-ia-facon-tamagotchi.html"],direct:["https://www.01net.com/app/uploads/2026/09/meta-muse-charm-1344x896.jpg"],alt:/Muse Charm with Muse on its display|Muse Charm screen/i,credit:"图源：01net · Muse Charm 产品图"},
  {key:"oak-4-lite",section:"product",pages:["https://shop.luxonis.com/products/oak-4-lite.js","https://shop.luxonis.com/products/oak-4-lite","https://docs.luxonis.com/overview/toplevel-features/remote_management/"],json:true,direct:["https://docs.luxonis.com/static/images/overview/oak4_cams.webp"],credit:"图源：Luxonis 官方 OAK 4 系列产品图（系列示意）"},
  {key:"minimax-m4",section:"product",pages:["https://www.minimax.io/blog/m4","https://www.minimax.io/"],alt:/M4 throughput on Huawei 950DT vs NVIDIA GB300|Model Pricing \\(USD\\)/i,credit:"图源：MiniMax 官方技术资料"},
  {key:"visionpsy2",section:"product",pages:["https://qvac.tether.io/blog/on-device-vision-ai-visionpsy2","https://huggingface.co/blog/qvac/visionpsy2-blog"],alt:/Figure 1: Model size vs. overall score across 26 vision-language benchmarks|Figure 2: Average score over 26 multimodal benchmarks|Bar chart: VisionPsy2-850M averages 69\\.30/i,credit:"图源：QVAC 官方技术资料"},
  {key:"medgemma2",section:"product",pages:["https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/"],alt:/Diagram of MedGemma 2|MedGemma 2 at a glance/i,credit:"图源：Google Research 官方技术图"},
  {key:"sov-omni",section:"product",pages:["https://huggingface.co/blog/salesforce-sovereign-intelligence/sov-omni-1-mini"],alt:/SOV-Omni-1-Mini|Salesforce.*speech/i,credit:"图源：Salesforce 官方模型资料"},
  {key:"pillowfort",section:"tool",pages:["https://blog.google/innovation-and-ai/models-and-research/google-labs/try-pillowfort/","https://labs.google.com/pillowfort/about"],alt:/Pillowfort|game creation canvas/i,credit:"图源：Google Labs 官方界面"},
  {key:"retell",section:"tool",pages:["https://www.retellai.com/simulation-testing-suite"],alt:/simulation testing|voice agent|test suite/i,credit:"图源：Retell AI 官方界面"},
  {key:"paddleocr",section:"tool",pages:["https://www.paddleocr.ai/main/en/version3.x/algorithm/PaddleOCR-VL/PaddleOCR-VL-1.8.html","https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8"],alt:/Layout analysis with PP-DocLayoutV4|PaddleOCR-VL-1\\.8 Architecture/i,credit:"图源：PaddleOCR 官方技术图"}
 ];
 const decode=s=>String(s||"").replace(/&amp;/g,"&").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&#x2F;/g,"/");
 const attr=(tag,n)=>decode(tag.match(new RegExp("\\s"+n+"\\s*=\\s*([\"'])(.*?)\\1","i"))?.[2]||"");
 const imageExt=bytes=>bytes[0]===255&&bytes[1]===216?"jpg":bytes[0]===137&&bytes[1]===80?"png":bytes.toString("ascii",0,4)==="RIFF"&&bytes.toString("ascii",8,12)==="WEBP"?"webp":bytes.toString("ascii",0,3)==="GIF"?"gif":null;
 const manifest=[];
 for(const spec of specs){
  let chosen=null;
  for(const page of spec.pages){
   try{
    const {stdout:html}=await run("curl",["-fsSL","--max-time","28","-A","Mozilla/5.0",page],{maxBuffer:18*1024*1024});
    let candidates=(spec.direct||[]).map(url=>({url,alt:spec.key,score:8}));
    if(spec.json){try{const obj=JSON.parse(html);for(const u of obj.images||[])candidates.push({url:u,alt:obj.title||spec.key,score:5})}catch{}}
    else{
     const normalized=html.replace(/\\u0026/g,"&").replace(/\\\//g,"/");
     for(const tag of normalized.matchAll(/<img\b[^>]*>/gi)){
      const t=tag[0],alt=attr(t,"alt"),urls=[...attr(t,"srcset").split(",").map(v=>v.trim().split(/\s+/)[0]).reverse(),attr(t,"data-src"),attr(t,"data-lazy-src"),attr(t,"src")].filter(Boolean);
      for(const raw of urls){try{const u=new URL(raw,page);if(u.protocol==="https:"&&!/favicon|logo|avatar|sprite|badge|placeholder|icon/i.test(u.pathname))candidates.push({url:u.href,alt,score:spec.alt&&spec.alt.test(alt)?10:1})}catch{}}
     }
     for(const tag of normalized.matchAll(/<meta\b[^>]*>/gi)){const t=tag[0],property=attr(t,"property")||attr(t,"name");if(/^(og:image|twitter:image)$/i.test(property)){try{const u=new URL(attr(t,"content"),page);if(u.protocol==="https:")candidates.push({url:u.href,alt:spec.key,score:3})}catch{}}}
    }
    candidates.sort((a,b)=>b.score-a.score);
    for(const candidate of candidates){
     try{
      const tmp="src/assets/2026-12-04/"+spec.key+".partial";fs.mkdirSync(path.dirname(tmp),{recursive:true});
      await run("curl",["-fsSL","--max-time","24","-A","Mozilla/5.0","-e",page,candidate.url,"-o",tmp]);
      const bytes=fs.readFileSync(tmp);if(bytes.length<9000)continue;
      const ext=imageExt(bytes);if(!ext)continue;
      const target="src/assets/2026-12-04/"+spec.key+"."+ext;fs.renameSync(tmp,target);
      chosen={path:"/"+target.slice(4),source:candidate.url,page,alt:candidate.alt||spec.key,credit:spec.credit,bytes:bytes.length};break;
     }catch{}
    }
    if(chosen)break;
   }catch{}
  }
  if(chosen){manifest.push({key:spec.key,...chosen});console.log("DAILY_COVER_OK "+spec.key+" "+chosen.path+" "+chosen.bytes)}
  else{manifest.push({key:spec.key,missing:true});console.warn("DAILY_COVER_MISSING "+spec.key)}
 }
 const index="src/index.html";let html=fs.readFileSync(index,"utf8");
 const start=html.indexOf("const items="),end=html.indexOf(";const esc=",start);if(start<0||end<0)throw Error("items block missing");const data=JSON.parse(html.slice(start+12,end));for(const c of manifest.filter(x=>!x.missing&&specs.find(s=>s.key===x.key)?.section==="product")){const item=data.find(x=>x.key===c.key);if(item)Object.assign(item,{image:c.path,imageSource:c.source,alt:c.alt,credit:c.credit,backups:[]})}html=html.slice(0,start)+"const items="+JSON.stringify(data)+";const esc="+html.slice(end+11);
 for(const c of manifest.filter(x=>!x.missing&&specs.find(s=>s.key===x.key)?.section==="tool")){
  const re=new RegExp('(<img\\s+data-tool-image="'+c.key+'"\\s+src=")[^"]*(" alt=")[^"]*(")','i');
  html=html.replace(re,(_,a,b,z)=>a+c.path+b+String(c.alt).replace(/&/g,"&amp;").replace(/"/g,"&quot;")+z);
 }
 fs.writeFileSync(index,html);
 fs.writeFileSync("src/assets/2026-12-04/image-sources.json",JSON.stringify(manifest,null,2));
}
async function fetchDailyBackground(){
 const page="https://www.pexels.com/video/industrial-robot-arm-in-high-tech-factory-32386532/";
 const video="src/assets/2026-12-04-background-robotics.mp4",poster="src/assets/2026-12-04-background-robotics.jpg";
 const videoTmp=video+".partial",posterTmp=poster+".partial";
 let videoOk=false,posterOk=false;
 try{
  fs.mkdirSync(path.dirname(video),{recursive:true});
  await run("curl",["-fLsS","--retry","1","--max-time","70","-A","Mozilla/5.0","-e",page,"https://www.pexels.com/download/video/32386532/","-o",videoTmp]);
  const bytes=fs.readFileSync(videoTmp);
  if(bytes.length>300000&&bytes.toString("ascii",4,8)==="ftyp"){fs.renameSync(videoTmp,video);videoOk=true}else fs.rmSync(videoTmp,{force:true});
 }catch{fs.rmSync(videoTmp,{force:true})}
 try{
  await run("curl",["-fsSL","--retry","1","--max-time","30","-A","Mozilla/5.0","-e",page,"https://images.pexels.com/videos/32386532/pexels-photo-32386532.jpeg?auto=compress&dpr=1&h=750&w=1260","-o",posterTmp]);
  const bytes=fs.readFileSync(posterTmp);
  if(bytes.length>12000&&bytes[0]===255&&bytes[1]===216){fs.renameSync(posterTmp,poster);posterOk=true}else fs.rmSync(posterTmp,{force:true});
 }catch{fs.rmSync(posterTmp,{force:true})}
 if(videoOk&&posterOk){
  const js="src/daily-background.js";if(fs.existsSync(js)){let s=fs.readFileSync(js,"utf8").replace("/assets/2026-11-27-background-robotics.mp4","/assets/2026-12-04-background-robotics.mp4").replace("/assets/2026-11-27-background-robotics.jpg","/assets/2026-12-04-background-robotics.jpg").replace("https://www.pexels.com/photo/industrial-robot-arm-in-a-manufacturing-facility-34207359/","https://www.pexels.com/video/industrial-robot-arm-in-high-tech-factory-32386532/").replace("背景影像 · 工业机器人 · Freek Wolsink / Pexels","背景影像 · 高科技工厂机械臂 · Usman Abdulrasheed Gambo / Pexels");fs.writeFileSync(js,s)}
  const index="src/index.html";let h=fs.readFileSync(index,"utf8").replace("/assets/2026-11-27-background-robotics.jpg","/assets/2026-12-04-background-robotics.jpg");fs.writeFileSync(index,h);
  console.log("DAILY_BACKGROUND_OK "+video+" "+fs.statSync(video).size+" bytes");
 }else{
  fs.rmSync(video,{force:true});fs.rmSync(poster,{force:true});
  console.warn("DAILY_BACKGROUND_FALLBACK_KEEP_PREVIOUS "+JSON.stringify({videoOk,posterOk}));
 }
}

/* Enrich ecosystem pills before marquee clones them. Download genuine website icons to local assets. */
async function enrichEcosystem(){
 const targets=["src/index.html",...fs.readdirSync("src/archive").filter(x=>x.endsWith(".html")).map(x=>"src/archive/"+x)];
 const brands=[
  [/visionpsy|qvac\.tether/i,"qvac","https://qvac.tether.io/","tether.io"],
  [/meta muse|meta\.com/i,"meta","https://www.meta.com/","meta.com"],
  [/oak 4|luxonis/i,"luxonis","https://www.luxonis.com/","luxonis.com"],
  [/minimax/i,"minimax","https://www.minimax.io/","minimax.io"],
  [/medgemma/i,"google-research","https://research.google/","google.com"],
  [/sov-omni|salesforce/i,"salesforce","https://www.salesforce.com/","salesforce.com"],
  [/pillowfort|labs\.google/i,"google-labs","https://labs.google.com/","labs.google.com"],
  [/retell/i,"retell","https://www.retellai.com/","retellai.com"],
  [/paddleocr/i,"paddleocr","https://www.paddleocr.ai/","paddleocr.ai"]
 ];
 const pill=/<a\b[^>]*class=["'][^"']*\blf-pill\b[^"']*["'][^>]*>[\s\S]*?<\/a>/gi;
 const used=new Map(),pages=targets.map(file=>({file,html:fs.readFileSync(file,"utf8")}));
 for(const {html} of pages)for(const match of html.matchAll(pill)){
  if(/<img\b/i.test(match[0]))continue;
  const b=brands.find(x=>x[0].test(match[0]));if(b)used.set(b[1],b);
 }
 const dir="src/assets/brand-logos";fs.mkdirSync(dir,{recursive:true});
 const attr=(tag,n)=>tag.match(new RegExp("\\s"+n+"\\s*=\\s*([\"'])(.*?)\\1","i"))?.[2]?.replace(/&amp;/g,"&")||"";
 const resolved=new Map();
 await Promise.all([...used.values()].map(async([pattern,key,site,domain])=>{
  const candidates=[];
  for(const ext of ["png","svg","ico","webp","jpg"]){const file=dir+"/eco-"+key+"."+ext;if(valid(file)){resolved.set(key,"/"+file.slice(4));return}}
  try{
   const {stdout:html}=await run("curl",["-fsSL","--max-time","8","-A","Mozilla/5.0",site],{maxBuffer:5*1024*1024});
   for(const tag of html.matchAll(/<link\b[^>]*>/gi)){const rel=attr(tag[0],"rel"),href=attr(tag[0],"href");if(/(?:^|\s)(?:icon|apple-touch-icon)(?:\s|$)/i.test(rel)&&href){try{const u=new URL(href,site);if(u.protocol==="https:")candidates.push(u.href)}catch{}}}
  }catch{}
  candidates.push(new URL("/favicon.ico",site).href,"https://www.google.com/s2/favicons?domain="+encodeURIComponent(domain)+"&sz=64");
  for(const url of [...new Set(candidates)].slice(0,6)){
   const tmp=dir+"/eco-"+key+".partial";
   try{
    await run("curl",["-fsSL","--max-time","8","-A","Mozilla/5.0",url,"-o",tmp]);
    const bytes=fs.readFileSync(tmp),head=bytes.toString("utf8",0,200);
    let ext=bytes[0]===137&&bytes[1]===80?"png":bytes[0]===255&&bytes[1]===216?"jpg":bytes[0]===0&&bytes[1]===0&&bytes[2]===1&&bytes[3]===0?"ico":bytes.toString("ascii",0,4)==="RIFF"&&bytes.toString("ascii",8,12)==="WEBP"?"webp":/^\s*(?:<\?xml[^>]*>\s*)?<svg[\s>]/i.test(head)?"svg":null;
    if(!ext||bytes.length<100||bytes.length>1000000)continue;
    // Avoid the generic 16px favicon service placeholder.
    if(url.includes("google.com/s2/")&&ext==="png"&&bytes.readUInt32BE(16)<=16)continue;
    const file=dir+"/eco-"+key+"."+ext;fs.renameSync(tmp,file);resolved.set(key,"/"+file.slice(4));console.log("ECOSYSTEM_ICON_OK",key,url);break;
   }catch{}finally{fs.rmSync(tmp,{force:true})}
  }
  if(!resolved.has(key))console.warn("ECOSYSTEM_ICON_UNAVAILABLE",key);
 }));
 for(const {file,html} of pages){
  let h=html.replace(pill,tag=>{
   if(/<img\b/i.test(tag))return tag;
   const brand=brands.find(x=>x[0].test(tag));if(!brand)return tag;
   const asset=resolved.get(brand[1]);
   const src=asset||"https://www.google.com/s2/favicons?domain="+encodeURIComponent(brand[3])+"&amp;sz=64";
   return tag.replace(/^(<a\b[^>]*>)/i,'$1<img class="radar-brand-logo" src="'+src+'" alt="" aria-hidden="true" decoding="async" onerror="this.hidden=true">');
  });
  h=h.replace(/(<h[234]\b[^>]*>\s*)今日理论\s*[·：:—–-]?\s*/gi,"$1").replace(/(<h[234]\b[^>]*>\s*)产品经理\s*(?=实践启示|实践|启示)/gi,"$1");
  h=h.replace(/<style id="radar-ecosystem-polish">[\s\S]*?<\/style>/g,"");
  const style='<style id="radar-ecosystem-polish">html body #home .lf-ecosystem a.lf-pill{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;white-space:nowrap!important}html body #home .lf-ecosystem a.lf-pill .radar-brand-logo{width:22px!important;height:22px!important;flex:0 0 22px!important;object-fit:contain!important;display:block!important;border-radius:4px!important;background:rgba(255,255,255,.92)!important;padding:2px!important}html body #home .lf-ecosystem a.lf-pill .radar-brand-logo[hidden]{display:none!important}</style>';
  fs.writeFileSync(file,h.replace(/<\/head>/i,style+"</head>"));
 }
}

(async()=>{let cursor=0;await Promise.all(Array.from({length:12},async()=>{while(cursor<files.length)await restore(files[cursor++])}));await fetchDailyCovers();await fetchDailyBackground();await enrichEcosystem();for(const file of ["src/index.html",...fs.readdirSync("src/archive").filter(x=>x.endsWith(".html")).map(x=>"src/archive/"+x)]){const text=fs.readFileSync(file,"utf8");fs.writeFileSync(file,applyMedia(text))}console.log("EDITORIAL_V3_BUILD_OK: homepage + archive, real image fallback enabled");})().catch(e=>{console.error(e);process.exitCode=1});
