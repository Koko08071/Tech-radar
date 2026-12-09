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


/* No verified source image means no invented visual: remove the media slot and let copy use the full card. */
html body #home #radar #products>.product.image-fallback-card{
 display:flex!important;flex-direction:column!important;grid-column:1/-1!important;
 grid-template-columns:minmax(0,1fr)!important;grid-template-areas:none!important;
 min-height:0!important;height:auto!important
}
html body #home #radar #products>.product.cover-story.image-fallback-card{
 display:flex!important;flex-direction:column!important;grid-template-columns:minmax(0,1fr)!important;
 grid-template-areas:none!important;gap:0!important;padding:0!important
}
html body #home #radar #products>.product.image-fallback-card>.body{
 grid-area:auto!important;grid-column:1/-1!important;width:100%!important;
 padding:clamp(22px,3vw,38px)!important
}
html body #home #try .issue24-try-card.image-fallback-card{
 display:flex!important;flex-direction:column!important;grid-template-columns:minmax(0,1fr)!important;
 grid-template-rows:auto!important;min-height:0!important;height:auto!important
}
html body #home #try .issue24-try-card.image-fallback-card>.issue24-try-copy{
 width:100%!important;grid-column:1/-1!important;padding:22px 24px!important
}
html body #home #try .issue24-try-card.image-fallback-card .source{margin-top:7px!important}
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="pending"]{display:block!important}
html body #home :is(#radar,#try) .editorial-visual[data-radar-media="ready"]{display:block!important}

/* Product Frameworks: make the scenario label a quiet section marker, not a competing headline. */
html body #home #academy .framework-kicker{
 display:inline-flex!important;align-items:center!important;margin:0 0 10px!important;
 padding:5px 9px!important;border:1px solid rgba(117,207,221,.28)!important;
 border-radius:999px!important;background:rgba(93,186,203,.09)!important;
 color:#8ee5ed!important;font-size:10px!important;line-height:1.35!important;
 font-weight:800!important;letter-spacing:.13em!important
}
html body #home #academy .lesson-scenario{
 display:grid!important;grid-template-columns:auto minmax(0,1fr)!important;
 gap:24px!important;align-items:start!important;margin:24px 0 0!important;
 padding:24px 0!important;border-top:1px solid rgba(210,225,248,.15)!important
}
@media(min-width:761px){
 html body #home #academy .lesson-scenario:has(>figure){grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)!important}
 html body #home #academy .lesson-scenario:has(>figure) .scene-kicker{grid-column:1/-1}
}
html body #home #academy .lesson-scenario .scene-kicker{
 display:inline-flex!important;align-items:center!important;justify-content:center!important;
 justify-self:start!important;padding:7px 12px!important;border-radius:999px!important;
 border:1px solid rgba(117,207,221,.34)!important;background:rgba(93,186,203,.10)!important;
 color:#8ee5ed!important;font-size:11px!important;line-height:1.4!important;
 font-weight:800!important;letter-spacing:.12em!important;white-space:nowrap!important
}
html body #home #academy .lesson-scenario h3{
 margin:0 0 10px!important;font-size:clamp(21px,2vw,28px)!important;line-height:1.28!important
}
html body #home #academy .lesson-scenario p{margin:0 0 10px!important;max-width:none!important}
html body #home #academy .lesson-evidence{min-width:0!important;margin:0!important}
html body #home #academy .lesson-evidence svg{display:block!important;width:100%!important;height:auto!important}
html body #home #academy .lesson-evidence figcaption{
 margin-top:9px!important;color:var(--muted)!important;font-size:12px!important;line-height:1.55!important
}
@media(max-width:760px){
 html body #home #academy .lesson-scenario{grid-template-columns:minmax(0,1fr)!important;gap:10px!important}
 html body #home #academy .lesson-scenario .scene-kicker{margin-bottom:2px!important}
 html body #home #academy .lesson-evidence svg{min-height:0!important}
}



