const {test}=require('node:test');
const assert=require('node:assert/strict');
const C=require('../docs/catalog.js'),G=require('../docs/engine.js');
test('书目和六条阅读路线的标识、名次和链接完整',()=>{
  assert.equal(C.schools.length,15);
  assert.equal(C.books.length,60);
  assert.equal(Object.keys(C.byId).length,60);
  assert.equal(new Set(C.books.map(b=>b.title)).size,60);
  for(const [i,s] of C.schools.entries()){
    assert.equal(s.rank,i+1);
    assert.ok(s.books.length>=3);
    for(const [j,b] of s.books.entries()){
      assert.equal(b.rank,j+1);
      assert.equal(b.school,s.id);
      assert.ok(b.credit&&b.note&&b.sources.length>0);
      for(const [type,url] of b.sources){
        assert.equal(new URL(url).protocol,'https:');
        assert.ok(type);
      }
    }
  }
  assert.equal(C.routes.length,6);
  for(const [,,ids] of C.routes){
    assert.equal(new Set(ids).size,3);
    for(const id of ids)assert.ok(C.byId[id]);
  }
});
test('对读按盘定位，区分月支、日主和日柱纳音',()=>{
  const c=G.calculate({year:1998,month:4,day:10,hour:9,minute:30,lunar:false}).charts[0];
  const r=G.read(c);
  assert.equal(c.pillars[2].nayin,'屋上土');
  assert.match(r.readings[0].text,/戊也见于年干/);
  assert.match(r.readings[1].text,/三春丁火/);
  assert.match(r.readings[2].text,/日主属火/);
  assert.equal(r.poem,'书窗一点灯如豆，\n轻掩春帘护寸光。\n舟逢逆浪宜收棹，\n独坐听松意自长。');
});
test('十干四季、十二节、六十甲子、十种书的引用均能解析',()=>{
  const matches=new Set(),terms=new Set(),combos=new Set(),books=new Set();
  for(let month=1;month<=12;month++)for(let day=1;day<=28;day++){
    for(const hour of [null,9]){
      const result=G.calculate({year:2024,month,day,hour,minute:0,lunar:false});
      for(const c of result.charts){
        const r=G.read(c);
        const ids=[...r.lines,...r.readings].flatMap(x=>x.refs);
        assert.ok(c.pillars.every(p=>p.nayin&&p.nayin.length===3));
        combos.add(c.pillars[2].g+c.pillars[2].z);
        for(const id of ids){
          assert.ok(G.refs[id],id);
          const [title,url]=G.refs[id];
          assert.ok(new URL(url).hostname);
          books.add(title.split('》')[0].slice(1));
        }
        matches.add(r.readings[1].refs[1]);
        terms.add(r.readings[1].refs[0]);
        assert.doesNotMatch(JSON.stringify(r.readings),/undefined|NaN/);
      }
    }
  }
  assert.equal(matches.size,40);assert.equal(terms.size,12);assert.equal(combos.size,60);
  assert.equal(Object.keys(C.used).length,10);
  assert.deepEqual([...books].sort(),Object.keys(C.used).map(id=>C.byId[id].title).sort());
});
test('交节前后重新定位月令和章节',()=>{
  const r=G.calculate({year:2024,month:2,day:4,hour:null,minute:null,lunar:false});
  assert.deepEqual(r.charts.map(c=>G.read(c).readings[1].refs),[['小寒','三冬戊土'],['立春','三春戊土']]);
});
