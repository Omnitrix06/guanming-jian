/* node scripts/check-upgrade.cjs [optional deployed base URL]
   Use a real browser cache, then simulate a release without publishing a second build. */
const assert=require('node:assert/strict'),http=require('node:http');
const fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const read=file=>fs.readFileSync(path.join(__dirname,'../docs',file),'utf8');
const version=Number(read('latest.txt')),html=read('index.html');
const errors=[];
async function open(ctx,url){
 const p=await ctx.newPage();
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url,{timeout:45000});
 return p;
}
async function simulate(browser){
 const calls=[];
 let release=version,marker=String(version),hold;
 const server=http.createServer((req,res)=>{
  calls.push(req.url);
  if(req.url==='/latest.txt'){
   assert.equal(req.headers.referer,undefined);
   res.setHeader('Content-Type','text/plain');
   if(hold)hold(res);else res.end(marker);
  }else{
   res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=600'});
   res.end(html.replace('"version":'+version,'"version":'+release));
  }
 });
 await new Promise(done=>server.listen(0,'127.0.0.1',done));
 const ctx=await browser.newContext({reducedMotion:'reduce'});
 try{
  const base='http://127.0.0.1:'+server.address().port+'/';
  const old=base+'?v=10&ref=share';
  const visit=async()=>{
   const p=await open(ctx,old+'#methods');
   await p.locator('#drawer[open] .methods').waitFor({timeout:8000});
   assert.equal(await p.locator('.methods [data-play]').count(),10);
   assert.equal(p.url(),base+'?v='+release+'&ref=share#methods');
   assert.equal(await p.evaluate(()=>window.MingStart.version),release);
   await p.close();
  };
  await visit();
  assert.deepEqual(calls.splice(0),['/?v=10&ref=share']);
  await visit();
  assert.deepEqual(calls.splice(0),['/latest.txt']);
  marker='https://example.invalid/';await visit();
  assert.deepEqual(calls.splice(0),['/latest.txt']);
  const slow=new Promise(resolve=>hold=resolve);
  const editing=await open(ctx,old);
  const pending=await Promise.race([slow,new Promise(resolve=>setTimeout(resolve,3000).unref())]);
  assert(pending,'Expected a cache hit, saw '+JSON.stringify(calls));
  await editing.locator('#year').selectOption('1998');
  pending.end(String(version+1));hold=null;
  assert.equal(await editing.evaluate(()=>window.MingStart.ready),true);
  assert.equal(await editing.locator('#year').inputValue(),'1998');
  await editing.close();calls.length=0;
  release=version+1;marker=String(release);
  await visit();
  assert.deepEqual(calls.splice(0),['/latest.txt','/?v='+release+'&ref=share']);
  console.log('Cached page detected a new release. One navigation, input and links preserved.');
 }finally{await ctx.close();server.closeAllConnections();server.close()}
}
async function deployed(browser,base){
 const ctx=await browser.newContext({reducedMotion:'reduce'});
 try{
  for(const [suffix,selector] of [['','#pick'],['?v=10#joint','#jointExample'],['?v=15#books','#shelf[open] .rankTable'],
   ['?v=16#example','.verse'],['index.html?v=1&v=5&ref=share#methods','.methods'],['?v='+version,'#pick']]){
   const link=new URL(suffix,base);
   const p=await open(ctx,link.href);
   await p.locator(selector).first().waitFor();
   link.searchParams.set('v',version);
   assert.equal(p.url(),link.href);
   assert.equal(await p.evaluate(()=>window.MingStart.version),version);
   await p.close();
  }
  console.log('Verified base URL, old and duplicate versions, current version and deep links.');
 }finally{await ctx.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  await simulate(b);
  await deployed(b,process.argv[2]||'http://127.0.0.1:58637/');
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack);process.exitCode=1});
