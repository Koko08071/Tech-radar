// A single edge mask contains all original links. Copies only extend the loop.
function startStream(eco) {
  const links = [...eco.querySelectorAll('.lf-pill:not([data-marquee-copy])')];
  if (!links.length) return;
  const viewport = document.createElement('div');
  viewport.className = 'radar-tag-window';
  viewport.setAttribute('role','group');
  viewport.setAttribute('aria-label',eco.getAttribute('aria-label') || '本期产品与工具');
  const track = document.createElement('div');
  track.className = 'radar-tag-track';
  const run = document.createElement('div');
  run.className = 'orbit-run';
  run.append(...links);
  track.append(run);
  viewport.append(track);
  eco.querySelectorAll('.lf-ecosystem-row,.radar-tag-window').forEach(row=>row.remove());
  eco.append(viewport);

  let width=0, position=0, lastTime=0, frame=0, timer;
  let visible=false, hovering=false, touching=false, dragging=false, moved=false;
  function resize() {
    const next = run.getBoundingClientRect().width;
    if (!next || !viewport.clientWidth) return;
    const copies = Math.ceil(viewport.clientWidth / next) + 2;
    if (next===width && track.childElementCount===copies+1) return;
    const phase = width ? (viewport.scrollLeft % width) / width : 0;
    width=next;
    track.replaceChildren(run);
    for(let i=0;i<copies;i++){
      const copy=run.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      copy.querySelectorAll('a').forEach(a=>{a.tabIndex=-1;a.dataset.marqueeCopy='1'});
      track.append(copy);
    }
    position=viewport.scrollLeft=width*(1+phase);
  }
  function tick(time) {
    if (width) {
      position += Math.min(50,time-lastTime) * .036;
      if (position>=2*width || position<width) position=width+position%width;
      viewport.scrollLeft=position;
    }
    lastTime=time;
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    if (!visible || hovering || dragging || touching || document.hidden ||
        viewport.querySelector(':focus-visible') || document.documentElement.classList.contains('orbit-still')) return;
    position=viewport.scrollLeft;
    lastTime=performance.now();
    frame=requestAnimationFrame(tick);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(run);
  ro.observe(viewport);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(viewport);
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',sync);
  viewport.addEventListener('pointerenter',e=>{hovering=e.pointerType==='mouse';sync()});
  viewport.addEventListener('pointerleave',()=>{hovering=false;sync()});
  viewport.addEventListener('focusin',sync);
  viewport.addEventListener('focusout',()=>queueMicrotask(sync));
  viewport.addEventListener('wheel',e=>{
    if(!e.deltaX) return;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    timer=setTimeout(sync,1200);
  },{passive:true});
  let origin,initial;
  viewport.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    moved=false;
    if(e.pointerType==='mouse'){
      dragging=true;
      origin=e.clientX;
      initial=viewport.scrollLeft;
    }else touching=true;
    sync();
  });
  viewport.addEventListener('dragstart',e=>e.preventDefault());
  window.addEventListener('pointermove',e=>{
    if(!dragging)return;
    const distance=e.clientX-origin;
    if(Math.abs(distance)>5) moved=true;
    if(moved)viewport.scrollLeft=initial-distance;
  });
  const release=()=>{
    if(dragging||touching){
      dragging=touching=false;
      timer=setTimeout(sync,1200);
    }
  };
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  viewport.addEventListener('click',e=>{if(moved && e.detail){e.preventDefault();moved=false}},true);
  resize();
}

