/* 案头小签和摊主对白只在本页生效，不读生辰，也不参与命盘推演。 */
(function(){
'use strict';
const slips=[
 ['归舟','渡口风轻帆未满','一篙先试水深浅'],
 ['新芽','一枝春色藏苔下','莫把青泥日日翻'],
 ['松灯','半盏松灯分客照','两人同过一重山'],
 ['开窗','久坐书斋疑日短','推窗已是满庭花'],
 ['竹节','细竹经风知劲处','虚心留得一庭秋'],
 ['留白','一纸云山添几笔','溪边留白好行舟'],
 ['雪夜','柴门夜半无人叩','自扫阶前一径霜'],
 ['旧桥','雨歇行人寻古渡','旧桥还在柳阴中'],
 ['回声','谷底一声山有应','云中千里雁知归'],
 ['磨镜','铜镜蒙尘光未减','轻拂方知眉目清'],
 ['分茶','清茶一壶分两盏','浓淡各随人意斟'],
 ['借月','隔岸灯明难借火','抬头犹有月随身'],
 ['听雨','檐前夜雨催花落','枕上清声送梦来'],
 ['收线','风紧纸鸢飞欲远','掌中留取一丝闲'],
 ['访梅','踏遍南山寻早信','梅花开在小窗边'],
 ['过岭','远看千峰无去路','行来一径入云深'],
 ['晾书','一架旧书逢好日','拂开尘土见新题'],
 ['添薪','炉中余火红犹在','细拾松枝续晚炊'],
 ['潮生','石上潮痕分早晚','舟前明月照来回'],
 ['护花','小院西风吹一夜','篱边犹有未开花'],
 ['归雁','雁过长空排一字','前头倦了后头来'],
 ['洗砚','砚底残墨轻轻洗','明朝好写第一行'],
 ['听泉','溪流绕石声偏远','山径随云步自宽'],
 ['小满','麦穗低垂风渐暖','一分未满一分春']
];
const conversation={
 综合:['客官，且坐。今日想问点什么？','随手抽支签，也算咱们结个缘。','瞧这面罗盘，十门取法都在里头。','若想听听各家说法，便选十门会判。'],
 事业:['谋事也像行船，先看看风向。','是想另寻渡口，还是在此扎根？','要看长远，生辰一栏可得填仔细。'],
 姻缘:['一盏茶还热，慢慢说你的心上事。','两人同行，脚步快慢总得商量。','缘分二字，还得留一半给对方说。'],
 财运:['问财啊，且把来路与去处看明白。','算盘拨得响，也别忘了留点余地。','笺上说的是意象，账还得自己细算。'],
 学业:['问学好啊，案头正有几册旧书。','读书也讲火候，且说说你难在哪儿。','点点案头那摞书，翻翻各家怎么说。']
};
const $=id=>document.getElementById(id);
const numerals='〇一二三四五六七八九';
function ordinal(i){
 const a=Math.floor(i/10),b=i%10;
 return '第'+(a>1?numerals[a]:'')+(a?'十':'')+(b?numerals[b]:'')+'签';
}
function init({dialog,tell,topic}){
 let line=0,bag=[],last=-1;
 const dust=$('sunDust');
 for(let i=0;i<14;i++){
  const speck=document.createElement('i');
  speck.style.cssText='left:'+(2+(i*39)%61)+'%;top:'+(6+(i*23)%84)+'%;animation-delay:-'+(i%13)+'s;animation-duration:'+(6+i%7)+'s';
  dust.append(speck);
 }
 function talk(next=true){
  const phrases=conversation[topic()]||conversation.综合;
  line=next?(line+1)%phrases.length:0;
  $('greeting').textContent=phrases[line];
 }
 function scene(name){
  const isMarket=name==='stall';
  if(!isMarket&&!$(name).src)$(name).src=$(name).dataset.src;
  document.body.classList.toggle('atStall',isMarket);
  document.body.classList.toggle('inkWash',name==='ink');
  $('makeCard').textContent=isMarket?'请道长写笺':'生成命笺';
  $('drawer').close();
  window.scrollTo(0,0);
 }
 function scenes(){
  const active=document.body.classList.contains('atStall')?'stall':document.body.classList.contains('inkWash')?'ink':'qing';
  dialog('换一处风景','<div class="scenes"></div>');
  for(const [name,caption] of [['stall','像素卦摊'],['qing','青绿千山'],['ink','淡墨松鹤']]){
   const el=document.createElement('button');
   el.type='button';el.setAttribute('aria-pressed',active===name);
   el.innerHTML='<img alt=""><strong>'+caption+'</strong><span>'+(name===active?'当前':'')+'</span>';
   el.firstChild.src=$(name).src||$(name).dataset.src;
   if(name==='stall'){
    const preview=document.createElement('span');
    preview.className='previewMarket';
    const art=document.createElement('img');
    art.alt='';art.src=$('sprites').toDataURL();
    preview.append(el.firstChild,art);el.prepend(preview);
   }
   el.onclick=()=>scene(name);
   document.querySelector('.scenes').append(el);
  }
 }
 function draw(){
  if(!bag.length)bag=slips.map((_,i)=>i);
  const options=bag.filter(i=>last!==i);
  last=options[Math.floor(Math.random()*options.length)];
  bag.splice(bag.indexOf(last),1);
  const [title,first,second]=slips[last];
  dialog('案头小签','<div class="oracle"><div class="lot" aria-live="polite"><div class="lotId">'+ordinal(last+1)+'</div>'+
   '<h3>'+title+'</h3><div class="couplet">'+first+'，<br>'+second+'。</div><span class="seal">松风</span></div>'+
   '<div class="lotWords"><p class="fine">签筒里有二十四支原创小签，随机抽取，与生辰排盘分开。</p></div></div>'+
   '<div class="lotActions"><button type="button" data-action="draw">再抽一签</button><button type="button" class="primary" id="keepLot">保存签图</button></div>');
  $('keepLot').onclick=()=>save(last);
  document.querySelector('.lot').tabIndex=-1;
  document.querySelector('.lot').focus({preventScroll:true});
 }
 async function save(index){
  const [title,first,second]=slips[index];
  try{
   const face=getComputedStyle(document.documentElement).getPropertyValue('--brush').trim();
   await document.fonts.load('76px '+face,title+first+second);
   const c=document.createElement('canvas'),ctx=c.getContext('2d');
   c.width=900;c.height=900;
   const paper=ctx.createLinearGradient(0,0,890,900);
   paper.addColorStop(0,'#f3d69d');paper.addColorStop(.42,'#fff7dd');paper.addColorStop(1,'#edd1a3');
   ctx.fillStyle=paper;ctx.fillRect(0,0,900,900);
   ctx.lineWidth=3;ctx.strokeStyle='#965f32';ctx.strokeRect(35,35,830,830);
   ctx.lineWidth=1;ctx.strokeRect(44,44,812,812);
   const ink='#193d38',red='#a9341e',brown='#684424';
   function text(s,y,font,color=ink){
    ctx.textAlign='center';ctx.font=font;ctx.fillStyle=color;ctx.fillText(s,450,y);
   }
   text('观命笺   ·   松风道人   ·   '+ordinal(index+1),145,'40px '+face,brown);
   text(title,336,'132px '+face,red);
   text(first+'，',489,'76px '+face);text(second+'。',602,'76px '+face);
   ctx.beginPath();ctx.moveTo(160,700);ctx.lineTo(740,700);ctx.stroke();
   text('原创小签   ·   民俗赏读',781,'28px sans-serif',brown);
   const link=document.createElement('a');link.download='观命笺_'+ordinal(index+1)+'_'+title+'.png';
   link.href=c.toDataURL('image/png');document.body.append(link);link.click();link.remove();
   if($('keepLot'))$('keepLot').textContent='再次保存';
  }catch{if($('keepLot'))$('keepLot').textContent='保存失败，重试';else tell('生成签图失败');}
 }
 return {talk,draw,scenes};
}
window.MingStall={init};
})();
