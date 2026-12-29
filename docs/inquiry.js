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
  '<p class="fine">近况只用于另题一联，正诗不变。收藏会保留所选近况，复制判词和存图只收诗句与题款。</p>'+
  '<div class="askActions">'+btn('close','返回命笺')+'<button class="filled" type="submit">请道长赠诗</button></div></form>');
 const form=$('inquiry');
 form.querySelector('img').src=window.MingPixel.avatarUrl;
 form.onsubmit=e=>{
   e.preventDefault();
   const f=new FormData(form),pick=O.select({topic:r.topic,caseId:Number(f.get('caseId')),bound:Number(f.get('bound'))},r.topic);
   if(pick)done(pick.code);
 };
}
function panel(r){
 const d=r.occasion?.detail;
 if(!r.occasion)return '';
 return '<div id="afterword" class="giftControls" tabindex="-1">'+(d?
  '<span class="selfReport">'+label(d)+'</span>'+btn('askDetail','改近况')+btn('forgetDetail','清除'):
  '<button type="button" class="play" data-action="askDetail" aria-haspopup="dialog">添一句近况，请道长赠诗</button>')+'</div>';
}
function basis(r){
 const o=r.occasion;
 return '<section class="origins"><h3>本笺用书与取舍</h3><p>以下分列排法、取象和采用范围。古籍各有适用范围，未把书目数量折算成可信度。</p>'+
 (r.joint?'<p>这里列生辰与问事两组的主参、互参。其余各门见「十门对读」。</p>':'')+
 O.citations(r).map(code=>{
 const entry=E.book(code),b=C.byId[code];
 return '<div><strong>《'+b.title+'》</strong><small>'+entry.role+'</small><p>'+entry.decision+'</p>'+
 entry.links.slice(0,2).map(([title,url])=>'<a href="'+url+'" rel="noopener noreferrer" target="_blank">'+title+' ↗</a>').join('　')+'</div>';
 }).join('')+'</section>';
}
window.MingInquiry={ask,panel,basis,label};
})();
