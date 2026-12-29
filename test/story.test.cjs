const test=require('node:test'),assert=require('node:assert/strict');
const Ink=require('../docs/ink'),Story=require('../docs/story'),V=require('../docs/review'),G=require('../docs/engine'),A=require('../docs/arts');
const birth={year:1998,month:4,day:10,hour:9,minute:30,lunar:false,art:'zi'};
const quest={year:2026,month:3,day:22,hour:10,minute:15,lunar:false};
const yao=[7,7,7,9,8,8];
const read=(v,topic='事业',occasion=null)=>V.read(A.calculate(v).charts[0],{...v,occasion},topic);
test('五种景物与五题的逐句说解覆盖词谱，点出的字确在原诗中',t=>{
 const pool=Ink.catalog(),seen=new Set(),explanations=new Map();
 for(let n=1;n<=900&&seen.size<pool.size;n++){
  for(const theme of '木火土金水')for(const dir of '进守缓变')for(const topic of G.topics){
   const poem=Ink.compose({theme,dir,topic,seed:theme+dir+topic+String(n*31847+1367),size:8,source:'zi'});
   const result=Story.interpret({...poem,topic,theme,dir,occasion:{},overall:'原判'},{}),{talk,lines}=result;
   assert(lines[0].line.includes(talk.token),talk.token+' / '+lines[0].line);
   assert.equal(talk.method,'原判');
   for(const item of lines){
    assert(item.text&&item.text.length>=8,item.line);
    assert(!/undefined|NaN|月令先看|支遇冲|本气线索|日主，/.test(item.text));
    if(item.slot>=6)assert(item.text.includes(item.line.slice(-3)));
    const key=[item.slot<6?theme:topic,item.slot,item.line.slice(-3)].join('/');
    assert(item.gloss.length>7&&!/undefined|NaN|[~@]/.test(item.gloss));
    if(!explanations.has(key))explanations.set(key,new Map());
    const previous=item.slot===1?lines[0].line:'';
    const context=previous+'|'+topic;
    const senses=explanations.get(key);
    if(senses.has(context))assert.equal(senses.get(context),item.text);
    else senses.set(context,item.text);
    seen.add(item.line);
   }
  }
 }
 t.diagnostic('七言候选句 '+seen.size+'，按句位和述语区分的释义 '+explanations.size);
 assert.equal(explanations.size,320);assert.deepEqual(seen,pool);
});
test('示例以移字串联灯火和回廊，求职与开店有各自的利弊、转机和赠言',()=>{
 const apply=i=>read(birth,'事业',{topic:'事业',caseId:i,bound:3});
 const a=apply(0),b=apply(3);
 assert.equal(a.talk.token,'移');assert.equal(a.poem,b.poem);
 assert.match(a.lines[1].text,/回廊/);assert.match(a.talk.turn,/追问/);
 assert.match(a.talk.gift,/履历/);assert.match(b.talk.turn,/客人/);
 for(const key of ['gain','caution','turn','gift'])assert.notEqual(a.talk[key],b.talk[key]);
});
test('二十个来意、七个处境、六爻和会判，原诗可复现，解读与分题相符',()=>{
 for(const topic of G.topics)for(const v of [birth,{...birth,quest,yao,at:quest},{...quest,art:'liuyao',yao}]){
  const basic=read(v,topic);
  for(let caseId=0;caseId<4;caseId++){
   const gifts=new Set();
   for(let bound=0;bound<7;bound++){
    const r=read(v,topic,{topic,caseId,bound}),t=r.talk;
    assert.equal(r.poem,basic.poem);assert.equal(r.overall,basic.overall);assert.equal(r.dir,basic.dir);
    for(const s of [t.gain,t.caution,t.turn,t.gift])assert(s.length>8&&!/undefined|NaN/.test(s));
    assert.deepEqual(r.occasion.detail.closing,r.lines.slice(-2).map(l=>l.text));
    if(r.dir!==r.occasion.detail.applied)assert(t.note.length);
    assert(t.gift.includes(r.occasion.detail.verse.slice(-4,-1)));
    gifts.add(t.gift);
   }
   assert.equal(gifts.size,7);
  }
 }
});
test('生时未明且有分歧，单独解释留白句，保留不确定性',()=>{
 const r=read({...birth,hour:null,minute:null,size:8});
 assert.equal(r.dir,'待');assert.match(r.overall,/生时/);
 assert.match(r.lines[6].text,/曲子/);assert.match(r.lines[7].text,/路/);
 assert(r.lines.every(l=>l.text.length>8&&!l.text.includes('undefined')));
});
