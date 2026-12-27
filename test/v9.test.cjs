const test=require('node:test'),assert=require('node:assert/strict');
const A=require('../docs/arts.js'),G=require('../docs/engine.js'),V=require('../docs/review.js');
const F=require('../docs/focus.js'),I=require('../docs/insights.js'),O=require('../docs/occasion.js');
const {Solar}=require('../docs/assets/lunar.js');
const birth={year:1998,month:4,day:10,hour:9,minute:30,lunar:false,sex:1,art:'zi',size:4};
const quest={year:2026,month:3,day:22,hour:10,minute:15,lunar:false},yao=[7,7,7,9,8,8];
const occasion={topic:'事业',caseId:0,bound:3};
const read=v=>V.read(A.calculate(v).charts[0],v,'事业');
const text=r=>r.lines.slice(-2).map(l=>l.text).join('/');
test('24 个节气逐分钟复核，十门交节选择和行运的年月柱一致',t=>{
 const terms=Object.values(Solar.fromYmd(2026,7,1).getLunar().getJieQiTable()).filter(x=>x.getYear()===2026);
 assert.equal(terms.length,24);
 let changed=0, switches=0;
 for(const s of terms){
  const q={year:2026,month:s.getMonth(),day:s.getDay(),hour:s.getHour(),minute:s.getMinute(),lunar:false};
  const pair=[0,1].map(qside=>read({...birth,quest:q,at:q,yao,qside}));
  if(pair[0].joint.turn)switches++;
  if(pair[0].period.monthly.code!==pair[1].period.monthly.code)changed++;
  for(const r of pair){
    const ref=r.joint.charts[r.joint.rows.findIndex(x=>x.id==='liuyao')];
    assert.equal(r.period.linked,true);
    assert.deepEqual([r.period.annual.code,r.period.monthly.code],ref.pillars.slice(0,2).map(x=>x.g+x.z));
  }
 }
 t.diagnostic('节气 '+terms.length+'，可切换 '+switches+'，换月 '+changed);
 assert(switches>=changed&&changed>0);
 const at={...quest,month:2,day:4,hour:4,minute:2};
 for(const [qside,pside,expected] of [[0,1,'乙巳己丑'],[1,0,'丙午庚寅']]){
  const a=read({...birth,at,quest:{...at},yao,qside,pside}).period;
  assert.equal(a.annual.code+a.monthly.code,expected);
  const b=read({...birth,at,quest,yao,qside,pside:1}).period;
  assert(!b.linked);assert.equal(b.annual.code+b.monthly.code,'丙午庚寅');
 }
});
test('缺时逐段试排，子初与子正分开，交节两侧没有重复或遗漏',()=>{
 for(const date of [birth,{...birth,year:2026,month:2,day:4}]){
  const v={...date,hour:null,minute:null,occasion};
  const a=G.calculate(v),rows=[];
  a.charts.forEach((c,side)=>{
   const r=V.read(c,v,'事业',side);
   const o=r.period.p.options;
   assert.equal(r.dir,o.dirs.length===1?o.dirs[0]:'待');
   assert.equal(r.occasion.detail.applied,r.dir);
   for(const item of o.rows){
    rows.push(item);
    const [hour,minute]=item.from.split(':').map(Number);
    const model=G.calculate({...v,hour,minute}).charts.at(-1);
    assert.equal(item.pillar,model.pillars[3].g+model.pillars[3].z);
    assert.equal(item.dir,V.natal(model).dir);
   }
  });
  assert.equal(rows.length,13+Number(!!a.change));
  assert.equal(rows[0].from,'00:00:00');assert.equal(rows.at(-1).until,'24:00:00');
  rows.slice(1).forEach((x,i)=>assert.equal(x.from,rows[i].until));
 }
});
test('固定求职且家中有牵挂，全年逐日核对每个输出层与缺时分歧',t=>{
 const sets=[new Set(),new Set(),new Set(),new Set(),new Set()];
 const count={};
 for(let day=1;day<=365;day++){
  const dt=new Date(Date.UTC(2001,0,day));
  const v={...birth,year:2001,month:dt.getUTCMonth()+1,day:dt.getUTCDate(),hour:12,minute:0,occasion};
  const r=read(v),d=r.occasion.detail;
  for(const line of r.lines.slice(-2))assert(line.text.includes('“'+line.line.slice(-3)+'”'));
  [r.poem,r.overall,d.verse,d.advice,text(r)].forEach((s,k)=>{assert(s&&!/undefined|NaN/.test(s));sets[k].add(s)});
  const u=read({...v,hour:null,minute:null});
  assert(u.period.p.options.rows.length>0);
  count[u.dir]=(count[u.dir]||0)+1;
  if(u.dir==='待')assert(u.period.p.options.dirs.length>1&&u.lines.every(l=>l.line.length===7));
 }
 const n=sets.map(s=>s.size);
 t.diagnostic('正诗、总批、赠言、建议、末两解 '+n.join('/')+'，缺时 '+JSON.stringify(count));
 assert(n[2]>=48&&n[3]>=10&&n[4]>=50&&count.待>0);
});
test('四个参看年份，行运三层可重现，本命正诗独立保留',()=>{
 const results=[2016,2026,2036,2046].map(year=>read({...birth,occasion,at:{...quest,year,month:5,day:15,hour:12,minute:45}}));
 assert.equal(new Set(results.map(r=>r.poem)).size,1);
 for(const title of ['大运','流年','流月']){
   const xs=results.map(r=>r.period.readings.find(x=>x.title===title));
   xs.forEach(x=>{assert.match(x.verse,/^\p{Script=Han}{7}，\p{Script=Han}{7}。$/u);assert(x.reading.includes(x.god))});
   if(title!=='流月')assert.equal(new Set(xs.map(x=>x.verse)).size,4);
 }
});
test('十门每种组合可解释，问事与六个爻值不动时，生辰组仍会改变合看',t=>{
 const dirs=[...'进守缓变'];
 for(const a of dirs)for(const b of dirs){
   const item=d=>({dir:d,a:{theme:'木'}});
   const result=I.combine(item(a),item(b));
   assert.equal(result.dir,[...'缓变守进'].find(d=>[a,b].includes(d)));
   assert(result.note);
 }
 const count={};
 for(let year=1960;year<=2005;year++){
  const r=read({...birth,year,quest,yao});
  assert.equal(r.joint.rows.length,10);
  count[r.dir]=(count[r.dir]||0)+1;
 }
 t.diagnostic('固定问事的 46 个出生年份 '+JSON.stringify(count));
 assert(Object.keys(count).length>1);
});
test('五题各四种来意逐项对读明爻，日月冲合改变分题提示，不改正诗',()=>{
 const v={...quest,art:'liuyao',yao};
 const c=A.calculate(v).charts[0];
 let all=0;
 for(const topic of G.topics){
  const original=V.read(c,v,topic);
  O.prompts[topic][1].forEach((scene,caseId)=>{
   const r=V.read(c,{...v,occasion:{topic,caseId,bound:0}},topic);
   assert.equal(r.poem,original.poem);assert.equal(r.dir,original.dir);
   const detail=r.occasion.detail;
   assert.match(detail.kin,/明爻|本卦见/);
   assert.equal(detail.applied,F.analyse(c,topic,caseId,r.dir).pick);all++;
  });
 }
 assert.equal(all,20);
 const model={...c,yao:[7,7,7,7,7,7],pillars:undefined,m:null};
 const first=F.analyse(model,'综合',2,'进');
 const z=first.rows[0].text[2],opposite=G.branches[(G.branches.indexOf(z)+6)%12];
 assert(G.branches.includes(z));assert.equal(first.pick,'进');
 assert.equal(F.analyse({...model,m:opposite},'综合',2,'进').pick,'缓');
 assert.equal(F.analyse({...model,m:opposite,pillars:[{},{},{z}]},'综合',2,'进').pick,'变');
});
test('旁参中禄命、七政均参与修正，优先保留主互进缓分歧',()=>{
 const list=V.all({...birth,quest,yao},'综合').rows.map(r=>({...r,dir:['lu','star','base'].includes(r.id)?'进':'守'}));
 const a=V.compare(list,'综合');
 assert(a.birth.revise);assert.equal(a.birth.dir,'变');assert.equal(a.dir,'变');
 for(const id of ['lu','star']){
  const b=V.compare(list.map(r=>r.id===id?{...r,dir:'守'}:r),'综合');
  assert(!b.birth.revise);assert.equal(b.birth.dir,'守');
 }
 const c=V.compare(list.map(r=>({...r,dir:r.id==='zi'?'进':r.id==='wei'?'缓':'守'})),'综合');
 assert(c.birth.conflict);assert(!c.birth.revise);assert.equal(c.dir,'缓');
});
