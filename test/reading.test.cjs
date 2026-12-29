const test=require('node:test'),assert=require('node:assert/strict');
const Ink=require('../docs/ink'),Story=require('../docs/story'),A=require('../docs/arts'),G=require('../docs/engine'),V=require('../docs/review');
const born={year:1998,month:4,day:10,hour:9,minute:30,lunar:false,art:'zi'};
const read=(v,t)=>V.read(A.calculate(v).charts[0],v,t);
function sample(topic,caseId,bound=3){
 return read({...born,occasion:{topic,caseId,bound}},topic);
}
test('同一首灯花诗，释字和故事各司其职，求职、开店与家中牵挂对应到实处',()=>{
 const work=sample('事业',0),shop=sample('事业',3),plain=sample('事业',0,0);
 assert.equal(work.poem,shop.poem);
 for(const [i,s] of work.lines.entries()){
  assert.equal(s.gloss,shop.lines[i].gloss);
  assert(!s.gloss.includes('求职')&&!s.gloss.includes('店里'));
 }
 const [start,next,third,last]=work.lines;
 assert.match(start.gloss,/帘边/);assert.match(start.example,/应聘/);
 assert.match(next.gloss,/烛芯.*回廊/);assert.match(next.text,/移灯.*拐角/);
 assert.match(next.example,/头一个月/);assert.match(shop.lines[1].example,/客人.*买下/);
 assert.match(third.gloss,/修订/);assert.match(last.text,/陪家人吃晚饭/);
 assert(!plain.lines.at(-1).text.includes('家中有牵挂'));
 const other=sample('学业',0);
 assert.match(other.lines[0].line,/随风转/);assert.match(other.lines[1].text,/随风偏/);
 assert(!other.lines[1].text.includes('移灯'));
});
test('逐句解释箨、送邻坊、逢沙阻，不能套用相邻词条或混用其他分题',()=>{
 const verse=(theme,topic,dir,caseId,slot,end)=>{
  for(let i=0;i<300;i++){
   const poem=Ink.compose({theme,topic,dir,size:8,seed:String(i*21131)});
   if(!poem.lines[slot].line.endsWith(end))continue;
   const detail={code:{caseId,bound:0},applied:dir};
   return Story.interpret({...poem,theme,topic,dir,occasion:{detail}},{}).lines[slot];
  }
  assert.fail('没有找到'+end);
 };
 assert.match(verse('木','综合','守',1,2,'披青箨').gloss,/竹笋的壳/);
 assert.match(verse('土','财运','缓',1,2,'逢沙阻').example,/材料.*验收.*汇出/);
 const to=verse('土','财运','变',0,7,'送邻坊');
 assert.match(to.text,/交给了谁/);assert(!to.text.includes('下个月'));
});
test('五类来意共 160 组收句，所用词义和例子均有着落，八句不重复同一个例子',()=>{
 const endings=new Set();
 for(const topic of G.topics)for(const dir of Ink.mood)for(let caseId=0;caseId<4;caseId++){
  const variants=new Set();
  for(let i=1;i<=90&&variants.size<2;i++){
   const theme='木火土金水'[i%5];
   const poem=Ink.compose({theme,topic,dir,size:8,seed:'验句'+(i*33581)});
   const detail={code:{caseId,bound:0},applied:dir};
   const {lines}=Story.interpret({...poem,topic,dir,theme,occasion:{detail}},{});
   const tips=lines.map(s=>s.example).filter(Boolean);
   assert.equal(new Set(tips).size,tips.length);
   for(const s of lines){
    assert(s.gloss&&s.text&&s.gloss!==s.text);
    assert(!/undefined|NaN|[~@]/.test(s.gloss+s.text+s.example),s.line);
   }
   variants.add(lines.at(-1).variant);
   endings.add(lines.at(-1).text);
  }
  assert.equal(variants.size,2);
 }
 assert.equal(endings.size,160);
});
test('缺时有分歧的留白笺，十二月令有具体时景，诗和解读均保留不确定性',()=>{
 const months=new Set();
 for(let month=1;month<=12;month++)for(let day=1;day<=28;day++){
  const v={...born,month,day,hour:null,minute:null,size:8};
  const r=read(v,'事业');
  if(r.dir!=='待')continue;
  assert(r.lines[1].gloss.split('。')[1].length>=5);
  assert(r.lines.every(s=>s.gloss&&s.text));
  assert.match(r.lines[3].text,/生时/);
  months.add(r.lines[1].line.slice(0,2));
  if(months.size===12)break;
 }
 assert.equal(months.size,12);
});
