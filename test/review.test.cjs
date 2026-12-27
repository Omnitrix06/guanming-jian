const test=require('node:test'),assert=require('node:assert/strict');
const G=require('../docs/engine.js'),A=require('../docs/arts.js'),V=require('../docs/review.js'),Ink=require('../docs/ink.js');
const yi=require('../docs/yi-notes.js'),gloss=require('../docs/gloss.js');
const born={year:1990,month:5,day:17,hour:10,minute:30,lunar:false},at={year:2026,month:3,day:22,hour:12,minute:0,lunar:false};
const v={...born,art:'zi',at,sex:1,quest:at,yao:[7,7,7,9,8,8]};
const chart=u=>A.calculate(u).charts[0];
const lines=Ink.catalog();
test('V4 词谱去重，七言，64 卦原序和十门出处',()=>{
 assert.equal(lines.size,5120);
 for(const x of lines)assert.match(x,/^\p{Script=Han}{7}$/u);
 assert.deepEqual(yi.map(v=>v[0]),gloss.map(v=>v[0]));
 for(const row of yi){assert('进守缓变'.includes(row[1]));assert(row[2]&&row[3])}
 for(const m of A.methods)for(const [name,url] of V.refs[m.id]){assert(name);assert.equal(new URL(url).protocol,'https:')}
});
test('全十门均可独立推演，长短笺共享同一判读，重复不变',()=>{
 for(const {id} of A.methods)for(const topic of G.topics){
  const data={...v,art:id,quest:null};
  const c=chart(data),r=V.read(c,data,topic),s=V.read(c,{...data,size:8},topic);
  assert.equal(r.dir,s.dir);assert.equal(r.overall,s.overall);
  assert.equal(r.lines.length,4);assert.equal(s.lines.length,8);
  assert.equal(r.poem,V.read(c,data,topic).poem);
  assert(s.lines.every(l=>lines.has(l.line)&&l.text.length>5));
  assert(!/undefined|NaN/.test(JSON.stringify(s)));
 }
});
test('会判分组、分歧保留、共用爻值，时间变更不污染另一组',()=>{
 const r=V.all(v);
 assert.equal(r.rows.length,10);
 assert.deepEqual(r.charts[5].yao,r.charts[6].yao);
 assert.equal(r.charts[0].solar,'1990-05-17');assert.equal(r.charts[9].solar,'2026-03-22');
 const s=V.all({...v,quest:{...at,month:8}});
 assert.deepEqual(s.rows.slice(0,5),r.rows.slice(0,5));
 assert.notDeepEqual(s.rows.slice(5),r.rows.slice(5));
 assert.throws(()=>V.all({...v,yao:null}));assert.throws(()=>V.all({...v,hour:null}));
 const mixed=r.rows.map(t=>({...t,dir:t.id==='mei'?'缓':'进'}));
 const z=V.compare(mixed,'综合');assert(z.ask.conflict);assert.equal(z.dir,'缓');assert.equal(z.birth.dir,'进');assert(!z.agree);
 assert.equal(V.compare(mixed,'事业').ask.a.id,'dun');
 assert.equal(V.compare(mixed,'姻缘').birth.a.id,'wei');
});
test('顺逆与节月边界，交运日之前与之后',()=>{
 const c=chart(born),a=V.addPeriod(v,c),b=V.addPeriod({...v,sex:0},c);
 assert.equal(a.steps[0].stamp,'1996-12-28 18:30:00');
 assert.equal(a.steps[0].code,'壬午');assert.equal(b.steps[0].stamp,'1994-02-27 00:30:00');
 assert.equal(b.steps[0].code,'庚辰');
 const dt={year:1996,month:12,day:28,hour:18,minute:30,lunar:false};
 assert.equal(V.addPeriod({...v,at:{...dt,minute:29}},c).decade,undefined);
 assert.equal(V.addPeriod({...v,at:dt},c).decade.code,'壬午');
 const before={year:2026,month:2,day:4,hour:4,minute:2,lunar:false};
 const w=V.addPeriod({...v,at:before},c),x=V.addPeriod({...v,at:{...before,minute:3}},c);
 assert.equal(w.annual.code,'乙巳');assert.equal(x.annual.code,'丙午');assert.equal(x.monthly.code,'庚寅');
 for(const u of [{...v,hour:null},{...v,sex:null}])assert.equal(V.addPeriod(u,chart(u)).steps.length,0);
});
test('4,096 组爻值的动静卦和六爻判读可回溯',()=>{
 const c=chart({...v,art:'yi'});
 for(let i=0;i<4096;i++){
  const yao=Array.from({length:6},(_,k)=>6+(i>>2*k&3));
  const r=V.judge({...c,yao},'综合'),n=V.judge({...c,art:'liuyao',yao},'综合');
  assert.equal(r.dir,yi[A.hexNames.indexOf(A.cast(yao).change)][1]);
  assert(V.label[n.dir]);assert(n.limit.length>4);
 }
});
test('跨时段会判分别取交节两侧，不知时辰仍能读单门',()=>{
 const d={year:2024,month:3,day:20,hour:11,minute:6,lunar:false};
 const left=V.all({...v,quest:d}),right=V.all({...v,quest:d},'综合',0,1);
 assert.equal(left.turn.name,'春分');assert.equal(left.charts[9].qi,'雨水');assert.equal(right.charts[9].qi,'春分');
 for(const art of ['zi','base','lu']){
  const u={...born,art,hour:null,minute:null,at};
  assert(V.read(chart(u),u).poem);
 }
});
test('闰月和日期边界的十门四向与诗句',()=>{
 for(const [year,month,day] of [[1901,1,1],[2099,12,31],[2023,3,22],[2024,2,4]]){
  const t={...born,year,month,day};
  for(let k=0;k<12;k++){
   const u={...v,...t,hour:k*2,quest:{...t,hour:k*2},at:t,size:8};
   const r=V.read(chart(u),u,G.topics[k%5]);
   assert.equal(r.lines.length,8);
   assert(r.joint.rows.every(x=>V.label[x.dir]&&'木火土金水'.includes(x.theme)));
   assert.doesNotMatch(JSON.stringify(r),/undefined|NaN/);
  }
 }
});