/* Final card geometry: two real-image tools plus one honest text-only tool. */
@media(min-width:901px){
 html body #home #try .issue24-try-grid{
  grid-template-columns:repeat(2,minmax(0,1fr))!important;
  gap:22px!important;align-items:stretch!important
 }
 html body #home #try .issue24-try-grid:has(>.issue24-try-card:nth-child(3):last-child){
  grid-template-columns:repeat(2,minmax(0,1fr))!important
 }
 html body #home #try .issue24-try-grid>.issue24-try-card.image-fallback-card{
  grid-column:1/-1!important;display:flex!important;flex-direction:row!important
 }
 html body #home #try .issue24-try-grid>.issue24-try-card.image-fallback-card>.issue24-try-copy{
  width:100%!important;max-width:none!important;padding:24px 28px!important
 }
}
html body #home #try .issue24-try-card>.issue24-try-img{
 aspect-ratio:16/9!important;background:#e9eff6!important
}
html body #home #try .issue24-try-img.editorial-visual .editorial-visual-main{
 width:100%!important;height:100%!important;object-fit:contain!important;
 padding:14px!important;background:#e9eff6!important
}
html body #home #radar #products>.product>.visual{
 background:#e9eff6!important
}
html body #home #radar #products>.product>.visual img.editorial-visual-main{
 width:100%!important;height:100%!important;object-fit:contain!important;
 background:#e9eff6!important
}
html body #home #radar #products>.product.cover-story>.visual{
 min-height:360px!important;background:#e9eff6!important
}
html body #home #radar #products>.product.cover-story>.visual img.editorial-visual-main{
 padding:24px!important;object-fit:contain!important
}
html body #home #radar #products>.product.image-fallback-card>.visual,
html body #home #radar #products>.product>.visual.image-failed,
html body #home #radar #products>.product>.visual:has(>img[hidden]){
 display:none!important
}
html body #home #radar #products>.product.image-fallback-card{
 grid-column:1/-1!important;display:flex!important;flex-direction:column!important;
 grid-template-columns:minmax(0,1fr)!important;grid-template-areas:none!important
}
html body #home #radar #products>.product.image-fallback-card>.body{
 width:100%!important;grid-area:auto!important;grid-column:1/-1!important;
 padding:clamp(22px,3vw,38px)!important
}
html body #home #radar #products .visual-fallback{display:none!important}
@media(max-width:900px){
 html body #home #try .issue24-try-grid{grid-template-columns:minmax(0,1fr)!important}
 html body #home #try .issue24-try-grid>.issue24-try-card.image-fallback-card{grid-column:auto!important}
 html body #home #try .issue24-try-grid>.issue24-try-card.image-fallback-card>.issue24-try-copy{padding:20px!important}
 html body #home #radar #products>.product.cover-story>.visual{min-height:0!important;aspect-ratio:16/9!important}
}
/* Text-only editorial stories stay in the two-column feed; no empty image slot or oversized blank row. */
html body #home #radar #products>.product.image-fallback-card:not(.cover-story){
 grid-column:auto!important;display:flex!important;flex-direction:column!important;
 min-height:0!important;height:auto!important;align-self:stretch!important
}
html body #home #radar #products>.product.image-fallback-card:not(.cover-story)>.body{
 width:100%!important;padding:22px 23px 24px!important
}
html body #home #radar .section-head{margin-bottom:14px!important}
html body #home #radar .news-toolbar{margin-bottom:14px!important}

