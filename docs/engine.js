/* 历法与撰句分离。排盘只用 Civil time (UTC+8)，不读取运行设备的时区。 */
(function (root) {
  'use strict';
  const node = typeof module === 'object';
  const { Solar, Lunar, LunarYear, LunarUtil } = node ? require('./assets/lunar.js') : root;
  const book = node ? require('./verses.js') : root.MingBook;
  const { urls } = node ? require('./catalog.js') : root.MingCatalog;
  const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥', elements = '木火土金水';
  const pad = x => String(x).padStart(2,'0');
  const phase = x => LunarUtil.WU_XING_GAN[x] || LunarUtil.WU_XING_ZHI[x];
  const rootUrl = 'https://zh.wikisource.org/zh-hans/';
  const yuan = rootUrl + '淵海子平#', san = rootUrl + '三命通會/卷二#', four = rootUrl + '三命通會/卷四#';
  const refs = {
    day: ['《渊海子平》论日为主', yuan + '论日为主'],
    hidden: ['《渊海子平》又地支藏遁歌', yuan + '又地支藏遁歌'],
    season: ['《渊海子平》论月令', yuan + '论月令'],
    stem: ['《滴天髓阐微》通神论·天干',urls.di],
    month: ['《子平真诠》论用神',urls.zhen],
    yin: ['《子平真诠》论阴阳生克',urls.yin],
    method: ['《命理约言》看命总法',urls.yue],
    nayin: ['《五行精纪》卷一',urls.jing],
    nayinSan: ['《三命通会》总论纳音',rootUrl+'三命通會/卷一#总论纳音'],
    heaven: ['《淮南子》天文训',rootUrl+'淮南子/天文訓'],
    cycles: ['《五行大义》卷二',rootUrl+'五行大義/2'],
    time: ['《三命通会》论遁月时', san + '论遁月时'],
    place: ['《三命通会》十二支分配地理', san + '十二支分配地理'],
    三合: ['《三命通会》论支元三合', san + '论支元三合'],
    六合: ['《三命通会》论支元六合', san + '论支元六合'],
    相冲: ['《三命通会》论冲击', san + '论冲击'],
    ...Object.fromEntries([...elements].map(x=>[x,['《三命通会》卷四·论'+x, four+'论'+x]]))
  };
  for (const stem of GAN) for (const season of '春夏秋冬') {
    const title='三'+season+stem+phase(stem);
    refs[title]=['《穷通宝鉴》'+title,rootUrl+'穷通宝鉴#'+title];
  }
  const jie=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];
  for(const term of jie) refs[term]=['《月令七十二候集解》'+term,rootUrl+'月令七十二候集解#'+({惊蛰:'驚蟄',芒种:'芒種'}[term]||term)];
  const trines = ['申子辰','亥卯未','寅午戌','巳酉丑'];
  const opposing = ['子午','丑未','寅申','卯酉','辰戌','巳亥'];
  const pairs = ['子丑','寅亥','卯戌','辰酉','巳申','午未'];
  function months(year, lunar) {
    if (lunar) return LunarYear.fromYear(year).getMonthsInYear().map(m=>{
      const i=m.getMonth();
      return {i, label: (i<0?'闰':'')+LunarUtil.MONTH[Math.abs(i)]+'月', days:m.getDayCount()};
    });
    return Array.from({length:12},(_,k)=>({i:k+1,label:(k+1)+'月',days:new Date(Date.UTC(year,k+1,0)).getUTCDate()}));
  }
  function convert(input, toLunar) {
    const {year,month,day,lunar}=input;
    if (![year,month,day].every(Number.isInteger) || year<1900 || year>2100 || typeof lunar!=='boolean')
      throw Error('请检查出生年月日。');
    const item=months(year,lunar).find(m=>m.i===month);
    if (!item || day<1 || day>item.days) throw Error('该月份没有这一天，请重新选择日期。');
    if (lunar===toLunar) return {...input};
    const d=lunar?Lunar.fromYmd(year,month,day).getSolar():Solar.fromYmd(year,month,day).getLunar();
    return {...input,lunar:toLunar,year:d.getYear(),month:d.getMonth(),day:d.getDay()};
  }
  // 五行相生次序。同行、我生、我克、克我、生我，分阴阳异同。
  const gods = [['比肩','劫财'],['食神','伤官'],['偏财','正财'],['七杀','正官'],['偏印','正印']];
  const categories=['比劫','食伤','财星','官杀','印星'];
  function relation(a,b) {
    const delta=(elements.indexOf(phase(b))-elements.indexOf(phase(a))+5)%5;
    const same=GAN.indexOf(a)%2===GAN.indexOf(b)%2;
    const x=phase(a),y=phase(b);
    const label=[x+'与'+y+'同属一行',x+'生'+y,x+'克'+y,y+'克'+x,y+'生'+x][delta];
    return {god:gods[delta][same?0:1],label:label+'，阴阳'+(same?'相同':'相异')};
  }
  function links(branches) {
    const hits=[];
    for (const [type,sets] of [['三合',trines],['相冲',opposing],['六合',pairs]]) {
      for (const id of sets) {
        if ([...id].every(z=>branches.includes(z))) hits.push({type,id,label:id+type});
      }
    }
    // 只作文学选材，非命理吉凶的优先级。
    return hits.sort((a,b)=>Number(b.id.includes(branches[2]))-Number(a.id.includes(branches[2])));
  }
  function calculate(input) {
    const {year,month,day,hour,minute}=convert(input,false);
    const unknown=hour===null;
    if (!unknown && (![hour,minute].every(Number.isInteger) || hour<0 || hour>23 || minute<0 || minute>59))
      throw Error('请填写北京时间，或勾选时辰不详。');
    if(year<1901 || year>2099) throw Error('可推算的公历日期为 1901 年至 2099 年，请调整生辰。');
    const instant=(h,m,s)=>Solar.fromYmdHms(year,month,day,h,m,s).getLunar();
    const start=instant(unknown?0:hour,unknown?0:minute,0);
    const end=instant(unknown?23:hour,unknown?59:minute,59);
    function chart(d) {
      const eight=d.getEightChar();
      eight.setSect(2);
      const names=['年柱','月柱','日柱','时柱'];
      const p=[eight.getYear(),eight.getMonth(),eight.getDay()];
      if(!unknown) p.push(eight.getTime());
      const dm=p[2][0], elem=phase(dm);
      const pillars=p.map(([g,z],i)=>({
        name:names[i],g,z,gan:phase(g),zhi:phase(z),hidden:LunarUtil.ZHI_HIDE_GAN[z].join(''),
        god:i===2?'日主':relation(dm,g).god,nayin:LunarUtil.NAYIN[g+z]
      }));
      const m=p[1][1], season='春夏秋冬'[Math.floor(((ZHI.indexOf(m)+10)%12)/3)];
      const branches=p.map(x=>x[1]);
      const matches=links(branches);
      const other=unknown?1:3, g=p[other][0], r=relation(dm,g);
      const tally=Object.fromEntries([...elements].map(e=>[e,[...p.join('')].filter(x=>phase(x)===e).length]));
      return {pillars,dm,elem,season,m,matches,tally,god:r.god,other,g,reason:r.label,
        solar:d.getSolar().toYmd(),lunar:d.getYear()+'年'+d.getMonthInChinese()+'月'+d.getDayInChinese(),
        time:unknown?'时辰不详':pad(hour)+':'+pad(minute)+' '+p[3][1]+'时',
        codes:p.join(' '),prev:d.getPrevJie().getName(),next:d.getNextJie().getName()};
    }
    const first=chart(start);
    const result={input:{...input},charts:[first]};
    if(start.getMonthInGanZhiExact()!==end.getMonthInGanZhiExact() || start.getYearInGanZhiExact()!==end.getYearInGanZhiExact()) {
      const term=start.getNextJie();
      result.change={name:term.getName(),at:term.getSolar().toYmdHms().slice(11)};
      result.charts.push(chart(end));
    }
    return result;
  }
  // 将原典的观察角度放回当前四柱，不依单一条目定格局或吉凶。
  function readings(c) {
    const {m,pillars,dm,elem,season,prev,next}=c;
    const main=pillars[1].hidden[0],visible=pillars.filter((p,i)=>i!==2&&p.g===main);
    const status=visible.length?'也见于'+visible.map(p=>p.name[0]+'干').join('、'):'在已知的其他柱天干中未见';
    const pos=jie.indexOf(prev);
    const label='孟仲季'[pos%3]+season;
    const chapter='三'+season+dm+elem;
    const order=['正','二','三','四','五','六','七','八','九','十','十一','十二'][pos];
    const day=pillars[2];
    return [
      {name:'月支藏干',text:m+'中藏'+[...pillars[1].hidden].join('、')+'。按排盘库的藏干次序，取'+main+phase(main)+'为本气，对'+dm+elem+'日主而言是'+relation(dm,main).god+'。'+main+status+'。这里只核对本气是否在年、月、时干中出现，不凭这一项定格局。',refs:['hidden','month','method']},
      {name:'四时调候',text:'从'+prev+'到下一节'+next+'为'+m+'月，属'+label+'。查《穷通宝鉴》时，可从〈'+chapter+'〉找'+order+'月的论述。这里按交节分月，不能直接套用农历月份。',refs:[prev,chapter]},
      {name:'日主与纳音',text:'单看日干'+dm+'，日主属'+elem+'。把日柱'+day.g+day.z+'作为一组查六十甲子，纳音为'+day.nayin+'。两种名称取法不同，纳音不计入明字五行，也不用于改写判词。',refs:['heaven','nayin','nayinSan']}
    ];
  }
  function read(c,topic='综合') {
    const idx=book.topics.indexOf(topic);
    if(idx<0) throw Error('请选择所问事项。');
    const {dm,elem,m,season,matches,pillars,god,g,other,reason}=c;
    const [l1,e1]=book.stems[dm], [title,l2,e2]=book.seasons[elem+season];
    const hit=matches[0], z=pillars[2].z, [place,scene,thought]=book.places[z];
    const [l3,e3]=hit?book.links[hit.id]:[scene,thought];
    const [l4,e4]=book.endings[god].slice(idx*2,idx*2+2);
    const source=other===3?'时干':'月干';
    const earlier=other===3?1:0;
    const a=gods.findIndex(pair=>pair.includes(pillars[earlier].god));
    const b=gods.findIndex(pair=>pair.includes(god));
    const overall=book.overall[categories[a]][b];
    const overviewRule=(earlier?'月干':'年干')+pillars[earlier].g+'为'+pillars[earlier].god+'（'+categories[a]+'），'+source+g+'为'+god+'（'+categories[b]+'）。总批将两组含义合读，采用本系统撰写的二十五种组合。';
    const lines=[
      {line:l1,text:e1,tag:dm+elem+'日主',why:'日柱为'+dm+z+'，取日干'+dm+'为日主。'+dm+'属'+(GAN.indexOf(dm)%2?'阴':'阳')+elem+'，首句借其气质写景。',refs:['day','stem']},
      {line:l2,text:e2,tag:m+'月 · '+season+elem,why:c.prev+'至'+c.next+'为'+m+'月。以月支定四时，再将日主的'+elem+'放在'+season+'季里取象。',refs:['season',elem]},
      {line:l3,text:e3,tag:hit?hit.label:z+' · '+place,why:hit?'地支见'+[...hit.id].join('、')+'，取'+hit.type+'的'+({三合:'汇聚',相冲:'相向',六合:'相合'})[hit.type]+'之意。这里只作比喻，不据此断吉凶或合化。':'所见地支没有成组的三合、六冲或六合，改用日支“'+z+'”的地理意象“'+place+'”入句。',refs:[hit?hit.type:'place']},
      {line:l4,text:e4,tag:topic+' · '+god,why:(other===1?'时辰不详，改取月干。':'')+'日干'+dm+elem+'与'+source+g+phase(g)+'，'+reason+'，按十神通称为'+god+'。末句据此回应所问。',refs:['cycles','yin']}
    ];
    return {title,topic,overall,overviewRule,lines,readings:readings(c),poem:lines.map((x,i)=>x.line+(i%2?'。':'，')).join('\n')};
  }
  const api={calculate,read,convert,months,refs,relation,links,topics:book.topics,dayNames:LunarUtil.DAY,branches:ZHI};
  if(node) module.exports=api;
  else root.GuanMing=api;
})(globalThis);
