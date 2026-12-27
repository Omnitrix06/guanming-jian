/* 只呈现引擎返回的选项、盘面与古籍条目。用户输入不拼入链接和标签。 */
(function(){
'use strict';
const V=window.MingReview,G=window.GuanMing,$=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
function stamp(v){
 if(!v||v.hour===null)return '';
 const t=G.convert(v,false);
 return t.year+'-'+pad(t.month)+'-'+pad(t.day)+'T'+pad(t.hour)+':'+pad(t.minute);
}
function clock(id,caption,v){
 return '<label class="vField">'+caption+'<input type="datetime-local" required id="'+id+'" min="1901-01-01T00:00" max="2099-12-31T23:59" value="'+stamp(v)+'"></label>';
}
function getClock(id){
 const vals=$(id).value.split(/[-T:]/).map(Number),[year,month,day,hour,minute]=vals;
 const v={year,month,day,hour,minute,lunar:false};
 G.calculate(v);return v;
}
const picker=(id,name,items,i)=>'<label class="vField">'+name+'<select id="'+id+'">'+items.map((s,k)=>'<option '+(k===i?'selected':'')+'>'+s+'</option>').join('')+'</select></label>';
function configure({joint,dialog,close,birth,q,values,v,topic,now,submit,sample,ask}){
 const time=joint||!ask;
 const separate=joint&&v.at&&(v.quest||v.independent)&&stamp(v.at)!==stamp(q);
 const setSex=picker('vSex','传统排运参数',['不排大运','女命','男命'],v.sex===0?1:v.sex===1?2:0);
 const length=picker('vLength','判词篇幅',['四句 · 短笺','八句 · 长笺'],v.size===8?1:0);
 const choose=picker('vTopic','所问之事',G.topics,G.topics.indexOf(topic));
 dialog(joint?'十门会判':'判词与行运',
 '<form id="vForm">'+
 (joint?'<div class="vLead"><p>生辰看长线，问事看当下。</p><button type="button" id="jointExample">查看会判示例</button></div>'+
 '<div class="vPair clocks">'+clock('vBirth','出生时刻',birth)+'<div>'+clock('vAsk','问事时刻',q)+'<button type="button" class="play" id="vNow">用当前时间</button></div></div>'+
 '<p class="fine">两项均填公历北京时间。交节所在分钟可在结果页选择交前或交后。</p>'+
 '<label class="followClock"><input id="vFollow" type="checkbox" '+(separate?'':'checked')+'>行运参看问事时刻</label>'+
 '<div id="vIndependent" '+(separate?'':'hidden')+'>'+clock('vAt','独立参看时刻',v.at||q)+'</div>':
 '<p class="fine">篇幅只改变叙述详略。'+(time?'四柱子平可按选定时刻查看流年、流月与十年运。':'问事盘沿用填写的时刻和卦象。')+'</p>')+
 '<div class="vPair'+(time?' withSex':'')+'">'+length+choose+(time?setSex:'')+'</div>'+
 (time?'<p class="fine">排运参数用于确定大运顺逆。不排大运时仍可看流年和流月。</p>':'')+
 (joint?'<div class="row"><b>六爻<small>从初爻到上爻</small></b><button type="button" id="tossAll">模拟掷钱</button></div><div id="jointYao">'+
 Array.from({length:6},(_,i)=>picker('jy'+i,'初二三四五上'[i]+'爻',['–','6','7','8','9'],values[i]>=6?values[i]-5:0)).join('')+
 '</div><div id="castStatus" class="fine" role="status"></div><p class="fine">周易和六爻共用一卦。也可手填，6 老阴、7 少阳、8 少阴、9 老阳。</p>':time?clock('vAt','参看时刻 · 公历北京时间',v.at||now()):'')+
 '<p id="vError" role="alert"></p><button type="submit" class="primary"><span></span>'+(joint?'生成会判':'应用设置')+'<span></span></button></form>');
 const fail=message=>{$('vError').textContent=message;$('vError').scrollIntoView({block:'nearest'})};
 if(joint){
  const follow=()=>{$('vAt').disabled=$('vIndependent').hidden=$('vFollow').checked};
  $('vFollow').onchange=follow;follow();
  $('vNow').onclick=()=>$('vAsk').value=stamp(now());
  $('jointExample').onclick=()=>{close();sample($('vTopic').value,$('vLength').selectedIndex?8:4)};
  const showCast=()=>{
   const names=Array.from({length:6},(_,i)=>['待定','老阴','少阳','少阴','老阳'][$('jy'+i).selectedIndex]);
   const count=names.filter(n=>n!=='待定').length;
   $('castStatus').innerHTML=count?names.map(n=>'<span>'+n+'</span>').join(''):'';
   $('tossAll').textContent=count===6?'重新掷钱':'模拟掷钱';
   $('vError').textContent='';
  };
  $('jointYao').onchange=showCast;
  showCast();
  $('tossAll').onclick=()=>{
   const bytes=crypto.getRandomValues(new Uint8Array(18));
   for(let i=0;i<6;i++)$('jy'+i).selectedIndex=1+(bytes[3*i]&1)+(bytes[3*i+1]&1)+(bytes[3*i+2]&1);
   showCast();
  };
 }
 $('vForm').onsubmit=e=>{
   e.preventDefault();
   try{
    const o={size:$('vLength').selectedIndex?8:4,sex:time?[null,0,1][$('vSex').selectedIndex]:v.sex??null,at:v.at||now()};
    if(joint){
      const yao=Array.from({length:6},(_,i)=>Number($('jy'+i).value));
      if(!yao.every(x=>[6,7,8,9].includes(x)))return fail('请点击模拟掷钱，或填齐六个爻值。');
      const quest=getClock('vAsk'),b=getClock('vBirth');
      if(stamp(quest)<stamp(b))return fail('问事时刻不应早于出生时刻。');
      const at=$('vFollow').checked?quest:getClock('vAt');
      Object.assign(o,b,{art:'zi',quest,yao,at,independent:stamp(at)!==stamp(quest)});
    }else if(time){
      o.at=getClock('vAt');
      o.independent=v.quest?stamp(v.quest)!==stamp(o.at):!!v.independent||stamp(v.at)!==stamp(o.at);
    }
    submit(o,$('vTopic').value);close();
   }catch(error){fail(error.message)}
 };
}
const sources=refs=>'<div class="refLinks">'+refs.map(([s,u])=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+s+'</a>').join(' ')+'</div>';
function group(g,caption,rows){
 return '<section class="vGroup"><h3>'+caption+'<span data-dir="'+g.dir+'">'+V.label[g.dir]+'</span></h3><p>'+g.text+'</p><p class="fine">'+g.shared+g.other+'</p>'+
 rows.map(r=>'<details class="vItem"><summary><strong>'+r.name+'</strong><em>'+(r.id===g.a.id?'主参':r.id===g.b.id?'互参':'旁参')+'</em><b data-dir="'+r.dir+'">'+r.dir+'</b></summary><p>'+r.brief+'</p><p>'+r.basis+'</p><p>'+r.limit+'</p><p class="fine">'+r.rule[0]+'　'+r.rule[1]+'</p>'+sources(r.refs)+'<button type="button" class="play" data-deep="'+r.id+'">单看此门排盘</button></details>').join('')+'</section>';
}
function hourChoices(p){
 if(!p.options)return '';
 const rows=p.options.rows;
 return '<details class="timeCases" '+(p.dir==='待'?'open':'')+'><summary>逐时试排 · '+rows.length+' 段</summary>'+
 '<p>'+p.options.summary+'</p><p>'+p.options.common+'</p><ol>'+rows.map(x=>'<li><time>'+x.from+' – '+x.until+'</time><b>'+x.pillar+'</b><span>'+x.level+' · '+x.dir+'</span></li>').join('')+
 '</ol><p class="fine">按北京时间从当日零点排到次日零点，起点计入，终点不计。早子、晚子分列。遇交节只展示所选一侧，不把时段数当作概率。</p></details>';
}
function periodPoems(t){
 if(!t.readings?.length)return '';
 return '<div class="periodRead" id="periodRead"><h3>行运判词</h3><p>'+t.thread+'</p><div class="periodPoems">'+t.readings.map(x=>'<section><strong>'+x.title+' · '+x.code+'　'+x.god+'</strong><p class="pVerse">'+x.verse.replace('，','，<br>')+'</p><p>'+x.reading+'</p></section>').join('')+'</div>'+
 '<p class="fine">每联按该层干支与本命日干另拟。大运从十神看长线，流年与流月结合地支时令，流月另列近期可做的事，随参看时间更新。本命正诗保留原样。</p></div>';
}
function periodSide(t){
 if(!t.turn)return '';
 const label=t.linked?'与问事同步':'行运参看';
 return '<div class="qturn periodTurn">'+label+' · '+t.turn.name+' '+t.turn.at+'　'+[0,1].map(s=>'<button type="button" data-pside="'+s+'" aria-pressed="'+(s===t.selected)+'">'+(s?'交后':'交前')+'</button>').join(' ')+'</div>';
}
function cycles(v,r){
 if(!r.period)return '';
 const t=r.period,p=t.p;
 return '<details class="paper cycles" open><summary>四柱研判与行运<small>'+p.name+' · '+p.level+'</small></summary>'+
 '<div class="natal"><section><h3>月令与格局</h3><p>'+p.report+'</p></section><section><h3>根气与强弱</h3><p>'+p.why+'</p></section><section><h3>扶抑候选</h3><p>'+p.use+'</p></section></div>'+
 '<p class="fine">月令本气生扶、有同类根、印比透干三者俱见，记为偏强。失令且缺根或缺援助，记为偏弱。其余保留两面。'+(p.unknown?'时辰不详，以三柱为底，逐时试排。':'')+'这是便于核对的简化读法，未合化裁格，也不把扶抑候选当成唯一用神。</p>'+sources(V.refs.zi)+hourChoices(p)+
 (t.date?'<div class="periodHeader"><h3>行运对照</h3><button type="button" data-action="options" class="play">调整时刻与排运</button></div><p>'+t.date+'　'+t.monthSpan+'</p>'+periodSide(t)+'<p>'+t.info+'</p>'+periodPoems(t)+
 (t.calendarOnly?'<p class="calendarCodes">历法对照　年柱 '+t.annual.code+'　月柱 '+t.monthly.code+'</p>':
 '<table><thead><tr><th>层次</th><th>干支</th><th>天干十神与五行</th><th>与本命对读</th></tr></thead><tbody>'+[t.decade,t.annual,t.monthly].filter(Boolean).map(x=>'<tr><th>'+x.title+'</th><td>'+x.code+'</td><td>'+x.meaning+'</td><td>'+x.note+'</td></tr>').join('')+'</tbody></table>')+
 (t.steps.length?'<div class="decades">'+t.steps.map(x=>'<span '+(x.current?'class="activeStep"':'')+'><b>'+x.code+'</b>'+x.stamp.slice(0,10)+' 起</span>').join('')+'</div>':'')+
 '<p class="fine">按北京时间、立春换年、十二节换月。排运采用历法库第二法，阳男阴女顺、阴男阳女逆，按出生到顺逆相邻节的分钟数折算，约三日折一年。每十年换一步运。交节所在分钟可选交前、交后。若与问事时刻相同，两个选择同步。</p>'+sources(V.refs.cycle):'')+'</details>';
}
function more(v,r){
 if(!r.main)return '';
 const j=r.joint,m=r.main;
 const groups=j?'<section class="paper council" id="meeting"><h2>十门对读</h2><p class="meetingResult">生辰取“'+j.birth.dir+'”　问事取“'+j.ask.dir+'”　合看取“'+j.dir+'”</p><p>'+j.note+'</p><p class="fine">问事 '+stamp(v.quest).replace('T',' ')+' · 自下而上 '+v.yao.join('、')+'。主参与互参随所问变化，主互一进一缓取缓。其余先依主参，若三门旁参同向且异于主参，则两方有缓取缓，否则取变。两组合看，有缓先缓，其次看变，再看守，两边都进才进。各门可能共享时间、五行或卦象，不计算胜率。</p>'+
 (j.turn?'<div class="qturn">问事时段交'+j.turn.name+' '+j.turn.at+'　<button type="button" data-qside="0" aria-pressed="'+(!v.qside)+'">交前</button> <button type="button" data-qside="1" aria-pressed="'+(!!v.qside)+'">交后</button></div>':'')+
 '<div class="sides">'+group(j.birth,'生辰 · 长期',j.rows.slice(0,5))+group(j.ask,'问事 · 当前',j.rows.slice(5))+'</div><p class="fine">点击各门查看取法、保留意见和原篇。四向标签是本系统的解读规则，古籍用于核对排法与意象。</p></section>':'';
 return groups+cycles(v,r)+'<details class="paper reviewNote"><summary>这首判词如何写成<small>'+V.label[r.dir]+' · '+r.theme+'象</small></summary>'+
 '<p>'+m.name+' · '+m.rule[0]+'　'+m.rule[1]+'</p><p>'+m.basis+m.limit+'</p>'+sources(m.refs)+window.MingInquiry.basis(r)+
 (r.dir==='待'?'<p>逐时试排有分歧，另用待时题签，保留所问与日主意象。</p>':'<p>先定行动方向，再以'+r.theme+'为通篇意象，按'+r.topic+'收句。'+(j?'会判的景物取自生辰主参，方向由生辰和问事两组合看，分歧另列。':'')+'词谱由场景、主语和述语组合，共含 5,120 种七言候选句。偶句按普通话近韵收束，不拘近体平仄。</p>')+'<p class="fine">进、守、缓、变为四种行动比喻，仅作文学取象。诗句及条件由本站编写。下方传统排盘保留原版的逐项对读。</p></details>';
}
function extraText(r){
 const j=r.joint,t=r.period;
 return [...(j?['','十门对读',j.birth.why,j.ask.why,j.note,...j.rows.map(v=>v.name+' · '+v.dir+'　'+v.basis+v.limit)]:[]),
 ...(t?['','四柱研判',t.p.report,t.p.why,t.p.use,t.date||'',t.turn?t.turn.name+' '+t.turn.at+(t.selected?' 交后':' 交前'):'',t.info||'',...(t.p.options?t.p.options.rows.map(x=>x.from+' – '+x.until+'　'+x.pillar+'　'+x.level+' · '+x.dir):[]),...[t.decade,t.annual,t.monthly].filter(Boolean).map(x=>x.title+' '+x.code+' '+x.meaning+' '+x.note)]:[]),
 ...(r.main?['','对读出处',...(j?j.rows:[r.main]).flatMap(v=>v.refs.map(x=>x.join(' ')))]:[])];
}
window.MingStudio={configure,more,extraText,stamp};
})();
