const test=require('node:test'),assert=require('node:assert/strict');
const A=require('../docs/arts.js'),V=require('../docs/review.js'),F=require('../docs/focus.js');
const birth={year:1998,month:4,day:10,hour:9,minute:30,lunar:false,art:'zi'};
const q={year:2026,month:2,day:4,hour:4,minute:2,lunar:false};
const at={year:2026,month:3,day:22,hour:10,minute:15,lunar:false};
const yao=[7,7,7,9,8,8],occasion={topic:'事业',caseId:0,bound:3};
const read=(v,side=0)=>V.read(A.calculate(v).charts[side],v,'事业',side);

test('出生前仅有历法干支，缺时同日也不推测先后',()=>{
 for(const sex of [null,0,1]){
  for(const hour of [null,9]){
   const v={...birth,sex,hour,minute:hour===null?null:30,at:{...birth,minute:29}};
   const p=read(v).period;
   assert(p.calendarOnly&&p.annual.code&&p.monthly.code);
   assert(!p.readings&&!p.thread&&!p.decade&&!p.annual.meaning&&!p.monthly.note);
   const earlier=read({...v,at:{...at,year:1990}}).period;
   assert(earlier.calendarOnly&&!earlier.readings);
   assert(read({...v,at}).period.readings.length>=2);
  }
  assert(read({...birth,sex,at:birth}).period.readings.length>=2);
 }
});
test('出生、问事在同一交节分钟，交后出生不能配交前问事',()=>{
 const item={...birth,...q,at:q,quest:q,yao};
 assert.throws(()=>read({...item,qside:0},1),/问事不可早于出生/);
 for(const side of [0,1]){
  const r=read({...item,qside:1},side);
  assert.equal(r.period.annual.code,'丙午');
  assert(!r.period.calendarOnly);
 }
 const early=read({...birth,...q,at:q,pside:0},1);
 assert(early.period.calendarOnly&&!early.period.readings);
 assert.throws(()=>V.all({...birth,quest:{...q,year:1990},yao}),/问事不可早于出生/);
});
test('明爻与另参世应分列，不漏动爻，世应与妻财重叠时只列一次',()=>{
 const model=A.calculate({...at,art:'liuyao',yao:[8,8,8,8,8,6]}).charts[0];
 const split=F.analyse(model,'财运',3,'守');
 assert.match(split.text,/上爻酉金（动）世/);assert.match(split.text,/三爻卯木（静）应/);
 assert.doesNotMatch(split.text,/皆静/);assert.equal(split.pick,'变');
 const standalone=F.analyse(model,'财运',1,'守');
 assert.equal(standalone.pick,'守');assert.match(standalone.text,/所参各爻静/);
 for(let k=0;k<4096;k++){
  const bits=Array.from({length:6},(_,i)=>6+((k>>2*i)&3));
  const a=F.analyse({...model,yao:bits},'财运',3,'进');
  const all=[...a.rows,...a.secondary];
  assert.equal(all.length,new Set(all.map(r=>r.i)).size);
  assert.deepEqual(all.map(x=>x.mark).filter(Boolean).sort(),['世','应']);
  if(!a.rows.length)assert.equal(a.pick,'待');
 }
});
test('五行节令遇估算候界并列两候，整年逐日核对',t=>{
 let count=0;
 for(let i=1;i<=365;i++){
  const d=new Date(Date.UTC(2026,0,i)),x={...at,art:'base',month:d.getUTCMonth()+1,day:d.getUTCDate(),hour:null,minute:null};
  const a=A.calculate(x);
  if(a.change)continue;
  const b=A.calculate({...x,hour:23,minute:59}).charts.at(-1);
  const c=a.charts[0];
  if(b.hou===c.hou)continue;
  count++;
  const r=read(x);
  assert.equal(c.houEnd,b.hou);
  assert.equal(r.tables[0].rows.filter(z=>z[2]==='可能').length,2);
  assert.match(r.overall,/两候并列/);
  assert.match(r.raw.overall,/均有可能/);
  assert(!/undefined|NaN/.test(JSON.stringify(r)));
 }
 assert(count>=40);t.diagnostic('当日跨估算候界 '+count+' 天');
});
test('待时建议仅按共同线索或分列的可能性拟写，固定自述仍能解释差别',t=>{
 let total=0;const suggestions=new Set();
 for(let day=1;day<=365;day++){
   const d=new Date(Date.UTC(2001,0,day)),v={...birth,year:2001,month:d.getUTCMonth()+1,day:d.getUTCDate(),hour:null,minute:null,occasion};
   const r=read(v);if(r.dir!=='待')continue;
   const o=r.period.p.options,detail=r.occasion.detail;
   assert.match(detail.bridge,/暂不定向/);assert.equal(detail.applied,'待');
   const gods=new Set(o.rows.map(x=>x.god));
   if(gods.size===1)assert(detail.advice.includes(o.rows[0].god));
   else assert.match(detail.advice,/时柱未定/);
   assert(r.lines.every(l=>l.line.length===7));suggestions.add(detail.advice);total++;
 }
 t.diagnostic('缺时且有分歧 '+total+'，不同建议 '+suggestions.size);
 assert(total>0&&suggestions.size>10);
});
test('大运与流月同干支时按层次落笔，逐层可复现',()=>{
 const x={...birth,year:2001,month:1,day:1,hour:12,minute:0,sex:1,at};
 const p=read(x).period;
 assert.equal(p.decade.code,p.monthly.code);
 assert.equal(new Set(p.readings.map(r=>r.verse)).size,3);
 assert.deepEqual(read(x).period,p);
 for(const r of p.readings)assert.match(r.verse,/^\p{Script=Han}{7}，\p{Script=Han}{7}。$/u);
});
test('会判合看方向稳定，分题建议能指出生辰侧差别',t=>{
 const advice=new Set(),balance={};
 for(let year=1960;year<=2005;year++){
   const v={...birth,year,quest:at,at,yao,occasion};
   const r=read(v);balance[r.dir]=(balance[r.dir]||0)+1;
   advice.add(r.occasion.detail.advice);
   assert.equal(r.dir,r.joint.dir);
 }
 assert(advice.size>3);
 t.diagnostic('46 组十门问事 '+JSON.stringify(balance)+'，不同建议 '+advice.size);
});
