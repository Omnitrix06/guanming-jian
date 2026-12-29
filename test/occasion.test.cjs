'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const E=require('../docs/evidence.js'),C=require('../docs/catalog.js'),G=require('../docs/engine.js');
const A=require('../docs/arts.js'),V=require('../docs/review.js'),O=require('../docs/occasion.js');
const at={year:2026,month:3,day:22,hour:10,minute:15,lunar:false};
const v={year:1998,month:4,day:10,hour:9,minute:30,lunar:false,art:'zi',yao:[7,7,7,9,8,8],sex:1,at};
function read(data,topic,occasion){
 const input={...data,occasion};
 return V.read(A.calculate(input).charts[0],input,topic);
}
test('六十种书逐条列明取舍，参照书目有传本链接',()=>{
 assert.deepEqual(Object.keys(E.policy).sort(),Object.keys(C.byId).sort());
 assert.deepEqual(Object.keys(E.artBooks),A.methods.map(x=>x.id));
 for(const b of C.books){
  const e=E.book(b.code);
  assert.ok(e.decision.length>10&&e.role&&e.links.length);
  for(const [label,href] of e.links){assert(label);assert.equal(new URL(href).protocol,'https:')}
 }
 assert(E.book('san').links.some(a=>a[1].includes('卷06')));
 assert(E.book('meihua').links.some(a=>a[1].includes('遺論')));
});
test('十门 × 五题 × 两种篇幅，四个来意逐个复算，同盘同诗，字面不变，举例与收句因事而解',()=>{
 for(const m of A.methods)for(const topic of G.topics)for(const size of [4,8]){
  const data={...v,...(m.ask?at:{}),art:m.id,size};
  const a=read(data,topic),effects=new Set();
  assert(!a.occasion.detail);
  for(let caseId=0;caseId<4;caseId++){
   const opt={topic,caseId,bound:1};
   const b=read(data,topic,opt);
   assert.deepEqual(b,read(data,topic,structuredClone(opt)));
   for(const k of ['poem','title','main','dir','overall','period','raw'])assert.deepEqual(b[k],a[k]);
   // 解意可随来意变化，逐句白话、句位和原文必须全部一致。
   const baseLines=r=>r.lines.map(({gloss,line,tag,slot})=>({gloss,line,tag,slot}));
   assert.deepEqual(baseLines(a),baseLines(b));
   assert.notEqual(b.lines.at(-1).text,a.lines.at(-1).text);
   assert.equal(b.lines.at(-1).slot,7);
   for(const book of O.citations(b))assert(E.book(book).decision);
   assert.doesNotMatch(JSON.stringify(b.occasion),/undefined|NaN|<script/i);
   effects.add(b.occasion.detail.verse);
  }
  assert.equal(effects.size,4);
 }
});
test('二十种来意与七种选项逐一校验，赠句均为七字，切题或无效输入时留白',()=>{
 let n=0;
 for(const topic of G.topics)for(let caseId=0;caseId<4;caseId++)for(let bound=0;bound<O.bounds.length;bound++){
  const r=read(v,topic,{topic,caseId,bound}),d=r.occasion.detail;
  assert.match(d.verse,/^\p{Script=Han}{7}，\p{Script=Han}{7}。$/u);
  assert.equal(d.labels.length,bound?2:1);assert(d.advice&&d.closing.every(Boolean));n++;
 }
 assert.equal(n,140);
 for(const x of [{topic:'事业',caseId:1,bound:1},{topic:'综合',caseId:9,bound:0},{topic:'综合',caseId:2,bound:'<img>'},null]){
  assert.deepEqual(read(v,'综合',x),read(v,'综合'));
 }
});
test('同一张六爻盘按所问参看六亲，动静逐爻核对，不捏造伏神',()=>{
 const setup=[['事业',0,'官鬼'],['事业',1,'官鬼'],['财运',1,'妻财'],['学业',3,'父母']];
 let absent=0;
 for(let n=0;n<4096;n++){
  const yao=Array.from({length:6},(_,k)=>6+(n>>2*k&3));
  const c={dm:'甲',yao},cast=A.cast(yao),rows=A.najia(cast.bits,c.dm).rows;
  for(const [topic,i,kin] of setup){
   const note=O.focus(c,topic,i);
   assert(note.includes(kin));
   if(!rows.some(r=>r.kin===kin)){assert.match(note,/明爻未见/);absent++}
   rows.forEach((r,k)=>{const label='初二三四五上'[k]+'爻'+r.b+r.e+'（'+(cast.moves.includes(k)?'动':'静')+'）';assert.equal(note.includes(label),r.kin===kin)});
  }
 }
 assert(absent>0);
});
test('会判保持主参和分歧，旁参只作补充，生时空缺不指定喜用',()=>{
 for(const topic of G.topics){
  const input={...v,quest:at},raw=read(input,topic),other=read(input,topic,{topic,caseId:1,bound:1});
  assert.deepEqual(raw.joint,other.joint);assert.equal(raw.poem,other.poem);
  assert.equal(other.occasion.methods.length,4);
 }
 const r=read({...v,hour:null,minute:null},'综合');
 assert.deepEqual(r.period.p.consider,[]);assert.equal(r.period.p.level,'三柱暂参');assert.match(r.occasion.notice,/生时未详/);
});