function installGallery() {
  const dialog=document.createElement('dialog');
  dialog.className='orbit-viewer';
  dialog.setAttribute('aria-label','图片预览');
  dialog.innerHTML=`
    <div class="viewer-bar">
      <span></span>
      <button type="button" data-action="zoom">放大</button>
      <a target="_blank" rel="noopener noreferrer">打开原图 ↗</a>
      <button type="button" data-action="close" aria-label="关闭预览" autofocus>×</button>
    </div>
    <div class="viewer-frame"><img alt=""></div>
    <div class="viewer-bottom">
      <button type="button" data-action="prev" aria-label="上一张">←</button>
      <div aria-live="polite"></div>
      <button type="button" data-action="next" aria-label="下一张">→</button>
    </div>`;
  document.body.append(dialog);
  const frame=dialog.querySelector('.viewer-frame');
  const photo=dialog.querySelector('img');
  const zoom=dialog.querySelector('[data-action="zoom"]');
  let group=[],index=0;
  function magnify(on){
    dialog.classList.toggle('magnified',on);
    zoom.textContent=on?'适应窗口':'放大';
    frame.scrollTo(0,0);
  }
  function show(i){
    index=(i+group.length)%group.length;
    const box=group[index],source=box.querySelector('img');
    const name=box.closest('article')?.querySelector('h3')?.innerText.split('\n')[0];
    dialog.style.setProperty('--viewer-width','min(1660px, calc((94dvh - 144px) * '+source.naturalWidth/source.naturalHeight+'))');
    photo.src=source.currentSrc||source.src;
    photo.alt=source.alt;
    dialog.querySelector('a').href=photo.src;
    dialog.querySelector('.viewer-bar span').textContent=name||photo.alt;
    const credit=box.querySelector('.credit,.try-credit,.radar-media-credit');
    dialog.querySelector('.viewer-bottom div').textContent=[(index+1)+' / '+group.length,credit?.textContent||photo.alt].filter(Boolean).join('　');
    dialog.querySelectorAll('.viewer-bottom button').forEach(b=>b.disabled=group.length<2);
    magnify(false);
  }
  function open(box) {
    group=[...box.closest('section').querySelectorAll('.editorial-visual[data-radar-media="ready"]')]
      .filter(b=>b.getClientRects().length && b.querySelector('img')?.naturalWidth);
    if(!group.includes(box))return;
    show(group.indexOf(box));
    dialog.showModal();
  }
  dialog.addEventListener('click',e=>{
    const act=e.target.dataset.action;
    if(act==='close'||e.target===dialog)dialog.close();
    if(act==='prev'||act==='next')show(index+(act==='next'?1:-1));
    if(act==='zoom'||e.target===photo)magnify(!dialog.classList.contains('magnified'));
  });
  dialog.addEventListener('keydown',e=>{
    if(dialog.classList.contains('magnified'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')show(index+(e.key==='ArrowLeft'?-1:1));
  });
  dialog.addEventListener('close',()=>{group=[];photo.removeAttribute('src')});
  document.querySelectorAll('main :is(#try,#radar) .editorial-visual').forEach(box=>{
    const image=box.querySelector('img');
    if(!image)return;
    const mat=document.createElement('span');
    mat.className='orbit-print';
    image.before(mat);
    mat.append(image);
    // Screenshots, photos and narrow phone captures share their intrinsic aspect ratio.
    const card = box.closest('article');
    function measureImage() {
      if(!card || !image.naturalHeight) return;
      const ratio=image.naturalWidth/image.naturalHeight;
      const maximum=card.closest('#try') ? 52 : 54;
      const share=Math.max(25,Math.min(maximum, 15 + 24*ratio));
      card.style.setProperty('--media',share.toFixed(2)+'%');
      card.style.setProperty('--portrait-limit',Math.round(620*ratio)+'px');
    }
    image.addEventListener('load',measureImage);
    measureImage();
    const link=box.closest('a[href]');
    // Older covers lead to the publisher. Keep that destination reachable.
    if(link && !/\.(webp|avif|png|jpe?g|gif|svg)(?:[?#]|$)/i.test(link.href))return;
    const expand=document.createElement(link?'span':'button');
    expand.className='orbit-enlarge';
    expand.innerHTML='<svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/></svg>';
    const control=link||expand;
    control.setAttribute('aria-label','放大查看'+(image.alt||'图片'));
    control.setAttribute('aria-haspopup','dialog');
    box.append(expand);
    box.classList.add('zoomable');
    box.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.target.closest('a')!==link)return;
      e.preventDefault();
      open(box);
    });
  });
}

export function installReader(){
  const eco=document.querySelector('.lf-ecosystem');
  if(eco)startStream(eco);
  document.querySelectorAll('.issue24-try-copy').forEach(copy=>{
    const links=copy.querySelectorAll(':scope > a.source');
    if(!links.length)return;
    const actions=document.createElement('div');
    actions.className='orbit-sources';
    links[0].before(actions);
    actions.append(...links);
  });
  // Keep the introduction alongside its image. At tablet widths the notes span both columns.
  const groupBriefs = () => document.querySelectorAll('#products .product > .body').forEach(body=>{
    const title=body.querySelector('h3');
    if(!title)return;
    const parts=title.textContent.match(/^(\d+\s*·\s*)(.+?)(\s+·\s+)(.+)$/);
    if(parts && !title.children.length){
      const number=document.createElement('span'), subject=document.createElement('span');
      number.className='article-no';
      subject.className='subject';
      number.textContent=parts[1];
      subject.textContent=parts[4];
      const separator=document.createElement('span');
      separator.hidden=true;
      separator.textContent=parts[3];
      title.replaceChildren(number,parts[2],separator,subject);
    }
    const opening=document.createElement('div');
    opening.className='brief-opening';
    const intro=body.querySelectorAll(':scope > :is(.cover-kicker,.meta,h3,.desc)');
    body.prepend(opening);
    opening.append(...intro);
  });
  // Earlier editions insert their cover marker at DOMContentLoaded, before this regrouping.
  if(document.readyState==='complete') groupBriefs();
  else document.addEventListener('DOMContentLoaded',groupBriefs,{once:true});
  installGallery();
}
