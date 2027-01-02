import {makeOrbitRing} from './ring.js';
import {installReader} from './reader.js';
import {buildScanner} from './instrument.js';

const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const archive = location.pathname.includes('/archive/');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const preference = new URLSearchParams(location.search).get('motion');
const hero = one('section.hero');
const header = one('header.top');
const date = document.title.match(/\d{4}\.\d\d\.\d\d/)?.[0] || '';
const day = new Date(date.replaceAll('.', '-')+'T00:00:00Z').getUTCDay();

function installNavigation() {
  const nav = one('.nav',header);
  const links = one('nav',nav);
  links.classList.add('links');
  links.id = 'issue-links';
  links.setAttribute('aria-label','本期栏目');
  const brand = document.createElement('a');
  brand.className = 'orbit-brand';
  brand.setAttribute('aria-label',archive?'返回最新一期':'返回封面');
  brand.href = archive ? '/' : '#orbit-cover';
  brand.innerHTML = '<img src="/orbit/symbol.svg" alt="" width="42" height="42">';
  one('.brand',nav).replaceWith(brand);
  let controls = one('.radar-nav-controls',nav);
  if (!controls) {
    controls = document.createElement('div');
    controls.className = 'radar-nav-controls';
    controls.append(one('.calendar-wrap,.beijing-clock,.clock',nav),one('#theme',nav));
    nav.append(controls);
  }
  const menu = document.createElement('button');
  menu.className = 'orbit-menu';
  menu.type = 'button';
  menu.setAttribute('aria-controls',links.id);
  menu.setAttribute('aria-label','栏目导航');
  controls.append(menu);
  function toggle(open) {
    if (open && one('#calendar-toggle')?.getAttribute('aria-expanded')==='true') one('#cal-close')?.click();
    header.classList.toggle('menu-open',open);
    menu.setAttribute('aria-expanded',String(open));
  }
  toggle(false);
  menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click',e=>{ if (!menu.contains(e.target)) toggle(false); });
  document.addEventListener('focusin',e=>{ if (!header.contains(e.target)) toggle(false); });
  document.addEventListener('keydown',e=>{
    if (e.key === 'Escape' && header.classList.contains('menu-open')) {toggle(false); menu.focus();}
  });
  const theme = one('#theme');
  const syncTheme = () => {
    const light = document.body.classList.contains('light');
    theme.setAttribute('aria-label', light ? '切换深色模式' : '切换浅色模式');
    theme.title = theme.getAttribute('aria-label');
  };
  theme.addEventListener('click',syncTheme);
  syncTheme();
  // The first issues did not have scroll tracking.
  if (!one('#radar-nav-section-state')) {
    const sections = all('a',links);
    const track = () => {
      const active = sections.filter(a=>one(a.hash)?.getBoundingClientRect().top<header.offsetHeight+45).pop();
      sections.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
    };
    addEventListener('scroll',track,{passive:true});
    track();
  }
}

function buildIndex(cover) {
  const sections = ['radar','try','insight'];
  const labels = ['精选新品','体验工具','技术分析'];
  const articles = sections.map(id=>all('#'+id+' article').filter(a=>!a.parentElement.closest('article')));
  const counts = articles.map(group=>group.length);
  const chart = document.createElement('div');
  chart.className = 'orbit-chart';
  chart.setAttribute('role','group');
  chart.setAttribute('aria-label','本期内容分布');
  chart.innerHTML = '<div class="orbit-ring">'+makeOrbitRing(counts)+'<span></span></div><div class="orbit-key"></div>';
  const total = counts.reduce((a,b)=>a+b,0);
  const number = one('.orbit-ring span',chart);
  const arcs = all('[data-slice]',chart);
  const links = sections.map((id,i)=>{
    const link = document.createElement('a');
    link.href = '#'+id;
    link.innerHTML = '<i></i>'+labels[i]+'<strong>'+counts[i]+'</strong>';
    one('.orbit-key',chart).append(link);
    const arc = one('[data-slice="'+i+'"]',chart);
    arc.onclick = () => link.click();
    for (const el of [link,arc]) {
      el.addEventListener('pointerenter',()=>highlight(i));
      el.addEventListener('pointerleave',()=>highlight(-1));
      el.addEventListener('focus',()=>highlight(i));
      el.addEventListener('blur',()=>highlight(-1));
    }
    return link;
  });
  function highlight(i) {
    const dial = one('.radar-instrument',cover);
    if(i<0) delete dial.dataset.band;
    else dial.dataset.band=i;
    number.textContent = i<0 ? total : counts[i];
    for (const arc of arcs) arc.classList.toggle('selected',+arc.dataset.slice===i);
    links.forEach((link,n)=>link.classList.toggle('selected',n===i));
  }
  highlight(-1);
  one('.orbit-bottom',cover).append(chart);
  return buildScanner(one('.radar-instrument',cover),articles,highlight);
}

