const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('../docs/engine.js');
const B = require('../docs/verses.js');
const {Solar} = require('../docs/assets/lunar.js');
const input=(year=2000,month=1,day=1,hour=12,minute=0,lunar=false)=>({year,month,day,hour,minute,lunar});
const chart=(...args)=>G.calculate(input(...args)).charts[0];

test('历法库已知用例与晚子时分界',()=>{
  assert.equal(chart(2005,12,23,8,37).codes,'乙酉 戊子 辛巳 壬辰');
  assert.equal(chart(1988,2,15,22,30).codes,'戊辰 甲寅 庚子 丁亥');
  assert.equal(chart(1988,2,15,23,30).codes,'戊辰 甲寅 庚子 戊子');
  assert.equal(chart(1988,2,16,0,30).codes,'戊辰 甲寅 辛丑 戊子');
});
test('2024 年立春与春节分开；立春交节所在分钟给两种结果',()=>{
  // 香港天文台 2024 年 2 月月历列立春为 16:27。秒数是库的计算值。
  const v=G.calculate(input(2024,2,4,16,27));
  assert.equal(v.change.name,'立春');
  assert.deepEqual(v.charts.map(c=>c.codes),['癸卯 乙丑 戊戌 庚申','甲辰 丙寅 戊戌 庚申']);
  assert.equal(chart(2024,2,4,16,26).codes,v.charts[0].codes);
  assert.equal(chart(2024,2,4,16,28).codes,v.charts[1].codes);
  assert.equal(chart(2024,2,10).codes,'甲辰 丙寅 甲辰 庚午');
  assert.equal(chart(2024,2,10).lunar,'2024年正月初一');
});
test('时辰不详只排三柱，交节日不默认午时',()=>{
  const v=G.calculate(input(2024,2,4,null,null));
  assert.equal(v.charts.length,2);
  for (const c of v.charts) {
    assert.equal(c.pillars.length,3);
    assert.equal(c.other,1);
    assert.equal(Object.values(c.tally).reduce((a,b)=>a+b),6);
    assert.match(G.read(c).lines[3].why,/时辰不详/);
  }
  assert.equal(G.calculate(input(2024,2,6,null,null)).charts.length,1);
});
test('闰月与日期互转、边界日期',()=>{
  const one=input(2023,-2,1,9,25,true);
  const v=input(2023,3,22,9,25);
  assert.deepEqual(G.convert(one,false),v);
  assert.deepEqual(G.convert(v,true),one);
  assert.deepEqual(G.calculate(one).charts,G.calculate(v).charts);
  for(const d of [input(1901,1,1),input(2099,12,31),input(2000,2,29)]) {
    const back=G.convert(d,true);
    assert.deepEqual(G.convert(back,false),d);
    assert.ok(G.calculate(back).charts[0].codes);
  }
});
test('错误生辰不会自动溢出',()=>{
  for(const v of [input(1900),input(2024,13),input(2023,2,29),input(2023,-2,30,12,0,true),input(2024,-2,1,12,0,true),input(2000,1,1,24),input(2000,1,1,0,60)])assert.throws(()=>G.calculate(v));
});
test('全十干一百种生克阴阳关系，独立核对历法库',()=>{
  const seen=new Set();
  for(let i=1;i<=10;i++)for(let h=0;h<20;h+=2){
    const e=Solar.fromYmdHms(2025,1,i,h,0,0).getLunar().getEightChar();
    const a=e.getDayGan(),b=e.getTimeGan();
    assert.equal(G.relation(a,b).god,e.getTimeShiShenGan());
    seen.add(a+b);
  }
  assert.equal(seen.size,100);
});
test('合冲全表、残缺三合、并见时的取句顺序',()=>{
  for(const id of Object.keys(B.links))assert.equal(G.links([...id])[0].id,id);
  assert.deepEqual(G.links(['申','申','辰']),[]);
  assert.deepEqual(G.links(['寅','辰','亥','巳']).map(x=>x.id),['巳亥','寅亥']);
  assert.equal(G.links(['申','子','辰','酉'])[0].id,'申子辰');
});
test('七言句库及二十五种合读均完整',()=>{
  const lines=[];
  for(const [key,pos,n] of [['stems',0,10],['seasons',1,20],['links',0,16],['places',1,12],['endings',0,10]]){
    assert.equal(Object.keys(B[key]).length,n);
    for(const r of Object.values(B[key])){
      if(key==='endings')assert.equal(r.length,10);
      for(let k=pos;k<r.length;k+=2){lines.push(r[k]);assert.match(r[k],/^[一-鿿]{7}$/u);assert.ok(r[k+1].length>10)}
    }
  }
  assert.equal(new Set(lines).size,108);
  assert.equal(new Set(Object.values(B.overall).flat()).size,25);
});
test('覆盖 20 个季节意象及 10 种十神，五类所问均可复算并溯源',()=>{
  const scenarios=new Set(),gods=new Set(),overviews=new Set();
  for(let m=1;m<=12;m++)for(let d=1;d<=28;d++){
    const c=chart(2008,m,d,(d*m)%24,30);
    scenarios.add(c.season+c.elem);
    gods.add(c.god);
    const readings=G.topics.map(t=>G.read(c,t));
    assert.equal(new Set(readings.map(r=>r.lines[3].line)).size,5);
    assert.equal(new Set(readings.map(r=>r.lines.slice(0,3).map(x=>x.line).join())).size,1);
    assert.deepEqual(G.read(c),readings[0]);
    overviews.add(readings[0].overall);
    for(const r of readings){
      assert.ok(r.overall && r.overviewRule);
      for(const line of r.lines){
        assert.equal(line.line.length,7);
        assert.ok(line.refs.every(id=>G.refs[id][1].startsWith('https:')));
        assert.doesNotMatch(line.text+line.why,/undefined|NaN/);
      }
    }
  }
  assert.equal(scenarios.size,20);
  assert.equal(gods.size,10);
  assert.equal(overviews.size,25);
});
