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
 const selected=id=>Number($(id).value);
 let A=window.MingArts||{methods:base.methods,method:id=>base.methods.find(m=>m.id===id)};
 const session={art:'zi',birth:null,question:null};
 const selectedArt=()=>A.method(session.art);
 const resultArt=()=>A.method(state.result.input.art);
 let V=window.MingReview,S=window.MingStudio;
 const requests=new Map();
 function include(name,global){
   if(window[global])return Promise.resolve();
   if(requests.has(name))return requests.get(name);
   const promise=new Promise((resolve,reject)=>{
     const tag=document.createElement('script');
     tag.src=name+'.js?v=12';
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
 const lastSide=(type,v)=>rememberedSides[type]?.when===instant(v)?rememberedSides[type]?.side||0:0;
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
 function configure(joint){
   const active=!reading.hidden;
   const v=active?state.result.input:settings;
   const ask=active?resultArt().ask:selectedArt().ask;
   const base=active?v:input();
   S.configure({joint,dialog,close:()=>drawer.close(),birth:ask?session.birth:base,q:v.quest||(ask?base:session.question)||currentClock(),v,
    values:v.yao||coinValues(),topic:state.topic,now:currentClock,ask,
    sample:(topic,size)=>{
      const quest={year:2026,month:3,day:22,hour:10,minute:15,lunar:false};
      openCard({...sample,art:'zi',size,quest,at:quest,sex:1,yao:[7,7,7,9,8,8]},topic,0,true);
    },
    submit:(options,topic)=>{
     if(joint){
       const birthSide=active&&!ask&&same(v,options)&&state.result.change?state.side:lastSide('birth',options);
       const qside=same(v.quest,options.quest)?v.qside||0:
         active&&ask&&same(v,options.quest)&&state.result.change?state.side:lastSide('question',options.quest);
       const pside=same(options.at,options.quest)?qside:same(options.at,v.at)?v.pside||0:0;
       const context=active&&topic===state.topic&&same(options,ask?session.birth:base)&&
         (!ask||same(options.quest,base))&&(!v.quest||same(options.quest,v.quest));
       return openCard({...options,qside,pside,occasion:context?v.occasion:undefined},topic,birthSide,false);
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
   return v.edition===4?V.read(c,v,t,side):A.read(c,t);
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
   if(v.hour===null&&!m.optional){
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
   const record=input();
   if($('hour').selectedIndex<0||$('minute').selectedIndex<0)record.hour=record.minute=null;
   session[old.ask?'question':'birth']=record;
   const v={...(m.ask?(session.question||currentClock()):session.birth),...settings,art:id};
   if(m.coins)v.yao=coinValues();
   if(wasReading&&old.ask===m.ask)v.occasion=state.result.input.occasion;
   if(wasReading&&state.sample)return openSample(id,state.topic,v.occasion);
   const ready=(v.hour!==null||m.optional)&&(!m.coins||v.yao.every(Boolean));
   if(wasReading&&old.ask===m.ask&&ready)return openCard(v,state.topic,lastSide(m.ask?'question':'birth',v),false,false,true);
   setup(id,v,old.ask===m.ask&&v.hour===null);showHome();
   $('pick').focus({preventScroll:true});
 }
 function methods(){
   const groups=[false,true].map(ask=>'<section><h3>'+(ask?'问事起盘':'生辰排盘')+'</h3>'+A.methods.filter(m=>m.ask===ask).map(m=>
    '<button type="button" data-play="'+m.id+'" aria-pressed="'+(session.art===m.id)+'"><span>'+pad(m.rank)+'</span><span><strong>'+m.name+'</strong><small>'+m.tip+'</small></span></button>').join('')+'</section>').join('');
   dialog('十门推演','<div class="methods">'+groups+'</div><p class="fine">'+(reading.hidden?'选择门类后填写日期或卦爻。':state.sample?'正在查看示例，切换后将显示该门示例。':'同组会沿用当前时间。需要补充卦爻或时辰时，将返回填写页。')+'生辰与问事时间分开记录。</p>');
 }
 function openSample(id,topic='综合',occasion){
   const m=A.method(id),v={...(m.ask?{year:2020,month:3,day:22,lunar:false,hour:3,minute:0}:sample),art:m.id};
   if(m.coins)v.yao=[7,7,7,9,8,8];
   if(id!==session.art){
     session[selectedArt().ask?'question':'birth']=input();
     setup(m.id,(m.ask?session.question:session.birth)||(m.ask?currentClock():sample));
   }
   openCard({...v,occasion,size:settings.size,sex:settings.sex,at:settings.at||currentClock()},topic,0,true);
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
   return '<details class="paper artDetail" open><summary>'+m.name+'排盘<small>'+r.brief+'</small></summary>'+rows+'<h3>排盘约定与原笺取法</h3><p>'+r.note+'</p><p class="fine">此处的选句说明对应「原笺」。新版按整首的方向与所问收句。时间按北京时间，诗句与解读由系统拟写。</p><p>'+links+'</p><button type="button" class="play" data-action="methodShelf">'+icon('book')+'查看本门典籍与版本</button></details>';
 }
 const input=()=>{
   const missing=$('unknown').checked||$('hour').selectedIndex<0||$('minute').selectedIndex<0;
   return {year:selected('year'),month:selected('month'),day:selected('day'),lunar:state.lunar,hour:missing?null:selected('hour'),minute:missing?null:selected('minute')};
 };
 function dates(m,d) {
   const ms=G.months(selected('year'),state.lunar);
   $('month').innerHTML=ms.map(x=>opt(x.i,x.label)).join('');
   const cur=ms.find(x=>x.i===m)||ms.find(x=>x.i===Math.abs(m))||ms[0];
   $('month').value=cur.i;
   $('day').innerHTML=series(cur.days,i=>opt(i+1,state.lunar?G.dayNames[i+1]:i+1+'日'));
   $('day').value=Math.min(d,cur.days);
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
   $('year').innerHTML=series(2100-low,i=>opt(2099-i,(2099-i)+'年'));
   $('year').value=v.year;
   wantedDay=v.day;dates(v.month,wantedDay);
   $('unknown').checked=v.hour===null;
   $('hour').value=v.hour??'';
   $('minute').value=v.minute??'';
   time();
   $('warning').hidden=true;
 }
 $('hour').innerHTML=series(24,h=>opt(h,pad(h)+' 时 · '+G.branches[Math.floor((h+1)/2)%12]+'时'));
 $('minute').innerHTML=series(60,m=>opt(m,pad(m)+' 分'));
 $('unknown').onchange=()=>time(true);
 $('hour').onchange=$('minute').onchange=()=>{entered=true};
 $('day').onchange=()=>{wantedDay=selected('day')};
 $('year').onchange=$('month').onchange=()=>dates(selected('month'),wantedDay);
 $('form').addEventListener('change',()=>{
   const missing=!$('unknown').checked&&($('hour').value===''||$('minute').value==='');
   if(missing)$('warning').textContent='请填写小时和分钟，或勾选「时辰不详」。';
   $('warning').hidden=!missing;
 });
 $('form').addEventListener('submit',async e=>{
   e.preventDefault();
   if(!$('unknown').checked&&input().hour===null)return tell('请先补全时分。');
   const v=formInput(),topic=state.topic;
   if(await demand('chart',[v.art]))attempt(()=>openCard(v,topic,lastSide(selectedArt().ask?'question':'birth',v),false,false,true));
 });
 function attempt(fn) {
   try{fn()}catch(e){$('warning').textContent=e.message;$('warning').hidden=false}
 }
 function topics(compact){
   return G.topics.map(name=>'<button type="button" data-topic="'+name+'" aria-pressed="'+(name===state.topic)+'">'+(compact?'':icon(name))+name+'</button>').join('');
 }
 function showHome(){
   $('notice').hidden=true;
   $('scenery').textContent='换景';
   market.talk(false);
   document.body.classList.remove('readMode');
   guideItems=[];
   reading.hidden=true;
   $('home').hidden=false;
   $('choose').innerHTML=topics(false);
   window.scrollTo(0,0);
 }
 function openCard(v,topic,side,sample,keep=false,keepDraft=false){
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
   const list=r.lines.map(s=>'<li><b>'+s.tag+'</b>　'+s.why+'<br>'+s.refs.map(link).join(' ')+'</li>').join('');
   const flags=c.matches.map(m=>m.label).join('、');
   const related=r.readings.map(x=>'<section><h3>'+x.name+'</h3><p>'+x.text+'</p>'+x.refs.map(link).join(' ')+'</section>').join('');
   return `<details class="paper"><summary>排盘与取象依据<small>${c.codes}</small></summary>
   <table aria-label="干支与藏干"><thead><tr><th>柱位</th>${c.pillars.map(p=>'<th scope="col">'+p.name+'</th>').join('')}</tr></thead><tbody>
   ${tr('天干',p=>p.g+'<small>'+p.gan+'</small>')}${tr('地支',p=>p.z+'<small>'+p.zhi+'</small>')}
   ${tr('藏干',p=>p.hidden)}${tr('干神',p=>p.god)}${tr('纳音',p=>p.nayin)}</tbody></table>
   <p>明字五行　${count}</p>
   <p class="fine">只统计天干与地支各自的五行，不含藏干，不据数量判断旺衰或喜用。按北京时间排盘，立春换年，十二节换月，零时换日。晚子时日柱仍按当天，时干按次日起。未校正真太阳时和历史夏令时。${c.pillars.length===3?'时辰不详，省去时柱，只取前三柱。':''}</p>
   ${flags?'<p>地支关系　'+flags+'</p>':''}
   <p><b>原笺总批取法</b>　${r.overviewRule}</p>
   <p class="fine">干支与历法对照　${link('time')} ${link('heaven')}</p>
   <ol>${list}</ol>
   <p class="fine">此处展示原版逐项取象。地支关系并见时，优先取涉及日支的一组，同等时按三合、相冲、六合依次选取。新版的整体判断、行运与撰句方式在对应栏目中说明。</p>
   </details>
   <details class="paper cross"><summary>本盘典籍对读<small>月支藏干 · 四时调候 · 日主与纳音</small></summary>
    <div class="related">${related}</div>
    <button type="button" data-action="usedBooks">${icon('book')}查看命笺所据的十种典籍</button>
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
    <button type="button" data-action="copy" title="含排盘时间、所选近况与爻值，请留意分享范围">${icon('copy')}复制全文</button><button class="filled" type="button" data-action="image">${icon('image')}保存图片</button></div></div>
    ${split}<div class="resultGrid"><section class="paper verse">
    <img src="${picture().getAttribute('src')}" alt="">
    <div class="kicker"><b></b>${meta()}${joint?'会判':'判词'}<b></b></div>
    <h2>${r.title}<span class="seal">观命</span></h2>
    <blockquote>${r.poem}</blockquote>
    <p class="fine">${joint?'出生 · ':''}公历 ${c.solar}　${c.time}<br>农历 ${c.lunar}${joint?'<br>问事 · '+S.stamp(v.quest).replace('T',' '):''}</p>
    <button class="brief" type="button" data-action="jump">${r.brief||c.codes}</button>
    <div class="newControls"><button type="button" data-size="4" aria-pressed="${v.edition===4&&v.size===4}">四句</button><button type="button" data-size="8" aria-pressed="${v.edition===4&&v.size===8}">八句</button>
    ${joint?'<button type="button" data-action="jump">十门对读</button>':'<button type="button" data-action="classic" aria-pressed="'+(v.edition!==4)+'">原笺</button>'}</div>
    ${!joint&&!state.returnTo?'<button type="button" class="toJoint" data-action="joint">用这份资料做十门会判</button>':''}
    </section><section class="paper notes"><h2>判词解读</h2><div class="topics" role="group" aria-label="切换所问之事">${topics(true)}</div>
    <p class="overall" data-dir="${r.dir||''}"><b>${r.dir?V.label[r.dir]:'总批'}</b>${r.overall}</p>
    ${window.MingInquiry.panel(r)}${r.lines.map(s=>'<article><h3>'+s.line+'<span>'+s.tag+'</span></h3>'+(s.gloss?'<div class="verseLiteral"><b>白话</b>'+s.gloss+'</div>':'')+'<p>'+(s.gloss?'<b>解意</b>':'')+s.text+(s.example||'')+'</p></article>').join('')}</section></div>
    ${S.more(v,r)}${explain(c,r.raw||r)}`;
   if(document.body.classList.contains('atStall')){
     const title=reading.querySelector('.notes h2');
     title.innerHTML='<span class="hostPortrait"><img alt=""></span>道长解笺<small>松风道人</small>';
     title.querySelector('img').src=window.MingPixel.avatarUrl;
   }
   readingGuide();
   markFavorite();
 }
 // 从本次实际出现的内容构造目录，避免把没有行运的门类引到空页。
 let guideItems=[],scheduled=false;
 function updateGuide(){
   scheduled=false;
   if(reading.hidden||!guideItems.length)return;
   const available=guideItems.filter(item=>item.b.offsetWidth);
   const atBottom=Math.ceil(window.scrollY+window.innerHeight)>=document.documentElement.scrollHeight-1;
   const focused=atBottom&&available.find(({target})=>target===document.activeElement&&target.getBoundingClientRect().top>=50);
   const now=focused||available.filter(({target})=>target.getBoundingClientRect().top<=84).at(-1)||available[0];
   for(const item of guideItems){
     const value=item===now?'location':'false';
     if(item.b.getAttribute('aria-current')!==value)item.b.setAttribute('aria-current',value);
   }
 }
 function trackGuide(){
   if(scheduled||reading.hidden)return;
   scheduled=true;requestAnimationFrame(updateGuide);
 }
 window.addEventListener('scroll',trackGuide,{passive:true});
 window.addEventListener('resize',trackGuide);
 function readingGuide(){
   const guide=document.createElement('div');
   guide.className='guide';
   guide.setAttribute('role','navigation');
   guide.setAttribute('aria-label','命笺目录');
   const sections=[['.resultGrid','判词','判词解读'],['.notes','解读'],['.byLine','逐句','逐句解诗'],['#meeting','对读','十门对读'],['.cycles','行运','四柱行运'],['.reviewNote','取法','判词取法'],['details.paper:not(.cycles,.reviewNote,.cross)','排盘','排盘依据'],['.cross','典籍','典籍对读']];
   guideItems=[];
   for(const [query,label,full] of sections){
     const target=reading.querySelector(query);
     if(!target)continue;
     const b=document.createElement('button');
     b.type='button';
     b.innerHTML='<span>'+label+'</span><span>'+(full||label)+'</span>';
     b.onclick=()=>{
       if(target.tagName==='DETAILS')target.open=true;
       target.focus({preventScroll:true});
       target.scrollIntoView({block:'start'});
       updateGuide();
     };
     target.tabIndex=-1;
     guide.append(b);guideItems.push({target,b});
   }
   reading.querySelector('.resultGrid').before(guide);
   updateGuide();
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
   <p class="fine">判词与解读均为系统拟作，古籍链接供查考。同盘同问的正诗可重现。补充近况只影响随笺赠言、末两句解读和分题对读，不改变盘面。民俗取象缺乏科学预测依据，请勿据此作重大决定。生辰与近况仅在本机处理，点击收藏才写入当前浏览器。复制全文含排盘时间、适用的爻值及自述近况，存图也含自述近况。分享前请核对。点击外部书目需联网。</p>
   <p class="fine">历法采用 <a href="https://github.com/6tail/lunar-javascript" target="_blank" rel="noreferrer">lunar-javascript 1.7.9</a>，题字采用 Ma Shan Zheng。<button type="button" data-action="licenses">查看开源许可</button></p>`);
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
 function favorite(){
   const rec=current(), list=saved(), found=list.findIndex(s=>key(s)===key(rec));
   if(found<0 && list.length>=100)return tell('已收藏 100 份，请先移除不需要的命笺。');
   if(found<0)list.unshift(rec);else list.splice(found,1);
   if(store(list)){markFavorite();tell(found<0?'已收藏至本机的「我的命笺」':'已取消收藏')}
 }
 let opened=[];
 function history(){
   opened=saved();
   let html=opened.length?'<p class="fine">收藏只保存在当前浏览器。点开可重读，移除后不再留存。</p>':'<p>还没有收藏的命笺。</p><p class="fine">生成后点击「收藏」，就能在这里重新打开。收藏仅保存在本机当前浏览器。</p>';
   opened.forEach((x,i)=>{
     try{
       const corrected=x.side===1&&same(x.v,x.v.quest)&&!x.v.qside;
       const input=corrected?{...x.v,qside:1}:x.v;
       const a=A.calculate(input), c=a.charts[x.side]||a.charts[0],r=readVersion(c,input,x.topic,x.side),title=loadingName(input)+' · '+r.title;
       const question=input.quest?'　问事 '+S.stamp(input.quest).replace('T',' ')+(r.joint?.turn?(input.qside?' 交后':' 交前'):''):'';
       const tracking=r.period?.date?'　参看 '+r.period.date+(r.period.turn?(r.period.selected?' 交后':' 交前'):''):'';
       const nearby=r.occasion?.detail?' · '+window.MingInquiry.label(r.occasion.detail):x.v.occasion?' · 旧版近况已隐藏':'';
       const wipe=x.v.occasion?'<button type="button" class="wipeEntry" data-wipe="'+i+'">清除近况</button>':'';
       html+='<div class="entry"><button type="button" data-load="'+i+'"><strong>'+title+' · '+x.topic+nearby+(x.sample?'（示例）':'')+'</strong><span class="fine">'+c.solar+'　'+c.time+(a.change?(x.side?' 交节后':' 交节前'):'')+question+tracking+(corrected?'　同分钟问事按交后重读':'')+'</span></button>'+wipe+'<button type="button" aria-label="移除'+title+'" data-delete="'+i+'">'+icon('remove')+'</button></div>';
     } catch{html+='<div class="entry">旧记录无法读取<button data-delete="'+i+'">移除</button></div>'}
   });
   dialog('我的命笺',html);
 }
 function copyInputs(r,c){
   const v=state.result.input,t=state.result.change;
   const date=u=>S.stamp(u).replace('T',' ');
   const side=(turn,s)=>turn?'　'+turn.name+(s?'后':'前')+'（'+turn.at+'）':'';
   const lines=['排盘输入 · 公历北京时间', (resultArt().ask?'问事':'出生')+'　'+
     (v.hour===null?c.solar+' 时辰不详':date(v))+side(t,state.side)];
   if(v.quest)lines.push('问事　'+date(v.quest)+side(r.joint?.turn,v.qside));
   if(v.yao?.length)lines.push('爻值 · 自下而上　'+v.yao.join('、'));
   if(r.period?.date)lines.push('参看　'+r.period.date+side(r.period.turn,r.period.selected)+
     '　'+(v.sex===1?'男命':v.sex===0?'女命':'不排大运'));
   lines.push('所问　'+state.topic+'　'+(v.edition===4?(v.size===8?'八句':'四句'):'原笺')+'　观命笺 V10');
   return lines;
 }
 function total(r){
   return '总批　'+(r.talk?V.label[r.dir]+'　':'')+r.overall;
 }
 function verseNotes(s){
   return s.gloss?['白话　'+s.gloss,'解意　'+s.text+s.example]:[s.text];
 }
 function textCard(){
   const c=chart(),r=lineData();
   return ['观命笺 · '+loadingName(state.result.input)+' · '+r.title+'｜'+meta()+'判词',...copyInputs(r,c),'',r.brief||c.codes,'',r.poem,'',total(r),...window.MingInquiry.keyPoints(r),'','逐句细解',...r.lines.map(s=>s.line+'（'+s.tag+'）\n'+verseNotes(s).join('\n')),...window.MingInquiry.text(r),...S.extraText(r),...(r.tables?['','排盘与取法',...r.tables.flatMap(t=>[t.title,t.head.join('　'),...t.rows.map(a=>a.join('　'))]),r.note]:[]),'','系统拟作，仅供传统文化赏读。'].join('\n');
 }
 async function copy(){
   const text=textCard();
   try{await navigator.clipboard.writeText(text);tell('已复制全文，含排盘输入，请注意分享范围')}catch{
     const temp=document.createElement('textarea');temp.value=text;document.body.append(temp);temp.select();
     const ok=document.execCommand('copy');temp.remove();
     if(ok)tell('已复制全文，含排盘输入，请注意分享范围');else dialog('复制全文','<textarea readonly style="width:100%;height:55vh">'+text+'</textarea>');
   }
 }
 async function imageCard(){
   const r=lineData(), caption=loadingName(state.result.input)+' · '+meta()+'判词';
   try{
   const bg=picture();
   const lettering=document.body.classList.contains('atStall')?'PixVerse':'Brush';
   await Promise.all([document.fonts.load('54px '+lettering),bg.decode()]);
   const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
   const font=' "Songti SC","STSong","SimSun",serif', sans=' "Microsoft YaHei","PingFang SC",sans-serif';
   const ink='#1a3633',red='#a63b28',dim='#5d5448';
   function wrap(s){
     ctx.font='30px'+sans;
     const lines=[];let text='';
     for(const ch of s){
       if(ctx.measureText(text+ch).width>860&&!'。，、！？”'.includes(ch)){lines.push(text);text=''}
       text+=ch;
     }
     if(text)lines.push(text);return lines;
   }
   const paragraphs=r.lines.map(s=>verseNotes(s).flatMap(wrap)),lead=[total(r),...window.MingInquiry.keyPoints(r)].flatMap(wrap);
   const later=window.MingInquiry.body(r).map(s=>wrap(s));
   const tail=later.length?88+later.flat().length*49:0;
   const extra=(r.lines.length-4)*72;
   canvas.width=1080;canvas.height=831+extra+tail+(paragraphs.flat().length+lead.length)*49+r.lines.length*100;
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
   draw(r.title,540,220,'84px '+lettering);
   r.poem.split('\n').forEach((s,i)=>draw(s,777,315+72*i,'54px '+lettering));
   let y=691+extra;
   ctx.fillStyle='#edf0e5';ctx.fillRect(70,y-51,940,lead.length*49+21);
   ctx.fillStyle='#305f54';ctx.fillRect(70,y-51,5,lead.length*49+21);
   for(const s of lead){draw(s,95,y,'30px'+sans,ink,'left');y+=49}
   y+=51;
   for(let i=0;i<r.lines.length;i++){
     draw(r.lines[i].line,95,y,'bold 38px'+font,ink,'left');
     draw(r.lines[i].tag,985,y,'28px'+sans,red,'right');
     y+=55;
     for(const line of paragraphs[i]){draw(line,95,y,'30px'+sans,'#374943','left');y+=49}
     y+=45;
   }
   if(later.length){
     ctx.fillStyle='#b49054';ctx.fillRect(95,y-34,890,2);
     y+=18;
     for(const [i,rows] of later.entries())for(const line of rows){
       draw(line,95,y,'30px'+sans,i===1?red:ink,'left');y+=49;
     }
   }
   draw('系统拟作    ·    传统文化赏读',540,H-83,'26px'+sans,dim);
   const a=document.createElement('a');a.download='观命笺_'+loadingName(state.result.input)+'_'+r.title+'_'+r.topic+'.png';
   a.href=canvas.toDataURL('image/png');document.body.append(a);a.click();a.remove();
   tell('已生成图片，图中已隐去具体日期和时间。');
   }catch{tell('图片生成失败，请试试复制全文。')}
 }
 const sample={year:1998,month:4,day:10,lunar:false,hour:9,minute:30};
 function applyContext(value){
   if(drawer.open)drawer.close();
   const v=state.result.input;
   if(value)v.occasion=value;else delete v.occasion;
   if(state.returnTo)state.returnTo.v.occasion=value;
   render();
   const target=value?reading.querySelector('.saying'):$('afterword');
   target.focus({preventScroll:true});target.scrollIntoView({block:value?'start':'center'});
 }
 const actions={askDetail:()=>window.MingInquiry.ask(lineData(),dialog,applyContext),
   forgetDetail:()=>applyContext(null),
   seeBasis:()=>{const section=reading.querySelector('.reviewNote');section.open=true;section.querySelector('.origins').scrollIntoView({block:'start'})},
   landscape,home:showHome,sample:()=>openSample(session.art,state.topic),library:()=>window.openCatalog('top'),allBooks:()=>window.openCatalog('all'),usedBooks:()=>window.openCatalog('used'),conventions,history,copy,image:imageCard,favorite,
   methods,now:()=>populate(currentClock()),cast:toss,methodShelf:()=>window.openCatalog('all',resultArt().id),
   options:()=>configure(false),joint:()=>configure(true),draw:market.draw,talk:market.talk,
   classic:()=>{
     const v=state.result.input;
     if(v.occasion){delete v.occasion;tell('已清除本页近况。原笺收藏不含近况。')}
     v.edition=3;v.size=4;render();
   },
   backJoint:()=>{const b=state.returnTo;openCard(b.v,state.topic,b.side,b.sample);$('meeting').scrollIntoView()},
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
   }else if((cal==='lunar'&&!state.lunar)||action==='options'||action==='sample'||action==='joint'||
             (b.dataset.play&&!reading.hidden)||(action==='history'&&saved().length)){
     const ids=action==='joint'?['joint']:action==='history'?saved().map(c=>c.v.quest?'joint':c.v.art):[b.dataset.play||session.art];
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
     render();reading.querySelector('[data-pside="'+n+'"]').focus({preventScroll:true});
     reading.querySelector('.periodHeader').scrollIntoView({block:'center'});
   }
   if(b.dataset.qside!==undefined){
     const v=state.result.input,n=Number(b.dataset.qside);
     if(!canAsk(v,state.side,n))return;
     v.qside=n;render();$('meeting').scrollIntoView()
   }
   if(cal&&state.lunar!==(cal==='lunar'))attempt(()=>{
     if(!$('unknown').checked&&input().hour===null)throw Error('请先补全时分，或勾选「时辰不详」。');
     const v=G.convert(input(),!state.lunar);
     if(v.year<1901&&!v.lunar || v.year>2099)throw Error('换算后超出范围，请重新选择日期。');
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
         if(!reading.hidden&&key(current())===before){
           delete state.result.input.occasion;
           if(state.returnTo)delete state.returnTo.v.occasion;
           render()
         }
         if(state.returnTo&&key({...state.returnTo,topic:state.topic})===before)delete state.returnTo.v.occasion;
         history();markFavorite();tell(merged?'近况已清除，已合并相同收藏':'已清除这份收藏的近况')
       }
     }else history();
   }
   if(b.dataset.delete!==undefined){
     const index=Number(b.dataset.delete),list=saved();
     if(list[index]&&key(list[index])===key(opened[index])){
       list.splice(index,1);
       if(store(list)){history();markFavorite()}
     }else history();
   }
   if(action&&actions[action])actions[action]();
 });
 drawer.addEventListener('click',e=>{if(e.target===drawer&&!drawer.contains(document.elementFromPoint(e.clientX,e.clientY)?.parentElement)){
   const rect=drawer.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)drawer.close();
 }});
 fillCoins();
 setup('zi',{year:2000,month:1,day:1,lunar:false,hour:12,minute:0});entered=false;
 showHome();
 const openIndex=async()=>{
   const example=location.hash;
   if((example==='#job-verses'||example==='#shop-verses')&&!drawer.open&&await demand('chart',['zi'])){
     if(location.hash!==example)return;
     openSample('zi','事业',{topic:'事业',caseId:example==='#job-verses'?0:3,bound:3});
     const start=reading.querySelector('.byLine');
     start.focus({preventScroll:true});
     start.scrollIntoView({block:'start'});
   }
   if(location.hash==='#example'&&!drawer.open&&await demand('chart',['zi'])){
     openSample('zi','事业');
     actions.askDetail();
   }
   if(location.hash==='#books'&&!$('shelf').open&&await demand('books'))window.openCatalog('top');
   if(location.hash==='#methods'&&!drawer.open)methods();
   if(location.hash==='#joint'&&!drawer.open&&await demand('chart',['joint']))configure(true);
 };
 window.addEventListener('hashchange',openIndex);
 openIndex();
})();