function installCover() {
  const section = document.createElement('section');
  section.id = 'orbit-cover';
  section.setAttribute('aria-label','科技新品雷达 '+date);
  section.innerHTML = `
    <div class="workcell">
      <picture>
        <source media="${navigator.connection?.saveData ? 'all' : '(max-width: 760px)'}" srcset="/orbit/alma-mobile.webp" width="1400" height="1120">
        <img src="/orbit/alma.webp" width="2560" height="1440" fetchpriority="high" alt="智利查南托高原上转动的 ALMA 射电望远镜阵列">
      </picture>
      <video muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true"></video>
    </div>
    <h1 lang="en" aria-label="Tech Radar"><span>Tech</span> <span>Radar</span></h1>
    <a class="field-source" href="https://www.eso.org/public/videos/uhd_alma6_2014/" target="_blank" rel="noopener">ALMA (ESO/NAOJ/NRAO)/UHD Team<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg></a>
    <button type="button" class="orbit-motion"></button>
    <div class="radar-instrument" role="group" aria-label="本期文章，选择刻度阅读全文">
      <div class="radar-screen"></div>
      <span class="radar-label" aria-hidden="true"></span>
    </div>
    <div class="orbit-bottom">
      <div class="orbit-issue">
        <time datetime="${date.replaceAll('.','-')}">${date} <em></em> 星期${'日一二三四五六'[day]}</time>
        <div class="orbit-actions">
          <a href="#try" class="orbit-read">阅读本期<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M10 2v15M3 10l7 7 7-7"/></svg></a>
          ${archive?'<a class="orbit-latest" href="/" aria-label="最新一期">最新<span>一期</span> ↗</a>':''}
        </div>
      </div>
    </div>`;
  const main = one('main');
  (hero.id==='home'?hero:main).before(section);
  // Preserve each edition's geographic breakdown near the briefs, including unknowns.
  const region = all('.metric',hero).find(n=>n.textContent.includes('海外'));
  if (region) {
    const meta = document.createElement('span');
    meta.className = 'orbit-regions';
    const values = one('strong,b',region)?.textContent.split('/').map(x=>Number(x.trim()));
    const names = one('small',region)?.textContent.split('/').map(x=>x.trim());
    if (values && names?.length===values.length && values.every(Number.isFinite)) {
      meta.textContent = names.map((label,i)=>label+' '+values[i]).join('　');
      one('#radar .section-head').append(meta);
    }
  }
  const foot = one('footer');
  if (foot) {
    one('#daily-scenery-credit',foot)?.remove();
    const credit = document.createElement('span');
    credit.className = 'orbit-credit';
    credit.innerHTML = '封面 <a href="https://www.eso.org/public/videos/uhd_alma6_2014/" target="_blank" rel="noopener">ALMA (ESO/NAOJ/NRAO)/UHD Team</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> · 已裁切并往返剪辑　背景 <a href="https://www.pexels.com/photo/4657256/" target="_blank" rel="noopener">Brett Sayles / Pexels</a>';
    foot.append(credit);
  }
  return section;
}

function installMotion(cover) {
  const button = one('.orbit-motion',cover);
  const video = one('.workcell video',cover);
  const run = buildIndex(cover);
  let playing, inView=false, request=0;
  video.muted=true;
  video.addEventListener('playing',()=>video.classList.add('ready'));
  video.addEventListener('error',()=>video.classList.remove('ready'));
  function schedule() {
    const active=playing && inView && !document.hidden;
    const id=++request;
    run(active);
    if (!active) {
      video.pause();
      return;
    }
    // Attach just one encode, and only once the cover is actually being viewed.
    if (!video.src && video.canPlayType('video/mp4')) {
      video.src=matchMedia(one('picture source',cover).media).matches
        ? '/orbit/alma-mobile.mp4' : '/orbit/alma.mp4';
    }
    if (video.src && video.paused) {
      video.play().catch(error=>{
        if (id!==request || error.name==='AbortError') return;
        // A gesture can start playback on devices that disallow muted autoplay.
        if (error.name==='NotAllowedError') toggle(false);
        else video.classList.remove('ready');
      });
    }
  }
  function scroll() {
    header.classList.toggle('past-cover',scrollY>32);
    const p = Math.min(1, Math.max(0, scrollY/cover.offsetHeight));
    if (p!==1 || cover.style.getPropertyValue('--travel')!=='1')
      cover.style.setProperty('--travel',playing ? p : 0);
  }
  function toggle(value) {
    playing=value;
    button.title = playing ? '暂停动效' : '播放动效';
    button.setAttribute('aria-label', button.title);
    document.documentElement.classList.toggle('orbit-still',!playing);
    scroll();
    schedule();
  }
  function defaults() {toggle(preference==='on' || (preference!=='off'&&!reduced.matches&&!navigator.connection?.saveData));}
  button.onclick=()=>toggle(!playing);
  reduced.addEventListener('change',defaults);
  document.addEventListener('visibilitychange',schedule);
  addEventListener('pageshow',e=>{if(e.persisted)schedule()});
  new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting;
    cover.classList.toggle('offscreen',!inView);
    schedule();
  }).observe(cover);
  addEventListener('scroll',scroll,{passive:true});
  defaults();
}

if (header && hero) {
  installNavigation();
  const cover = installCover();
  installMotion(cover);
  installReader();
  document.documentElement.classList.add('orbit-ready');
  // Deep links must land below the sticky header after the cover changes height.
  if (['#radar','#try','#academy','#insight','#archive'].includes(location.hash)) {
    one(location.hash).scrollIntoView({behavior:'instant'});
  }
}
