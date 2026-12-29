const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const A=require('../docs/arts'),V=require('../docs/review'),G=require('../docs/engine');
test('只题诗在十门、五题、两种篇幅保留正诗、赠联和行运诗，不调用旧版释文',()=>{
 const birth={year:1998,month:4,day:10,hour:9,minute:30,lunar:false};
 const at={year:2026,month:3,day:22,hour:10,minute:15,lunar:false};
 const yao=[7,7,7,9,8,8];
 for(const m of [...A.methods,{id:'joint'}])for(const topic of G.topics)for(const size of [4,8]){
  const v={...(m.ask?at:birth),art:m.id==='joint'?'zi':m.id,at,yao,size,sex:1,
   ...(m.id==='joint'?{quest:at}:{}),occasion:{topic,caseId:0,bound:3}};
  const chart=A.calculate(v).charts[0],now=V.compose(chart,v,topic),old=V.read(chart,v,topic);
  assert.equal(now.talk,undefined);
  assert.equal(now.poem,old.poem);
  assert.equal(now.occasion.detail.verse,old.occasion.detail.verse);
  assert.deepEqual(now.period?.readings?.map(x=>x.verse),old.period?.readings?.map(x=>x.verse));
  assert.equal(now.lines.length,size);
  assert(now.lines.every(s=>!s.gloss&&!s.example));
 }
});
test('首页和按需脚本都不包含旧版逐句读本和解签面板',()=>{
 for(const file of ['index.html','kernel.js']){
  const body=fs.readFileSync(path.join(__dirname,'../docs',file),'utf8');
  assert.doesNotMatch(body,/MingReading|MingStory|逐句细解|道长解签|请道长细解|道长解笺/);
 }
});
