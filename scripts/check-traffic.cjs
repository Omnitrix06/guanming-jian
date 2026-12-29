/* node scripts/check-traffic.cjs [URL]  Run in a fresh browser context for each route. */
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const url=process.argv[2]||'http://127.0.0.1:58637/';
const full=/\/(songhe|qinglv)\.webp$/;
async function sizes(p,label){
 await p.evaluate(()=>document.fonts.ready);
 await p.waitForLoadState('networkidle');
 const rows=await p.evaluate(()=>[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')]
  .filter(e=>e.name.startsWith('http')).map(e=>[new URL(e.name).pathname,e.encodedBodySize]));
 console.log(label,rows.length,rows.reduce((total,[,n])=>total+n,0),'bytes');
 return rows.map(([file])=>file);
}
async function save(p){
 const [file]=await Promise.all([p.waitForEvent('download'),p.locator('#reading [data-action=image]').click()]);
 const png=await fs.readFile(await file.path());
 assert.equal(png.toString('ascii',1,4),'PNG');
 assert.equal(png.readUInt32BE(16),1080);
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const errors=[];
  for(const mode of ['chart','lunar','form']){
   const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce',acceptDownloads:true});
   const requests=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('request',r=>{
    if(r.url().startsWith('http')){
     const u=new URL(r.url());
     if(r.method()!=='GET'||u.origin!==new URL(url).origin)errors.push(r.url());
     requests.push(u.pathname);
    }
   });
   const click=selector=>p.locator(selector).first().click();
   await p.goto(url,{timeout:50000});
   assert.equal((await sizes(p,'home')).length,1);
   if(mode==='form'){
    await click('[data-action=options]');
    await p.locator('#vForm [type=submit]').click();
    await click('[data-action=joint]');
    await p.locator('#jointExample').waitFor();
    const files=await sizes(p,'options+joint form');
    assert.equal(files.length,2);
    assert.match(files[1],/\/library\.js$/);
    await p.locator('#vBirth').fill('1998-04-10T09:30');
    await p.locator('#vAsk').fill('2026-03-22T10:15');
    await click('#tossAll');
    const submit=()=>click('#vForm [type=submit]');
    await p.route('**/kernel.js*',route=>route.abort(),{times:1});
    await submit();
    await p.locator('#vError').filter({hasText:'未能载入'}).waitFor();
    assert.equal(await p.locator('#vBirth').inputValue(),'1998-04-10T09:30');
    await submit();
    await p.locator('#meeting').waitFor();
    await p.context().close();
    continue;
   }
   if(mode==='lunar'){
    await click('[data-cal=lunar]');
    await p.locator('[data-cal=lunar][aria-pressed=true]').waitFor();
    await click('[data-cal=solar]');
    const files=await sizes(p,'calendar');
    assert.equal(files.length,2);
    assert.match(files[1],/\/calendar\.js$/);
   }
   await click('[data-action=sample]');
   await p.locator('.verse img').evaluate(el=>el.decode());
   const single=await sizes(p,'single');
   assert(single.some(s=>s.endsWith('/qinglv-view.webp')));
   assert.equal(requests.filter(s=>s.endsWith('/calendar.js')).length,1);
   assert(!requests.some(s=>full.test(s)||/\/(astronomy|lunar|liuren|ren)\.js$/.test(s)));
   if(mode==='chart'){
    await click('.sampleAll');
    await p.locator('#meeting').waitFor();
    const files=await sizes(p,'joint');
    assert(files.some(s=>s.endsWith('/ren.js'))&&files.some(s=>s.endsWith('/astronomy.js')));
    assert(!requests.some(s=>full.test(s)||/\/(liuren|lunar)\.js$/.test(s)));
    await save(p);
    await sizes(p,'save');
    assert.equal(requests.filter(s=>full.test(s)).length,1);
    assert.match(await p.locator('#notice').textContent(),/已生成图片/);
   }else{
    await p.context().setOffline(true);
    await save(p);
    assert.match(await p.locator('#notice').textContent(),/预览画面/);
   }
   await p.context().close();
  }
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack);process.exitCode=1});
