const css = '<style id="radar-editorial-media-v3">\n'+
String.raw`
html body #home :is(#radar,#try) :is(.visual,.issue24-try-img,.try-visual){position:relative!important;isolation:isolate!important;overflow:hidden!important;box-sizing:border-box!important;display:none!important;width:100%!important;min-width:0!important;min-height:0!important;height:auto!important;aspect-ratio:16/10!important;padding:0!important;border-radius:14px!important;border:0!important;background:#172433!important;align-self:start!important;margin:0!important}
html body.light #home :is(#radar,#try) :is(.visual,.issue24-try-img,.try-visual){background:#dce7f1!important}
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="ready"]{display:block!important}
html body #home :is(#radar,#try) .editorial-visual::before,html body #home :is(#radar,#try) .editorial-visual::after{content:none!important;display:none!important}
html body #home :is(#radar,#try) .editorial-visual-bg{position:absolute!important;inset:-24px!important;display:block!important;background:var(--editorial-image) center/cover no-repeat!important;filter:blur(24px) brightness(.76) saturate(1.06)!important;transform:scale(1.08)!important;z-index:0!important;pointer-events:none!important}
html body.light #home :is(#radar,#try) .editorial-visual-bg{filter:blur(24px) brightness(1.02) saturate(.95)!important}
html body #home :is(#radar,#try) :is(.visual,.issue24-try-img,.try-visual) img{visibility:hidden!important}
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="ready"]>img.editorial-visual-main{position:absolute!important;inset:0!important;display:block!important;visibility:visible!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;padding:clamp(12px,1.5vw,22px) clamp(12px,1.5vw,22px) 32px!important;object-fit:contain!important;object-position:center!important;border:0!important;border-radius:0!important;box-shadow:none!important;filter:drop-shadow(0 9px 16px rgba(0,0,0,.24))!important;z-index:1!important}
html body #home :is(#radar,#try) .editorial-visual :is(.credit,.try-credit,.radar-media-credit){position:absolute!important;left:12px!important;bottom:8px!important;right:auto!important;max-width:calc(100% - 24px)!important;z-index:2!important;font-size:10px!important;line-height:1.35!important;padding:3px 6px!important;background:rgba(8,18,32,.76)!important;color:#edf5ff!important;border-radius:4px!important;white-space:normal!important;display:block!important}
html body #home :is(#radar,#try) .editorial-visual :is(.visual-fallback,.try-image-fallback){display:none!important}
html body #home #radar #products .product,html body #home #try :is(.issue24-try-card,.try-card){min-height:0!important;height:auto!important}
html body #home #radar #products .product:not(.cover-story),html body #home #try .issue24-try-card{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto 1fr!important;align-content:start!important}
html body #home #radar #products .product.cover-story{grid-column:1/-1!important;display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:18px!important;align-items:center!important;padding:16px!important}
html body #home #radar #products .product.cover-story>.visual{aspect-ratio:16/10!important;min-height:0!important;align-self:center!important}
html body #home #radar #products .product.cover-story>.body{padding:12px 8px!important}
html body #home :is(#radar,#try) :is(.product,.issue24-try-card,.try-card):not(:has(>.editorial-visual[data-radar-media="ready"])){grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto!important;min-height:0!important;height:auto!important;gap:0!important}
html body #home :is(#radar,#try) .image-fallback-card>:is(.body,.issue24-try-copy,.try-content){grid-column:1/-1!important;width:100%!important}
html body #home :is(#radar,#try) .image-fallback-card>.editorial-visual{display:none!important}
html body img.radar-brand-logo[hidden],html body img[data-editorial-broken]{display:none!important}
@media(max-width:900px){html body #home #radar #products .product.cover-story{grid-template-columns:minmax(0,1fr)!important;padding:10px!important;gap:0!important}}

/* Match legacy selector specificity and keep the featured card in the filter flow. */
html body #home #radar #products .product>.visual,html body #home #try .issue24-try-card>.issue24-try-img,html body #home #try .try-card>.try-visual{display:none!important;min-height:0!important;height:auto!important;aspect-ratio:16/10!important;width:100%!important;border-radius:14px!important;align-self:center!important}
html body #home #radar #products .product>.visual.editorial-visual[data-radar-media="ready"],html body #home #try .issue24-try-card>.issue24-try-img.editorial-visual[data-radar-media="ready"],html body #home #try .try-card>.try-visual.editorial-visual[data-radar-media="ready"]{display:block!important}
html body #home #radar #products .product>.visual.editorial-visual[data-radar-media="ready"]>img.editorial-visual-main,html body #home #try .issue24-try-card>.issue24-try-img.editorial-visual[data-radar-media="ready"]>img.editorial-visual-main,html body #home #try .try-card>.try-visual.editorial-visual[data-radar-media="ready"]>img.editorial-visual-main{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;object-fit:contain!important;visibility:visible!important;padding:16px 16px 30px!important;display:block!important}
html body #home #radar #products .product>.visual.editorial-visual::before,html body #home #radar #products .product>.visual.editorial-visual::after,html body #home #try .issue24-try-card>.issue24-try-img.editorial-visual::before,html body #home #try .issue24-try-card>.issue24-try-img.editorial-visual::after{display:none!important;content:none!important}
html body #home #radar #products .product:not(.cover-story){grid-template-columns:minmax(0,1fr)!important}
html body #home #radar #products .product.image-fallback-card{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto!important;gap:0!important}
html body #home #radar #products .product[hidden]{display:none!important}
@media(min-width:901px){html body #home #radar #products{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;align-items:start!important}html body #home #try .issue24-try-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;align-items:start!important}}
@media(max-width:900px){html body #home #radar #products,html body #home #try .issue24-try-grid{grid-template-columns:minmax(0,1fr)!important}}

/* Keep odd-card grids balanced, without changing content or image treatment. */
@media(min-width:1100px){
 html body #home #try .issue24-try-grid:has(>.issue24-try-card:nth-child(3):last-child){grid-template-columns:repeat(3,minmax(0,1fr))!important;align-items:stretch!important}
 html body #home #try .issue24-try-grid:has(>.issue24-try-card:nth-child(3):last-child)>.issue24-try-card{display:flex!important;flex-direction:column!important;min-width:0!important;height:100%!important;grid-column:auto!important;gap:0!important}
 html body #home #try .issue24-try-grid:has(>.issue24-try-card:nth-child(3):last-child) .issue24-try-copy{flex:1 1 auto!important;min-width:0!important}
}
@media(min-width:901px) and (max-width:1099px){
 html body #home #try .issue24-try-grid:has(>.issue24-try-card:nth-child(3):last-child)>.issue24-try-card:last-child{grid-column:1/-1!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;align-items:center!important}
 html body #home #try .issue24-try-grid:has(>.issue24-try-card:nth-child(3):last-child)>.issue24-try-card:last-child.image-fallback-card{grid-template-columns:minmax(0,1fr)!important}
}
@media(min-width:901px){
 html body #home #radar #products:has(>.product.cover-story:not([hidden]))>.product:not(.cover-story):nth-child(even of .product:not([hidden])):nth-last-child(1 of .product:not([hidden])){grid-column:1/-1!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;align-items:center!important;gap:18px!important;padding:16px!important}
 html body #home #radar #products:has(>.product.cover-story:not([hidden]))>.product.image-fallback-card:nth-child(even of .product:not([hidden])):nth-last-child(1 of .product:not([hidden])){grid-template-columns:minmax(0,1fr)!important}
}
html body #home #try .issue24-try-copy h3,html body #home #radar .product .body h3{overflow-wrap:anywhere}

/* ===== Final editorial image system: consistent image slots, balanced cards ===== */
html body #home #try .issue24-try-grid{
 display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;
 gap:20px!important;align-items:stretch!important
}
html body #home #try .issue24-try-card{
 display:flex!important;flex-direction:column!important;min-width:0!important;
 min-height:0!important;height:100%!important;overflow:hidden!important;padding:0!important
}
html body #home #try .issue24-try-card>.issue24-try-img{
 display:block!important;position:relative!important;flex:0 0 auto!important;
 width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;
 aspect-ratio:16/9!important;padding:0!important;border:0!important;
 border-bottom:1px solid rgba(221,238,255,.14)!important;border-radius:0!important;
 overflow:hidden!important;background:#152337!important
}
html body #home #try .issue24-try-copy{
 display:flex!important;flex-direction:column!important;flex:1 1 auto!important;
 min-width:0!important;padding:22px 23px 24px!important
}
html body #home #try .issue24-try-copy h3{
 font-size:clamp(21px,1.7vw,27px)!important;line-height:1.24!important;
 margin:0 0 10px!important;overflow-wrap:anywhere
}
html body #home #try .issue24-try-copy>strong{font-size:15px!important;line-height:1.5!important}
html body #home #try .issue24-try-copy p{font-size:14px!important;line-height:1.68!important;margin:12px 0 14px!important}
html body #home #try .issue24-try-copy .source{
 display:inline-flex!important;align-items:center!important;align-self:flex-start!important;
 margin:8px 8px 0 0!important;padding:7px 12px!important;border-radius:999px!important;
 border:1px solid rgba(185,215,244,.22)!important;background:rgba(160,195,230,.08)!important;
 font-size:12px!important;line-height:1.45!important;text-decoration:none!important
}
html body #home #try .issue24-try-img.editorial-visual .editorial-visual-main{
 object-fit:contain!important;padding:14px 16px 30px!important
}

/* The news feed uses one featured story, two-column supporting cards, and a balanced final card. */
html body #home #radar #products{
 display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;
 gap:20px!important;align-items:stretch!important
}
html body #home #radar #products>.product{
 display:flex!important;flex-direction:column!important;min-width:0!important;
 min-height:0!important;height:100%!important;align-self:stretch!important;
 overflow:hidden!important;padding:0!important
}
html body #home #radar #products>.product:not(.cover-story)>.visual{
 display:block!important;position:relative!important;flex:0 0 auto!important;
 width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;
 aspect-ratio:16/9!important;padding:0!important;border:0!important;
 border-bottom:1px solid rgba(221,238,255,.14)!important;border-radius:0!important;
 overflow:hidden!important;background:#172638!important
}
html body #home #radar #products>.product>.body{
 display:flex!important;flex-direction:column!important;flex:1 1 auto!important;
 min-width:0!important;padding:20px 22px 23px!important;align-self:stretch!important
}
html body #home #radar #products>.product .body h3{
 font-size:clamp(21px,1.9vw,28px)!important;line-height:1.24!important;margin:9px 0 12px!important
}
html body #home #radar #products>.product .body .desc{font-size:14px!important;line-height:1.7!important}
html body #home #radar #products>.product .body .why{margin:13px 0!important}
html body #home #radar #products>.product .body .facts{gap:12px 18px!important;margin-top:14px!important}
html body #home #radar #products>.product .body .facts strong{font-size:12px!important;line-height:1.55!important}
html body #home #radar #products>.product.cover-story{
 grid-column:1/-1!important;display:grid!important;
 grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr)!important;
 grid-template-areas:"body visual"!important;gap:0!important;align-items:stretch!important;
 min-height:0!important;padding:0!important
}
html body #home #radar #products>.product.cover-story>.body{
 grid-area:body!important;justify-content:center!important;padding:clamp(22px,2.7vw,38px)!important
}
html body #home #radar #products>.product.cover-story>.visual{
 grid-area:visual!important;display:block!important;position:relative!important;
 width:100%!important;height:100%!important;min-height:370px!important;max-height:none!important;
 aspect-ratio:4/3!important;padding:0!important;border:0!important;
 border-left:1px solid rgba(221,238,255,.14)!important;border-radius:0!important;overflow:hidden!important
}
html body #home #radar #products>.product.cover-story>.visual img.editorial-visual-main{
 padding:22px 20px 38px!important;object-fit:contain!important
}
@media(min-width:901px){
 html body #home #radar #products:has(>.product.cover-story:not([hidden]))>
 .product:not(.cover-story):nth-last-child(1 of .product:not([hidden])),
 html body #home #radar #products:not(:has(>.product.cover-story:not([hidden])))>
 .product:not([hidden]):nth-last-child(1 of .product:not([hidden])){
  grid-column:1/-1!important;display:grid!important;
  grid-template-columns:minmax(280px,40%) minmax(0,1fr)!important;
  grid-template-rows:minmax(0,1fr)!important;align-items:stretch!important
 }
 html body #home #radar #products>
 .product:not(.cover-story):nth-last-child(1 of .product:not([hidden]))>.visual,
 html body #home #radar #products:not(:has(>.product.cover-story:not([hidden])))>
 .product:not([hidden]):nth-last-child(1 of .product:not([hidden]))>.visual{
  grid-column:1!important;grid-row:1!important;width:100%!important;height:100%!important;
  min-height:300px!important;aspect-ratio:auto!important;border:0!important;
  border-right:1px solid rgba(221,238,255,.14)!important;border-bottom:0!important
 }
 html body #home #radar #products>
 .product:not(.cover-story):nth-last-child(1 of .product:not([hidden]))>.body,
 html body #home #radar #products:not(:has(>.product.cover-story:not([hidden])))>
 .product:not([hidden]):nth-last-child(1 of .product:not([hidden]))>.body{
  grid-column:2!important;grid-row:1!important;align-self:center!important
 }
}

/* Keep every media slot visible while loading; failed sources get an honest designed visual, never a blank hole. */
html body #home :is(#radar,#try) :is(.visual,.issue24-try-img,.try-visual){
 display:block!important;position:relative!important;min-width:0!important;min-height:0!important;
 height:auto!important;aspect-ratio:16/9!important;overflow:hidden!important
}
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="pending"],
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="failed"],
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="ready"]{display:block!important}
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="pending"]>img.editorial-visual-main,
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="failed"]>img.editorial-visual-main{
 display:none!important;visibility:hidden!important
}
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="ready"]>.radar-media-fallback{display:none!important}
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="pending"]>.radar-media-fallback,
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="failed"]>.radar-media-fallback{
 display:flex!important
}
html body #home :is(#radar,#try) .image-fallback-card>.editorial-visual{display:block!important}
html body #home #radar #products>.product.image-fallback-card{display:flex!important;flex-direction:column!important}
html body #home #radar #products>.product.cover-story.image-fallback-card{display:grid!important;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr)!important;grid-template-areas:"body visual"!important}
html body #home #try .issue24-try-card.image-fallback-card{display:flex!important;flex-direction:column!important}
html body #home #radar #products>.product.image-fallback-card>.visual{display:block!important}
html body #home #radar #products>.product.image-fallback-card:not(.cover-story)>.body{grid-column:auto!important}
html body #home #radar #products>.product.cover-story.image-fallback-card>.visual{grid-area:visual!important}
html body #home #radar #products>.product.cover-story.image-fallback-card>.body{grid-area:body!important}

/* Fallback is a compact editorial graphic, not a fake product photo. */
html body #home :is(#radar,#try) .radar-media-fallback{
 position:absolute!important;inset:0!important;z-index:3!important;display:flex;
 flex-direction:column!important;justify-content:center!important;align-items:flex-start!important;
 gap:10px!important;overflow:hidden!important;padding:clamp(16px,2vw,28px)!important;
 color:#edf5ff!important;text-align:left!important;
 background:
  radial-gradient(ellipse at 82% 18%,rgba(105,179,255,.23),transparent 42%),
  linear-gradient(135deg,#172b46 0%,#0d192a 58%,#111d2d 100%)!important
}
html body #home :is(#radar,#try) .radar-media-fallback::before{
 content:"";position:absolute;inset:0;pointer-events:none;opacity:.32;
 background-image:linear-gradient(rgba(180,215,250,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(180,215,250,.08) 1px,transparent 1px);
 background-size:28px 28px
}
html body #home :is(#radar,#try) .radar-media-fallback>*{position:relative;z-index:1}
html body #home :is(#radar,#try) .radar-media-fallback-head{display:flex;align-items:center;gap:11px}
html body #home :is(#radar,#try) .radar-media-fallback-brand{
 width:36px!important;height:36px!important;object-fit:contain!important;
 flex:0 0 36px!important;padding:4px!important;border-radius:9px!important;
 background:#fff!important
}
html body #home :is(#radar,#try) .radar-media-fallback-kicker{
 font-size:10px!important;letter-spacing:.16em!important;font-weight:750!important;
 color:#9fd5ff!important;text-transform:uppercase!important
}
html body #home :is(#radar,#try) .radar-media-fallback-title{
 display:block!important;font-size:clamp(23px,2.3vw,36px)!important;
 line-height:1.12!important;font-weight:850!important;letter-spacing:-.035em!important
}
html body #home :is(#radar,#try) .radar-media-fallback-sub{
 font-size:11px!important;line-height:1.5!important;letter-spacing:.09em!important;
 color:rgba(225,239,255,.75)!important
}
html body #home :is(#radar,#try) .radar-media-fallback-tags{
 display:flex!important;flex-flow:row wrap!important;gap:7px!important;margin-top:3px!important
}
html body #home :is(#radar,#try) .radar-media-fallback-tags span{
 display:inline-flex!important;align-items:center!important;padding:5px 9px!important;
 border:1px solid rgba(174,214,255,.24)!important;border-radius:999px!important;
 background:rgba(115,169,224,.12)!important;color:#dceeff!important;
 font-size:10px!important;line-height:1.3!important;white-space:nowrap!important
}
html body #home :is(#radar,#try) .radar-media-fallback-code{
 max-width:100%!important;padding:8px 11px!important;border-radius:8px!important;
 border:1px solid rgba(174,214,255,.22)!important;background:rgba(3,11,22,.48)!important;
 color:#b8e4ff!important;font:11px/1.45 ui-monospace,SFMono-Regular,Consolas,monospace!important;
 overflow-wrap:anywhere!important
}
body.light html body #home :is(#radar,#try) .radar-media-fallback,
html body.light #home :is(#radar,#try) .radar-media-fallback{
 color:#17314b!important;background:
 radial-gradient(ellipse at 82% 18%,rgba(79,154,222,.17),transparent 42%),
 linear-gradient(135deg,#eaf4ff 0%,#dceafa 58%,#f2f7fc 100%)!important
}
html body.light #home :is(#radar,#try) .radar-media-fallback-kicker{color:#246fa8!important}
html body.light #home :is(#radar,#try) .radar-media-fallback-sub{color:#47627d!important}
html body.light #home :is(#radar,#try) .radar-media-fallback-tags span{color:#234d73!important;border-color:rgba(49,111,166,.22)!important;background:rgba(255,255,255,.48)!important}
html body.light #home :is(#radar,#try) .radar-media-fallback-code{color:#215a87!important;background:rgba(255,255,255,.62)!important;border-color:rgba(49,111,166,.22)!important}

@media(min-width:901px) and (max-width:1199px){
 html body #home #try .issue24-try-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
}
@media(max-width:900px){
 html body #home #try .issue24-try-grid,
 html body #home #radar #products{grid-template-columns:minmax(0,1fr)!important}
 html body #home #radar #products>.product.cover-story{
  grid-template-columns:minmax(0,1fr)!important;grid-template-areas:"visual" "body"!important
 }
 html body #home #radar #products>.product.cover-story>.visual{
  grid-area:visual!important;min-height:0!important;aspect-ratio:16/9!important;
  border-left:0!important;border-bottom:1px solid rgba(221,238,255,.14)!important
 }
 html body #home #radar #products>.product.cover-story>.body{grid-area:body!important}
 html body #home #radar #products>.product:not(.cover-story):nth-last-child(1 of .product:not([hidden])),
 html body #home #radar #products:not(:has(>.product.cover-story:not([hidden])))>.product:not([hidden]):nth-last-child(1 of .product:not([hidden])){
  grid-column:auto!important;display:flex!important;flex-direction:column!important
 }
 html body #home #radar #products>.product:not(.cover-story):nth-last-child(1 of .product:not([hidden]))>.visual,
 html body #home #radar #products:not(:has(>.product.cover-story:not([hidden])))>.product:not([hidden]):nth-last-child(1 of .product:not([hidden]))>.visual{
  grid-column:auto!important;grid-row:auto!important;height:auto!important;min-height:0!important;aspect-ratio:16/9!important;border-right:0!important;border-bottom:1px solid rgba(221,238,255,.14)!important
 }
}
@media(max-width:520px){
 html body #home #try .issue24-try-copy{padding:18px!important}
 html body #home #radar #products>.product>.body{padding:18px!important}
 html body #home #radar #products>.product .body .facts{grid-template-columns:minmax(0,1fr)!important}
 html body #home :is(#radar,#try) .radar-media-fallback{padding:16px!important}
}
`+'\n</style>';
const runtime = '<script id="radar-editorial-media-runtime-v3">('+ function(){
 const selector='#radar #products .product .visual,#try .issue24-try-img,#try .try-visual';
 const seen=new WeakSet(); let items=[];try{items=JSON.parse(document.getElementById('editorial-media-data')?.textContent||'[]')}catch{}
 const metadata=new Map(items.map(x=>[x.image,x]));
 const valid=v=>{try{const u=new URL(v,location.href);return ['http:','https:'].includes(u.protocol)?u.href:null}catch{return null}};
 function bind(box){
  if(seen.has(box))return;seen.add(box);box.classList.add('editorial-visual');
  const card=box.closest('.product,.issue24-try-card,.try-card'),img=box.querySelector('img');
  function fallbackArt(){
   if(box.querySelector('.radar-media-fallback'))return;
   const titleRaw=card?.querySelector('.body h3,.issue24-try-copy h3,.try-content h3')?.textContent?.trim()||img?.alt||'科技产品';
   const toolKey=card?.dataset.toolKey||'';
   const isDouyin=toolKey==='douyin-cli'||/抖音开放 CLI/i.test(titleRaw);
   const isComfy=toolKey==='comfy-agent'||/Comfy Agent/i.test(titleRaw);
   const isDatasette=toolKey==='datasette-agent'||/Datasette Agent/i.test(titleRaw);
   const isFar=/FAR-1/i.test(titleRaw);
   const title=isFar?'FAR-1':isDouyin?'抖音开放 CLI':isComfy?'Comfy Agent':isDatasette?'Datasette Agent':titleRaw.replace(/^\\d+\\s*[·.．-]\\s*/,'').split(' · ')[0];
   const meta=card?.querySelector('.body .kind,.issue24-try-copy>strong')?.textContent?.trim()||'TECH RADAR';
   const brandMatch=isDouyin?/douyin/i:isComfy?/comfy/i:isDatasette?/datasette/i:isFar?/amazon/i:/pebble|xiaomi|galbot|qwen|google/i.test(title)?new RegExp(title.split(/[ ·]/)[0],'i'):/./;
   const pill=[...document.querySelectorAll('.lf-ecosystem .lf-pill')].find(p=>brandMatch.test(p.textContent||''));
   const brandSrc=pill?.querySelector('img.radar-brand-logo')?.getAttribute('src');
   const root=document.createElement('div');root.className='radar-media-fallback';
   root.dataset.kind=isFar?'far1':isDouyin?'douyin':isComfy?'comfy':isDatasette?'datasette':'generic';
   const head=document.createElement('div');head.className='radar-media-fallback-head';
   if(brandSrc){const logo=document.createElement('img');logo.className='radar-media-fallback-brand';logo.src=brandSrc;logo.alt='';logo.setAttribute('aria-hidden','true');head.append(logo)}
   const kicker=document.createElement('span');kicker.className='radar-media-fallback-kicker';
   kicker.textContent=isFar?'ROBOTICS FOUNDATION MODEL':isDouyin?'OPEN PLATFORM / CLI':isComfy?'LOCAL WORKFLOW / DESKTOP':isDatasette?'DATA EXPLORATION / AGENT':'PRODUCT / TECHNOLOGY BRIEF';
   head.append(kicker);root.append(head);
   const name=document.createElement('strong');name.className='radar-media-fallback-title';name.textContent=title;root.append(name);
   const sub=document.createElement('span');sub.className='radar-media-fallback-sub';
   sub.textContent=isFar?'62B · ANY-TO-ANY · MULTIMODAL':isDouyin?'CLI + AGENT SKILL · ACCOUNT WORKFLOW':isComfy?'COMFYUI DESKTOP · LOCAL GPU':isDatasette?'NATURAL LANGUAGE → SQL → CHART':meta.toUpperCase();
   root.append(sub);
   if(isDouyin||isDatasette){const code=document.createElement('code');code.className='radar-media-fallback-code';code.textContent=isDouyin?'douyin-open-cli auth login':'ask → query → chart';root.append(code)}
   const tags=document.createElement('div');tags.className='radar-media-fallback-tags';
   const labels=isFar?['TEXT','RGB / VIDEO','DEPTH','SEGMENTATION','CAMERA POSE','ROBOT ACTION']:isDouyin?['扫码授权','CLI','Agent Skill']:isComfy?['WORKFLOW','CUSTOM NODES','GPU']:isDatasette?['SQLite','SQL','Charts']:['OFFICIAL SOURCE','PRODUCT BRIEF'];
   labels.forEach(label=>{const tag=document.createElement('span');tag.textContent=label;tags.append(tag)});root.append(tags);
   box.append(root);
  }
  const state=s=>{
   box.dataset.radarMedia=s;
   card?.classList.toggle('image-fallback-card',s!=='ready');
   if(s!=='ready'){box.style.removeProperty('--editorial-image');fallbackArt()}
   else box.querySelector('.radar-media-fallback')?.remove();
  };
  state('pending');if(!img){state('failed');return}
  const raw=img.getAttribute('src'),meta=metadata.get(raw)||{},backup=(img.dataset.radarBackup||'').split('|');
  const candidates=[...new Set([raw,...backup,meta.imageSource,meta.directImage,...(meta.backups||[])].filter(Boolean).map(valid).filter(Boolean))].filter(u=>!(/\/2026-11-30\/led\.webp(?:$|\?)/i.test(u)));
  img.removeAttribute('onload');img.removeAttribute('onerror');img.removeAttribute('srcset');img.classList.add('editorial-visual-main');img.loading='eager';img.decoding='async';
  const bg=document.createElement('span');bg.className='editorial-visual-bg';bg.setAttribute('aria-hidden','true');box.prepend(bg);
  if(!box.querySelector('.credit,.try-credit,.radar-media-credit')&&box.closest('#try')){const credit=document.createElement('span');credit.className='radar-media-credit';credit.textContent='图源：'+(box.closest('.issue24-try-card')?.querySelector('h3')?.textContent||'产品官方')+' 官方界面';box.append(credit)}
  let generation=0,idx=0;
  async function next(){
   const n=++generation;if(idx>=candidates.length){img.hidden=true;img.removeAttribute('src');state('failed');return}
   const u=candidates[idx++],probe=new Image();probe.referrerPolicy='no-referrer';
   try{await new Promise((res,rej)=>{const timer=setTimeout(()=>rej(Error('timeout')),8000);probe.onload=()=>{clearTimeout(timer);res()};probe.onerror=()=>{clearTimeout(timer);rej(Error('error'))};probe.src=u});if(probe.decode)await probe.decode();if(!probe.naturalWidth)throw Error('empty');if(n!==generation)return;img.src=u;if(img.decode)await img.decode();if(n!==generation)return;img.hidden=false;box.classList.remove('image-failed');box.style.setProperty('--editorial-image','url('+JSON.stringify(u)+')');state('ready')}
   catch{if(n===generation)next()}
  }
  next();
 }
 function scan(){const cards=[...document.querySelectorAll('#radar #products .product')];cards.forEach((c,i)=>c.classList.toggle('cover-story',i===0));document.querySelectorAll(selector).forEach(bind);document.querySelectorAll('#home #radar #products .product').forEach(c=>{if(!c.querySelector('.visual'))c.classList.add('image-fallback-card')});document.querySelectorAll('img:not(.editorial-visual-main)').forEach(i=>{if(i.complete&&i.getAttribute('src')&&!i.naturalWidth&&!i.classList.contains('radar-brand-logo')){i.dataset.editorialBroken='1';const f=i.closest('figure.lesson-evidence');if(f){f.hidden=true;f.parentElement.style.gridTemplateColumns='minmax(0,1fr)'}}})}
 document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&!i.closest(selector)){if(i.classList.contains('radar-brand-logo')&&i.dataset.logoAsset&&!i.dataset.logoRetried)return;i.dataset.editorialBroken='1';const f=i.closest('figure.lesson-evidence');if(f){f.hidden=true;f.parentElement.style.gridTemplateColumns='minmax(0,1fr)'}}},true);
 scan();new MutationObserver(scan).observe(document.getElementById('home')||document.body,{childList:true,subtree:true});
}.toString()+')();</script>';
function applyMedia(h){
 h=h.replace(/<style id="radar-editorial-media-v[23]">[\s\S]*?<\/style>\s*/g,'').replace(/<script id="radar-editorial-media-runtime-v[23]">[\s\S]*?<\/script>/g,'').replace(/<script id="editorial-media-data"[^>]*>[\s\S]*?<\/script>/g,'');
 let data=[];const m=h.match(/const items=(\[[\s\S]*?\]);const esc=/);if(m){try{data=JSON.parse(m[1]);h=h.replace(m[1],JSON.stringify(data))}catch{}}
 return h.replace(/<\/head>/i,css+'\n</head>').replace(/<\/body>/i,'<script id="editorial-media-data" type="application/json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>'+runtime+'</body>');
}
module.exports=applyMedia;
