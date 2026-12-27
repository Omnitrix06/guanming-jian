const test=require('node:test'),assert=require('node:assert/strict');
const A=require('../docs/arts.js'),G=require('../docs/engine.js'),gloss=require('../docs/gloss.js');
const sample={year:1998,month:4,day:10,hour:9,minute:30,lunar:false};
const ask={year:2020,month:3,day:22,hour:3,minute:0,lunar:false};
const chart=(art,v={})=>A.calculate({...sample,...v,art}).charts[0];
const read=(art,v,t)=>A.read(chart(art,v),t);
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const verify=r=>{
 assert.equal(r.lines.length,4);
 assert(!/NaN|undefined|\[object Object\]/.test(JSON.stringify(r)),r.brief);
 r.lines.forEach(x=>{assert.match(x.line,/^[\p{Script=Han}]{7}$/u);assert(x.text.length>=15);assert(x.tag)});
 assert.equal(r.poem.split('\n').length,4);
 for(const t of r.tables||[])for(const a of t.rows){assert.equal(a.length,t.head.length);assert(a.every(v=>typeof v==='string'&&v!==''))}
};
test('榜单前十与十种入口一致，四柱兼容首次版本，每门五题可复算',()=>{
 assert.deepEqual(A.methods.map(x=>x.id),['zi','lu','wei','star','base','yi','liuyao','mei','dun','ren']);
 assert.deepEqual(A.read(A.calculate(sample).charts[0]),G.read(G.calculate(sample).charts[0]));
 for(const {id,ask:q} of A.methods){
  const c=chart(id,{...(q?ask:sample),yao:[7,7,7,9,8,8]});
  for(const topic of G.topics){const r=A.read(c,topic);verify(r);assert.deepEqual(A.read(c,topic),r)}
  assert.equal(new Set(G.topics.map(t=>A.read(c,t).poem)).size,5);
 }
});
test('时辰缺失、交节两盘、闰月、日期范围',()=>{
 for(const m of A.methods){
  const go=()=>A.calculate({art:m.id,...sample,hour:null,minute:null,yao:[7,7,7,7,7,7]});
  if(m.optional)verify(A.read(go().charts[0]));else assert.throws(go,/时辰/);
  for(const d of [{year:1901,month:1,day:1},{year:2099,month:12,day:31},{lunar:true,year:2023,month:-2,day:17}])verify(read(m.id,{...d,yao:[7,8,7,8,8,8]}));
 }
 const change={year:2024,month:3,day:20,hour:11,minute:6,lunar:false};
 for(const art of ['base','ren','dun']){
  const a=A.calculate({...change,art});assert.equal(a.change.name,'春分');
  assert.deepEqual(a.charts.map(x=>x.term),['惊蛰','春分']);
  assert.notEqual(A.read(a.charts[0]).brief,A.read(a.charts[1]).brief);
 }
 for(const art of ['wei','star','mei','yi'])assert.equal(A.calculate({...change,month:2,day:4,hour:16,minute:26,art,yao:[7,8,7,8,8,8]}).charts.length,1);
 assert.throws(()=>chart('yi',{yao:[1,2,3,4,5,6]}),/爻值/);
 assert.throws(()=>chart('liuyao'),/起卦/);assert.throws(()=>chart('xxx'),/门类/);
});
test('古法禄位、紫微命身宫和十四主星分布',()=>{
 assert.equal(read('lu').brief,'戊寅年 · 城头土 · 禄在巳');
 const r=read('wei');assert.equal(r.brief,'命在亥 · 身在酉 · 水二局');
 assert.deepEqual(r.tables[0].rows.map(a=>a[2]),['巨门','贪狼','太阴','紫微、天府','天机','破军','太阳','武曲','天同','七杀','天梁','廉贞、天相']);
 const data={lunar:true,year:2023,month:-2};
 assert.equal(read('wei',{...data,day:15}).brief,read('wei',{...data,month:2,day:15}).brief);
 assert.equal(read('wei',{...data,day:16}).brief,read('wei',{...data,month:3,day:16}).brief);
});
test('四余历元，日月与五星黄经，十二宫全覆盖',()=>{
 const pts=A.fourPoints({tt:0,ut:0});
 assert.deepEqual(pts.map(n=>n.toFixed(4)),['305.0445','125.0445','263.3532','189.4738']);
 const obs=read('star',{year:2000,month:1,day:1,hour:20,minute:0}).tables[0].rows;
 assert.equal(obs.length,11);
 assert(Math.abs(parseFloat(obs[0][1])-280.37)<.02);assert(Math.abs(parseFloat(obs[1][1])-223.32)<.03);
 const all=new Set();
 for(let day=1;day<=28;day++){
  const r=read('star',{...ask,day});verify(r);all.add(r.tables[0].rows[1][3]);
 }
 assert.equal(all.size,12);
});
test('64 卦、全部 4096 组动静爻，世应、纳甲与互卦',()=>{
 assert.deepEqual([...A.hexNames].sort((a,b)=>a-b),range(64,i=>i));
 assert.equal(gloss.length,64);
 const c=chart('yi',{yao:[7,7,7,7,7,7]});
 for(let x=0;x<64;x++){
   const b=A.najia(x,'甲');assert.equal(Math.abs(b.shi-b.ying),3);
   assert.equal(b.rows.length,6);
   for(let y=0;y<64;y++){
     const yao=range(6,i=>[8,9,6,7][(x>>i&1)+2*(y>>i&1)]);
     const got=A.cast(yao);
     assert.equal(got.bits,x);assert.equal(got.change,y);
     assert.equal(got.mutual,(x>>1&7)+8*(x>>2&7));
     for(const art of ['yi','liuyao'])verify(A.read({...c,art,yao}));
   }
 }
 const n=A.najia(63,'甲');
 assert.equal(n.shi,5);assert.equal(n.ying,2);assert.equal(n.palace,7);
 assert.equal(n.rows.map(v=>v.stem+v.b).join(' '),'甲子 甲寅 甲辰 壬午 壬申 壬戌');
 assert.equal(n.rows[0].beast,'青龙');
 assert.equal(read('yi',{yao:[7,7,7,9,8,8]}).brief,'大壮 → 泰 · 四爻动');
});
test('梅花观梅例，辰年十二月十七申时，泽火革初爻变咸',()=>{
 const v={lunar:true,year:2024,month:12,day:17,hour:16,minute:0};
 assert.equal(read('mei',v).brief,'革 · 互姤 · 变咸');
 assert.deepEqual(A.timeHex(chart('mei',v)),[9,8,7,7,7,8]);
});
test('春分甲子日丙寅时，大六壬重审课与时家转盘',()=>{
 const r=read('ren',ask);assert.equal(r.brief,'戌将加寅 · 戌 → 午 → 寅');
 assert.deepEqual(r.tables[0].rows,[['上神','辰','申','午','戌'],['下神','申','子','戌','甲']]);
 assert.match(r.overall,/重审/);
 const a=read('dun',ask);assert.equal(a.brief,'阳遁三局 · 天冲 · 伤门');
 assert.equal(a.tables[0].rows[7][2],'天冲');assert.equal(a.tables[0].rows[2][3],'伤门');
 assert.equal(read('ren',{...ask,year:2024,month:4,day:10}).brief,'戌将加寅 · 戌 → 午 → 寅');
});
test('跨节气、时支与甲子取样，七言、盘面与九宫排列完整',()=>{
 const terms=new Set(),ju=new Set();
 for(let i=0;i<180;i++){
  const t=new Date(Date.UTC(1993+i%19,i%12,1+(i*13)%28)),year=t.getUTCFullYear();
  const c=chart('dun',{year,month:t.getUTCMonth()+1,day:t.getUTCDate(),hour:Math.floor(i/3)%24});
  const r=A.read(c);terms.add(c.term);ju.add(r.brief.slice(0,4));
  const grid=r.tables[0].rows;
  for(const col of [1,2,3,5])assert.equal(new Set(grid.map(a=>a[col])).size,9);
  for(const art of ['dun','ren','lu','wei','mei','base'])verify(A.read({...c,art},G.topics[i%5]));
 }
 assert.equal(terms.size,24);assert.equal(ju.size,18);
});
