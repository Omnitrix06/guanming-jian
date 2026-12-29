const test=require('node:test'),assert=require('node:assert/strict');
const A=require('../docs/arts'),V=require('../docs/review'),Q=require('../docs/quatrains'),G=require('../docs/engine');
const fs=require('node:fs'),path=require('node:path');
const page=name=>fs.readFileSync(path.join(__dirname,'../docs',name),'utf8');
test('题名子集覆盖全部五行，候选行均为七字，五题四向都能组联',()=>{
 const bank=Q.catalog();
 for(const line of bank)assert.match(line,/^\p{Script=Han}{7}$/u);
 assert.equal(Q.names.length,5);
 for(const [k,theme] of [...'木火土金水'].entries()){
  assert(fs.statSync(path.join(__dirname,'../docs/assets/title'+k+'.woff2')).size>0);
  for(const topic of G.topics)for(const dir of '进守缓变待')for(let i=0;i<110;i++){
   const v={theme,topic,dir,source:'zi',size:8,seed:String(7813*i+53)};
   const q=Q.compose(v),lines=q.lines.map(l=>l.line);
   assert([...q.title].every(ch=>Q.names[dir==='待'?0:k].includes(ch)));
   assert.equal(new Set(lines.map(x=>x.slice(0,2))).size,8,q.poem);
   assert.equal(new Set(lines.map(x=>x.at(-1))).size,8,q.poem);
   assert(lines.every(line=>bank.has(line)));
   assert.doesNotMatch(q.poem,/蓝图|新计|修订|undefined/);
  }
 }
});
test('相同卦象可以依干支择辞，仍然同取向，同盘同题可复现，公农历一致',()=>{
 const v={art:'mei',year:2026,month:1,day:1,hour:12,minute:0,lunar:false};
 const poem=(o)=>V.compose(A.calculate(o).charts[0],o,'事业');
 const a=poem(v),b=poem({...v,day:30});
 assert.equal(a.brief,b.brief);assert.equal(a.dir,b.dir);assert.notEqual(a.poem,b.poem);
 assert.equal(a.poem,poem(v).poem);assert.equal(a.poem,poem(G.convert(v,true)).poem);
 assert.equal(a.poem,poem({...v,occasion:{topic:'事业',caseId:0,bound:3}}).poem);
});
test('新构建保留只题诗的界面，不加载旧解读或旧词谱',()=>{
 const html=page('index.html'),kernel=page('kernel.js');
 assert.doesNotMatch(html+kernel+page('library.js'),/作白话解读|细解可按|诗句与总批|主互一进一缓，先查阻力|MingInk\b/);
 assert(kernel.includes('查看会判示例'));assert(kernel.includes('古式四句'));
 assert(kernel.includes('MingQuatrains'));assert(!kernel.includes('MingStory'));
 assert.equal(html.match(/data:font\/woff2/g)?.length,1);
});
