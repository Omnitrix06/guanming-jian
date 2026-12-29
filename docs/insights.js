/* 各层分别保留原始证据。行运、分歧与细解均为本站的文学读法。 */
(function(root){
'use strict';
const node=typeof module==='object',G=node?require('./engine.js'):root.GuanMing;
const windows=new WeakMap();
// 子时在民用日期的两端，不能用正午代填。只比较与当前交节侧相容的时段。
function possibilities(c,natal){
 if(windows.has(c))return windows.get(c);
 const [year,month,day]=c.solar.split('-').map(Number),date={year,month,day,lunar:false};
 const shown=G.calculate({...date,hour:null,minute:null});
 const offset=shown.change?.at.split(':').reduce((s,x)=>60*s+Number(x),0);
 const after=!!shown.change&&shown.charts[1].codes===c.codes;
 const slots=[0,1,3,5,7,9,11,13,15,17,19,21,23],rows=[];
 const clock=s=>[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':');
 for(const [i,hour] of slots.entries()){
   const min=Math.max(hour*3600,after?offset:0);
   const max=Math.min((slots[i+1]??24)*3600,shown.change&&!after?offset:86400);
   if(min>=max)continue;
   // 同一时段内时干支固定，年月日柱使用所选交节侧。
   const t=G.calculate({...date,hour,minute:0}).charts[0].pillars[3];
   const pillars=[...c.pillars,t],model=natal({...c,pillars,matches:G.links(pillars.map(u=>u.z))});
   rows.push({from:clock(min),until:clock(max),pillar:t.g+t.z,dir:model.dir,level:model.level,clash:model.clash,god:model.god});
 }
 const dirs=[...new Set(rows.map(r=>r.dir))],consistent=dirs.length===1;
 const summary=(shown.change?'交节'+(after?'后':'前')+'，':'')+
   (consistent?'可选时段均取“'+dirs[0]+'”。':'不同时段可得“'+dirs.join('、')+'”，暂不定向。');
 const same=key=>rows.every(r=>r[key]===rows[0][key]);
 const common='各段同见'+c.m+'月、'+c.pillars[2].g+c.pillars[2].z+'日。'+
   (same('level')?'强弱均为“'+rows[0].level+'”。':'强弱随时柱而异。')+
   (same('clash')?(rows[0].clash?'日支在各段都遇冲。':'各段均未见日支受冲。'):'部分时段的时支与日支相冲。')+
   (same('god')?'月令取用线索均为'+rows[0].god+'。':'月令藏干是否透出会改变取用线索。');
 const result={rows,dirs,summary,common,dir:consistent?dirs[0]:'待'};
 windows.set(c,result);
 return result;
}
const dayImages='寒江浮素月 晓雪映晴川 春山初见绿 东风吹细柳 雨过见青山 槐阴初覆井 荷风送晚凉 萤火入疏林 秋声来远树 金风拂画栏 雁过满天霜 灯下听潮生'.split(' ');
const voices={
 比肩:['并辔还须各认程','分工','和同伴各说清自己负责的一段'],
 劫财:['共渡须知谁掌舵','边界','先划清双方各自能支配的部分'],
 食神:['慢火烹茶自有香','熟练','从已经熟悉的做法中选一件，完整做完'],
 伤官:['旧曲新弹细辨声','表达','换种说法，把想修正的地方说具体'],
 偏财:['市桥两岸问行商','取舍','比较两条可行路径，留意额外的付出'],
 正财:['灯前细数一仓粮','收支','把稳定可用的时间和资源列清'],
 七杀:['急雨来时先系舟','压力','先看哪一道期限最紧，提前留出余地'],
 正官:['循阶而上看门规','规则','核实对方明确提出的要求'],
 偏印:['旁开一卷问前贤','旁证','再找一个不同的例子核对'],
 正印:['案上留书待后学','积累','整理已经得到的资料和帮助']
};
// 同一干支在大运和流月重现时，长线看安排，月内看一次能核对的具体行动。
const smallSteps={
 比肩:['短笺逐项记分工','约同伴确认这次各自负责的事'],
 劫财:['檐下分明各系舟','把这次需要别人同意的一项先问清'],
 食神:['小火新烹一盏茶','独立做完一个熟悉的小任务'],
 伤官:['素纸重题一两行','把一句含糊的要求改成一个例子'],
 偏财:['两岸舟来问渡钱','比较两种安排各要多花多少工夫'],
 正财:['细看囊中几日粮','按这几周实际余下的时间重排一次'],
 七杀:['雨脚初来先闭窗','给最近的一道期限留出一天余地'],
 正官:['循例先查一纸文','对照一条明确要求检查准备是否齐全'],
 偏印:['再翻邻卷辨同异','另找一个例子核对当前的疑问'],
 正印:['旧卷新添一页笺','把这一回用得上的资料单列一页']
};
const aim={综合:'论眼前的事',事业:'说到前程',姻缘:'说到两个人的情分',财运:'说到家常用度',学业:'说到读书做学问'};
const images={
 比肩:['并辔是两匹马挨着走，缰绳仍各在手里。','这一程，同行的人分得清各自的路，反倒能相伴得久。'],
 劫财:['同坐一条船，若人人都抢着掌舵，船就只好打转。','人情可以长久，谁能替谁作主，却得早些讲明。'],
 食神:['这盏茶贵在火候，水一滚就倒，茶香还出不来。','日复一日的细功夫，最初不起眼，往后才尝得出滋味。'],
 伤官:['旧曲还是旧曲，换了指法，听的人就能听出新意。','一句话让人听懂容易，叫人肯听进去，倒须慢慢练。'],
 偏财:['桥两头的行商各有见闻，问过两边才晓得路上的花费。','来往的机会再多，也得留意自己肯拿什么去换。'],
 正财:['粮仓里点得清的那几袋，才够一家人安排日子。','这一程要算长账。常年接得上的，才禁得住细水长流。'],
 七杀:['急雨来时先系舟，手上许多事也有个缓急之分。','一遇忙乱，先保全那件丢了最难补的事。'],
 正官:['上了台阶还得过门槛，门里的规矩值得早些打听。','规矩弄清了，知道哪一步由自己作主，脚下反而从容。'],
 偏印:['旁开一卷，是让另一份见闻来印证手里的这一份。','久走一条路，最容易把惯例当成了唯一的走法。'],
 正印:['案上那卷旧书，是前人留给后来者的一段路。','多年积下的手记和经验，回头翻看，常能替人省些弯路。']
};
function periodReading(row,c,topic){
 const god=G.relation(c.dm,row.code[0]).god,[annualLine,point,annualAction]=voices[god];
 const [line,action]=row.title==='流月'?smallSteps[god]:[annualLine,annualAction];
 const scene=row.title==='流月'?'这一个月，且把“'+line+'”落在一件小事上。':images[god][row.title==='大运'?1:0];
 const image=dayImages[G.branches.indexOf(row.code[1])];
 const scope=row.title==='大运'?'十载看'+{分工:'同舟',边界:'分寸',熟练:'积功',表达:'新声',取舍:'去留',收支:'盈虚',压力:'缓急',规则:'绳墨',旁证:'异同',积累:'耕耘'}[point]:image;
 const flag=G.links([c.pillars[2].z,row.code[1]])[0];
 const caution=flag?.type==='相冲'?'与日支相冲，留一步调整的余地。':flag?.type==='六合'?'与日支六合，可留意协作的条件。':'';
 return {...row,god,point,verse:row.code+scope+'，'+line+'。',
   reading:scene+aim[topic]+'，'+action+'。'+caution+'（取象于'+god+'）'};
}
function finishPeriod(t,c,topic){
 if(!t?.annual||t.calendarOnly)return t;
 const readings=[t.decade,t.annual,t.monthly].filter(Boolean).map(row=>periodReading(row,c,topic));
 const thread=readings.map(x=>x.title+'看'+x.point).join('，')+'。';
 return {...t,readings,thread};
}
// 行和列分别为生辰和问事的四向，逐格解释，不用十门投票。
const axes='进守缓变';
const pairs=[
 ['进','两边都见可行之处，先迈一小步。'],['守','长线有空间，眼下先巩固手里的基础。'],['缓','长线可铺开，眼前的条件仍需核实。'],['变','目标可以保留，眼前换一条走法。'],
 ['守','眼前有机会，先在原有范围内试行。'],['守','两边都重延续，先把已有安排做稳。'],['缓','根基可以留，眼下先等要点明确。'],['变','保留原来的长处，只改眼前受阻的一环。'],
 ['缓','眼前虽有机会，长期条件仍有缺口。'],['缓','先补足长线所缺，再决定哪些承诺能维持。'],['缓','两边都需核实条件，先不做难以撤回的决定。'],['缓','眼前想变，先弄清长期的牵制。'],
 ['变','借眼前可行的小事，试一条新的路。'],['变','保持眼前运转，同时试着调整长期做法。'],['缓','长线需要调整，眼下仍宜先查清阻力。'],['变','两边都见转折，可先改变一件能撤回的小事。']
];
function combine(birth,ask){
 const [dir,note]=pairs[axes.indexOf(birth.dir)*4+axes.indexOf(ask.dir)];
 return {dir,note,agree:birth.dir===ask.dir,theme:birth.a.theme};
}
// 只在缺时且跨时段取向不一致时使用这组独立的中性题签。
function unplaced(theme,topic,voice,size,c,options){
 const i='木火土金水'.indexOf(theme);
 const shared=[...new Set(options.rows.map(x=>x.god))];
 const start=['窗前新竹影参差','檐前灯影映疏窗','垄上新泥带晚香','石上微光隐旧纹','桥下清波映远山'][i];
 const [one,two]={
  综合:['且将心事分行记','留取余笺待细详'],
  事业:['案头两策分开写','未定行程莫画疆'],
  姻缘:['两处心声须各听','莫凭片语定炎凉'],
  财运:['簿中来去分行记','未见全篇待细详'],
  学业:['卷中疑处留空白','细问来由再续章']
 }[topic];
 const rows=[
  [start,'起象 · '+theme,voice],[c.m+'月'+dayImages[G.branches.indexOf(c.m)],'时分',options.common],
  ['纸上三栏犹可读','已知','年月日三柱已有依据。'],['时辰一格尚空行','未知','缺失的时柱不以午时代替。'],
  ['几路云帆随水转','变化','时支可能带来新的相冲或根气。'],['归来仍见旧河梁','共处','这里保留已知三柱的共同信息。'],
  [shared.length===1?voices[shared[0]][0]:one,topic+' · 所问','先区分已经确认的事实和仍需补充的条件。'],[two,topic+' · 收句','在下方逐时试排中对比“'+options.dirs.join('、')+'”。这些都是假设，不能当成已知生时。']
 ];
 const lines=(size===8?[0,1,2,3,4,5,6,7]:[0,1,6,7]).map(slot=>({slot,line:rows[slot][0],tag:rows[slot][1],text:rows[slot][2],source:'zi'}));
 return {title:'留白待时',poem:lines.map((r,i)=>r.line+(i%2?'。':'，')).join('\n'),lines};
}
const api={possibilities,finishPeriod,combine,unplaced};
if(node)module.exports=api;else root.MingInsights=api;
})(globalThis);
