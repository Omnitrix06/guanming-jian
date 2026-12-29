/* 随推演模块加载。首页表单、卦摊和小签不依赖命笺渲染、存图或收藏管理。 */
'use strict';
window.MingPaper=function({$,state,reading,drawer,A,G,V,S,pad,opt,icon,dialog,tell,stopNotice,
  resultArt,trackClocks,openCard,picture,topics,same,key,uniqueCards,current,saved,store}){
 function loadingName(v){return v.quest?'十门会判':A.method(v.art).name}
 function readVersion(c,v,t,side){
   return v.edition===4?V.compose(c,v,t,side):A.read(c,t);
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
     stopNotice();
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
   lines.push('所问　'+state.topic+'　'+(v.edition===4?(v.size===8?'八句':'四句'):'古式四句')+'　观命笺 V16');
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
   const r=lineData(), name=loadingName(state.result.input), caption=name+' · '+meta()+'判词';
   try{
   const lettering=getComputedStyle(reading.querySelector('blockquote')).fontFamily;
   const titleFace=getComputedStyle(reading.querySelector('.verse h2')).fontFamily;
   const preview=picture();
   let bg=preview;
   if(preview.dataset.full){
     const original=new Image();
     original.src=preview.dataset.full;
     try{await original.decode();bg=original}catch{/* 断网时仍可用已显示的预览图存笺。 */}
   }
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
   const a=document.createElement('a');a.download='观命笺_'+name+'_'+r.title+'_'+r.topic+'.png';
   a.href=canvas.toDataURL('image/png');document.body.append(a);a.click();a.remove();
   tell(bg===preview&&preview.dataset.full?'原图未载入，已用预览画面存笺。':'已生成图片，图中已隐去具体日期和时间。');
   }catch{tell('图片生成失败，请试试复制判词。')}
 }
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
 function entryClick(b){
   const {load}=b.dataset;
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
 }
 return {render,entryClick,actions:{formats,restore,history,copy,image:imageCard,favorite,
   askDetail:()=>window.MingInquiry.ask(lineData(),dialog,applyContext),
   forgetDetail:()=>applyContext(null),copyChart:()=>copy(true)}};
};
