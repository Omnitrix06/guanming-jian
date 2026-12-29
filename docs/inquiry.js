(function(){
'use strict';
const O=window.MingOccasion,E=window.MingEvidence,C=window.MingCatalog;
const $=id=>document.getElementById(id);
const btn=(a,t)=>'<button type="button" class="play" data-action="'+a+'">'+t+'</button>';
const label=d=>d.labels.join(' · ');
function ask(r,dialog,done){
 const [title,scenes]=O.prompts[r.topic],chosen=r.occasion.detail?.code;
 const group=(id,question,items,choice)=>'<fieldset class="answers"><legend>'+question+'</legend>'+
  '<div>'+items.map(([s],i)=>'<label><input type="radio" name="'+id+'" value="'+i+'" '+(choice===i?'checked':'')+' '+(id==='caseId'?'required':'')+'><span>'+s+'</span></label>').join('')+'</div></fieldset>';
 dialog('松风道人 · 问'+(r.topic==='综合'?'近况':r.topic),
  '<form id="inquiry"><div class="questionHead"><img alt=""><p>“同盘也有不同的活法。说说眼下的事，贫道再赠两句。”</p></div>'+
  group('caseId',title,scenes,chosen?.caseId)+group('bound','可有一件要顾及的事？（选填）',O.bounds,chosen?.bound??0)+
  '<p class="fine">近况只用于赠言和解读，原盘和正诗不变。仅在本机处理，收藏、复制或存图时会带上所选内容。复制全文还包含排盘时间和适用的爻值。</p>'+
  '<div class="askActions">'+btn('close','返回命笺')+'<button class="filled" type="submit">请道长细解</button></div></form>');
 const form=$('inquiry');
 form.querySelector('img').src=window.MingPixel.avatarUrl;
 form.onsubmit=e=>{
   e.preventDefault();
   const f=new FormData(form),pick=O.select({topic:r.topic,caseId:Number(f.get('caseId')),bound:Number(f.get('bound'))},r.topic);
   if(pick)done(pick.code);
 };
}
function weigh(r){
 if(!r.talk)return [];
 const t=r.talk;
 return [['利在',t.gain],['当心',t.caution],['转机',t.turn]];
}
function panel(r){
 const o=r.occasion;if(!o)return '';
 const d=o.detail,t=r.talk,j=r.joint;
 const clauses=weigh(r).map(([key,line])=>'<div><dt>'+key+'</dt><dd>'+line+'</dd></div>').join('');
 const saying='<div class="saying" tabindex="-1">'+(t.note?'<p class="crossNote">'+t.note+'</p>':'')+'<dl>'+clauses+'</dl></div>';
 const change=d?'<div class="askBar"><strong>因事赠言</strong>'+btn('askDetail','改近况')+btn('forgetDetail','清除')+'</div>'+
 '<p class="selfReport">你说的近况　'+label(d)+'</p><p class="couplet">'+d.verse+'</p><p>'+t.gift+'</p>'+
 (d.kin?'<p class="kin">'+d.kin+'</p>':'')+
 '<details class="giftSource"><summary>赠言怎样取象？</summary><p>'+d.origin+'</p><p>'+d.bridge+d.advice+'</p></details>':
 '<div class="askBar"><strong>同盘也有不同际遇</strong><button type="button" data-action="askDetail" aria-haspopup="dialog">补充近况，细解此笺</button></div>';
 const source='<details class="limits"><summary>道长为何这样解？</summary><p>'+t.method+'</p>'+
 (j?'<p>生辰组　'+j.birth.why+'</p><p>问事组　'+j.ask.why+'</p>':'')+
 '<p>'+o.notice+'</p><p class="fine">诗与白话为本站拟作。这里的转机指可以留意的迹象，不能据此断定结果或日期。</p>'+btn('seeBasis','查本笺所据典籍 ↗')+'</details>';
 const time=r.period?.readings?'<a class="periodLink" href="#periodRead">另看行运 ↓</a>':'';
 return saying+'<div class="afterword" id="afterword" tabindex="-1">'+change+source+'</div>'+
 '<div class="byLine"><strong>逐句细解</strong>'+time+'</div>';
}
function basis(r){
 const o=r.occasion;
 return '<section class="origins"><h3>本笺用书与取舍</h3><p>以下分列排法、取象和解读边界。古籍各有适用范围，未把书目数量折算成可信度。</p>'+
 (r.joint?'<p>这里列生辰与问事两组的主参、互参。其余各门见「十门对读」。</p>':'')+
 O.citations(r).map(code=>{
 const entry=E.book(code),b=C.byId[code];
 return '<div><strong>《'+b.title+'》</strong><small>'+entry.role+'</small><p>'+entry.decision+'</p>'+
 entry.links.slice(0,2).map(([title,url])=>'<a href="'+url+'" rel="noopener noreferrer" target="_blank">'+title+' ↗</a>').join('　')+'</div>';
 }).join('')+'</section>';
}
function body(r,withDate=false){
 const d=r.occasion?.detail;
 const t=r.period,more=[];
 if(t?.p.options)more.push('逐时试排　'+t.p.options.summary+t.p.options.common);
 if(t?.calendarOnly)more.push('历法对照　'+(withDate?t.date:'')+'　年柱'+t.annual.code+'　月柱'+t.monthly.code+'。'+t.info);
 if(t?.readings)more.push('行运判词　'+(withDate?t.date:'')+(t.turn?' · '+t.turn.name+(t.selected?'交后':'交前'):''),...t.readings.map(x=>x.title+'　'+x.verse+x.reading));
 return [...(d?['你说的近况　'+label(d),'因事赠言　'+d.verse,r.talk.gift,...(d.kin?[d.kin]:[])]:[]),...more];
}
function text(r){
 if(!r.occasion)return [];
 return ['',...body(r,true),'','本笺取象',r.talk.method,r.occasion.notice,...(r.occasion.detail?[r.occasion.detail.origin,r.occasion.detail.bridge+r.occasion.detail.advice]:[]),'','本笺用书与取舍',...O.citations(r).map(k=>{
   const b=E.book(k);return '《'+C.byId[k].title+'》'+b.role+'　'+b.decision+' '+b.links[0][1];
 })];
}
function keyPoints(r){
 return [...(r.talk?.note?[r.talk.note]:[]),...weigh(r).map(([key,line])=>key+'　'+line)];
}
window.MingInquiry={ask,panel,basis,body,text,label,keyPoints};
})();