`+'\n</style>';


const runtime = '<script id="radar-editorial-media-runtime-v3">('+ function(){
 const selector='#radar #products .product .visual,#try .issue24-try-img,#try .try-visual';
 const frameworkImages='#academy :is(.framework-photo, .mapping-comparison) img';
 function retryEditionFigure(img){
  if(!img.matches('#insight figure img, #academy figure img') || !img.hasAttribute('src'))return false;
  const url=new URL(img.src);
  if(url.origin!==location.origin || !/^\/assets\/\d{4}-\d{2}-\d{2}\//.test(url.pathname) || url.searchParams.has('radar-retry'))return false;
  url.searchParams.set('radar-retry','1');
  img.src=url.href;
  return true;
 }
 const observedFrameworkImages=new WeakSet();
 function observeFrameworkImage(img){
  if(observedFrameworkImages.has(img))return;
  const figure=img.closest('figure');
  if(!figure)return;
  observedFrameworkImages.add(img);
  const ready=()=>{
   delete img.dataset.editorialBroken;
   delete img.dataset.radarMediaFailed;
   figure.dataset.figureState='ready';
  };
  const failed=()=>{
   if(img.getAttribute('srcset')&&img.getAttribute('src')&&img.currentSrc!==img.src){
    figure.dataset.figureState='pending';
    img.removeAttribute('srcset');
    return;
   }
   if(!retryEditionFigure(img))figure.dataset.figureState='failed';
  };
  img.addEventListener('load',ready);
  img.addEventListener('error',failed);
  figure.dataset.figureState='pending';
  // A deferred image can report zero width before the browser selects a resource.
  if(img.complete&&img.currentSrc){
   if(img.naturalWidth)ready();else failed();
  }else if(!img.getAttribute('src')&&!img.getAttribute('srcset'))failed();
 }
 const seen=new WeakSet(); let items=[];try{items=JSON.parse(document.getElementById('editorial-media-data')?.textContent||'[]')}catch{}
 const metadata=new Map(items.map(x=>[x.image,x]));
 const valid=v=>{try{const u=new URL(v,location.href);return ['http:','https:'].includes(u.protocol)?u.href:null}catch{return null}};
 function bind(box){
  if(seen.has(box))return;seen.add(box);box.classList.add('editorial-visual');
  const card=box.closest('.product,.issue24-try-card,.try-card'),img=box.querySelector('img');
  const state=s=>{
   box.dataset.radarMedia=s;
   card?.classList.toggle('image-fallback-card',s!=='ready');
   if(s!=='ready'){box.style.removeProperty('--editorial-image');box.querySelector('.radar-media-fallback')?.remove();}
   else box.querySelector('.radar-media-fallback')?.remove();
   if(s==='failed')box.remove();
  };
  state('pending');if(!img){state('failed');return}
  const raw=img.getAttribute('src'),meta=metadata.get(raw)||{},backup=(img.dataset.radarBackup||'').split('|');
  const candidates=[...new Set([raw,...backup,meta.imageSource,meta.directImage,...(meta.backups||[])].filter(Boolean).map(valid).filter(Boolean))].filter(u=>!(/\/2026-11-30\/led\.webp(?:$|\?)/i.test(u)));
  img.removeAttribute('onload');img.removeAttribute('onerror');img.removeAttribute('srcset');img.classList.add('editorial-visual-main');img.loading='eager';img.decoding='async';
  const bg=document.createElement('span');bg.className='editorial-visual-bg';bg.setAttribute('aria-hidden','true');box.prepend(bg);
  if(!box.querySelector('.credit,.try-credit,.radar-media-credit')&&box.closest('#try')){const credit=document.createElement('span');credit.className='radar-media-credit';credit.textContent='图源：'+(box.closest('.issue24-try-card')?.querySelector('h3')?.textContent||'产品官方')+' 官方界面';box.append(credit)}
  async function display(url){
   if(img.src!==url)img.src=url;
   await img.decode();
   if(!img.naturalWidth)throw Error('Empty image');
   img.hidden=false;
   delete img.dataset.radarMediaFailed;
   delete img.dataset.editorialBroken;
   box.classList.remove('image-failed');
   box.style.setProperty('--editorial-image','url('+JSON.stringify(url)+')');
   state('ready');
  }
  async function load(){
   for(const candidate of candidates){
    const url=new URL(candidate);
    if(url.origin===location.origin){
     // Decode the existing request. Slow local media should stay on the card.
     try{await display(url.href);return}catch{}
     url.searchParams.set('radar-retry','1');
     try{await display(url.href);return}catch{}
    }else{
     const probe=new Image();probe.referrerPolicy='no-referrer';
     try{
      await new Promise((resolve,reject)=>{
       const timer=setTimeout(()=>reject(Error('Timed out')),8000);
       probe.onload=()=>{clearTimeout(timer);resolve()};
       probe.onerror=()=>{clearTimeout(timer);reject(Error('Image unavailable'))};
       probe.src=candidate;
      });
      await display(candidate);return;
     }catch{}
    }
   }
   state('failed');
  }
  load();
 }
 function scan(){const cards=[...document.querySelectorAll('#radar #products .product')];cards.forEach((c,i)=>c.classList.toggle('cover-story',i===0));document.querySelectorAll(selector).forEach(bind);document.querySelectorAll('#home #radar #products .product').forEach(c=>{if(!c.querySelector('.visual'))c.classList.add('image-fallback-card')});document.querySelectorAll('#home #try .issue24-try-card').forEach(c=>{if(!c.querySelector('.issue24-try-img'))c.classList.add('image-fallback-card')});document.querySelectorAll('img:not(.editorial-visual-main)').forEach(i=>{
  if(i.matches(frameworkImages)){observeFrameworkImage(i);return}
  if(i.complete&&i.getAttribute('src')&&!i.naturalWidth&&!i.classList.contains('radar-brand-logo')){i.dataset.editorialBroken='1';const f=i.closest('figure.lesson-evidence');if(f){f.hidden=true;f.parentElement.style.gridTemplateColumns='minmax(0,1fr)'}}
 })}
 document.addEventListener('load',e=>{const img=e.target;if(img.tagName==='IMG'&&img.matches('#insight figure img')){delete img.dataset.radarMediaFailed;delete img.dataset.editorialBroken}},true);
 document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&!i.matches(frameworkImages)&&!i.closest(selector)){if(retryEditionFigure(i))return;if(i.classList.contains('radar-brand-logo')&&i.dataset.logoAsset&&!i.dataset.logoRetried)return;i.dataset.editorialBroken='1';const f=i.closest('figure.lesson-evidence');if(f){f.hidden=true;f.parentElement.style.gridTemplateColumns='minmax(0,1fr)'}}},true);
 scan();new MutationObserver(scan).observe(document.getElementById('home')||document.body,{childList:true,subtree:true});
}.toString()+')();</script>';
function applyMedia(h){
 h=h.replace(/<style id="radar-editorial-media-v[23]">[\s\S]*?<\/style>\s*/g,'').replace(/<script id="radar-editorial-media-runtime-v[23]">[\s\S]*?<\/script>/g,'').replace(/<script id="editorial-media-data"[^>]*>[\s\S]*?<\/script>/g,'');
 // Older archives predate editorial.css, which imports the brief image styles.
 if(!/<link\b[^>]*\bhref=["'][^"']*\/(?:editorial|innovation-brief-media)\.css(?:[?#][^"']*)?["']/i.test(h)){
  h=h.replace(/<\/head>/i,'<link rel="stylesheet" href="/innovation-brief-media.css">\n</head>');
 }
 let data=[];const m=h.match(/const items=(\[[\s\S]*?\]);const esc=/);if(m){try{data=JSON.parse(m[1]);h=h.replace(m[1],JSON.stringify(data))}catch{}}
 return h.replace(/<\/head>/i,css+'\n</head>').replace(/<\/body>/i,'<script id="editorial-media-data" type="application/json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>'+runtime+'</body>');
}
module.exports=applyMedia;
