/* node scripts/check-poems.cjs
   和 V14 体验复查使用相同口径，按门类分别统计。计数是样本内的表现。 */
const assert=require('node:assert/strict'),A=require('../docs/arts'),V=require('../docs/review');
const sums=[];
for(const m of A.methods){
 const count=m.coins?4096:365,titles=new Set(),poems=new Set(),dirs={};
 for(let i=0;i<count;i++){
   const date=new Date(Date.UTC(m.ask?2026:1998,0,i+1));
   const coin=m.coins?{yao:Array.from({length:6},(_,k)=>6+((i>>(2*k))&3))}:{};
   const v={art:m.id,lunar:false,year:m.ask?2026:1998,month:m.coins?3:date.getUTCMonth()+1,
    day:m.coins?22:date.getUTCDate(),hour:m.coins?10:12,minute:m.coins?15:0,...coin};
   const c=A.calculate(v).charts[0];
   const q=V.compose(c,{...v,size:4},'事业'),l=V.compose(c,{...v,size:8},'事业');
   const lines=l.lines.map(x=>x.line);
   assert.equal(new Set(lines.map(x=>x.slice(0,2))).size,8,l.poem);
   assert.equal(new Set(lines.map(x=>x.at(-1))).size,8,l.poem);
   assert.equal(q.title,l.title);assert.equal(q.dir,l.dir);assert.equal(q.dir,V.judge(c,'事业').dir);
   assert.deepEqual(q.lines.map(x=>x.line),[...lines.slice(0,2),...lines.slice(-2)]);
   assert(lines.every(x=>/^\p{Script=Han}{7}$/u.test(x)));
   titles.add(q.title);poems.add(q.poem);dirs[q.dir]=(dirs[q.dir]||0)+1;
 }
 sums.push({门类:m.name,样本:count,短诗:poems.size,笺名:titles.size,...dirs});
}
console.table(sums);
console.log(sums.reduce((n,r)=>n+r.样本,0),'组，长短笺首尾一致，八句无重头重脚。');
