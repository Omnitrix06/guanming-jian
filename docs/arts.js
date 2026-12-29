/* 观命笺 · 十门。模型只依赖给定的时间和爻值，生成器不读系统时钟、不取随机数。 */
(function(root){
'use strict';
const node=typeof module==='object';
const G=node?require('./engine.js'):root.GuanMing;
const B=node?require('./verses.js'):root.MingBook;
const C=node?require('./catalog.js'):root.MingCatalog;
const {Solar,LunarUtil:L}=node?require('./assets/lunar.js'):root;
const gloss=node?require('./gloss.js'):root.YiGloss;
const gan='甲乙丙丁戊己庚辛壬癸',z=G.branches,ph='木火土金水',numbers='零一二三四五六七八九十';
const mod=(x,n)=>(x%n+n)%n,arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const gz=i=>gan[i%10]+z[i%12],cycle=arr(60,gz),el=x=>L.WU_XING_GAN[x]||L.WU_XING_ZHI[x];
const rel=(x,y)=>mod(ph.indexOf(y)-ph.indexOf(x),5);
const relation=(x,y)=>[x+'行相和',x+'生'+y,x+'克'+y,y+'克'+x,y+'生'+x][rel(x,y)];
const line=(tag,[line,text],context='')=>({tag,line,text:context+text});
const table=(title,head,rows)=>({title,head:head.split(' '),rows});
const branch=(b,tag,context)=>line(tag,B.places[b].slice(1),context);
const lights=[
 ['风过疏林新叶展','树木向外抽枝，能长到哪里，得试过才知道。先留一小块地方，容许新想法生根。'],
 ['一灯照见满庭花','灯光让细处显形。若心中已有想法，挑最能说明它的一个例子给人看。'],
 ['平畴雨足待新禾','沃土要靠年年照料。手里的事若进展缓慢，先看日常所需是否备齐。'],
 ['石上新磨一寸锋','金要在石上磨出锋口。事情过多时，先分清哪些值得细做，哪些做到合用即可。'],
 ['溪回石畔自成湾','水遇阻便换一条路。留意眼前能走通的小径，给自己一次转身的机会。']
];
const element=(e,tag,why)=>line(tag,lights[ph.indexOf(e)],why);
const scenes=[
 ['双桨同催一叶舟','同气重在配合。两边都肯用力，也要商量好先后，才不会让船在水上打转。'],
 ['檐前分雨润邻畦','一方滋养另一方。看清自己的付出流向哪里，给手头最有希望的事留一份力。'],
 ['引水循渠过短墙','约束也能使力量有去处。先把可以做主的范围圈出来，再在范围里好好施展。'],
 ['溪逢石隙转回廊','外来的限制让脚步慢下来。把明确的条件记下来，避开正面相持，另找入口。'],
 ['远泉入砚墨生香','有所承接，笔下才有余地。回头找一份旧记录，或向帮过你的人再请教一次。']
];
const paired=(x,y,tag,why)=>line(tag,scenes[rel(x,y)],why+relation(x,y)+'。');
const endings=[
 ['新枝且向空庭试','挑件一直想做的小事，给它七天试一试。到时只看它是否值得再养一程。','拣取一枝先试春','把新想法做成一页样稿，拿给真正要用它的人看，再决定下一步。','留得春光各自开','约一次两人都没尝试过的小活动。也给彼此留出各自安排的时间。','小圃新栽看土宜','试一项新开支前，先列一份小预算。用过几回后，再看它给生活添了什么。','一芽初破问春深','顺着最感兴趣的一处往下问。选一个小问题，用一周时间追到能讲清楚为止。'],
 ['一窗灯火照初心','把眼下最想做的事用一句话说出来。若还有些含混，先请熟悉你的人听一听。','明灯共照案头图','在大家动手前，先把交付的样子画给同伴看，问一遍哪里还没讲明白。','隔窗灯暖话分明','与其反复猜一句话的意思，可以讲明当时的感受，听对方把那天的事说完。','灯下重看旧账痕','把最近几笔容易忽略的扣款单列，逐个确认用途和续费日。','讲到分明夜未央','找个人听你把新知识讲一遍。说到卡住的地方，正好就是下一次复习的起点。'],
 ['一畦耕罢一畦平','把积着的事收好一件再开一件。今晚留一点能安稳休息的时间。','先筑平基再架梁','梳理一遍反复用到的材料。留一份随时能接手的记录，下回合作会轻松得多。','寻常茶饭见相知','把陪伴放进日常的小约定里。留心一顿饭、一段路上，谁在照顾谁的节奏。','仓中留谷待来春','先写下每月固定要付的几项，给偶尔出现的大额开销预留余地。','日积微尘亦作山','把练习分到每天固定的一小段时间。隔几天重做一道旧题，看看哪一步真正熟了。'],
 ['剪却繁枝月满庭','划去一件无须再做的事，把省来的精力放在最难取舍的那一步。','裁成一尺合身衣','和同伴约好怎样才算完成。下一项临时要求出现时，先问哪一项可以往后放。','玉有分棱亦可亲','说出一件你愿意一起做的事，也坦白一件需要独处的事。清楚的边界能让人安心。','细量长短再裁绸','给这次花费设个上限，把用得上的部分与只是好看的部分分开再考虑。','删繁方见卷中纲','合上书，把整章压成三条要点，再翻回去找漏掉的那一条。'],
 ['曲岸回舟别有津','碰壁时可以暂缓一步。换个时间或请另一位熟悉情况的人讲讲看法。','借得回潮好转篷','原先的方案被挡住时，列出两个代替办法，和相关的人一起比较各自的代价。','听尽潮声再应歌','先复述你听到的意思，请对方补充。留一点安静，往往比急着解释更接近彼此。','细水循源到远汀','沿时间顺序把进账和付款的日子标出来，看看哪些时段需要留得宽些。','沿溪溯到水来时','从一道错题往回找，直到碰见第一个没弄懂的概念，再换一种例子试试。']
];
// 结句以门类、所问与五行合写。门类对应的五句依次为综合、事业、姻缘、财运、学业。
const codas={
 lu:'听取余音辨缓急 千锤方得一声清 两弦相应自成音 粟米成仓在细收 清声出自日常功',
 wei:'星移自有定盘针 各安其位众星明 两心相照似双星 库中先辨旧时珍 静夜开卷认星河',
 star:'月有盈亏莫计程 晨星引路趁天明 两地同看一月圆 潮来潮往记盈虚 循星细辨斗杓移',
 base:'莫催花信过篱来 耕耘自有应时功 相知何必四时同 粮入仓时念岁寒 一岁功夫在日新',
 yi:'进退还须看此时 先明所处再图前 彼此相看各一方 取舍由来贵有度 细读一爻通始终',
 liuyao:'彼岸风声此岸闻 同舟先问掌帆人 隔水相呼待应声 须知来处与归程 两相参看识真章',
 mei:'枝头一点报春声 花开先看一枝头 并蒂还须各有根 落花结子数枝头 一点梅心悟岁寒',
 dun:'九陌分途择一门 叩得新门问旧师 半掩柴扉待客来 出入须留一把关 窗开一扇见青山',
 ren:'到得前湾再问津 一程交付一程人 雁字往来意渐真 细数来时几渡船 循着来踪问始终'
};
function closing(e,topic,art,from){
 const i=G.topics.indexOf(topic),j=ph.indexOf(e),[fallback,text]=endings[j].slice(2*i,2*i+2);
 // 以门类专句为主。火、木动象取五行句，其余取本门句，均为选材约定。
 const verse=j<2?fallback:codas[art].split(' ')[i];
 return line(topic+' · '+e+'象',[verse,from+'取'+e+'，借'+['生发','照明','承载','裁取','流转'][j]+'之意。'+text]);
}
const methods=C.schools.slice(0,10).map((s,i)=>({
 id:s.id,name:s.name,rank:s.rank,books:s.books.slice(0,3),ask:i>=5,coins:i===5||i===6,optional:[0,1,4].includes(i),
 tip:['日主、月令与十神','年干支、纳音与禄位','命身宫与十四主星','七政黄经与四余推步','节气、物候与五行','本卦、动爻与之卦','八宫、世应与六亲','年月日时起卦与体用','时家拆补与九宫转盘','月将、四课与三传'][i]
}));
function method(id='zi'){
 const m=methods.find(x=>x.id===id);
 if(!m)throw Error('请选择推演门类。');
 return m;
}
const terms='冬至 小寒 大寒 立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪'.split(' ');
const ja=x=>x.getName();
function calculate(v){
 const m=method(v.art),a=G.calculate(v);
 if(m.id==='zi')return a;
 if(v.hour===null&&!m.optional)throw Error(m.name+'需要明确时辰，请选择时间后再生成。');
 if(m.coins&&(!Array.isArray(v.yao)||v.yao.length!==6||!v.yao.every(x=>[6,7,8,9].includes(x))))throw Error('请起卦或从初爻到上爻录入六个爻值。');
 const {year,month,day}=G.convert(v,false),unknown=v.hour===null;
 const at=end=>Solar.fromYmdHms(year,month,day,v.hour??(end?23:0),v.minute??(end?59:0),end?59:0).getLunar();
 const d=at(false),end=at(true);
 const term=ja(d.getPrevJieQi()),next=end.getPrevJieQi();
 if(['base','dun','ren'].includes(m.id)&&term!==ja(next)){
   a.change={name:ja(next),at:next.getSolar().toYmdHms().slice(11)};
   if(!a.charts[1])a.charts.push({...a.charts[0]});
 }else if(!['lu','liuyao','ren'].includes(m.id)){
   delete a.change;a.charts.length=1;
 }
 a.charts.forEach((c,i)=>{
   const l=i?end:d,prev=l.getPrevJieQi(),j=terms.indexOf(ja(prev));
   const t=l.getSolar().getJulianDay(),start=prev.getSolar().getJulianDay(),stop=l.getNextJieQi().getSolar().getJulianDay();
   Object.assign(c,{art:m.id,yao:m.coins?[...v.yao]:null,term:ja(prev),j,qi:ja(l.getPrevQi()),hou:Math.min(2,Math.max(0,Math.floor(3*(t-start)/(stop-start)))),
    yearStem:l.getYearGan(),yearBranch:l.getYearZhi(),month:l.getMonth(),day:l.getDay(),h:z.indexOf(c.pillars[3]?.z),
    utc:Date.UTC(year,month-1,day,(v.hour??0)-8,v.minute??0)});
   if(m.id==='base'&&!a.change){
     const last=Math.min(2,Math.max(0,Math.floor(3*(end.getSolar().getJulianDay()-start)/(stop-start))));
     if(last!==c.hou)c.houEnd=last;
   }
 });
 return a;
}
const twos=(s)=>s.split(' ');
const sounds=twos('海底潜金待浪平 炉中星火映窗明 林深自有栋梁材 路畔黄泥印履痕 剑气初凝石上霜 山头一炬照归程 涧水穿岩细有声 城上层泥护万家 白蜡初融见器形 柳条低拂渡头船 泉眼清凉出石间 瓦上新泥护雨眠 一声霹雳破沉云 松柏经霜见旧青 长河千里抱山行 沙深淘尽始逢金 山下炊烟起暮村 平野疏林接远岑 壁上新泥留燕迹 金箔轻铺满室辉 小灯一盏护微明 天河清浅绕星流 驿路黄尘记客踪 银钗金钏映妆台 桑柘成阴护小村 溪声浩荡下重峦 沙岸平铺印雁行 日照长空万里明 石榴花照小庭红 百川归海纳千帆');
const nayins=cycle.map(x=>L.NAYIN[x]);
function lu(c,topic){
 const [y,m,d,h]=c.pillars,home='寅卯巳午巳午申酉亥子'[gan.indexOf(y.g)],e=y.nayin.at(-1);
 const hit=c.pillars.filter(p=>p.z===home).map(p=>p.name).join('、');
 return {title:y.nayin+'笺',brief:y.g+y.z+'年 · '+y.nayin+' · 禄在'+home,
 overall:'年干'+y.g+'为禄，年支'+y.z+'为命，年柱纳音'+y.nayin+'为身。以年、日两柱的纳音对读，'+relation(e,d.nayin.at(-1))+'。'+(hit?'所见'+hit+'逢年干禄位。':'所见各支没有落在年干禄位上。'),
 lines:[line('年命 · '+y.nayin,[sounds[Math.floor(nayins.indexOf(y.nayin)/2)],'把年干支'+y.g+y.z+'合起来看，纳音取'+y.nayin+'。'+lights[ph.indexOf(e)][1]]),
 branch(home,'年禄 · '+home,'按十干禄位，'+y.g+'禄在'+home+'，借'+B.places[home][0]+'写景。'),
 paired(e,d.nayin.at(-1),'年日纳音','年为'+y.nayin+'，日为'+d.nayin+'，'),
 closing((h||m).nayin.at(-1),topic,'lu',(h?'时柱':'月柱')+(h||m).nayin)],
 tables:[table('年命与各柱纳音','柱位 干支 纳音 与年音关系',c.pillars.map(p=>[p.name,p.g+p.z,p.nayin,relation(e,p.nayin.at(-1))]))],
 note:'沿用立春换年。禄、命、身分取年干、年支、年柱纳音，另按年干查禄位。古式末句用'+(h?'时':'月')+'柱纳音五行。这里只比较纳音，不推古法格局与行运。'};
}
const seasons=twos('冬阳一线透疏林 雪尽溪桥雁影低 冰深泉底动微澜 柳眼初开向暖风 春雨沾衣草色新 雷过山中万窍开 花影平分昼夜长 清风吹绿陌头桑 一畦新雨润茶芽 绿阴初覆小池塘 麦穗微黄尚未齐 田间收种两相催 日长庭树午阴圆 轻风过竹送初蝉 暮雨翻荷洗暑尘 一叶随风报早秋 暑气渐收云自闲 露凝秋草一庭白 平分秋色照江天 凉入芦花雁字斜 霜染层林万叶丹 柴门渐掩北风来 松间初雪印归踪 满山飞雪护梅根');
function base(c,topic){
 const p=c.pillars[1],e=p.zhi,order=[0,1,4,3,2].map(i=>ph[(ph.indexOf(e)+i)%5]),q=c.hou;
 const names=['初候','二候','三候'],images=L.WU_HOU.slice(3*c.j,3*c.j+3),status='旺相休囚死';
 const other=c.houEnd,both=other!=null;
 const view=both?names[q]+'“'+images[q]+'”与'+names[other]+'“'+images[other]+'”':names[q]+' · '+images[q];
 const span=c.time==='时辰不详'?'当天':'该分钟';
 const change=span+'跨越估算的候界，'+view+'均有可能。';
 return {title:c.term+'物候',brief:c.term+' · '+view,
 overall:c.term+'在'+c.m+'月，按月支取'+e+'当令，'+order[1]+'相。日干'+c.dm+'属'+c.elem+'，在这套时令表中居“'+status[order.indexOf(c.elem)]+'”位。'+(both?change:'可借眼下的物候“'+images[q]+'”想一想自己的节奏。'),
 lines:[line(c.term,[seasons[c.j],c.term+'之后渐入'+terms[(c.j+1)%24]+'。四时缓缓相接，为下一段做准备时，也给眼前的事留出收尾的工夫。']),
 both?line('候界 · 物候',['一日风光两候分',change+'不指定其中一候。']):line(names[q]+' · 物候',[
 ['小径初闻履迹轻','最早的变化常常很小。把一个刚刚出现的迹象记下来，过几天再看看它的去向。'],
 ['一川渐满半篙深','事情正在成形。回看最初的打算，选出一件已经可以着手的事。'],
 ['风到前溪又一程','这一节已走过大半。收好用得上的经验，给下个阶段空出时间。']][q],'古人记此候为“'+images[q]+'”。'),
 element(e,c.m+'月 · '+e+'旺','依月支取当令之象。'),closing(c.elem,topic,'base','日干'+c.dm)],
 tables:[table('节内三候','候序 物候 进度',images.map((x,i)=>[names[i],x,both&&(i===q||i===other)?'可能':i===q?'此时':i<q?'已过':'将至'])),table('五行时令','旺 相 休 囚 死',[order])],
 note:'据相邻节气交接时刻将这一节气等分三段，近似划候。物候用历法库所列传统名称，不能代表当地实况。寅卯木、巳午火、申酉金、亥子水、辰戌丑未土。旺相休囚死是时令术语，不涉及人的安危。古式末句取日干五行。'};
}


// 以农历年月日时安命身宫、定局、安紫府两系。
const palaces=twos('命宫 兄弟 夫妻 子女 财帛 疾厄 迁移 交友 官禄 田宅 福德 父母');
const stars=twos('紫微 天机 太阳 武曲 天同 廉贞 天府 太阴 贪狼 巨门 天相 天梁 七杀 破军');
const starPoems=twos('北辰居定众星环 机杼声中巧织纹 晨光先到小楼东 磨成利器试秋风 一瓯清茗坐春风 竹影分明过粉墙 深院重门护旧藏 月入帘栊照细尘 花开别径引蜂来 细问溪源到石根 两岸相连一架桥 老树撑开半亩阴 一骑风前过险关 旧岸开渠引活泉');
const meanings=twos('定主次。众人各有想法时，先把最要紧的一项写在中间。 巧思。先画清步骤和衔接处，遇到变化便知道该改哪里。 分享。把已知的来龙去脉讲给同伴听，省去彼此猜测的时间。 执行。选一个可验收的目标，把承诺落到时间和数量上。 舒展。先让人感到可以自在说话，再去谈难办的事。 分寸。把愿意承担的范围提前说清，照顾彼此的感受。 收储。清点手里已有的人力与材料，分好位置，留点备用。 体察。留意话音的变化，也给没有说出口的意思一点时间。 好奇。顺着兴趣试一次新方法，体验之后再定去留。 辨析。意见相左时，先问清双方用的是不是同一个意思。 协调。摆出双方的需要，看看自己能在哪个环节搭一把手。 照应。传授经验时，给初学的人一次自己动手的机会。 决断。先想好遇到什么情况就停手，临到关头会更果断。 更新。旧办法不再合用时，挑一个可恢复的环节先改。');
function wei(c,topic){
 const month=Math.abs(c.month)+Number(c.month<0&&c.day>15),life=mod(1+month-c.h,12),body=(1+month+c.h)%12;
 const stem=b=>gan[(gan.indexOf(c.yearStem)%5*2+2+mod(b-2,12))%10];
 const tone=L.NAYIN[stem(life)+z[life]],k='  水木金土火'.indexOf(tone.at(-1)),fill=mod(-c.day,k);
 const emperor=mod(1+(c.day+fill)/k+(fill%2?-fill:fill),12),store=mod(4-emperor,12);
 const wheel=arr(12,()=>[]);
 [0,-1,-3,-4,-5,-8].forEach((d,i)=>wheel[mod(emperor+d,12)].push(stars[i]));
 [0,1,2,3,4,5,6,10].forEach((d,i)=>wheel[(store+d)%12].push(stars[i+6]));
 const here=b=>palaces[mod(life-b,12)],pick=b=>wheel[b].length?b:(b+6)%12;
 const focus=mod(life-[0,8,2,4,10][G.topics.indexOf(topic)],12);
 const desc=b=>here(b)+'在'+z[b]+(wheel[b].length?'，见':'，无主星，参对宫')+wheel[pick(b)].join('、');
 const first=wheel[pick(life)][0],idx=stars.indexOf(first);
 const pivot=focus===life?mod(life-6,12):focus,second=wheel[pick(pivot)].find(s=>s!==first)||wheel[pick(pivot)][0],j=stars.indexOf(second);
 const ju=tone.at(-1)+numbers[k]+'局';
 return {title:first+'入笺',brief:'命在'+z[life]+' · 身在'+z[body]+' · '+ju,
 overall:desc(life)+'。身宫落在'+z[body]+'（'+here(body)+'）。'+desc(pivot)+'，把两处的意象放在一起看。',
 lines:[line(first+' · '+(pick(life)===life?'命宫':'对宫'),[starPoems[idx],'从命宫'+(life===pick(life)?'取':'借对宫')+first+'，这里读作'+meanings[idx]]),
 branch(z[body],'身宫 · '+z[body],'身宫与'+here(body)+'同在'+z[body]+'位。'),
 second===first?element(el(z[pivot]),here(pivot)+' · '+z[pivot],'命迁一线同参'+first+'，再看'+z[pivot]+'位的五行。'):line(here(pivot)+' · '+second,[starPoems[j],(pivot===pick(pivot)?'此宫见':'此宫无主星，借对宫')+second+'，取其'+meanings[j]]),
 closing(el(z[focus]),topic,'wei',here(focus)+'在'+z[focus]+'，')],
 tables:[table('十二宫与十四主星','宫位 宫干支 主星 身宫',palaces.map((name,i)=>{const b=mod(life-i,12);return [name,stem(b)+z[b],wheel[b].join('、')||'无主星',b===body?'身宫':'—']}))],
 note:'农历正月从寅起，顺数至生月，逆时定命、顺时定身。以春节换年，闰月十六日起按下月安宫，日期仍取本日。命宫纳音'+tone+'，得'+ju+'。生数'+c.day+'补'+fill+'，紫微在'+z[emperor]+'，天府在'+z[store]+'。综合参迁移，事业看官禄，姻缘看夫妻，财运看财帛，学业借福德看心性。古式末句取所问宫支五行。只排本命主星，不另排辅煞与限运。',
 sources:[['安星法对读','https://ziweiscience.com/index.php/2024/06/25/anxingfa/']]};
}
const degrees=v=>(Math.round(mod(v,360)*100)%36000/100).toFixed(2)+'°';
function fourPoints(t){
 const T=t.tt/36525;
 const north=125.0445479-1934.1362891*T+.0020754*T**2+T**3/467441-T**4/60616000;
 const apogee=263.3532465+4069.0137287*T-.01032*T**2-T**3/80053+T**4/18999000;
 return [north+180,north,apogee,189.47383189446+t.ut*126.720777/3600].map(x=>mod(x,360));
}
const zodiac=twos('白羊 金牛 双子 巨蟹 狮子 室女 天秤 天蝎 人马 摩羯 宝瓶 双鱼');
const moonNames=twos('朔前后 娥眉月 上弦前后 盈凸月 望前后 亏凸月 下弦前后 残月');
const moonPoem=twos('月隐重云待复明 新月如钩挂柳梢 半轮清影上东墙 一轮将满尚留弓 满庭明月照人归 月过中天照旧桥 半窗残月落西楼 晓月依稀伴远星');
const moonText=twos('暂时看不到轮廓时，可以先在心里把方向定下来。 轮廓才露出一点，给刚萌生的念头再添一笔。 已能看见一半。检视眼前的进度，想想还有哪一面尚待补齐。 离圆满只差一点，找一个肯挑错的人替你看最后一遍。 月光照得最满时，把已经做好的部分拿出来分享。 亮处渐收，适合从满满的行程里挑出最值得保留的一项。 收尾也有章法，用一张清单把未尽的心愿安放好。 让已经过去的事沉淀下来，留点空白给下一次出发。');
function star(c,topic){
 const A=node?require('./assets/astronomy.js'):root.Astronomy;
 const t=A.MakeTime(new Date(c.utc));
 const bodies=['Sun','Moon','Jupiter','Mars','Saturn','Venus','Mercury'];
 const titles=twos('日 月 木星 火星 土星 金星 水星 罗睺 计都 月孛 紫炁');
 const degreesAll=bodies.map(b=>A.Ecliptic(A.GeoVector(b,t,true)).elon).concat(fourPoints(t));
 const sign=i=>Math.floor(mod(degreesAll[i],360)/30),house=i=>'戌酉申未午巳辰卯寅丑子亥'[sign(i)];
 const dist=(i,j)=>Math.abs(mod(degreesAll[i]-degreesAll[j]+180,360)-180);
 const close=(i,a)=>a.sort((x,y)=>dist(i,x)-dist(i,y))[0];
 const near=close(1,[2,3,4,5,6]),point=close(0,[7,8,9,10]);
 const angle=mod(degreesAll[1]-degreesAll[0],360),p=Math.floor((angle+22.5)/45)%8;
 const solar=house(0),lunar=house(1);
 const extras=[
 ['两岸回望水云间','降交点借作从外转向内的时刻，适合收一收分散的心思。'],
 ['云开一线见高天','升交点借作跨过边界的时刻，试着在熟悉的圈子外听一种看法。'],
 ['月行远处看山小','借月球远地点作远观之意。将眼前的小事放到一年的尺度上看一次。'],
 ['悠悠紫气过重关','紫炁按匀速推移，借它写日积月累。给重要的小事定一个固定时刻。']];
 return {title:'日月同观',brief:'日入'+solar+' · 月入'+lunar+' · '+moonNames[p],
 overall:'太阳在'+zodiac[sign(0)]+'宫，月亮在'+zodiac[sign(1)]+'宫。月比日顺行相差'+degrees(angle)+'，约为'+moonNames[p]+'。五星中，'+titles[near]+'与月亮的黄经差最小，为'+degrees(dist(1,near))+'。',
 lines:[line('月相 · '+moonNames[p],[moonPoem[p],moonText[p]]),element(ph[near-2],'五曜 · '+titles[near],'五曜中取黄经最接近月亮的'+titles[near]+'入诗。'),
 line('四余 · '+titles[point],extras[point-7],'四余中，'+titles[point]+'与太阳的黄经差最小，约'+degrees(dist(0,point))+'。'),closing(el(lunar),topic,'star','月在'+lunar+'宫，')],
 tables:[table('七政与四余 · 回归黄道','星曜 黄经 黄道宫 宫支',degreesAll.map((v,i)=>[titles[i],degrees(v),zodiac[sign(i)],house(i)]))],
 note:'七政用 Astronomy Engine 2.1.19 计算地心视黄经，春分点起十二等宫。月相按日月黄经差分八段。四余为推算点，依《清史稿》卷五十所载修订名目，以计都为月球平升交点、罗睺为其对点，月孛为平远地点。紫炁依清历日行约 126.720777 角秒匀推，历元近似取 1743 年 12 月 23 日北京地方平时零点。远近仅比较黄经差，古式末句取月宫支五行。未排地平命宫、宿度与限运。',
 sources:[['《清史稿》卷五十','https://zh.wikisource.org/zh-hant/清史稿/卷50'],['星历算法','https://github.com/cosinekitty/astronomy/blob/master/source/js/README.md'],['月球平轨道要素','https://pymeeus.readthedocs.io/en/latest/_modules/pymeeus/Moon.html']]};
}


// 位 0 是初爻，阴 0 阳 1。卦序表每对字为上卦、下卦。
const tri='坤震坎兑艮离巽乾',triEl='土木水金土火木金',nature='地雷水泽山火风天',prior='乾兑离震巽坎艮坤';
const order=twos('乾乾 坤坤 坎震 艮坎 坎乾 乾坎 坤坎 坎坤 巽乾 乾兑 坤乾 乾坤 乾离 离乾 坤艮 震坤 兑震 艮巽 坤兑 巽坤 离震 艮离 艮坤 坤震 乾震 艮乾 艮震 兑巽 坎坎 离离 兑艮 震巽 乾艮 震乾 离坤 坤离 巽离 离兑 坎艮 震坎 艮兑 巽震 兑乾 乾巽 兑坤 坤巽 兑坎 坎巽 兑离 离巽 震震 艮艮 巽艮 震兑 震离 离艮 巽巽 兑兑 巽坎 坎兑 巽兑 震艮 坎离 离坎');
const hexNames=order.map(([a,b])=>tri.indexOf(a)*8+tri.indexOf(b));
const trigram=bits=>tri[bits>>3]+tri[bits&7];
const hex=x=>gloss[hexNames.indexOf(x)],name=x=>hex(x)[0];
const dir=x=>nature[x>>3]+nature[x&7];
const gua=(tag,x)=>line(tag+' · '+name(x),hex(x).slice(1),dir(x)+'为'+name(x)+'。');
const seats='初二三四五上';
const strokes=['⚋','⚊'];
function cast(yao){
 const bits=yao.reduce((x,v,i)=>x|((v&1)<<i),0),moves=arr(6,i=>i).filter(i=>[6,9].includes(yao[i]));
 const change=moves.reduce((x,i)=>x^(1<<i),bits);
 const mutual=((bits>>1)&7)|(((bits>>2)&7)<<3);
 return {bits,moves,change,mutual};
}
function timeHex(c){
 const u=z.indexOf(c.yearBranch)+1+Math.abs(c.month)+c.day,total=u+c.h+1;
 const num=n=>tri.indexOf(prior[(n-1)%8]);
 const bits=num(u)*8+num(total);
 return arr(6,i=>i===(total-1)%6?((bits>>i)&1?9:6):((bits>>i)&1?7:8));
}
const trigLines=twos('厚土平铺万里田 春雷一鼓醒千门 溪流百折自归川 泽畔风来起笑声 山色无言定客心 一点明光穿晓雾 风入疏帘不动尘 天开万里任鹏飞');
const trigText=twos('地能承载。先听懂别人的托付，再看看哪部分自己接得住。 雷声催动。把迟迟没动的那一步拆小，先动手做五分钟。 水行险处，先探清深浅。备下一条退路，行动时才从容。 泽水相通。试着把话说得温和一点，请对方谈谈不同看法。 山有止意。事先约定何时收手，走到界限便歇一歇。 火能照物。找一份可以核对的资料，看清问题出在何处。 风能入隙。与其一次说尽，试着分几次了解细节。 天行不息。为想做的事留出固定时间，在重复中积累功夫。');
const trigLine=(t,tag,pre)=>line(tag+' · '+tri[t],[trigLines[t],trigText[t]],pre);
const palaceMasks=[0,1,3,7,15,31,23,16],world=[5,0,1,2,3,4,3,2];
const families=twos('兄弟 子孙 妻财 官鬼 父母'),beasts=twos('青龙 朱雀 勾陈 螣蛇 白虎 玄武');
const branches=twos('未巳卯丑亥酉 子寅辰午申戌 寅辰午申戌子 巳卯丑亥酉未 辰午申戌子寅 卯丑亥酉未巳 丑亥酉未巳卯 子寅辰午申戌');
function najia(bits,dm){
 const idx=palaceMasks.findIndex(x=>((bits^x)>>3)===((bits^x)&7)),palace=(bits^palaceMasks[idx])&7;
 const shi=world[idx],ying=(shi+3)%6,first=[0,0,1,1,2,3,4,4,5,5][gan.indexOf(dm)];
 const rows=arr(6,i=>{
  const t=i<3?bits&7:bits>>3,b=branches[t][i],s=(i<3?'乙庚戊丁丙己辛甲':'癸庚戊丁丙己辛壬')[t];
  return {stem:s,b,e:el(b),kin:families[rel(triEl[palace],el(b))],beast:beasts[(first+i)%6]};
 });
 return {shi,ying,rows,palace};
}
function oracle(c,topic){
 const isMei=c.art==='mei',yao=isMei?timeHex(c):c.yao;
 const {bits:x,moves,change:y,mutual:u}=cast(yao),lo=x&7,hi=x>>3;
 const moving=moves.map(i=>seats[i]).join('、'),variant=moves.length>0;
 const brief=name(x)+(variant?' → '+name(y):' · 静卦')+' · '+(variant?moving+'爻动':'六爻皆静');
 const title=name(x)+(variant?'之'+name(y):'静观');
 const draw=i=>[seats[i]+'爻',String(yao[i]),strokes[x>>i&1]+(moves.includes(i)?(yao[i]===6?' ×':' ○'):''),strokes[y>>i&1]];
 const tables=[table('六爻图 · 初爻在下','爻位 爻值 '+name(x)+'卦 '+(variant?name(y)+'卦':'原卦'),arr(6,j=>draw(5-j)))];
 const key='爻值自下而上为 '+yao.join('、')+'。六为老阴，九为老阳，遇老则变，七阳八阴不变。';
 if(c.art==='liuyao'){
   const {shi,ying,rows,palace}=najia(x,c.dm),a=rows[shi],b=rows[ying],d=c.pillars[2];
   const kin=twos('同伴与竞争 表达与舒展 资源与安排 责任与规则 资料与支持');
   const who=(v,i,t)=>t+'在'+seats[i]+'爻，'+v.stem+v.b+'属'+v.e+'，为'+v.kin+'，借指'+kin[families.indexOf(v.kin)]+'。';
   const pos=i=>i===shi?'世':i===ying?'应':'';
   return {title:name(x)+'卦笺',brief:tri[palace]+'宫 · '+brief,
   overall:dir(x)+'为'+name(x)+'，归'+tri[palace]+'宫，宫属'+triEl[palace]+'。世爻看自己，应爻看对面，二者为'+relation(a.e,b.e)+'。'+(variant?moving+'爻发动，变为'+name(y)+'卦。':'六爻皆静，先看当前的相处方式。'),
   lines:[branch(a.b,'世 · '+a.kin,who(a,shi,'世')),branch(b.b,'应 · '+b.kin,who(b,ying,'应')),paired(a.e,b.e,'世应关系','按世、应地支看，'),closing(a.e,topic,'liuyao','世爻'+a.b)],
   tables:[table('纳甲装卦 · '+c.m+'月 '+d.g+d.z+'日','爻位 本卦 纳甲 六亲 六神 之卦',arr(6,j=>{const i=5-j,v=rows[i],g=draw(i);return [seats[i]+pos(i),g[2],v.stem+v.b+v.e,v.kin,v.beast,g[3]]}))],
   note:key+'按本卦八宫定位世应，以宫五行定六亲，日干起六神。古式以世应取象并用世爻五行收句，本表只列世应、六亲。赠联可按来意参看明爻，未推旺衰与应期。',
   sources:[['纳甲与世应规则','https://lhttjdr.github.io/calendar/docs/folk/liuyao']]};
 }
 if(isMei){
   const a=moves[0]<3?hi:lo,b=moves[0]<3?lo:hi,e=triEl[a],f=triEl[b];
   const sum=z.indexOf(c.yearBranch)+1+Math.abs(c.month)+c.day;
   tables.unshift(table('本、互、变卦','卦象 卦名 上卦 下卦',[x,u,y].map((n,i)=>[['本卦','互卦','变卦'][i],name(n),tri[n>>3],tri[n&7]])));
   return {title,brief:name(x)+' · 互'+name(u)+' · 变'+name(y),
    overall:'本卦'+name(x)+'，'+moving+'爻动。'+tri[a]+e+'为体，'+tri[b]+f+'为用，'+['体用比和','体生用','体克用','用克体','用生体'][rel(e,f)]+'。以'+name(u)+'看过程，以'+name(y)+'看变化后的另一种走法。',
    lines:[gua('本卦',x),paired(e,f,'体用','以体为己、以用为事，'),gua('变卦',y),closing(e,topic,'mei','体卦'+tri[a])],tables,
    note:'农历年支'+c.yearBranch+'取'+(z.indexOf(c.yearBranch)+1)+'，月取'+Math.abs(c.month)+'，日取'+c.day+'，合'+sum+'，除八取上卦。加'+z[c.h]+'时数'+(c.h+1)+'得'+(sum+c.h+1)+'，除八取下卦，除六取动爻。余零取末位，闰月按同月数。二三四爻为下互、三四五爻为上互。动爻所在为用，静者为体。古式末句取体卦五行。',
    sources:[['《梅花易数》卷一','https://zh.wikisource.org/zh-hans/梅花易數/卷一']]};
 }
 const changed=variant?gua('之卦',y):trigLine(hi,'上卦','上卦用来看外部环境。');
 return {title,brief,overall:dir(x)+'为'+name(x)+'，下'+tri[lo]+'上'+tri[hi]+'。'+(variant?moving+'爻动，变为'+dir(y)+name(y)+'。先看眼下的处境，再想一想变化后该如何回应。':'六爻皆静，合看上下两象，想一想哪些条件值得保持。'),
 lines:[gua('本卦',x),trigLine(lo,'下卦','下卦借作自己可以先动手的地方。'),changed,closing(triEl[y>>3],topic,'yi',name(y)+'的上卦'+tri[y>>3])],tables,
 note:key+'本笺参照《大象》取象，多爻动时一并变卦，不另择单条爻辞断事。古式末句取'+(variant?'之':'本')+'卦上卦的五行。日期不参与定卦，干支可影响新版诗句的措辞。',
 sources:[['《周易》大象','https://zh.wikisource.org/zh-hans/周易/大象']]};
}


// 时家转盘。符头五日一换，局数按节气和三元取表。
const juTable=twos('174 285 396 852 963 174 396 417 528 417 528 639 936 825 714 258 147 936 714 693 582 693 582 471');
const ring=[1,8,3,4,9,2,7,6],doors='休生伤杜景死惊开',sky='蓬任冲辅英芮柱心',gods=twos('值符 腾蛇 太阴 六合 白虎 玄武 九地 九天');
const house=' 坎坤震巽中乾兑艮离',houseEl=' 水土木木土金金土火';
const doorLines=twos('倦鸟归林月满溪 春风到处草初萌 竹过锋刃更分明 小院深深护嫩苗 晴光铺展锦屏开 落叶归根护旧林 一声钟响醒行人 推窗便见远山青');
const doorText=twos('休息。给自己留点安静的时间，把没想透的事再过一遍。 生长。把有限的时间用在已经有一点起色的事情上。 修整。看看话语或步骤中哪里太急，给彼此留点余地。 收束。先在小范围里把准备工作做足，等想法成熟再分享。 呈现。把要点做成一张图或一个例子，让人一眼看懂。 结束。给迟迟没有收尾的事情做个小结，把能留下的经验带走。 提醒。突然听到的消息值得再核实一次，等听到完整经过再行动。 打开。给最关键的那个人发一个明确的邀请，事情就有了入口。');
function dun(c,topic){
 const [, ,d,h]=c.pillars,index=cycle.indexOf(d.g+d.z),hour=cycle.indexOf(h.g+h.z);
 const yuan=Math.floor(index/5)%3,ju=Number(juTable[c.j][yuan]),sign=c.j<12?1:-1;
 const order='戊己庚辛壬癸丁丙乙',earth=Array(10),find=i=>ring.indexOf(i===5?2:i);
 [...order].forEach((v,i)=>earth[1+mod(ju-1+i*sign,9)]=v);
 const xun=Math.floor(hour/10),key=order[xun],origin=earth.indexOf(key),pos=find(origin);
 const starAt=find(earth.indexOf(h.g==='甲'?key:h.g)),doorAt=find(1+mod(origin-1+sign*(hour%10),9));
 const label=i=>house[i]+numbers[i]+'宫',door=doors[pos]+'门',star=origin===5?'天禽':'天'+sky[pos];
 const juName=(sign===1?'阳':'阴')+'遁'+numbers[ju]+'局',e=houseEl[ring[doorAt]];
 const cell=i=>{
  if(i===5)return [label(i),'寄坤','—','—','—',earth[5]];
  const p=ring.indexOf(i),s=mod(p-starAt+pos,8),b=ring[s];
  return [label(i),gods[mod((p-starAt)*sign,8)],b===2?'芮·禽':'天'+sky[s],doors[mod(p-doorAt+pos,8)]+'门',earth[b]+(b===2?'·'+earth[5]:''),earth[i]];
 };
 const seq=[4,9,2,3,5,7,8,1,6];
 return {title:door+'观局',brief:juName+' · '+star+' · '+door,
 overall:c.term+'期间，日符头为'+gz(index-index%5)+'，取'+'上中下'[yuan]+'元'+juName+'。值符'+star+'落'+label(ring[starAt])+'，值使'+door+'落'+label(ring[doorAt])+'。这首诗从当值的门和它落下的宫读起。',
 lines:[line('值使 · '+door,[doorLines[pos],'此局以'+door+'为值使，借它提示'+doorText[pos]]),
 trigLine(tri.indexOf(house[ring[starAt]]),'值符落宫',star+'随时干落'+label(ring[starAt])+'。'),
 paired(houseEl[ring[pos]],e,'门与宫',door+'属'+houseEl[ring[pos]]+'，所落宫属'+e+'，'),closing(e,topic,'dun',label(ring[doorAt]))],
 tables:[{...table('九宫转盘 · 上南下北','宫位 八神 九星 八门 天盘 地盘',seq.map(cell)),grid:true}],
 note:'按时家转盘拆补，遇节气换局，甲己符头定三元。时柱'+h.g+h.z+'在'+gz(10*xun)+'旬，遁于'+key+'。中五寄坤，天禽随天芮。古式末句取值使所落宫的五行。休、生、伤、杜、景、死、惊、开是传统门名，只取象意，不作人身吉凶判断。',
 sources:[['时家转盘方法参照','https://github.com/SpenserCai/qimen-rs']]};
}
function ren(c,topic){
 const qi=terms.indexOf(c.qi),general=z[mod(1-qi/2,12)],day=c.dm+c.pillars[2].z;
 const R=node?require('./assets/liuren.js'):root.LiuRen;
 const {siKe:k,sanChuan:s,tianDiPan:p}=R.getLiuRenByYueJiang(general,z[c.h],day,c.m);
 const three=[s.chuChuan,s.zhongChuan,s.moChuan],labels=['初传','中传','末传'],steps=three.map(v=>v[0]);
 const parts=steps.map((b,i)=>branch(b,labels[i]+' · '+b,labels[i]+'取'+b+el(b)+'，借来看'+['起因','经过','收束'][i]+'。'));
 // 伏吟等同一地支复现时，区分叙事位置。
 if(new Set(steps).size<3){
  if(steps[0]===steps[1])parts[1]=line('中传 · '+steps[1],['再到桥边听水声','中传与初传同见'+steps[1]+'，经过仍牵着起头的事。换个人讲讲经过，看看哪里被忽略。']);
  if(steps.slice(0,2).includes(steps[2]))parts[2]=line('末传 · '+steps[2],['一程归处认来踪','末传又遇'+steps[2]+'，回到最初的问题，看看现在能否给它一个新回答。']);
 }
 return {title:'三传入笺',brief:general+'将加'+z[c.h]+' · '+steps.join(' → '),
 overall:c.qi+'后用'+general+'将，加在'+z[c.h]+'时。'+day+'日得'+s.keTi+'课，初传'+steps[0]+'，中传'+steps[1]+'，末传'+steps[2]+'。从起因到收束，依次为'+steps.map(el).join('、')+'。',
 lines:[...parts,closing(el(steps[2]),topic,'ren','末传'+steps[2])],
 tables:[table('四课 · 自右向左读','课次 四课 三课 二课 一课',[['上神',...arr(4,i=>k['ke'+(4-i)][0][0])],['下神',...arr(4,i=>k['ke'+(4-i)][0][1])]]),
 table('三传 · '+s.keTi,'次序 地支 天将 六亲 遁干',three.map((a,i)=>[labels[i],...a.map(v=>v||'空')])),
 table('天地盘','地盘 天盘 天将',Object.keys(p.diPan).map(i=>[p.diPan[i],p.tianPan[i],p.tianJiang[i]]))],
 note:'按中气换月将，月将加占时，取日干支及其上神立四课。三传按 liuren-ts-lib 3.1.0 内置课表，涉害等取法与部分传本有别。古式分读三传地支，末句取末传五行，不据此断具体应期。',
 sources:[['六壬课表与算法','https://github.com/look-fate/liuren-ts-lib']]};
}
const calculators={lu,wei,star,base,yi:oracle,liuyao:oracle,mei:oracle,dun,ren};
function read(c,topic='综合'){
 if(!G.topics.includes(topic))throw Error('请选择所问事项。');
 if(!c.art||c.art==='zi')return G.read(c,topic);
 const r=calculators[c.art](c,topic);
 return {...r,topic,poem:r.lines.map((s,i)=>s.line+(i%2?'。':'，')).join('\n')};
}
const api={calculate,read,methods,method,cast,najia,hexNames,timeHex,fourPoints};
if(node)module.exports=api;else root.MingArts=api;
})(globalThis);
