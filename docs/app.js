(() => {
 'use strict';
 // 首屏仅用公历和门类目录。其余数据按本次操作需要加载。
 const base=window.MingStart;
 let G=window.GuanMing||{
   topics:base.topics,branches:base.branches,
   months:(year)=>Array.from({length:12},(_,k)=>({i:k+1,label:(k+1)+'月',days:new Date(Date.UTC(year,k+1,0)).getUTCDate()}))
 };
 const $=id=>document.getElementById(id);
 const pad=n=>String(n).padStart(2,'0');
 const icons={
  chat:'M6 4h12q3 0 3 3v8q0 3-3 3h-7l-6 4v-4q-2 0-2-3V7q0-3 3-3ZM7 9h10M7 13h6',
  landscape:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 16l5-6 6 8m-2-3 4-5 5 7M14 6.6a1.5 1.5 0 1 0 .01 0',
  single:'M5 21q2 0 2-2V5a2 2 0 0 0-4 0v14q0 2 2 2h14q2 0 2-2V5q0-2-2-2H5M11 7v9m4-9v6m3-6v8',
  joint:'M8 2h8l6 6v8l-6 6H8l-6-6V8ZM12 6a6 6 0 1 0 .01 0ZM12 6a3 3 0 0 1 0 6 3 3 0 0 0 0 6M12 9h.01M12 15h.01',
  switch:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  tune:'M3 7h4m5 0h9M3 17h9m5 0h4M9.5 4.5a2.5 2.5 0 1 0 .01 0Zm5 10a2.5 2.5 0 1 0 .01 0Z',
  page:'M13 3H5v18h14V9Zm0 0v6h6M8 13h8m-8 4h5',
  book:'M12 6C8 3 5 4 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3 0-6-1-10 2v15M5 8l4 1M15 9l4-1',
  scroll:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 0 2-2V5a2 2 0 1 0-4 0v14a2 2 0 0 0 2 2M11 7h6m-6 4h6m-6 4h3',
  lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2ZM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
  close:'M5 5l14 14M5 19 19 5',
  综合:'M12 2a10 10 0 1 0 .01 0M12 2a5 5 0 0 1 0 10 5 5 0 0 0 0 10M12 6.9h.1m-.1 10.2h.1',
  事业:'M2 19h20M3 15h18M6 15V9m4 6V9m4 6V9m4 6V9M2 9q6-1 10-6 4 5 10 6ZM12 3V1',
  姻缘:'M12 21S2 14 2 8.7a5.2 5.2 0 0 1 10-2.1 5.2 5.2 0 0 1 10 2.1C22 14 12 21 12 21ZM5.5 9Q6 6.5 8 7',
  财运:'M12 2a10 10 0 1 0 .01 0M12 4.6a7.4 7.4 0 1 0 .01 0M9 9h6v6H9Z',
  学业:'M5 21a2.5 2.5 0 1 1 0-5h15V3H5q-2 0-2 2v13.5M5 21h15m-2-5v5M8 7h8M8 11h5',
  edit:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1ZM14 6l4 4M12 21h9',
  save:'M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5Z',
  copy:'M8 8h13v13H8zM4 16H3V3h13v1',
  image:'M3 4h18v16H3ZM3 16l5-5 4 4 2-2 7 6M16 7a1.5 1.5 0 1 0 .01 0',
  remove:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'
 };
 const icon=name=>'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
 document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
 // 先天八卦，以乾居上。盘纹只作装饰，不参与推算。
 const trigrams=[7,6,5,4,0,1,2,3].map((n,i)=>{
   const lines=[0,1,2].map(k=>'<path d="M-8 '+(-21-k*4)+(n&(1<<k)?'h16':'h6m4 0h6')+'"/>').join('');
   return '<g transform="rotate('+45*i+')" stroke-width="2.5">'+lines+'</g>';
 }).join('');
 const ring=(r,w=1)=>'<circle r="'+r+'" stroke-width="'+w+'"/>';
 const dial=document.querySelector('.compass');
 dial.innerHTML=ring(37,1.6)+ring(34,.75)+trigrams+ring(15.5,1.2)+
   '<path fill="currentColor" stroke="none" d="M0-15a15 15 0 0 0 0 30A7.5 7.5 0 0 1 0 0a7.5 7.5 0 0 0 0-15"/><circle cy="-7.5" r="2" fill="#faf6e7" stroke="none"/><circle cy="7.5" r="2" fill="currentColor"/>';
 const ticks=Array.from({length:120},(_,i)=>'<path transform="rotate('+3*i+')" d="M0-263v'+(i%5?5:12)+'"/>').join('');
 const filigree=Array.from({length:8},(_,i)=>'<g transform="rotate('+(22.5+45*i)+')"><path fill="currentColor" d="M0-280l3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/><circle cy="-267" r="16"/></g>').join('');
 $('halo').innerHTML=ring(288,.8)+ring(267,1.5)+ticks+ring(247,.8)+ring(242,.8)+filigree;
 const picture=()=>{
   const el=document.body.classList.contains('inkWash')?$('ink'):$('qing');
   if(!el.src)el.src=el.dataset.src;
   return el;
 };
 function landscape(){
   if(reading.hidden)return market.scenes();
   const muted=document.body.classList.toggle('inkWash');
   const image=document.querySelector('.verse img');
   if(image)image.src=picture().src;
   tell(muted?'淡墨松鹤':'青绿千山');
 }
 const state={lunar:false,topic:'综合',result:null,side:0,sample:false};
 const reading=$('reading'), drawer=$('drawer'), STORE='guanming.cards.v1';
 const market=window.MingStall.init({dialog,tell,topic:()=>state.topic});
 let timer;
 function tell(message) {
   clearTimeout(timer);
   $('notice').textContent=message;
   $('notice').hidden=false;
   timer=setTimeout(()=>$('notice').hidden=true,2750);
 }
 const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const opt=(v,label)=>'<option value="'+v+'">'+label+'</option>';
 const selected=id=>$(id).value===''?null:Number($(id).value);
 let A=window.MingArts||{methods:base.methods,method:id=>base.methods.find(m=>m.id===id)};
 const session={art:'zi',birth:null,question:null};
 const emptyBirth=()=>({year:null,month:null,day:null,hour:null,minute:null,lunar:false,pending:true});
 const isDemo=()=>!reading.hidden&&state.sample;
 function leaveExample(){
   if(/^#(example|job-verses|shop-verses|joint|methods|books)$/.test(location.hash))
     window.history.replaceState(null,'',location.href.split('#')[0]);
 }
 const selectedArt=()=>A.method(session.art);
 const resultArt=()=>A.method(state.result.input.art);
 let V=window.MingReview,S=window.MingStudio,paper;
 const requests=new Map();
 function include(name,global){
   if(window[global])return Promise.resolve();
   if(requests.has(name))return requests.get(name);
   const promise=new Promise((resolve,reject)=>{
     const tag=document.createElement('script');
     tag.src=base.urls[name];
     tag.onload=()=>window[global]?resolve():reject(Error('missing '+global));
     tag.onerror=()=>reject(Error('load '+name));
     document.head.append(tag);
   }).catch(err=>{requests.delete(name);throw err});
   requests.set(name,promise);return promise;
 }
 let busy=false;
 async function demand(kind,arts=[]){
   if(busy)return false;
   busy=true;
   const show=setTimeout(()=>{tell('正在载入所需资料…');clearTimeout(timer)},300);
   document.body.setAttribute('aria-busy','true');
   try{
     const list=[];
     if(kind==='date'||kind==='chart')list.push(include('calendar','MingDates'));
     if(kind==='license')list.push(include('license','MingLicense'));
     if(kind==='panels'||kind==='chart')list.push(include('library','MingStudio'));
     if(kind==='chart'){
       if(arts.includes('star')||arts.includes('joint'))list.push(include('assets/astronomy','Astronomy'));
       if(arts.includes('ren')||arts.includes('joint'))list.push(include('assets/ren','LiuRen'));
     }
     await Promise.all(list);
     if(kind==='panels')S=window.MingStudio;
     if(kind==='date'&&!window.GuanMing)Object.assign(G,window.MingDates);
     if(kind==='chart'){
       await include('kernel','MingPaper');
       G=window.GuanMing;A=window.MingArts;V=window.MingReview;S=window.MingStudio;
       if(!paper){
         paper=window.MingPaper({$,state,reading,drawer,A,G,V,S,pad,opt,icon,dialog,tell,stopNotice:()=>clearTimeout(timer),
           resultArt,trackClocks,openCard,picture,topics,same,key,uniqueCards,current,saved,store});
         Object.assign(actions,paper.actions);
       }
     }
     $('notice').hidden=true;
     return true;
   }catch{
     const msg='资料未能载入，请检查网络后重试。也可使用完整离线版。';
     if(drawer.open&&$('vForm')){$('notice').hidden=true;$('vError').textContent=msg}
     else if(drawer.open||$('shelf').open)dialog('载入提示','<p>'+msg+'</p>');
     else tell(msg);
     return false;
   }finally{clearTimeout(show);busy=false;document.body.removeAttribute('aria-busy')}
 }
 const settings={size:4,sex:null,at:null,pside:0,independent:false};
 // 生辰、问事和行运分别记录。只有同一时刻才沿用交节选择。
 const rememberedSides={};
 const instant=v=>v?.hour===null&&v?.year?JSON.stringify([v.year,v.month,v.day,v.lunar]):S.stamp(v);
 const lastSide=(type,v)=>rememberedSides[type]&&rememberedSides[type].when===instant(v)?rememberedSides[type]?.side||0:0;
 const same=(u,v)=>!!u&&!!v&&!!S.stamp(u)&&S.stamp(u)===S.stamp(v);
 function align(v,side){
   if(!v.quest)return;
   if(side===1&&same(v,v.quest)&&!v.qside){
     v.qside=1;
     tell('出生在交节后，同分钟的问事已同步至交节后。');
   }
   if(same(v.at,v.quest))v.pside=v.qside||0;
 }
 function trackClocks(){
   const v=state.result.input;
   align(v,state.side);
   if(state.returnTo)align(state.returnTo.v,state.returnTo.side);
   if(state.sample)return;
   const field=resultArt().ask?'question':'birth';
   if(state.result.change)rememberedSides[field]={when:instant(v),side:state.side};
   if(v.quest)rememberedSides.question={when:instant(v.quest),side:v.qside||0};
   remember(v);
 }
 function canAsk(v,side,next){
   if(side===1&&!next&&same(v,v?.quest)){
     tell('问事不能早于出生。如需查看交前，请先把出生改为交前。');
     return false;
   }
   return true;
 }
 function remember(v){
   settings.size=v.size===8?8:4;
   settings.sex=[0,1].includes(v.sex)?v.sex:null;
   settings.at=v.at||null;
   settings.pside=v.pside===1?1:0;
   settings.independent=!!v.independent;
   $('optionText').textContent=(settings.size===8?'八句':'四句')+(selectedArt().ask?' · 设置':' · 行运设置');
 }
 function exampleJoint(topic,size){
   const quest={year:2026,month:3,day:22,hour:10,minute:15,lunar:false};
   openCard({...sample,art:'zi',size,quest,at:quest,sex:1,yao:[7,7,7,9,8,8]},topic,0,true);
 }
 function configure(joint){
   const active=!reading.hidden&&!(joint&&state.sample);
   const v=active?state.result.input:settings;
   const ask=active?resultArt().ask:selectedArt().ask;
   const base=active?v:input();
   S.configure({joint,dialog,close:()=>drawer.close(),birth:ask?session.birth:base,q:v.quest||(ask?base:session.question)||currentClock(),v,
    values:v.yao||coinValues(),topic:state.topic,now:currentClock,ask,
    sample:exampleJoint,prepare:()=>demand('chart',['joint']),
    submit:(options,topic)=>{
     if(joint){
       const birthSide=active&&!ask&&same(v,options)&&state.result.change?state.side:lastSide('birth',options);
       const qside=same(v.quest,options.quest)?v.qside||0:
         active&&ask&&same(v,options.quest)&&state.result.change?state.side:lastSide('question',options.quest);
       const pside=same(options.at,options.quest)?qside:same(options.at,v.at)?v.pside||0:0;
       const context=active&&topic===state.topic&&same(options,ask?session.birth:base)&&
         (!ask||same(options.quest,base))&&(!v.quest||same(options.quest,v.quest));
       return openCard({...options,qside,pside,occasion:context?v.occasion:undefined},topic,birthSide,false,false,false,true);
     }
     const sameAt=S.stamp(v.at)===S.stamp(options.at);
     options.pside=sameAt?(v.quest&&S.stamp(v.at)===S.stamp(v.quest)?v.qside||0:v.pside||0):0;
     if(active&&state.returnTo&&S.stamp(state.returnTo.v.quest)===S.stamp(options.at))options.pside=state.returnTo.v.qside||0;
     if(active){
       const back=state.returnTo;
       if(back){
         if(topic!==state.topic)delete back.v.occasion;
         Object.assign(back.v,{sex:options.sex,size:options.size,at:options.at,pside:options.pside,independent:!same(options.at,back.v.quest)});
       }
       return openCard({...v,...options},topic,state.side,state.sample,!!back,true);
     }
     remember(options);state.topic=topic;market.talk(false);$('choose').innerHTML=topics(false);
    }});
 }
 function chooseSize(n){
   state.result.input.size=n;state.result.input.edition=4;
   if(state.returnTo)state.returnTo.v.size=n;
   if(!state.sample)remember(state.result.input);
   render();
 }
 function viewSingle(id){
   const v=state.result.input,m=A.method(id),b=m.ask?v.quest:v;
   const item={year:b.year,month:b.month,day:b.day,lunar:b.lunar,hour:b.hour,minute:b.minute,art:id,size:v.size,sex:v.sex,at:v.at,independent:!same(v.at,v.quest),pside:S.stamp(v.at)===S.stamp(v.quest)?v.qside:v.pside,occasion:v.occasion,...(m.coins?{yao:v.yao}:{})};
   state.returnTo={v,side:state.side,sample:state.sample};
   openCard(item,state.topic,m.ask?v.qside||0:state.side,state.sample,true);
 }
 const currentClock=()=>{
   const d=new Date(Date.now()+8*3600000);
   return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate(),hour:d.getUTCHours(),minute:d.getUTCMinutes(),lunar:false};
 };
 const coinValues=()=>Array.from($('yao').querySelectorAll('select'),b=>Number(b.value));
 function castNote(){
   const vals=coinValues(),count=vals.filter(Boolean).length;
   $('yao').querySelectorAll('small').forEach((b,i)=>b.textContent=['老阴','少阳','少阴','老阳'][vals[i]-6]||'待定');
   $('cast').textContent=count===6?'重新掷钱':'模拟掷钱起卦';
   $('castNote').textContent=count===6?'自下而上 '+vals.join(' · ')+'　动爻 '+(vals.filter(x=>x===6||x===9).length)+' 个':'可手动选爻。6 老阴，7 少阳，8 少阴，9 老阳。';
   if(count===6)$('warning').hidden=true;
 }
 function fillCoins(values){
   $('yao').innerHTML=series(6,i=>{
     const name='初二三四五上'[i]+'爻';
     return '<label>'+name+'<select aria-label="'+name+'">'+opt('','–')+series(4,j=>opt(j+6,j+6))+'</select><small></small></label>';
   });
   $('yao').querySelectorAll('select').forEach((b,i)=>b.value=values?.[i]||'');
   castNote();
 }
 function toss(){
   const bytes=crypto.getRandomValues(new Uint8Array(18));
   fillCoins(Array.from({length:6},(_,i)=>6+(bytes[3*i]&1)+(bytes[3*i+1]&1)+(bytes[3*i+2]&1)));
 }
 $('yao').onchange=castNote;
 function formInput(){
   const v={...input(),art:session.art,...settings,at:settings.at||currentClock()};
   if(selectedArt().coins)v.yao=coinValues();
   return v;
 }
 const poems=['以生辰排四柱，借四时写一笺','循年命寻禄位，听干支成五音','以星辰分宫位，观命身之所居','看日月行黄道，循星度读一笺','依节气察物候，借五行观四时','以六爻观变化，借卦象读当下','以干支配六爻，从世应看往来','取年月日时数，观体用之消长','随时节布九宫，从星门看进退','以月将加占时，从四课读三传'];
 const short=['四柱','禄命','紫微','七政','五行','周易','六爻','梅花','奇门','六壬'];
 function setup(id,v,keepTime=false){
   $('notice').hidden=true;
   const m=A.method(id),prefix=m.ask?'问事':'出生';
   session.art=m.id;
   remember(v.size?v:settings);
   $('method').textContent=m.name;
   $('methodNote').textContent=m.tip;
   $('mode').textContent=m.ask?'问事起盘':'生辰排盘';
   $('artTitle').textContent=short[m.rank-1]+'判词';
   $('motto').textContent=poems[m.rank-1];
   $('dateLabel').textContent=prefix+'日期';
   $('timeLabel').textContent=prefix+'时间';
   ['year','month','day','hour','minute'].forEach((key,i)=>$(key).setAttribute('aria-label',prefix+['年份','月份','日','小时','分钟'][i]));
   $('unknown').parentNode.hidden=!m.optional;
   $('now').hidden=!m.ask;
   $('coins').hidden=!m.coins;
   if(m.coins&&v.yao)fillCoins(v.yao);
   populate(v,keepTime);
   if(v.hour===null&&!v.pending&&!m.optional){
     $('unknown').checked=false;
     $('hour').disabled=$('minute').disabled=false;
     $('hour').selectedIndex=$('minute').selectedIndex=-1;
     $('warning').textContent='此门需要时辰，请补全小时和分钟。';
     $('warning').hidden=false;
   }
 }
 function selectMethod(id){
   if(drawer.open)drawer.close();
   if($('shelf').open)$('shelf').close();
   const m=A.method(id),old=selectedArt(),wasReading=!reading.hidden;
   if(isDemo())return openSample(id,state.topic,resultArt().ask===m.ask?state.result.input.occasion:null);
   const record=input();
   session[old.ask?'question':'birth']=record;
   const v={...(m.ask?(session.question||currentClock()):(session.birth||emptyBirth())),...settings,art:id};
   if(m.coins)v.yao=coinValues();
   if(wasReading&&old.ask===m.ask)v.occasion=state.result.input.occasion;

   const ready=v.year&&v.month&&v.day&&!v.pending&&(v.hour!==null||m.optional)&&(!m.coins||v.yao.every(Boolean));
   if(wasReading&&old.ask===m.ask&&ready)return openCard(v,state.topic,lastSide(m.ask?'question':'birth',v),false,false,true);
   setup(id,v,old.ask===m.ask&&v.hour===null);showHome();
   $('pick').focus({preventScroll:true});
 }
 function methods(){
   const groups=[false,true].map(ask=>'<section><h3>'+(ask?'问事起盘':'生辰排盘')+'</h3>'+A.methods.filter(m=>m.ask===ask).map(m=>
    '<button type="button" data-play="'+m.id+'" aria-pressed="'+((isDemo()?resultArt().id:session.art)===m.id)+'"><span>'+pad(m.rank)+'</span><span><strong>'+m.name+'</strong><small>'+m.tip+'</small></span></button>').join('')+'</section>').join('');
   dialog('十门推演','<div class="methods">'+groups+'</div><p class="fine">'+(reading.hidden?'选择门类后填写日期或卦爻。':state.sample?'正在查看示例，切换后将显示该门示例。':'同组会沿用当前时间。需要补充卦爻或时辰时，将返回填写页。')+'生辰与问事时间分开记录。</p>');
 }
 function openSample(id,topic='综合',occasion){
   const m=A.method(id),v={...(m.ask?{year:2020,month:3,day:22,lunar:false,hour:3,minute:0}:sample),art:m.id};
   if(m.coins)v.yao=[7,7,7,9,8,8];
   openCard({...v,occasion,size:isDemo()?state.result.input.size:settings.size,sex:null,at:{year:2026,month:3,day:22,hour:10,minute:15,lunar:false}},topic,0,true);
 }
 const input=()=>{
   const pending=!$('unknown').checked&&(!$('hour').value||!$('minute').value);
   const missing=$('unknown').checked||pending;
   return {year:selected('year'),month:selected('month'),day:selected('day'),lunar:state.lunar,...(pending?{pending:true,draftHour:selected('hour'),draftMinute:selected('minute')}:{}),hour:missing?null:selected('hour'),minute:missing?null:selected('minute')};
 };
 function dates(m,d) {
   const ms=G.months(selected('year')??2000,state.lunar);
   $('month').innerHTML=opt('','月')+ms.map(x=>opt(x.i,x.label)).join('');
   const cur=ms.find(x=>x.i===m)||ms.find(x=>x.i===Math.abs(m))||ms[0];
   $('month').value=m==null?'':cur.i;
   $('day').innerHTML=opt('','日')+series(m==null?31:cur.days,i=>opt(i+1,state.lunar?G.dayNames[i+1]:i+1+'日'));
   $('day').value=d==null?'':Math.min(d,m==null?31:cur.days);
 }
 let lastKnown=null,entered=false,wantedDay=1;
 function time(manual=false) {
   const u=$('unknown').checked;
   $('hour').disabled=$('minute').disabled=u;
   if(u) {
     if(manual)lastKnown=entered&&$('hour').value!==''&&$('minute').value!==''?[$('hour').value,$('minute').value]:null;
     $('hour').selectedIndex=$('minute').selectedIndex=-1;
   } else {
     if(manual){
        $('hour').value=lastKnown?.[0]??'';
        $('minute').value=lastKnown?.[1]??'';
        entered=!!lastKnown;
      }
   }
 }
 function populate(v,keepTime=false){
   if(!keepTime){lastKnown=null;entered=v.hour!==null}
   state.lunar=v.lunar;
   document.querySelectorAll('[data-cal]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.cal==='lunar')===v.lunar));
   const low=v.lunar?1900:1901;
   $('year').innerHTML=opt('','年')+series(2100-low,i=>opt(2099-i,(2099-i)+'年'));
   $('year').value=v.year??'';
   wantedDay=v.day;dates(v.month,wantedDay);
   $('unknown').checked=v.hour===null&&!v.pending;
   $('hour').value=v.hour??v.draftHour??'';
   $('minute').value=v.minute??v.draftMinute??'';
   time();
   $('warning').hidden=true;
 }
 $('hour').innerHTML=opt('','时')+series(24,h=>opt(h,pad(h)+' 时 · '+G.branches[Math.floor((h+1)/2)%12]+'时'));
 $('minute').innerHTML=opt('','分')+series(60,m=>opt(m,pad(m)+' 分'));
 $('unknown').onchange=()=>time(true);
 $('hour').onchange=$('minute').onchange=()=>{entered=true};
 $('day').onchange=()=>{wantedDay=selected('day')};
 $('year').onchange=$('month').onchange=()=>dates(selected('month'),wantedDay);
 $('form').addEventListener('change',()=>{
   const missing=!$('unknown').checked&&entered&&($('hour').value===''||$('minute').value==='');
   if(missing)$('warning').textContent='请填写小时和分钟，或勾选「时辰不详」。';
   $('warning').hidden=!missing;
 });
 $('form').addEventListener('submit',async e=>{
   e.preventDefault();
   if(!$('unknown').checked&&input().hour===null)return tell('请先补全时分。');
   const v=formInput(),topic=state.topic;
   if(!v.year||!v.month||!v.day)return tell('请先填全年月日。');
   if(await demand('chart',[v.art]))attempt(()=>openCard(v,topic,lastSide(selectedArt().ask?'question':'birth',v),false,false,true,true));
 });
 function attempt(fn) {
   try{fn()}catch(e){$('warning').textContent=e.message;$('warning').hidden=false}
 }
 function topics(compact){
   return G.topics.map(name=>'<button type="button" data-topic="'+name+'" aria-pressed="'+(name===state.topic)+'">'+(compact?'':icon(name))+name+'</button>').join('');
 }
 function showHome(initial=false){
   if(!initial){
     leaveExample();
     if(isDemo())state.topic=session.personalTopic||'综合';
     state.result=null;state.returnTo=null;state.sample=false;reading.replaceChildren();
   }
   $('notice').hidden=true;
   $('scenery').textContent='换景';
   market.talk(false);
   document.body.classList.remove('readMode');
   reading.hidden=true;
   $('home').hidden=false;
   $('choose').innerHTML=topics(false);
   window.scrollTo(0,0);
 }
 function openCard(v,topic,side,sample,keep=false,keepDraft=false,write=false){
   if(sample&&!isDemo())session.personalTopic=state.topic;
   if(!sample)leaveExample();
   $('notice').hidden=true;
   if(!keep)state.returnTo=null;
   v={edition:4,size:4,at:currentClock(),...v};
   if(v.edition!==4)delete v.occasion;
   if(v.occasion)v.occasion=window.MingOccasion.select(v.occasion,topic)?.code;
   if(v.quest){v.qside=v.qside===1?1:0;if(!sample){session.question=v.quest;fillCoins(v.yao)}}
   const result=A.calculate(v);
   if(v.quest){
     const a=A.calculate({...v,art:'base'});
     if(a.change&&!result.change){result.change=a.change;result.charts.push({...result.charts[0]})}
   }
   Object.assign(state,{topic,result,side:result.charts[side]?side:0,sample});
   if(!sample){
     if(resultArt().ask!==selectedArt().ask)session[selectedArt().ask?'question':'birth']=input();
     setup(v.art,v,keepDraft&&v.hour===null);
   }
   $('home').hidden=true;
   reading.hidden=false;
   document.body.classList.add('readMode');
   $('scenery').textContent='换画';
   render();
   if(write){
     const paper=reading.querySelector('.verse');paper.classList.add('writing');
     if(document.body.classList.contains('atStall'))window.MingPixel.write(paper);
   }
   reading.focus({preventScroll:true});
   window.scrollTo(0,0);
 }
 const render=()=>paper.render();
 function dialog(title,html){
   $('drawerTitle').textContent=title;
   $('body').innerHTML=html;
   if(!drawer.open)drawer.showModal();
   drawer.scrollTop=0;
 }
 function conventions(){
   dialog('排盘与版本说明',`
   <h3>排盘约定</h3><p>输入北京时间，公历范围为 1901 至 2099 年。公农历切换保留同一天，农历闰月单列。以立春交节换年，十二节交节换月，零时换日。晚子时日柱按当天，时干按次日推。没有校正真太阳时或历史夏令时。交节时刻以本地历法库的计算值为准。</p>
   <p>四柱、禄命与节令可省略时辰。影响结果的节气在所选时段交接时，可切换前后两盘。紫微按农历年排本命，七政采用回归黄道。后五门以问事时间起盘或记录卦爻。各门取法详见判词下方。</p>
   <p class="fine">判词为系统拟作，古籍链接供查考。同盘同问的正诗可重现。补充近况只另题一联，不改变盘面。民俗取象缺乏科学预测依据，请勿据此作重大决定。生辰与近况仅在本机处理，点击收藏才写入当前浏览器。复制判词和存图只保留题款与诗句。「复制排盘」另含时间和适用的爻值。分享前请核对。点击外部书目需联网。</p>
   <p class="fine">历法采用 <a href="https://github.com/6tail/lunar-javascript" target="_blank" rel="noreferrer">lunar-javascript 1.7.9</a>，招牌与新版笺名采用 Ma Shan Zheng，诗句优先使用设备楷体。<button type="button" data-action="licenses">查看开源许可</button></p>`);
 }
 const clockKey=x=>x?[x.year,x.month,x.day,!!x.lunar,x.hour,x.minute].join('-'):'';
 function key(rec){
   const {v}=rec,zi=v.edition===4&&(v.art||'zi')==='zi';
   const q=clockKey(v.quest),at=zi?clockKey(v.at):'';
   const detail=v.occasion?[v.occasion.topic,v.occasion.caseId,v.occasion.bound]:null;
   return JSON.stringify([v.art||'zi',clockKey(v),v.yao?.join(''),rec.topic,rec.side,v.edition||3,
     v.size||4,q,v.qside||0,v.sex,at,detail,zi?(q&&q===at?v.qside||0:v.pside||0):0,!!rec.sample]);
 }
 const uniqueCards=list=>{const seen=new Set();return list.filter(x=>{
   const k=key(x);if(seen.has(k))return false;seen.add(k);return true;
 })};
 const current=()=>{
   const v={...state.result.input};
   if(v.edition!==4)delete v.occasion;
   return {v,topic:state.topic,side:state.side,sample:state.sample};
 };
 function saved(){
   try{
    const list=JSON.parse(localStorage.getItem(STORE)||'[]');
    return uniqueCards(list.filter(x=>x&&x.v&&G.topics.includes(x.topic)&&[0,1].includes(x.side)&&[x.v.year,x.v.month,x.v.day].every(Number.isInteger)&&(!x.v.yao||Array.isArray(x.v.yao)))).slice(0,100);
   }catch{return []}
 }
 function store(list) {
   try{localStorage.setItem(STORE,JSON.stringify(uniqueCards(list)));return true}
   catch{tell('浏览器不允许保存，可改用保存图片。');return false}
 }
 const sample={year:1998,month:4,day:10,lunar:false,hour:9,minute:30};
 const actions={landscape,home:showHome,sample:()=>openSample(session.art,state.topic),sampleAll:()=>exampleJoint(state.topic,state.result.input.size),library:()=>window.openCatalog('top'),allBooks:()=>window.openCatalog('all'),usedBooks:()=>window.openCatalog('used'),conventions,
   history:()=>dialog('我的命笺','<p>还没有收藏的命笺。</p><p class="fine">写笺后点击「收藏」，就能在这里重新打开。收藏仅保存在当前浏览器。</p>'),
   methods,now:()=>populate(currentClock()),cast:toss,methodShelf:()=>window.openCatalog('all',resultArt().id),
   options:()=>configure(false),joint:()=>configure(true),draw:market.draw,talk:market.talk,
   classic:()=>{
     const v=state.result.input;
     if(v.occasion&&v.edition===4)tell('赠联暂收，切回四句或八句可见。');
     v.edition=3;v.size=4;render();
   },
   backJoint:()=>{const b=state.returnTo;openCard(b.v,state.topic,b.side,b.sample);$('meeting').open=true;$('meeting').scrollIntoView()},
   jump:()=>{const pane=$('meeting')||reading.querySelector('.artDetail,details.paper:not(.cycles,.reviewNote,.cross)');pane.open=true;pane.scrollIntoView({block:'start'})},
   licenses:()=>{dialog('开源许可','<pre style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>');$('body').firstChild.textContent=window.MingLicense},
   close:()=>drawer.close()};
 document.addEventListener('click',async e=>{
   const b=e.target.closest('button');if(!b)return;
   const {cal,action,topic,side}=b.dataset;
   if(busy)return;
   if(['library','allBooks','usedBooks','methodShelf','options','joint'].includes(action)){
     if(!await demand('panels'))return;
   }else if(action==='licenses'){
     if(!await demand('license'))return;
   }else if(cal==='lunar'&&!state.lunar){
     if(!await demand('date'))return;
   }else if(action==='sample'||action==='sampleAll'||
             (b.dataset.play&&!reading.hidden)||(action==='history'&&saved().length)){
     const ids=action==='sampleAll'?['joint']:action==='history'?saved().map(c=>c.v.quest?'joint':c.v.art):[b.dataset.play||session.art];
     if(!await demand('chart',ids))return;
   }
   if(b.dataset.play)selectMethod(b.dataset.play);
   if(b.dataset.size)chooseSize(Number(b.dataset.size));
   if(b.dataset.deep)viewSingle(b.dataset.deep);
   if(b.dataset.pside!==undefined){
     const v=state.result.input,n=Number(b.dataset.pside),back=state.returnTo?.v;
     if(same(v.at,v.quest)&&!canAsk(v,state.side,n))return;
     if(back&&same(back.at,back.quest)&&!canAsk(back,state.returnTo.side,n))return;
     if(same(v.at,v.quest))v.qside=n;
     else v.pside=n;
     if(back){
       if(same(back.at,back.quest))back.qside=n;
       else back.pside=n;
     }
     if(!state.sample)remember(v);
     render();reading.querySelector('.cycles').open=true;reading.querySelector('[data-pside="'+n+'"]').focus({preventScroll:true});
     reading.querySelector('.periodHeader').scrollIntoView({block:'center'});
   }
   if(b.dataset.qside!==undefined){
     const v=state.result.input,n=Number(b.dataset.qside);
     if(!canAsk(v,state.side,n))return;
     v.qside=n;render();$('meeting').open=true;$('meeting').scrollIntoView()
   }
   if(cal&&state.lunar!==(cal==='lunar'))attempt(()=>{
     const raw=input();
     const v=raw.year&&raw.month&&raw.day?G.convert(raw,!state.lunar):{...raw,lunar:!state.lunar};
     if(v.year!=null&&(v.year<1901&&!v.lunar || v.year>2099))throw Error('换算后超出范围，请重新选择日期。');
     setup(session.art,v,true);
   });
   if(topic){
     if(!reading.hidden&&topic!==state.topic){delete state.result.input.occasion;if(state.returnTo)delete state.returnTo.v.occasion}
     state.topic=topic;
     market.talk(false);
     if(!reading.hidden){
       const was=Array.from(reading.querySelectorAll('details'),d=>d.open);
       render();
       reading.querySelectorAll('details').forEach((d,i)=>d.open=was[i]);
       reading.querySelector('[data-topic="'+topic+'"]').focus({preventScroll:true});
     }else $('choose').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.topic===topic));
   }
   if(side!==undefined){
     if(state.returnTo&&resultArt().ask&&!canAsk(state.returnTo.v,state.returnTo.side,Number(side)))return;
     state.side=Number(side);
     if(state.returnTo){
       if(resultArt().ask)state.returnTo.v.qside=state.side;
       else state.returnTo.side=state.side;
       align(state.returnTo.v,state.returnTo.side);
       if(same(state.returnTo.v.at,state.returnTo.v.quest))state.result.input.pside=state.returnTo.v.qside||0;
     }
     render();reading.querySelector('[data-side="'+side+'"]').focus({preventScroll:true})}
   if(paper)paper.entryClick(b);
   if(action&&actions[action])actions[action]();
 });
 drawer.addEventListener('click',e=>{if(e.target===drawer&&!drawer.contains(document.elementFromPoint(e.clientX,e.clientY)?.parentElement)){
   const rect=drawer.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)drawer.close();
 }});
 fillCoins();
 setup('zi',emptyBirth());entered=false;
 showHome(true);
 const openIndex=async()=>{
   const example=location.hash;
   if((example==='#job-verses'||example==='#shop-verses')&&!drawer.open&&await demand('chart',['zi'])){
     if(location.hash!==example)return;
     openSample('zi','事业',{topic:'事业',caseId:example==='#job-verses'?0:3,bound:3});
   }
   if(location.hash==='#example'&&!drawer.open&&await demand('chart',['zi'])){
     openSample('zi','事业');
   }
   if(location.hash==='#books'&&!$('shelf').open&&await demand('panels'))window.openCatalog('top');
   if(location.hash==='#methods'&&!drawer.open)methods();
   if(location.hash==='#joint'&&!drawer.open&&await demand('panels'))configure(true);
 };
 const startRoutes=()=>{
   window.addEventListener('hashchange',openIndex);
   openIndex();
 };
 if(base.ready)base.ready.then(show=>{if(show)startRoutes()});
 else startRoutes();
})();
