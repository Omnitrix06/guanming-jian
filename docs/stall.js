/* 案头小签和摊主对白只在本页生效，不读生辰，也不参与命盘推演。 */
(function(){
'use strict';
const slips=[
 ['归舟','渡口风轻帆未满','一篙先试水深浅','船还系在岸边，就先探一探水深。挑件能在半天内做完的小事试手，比隔岸猜测更有用。'],
 ['新芽','一枝春色藏苔下','莫把青泥日日翻','有些进展一时看不见。给刚开始的事留几天安静工夫，再回头看它长出了什么。'],
 ['松灯','半盏松灯分客照','两人同过一重山','独自摸索太久，不妨把最难的一步讲给朋友听。肯借你一点光的人，也许就在身边。'],
 ['开窗','久坐书斋疑日短','推窗已是满庭花','埋头久了，容易只看见还没做完的事。出去走一圈，再回来挑今天最值得做的一件。'],
 ['竹节','细竹经风知劲处','虚心留得一庭秋','松一点，并不会丢了立场。听人把不同的意见说完，再决定哪一句值得留下。'],
 ['留白','一纸云山添几笔','溪边留白好行舟','把日程中最不紧要的一项划去。留出一点空当，才接得住临时来的好主意。'],
 ['雪夜','柴门夜半无人叩','自扫阶前一径霜','等回音的时候，先理清自己能做的准备。消息来得早晚，都不耽误你把路扫干净。'],
 ['旧桥','雨歇行人寻古渡','旧桥还在柳阴中','眼下卡住的事，也许曾解决过一回。翻翻旧笔记，找找当时真正管用的办法。'],
 ['回声','谷底一声山有应','云中千里雁知归','若有一句话总等着别人先说，不妨自己先问候一声。说出心意，也给对方留些余地。'],
 ['磨镜','铜镜蒙尘光未减','轻拂方知眉目清','先把听来的推测放一放。把亲眼见到的事写下来，再看看原先的判断还站不站得住。'],
 ['分茶','清茶一壶分两盏','浓淡各随人意斟','同一件事，两个人在意的地方未必相同。问问对方真正想要什么，也把自己的想法说明白。'],
 ['借月','隔岸灯明难借火','抬头犹有月随身','别人手里的条件未必适合你。先数一数自己现成的本领和帮手，看看哪一样今天就能用上。'],
 ['听雨','檐前夜雨催花落','枕上清声送梦来','变动里也有可以安顿自己的地方。事情还没理顺，先把吃饭、歇息这些小事照顾周全。'],
 ['收线','风紧纸鸢飞欲远','掌中留取一丝闲','事情推得太急，反而难转弯。给下一步留一个能暂停、能回头的选择。'],
 ['访梅','踏遍南山寻早信','梅花开在小窗边','别漏看身旁现成的线索。想学的事，先从附近做过这件事的人问起。'],
 ['过岭','远看千峰无去路','行来一径入云深','把大难题拆成眼前一小段。先走到下一个能看清方向的地方，再决定往哪里拐。'],
 ['晾书','一架旧书逢好日','拂开尘土见新题','停过一阵的念头未必要丢。找出旧稿，看看今天的你能不能给它一个新开头。'],
 ['添薪','炉中余火红犹在','细拾松枝续晚炊','想把手艺拾回来，先从最熟的一招练起。每天续一点，比一时用尽力气更容易坚持。'],
 ['潮生','石上潮痕分早晚','舟前明月照来回','有些事自有节奏。先记下几次起落的时机，再挑更合适的时候开口或动手。'],
 ['护花','小院西风吹一夜','篱边犹有未开花','一次失手，未必要把所有打算都推翻。分清哪一步出了岔子，把仍可行的那部分留下。'],
 ['归雁','雁过长空排一字','前头倦了后头来','凡事都由一个人扛着，同行的人也难插手。把一件能交接的事讲明白，试着轮流来。'],
 ['洗砚','砚底残墨轻轻洗','明朝好写第一行','给今天收个尾。把未尽的事记下，也写好明早第一步，今晚就让心歇一歇。'],
 ['听泉','溪流绕石声偏远','山径随云步自宽','碰到绕不过去的地方，换条走法也好。守住所求的结果，做法可以多试一种。'],
 ['小满','麦穗低垂风渐暖','一分未满一分春','做到够用时，先交给真正要用它的人看看。余下的工夫，留给有用的反馈。']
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
  const [title,first,second,meaning]=slips[last];
  dialog('案头小签','<div class="oracle"><div class="lot" aria-live="polite"><div class="lotId">'+ordinal(last+1)+'</div>'+
   '<h3>'+title+'</h3><div class="couplet">'+first+'，<br>'+second+'。</div><span class="seal">松风</span></div>'+
   '<div class="lotWords"><h3>道长解签</h3><p>'+meaning+'</p><p class="fine">签筒里有二十四支原创小签，随机抽取，与生辰排盘分开。</p></div></div>'+
   '<div class="lotActions"><button type="button" data-action="draw">再抽一签</button><button type="button" class="primary" id="keepLot">保存签图</button></div>');
  $('keepLot').onclick=()=>save(last);
  document.querySelector('.lot').tabIndex=-1;
  document.querySelector('.lot').focus({preventScroll:true});
 }
 async function save(index){
  const [title,first,second,meaning]=slips[index];
  try{
   await document.fonts.load('66px Pix');
   const c=document.createElement('canvas'),ctx=c.getContext('2d');
   c.width=900;c.height=1290;
   const paper=ctx.createLinearGradient(0,0,890,1250);
   paper.addColorStop(0,'#f3d69d');paper.addColorStop(.42,'#fff7dd');paper.addColorStop(1,'#edd1a3');
   ctx.fillStyle=paper;ctx.fillRect(0,0,900,1290);
   ctx.lineWidth=3;ctx.strokeStyle='#965f32';ctx.strokeRect(35,35,830,1220);
   ctx.lineWidth=1;ctx.strokeRect(44,44,812,1202);
   const ink='#193d38',red='#a9341e',brown='#684424';
   function text(s,y,font,color=ink){
    ctx.textAlign='center';ctx.font=font;ctx.fillStyle=color;ctx.fillText(s,450,y);
   }
   text('观命笺   ·   松风道人   ·   '+ordinal(index+1),145,'40px Pix',brown);
   text(title,336,'132px Pix',red);
   text(first+'，',489,'76px Pix');text(second+'。',602,'76px Pix');
   ctx.beginPath();ctx.moveTo(160,700);ctx.lineTo(740,700);ctx.stroke();
   text('道长解签',792,'49px Pix',red);
   let start=877,s='';
   const font='34px "Songti SC","SimSun",serif';
   ctx.font=font;
   for(const ch of meaning){
    if(ctx.measureText(s+ch).width>630&&!('，。？！、；'.includes(ch))){
     text(s,start,font);s='';start+=60;
    }
    s+=ch;
   }
   text(s,start,font);text('原创小签   ·   民俗赏读',1183,'28px sans-serif',brown);
   const link=document.createElement('a');link.download='观命笺_'+ordinal(index+1)+'_'+title+'.png';
   link.href=c.toDataURL('image/png');document.body.append(link);link.click();link.remove();
   if($('keepLot'))$('keepLot').textContent='再次保存';
  }catch{if($('keepLot'))$('keepLot').textContent='保存失败，重试';else tell('生成签图失败');}
 }
 return {talk,draw,scenes};
}
window.MingStall={init};
})();
