(() => {
  'use strict';
  const C=window.MingCatalog,E=window.MingEvidence;
  const $=id=>document.getElementById(id);
  const shelf=$('shelf'),scroll=$('shelfScroll'),query=$('bookQuery'),select=$('school'),result=$('shelfResults');
  const num=n=>String(n).padStart(2,'0');
  const href=([title,url])=>'<a rel="noopener noreferrer" href="'+url+'" target="_blank">'+title+'</a>';
  const intro='按研读四柱判词的需要排列门类。门内优先列能说明基本方法、便于查原文的书，再列专论与版本对读。';
  const count=Object.keys(C.used).length;
  $('shelfStats').textContent=C.schools.length+' 门 · '+C.books.length+' 种文献';
  $('catalogLink').textContent='浏览 '+C.books.length+' 种典籍';
  $('shelfSources').innerHTML='<strong>编目依据</strong>　'+C.sources.map(href).join('　')+
    '<p>门类和名次为本笺编选。古籍目录用于核对分类、题署和版本，未给出这些名次。旧题表示沿用传本署名，作者尚待考证。外部原文、馆藏和影印链接需联网。</p>';
  select.innerHTML='<option value="">全部门类</option>'+C.schools.map(s=>'<option value="'+s.id+'">'+s.name+' · '+s.books.length+'</option>').join('');
  const lookup=Object.fromEntries(C.schools.map(s=>[s.id,s]));
  const short=(b,i)=>'<button type="button" class="bookName" data-book="'+b.code+'"><span>'+num(i+1)+'</span>'+b.title+'</button>';
  const groupButton=(s)=>'<button type="button" class="schoolName" data-school="'+s.id+'"><span>'+num(s.rank)+'</span>'+s.name+'<small>'+s.books.length+' 种</small></button>';
  const key=s=>s.replace(/[《》〈〉、，·。\s]/g,'').toLowerCase();
  function match(b,terms){
    const s=lookup[b.school];
    const string=key([b.title,b.note,b.credit,...E.policy[b.code],s.scope,s.name,s.intro,C.used[b.code]||'',...E.book(b.code).links.map(r=>r[0])].join(' '));
    return terms.every(t=>string.includes(t));
  }
  let mode='top',backTo=null;
  function top(){
    const heads=['门类','首读','第二种','第三种'];
    return '<div class="rankTable"><div class="rankRow rankHeader">'+heads.map(v=>'<span>'+v+'</span>').join('')+'</div>'+
      C.schools.map(s=>'<div class="rankRow">'+groupButton(s)+s.books.slice(0,3).map(short).join('')+'</div>').join('')+'</div>';
  }
  function paths(){
    return '<div class="paths">'+C.routes.map(([name,note,ids])=>'<section><h3>'+name+'</h3><p>'+note+'</p>'+ids.map((id,i)=>short(C.byId[id],i)).join('')+'</section>').join('')+'</div>';
  }
  function card(b){
    const label=C.used[b.code],item=E.book(b.code);
    return `<article class="bookCard" id="bk-${b.code}" tabindex="-1">
    <div class="order">${num(b.rank)}</div>
    <div class="edition"><h3>《${b.title}》</h3><div class="credit">${b.credit}</div>
    <p>${b.note}</p><div class="readingUse"><strong>${item.role}</strong> ${item.decision}</div><div class="editionFoot"><span class="use ${label?'connected':''}">${label?'四柱所据 · '+label:lookup[b.school].rank<=10&&b.rank<=3?'本门书目':'延伸阅读'}</span><div>${item.links.map(href).join('')}</div></div></div>
    </article>`;
  }
  function list(){
    const terms=query.value.trim().split(/\s+/).map(key).filter(Boolean);
    const blocks=C.schools.map(s=>{
      const found=s.books.filter(b=>(!select.value||s.id===select.value)&&(mode!=='used'||C.used[b.code])&&match(b,terms));
      if(!found.length)return '';
      const play=s.rank<=10?'<button type="button" class="play" data-play="'+s.id+'">用此门推演 ↗</button>':'';
      return '<section class="collection"><div class="groupHead"><h3>'+s.name+'</h3><span>'+s.scope+' · '+found.length+' 种</span>'+play+'</div><p class="groupNote">'+s.intro+'</p>'+found.map(card).join('')+'</section>';
    }).join('');
    return blocks||'<div class="zero"><h3>没有找到相应典籍</h3><p>可试试“纳音”“月令”或“邵雍”。</p><button type="button" data-view="all">显示全部典籍</button></div>';
  }
  const guides={
    top: '点门类看完整排行，前十门可直接推演。点书名读简介与原文。',
    paths:'按六种读法分别选出前三种书。同一部书在不同读法下，推荐次序也会变化。',
    all:'每本书标明本站如何采用。取法参与排法或取象，辨义约束解读。对读、版本、旁参和文体不作独立判断。',
    used:'这 '+count+' 种典籍用于四柱解读与查考。诗句与总批由系统拟写，排盘计算使用历法库。'
  };
  function draw(){
    const overview=mode==='top'||mode==='paths';
    shelf.querySelectorAll('.shelfTabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===mode)));
    for(const o of select.options){
      o.hidden=mode==='used'&&o.value!==''&&!lookup[o.value].books.some(b=>C.used[b.code]);
    }
    result.innerHTML=mode==='top'?top():mode==='paths'?paths():list();
    const size=result.querySelectorAll('.bookCard').length;
    const message=overview?guides[mode]:'共 '+size+' 种';
    const back=backTo?'<button type="button" class="backShelf" data-return>返回'+(backTo.mode==='top'?'各门前三':'子平研读')+'</button>':'';
    $('shelfGuide').innerHTML=back+'<span>'+guides[mode]+'</span>'+
      (overview?'':'<b>'+message+'</b>')+
      '<details><summary>排序说明</summary><p>'+intro+' 同一部书的异名、分册和附读篇章合并列示。排名体现阅读次序，不能用来判断预测准确率。题署和来源请见每条书目。</p></details>';
    $('shelfStatus').textContent=message;
    scroll.scrollTop=0;
  }
  function view(next,school='',code=''){
    mode=next;
    select.value=school;
    query.value='';
    draw();
    if(code){
      const target=$('bk-'+code);
      target.classList.add('currentBook');
      target.focus({preventScroll:true});
      scroll.scrollTop=Math.max(0,target.getBoundingClientRect().top-scroll.getBoundingClientRect().top-78);
    }
  }
  function search(){
    backTo=null;
    if(mode!=='used')mode='all';
    draw();
  }
  select.addEventListener('change',search);
  query.addEventListener('input',search);
  shelf.addEventListener('click',e=>{
    if(e.target===shelf){
      const r=shelf.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shelf.close();
    }
    const b=e.target.closest('button');
    if(!b)return;
    if(b.id==='exitShelf'){shelf.close();return}
    const d=b.dataset;
    if(d.view){backTo=null;view(d.view)}
    if(d.book||d.school){
      backTo={mode,offset:scroll.scrollTop,data:d.book?'book':'school',value:d.book||d.school};
      view('all',d.school||C.byId[d.book].school,d.book);
    }
    if(d.return!==undefined&&backTo){
      const old=backTo;backTo=null;
      view(old.mode);
      scroll.scrollTop=old.offset;
      const el=result.querySelector('[data-'+old.data+'="'+old.value+'"]');
      if(el)el.focus({preventScroll:true});
    }
  });
  shelf.addEventListener('close',()=>document.body.classList.remove('shelfOpen'));
  window.openCatalog=(initial,school='')=>{
    backTo=null;view(initial,school);
    document.body.classList.add('shelfOpen');
    shelf.showModal();
    $('exitShelf').focus({preventScroll:true});
  };
})();
