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
 let V=window.MingReview,S=window.MingStudio;
 const requests=new Map();
 function include(name,global){
   if(window[global])return Promise.resolve();
   if(requests.has(name))return requests.get(name);
   const promise=new Promise((resolve,reject)=>{
     const tag=document.createElement('script');
     tag.src=name+'.js?v=15';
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
     if(kind==='license')list.push(include('license','MingLicense'));
     if(kind==='books'||kind==='chart')list.push(include('library','openCatalog'));
     if(kind==='chart'){
       if(arts.includes('star')||arts.includes('joint'))list.push(include('assets/astronomy','Astronomy'));
       if(arts.includes('ren')||arts.includes('joint'))list.push(include('assets/liuren','LiuRen'));
     }
     await Promise.all(list);
     if(kind==='chart'){
       await include('kernel','MingStudio');
       G=window.GuanMing;A=window.MingArts;V=window.MingReview;S=window.MingStudio;
     }
     $('notice').hidden=true;
     return true;
   }catch{
     const msg='资料未能载入，请检查网络后重试。也可使用完整离线版。';
     if(drawer.open||$('shelf').open)dialog('载入提示','<p>'+msg+'</p>');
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
    sample:exampleJoint,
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
 function loadingName(v){return v.quest?'十门会判':A.method(v.art).name}
 function readVersion(c,v,t,side){
   return v.edition===4?V.compose(c,v,t,side):A.read(c,t);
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
 function artsDetails(r){
   const m=resultArt();
   const rows=r.tables.map(t=>{
     const head='<h3>'+t.title+'</h3>';
     if(t.grid)return head+'<div class="nine">'+t.rows.map(a=>'<section><b>'+a[0]+'</b><span>'+a[1]+'　'+a[2]+'</span><strong>'+a[3]+'</strong><small>天 '+a[4]+'　地 '+a[5]+'</small></section>').join('')+'</div>';
     const td=v=>'<td>'+v+'</td>';
     return head+'<table aria-label="'+t.title+'"><thead><tr>'+t.head.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(a=>'<tr>'+a.map(td).join('')+'</tr>').join('')+'</tbody></table>';
   }).join('');
   const sources=[...m.books.map(b=>['《'+b.title+'》',b.sources[0][1]]),...(r.sources||[])];
   const links=sources.map(([n,u])=>'<a target="_blank" rel="noopener noreferrer" href="'+u+'">'+n+' ↗</a>').join(' ');
   return '<details class="paper artDetail"><summary>'+m.name+'排盘<small>'+state.result.input.year+' 年</small></summary>'+rows+'<h3>排盘约定</h3><p>'+r.note+'</p><p class="fine">时间按北京时间，诗句为系统拟作。</p><p>'+links+'</p><button type="button" class="play" data-action="methodShelf">'+icon('book')+'查看本门典籍与版本</button></details>';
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
 const chart=()=>state.result.charts[state.side];
 const lineData=()=>readVersion(chart(),state.result.input,state.topic,state.side);
 const link=id=>'<a href="'+G.refs[id][1]+'" target="_blank" rel="noreferrer">'+G.refs[id][0]+'</a>';
 const meta=()=>[state.sample?'示例':'',state.result.change?state.result.change.name+(state.side?'后':'前'):'',state.topic].filter(Boolean).join(' · ');
 function explain(c,r) {
   if(r.tables)return artsDetails(r);
   const tr=(head,fn)=>'<tr><th scope="row">'+head+'</th>'+c.pillars.map(p=>'<td>'+fn(p)+'</td>').join('')+'</tr>';
   const count=Object.entries(c.tally).map(([x,v])=>x+' '+v).join('　');

   const flags=c.matches.map(m=>m.label).join('、');
   const books=[...new Set(r.lines.flatMap(s=>s.refs))].map(link).join('　');
   return `<details class="paper"><summary>排盘与取象依据<small>${c.codes}</small></summary>
   <table aria-label="干支与藏干"><thead><tr><th>柱位</th>${c.pillars.map(p=>'<th scope="col">'+p.name+'</th>').join('')}</tr></thead><tbody>
   ${tr('天干',p=>p.g+'<small>'+p.gan+'</small>')}${tr('地支',p=>p.z+'<small>'+p.zhi+'</small>')}
   ${tr('藏干',p=>p.hidden)}${tr('干神',p=>p.god)}${tr('纳音',p=>p.nayin)}</tbody></table>
   <p>明字五行　${count}</p>
   <p class="fine">只统计天干与地支各自的五行，不含藏干，不据数量判断旺衰或喜用。按北京时间排盘，立春换年，十二节换月，零时换日。晚子时日柱仍按当天，时干按次日起。未校正真太阳时和历史夏令时。${c.pillars.length===3?'时辰不详，省去时柱，只取前三柱。':''}</p>
   ${flags?'<p>地支关系　'+flags+'</p>':''}
   <p class="fine">干支与历法对照　${link('time')} ${link('heaven')}</p>
   <p>${books}</p>
   <button type="button" data-action="usedBooks">${icon('book')}查看本门典籍与版本</button>
   </details>`;
 }
 function render(){
   trackClocks();
   const c=chart(),r=lineData(),t=state.result.change;
   const split=t?`<div id="split"><div>当日 ${t.at} 交${t.name}，所给时间横跨节令，请对照两种排盘。</div>
   <div class="seg" role="group" aria-label="交节时段">${['交节前','交节后'].map((v,i)=>'<button type="button" data-side="'+i+'" aria-pressed="'+(i===state.side)+'">'+v+'</button>').join('')}</div></div>`:'';
   const m=resultArt(),v=state.result.input,joint=!!v.quest;
   const back=state.returnTo?'<button type="button" class="switch" data-action="backJoint">返回会判</button>':'<button class="switch" type="button" data-action="'+(joint?'joint':'methods')+'" aria-haspopup="dialog">'+(joint?'十门会判 · 重排':m.name+' · 换一门 ▾')+'</button>';
   reading.innerHTML=`<div class="tools"><div class="leftTools"><button type="button" data-action="${joint?'joint':'home'}">${icon('edit')}${state.sample?'填写':'修改'}${joint?'会判':m.ask?'问事':'生辰'}</button>
    ${joint?'<button class="switch" type="button" data-action="home">'+(document.body.classList.contains('atStall')?'返回卦摊':'返回单门')+'</button>':back}</div>
    <div class="actions"><button type="button" data-action="favorite">${icon('save')}<span id="favorite">收藏</span></button>
    <button type="button" data-action="copy" title="只抄诗句和题款">${icon('copy')}复制判词</button><button class="filled" type="button" data-action="image">${icon('image')}保存图片</button></div></div>
    ${split}<div class="resultGrid">
    <div class="topics verseTopics" role="group" aria-label="切换所问之事">${topics(true)}</div>
    <section class="paper verse${v.edition===4?' inkTitle':''}" data-ink="${r.dir==='待'?'木':r.theme||''}">
     <img src="${picture().getAttribute('src')}" alt="">
     <div class="kicker"><b></b>${meta()}${joint?'会判':'判词'}<b></b></div>
     <h2>${r.title}<span class="seal">观命</span></h2>
     <blockquote>${r.poem}</blockquote>
     ${r.occasion?.detail?'<div class="giftVerse"><span>赠联</span><p class="couplet">'+r.occasion.detail.verse.replace('，','，<br>')+'</p></div>':''}
    </section>
    <div class="verseFoot"><div class="formatPicker"><div class="newControls" role="group" aria-label="笺式"><button type="button" data-size="4" aria-pressed="${v.edition===4&&v.size===4}">四句</button><button type="button" data-size="8" aria-pressed="${v.edition===4&&v.size===8}">八句</button>
    ${joint?'<button type="button" data-action="jump">十门对读</button>':'<button type="button" data-action="classic" aria-pressed="'+(v.edition!==4)+'">古式四句</button>'}</div>
    <button type="button" class="aboutFormat" data-action="formats" aria-haspopup="dialog">笺式说明</button></div>
    ${window.MingInquiry.panel(r)}
    ${!joint&&!state.returnTo?'<button type="button" class="toJoint" data-action="joint">'+(state.sample?'用我的资料做十门会判':'用这份资料做十门会判')+'</button>'+(state.sample?'<button type="button" class="sampleAll" data-action="sampleAll">查看会判示例</button>':''):''}</div></div>
    ${S.more(v,r)}${explain(c,r.raw||r)}`;
   const board=reading.querySelector('.artDetail')||reading.querySelector('details.paper:not(.cycles,.reviewNote,.council)');
   const inputs=document.createElement('div');
   inputs.className='chartInput';
   inputs.innerHTML='<p>'+copyInputs(r,c).slice(1,-1).join('<br>')+'<br>农历 '+c.lunar+'</p><button type="button" class="play" data-action="copyChart">复制排盘输入</button>';
   board.querySelector('summary').after(inputs);
   markFavorite();
 }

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
 function markFavorite(){
   if($('favorite'))$('favorite').textContent=saved().some(s=>key(s)===key(current()))?'已收藏':'收藏';
 }
 const methodCode=x=>x.v.quest?'joint':x.v.art||'zi';
 const formatName=v=>v.edition!==4?'古式四句':v.size===8?'八句 · 长笺':'四句 · 短笺';
 const cardDay=x=>/^\d{4}-\d{2}-\d{2}$/.test(x.savedDay)?x.savedDay:'早期收藏';
 const alias=x=>typeof x.alias==='string'?x.alias.trim().slice(0,24):'';
 let opened=[],removed=null,undoTimer;
 function restore(){
   if(!removed)return;
   const list=saved(),{rec,index}=removed;
   if(!list.some(x=>key(x)===key(rec))){
     if(list.length>=100)return tell('已达收藏上限。');
     list.splice(index,0,rec);
     if(!store(list))return;
   }
   clearTimeout(undoTimer);removed=null;
   $('notice').hidden=true;markFavorite();
   if(drawer.open&&$('cardList'))history();
   else tell('已恢复收藏');
 }
 function removeAt(list,index){
   const [rec]=list.splice(index,1);
   if(!store(list))return;
   removed={rec,index};clearTimeout(undoTimer);
   undoTimer=setTimeout(()=>{
     removed=null;$('restoreRow')?.remove();
     if($('notice').querySelector('[data-action=restore]'))$('notice').hidden=true;
   },9000);
   markFavorite();
   if(drawer.open&&$('cardList'))history();
   else{
     clearTimeout(timer);
     $('notice').innerHTML='已取消收藏　<button type="button" data-action="restore">撤销</button>';
     $('notice').hidden=false;
   }
 }
 function favorite(){
   const rec=current(),list=saved(),found=list.findIndex(s=>key(s)===key(rec));
   if(found>=0)return removeAt(list,found);
   if(removed&&key(removed.rec)===key(rec))return restore();
   if(list.length>=100)return tell('已收藏 100 份，请先移除不需要的命笺。');
   const now=new Date();
   rec.savedDay=[now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join('-');
   list.unshift(rec);
   if(store(list)){markFavorite();tell('已收藏至本机的「我的命笺」')}
 }
 function renameCard(index){
   const rec=opened[index];
   dialog('命笺别名','<form id="renameForm"><label class="vField">别名（选填，最多 24 字）<input id="aliasText" maxlength="24" autocomplete="off"></label><p class="fine">别名仅保存在当前浏览器，不随判词复制或存图。留空可清除。</p><button type="submit" class="primary">保存别名</button><button type="button" data-action="history">返回收藏</button></form>');
   $('aliasText').value=alias(rec);$('aliasText').focus();
   $('renameForm').onsubmit=e=>{
     e.preventDefault();
     const list=saved(),item=list.find(x=>key(x)===key(rec));
     if(item){item.alias=$('aliasText').value.trim();if(!store(list))return}
     history();
   };
 }
 function history(){
   const art=$('savedMethod')?.value,day=$('savedDay')?.value;
   opened=saved();
   const ids=new Set(opened.map(methodCode));
   const days=[...new Set(opened.map(cardDay))].sort((a,b)=>Number(a==='早期收藏')-Number(b==='早期收藏')||b.localeCompare(a));
   let html=removed?'<div id="restoreRow" role="status">已移除一份命笺<button type="button" class="play" data-action="restore">撤销</button></div>':'';
   html+=opened.length?'<p class="fine">收藏仅留在本机。日期按收藏当天分组，旧记录以当前版本重排。</p>'+
    '<div class="savedPick"><select id="savedMethod" aria-label="按门类筛选">'+opt('','全部门类')+
    [...A.methods,{id:'joint',name:'十门会判'}].filter(m=>ids.has(m.id)).map(m=>opt(m.id,m.name)).join('')+
    '</select><select id="savedDay" aria-label="按收藏日期筛选">'+opt('','全部日期')+days.map(d=>opt(d,d)).join('')+'</select></div>':
    '<p>还没有收藏的命笺。</p><p class="fine">写笺后点击「收藏」，就能在这里重新打开。收藏仅保存在当前浏览器。</p>';
   dialog('我的命笺',html+'<div id="cardList"></div>');
   if(!opened.length)return;
   if(ids.has(art))$('savedMethod').value=art;
   if(days.includes(day))$('savedDay').value=day;
   const cache=new Map();
   function entry(x,i){
     if(cache.has(i))return cache.get(i);
     const el=document.createElement('div');el.className='savedCard';
     cache.set(i,el);
     const drop=document.createElement('button');
     drop.type='button';drop.dataset.delete=i;drop.textContent='移除';
     try{
       const corrected=x.side===1&&same(x.v,x.v.quest)&&!x.v.qside;
       const input=corrected?{...x.v,qside:1}:x.v;
       const a=A.calculate(input), c=a.charts[x.side]||a.charts[0],r=readVersion(c,input,x.topic,x.side);
       const title=loadingName(input)+' · '+r.title+' · '+x.topic+(x.sample?'（示例）':'');
       const question=input.quest?'　问事 '+S.stamp(input.quest).replace('T',' ')+(r.joint?.turn?(input.qside?' 交后':' 交前'):''):'';
       const tracking=r.period?.date?'　参看 '+r.period.date+(r.period.turn?(r.period.selected?' 交后':' 交前'):''):'';
       const nearby=r.occasion?.detail?' · '+window.MingInquiry.label(r.occasion.detail):'';
       const caption=formatName(input);
       el.innerHTML='<button type="button" data-load="'+i+'"><b></b><strong></strong><span></span><small></small></button><div class="editSaved"><button type="button" data-rename="'+i+'">改别名</button>'+(x.v.occasion?'<button type="button" data-wipe="'+i+'">清除近况</button>':'')+'</div>';
       el.querySelector('b').textContent=caption;
       el.querySelector('strong').textContent=alias(x)||title;
       el.querySelector('span').textContent=(alias(x)?title:'')+nearby.replace(/^ · /,alias(x)?' · ':'');
       el.querySelector('small').textContent=c.solar+'　'+c.time+((a.change||r.joint?.birthTurn)?(x.side?' 交节后':' 交节前'):'')+question+tracking+(corrected?'　同分钟问事按交后重读':'');
       drop.setAttribute('aria-label','移除'+alias(x)+title+caption);
       el.querySelector('.editSaved').append(drop);
     }catch{el.textContent='旧记录无法读取';el.append(drop)}
     return el;
   }
   function show(){
     const list=$('cardList');list.replaceChildren();
     const filter=$('savedMethod').value,date=$('savedDay').value;
     for(const d of days){
       if(date&&d!==date)continue;
       const heading=document.createElement('h3');heading.textContent=d;
       opened.forEach((x,i)=>{
         if(cardDay(x)!==d||(filter&&methodCode(x)!==filter))return;
         if(!heading.parentNode)list.append(heading);
         list.append(entry(x,i));
       });
     }
     if(!list.childElementCount)list.textContent='这一天没有该门类的收藏。';
   }
   $('savedMethod').onchange=$('savedDay').onchange=show;show();
 }
 function copyInputs(r,c){
   const v=state.result.input,t=state.result.change;
   const date=u=>S.stamp(u).replace('T',' ');
   const side=(turn,s)=>turn?'　'+turn.name+(s?'后':'前')+'（'+turn.at+'）':'';
   const lines=['排盘输入 · 公历北京时间','门类　'+loadingName(v)+(state.sample?'（示例）':''), (resultArt().ask?'问事':'出生')+'　'+
     (v.hour===null?c.solar+' 时辰不详':date(v))+side(t,state.side)];
   if(v.quest)lines.push('问事　'+date(v.quest)+side(r.joint?.turn,v.qside));
   if(v.yao?.length)lines.push('爻值 · 自下而上　'+v.yao.join('、'));
   if(r.period?.date)lines.push('参看　'+r.period.date+side(r.period.turn,r.period.selected)+
     '　'+(v.sex===1?'男命':v.sex===0?'女命':'不排大运'));
   lines.push('所问　'+state.topic+'　'+(v.edition===4?(v.size===8?'八句':'四句'):'古式四句')+'　观命笺 V15');
   return lines;
 }
 function textCard(){
   const r=lineData();
   return ['观命笺 · '+loadingName(state.result.input)+' · '+meta()+'判词','',r.title,r.poem,
     ...(r.occasion?.detail?['','赠联',r.occasion.detail.verse]:[]),'','系统拟作，仅供传统文化赏读。'].join('\n');
 }
 async function copy(data=false){
   const text=data?copyInputs(lineData(),chart()).join('\n'):textCard();
   try{await navigator.clipboard.writeText(text);tell(data?'已复制排盘，含输入时间，请注意分享范围':'已复制判词')}catch{
     const temp=document.createElement('textarea');temp.value=text;document.body.append(temp);temp.select();
     const ok=document.execCommand('copy');temp.remove();
     if(ok)tell(data?'已复制排盘，含输入时间，请注意分享范围':'已复制判词');else dialog(data?'复制排盘':'复制判词','<textarea readonly style="width:100%;height:55vh">'+text+'</textarea>');
   }
 }
 async function imageCard(){
   const r=lineData(), caption=loadingName(state.result.input)+' · '+meta()+'判词';
   try{
   const bg=picture();
   const lettering=getComputedStyle(reading.querySelector('blockquote')).fontFamily;
   const titleFace=getComputedStyle(reading.querySelector('.verse h2')).fontFamily;
   await Promise.all([document.fonts.load('84px '+titleFace,r.title).catch(()=>[]),
     document.fonts.load('54px '+lettering,r.poem+(r.occasion?.detail?.verse||'')),bg.decode()]);
   const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
   const font=' "Songti SC","STSong","SimSun",serif', sans=' "Microsoft YaHei","PingFang SC",sans-serif';
   const ink='#1a3633',red='#a63b28',dim='#5d5448';
   const extra=(r.lines.length-4)*72;
   const gift=r.occasion?.detail?.verse;
   canvas.width=1080;canvas.height=726+extra+(gift?210:0);
   const H=canvas.height;
   const draw=(s,x,y,f,c=ink,align='center')=>{ctx.textAlign=align;ctx.font=f;ctx.fillStyle=c;ctx.fillText(s,x,y)};
   ctx.fillStyle='#fffaee';ctx.fillRect(0,0,1080,H);
   const artHeight=1080*bg.naturalHeight/bg.naturalWidth;
   ctx.drawImage(bg,0,0,1080,artHeight);
   // 两幅画的长宽比不同，晕染跟随实际画幅收尾，右侧给诗句留出纸色。
   const wash=ctx.createLinearGradient(390,0,660,0);
   wash.addColorStop(0,'#fffaee00');wash.addColorStop(.68,'#fffaeebd');wash.addColorStop(1,'#fffaeedd');
   ctx.fillStyle=wash;ctx.fillRect(0,0,1080,artHeight);
   const fade=ctx.createLinearGradient(0,0,0,artHeight);
   fade.addColorStop(0,'#fff9ec70');fade.addColorStop(.65,'#fff9ec0d');fade.addColorStop(.98,'#fffaee');
   ctx.fillStyle=fade;ctx.fillRect(0,0,1080,artHeight+2);
   ctx.strokeStyle='#b69660';ctx.lineWidth=2;ctx.strokeRect(27,27,1026,H-54);ctx.lineWidth=1;ctx.strokeRect(36,36,1008,H-72);
   draw('观命笺   ·   '+caption,540,105,'bold 32px'+font,red);
   draw(r.title,540,220,'84px '+titleFace);
   r.poem.split('\n').forEach((s,i)=>draw(s,777,315+72*i,'54px '+lettering));
   if(gift){
     const y=604+extra;
     ctx.fillStyle='#ad814a';ctx.fillRect(389,y,302,1);
     draw('赠  联',540,y+61,'bold 30px'+font,red);
     draw(gift,540,y+144,'47px '+lettering);
   }
   draw('系统拟作    ·    传统文化赏读',540,H-83,'26px'+sans,dim);
   const a=document.createElement('a');a.download='观命笺_'+loadingName(state.result.input)+'_'+r.title+'_'+r.topic+'.png';
   a.href=canvas.toDataURL('image/png');document.body.append(a);a.click();a.remove();
   tell('已生成图片，图中已隐去具体日期和时间。');
   }catch{tell('图片生成失败，请试试复制判词。')}
 }
 const sample={year:1998,month:4,day:10,lunar:false,hour:9,minute:30};
 function applyContext(value){
   if(drawer.open)drawer.close();
   const v=state.result.input;
   if(value)v.occasion=value;else delete v.occasion;
   if(state.returnTo)state.returnTo.v.occasion=value;
   render();
   const target=$('afterword');
   target.focus({preventScroll:true});target.scrollIntoView({block:'center'});
 }
 function formats(){
   const v=state.result.input;
   const old=resultArt().id==='zi'?'四柱的古式判词的四句依次看日干、时令、地支关系或日支意象，最后用十神回应所问。':'每句各取本门的一项盘面信息，按旧版的次序成诗。';
   dialog('笺式说明','<div class="formatInfo">'+
     '<h3>四句 · 短笺</h3><p>每句七字。前两句写景，后两句照应所问。</p>'+
     '<h3>八句 · 长笺</h3><p>沿用短笺的起首两句，中间添两联，末两句与短笺相同。两种篇幅用的是同一张盘，判断方向相同。</p>'+
     (v.quest?'<p class="fine">十门会判只提供短笺和长笺。单看一门时也可选古式四句。</p>':
      '<h3>古式四句 · 旧版写法</h3><p>沿用本站早期的取象顺序，诗句为本站拟作。'+old+'</p>'+
      '<p class="fine">查看古式时暂收赠联，切回四句或八句即可恢复。古式收藏和存图均不含近况。</p>')+'</div>');
 }
 const actions={formats,restore,askDetail:()=>window.MingInquiry.ask(lineData(),dialog,applyContext),
   forgetDetail:()=>applyContext(null),

   copyChart:()=>copy(true),landscape,home:showHome,sample:()=>openSample(session.art,state.topic),sampleAll:()=>exampleJoint(state.topic,state.result.input.size),library:()=>window.openCatalog('top'),allBooks:()=>window.openCatalog('all'),usedBooks:()=>window.openCatalog('used'),conventions,history,copy,image:imageCard,favorite,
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
   const {cal,action,topic,side,load}=b.dataset;
   if(busy)return;
   if(['library','allBooks','usedBooks','methodShelf'].includes(action)){
     if(!await demand('books'))return;
   }else if(action==='licenses'){
     if(!await demand('license'))return;
   }else if((cal==='lunar'&&!state.lunar)||action==='options'||action==='sample'||action==='joint'||action==='sampleAll'||
             (b.dataset.play&&!reading.hidden)||(action==='history'&&saved().length)){
     const ids=(action==='joint'||action==='sampleAll')?['joint']:action==='history'?saved().map(c=>c.v.quest?'joint':c.v.art):[b.dataset.play||session.art];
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
   if(load!==undefined){
     const x=opened[Number(load)];
     drawer.close();openCard({edition:3,...x.v},x.topic,x.side,x.sample);
   }
   if(b.dataset.wipe!==undefined){
     const index=Number(b.dataset.wipe),list=saved();
     if(list[index]&&key(list[index])===key(opened[index])){
       const before=key(list[index]);
       delete list[index].v.occasion;
       const merged=uniqueCards(list).length<list.length;
       if(store(list)){
         if(!reading.hidden&&(key(current())===before||key({...current(),v:{...state.result.input,edition:4,size:opened[index].v.size}})===before)){
           delete state.result.input.occasion;
           if(state.returnTo)delete state.returnTo.v.occasion;
           render()
         }
         if(state.returnTo&&key({...state.returnTo,topic:state.topic})===before)delete state.returnTo.v.occasion;
         history();markFavorite();tell(merged?'近况已清除，已合并相同收藏':'已清除这份收藏的近况')
       }
     }else history();
   }
   if(b.dataset.rename!==undefined)renameCard(Number(b.dataset.rename));
   if(b.dataset.delete!==undefined){
     const index=Number(b.dataset.delete),list=saved();
     if(list[index]&&key(list[index])===key(opened[index])){
       removeAt(list,index);
     }else history();
   }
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
   if(location.hash==='#books'&&!$('shelf').open&&await demand('books'))window.openCatalog('top');
   if(location.hash==='#methods'&&!drawer.open)methods();
   if(location.hash==='#joint'&&!drawer.open&&await demand('chart',['joint']))configure(true);
 };
 window.addEventListener('hashchange',openIndex);
 openIndex();
})();
