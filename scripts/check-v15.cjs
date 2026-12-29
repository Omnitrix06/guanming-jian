/* node scripts/check-v15.cjs [网址] [可选截图目录] */
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const url=process.argv[2]||'http://127.0.0.1:58637/',dir=process.argv[3];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce',permissions:['clipboard-read','clipboard-write']});
 const p=await ctx.newPage(),errors=[],requests=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{if(/^http/.test(r.url()))requests.push([r.method(),r.url()])});
 const l=x=>p.locator(x).first(),val=x=>l(x).inputValue(),c=x=>l(x).click(),read=x=>l(x).innerText(),a=x=>c('[data-action="'+x+'"]:visible');
 const esc=()=>p.keyboard.press('Escape'),card=()=>l('.verse').waitFor(),size=n=>c('[data-size="'+n+'"]');
 const date=async (...parts)=>{for(const [i,x] of parts.entries())await l('#'+['year','month','day','hour','minute'][i]).selectOption(String(x))};
 const snap=async key=>{if(dir){await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(dir,'v15-'+key+'.png')})}};
 const history=async()=>{await a('history');await l('#cardList').waitFor()};
 const copied=async()=>{await c('.artDetail > summary');await a('copyChart');await p.waitForFunction(()=>navigator.clipboard.readText().then(t=>t.includes('门类')));return p.evaluate(()=>navigator.clipboard.readText())};
 const net=()=>p.evaluate(()=>[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].filter(x=>x.name.startsWith('http')).map(x=>[x.name.split('/').at(-1),x.encodedBodySize]));
 await p.goto(url);await p.evaluate(()=>document.fonts.ready);
 const before=await net();assert.equal(before.length,1);
 for(const [width,height] of [[320,640],[360,800],[390,844],[1366,768],[390,844]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(120);
   const b=await l('#form [type=submit]').boundingBox();
   assert(b.y+b.height<=height,JSON.stringify({width,height,b}));
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
   await snap('home'+width);
 }
 assert.equal(await val('#year'),'');await c('#makeCard');assert.equal(await l('#home').isVisible(),true);
 await c('[data-cal=lunar]');await l('[data-cal=lunar][aria-pressed=true]').waitFor();assert.equal(await val('#year'),'');
 await c('[data-cal=solar]');await date(1991,7,13,6,7);await c('#choose [data-topic=事业]');
 await a('sample');await card();await p.evaluate(()=>document.fonts.ready);
 const single=await net();await c('.toJoint');
 assert.equal(await val('#vBirth'),'1991-07-13T06:07');await esc();
 await c('.sampleAll');await l('#meeting').waitFor();assert.match(await read('.verse .kicker'),/示例/);
 await c('#reading [data-action=home]');assert.equal(await val('#year'),'1991');
 await a('sample');await card();await c('.toJoint');await c('#tossAll');await c('#vForm [type=submit]');await l('#meeting').waitFor();
 assert.doesNotMatch(await read('.verse .kicker'),/示例/);assert.match(await l('.chartInput').textContent(),/1991-07-13 06:07/);
 await c('#meeting summary');assert.doesNotMatch(await read('#meeting'),/试一条新的路|宜转|先查阻力|先迈一小步/);
 await a('home');assert.equal(await val('#year'),'1991');await l('#unknown').check();await c('#makeCard');await card();
 await c('.toJoint');assert.equal(await val('#vBirthDate'),'1991-07-13');assert.equal(await val('#vBirth'),'');await esc();
 await a('home');await l('#unknown').uncheck();assert.equal(await val('#minute'),'7');
 await p.goto(url+'#job-verses');await l('.giftVerse').waitFor();const gift=await read('.giftVerse');
 await a('classic');assert.equal(await l('.giftVerse').count(),0);
 assert.equal(await read('[data-action=classic]'),'古式四句');
 await a('favorite');await a('copy');await p.waitForFunction(()=>navigator.clipboard.readText().then(t=>t.includes('观命笺')&&!t.includes('赠联')));
 await size(4);assert.equal(await read('.giftVerse'),gift);await a('favorite');await size(8);await a('favorite');
 await history();assert.equal(await l('#cardList .savedCard:nth-of-type(3) [data-wipe]').count(),0);
 for(const f of ['古式四句','八句 · 长笺','四句 · 短笺'])assert((await read('#cardList')).includes(f));
 await c('[data-rename="0"]');await p.fill('#aliasText','春日 · <小记>');await c('#renameForm button[type=submit]');
 assert((await read('#cardList')).includes('春日 · <小记>'));
 await snap('names');await c('[data-delete="0"]');await c('#restoreRow button');assert((await read('[data-load="0"]')).includes('春日'));
 await c('[data-load="0"]');await a('copy');await p.waitForFunction(()=>navigator.clipboard.readText().then(t=>t.includes('赠联')&&!/小记|1998|求职/.test(t)));
 await a('forgetDetail');await a('classic');await size(4);assert.equal(await l('.giftVerse').count(),0);
 await a('home');assert(!p.url().includes('#'));await p.reload();assert(await l('#home').isVisible());assert.equal(await val('#year'),'');
 await date(1998,2,15,12,0);await c('#choose [data-topic=事业]');
 await p.emulateMedia({reducedMotion:'no-preference'});await c('#makeCard');await card();await l('.writer').waitFor({state:'attached'});await p.waitForTimeout(175);await snap('animation');
 await l('.writer').waitFor({state:'detached'});await p.waitForTimeout(920);await size(8);await snap('eight');
 await p.emulateMedia({reducedMotion:'reduce'});await a('methods');await c('[data-play=lu]');const lu=await copied();
 assert.match(lu,/古法禄命/);await a('favorite');await a('methods');await c('[data-play=wei]');await c('.artDetail > summary');await a('copyChart');await p.waitForFunction(()=>navigator.clipboard.readText().then(s=>s.includes('紫微斗数')));
 await history();await l('#savedMethod').selectOption('lu');assert.equal(await p.locator('[data-load]').count(),1);
 const day=(await l('#savedDay option:nth-child(2)').getAttribute('value'));await l('#savedDay').selectOption(day);
 assert.match(await read('#cardList'),/古法禄命/);await esc();
 await a('home');await c('#pick');await c('[data-play=yi]');await a('sample');await card();
 for(const method of ['yi','liuyao']){
  if(method==='liuyao'){await a('methods');await c('[data-play=liuyao]')}
  await c('.artDetail summary');assert.doesNotMatch(await read('.artDetail'),/白话解读|细解/);
 }
 await a('library');await c('[data-view=used]');assert.doesNotMatch(await read('#shelf'),/总批/);
 assert.deepEqual(errors,[]);
 assert(!requests.some(([method,link])=>method!=='GET'||/1991|06%3A07/.test(link)));
 console.log('通过 · 输入、两种示例路径、未知时分、赠联、撤销、别名、筛选、排盘、手机与动效',JSON.stringify(single));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
