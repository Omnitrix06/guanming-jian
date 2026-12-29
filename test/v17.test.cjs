const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'../docs',f),'utf8');
const current=Number(read('latest.txt').trim());
test('首页与在线版本号一致，按需加载的脚本都有独立缓存标记',()=>{
 const html=read('index.html');
 const config=JSON.parse(html.match(/window\.MingStart=(\{.*?\});/)[1]);
 assert.equal(config.version,current);
 assert(html.includes('latest.txt'));
 for(const name of ['calendar','library','kernel','assets/astronomy','assets/ren','license']){
  const target=new URL(config.urls[name],'https://example.org/');
  assert.equal(target.pathname,'/'+name+'.js');
  assert.match(target.search,/^\?v=\d+$/);
 }
});
async function launch(requested,reply,transferSize=0){
 const changes=[],checks=[];
 const location={href:'https://example.org/app/?v='+requested+'&from=home#joint',replace:url=>changes.push(url)};
 const history={replaceState(_state,_title,url){location.href=url.href}};
 const win={MingStart:{version:current}};
 const fetch=async file=>{
  checks.push(file);
  if(reply==null)throw Error('offline');
  return {ok:true,text:async()=>reply};
 };
 vm.runInNewContext(read('upgrade.js'),{window:win,location,history,document:{readyState:'interactive'},
  performance:{getEntriesByType:()=>[{transferSize}]},fetch,URL,AbortController,setTimeout,clearTimeout,
  addEventListener(){},removeEventListener(){}});
 const show=await win.MingStart.ready;
 return {show,checks,changes,url:location.href};
}
test('新版首页直接修正地址，已缓存的旧页面只换版一次',async()=>{
 const link=v=>'https://example.org/app/?v='+v+'&from=home#joint';
 assert.deepEqual(await launch(10,null,60000),{show:true,checks:[],changes:[],url:link(current)});
 assert.deepEqual(await launch(10,String(current+1)),{show:false,checks:['latest.txt'],changes:[link(current+1)],url:link(current)});
});
test('离线、旧标记、异常响应和服务器暂未同步时都能继续使用，不循环刷新',async()=>{
 for(const [requested,reply] of [[10,null],[10,String(current-1)],[10,'https://example.org'],[10,'42.5'],[current+1,String(current+1)]]){
  const result=await launch(requested,reply);
  assert.equal(result.show,true);assert.deepEqual(result.changes,[]);
 }
});
