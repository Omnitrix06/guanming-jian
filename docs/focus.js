/* 六爻分题。传统六亲的称谓和当代情境类比分列。只描述明爻，冲合不等同成败。 */
(function(root){
'use strict';
const node=typeof module==='object',A=node?require('./arts.js'):root.MingArts,G=node?require('./engine.js'):root.GuanMing;
const seats='初二三四五上';
const targets={
 综合:[['两条路如何取舍','世应','比较己方能做的和对面的条件'],['异地安顿','父母','借住所、契据看安顿条件'],['重启旧事','世','先看自己重新发动的条件'],['事务交叠','官鬼','以牵制自己的事务为线索']],
 事业:[['求职','官鬼','借功名、职事看岗位条件'],['职务调整','官鬼','看新职责和考核要求'],['转行','官鬼','新旧职责相较，不代断录用'],['小店经营','妻财','看货品、收支和周转']],
 姻缘:[['初识','应','留意对方明确说出的意愿'],['磨合','世应','双方的要求分开核实'],['异地','世应','比较双方可安排的时间'],['共同规划','世应','区分自己的打算和对方的承诺']],
 财运:[['日常收支','妻财','看日用钱物'],['等待回款','妻财','看约定款项'],['添置物品','妻财','看需要的物件'],['合伙分账','妻财','按共同款项对账，另参世应']],
 学业:[['考试','父母','此处只问试卷与复习资料，不断名次'],['选择方向','世应','比较自身兴趣和课程条件'],['论文','父母','看文稿与所据资料'],['申请材料','父母','看文书和证明是否齐全']]
};
function link(z,b,name){
 if(!b)return '';
 if(z===b)return '临'+name+'建';
 const relation=G.links([z,b])[0];
 return relation?name+(relation.type==='相冲'?'冲':'合'):'';
}
function analyse(c,topic,index,dir){
 const spec=targets[topic]?.[index];
 if(!spec)return null;
 const [object,kind,why]=spec,{bits,moves}=A.cast(c.yao),n=A.najia(bits,c.dm);
 const split=topic==='财运'&&index===3;
 const rows=[],secondary=[];
 n.rows.forEach((r,i)=>{
   const hit=kind==='世应'?i===n.shi||i===n.ying:kind==='世'?i===n.shi:kind==='应'?i===n.ying:r.kin===kind;
   if(!hit&&!(split&&(i===n.shi||i===n.ying)))return;
   const links=[link(r.b,c.m,'月'),link(r.b,c.pillars?.[2].z,'日')].filter(Boolean);
   const moving=moves.includes(i);
   const mark=i===n.shi?'世':i===n.ying?'应':'';
   const name=seats[i]+'爻'+r.b+r.e+'（'+(moving?'动':'静')+'）';
   (hit?rows:secondary).push({i,kind:r.kin,mark,moving,links,text:name+[mark,...links].filter(Boolean).join('、')});
 });
 const relevant=[...rows,...secondary];
 const weak=relevant.some(r=>r.links.some(x=>x.endsWith('冲')));
 const response=relevant.some(r=>r.links.some(x=>!x.endsWith('冲')));
 const active=relevant.some(r=>r.moving);
 // 仅调整分题提示，不把“明爻未见”或某一爻位解释成吉凶。
 const pick=!rows.length?'待':weak&&response?'变':weak?'缓':active?'变':dir;
 const reason=!rows.length?'本卦明爻未见'+kind+'，未查伏神。分题暂不定向。':weak&&response?'冲与合或临建并见，分开核实条件。':weak?'所取爻遇冲，先核实这项牵制。':active?'所取爻发动，预留调整余地。':'所参各爻静且未见日月冲，沿用全盘方向。';
 const text=object+'参看'+kind+'，'+why+'。'+(rows.length?'本卦见'+rows.map(r=>r.text).join('、')+'。':'')+(secondary.length?'另见'+secondary.map(r=>r.text).join('、')+'。':'')+reason+'未合断旺衰或应期。';
 return {text,pick,rows,secondary,reason,kind,object};
}
const api={targets,analyse};
if(node)module.exports=api;else root.MingFocus=api;
})(globalThis);
