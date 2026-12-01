// Dec 1 gated preview preparation; never publishes or rewrites main.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),vm=require('node:vm');
const {chromium}=require('playwright');
const D=require('../source/dec01-edition.json'),root=path.resolve(__dirname,'..'),site=path.join(root,'site'),assets=path.join(site,'assets',D.issue),media=path.join(site,'assets','daily-motion');
const out=path.join(root,'release-evidence');fs.mkdirSync(out,{recursive:true});fs.mkdirSync(assets,{recursive:true});fs.mkdirSync(media,{recursive:true});
const run=(cmd,args)=>cp.execFileSync(cmd,args,{stdio:['ignore','pipe','pipe'],maxBuffer:32*1024*1024});
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const probe=f=>JSON.parse(run('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width,height,r_frame_rate,nb_frames,codec_name','-of','json',f])).streams[0];
const download=(url,dest,referer)=>run('curl',['-fLsS','--retry','2','--max-time','90','-A','Mozilla/5.0',...(referer?['-e',referer]:[]),url,'-o',dest]);
const E=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const sourceLink=(url,label='阅读来源 ↗')=>'<a class="source" href="'+E(url)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const record={issue:D.issue,images:[],tools:[],background:null,checks:[],status:'preview-only; requires visual review and production validation'};
(async()=>{
let browser;
try{
 // Official NASA footage: use an actual moving clip at source resolution.
 const raw=path.join(out,'background-source.mp4');download(D.background.url,raw);
 const input=probe(raw);if(input.width<1920||input.height<1080)throw Error('Background source below native HD');
 const base=path.join(media,D.issue);
 run('ffmpeg',['-hide_banner','-loglevel','error','-y','-ss','5','-i',raw,'-t','8','-an','-vf','fps=25,scale=1920:-2','-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',base+'.mp4']);
 for(const [suffix,w,fps] of [['-desktop',1280,10],['-mobile',720,8]])run('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',base+'.mp4','-vf','fps='+fps+',scale='+w+':-2','-c:v','libwebp_anim','-quality','65','-loop','0',base+suffix+'.webp']);
 run('ffmpeg',['-hide_banner','-loglevel','error','-y','-ss','2','-i',base+'.mp4','-frames:v','1','-q:v','2',base+'.jpg']);
 const frames=run('ffmpeg',['-v','error','-i',base+'.mp4','-vf','fps=1','-f','framemd5','-']).toString().split('\n').filter(l=>/^\d+,/.test(l)).map(l=>l.split(',').pop().trim());
 if(new Set(frames).size<3)throw Error('Background is not visibly changing at frame level');
 const webpFrames=f=>{const b=fs.readFileSync(f);let n=0;for(let i=12;i+8<=b.length;){const k=b.toString('ascii',i,i+4),z=b.readUInt32LE(i+4);if(k==='ANMF')n++;i+=8+z+(z%2);}return n;};
 for(const s of ['-desktop','-mobile'])if(webpFrames(base+s+'.webp')<2)throw Error('Missing animated WebP frames');
 const bgHash=hash(base+'.mp4');for(const f of fs.readdirSync(media).filter(f=>f.endsWith('.mp4')&&!f.startsWith(D.issue)))if(hash(path.join(media,f))===bgHash)throw Error('Background repeats existing file');
 record.background={...D.background,input,output:probe(base+'.mp4'),sourceSha256:hash(raw),sha256:bgHash,distinctFrameHashes:new Set(frames).size,desktopFrames:webpFrames(base+'-desktop.webp'),mobileFrames:webpFrames(base+'-mobile.webp')};
 fs.unlinkSync(raw);fs.writeFileSync(path.join(out,'background.json'),JSON.stringify(record.background,null,2));
 browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const ctx=await browser.newContext({viewport:{width:1440,height:900},locale:'zh-CN'});
 // Extract ONLY images with meaningful source-page labels, not generic social/OG covers.
 // Each image has to be reviewed in evidence before this preview can be promoted.
 for(const item of D.items){
   const page=await ctx.newPage();const mediaUrl=item.mediaUrl||item.url;const resp=await page.goto(mediaUrl,{waitUntil:'domcontentloaded',timeout:60000});
   if(!resp||resp.status()>=400)throw Error('Source unreachable: '+item.url);
   await page.waitForTimeout(1200);await page.locator('img').evaluateAll(imgs=>imgs.forEach(im=>im.loading='eager'));for(let y=0;y<3000;y+=650){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(150);}await page.waitForTimeout(1500);
   const candidates=await page.locator('img').evaluateAll(imgs=>imgs.map(im=>({url:im.currentSrc||im.src,alt:im.alt||'',context:im.closest('figure')?.querySelector('figcaption')?.innerText||'',width:im.naturalWidth,height:im.naturalHeight})));
   const valid=candidates.filter(c=>/^https?:/.test(c.url)&&!/(logo|avatar|favicon|placeholder|banner|社交|二维码|logo|icon|二维码)/i.test(c.alt+' '+c.url)&&c.width>=480&&c.height>=220&&new RegExp(item.match,'i').test(c.alt+' '+c.context+' '+c.url));
   fs.writeFileSync(path.join(out,item.slug+'-candidates.json'),JSON.stringify(candidates,null,2));
   if(!valid.length)throw Error('No matching editorial image for '+item.name);
   const img=valid.sort((a,b)=>b.width*b.height-a.width*a.height)[0];
   const image=path.join(assets,item.slug+'.webp'),temp=path.join(out,item.slug+'.download');
   download(img.url,temp,mediaUrl);
   const p=probe(temp);if(p.width<480||p.height<220)throw Error('Invalid image dimensions '+item.name);
   run('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',temp,'-frames:v','1','-vf','scale=min(1440\\,iw):-2','-c:v','libwebp','-quality','85',image]);fs.unlinkSync(temp);
   item.image='/assets/'+D.issue+'/'+item.slug+'.webp';item.imageSource=img.url;item.alt=img.alt||item.name;item.heat=item.date;item.source=item.url;item.official=item.mediaUrl||'';
   record.images.push({name:item.name,source:mediaUrl,announcement:item.url,image:img.url,alt:img.alt,caption:img.context,local:item.image,sha256:hash(image),dimensions:probe(image),visualReview:'pending'});
   fs.copyFileSync(image,path.join(out,item.slug+'.webp'));await page.close();
 }
 for(const tool of D.tools){
   const page=await ctx.newPage();const resp=await page.goto(tool.url,{waitUntil:'domcontentloaded',timeout:60000});
   if(!resp||resp.status()>=400)throw Error('Tool unavailable '+tool.name);
   await page.waitForTimeout(1800);
   if(tool.setup==='svg'){
     const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#287cff"/><circle cx="60" cy="40" r="26" fill="#fff"/></svg>';
     const paste=page.getByText('Paste markup',{exact:false}).first();
     if(!(await paste.isVisible()))throw Error('SVGOMG markup control not available');
     await paste.click();const ta=page.locator('textarea').first();await ta.fill(svg);await page.waitForTimeout(700);
     const btn=page.getByRole('button',{name:/apply|paste|open|done|save/i}).last();if(await btn.isVisible())await btn.click();
     await page.waitForTimeout(700);
   }else if(tool.setup==='caniuse'&&!/webp/i.test(await page.locator('body').innerText()))throw Error('Compatibility table did not load requested result');
   const shot=path.join(assets,tool.slug+'.jpg');await page.screenshot({path:shot,type:'jpeg',quality:90});fs.copyFileSync(shot,path.join(out,tool.slug+'.jpg'));
   record.tools.push({name:tool.name,url:tool.url,image:'/assets/'+D.issue+'/'+tool.slug+'.jpg',sha256:hash(shot),type:'real browser screenshot; visual review pending'});await page.close();
 }
 const prev=path.join(site,'archive','2026-11-30.html');
 if(!fs.existsSync(prev)){let old=fs.readFileSync(path.join(site,'index.html'),'utf8');old=old.replace(/<script id="reload-home">[\s\S]*?<\/script>/,'');fs.writeFileSync(prev,old);}
 let h=fs.readFileSync(path.join(root,'source','nov30-final.html'),'utf8');
 const replace=(regex,str)=>{if(!regex.test(h))throw Error('Template marker not found '+regex);h=h.replace(regex,()=>str)};
 h=h.replaceAll('2026.11.30','2026.12.01').replace('· MONDAY','· TUESDAY').replace('· 周一','· 周二').replace('2026年11月</strong>','2026年12月</strong>');
 // update the metadata text, without changing historical sources or paths
 h=h.replace(/<meta content="科技新品雷达 2026\.12\.01：[^"]*" name="description"\/>/,'<meta content="科技新品雷达 2026.12.01：多模态检索、办公 Agent、仿生机器人、磁轴键盘与系统更新。" name="description"/>');
 for(const [a,b] of Object.entries({'Tool Directory':'工具实验室','Innovation Briefs':'前沿雷达','Technology Analysis':'科技洞察','Product Frameworks':'产品研习','Edition Archive':'往期档案'}))h=h.replaceAll(a,b);
 h=h.replaceAll(' lang="en"','').replace(/<div class="eyebrow">(?:02 \/ DISCOVERY ZONE|05 \/ DAILY ARCHIVE|全球科技前沿 · GLOBAL TECH BRIEFING)<\/div>/g,'');
 replace(/<div class="chips">[\s\S]*?<\/div>/,'<div class="chips"><span>多模态检索</span><span>Agent 协作</span><span>消费电子</span><span>具身智能</span></div>');
 replace(/<div class="metrics" aria-label="本期数据总览">[\s\S]*?<\/div><\/div><\/section>/,'<div class="metrics" aria-label="本期数据总览"><div class="metric"><strong>6</strong><small>精选更新</small></div><div class="metric"><strong>3 / 3</strong><small>海外 / 中国</small></div><div class="metric"><strong>2</strong><small>体验工具</small></div></div></div></section>');
 const tags=[...D.items,...D.tools].map((x,i)=>'<a class="lf-pill" data-radar-color="'+i+'" href="'+E(x.url)+'" target="_blank" rel="noopener noreferrer"><span class="lf-mark" aria-hidden="true">'+E((x.short||x.name)[0])+'</span>'+E(x.short||x.name)+'</a>');
 replace(/<section class="lf-ecosystem"[\s\S]*?<\/section>/,'<section class="lf-ecosystem" aria-label="本期科技生态"><div class="lf-ecosystem-title">本期科技生态</div>'+[tags.slice(0,4),tags.slice(4)].map(t=>'<div class="lf-ecosystem-row">'+t.join('')+'</div>').join('')+'</section>');
 const toolCards=D.tools.map(t=>'<article class="panel issue24-try-card"><a class="issue24-try-img" href="'+E(t.url)+'" target="_blank" rel="noopener"><img src="/assets/'+D.issue+'/'+t.slug+'.jpg" alt="'+E(t.name)+' 实际界面" loading="lazy"></a><div class="issue24-try-copy"><h3>'+E(t.name)+'</h3><strong>'+E(t.tag)+'</strong><p>'+E(t.desc)+'</p>'+sourceLink(t.url,'立即体验 ↗')+'<small>图片：实际工具界面截图</small></div></article>').join('');
 replace(/<section class="section" id="try">[\s\S]*?<\/section>/,'<section class="section" id="try"><div class="section-head"><div><h2>工具实验室</h2></div></div><div class="issue24-try-grid">'+toolCards+'</div></section>');
 h=h.replace('5 条精选产品与更新','6 条精选产品与更新');
 replace(/<section class="section" id="insight">[\s\S]*?<\/section>/,'<section class="section" id="insight"><div class="section-head"><div><h2>科技洞察</h2></div></div><div class="insights">'+D.insights.map(i=>'<article class="panel insight"><h3>'+E(i.title)+'</h3><p>'+E(i.desc)+'</p>'+sourceLink(i.url)+'</article>').join('')+'</div></section>');
 const theory='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 200" role="img" aria-label="渐进式披露理论示意图"><g font-family="sans-serif" font-size="18"><rect x="10" y="12" width="290" height="176" rx="8" fill="#e7f2ff" stroke="#5286c2"/><text x="30" y="48" fill="#193b63" font-weight="bold">第一层：高频核心任务</text><rect x="30" y="65" width="250" height="42" rx="4" fill="#fff"/><text x="45" y="92" fill="#193b63">默认搜索 / 基本操作</text><text x="30" y="146" fill="#193b63">明确入口：高级设置 →</text><path d="M310 98H350m-10 -9 12 9 -12 9" stroke="#5286c2" stroke-width="3" fill="none"/><rect x="360" y="12" width="290" height="176" rx="8" fill="#f3f5f8" stroke="#75859c"/><text x="380" y="48" fill="#28374d" font-weight="bold">第二层：低频高级功能</text><text x="380" y="88" fill="#28374d">日期范围 / 语言 / 文件类型</text><text x="380" y="123" fill="#28374d">精确匹配 / 排除词</text><text x="380" y="157" fill="#28374d">可返回基本任务</text></g></svg>';
 const lesson='<section class="section" id="academy"><div class="section-head"><div><h2>产品研习</h2></div></div><article class="panel issue24-lesson issue27-lesson academy-story"><div class="lesson-copy"><h3>渐进式披露（Progressive Disclosure）</h3><p><strong>一句话总结：</strong>先呈现高频必要功能，把低频复杂功能放到清晰可达的第二层。</p><p>这是一种降低界面复杂度的交互设计方法。Nielsen Norman Group 在 2006 年的文章中解释：常用功能应直接可见，高级设置可按需展示。适用于搜索、配置、表单及专业软件，不适合隐藏任务必需的信息。</p><ul class="lesson-checkpoints"><li>第一层：常见任务可以直接完成。</li><li>第二层：为进阶任务提供明确入口。</li><li>验证：入口可发现，且返回路径清晰。</li></ul>'+sourceLink('https://www.nngroup.com/articles/progressive-disclosure/','NN/g 理论原文 ↗')+'</div><figure class="lesson-evidence radar-theory-scroll">'+theory+'<figcaption>根据 NN/g 渐进式披露理论自行绘制的教学图。</figcaption></figure><div class="lesson-copy"><h3>经典案例 · Google 搜索与高级搜索</h3><p>普通搜索以单一关键词输入为主要入口；高级搜索则提供精确词组、语言、地区和文件类型等约束。简单任务不需要用户预先理解全部检索语法，复杂任务仍有专门入口。</p>'+sourceLink('https://www.google.com/advanced_search','Google 高级搜索 ↗')+sourceLink('https://support.google.com/websearch/answer/35890','Google 官方功能说明 ↗')+'</div><div class="lesson-practice"><h3>产品经理实践启示</h3><p>用任务访谈和操作日志区分高频必需功能与低频高级功能，再测试两个版本的任务耗时、设置发现率、错误率和完成率。上述测试是教学建议，不代表 Google 内部设计流程。</p></div></article></section>';
 replace(/<section class="section" id="academy">[\s\S]*?<\/section>/,lesson);
 h=h.replace('<div class="archive-grid">','<div class="archive-grid"><a class="panel archive-item" href="/archive/2026-11-30.html"><span>2026.11.30 · 已归档</span><strong>科技新品雷达 · 11月30日</strong><small>6 款精选 · 系统状态可见性</small></a>');
 replace(/const items=\[[\s\S]*?\];const esc=/,'const items='+JSON.stringify(D.items).replace(/</g,'\\u003c')+';const esc=');
 // Pin this edition to today's specific media rather than a repeating date cycle.
 h=h.replace(/poster="\/assets\/daily-motion\/[^"]+"/,'poster="/assets/daily-motion/'+D.issue+'.jpg" data-src="/assets/daily-motion/'+D.issue+'.mp4"');
 h=h.replace(/<a id="daily-scenery-credit"[\s\S]*?<\/a>/,'<a id="daily-scenery-credit" href="'+D.background.source+'" target="_blank" rel="noopener noreferrer">'+E(D.background.credit)+'</a>');
 const baseUrl='/assets/daily-motion/'+D.issue;
 const motion='<script id="dec01-motion">(()=>{const v=document.getElementById("radar-background-video"),s=v.parentElement,r=matchMedia("(prefers-reduced-motion: reduce)"),m=matchMedia("(max-width:768px)"),q=new URLSearchParams(location.search).get("motion"),c=navigator.connection,base="'+baseUrl+'";function sync(){let still=q==="off"||r.matches||c?.saveData;document.documentElement.style.setProperty("--daily-scenery-photo","url("+base+".jpg)");s.style.setProperty("--edition-fallback","url("+base+(still?".jpg":m.matches?"-mobile.webp":"-desktop.webp")+")");if(still||m.matches||document.hidden){v.pause();v.removeAttribute("src");v.load();s.classList.remove("radar-video-playing");return}if(!v.src)v.src=v.dataset.src;v.muted=true;v.play().catch(()=>s.classList.remove("radar-video-playing"))}v.addEventListener("playing",()=>s.classList.add("radar-video-playing"));v.addEventListener("error",()=>s.classList.remove("radar-video-playing"));document.addEventListener("visibilitychange",sync);r.addEventListener("change",sync);m.addEventListener("change",sync);c?.addEventListener?.("change",sync);sync()})();</script>';
 replace(/<script defer src="\/daily-background\.js"><\/script>/,motion);
 h=h.replace('</head>','<meta property="og:image" content="https://tech-radar-daily.vercel.app'+baseUrl+'.jpg"><style id="dec01-background">html body .scene .radar-bg-fallback{background-image:var(--edition-fallback,var(--daily-scenery-photo))!important;animation:none!important;transform:none!important}html body .scene.radar-video-playing .radar-bg-fallback{opacity:0!important}@media(max-width:768px){html body .scene #radar-background-video.radar-bg-video{display:none!important}}</style></head>');
 for(const m of h.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g))if(!/\bsrc=/.test(m[1]))new vm.Script(m[2]);
 fs.writeFileSync(path.join(root,'source','dec01-final.html'),h);fs.writeFileSync(path.join(site,'index.html'),h);
 fs.writeFileSync(path.join(assets,'sources.json'),JSON.stringify({images:record.images,tools:record.tools,background:record.background},null,2));
 // Verify the exact static preview, not production. Keep evidence for human review.
 const server=cp.spawn('python3',['-m','http.server','8765','--bind','127.0.0.1','--directory',site],{stdio:'ignore'});try{
 await new Promise(r=>setTimeout(r,1500));
 const p=await ctx.newPage();
 for(const w of [375,390,430,768,1440]){
   await p.setViewportSize({width:w,height:900});
   await p.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});
   await p.waitForTimeout(700);
   if(!(await p.title()).includes('2026.12.01'))throw Error('Date incorrect');
   if(await p.locator('#products .product').count()!==6)throw Error('Product count mismatch');
   if(await p.locator('#try .issue24-try-card').count()!==2)throw Error('Tool count mismatch');
   if(await p.locator('header .links a').count()!==5)throw Error('Navigation count mismatch');
   await p.locator('#products .product img').evaluateAll(xs=>xs.forEach(x=>x.loading='eager'));
   await p.locator('#try img').evaluateAll(xs=>xs.forEach(x=>x.loading='eager'));
   await p.waitForFunction(()=>[...document.querySelectorAll('#products img,#try img')].every(x=>x.complete&&x.naturalWidth>0),{},{timeout:20000});
   const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+3);
   if(overflow)throw Error('Horizontal page overflow '+w);
   if(w===1440){
     await p.waitForFunction(()=>document.querySelector('#radar-background-video').currentTime>0.3,{},{timeout:20000});
     const t=await p.locator('#radar-background-video').evaluate(v=>v.currentTime);await p.waitForTimeout(900);const t2=await p.locator('#radar-background-video').evaluate(v=>v.currentTime);
     if(Math.abs(t2-t)<0.2)throw Error('Video not advancing');
   }else if(await p.locator('#radar-background-video').getAttribute('src'))throw Error('Mobile loaded MP4');
   await p.screenshot({path:path.join(out,'viewport-'+w+'.jpg'),fullPage:true,type:'jpeg',quality:70});
   record.checks.push({viewport:w,products:6,tools:2,overflow:false});
 }
 for(const a of h.matchAll(/href="(\/archive\/\d{4}-\d{2}-\d{2}\.html)"/g)){const res=await ctx.request.get('http://127.0.0.1:8765'+a[1]);if(!res.ok())throw Error('Archive unavailable '+a[1]);}
 }finally{server.kill();}
 record.status='preview checks completed; visual review and production deployment pending';
 }catch(e){record.error=String(e);throw e;}finally{fs.writeFileSync(path.join(out,'verification.json'),JSON.stringify(record,null,2));await browser?.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
