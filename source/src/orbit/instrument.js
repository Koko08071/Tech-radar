// One illuminated mark for each article, in the same order as the chart legend.
export function buildScanner(root, groups, highlight) {
  const screen = root.querySelector('.radar-screen');
  const label = root.querySelector('.radar-label');
  const dots = [];
  let current;
  function select(dot) {
    current = dot;
    if (dot) {
      label.textContent = dot.title;
      highlight(dot.band);
    } else {
      label.textContent = '';
      highlight(-1);
    }
  }
  groups.forEach((articles,band)=>{
    articles.forEach((article,i)=>{
      const button=document.createElement('button');
      const title = article.querySelector('h3,h4,strong')?.textContent.trim() || '第 '+(i+1)+' 篇';
      button.type='button';
      button.setAttribute('aria-label',title);
      button.className='radar-echo';
      button.dataset.band=band;
      const dot={button,band,title};
      function clear(){if(current===dot) select(null)}
      button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(dot)});
      button.addEventListener('pointerleave',clear);
      button.addEventListener('focus',()=>select(dot));
      button.addEventListener('blur',clear);
      button.addEventListener('click',()=>{
        if(article.hidden) document.querySelector('[data-news-filter="all"]')?.click();
        article.setAttribute('tabindex','-1');
        article.focus({preventScroll:true});
        article.scrollIntoView({block:'start'});
        clear();
      });
      dots.push(dot);
      screen.append(button);
    });
  });

  // The scanner pauses on an article, off screen and while the tab is hidden.
  let index=0, timer;
  return function run(playing) {
    clearInterval(timer);
    if(!dots.length)return;
    dots[index].button.classList.remove('lit');
    if(!playing)return;
    timer=setInterval(()=>{
      dots[index].button.classList.remove('lit');
      if(current)return;
      index=(index+1)%dots.length;
      dots[index].button.classList.add('lit');
    },280);
  };
}
