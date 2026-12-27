/* 观命笺 · 会判。先取证，再判断方向与条件，最后把结果交给撰句器。
 * “进守缓变”、主参选择、合议规则是本站编写的解读层，不是古籍的量化结论。
 */
(function(root){
'use strict';
const node=typeof module==='object';
const G=node?require('./engine.js'):root.GuanMing,A=node?require('./arts.js'):root.MingArts;
const Ink=node?require('./ink.js'):root.MingInk,yi=node?require('./yi-notes.js'):root.YiNotes;
const C=node?require('./catalog.js'):root.MingCatalog;
const I=node?require('./insights.js'):root.MingInsights;
const O=node?require('./occasion.js'):root.MingOccasion;
const {Solar,LunarUtil:L}=node?require('./assets/lunar.js'):root;
const elements='木火土金水',el=b=>L.WU_XING_GAN[b]||L.WU_XING_ZHI[b],step=(x,n)=>elements[(elements.indexOf(x)+n+5)%5];
const relative=(x,y)=>(elements.indexOf(y)-elements.indexOf(x)+5)%5;
const label={进:'宜进',守:'宜守',缓:'宜缓',变:'宜转',待:'时辰待定'};
const sw=s=>s.split(' ');
const rules={
 zi:['月令与根气','月令先看本气透干，再看其余藏干。对照同类根气与印比，综合审慎取向。'],
 lu:['年日纳音','年取本，日取应。按年音与日音的生克方向读两者的配合。'],
 wei:['所问宫主星','综合取命宫，其余依次取官禄、夫妻、财帛、福德。空宫借对宫，双星异向保留分歧。'],
 star:['月相盈亏','取日月黄经差的八段为节奏，月宫五行为诗中景物。星历支持位置，方向属于文学类比。'],
 base:['月支时令','以月支为时令，结合日干五行辨旺相休囚死。末字是时令术语，与个人安危无关。'],
 yi:['本卦与之卦','先读本卦，再读所有动爻变后的之卦。静卦取本卦，动卦以新处境为参照。'],
 liuyao:['世应动静','以世为己、应为彼，先比较地支五行，再辨世应是否发动、动后如何变化。补充近况后另看所取明爻的动静与日月冲合。'],
 mei:['体用前后','静卦为体，动卦为用。比较用卦变化前后与体卦的关系。'],
 dun:['值使与落宫','先取值使门的行动含义，再检查宫五行对门的生克。宫克门时收敛原先的进取倾向。'],
 ren:['三传始终','以初传看起因，中传看过程，末传看收束。先看重复，再读前后生克。']
};
const wiki='https://zh.wikisource.org/zh-hans/';
const zhen=i=>C.urls.zhen.replace('chapter-009','chapter-'+i);
const refs={
 zi:[['《子平真诠》用神变化',zhen('011')],['得时与失时',zhen('007')],['《命理约言》看用神法','https://www.suanzhun.net/dianji/mingliyueyan/917.html']],
 lu:[['《五行精纪》卷一',C.urls.jing],['《三命通会》总论纳音',wiki+'三命通會/卷一#总论纳音']],
 wei:[['《紫微斗数全书》安身命例',wiki+'紫微斗數全書/卷二#安身命例'],['诸星问答论',wiki+'紫微斗數全書/卷一#諸星問答論']],
 star:[['《明史》回回历法一',wiki+'明史/卷37'],['《清史稿》卷五十',wiki+'清史稿/卷50']],
 base:[['《月令七十二候集解》',wiki+'月令七十二候集解'],['《五行大义》卷二',wiki+'五行大義/2']],
 yi:[['《周易》大象',wiki+'周易/大象'],['《周易》彖',wiki+'周易/彖']],
 liuyao:[['《增删卜易》浑天甲子章',wiki+'增刪卜易#浑天甲子章第四'],['以钱代蓍画法',wiki+'欽定古今圖書集成/博物彙編/藝術典/第544卷#以钱代蓍画法']],
 mei:[['《梅花易数》年月日时起例',wiki+'梅花易數/卷一#年月日时起例'],['体用总诀',wiki+'梅花易數/卷二#体用总诀']],
 dun:[['《遁甲演义》',C.byId.yan.sources[0][1]],['烟波钓叟歌',wiki+'煙波釣叟歌']],
 ren:[['《六壬指南》大六壬心印赋',wiki+'六壬指南/1#大六壬心印赋'],['九天玄女指掌赋',wiki+'六壬指南/2#大六壬九天玄女指掌赋']],
 cycle:[['《三命通会》论大运',wiki+'三命通會/卷二#论大运'],['《命理约言》看流年大运法','https://www.suanzhun.net/dianji/mingliyueyan/921.html'],['《子平真诠》论行运',zhen('026')]]
};
const advice=[
 ['先做一件能在这周完成的小事。|等到真实的反馈，再决定是否多走一步。','留下已经能反复做好的安排。|一周后回看，它是否还给你留有余力。','先把无法确定的条件写下来。|找一个可以核验的消息来源，等信息补全再决定。','把卡住的环节单独拎出来。|改一处做法，和原来的结果放在一起比。'],
 ['把最有把握的部分做成样稿，先交给真正要用它的人。|若对方能说清它解决了什么，再约下一步。','先把分工、期限和交付标准定清。|做完这一轮，再谈新的职责。','先问清谁能拍板、还缺哪些条件。|没拿到确认前，保留调整日程的余地。','从旧方案里找出最费力的一步。|用一次小范围试做检验替代方案。'],
 ['说清你想一起做的事，也留时间听对方的意愿。|彼此都愿意再往前走，才算有了下一步。','把说好的小事做好，留意对方是否自在。|从寻常相处里看彼此需要的距离。','别用沉默替对方下结论。|等双方都愿意谈时，先核对各自听到的意思。','换个双方都放松的时刻谈分歧。|从一件能共同调整的小事开始。'],
 ['先弄清每笔收入和支出的时间。|确定可用的余量，再考虑一笔小额安排。','分开日常所需和临时开销。|先给固定支出留足，再看看哪里可以节省。','把缺失的费用明细补齐。|金额、用途和期限核对清楚之前，暂缓承诺。','回看最近几笔反复发生的支出。|把一项不再合适的安排改掉，再比较两个月的账目。'],
 ['挑一道能检验新知识的题独立完成。|能把思路讲给别人听，再去试更难的一题。','把复习留在每天固定的一小段时间。|隔几天合上书重做一次，看看哪些步骤已经熟练。','找到第一步讲不清的地方。|回到那个概念，读一个例子再重新作答。','给同一问题试两种解法。|把不同的步骤标出来，判断哪种思路能迁移到新题。']
];
const directions='进守缓变';
function counsel(topic,dir){return advice[G.topics.indexOf(topic)][directions.indexOf(dir)].split('|')}
const modes={进:'条件已有呼应，可以小步试行。',守:'现有基础值得保留，宜把节奏稳住。',缓:'仍有条件牵制，宜等要点核实。',变:'前后形势有转折，宜留出另一种安排。'};
function pair(a,b){
 const i=relative(a,b);
 return {dir:'守守变缓进'[i],relation:[a+'与'+b+'比和',a+'生'+b,a+'克'+b,b+'克'+a,b+'生'+a][i],reason:['两端同气，重在协作','由己向外付出，需要留力','要改变对面，先换施力的办法','外来条件形成制约','外部对自身形成承接'][i]};
}
function natal(c){
 const p=c.pillars,e=c.elem,m=p[1],support=step(e,-1),pool=p.filter((_,i)=>i!==2);
 const hid=[...m.hidden],shown=hid.filter(g=>pool.some(s=>s.g===g)),pick=shown[0]||hid[0];
 const god=G.relation(c.dm,pick).god;
 const roots=p.filter(v=>[...v.hidden].some(g=>el(g)===e)),help=pool.filter(s=>[e,support].includes(s.gan));
 const season=[e,support].includes(el(hid[0])),root=roots.length>0,aid=help.length>0;
 // 三个判据独立列示，避免把字数等同于力量。
 const strong=season&&root&&aid,weak=!season&&(!root||!aid);
 const level=p.length<4?'三柱暂参':strong?'偏强':weak?'偏弱':'强弱待辨';
 const consider=p.length<4?[]:strong?[step(e,1),step(e,2)]:weak?[support,e]:[];
 const clash=c.matches.some(t=>t.type==='相冲'&&t.id.includes(p[2].z));
 const options=p.length<4?I.possibilities(c,natal):null;
 const dir=options?options.dir:clash?'变':weak?'缓':strong?'进':'守';
 const name=!shown.length?god+'本气线索':god==='比肩'||god==='劫财'?god+'透干线索':god+'格候选';
 const relation=shown.length?(shown[0]===hid[0]?'本气见透，透干有':'本气未透，余气见')+shown.join('、'):'未透，暂取本气'+pick;
 const report=m.z+'月藏'+m.hidden+'，'+relation+'。'+pick+'对'+c.dm+'为'+god+'，列作'+name+'。';
 const why='月令本气'+hid[0]+el(hid[0])+(season?'生扶':'不生扶')+'日主，同类根在'+(roots.map(v=>v.z).join('、')||'所见各支中未显')+'，印比透干'+(help.map(s=>s.g).join('、')||'未见')+'。';
 const use=p.length<4?'时柱未详，先读前三柱，不定喜用。':strong?'扶抑思路先看'+consider[0]+'泄秀，再看'+consider[1]+'耗身。':weak?'扶抑思路先看'+support+'生身，再看'+e+'帮身。':'令、根、助未同向，暂不指定喜用。';
 return {god,name,report,why,level,use,consider,dir,clash,options,theme:e,brief:c.dm+e+'日主，'+level+'。'+(options?options.summary:clash?'日支遇冲，先看变化。':use),unknown:p.length===3};
}
function addPeriod(v,c,side=0){
 const p=natal(c);
 if(!v.at)return {p};
 const at=v.at;
 const reading=G.calculate(at);
 const same=(a,b)=>a&&b&&['year','month','day','hour','minute'].every(k=>a[k]===b[k]);
 const linked=!!v.quest&&same(G.convert(at,false),G.convert(v.quest,false));
 const turn=reading.change||A.calculate({...at,art:'base'}).change||null;
 const selected=turn&&(linked?v.qside:v.pside)===1?1:0;
 const target=reading.charts[selected]||reading.charts[0];
 const [year,month]=target.pillars;
 const impact=(title,code)=>{
   const g=code[0],b=code[1],a=G.relation(c.dm,g).god,flag=G.links([c.pillars[2].z,b])[0];
   return {title,code,meaning:a+' · '+el(g)+'／'+el(b),note:(flag?'与日支'+flag.label+'。':'')+(p.consider.length?(p.consider.includes(el(g))?'天干与扶抑候选相应。':'天干未落入扶抑候选。'):'强弱待辨，只列关系。')};
 };
 const annual=impact('流年',year.g+year.z),monthly=impact('流月',month.g+month.z);
 const born=G.convert(v,false),targetDate=G.convert(at,false);
 const targetStamp=target.solar+' '+target.time.slice(0,5)+(selected?':59':':00');
 const result={p,annual,monthly,linked,turn,selected,date:targetStamp.slice(0,16),monthSpan:target.prev+'至'+target.next,steps:[]};
 const unknown=c.time==='时辰不详'||v.hour===null;
 const hm=v=>[v.hour,v.minute].map(x=>String(x).padStart(2,'0')).join(':');
 const before=target.solar<c.solar||(!unknown&&target.solar===c.solar&&
   (hm(at)<hm(v)||(hm(at)===hm(v)&&turn&&selected<side)));
 if(before||(unknown&&target.solar===c.solar)){
  result.calendarOnly=true;
  result.info=(before?'参看时刻早于出生。':'参看与出生同日，生时未明，先后待定。')+'仅列历法干支，不作个人行运解读。';
  for(const row of [annual,monthly]){row.meaning='';row.note=''}
  return result;
 }
 if(unknown||![0,1].includes(v.sex)){
  result.info=v.hour===null?'生时未知，未推起运时刻。':'未选传统排运参数，保留流年、流月，不排十年运。';return result;
 }
 const birth=Solar.fromYmdHms(born.year,born.month,born.day,v.hour,v.minute,side?59:0);
 const ec=birth.getLunar().getEightChar();ec.setSect(2);
 const yun=ec.getYun(v.sex,2),start=yun.getStartSolar();
 const count=Math.max(8,Math.floor((targetDate.year-born.year)/10)+1);
 const steps=yun.getDaYun(count+1).slice(1).map((d,i)=>({code:d.getGanZhi(),stamp:start.nextYear(i*10).toYmdHms()}));
 const active=steps.filter(t=>t.stamp<=targetStamp).at(-1);
 result.info=(v.sex?'男命':'女命')+'，'+(yun.isForward()?'顺行':'逆行')+'。起运间隔约'+yun.getStartYear()+'年'+yun.getStartMonth()+'月'+yun.getStartDay()+'日'+yun.getStartHour()+'小时，首次交运在 '+start.toYmdHms().slice(0,16)+'。';
 if(active)result.decade=impact('大运',active.code);
 else result.info+='参看时刻尚未起运。';
 result.steps=steps.map(t=>({...t,current:t===active}));
 return result;
}

// 典籍只说明取象来源。进守缓变是本项目给定的读法，每一项附有保留意见。
refs.lu=[['《五行精纪》卷九',wiki+'五行精紀#論五行三'],['《三命通会》论十干禄',wiki+'三命通會/卷三#论十干禄']];
refs.base[1]=['《三命通会》五行时令',wiki+'三命通會/卷二#论五行旺相休囚死并寄生十二宫'];
refs.dun=[['《易学象数论》遁甲发凡',wiki+'易學象數論_(底本不詳)/遁甲發凡'],['《遁甲演义》时家奇门',wiki+'遁甲演義_(四庫全書本)/卷1']];
const gua=bits=>yi[A.hexNames.indexOf(bits)];
const trig='土木水金土火木金';
function judge(c,topic,original){
 const id=c.art||'zi',r=original||A.read(c,topic),p=c.pillars;
 const out=(dir,theme,basis,limit)=>({id,name:A.method(id).name,dir,theme,basis,limit,refs:refs[id],rule:rules[id],brief:r.brief||c.codes});
 if(id==='zi'){
  const n=natal(c);
  return out(n.dir,n.theme,n.brief,(n.unknown?'时辰未详，按三柱核对各可选时段。':'')+n.report);
 }
 if(id==='lu'){
  const x=p[0].nayin,y=p[2].nayin,a=x.at(-1),b=y.at(-1),t=pair(a,b);
  return out(t.dir,a,'年为'+x+'，日为'+y+'。'+t.relation+'，'+t.reason+'。','年音看起点，日音看承接。年干禄位另列，不能据有禄无禄断收入。');
 }
 if(id==='wei'){
  const wheel=r.tables[0].rows,index=[0,8,2,4,10][G.topics.indexOf(topic)],row=wheel[index],borrow=row[2]==='无主星',stars=(borrow?wheel[(index+6)%12][2]:row[2]).split('、');
  const kinds={紫微:'进',天机:'变',太阳:'进',武曲:'进',天同:'守',廉贞:'守',天府:'守',太阴:'守',贪狼:'变',巨门:'缓',天相:'守',天梁:'守',七杀:'进',破军:'变'};
  const ds=stars.map(s=>kinds[s]),cross=new Set(ds).size>1;
  return out(cross?'变':ds[0],el(row[1][1]),row[0]+'在'+row[1]+'，'+(borrow?'空宫借对宫':'见')+stars.map((s,i)=>s+'取“'+ds[i]+'”').join('、')+'。'+(cross?'两星提示不同，先分开考虑。':''),'仅依十四主星取象，闰月十六日起借次月安宫。未合辅煞与限运。');
 }
 if(id==='star'){
  const phase=r.brief.split(' · ')[2],n=sw('朔前后 娥眉月 上弦前后 盈凸月 望前后 亏凸月 下弦前后 残月').indexOf(phase);
  const b=r.tables[0].rows[1][3];
  return out('缓进进守守变变缓'[n],el(b),'月在'+b+'宫，约为'+phase+'。'+r.lines[0].text,'只以月相写节奏，不能据星体黄经远近推定个人遭遇。');
 }
 if(id==='base'){
  const rank=r.tables[1].rows[0].indexOf(c.elem);
  return out('进进守缓缓'[rank],p[1].zhi,c.term+'，'+c.m+'月'+p[1].zhi+'当令，'+c.dm+c.elem+'处于“'+'旺相休囚死'[rank]+'”位。'+(c.houEnd!=null?'所给时段跨候，'+r.brief+'，两候并列。':r.tables[0].rows[c.hou][1]+'是本候的传统物象。'),'月支看季节，一项时令不能代替四柱中根气与援助的合看。');
 }
 if(['yi','mei','liuyao'].includes(id)){
   const {bits:x,change:y,moves}=A.cast(id==='mei'?A.timeHex(c):c.yao),one=gua(x),two=gua(y);
   if(id==='yi'){
     return out(two[1],trig[y>>3],one[0]+'卦'+(x===y?'六爻皆静。':'变'+two[0]+'。')+two[2],(x!==y?'本卦先提示“'+one[1]+'”，变化后取“'+two[1]+'”。':'')+'适用于'+two[3]+'的情形。');
   }
   if(id==='mei'){
     const lo=moves[0]<3,a=trig[lo?x>>3:x&7],b=trig[lo?x&7:x>>3],f=trig[lo?y&7:y>>3];
     const start=pair(a,b),after=pair(a,f);
     return out(after.dir,a,one[0]+'变'+two[0]+'，体属'+a+'，用由'+b+'转'+f+'。变化后'+after.relation+'，'+after.reason+'。','本卦'+start.relation+'，读作“'+start.dir+'”。互卦供看过程，不单独计为一门。');
   }
   const n=A.najia(x,c.dm),a=n.rows[n.shi],b=n.rows[n.ying],start=pair(a.e,b.e);
   const changed=A.najia(y,c.dm),after=pair(changed.rows[n.shi].e,changed.rows[n.ying].e);
   const moving=moves.includes(n.shi)||moves.includes(n.ying);
   const dir=moving&&start.dir!==after.dir?'变':start.dir;
   return out(dir,a.e,'世为'+a.b+a.e+'，应为'+b.b+b.e+'。'+start.relation+'，'+start.reason+'。',moving?'世应有动，原爻位变后为'+after.relation+'，取“'+after.dir+'”作后续参考。':'世应未动，保持本卦的世应关系。未作应期推断。');
 }
 if(id==='dun'){
  const door=r.brief.split(' · ')[2],row=r.tables[0].rows.find(a=>a[3]===door);
  const a='水土木木火土金金'['休生伤杜景死惊开'.indexOf(door[0])],b='水土木木土金金土火'['坎坤震巽中乾兑艮离'.indexOf(row[0][0])];
  const hold=relative(a,b)===3,base='守进缓守进缓变进'['休生伤杜景死惊开'.indexOf(door[0])];
  return out(hold&&base==='进'?'守':base,b,door+'落'+row[0]+'，'+pair(a,b).relation+'。'+r.lines[0].text.split('。')[0]+'。',hold?'宫克门，进取的读法从缓。门名只作象征。':'仅按值使门与落宫读行动方式，门名不指人身吉凶。');
 }
 const s=r.tables[1].rows.map(v=>v[1]),e=s.map(el),t=pair(e[0],e[1]),u=pair(e[1],e[2]);
 const repeat=new Set(s).size<3;
 return out(repeat?'守':u.dir,e[2],'三传'+s.join('、')+'，前段'+t.relation+'，后段'+u.relation+'。'+(repeat?'传支重见，先复核旧事。':u.reason+'。'),'课表采用 liuren-ts-lib 所收取传法，部分涉害课与《大六壬探原》异传。');
}
// 一组只选一个主参和一个互参。共享同一组爻值或时令的其他门类不增加“票数”。
const anchors=[['zi','wei','yi','mei'],['wei','zi','dun','liuyao'],['wei','zi','liuyao','mei'],['zi','wei','liuyao','ren'],['zi','base','yi','dun']];
function grouping(list,ids){
 const [a,b]=ids.map(id=>list.find(v=>v.id===id));
 const diff=a.dir!==b.dir,conflict=diff&&[a.dir,b.dir].includes('进')&&[a.dir,b.dir].includes('缓');
 const others=list.filter(x=>x!==a&&x!==b);
 // 旁参只有跨三个方法得出同一个异向时才改判，避免重复输入被简单累加。
 const allOther=others.every(x=>x.dir===others[0].dir)&&others[0].dir!==a.dir;
 const revise=allOther&&!conflict;
 const opposite=allOther&&[a.dir,others[0].dir].includes('缓');
 const dir=conflict?'缓':revise?(opposite?'缓':'变'):a.dir;
 const align=list.filter(v=>v.dir===a.dir).map(v=>v.name);
 const alt=list.filter(v=>v.dir!==a.dir).map(v=>v.name+'取'+v.dir);
 const note=conflict?'主互一进一缓，先查阻力，取“缓”。':revise?'三门旁参同取“'+others[0].dir+'”，与主参不同，合看取“'+dir+'”。':diff?'两门着眼点不同，依主参定调。':'主参和互参同向。';
 const why='主参'+a.name+'取'+a.dir+'，互参'+b.name+'取'+b.dir+'。'+
    (conflict?'一进一缓，取缓，旁参不改。':revise?'旁参'+others.map(r=>r.name).join('、')+'同取'+others[0].dir+'，合看取'+dir+'。':'旁参未形成一致异向，沿用主参。');
 return {a,b,dir,diff,conflict,revise,why,text:a.name+'取“'+a.dir+'”，'+b.name+'取“'+b.dir+'”。'+note,
  shared:align.length>1?align.join('、')+'同取“'+a.dir+'”。':'只有'+a.name+'取“'+a.dir+'”。',other:alt.length?alt.join('，')+'。':'本组五门方向相同。'};
}
function compare(list,topic){
 const k=anchors[G.topics.indexOf(topic)],birth=grouping(list.slice(0,5),k.slice(0,2)),ask=grouping(list.slice(5),k.slice(2));
 return {birth,ask,...I.combine(birth,ask)};
}
function all(v,topic='综合',side=0,qside=0){
 if(v.hour===null||!v.quest||v.quest.hour===null)throw Error('十门会判需要出生与问事的完整时间。');
 const civil=x=>{const d=G.convert(x,false);return Date.UTC(d.year,d.month-1,d.day,x.hour,x.minute)};
 const lag=civil(v.quest)-civil(v);
 if(lag<0||(!lag&&side>qside&&A.calculate({...v,art:'base'}).change))throw Error('问事不可早于出生，请核对交节前后。');
 const rows=[],originals=[],charts=[];
 let turn=null,birthTurn=null;
 for(const m of A.methods){
  const base=m.ask?v.quest:v;
  const a=A.calculate({year:base.year,month:base.month,day:base.day,hour:base.hour,minute:base.minute,lunar:base.lunar,art:m.id,...(m.coins?{yao:v.yao}:{})});
  const c=a.charts[m.ask?qside:side]||a.charts[0];
  if(a.change){if(m.ask)turn=a.change;else birthTurn=a.change}
  const r=A.read(c,topic);
  rows.push(judge(c,topic,r));originals.push(r);charts.push(c);
 }
 return {rows,charts,originals,turn,birthTurn,...compare(rows,topic)};
}
function read(c,v,topic='综合',side=0){
 const raw=A.read(c,topic);
 const joint=v.quest?all(v,topic,side,v.qside||0):null;
 const main=joint?joint.ask.a:judge(c,topic,raw);
 const dir=joint?joint.dir:main.dir,theme=joint?joint.theme:main.theme;
 const basis=joint?'生辰取“'+joint.birth.dir+'”，问事取“'+joint.ask.dir+'”，合看取“'+dir+'”。'+joint.note:main.basis;
 const condition=joint?joint.ask.text+joint.note:main.limit;
 const period=(!c.art||c.art==='zi')?I.finishPeriod(addPeriod(v,c,side),c,topic):null;
 const move=dir==='待'?'生时未定，下面只列各时段共同可见的线索。':modes[dir],action=dir==='待'?[]:counsel(topic,dir);
 const overview=basis+(joint?'':move);
 // 校订“强弱待辨”的措辞时，已存完整四柱的选句顺序保持不变。
 const seed=[main.id,main.brief,topic,dir,theme,main.basis.replace('强弱待辨','强弱参见'),joint?joint.rows.map(r=>r.brief).join('／'):''].join('·');
 const poetry=dir==='待'?I.unplaced(theme,topic,main.basis,v.size,c,period.p.options):Ink.compose({theme,dir,topic,seed,size:v.size||4,voice:joint?joint.birth.a.basis:main.basis,condition,move,action,source:main.id,turn:joint?main.basis:main.rule[1]});
 const result={...raw,...poetry,brief:joint?'生辰 · '+joint.birth.dir+'　问事 · '+joint.ask.dir+'　合看 · '+dir:raw.brief,overall:overview,raw,main,dir,theme,joint,period};
 result.occasion=O.interpret(result,c,v);
 const detail=result.occasion.detail;
 if(detail)result.lines=result.lines.map(line=>line.slot<6?line:{
   ...line,tag:'自述 · '+detail.labels[0],text:detail.closing[line.slot-6]
 });
 if(dir!=='待')result.lines=result.lines.map(line=>line.slot<6?line:{...line,text:Ink.explainLine(line.line,topic)+line.text});
 const root=joint?joint.birth.a:main;
 const reason=dir==='待'?'逐时试排 · 方向未定':joint?'两组合看 · '+dir:main.rule[0]+' · '+dir;
 const ref=[root.name+' · '+theme+'象',reason,main.name+' · '+main.rule[0],reason,theme+'象 · 细察',reason];
 const last=detail?detail.labels.join(' · ')+' · '+detail.applied:topic+' · '+dir;
 result.lines=result.lines.map(line=>({...line,clue:ref[line.slot]||last}));
 return result;
}
const api={read,all,judge,compare,natal,addPeriod,rules,refs,label,counsel};
if(node)module.exports=api;else root.MingReview=api;
})(globalThis);
