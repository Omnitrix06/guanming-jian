/* 松风道人与市集道具。所有造型都用整数网格绘制，网页只做最近邻放大。 */
(function(){
'use strict';
const W=224,H=196;
const D='#201331', plum='#492445', rust='#8d3642', ochre='#d66a37', gold='#ffb439', sun='#ffe581', light='#fff7d7';
const skin='#ffbb77', blush='#f58058', red='#d64536', cheek='#ff6847', shade='#ab4544';
const hair0='#685584', hair1='#a7a0c8', hair2='#dfdcee', hair3='#fff4df';
const robe0='#252440', robe1='#34405b', robe2='#485d76', robe3='#63829a', jade='#879da9';
let ctx;
function layer(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const previous=ctx;ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;
 paint();ctx=previous;return c;
}
function at(x,y,paint){ctx.save();ctx.translate(x,y);paint();ctx.restore()}
function pair(fn){fn();ctx.save();ctx.translate(1,0);ctx.scale(-1,1);fn();ctx.restore()}
function rect(color,x,y,w=1,h=1){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function dots(color,...pts){for(let i=0;i<pts.length;i+=2)rect(color,pts[i],pts[i+1])}
function line(c,x,y,...p){
 for(let i=0;i<p.length;i+=2){
  const u=p[i],v=p[i+1],n=Math.max(Math.abs(x-u),Math.abs(y-v),1);
  for(let j=0;j<=n;j++)rect(c,Math.round(x+(u-x)*j/n),Math.round(y+(v-y)*j/n));
  x=u;y=v;
 }
}
function poly(c,s,...p){
 const ys=p.filter((_,i)=>i%2),end=Math.max(...ys);
 for(let y=Math.min(...ys);y<=end;y++){
  let edges=[];
  for(let i=0;i<p.length;i+=2){
   const j=(i+2)%p.length;
   if((p[i+1]>y)!==(p[j+1]>y))edges.push(p[i]+(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1]));
  }
  edges.sort((a,b)=>a-b);
  for(let i=0;i<edges.length;i+=2)rect(c,Math.round(edges[i]),y,Math.round(edges[i+1])-Math.round(edges[i])+1);
 }
 line(s||c,...p,p[0],p[1]);
}
const fill=(c,...p)=>poly(c,null,...p), shape=(c,...p)=>poly(c,D,...p);
function oval(c,x,y,a,b=a){
 for(let k=-b;k<=b;k++){const r=Math.round(a*Math.sqrt(1-k*k/(b*b+.01)));rect(c,x-r,y+k,2*r+1)}
}
function glint(x,y,n=2,c=light){rect(c,x-n,y,2*n+1);rect(c,x,y-n,1,2*n+1);if(n>2)rect(c,x-1,y-1,3,3)}
function yinYang(x,y,n,ink,paper){
 const r=Math.floor(n/2);
 oval(ink,x,y,n);
 for(let k=-n;k<=n;k++){const w=Math.round(n*Math.sqrt(1-k*k/(n*n)));rect(paper,x,y+k,w+1)}
 oval(ink,x,y-r,r);oval(paper,x,y+r,r);
 const a=n>=8?2:1;oval(paper,x,y-r,a);oval(ink,x,y+r,a);
}
function banner(){
 rect(D,1,0,7,134);rect('#652744',2,0,5,133);rect('#a44735',5,0,1,128);
 rect(D,0,21,47,5);rect('#b85b35',0,22,46,2);rect('#f29248',0,22,46);
 rect(D,43,20,4,7);rect(gold,44,21,2,5);rect(light,44,21,2);
 for(const x of [12,22,32]){rect(D,x,21,6,12);rect(red,x+1,22,4,9);rect('#ff9564',x+1,22,1,7)}
 shape('#a02939',7,28,41,28,41,99,24,108,7,99);
 fill('#f35738',9,30,39,30,39,97,24,105,9,97);
 shape('#ffbc4c',10,31,38,31,38,96,24,103,10,96);
 fill('#ffdc73',13,33,37,33,37,93,23,100,13,94);
 rect('#fff2a5',35,34,2,58);rect('#e6893e',11,33,2,62);
 for(const x of [11,16,21,26,31,36]){
  const y=108-Math.round(Math.abs(x-24)/2);rect(D,x,y-1,3,5);rect(red,x+1,y,1,3);rect(gold,x+1,y+2);
 }
 oval(D,24,47,10);oval(gold,24,47,9);yinYang(24,47,8,D,sun);
 // 旌旗的题字由 .bannerInk 在实际显示尺寸上排印。
 rect('#a3352d',19,96,11);rect('#a3352d',23,95,3,3);
}
function cloak(){
 // 宽袖和对襟
 shape(robe0,-65,129,-63,115,-58,105,-46,99,-35,91,-18,87,22,87,40,95,49,102,56,118,57,135,-65,135);
 pair(()=>{
  shape(robe1,10,90,24,88,39,95,48,103,54,116,54,131,10,131);
  fill(robe2,14,89,24,90,38,96,46,104,43,107,40,101,38,111,32,117,34,100,23,109,14,109);
  fill(robe3,20,90,26,91,37,96,45,104,39,101,33,98,31,101,30,96,24,97);
  line(jade,26,91,37,96,42,101);
  line(robe0,38,103,37,111,31,122,30,132);
  line(robe2,43,111,40,116,40,121,34,127);
  shape(robe0,18,84,30,92,25,101,5,129,-7,131,-5,116);
  fill('#abb6b4',22,88,26,91,4,125,-1,128);
  fill('#66768a',27,92,29,93,8,124,-2,132);
  line(hair2,21,92,14,105,9,110);
  line(robe3,24,110,18,119,17,125);

 });
 // 拂尘般垂下的大袖与手指
 shape(robe0,-67,130,-68,119,-66,104,-58,99,-49,96,-37,98,-29,109,-25,121,-25,131);
 fill(robe2,-66,126,-66,111,-58,103,-48,104,-43,113,-34,108,-29,113,-29,124,-35,116,-42,127,-41,120,-49,125,-56,121);
 line(robe3,-65,117,-63,111,-58,109,-56,117,-52,120);
 line(robe0,-62,117,-60,122,-57,125,-59,125,-62,122);
 shape(hair1,-67,102,-62,96,-51,94,-38,98,-34,104,-35,112,-46,116,-59,114,-64,110);
 fill(hair0,-64,105,-59,109,-45,112,-37,107,-36,110,-46,115,-58,113);
 shape(robe1,-65,103,-61,98,-51,96,-41,99,-37,104,-37,107,-45,112,-57,110,-62,108);
 fill(robe3,-63,102,-58,98,-49,98,-52,100,-61,104);
 // 正在掐诀的手
 shape(blush,-59,98,-59,94,-62,88,-62,83,-60,81,-59,81,-59,71,-57,68,-54,68,-52,70,-52,83,-50,81,-48,81,-47,82,-45,82,-43,84,-42,85,-42,89,-40,92,-42,99,-46,103,-47,107,-56,105);
 fill(skin,-58,90,-59,85,-56,82,-57,72,-56,69,-54,69,-53,71,-53,86,-50,83,-48,83,-45,84,-44,87,-43,93,-45,99,-49,102,-56,100);
 fill('#ffe29c',-57,71,-55,69,-54,71,-55,78,-57,81);
 line(shade,-53,83,-53,87,-51,89,-49,88,-49,84);
 line(shade,-48,88,-46,90,-44,90,-43,87);
 line(D,-60,90,-57,87,-54,87,-49,91,-48,93,-50,95,-55,93);
 line(sun,-58,89,-55,88,-51,91);
 line(shade,-55,94,-54,97,-55,99);
 dots(cheek,-56,75,-55,75,-54,76,-44,94);
 line('#ffc778',-46,91,-45,93,-44,91);
 // 右袖
 shape(robe0,15,132,21,115,32,106,41,106,53,113,58,122,58,133);
 fill(robe2,25,128,32,116,38,111,47,112,53,116,56,123,52,120,54,126,51,123,46,126,48,118,41,116,33,122);
 fillsTrim();
}
function fillsTrim(){
 shape(hair0,18,125,20,115,25,109,31,108,38,112,42,119,42,129,38,134,23,134);
 fill(hair1,21,119,23,114,29,110,35,112,39,117,34,115,30,116,27,124,22,128);
 shape(robe1,16,130,19,119,24,114,29,112,33,114,38,120,39,127,36,134,20,135);
 line(robe3,23,119,27,115,30,115,34,118,36,125);
}
function beard(){
 shape(hair0,-32,73,-23,77,19,75,30,72,27,88,24,94,27,93,22,101,19,103,19,109,15,116,10,119,11,123,6,122,1,127,-6,126,-11,123,-13,119,-9,120,-17,112,-19,106,-22,106,-22,102,-27,96,-30,86);
 fill(hair1,-29,78,-12,85,24,80,23,95,19,99,19,95,16,106,10,113,12,108,6,119,1,123,-5,123,-2,121,-8,120,-16,111,-15,106,-20,102,-25,94);
 fill(hair2,-22,87,-10,94,12,89,23,86,20,95,14,102,14,97,9,111,6,113,7,107,3,117,-3,121,0,116,-7,116,-13,109,-13,102,-17,104,-20,97);
 fill(hair3,-15,93,-9,96,3,96,12,95,12,101,7,108,7,103,3,112,-3,115,-2,109,-8,111,-12,105);
 line(hair1,-11,103,-10,107,-7,109);line(hair2,0,102,-1,107,-3,109);
}

function master(){
 // 发髻、簪子和鬓发
 oval(D,0,23,18,13);oval(hair0,0,23,16,12);
 oval(hair1,-1,21,15,10);oval(hair2,-2,20,13,9);
 fill(hair3,-14,20,-12,15,-7,13,-4,13,-7,16,1,12,7,14,10,17,4,15,0,17,1,14,-4,18,-9,19,-8,16);
 line(hair1,6,14,11,19,12,22);line(hair3,-3,19,-6,24,-6,26);
 // 木簪和束发的布绳
 shape('#693732',-22,26,23,18,24,20,21,21,-22,28);
 line('#c88253',-21,26,22,18);
 rect(D,21,17,5,5);rect('#98604c',22,18,3,3);rect('#efab75',23,18,2);
 rect(D,-11,24,23,6);rect(robe1,-10,25,21,4);rect(robe3,-9,25,18);
 pair(()=>{
  shape(hair0,4,30,16,29,24,34,32,41,35,50,37,54,40,53,40,57,38,61,39,65,42,67,39,71,37,74,35,86,31,90,29,88,25,94,22,73,10,56);
  fill(hair1,6,31,15,31,26,38,32,46,33,54,38,56,34,60,35,65,40,68,34,71,32,82,29,85,24,77,12,47);
  fill(hair2,5,32,14,32,24,37,30,44,31,54,34,60,30,63,29,72,25,67,23,50,12,42);
  line(hair3,16,34,23,38,28,44,30,50);
  line(hair3,28,50,32,58,36,57);
  line(hair0,31,59,33,67,36,69);
 });
 oval(D,0,63,32,33);
 oval(shade,0,63,30,32);
 oval(blush,0,62,30,30);
 oval(skin,0,61,28,28);
 fill('#ffda97',-20,50,-12,41,4,39,20,46,27,56,26,70,17,74,10,70,0,68,-15,73,-25,71,-27,58);
 pair(()=>{
  shape(shade,28,63,34,61,38,63,39,72,36,80,33,82,28,81,26,77);
  fill(skin,30,65,34,63,36,64,37,68,35,76,31,79,29,76);
  line(shade,30,69,33,66,35,67,34,69,32,70,32,74);
  fill(hair2,29,53,32,55,32,64,29,74,27,75,28,67);
  line(hair3,30,56,30,66,28,70);
  oval(cheek,21,77,7,4);
  oval('#ff986a',21,76,5,3);
  dots('#ffd592',19,75,23,76,26,75);
 });
 // 一条素色旧头巾
 shape(robe0,-33,51,-30,42,-24,36,-14,31,-5,30,12,30,24,34,31,40,34,49,34,55,26,51,17,48,4,46,-15,47,-24,50,-33,56);
 fill(robe1,-31,50,-27,42,-20,37,-11,33,9,32,22,35,29,40,32,50,14,45,-9,44,-21,46);
 fill(robe2,-25,43,-19,37,-10,34,12,33,21,36,27,40,9,38,-12,39);
 line(robe3,3,33,14,33,23,37);
 line(robe0,-27,46,-20,42,-9,41);line(robe2,13,43,22,43,29,47);
 // 翘眉
 pair(()=>{
  shape(hair0,3,57,4,53,10,50,19,50,25,49,30,46,29,51,24,56,29,55,25,58,16,59,8,57,4,59);
  fill(hair2,5,56,7,53,14,51,21,52,28,49,24,54,20,55,23,56,14,56,10,55);
  line(hair3,8,53,15,52,22,53,25,51);
 });
 // 笑口、八字胡
 oval(D,0,87,11,9);oval('#7d273b',0,88,9,7);oval('#ed5350',1,92,6,3);rect('#ff9d80',-2,91,6);
 rect(hair3,-7,86,15,3);
 pair(()=>{
  shape(hair0,0,78,6,77,15,80,23,85,29,85,34,82,32,88,27,93,22,94,24,96,19,96,10,92,6,88,1,86);
  fill(hair1,1,80,8,78,18,83,23,86,31,85,28,90,22,92,15,91,19,94,11,91,6,86,1,85);
  fill(hair3,2,80,7,79,15,82,22,86,28,87,23,89,17,88,20,90,14,89,8,85,3,84);
  line(hair2,10,84,15,86,20,87);
 });
 // 铜框圆墨镜
 rect(D,-30,63,61,4);rect(ochre,-30,64,61);rect(D,-6,65,13,3);
 pair(()=>{
  oval(D,14,66,12);oval(ochre,14,66,11);oval(sun,14,65,10);
  oval(D,14,66,10);oval('#291932',14,66,9);
  fill('#463152',7,63,10,59,13,58,18,58,21,61,10,72,7,68);
  fill('#81537a',7,64,11,59,14,59,7,67);
  line('#e08770',9,72,11,73,16,73,20,70);
  rect('#ffeba0',11,55,5);rect(light,8,60,3,2);rect(light,7,62,2,2);
  dots('#ce87a7',17,67,18,66,19,65,20,64);
 });
 oval(shade,0,75,7,5);oval(cheek,0,74,6,5);oval('#ff9c61',0,73,5,4);
 rect(skin,-3,71,6,2);rect('#ffe6a5',-3,71,3);
 line('#ffe4bb',-4,81,-1,82,4,81);
}
function hand(){
 shape(shade,4,125,4,120,7,116,13,113,18,113,23,116,28,122,29,129,26,132,21,132,18,133,13,132,10,133,5,130);
 fill(skin,5,122,9,117,15,114,20,115,24,119,26,123,27,128,25,130,23,128,20,131,16,130,13,128,11,131,7,129);
 fill('#ffe1a3',7,121,10,118,15,115,20,117,23,121,17,119,10,123,8,127);
 line(shade,13,122,11,126,12,131);
 line(shade,18,121,17,126,18,131);
 line(shade,22,122,23,126,24,130);
 rect('#ffe691',7,126,3,2);rect('#ffe691',13,125,3,2);rect('#ffe691',19,125,2,2);
}
function desk(){
 shape('#522542',9,123,215,123,223,153,223,195,0,195,0,153);
 rect('#a54836',10,124,205,2);
 fill('#7f3538',10,126,214,126,222,155,1,155);
 for(let i=0;i<39;i++){
  const x=(37*i)%195+10,y=126+(i*17)%28;
  rect(['#a44c3a','#5c2835','#d46a3e','#ad5133'][i%4],x,y,3+i%10);
 }
 rect('#451e34',3,139,218);rect('#be5937',3,140,218);
 rect(D,0,155,224,16);rect('#b54e38',1,156,222,4);rect('#f88a49',2,156,220);
 rect('#59213a',1,161,222,3);rect('#883441',1,161,222);
 rect('#441e33',0,166,224,30);
 for(let i=0;i<9;i++){rect('#261632',i*28,168,2,26);rect('#692e36',i*28+2,168,1,26)}
 shape(robe0,57,124,160,124,169,156,169,194,46,194,46,156);
 fill(robe1,60,125,157,125,165,154,49,154);
 line(gold,60,126,50,155,50,187);line(gold,156,126,165,155,165,187);
 rect(robe2,52,155,111,15);
 for(let i=0;i<12;i++)line('#ce813d',54+i*9,156,58+i*9,160,62+i*9,156);
}
function sticks(){
 oval(plum,0,150,19,4);
 oval(D,0,122,16,5);oval('#663047',0,122,14,4);
 for(const [a,h,p] of [[-9,23,-6],[-6,22,-4],[9,21,7],[-2,25,0],[4,20,1],[-7,18,-6],[0,22,3],[7,16,6],[-3,17,-2],[3,13,-2]]){
  const x=a+p,y=124-h;
  shape(ochre,x-2,y,x+2,y,a+2,125,a-2,125);
  line(sun,x-1,y+3,a-1,124);rect('#b5253c',x-1,y,3,6);rect(cheek,x-1,y,2,5);rect(sun,x-1,y+1);
 }
 shape('#8e3631',-16,124,-9,126,9,126,16,124,14,149,11,152,-11,152,-14,149);
 fill(ochre,-12,126,8,127,8,151,-9,151,-12,149);
 for(let j=-12;j<13;j+=5){rect('#763137',j,127,1,23);rect(j<9?gold:ochre,j+1,127,1,22)}
 for(const y of [127,146]){
  rect(D,-15,y,31,5);rect('#9a482d',-14,y+1,29,3);rect(gold,-14,y+1,27);rect(sun,-11,y+2,9);
 }
 oval(D,0,138,8);oval(sun,0,138,7);yinYang(0,138,6,D,red);
}
function dial(){
 oval(plum,0,142,31,12);
 for(const [c,h] of [[D,143],[ochre,141],[D,139],[sun,138]]){
  const w=c===sun?27:29;
  poly(c,c,-w, h-4,-14,h-11,12,h-11,w,h-4,w,h+4,12,h+11,-14,h+11,-w,h+4);
 }
 oval('#a1422c',0,138,24,10);oval(gold,0,138,22,9);
 for(let i=0;i<24;i++){
  const t=i*Math.PI/12,dx=Math.round(20*Math.cos(t)),dy=Math.round(8*Math.sin(t));
  line(D,dx,dy+138,Math.round(dx*.8),Math.round(dy*.8)+138)
 }
 oval(D,0,138,15,7);oval(cheek,0,138,13,6);oval('#813236',0,138,10,4);
 shape(light,-16,142,0,136,14,134,0,140);fill(red,2,137,11,135,1,139);
 oval(D,0,138,3);oval(gold,0,138,2);rect(light,-1,137,2);
}
function bookStack(){
 for(let j=0;j<3;j++){
  let x=[-3,0,-2][j],y=145-j*8;
  shape(D,x-20,y,x-14,y-6,x+23,y-6,x+24,y+3,x+15,y+8,x-20,y+8);
  rect([robe2,red,'#5566ab'][j],x-19,y+1,35,7);
  rect('#d68850',x-11,y+2,26,5);rect('#ffdf98',x-11,y+2,25,3);
  line('#db9d6b',x-7,y+4,x+11,y+4);
  for(let i=0;i<3;i++)rect(sun,x-18+i*3,y+2,1,4);
  fill([robe1,rust,'#383a83'][j],x-18,y,x-13,y-5,x+21,y-5,x+15,y);
  line('#a69dda',x-18,y,x+15,y,x+21,y-5);
  for(let i=0;i<3;i++)rect(hair2,x-13+i*2,y-4+i,5);
 }
 rect(sun,2,125,12,3);rect(ochre,4,126,9);
}

function cat(blink){
 const ginger='#f19840',cream='#ffdf99',white='#fff7d9',shadow='#a94035';
 // 橘猫与铃铛
 shape(ginger,-14,132,-14,118,-10,106,9,107,15,118,15,131);
 oval(white,0,121,9,10);
 rect(rust,-11,113,22,4);rect(red,-10,114,20,2);
 oval(D,0,118,4);oval(sun,0,118,3);rect(gold,-2,119,5);rect(D,0,119,1,2);
 shape(ginger,-16,105,-16,86,-13,84,-6,91,6,91,13,84,16,86,16,102,18,105,16,109,10,113,6,114,-7,114,-14,111,-18,106);
 fill(cream,-15,95,-9,93,4,92,11,94,14,101,13,107,7,111,-9,111,-16,105);
 pair(()=>{
  fill(shadow,9,92,13,87,14,95);rect(cheek,12,91,2,3);
  line(ochre,5,92,4,95);
  rect(cheek,10,105,4,2);
  line(D,12,108,18,107);line(D,12,109,16,111);
  if(!blink){rect(D,7,100,3,5);rect(light,7,100)}
  else line(D,5,103,8,102,10,103);
 });
 fill(white,0,98,5,104,9,109,6,113,-6,113,-10,110,-6,105);
 rect(ochre,-1,92,3,5);rect(shadow,-1,105,3,2);
 line(plum,-4,108,-2,109,0,107,2,109,4,108);
 pair(()=>{
  oval(D,10,125,5,4);oval(white,10,125,4,3);rect(ochre,10,126,1,2);
 });
}
function copper(){
 for(const [x,y,n] of [[56,149,1],[65,143,3],[153,149,2],[158,139,1],[12,148,2]]){
  for(let j=0;j<n;j++){
   const v=y-j*3;
   oval(D,x,v,7,4);oval(ochre,x,v,6,3);oval(sun,x,v-1,6,2);rect(rust,x-2,v-2,4,2);rect(gold,x-4,v+1,7);
  }
 }
}
function frame(render){return layer(W,H,render)}
// 绘图只在初始化时运行一次，动效只切换有限的离散帧。
const back=frame(()=>{at(2,-12,banner);at(112,0,cloak);desk()});
const face=frame(()=>at(112,0,()=>{beard();master()}));
const front=frame(()=>{at(112,0,hand);at(34,0,sticks);at(109,0,dial);at(183,0,bookStack);copper()});
const cats=[false,true].map(b=>frame(()=>at(184,0,()=>cat(b))));
const tail=[0,3,6,3].map(a=>frame(()=>at(184,0,()=>{
 for(const [c,r] of [[D,4],[ochre,3],[gold,2]]){
  for(let i=0;i<21;i++)oval(c,13+Math.round(Math.sin(i*.12)*10)+Math.floor(a*i/25),124-i,r);
 }
 rect(ochre,22+Math.floor(a/2),112,5,2);
})));
const canvas=document.getElementById('sprites');
const output=canvas.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let ticker=0,phase=0;
function paint(t){
 ctx=output;
 ctx.clearRect(0,0,W,H);
 const y=t%18<9?0:-1;
 ctx.drawImage(back,0,0);
 ctx.drawImage(tail[Math.floor(t/3)%4],0,0);
 ctx.drawImage(face,0,y);
 ctx.drawImage(front,0,0);ctx.drawImage(cats[t%28===25?1:0],0,0);
 const shine=[1,2,3,2,1][t%31]||0;
 if(shine)glint(130,61+y,shine);
 glint(57,60,1+(Math.floor(t/2)%3),light);
 glint(50,67,1+(Math.floor(t/3)%2),sun);
 glint(162,81,1+(Math.floor(t/4)%2),sun);
}
paint(0);
const avatar=layer(86,86,()=>ctx.drawImage(face,-69,-12));
const avatarUrl=avatar.toDataURL();
function resume(){
 clearInterval(ticker);
 if(!document.hidden&&!reduce.matches&&document.body.classList.contains('atStall')&&!document.body.classList.contains('readMode')){
  ticker=setInterval(()=>paint(++phase),165);
 }
}
new MutationObserver(resume).observe(document.body,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',resume);
reduce.addEventListener('change',resume);resume();
// 只在新写笺时借用卦摊的道人、衣袖和手。盖印前撤下小画。
function write(paper){
 if(reduce.matches)return;
 const pen=layer(152,154,()=>{});
 pen.className='writer';pen.setAttribute('aria-hidden','true');paper.append(pen);
 const started=performance.now();
 function lift(now){
   const elapsed=now-started;
   if(elapsed>620||!pen.isConnected||reduce.matches){pen.remove();return}
   const t=Math.min(1,elapsed/510),rise=Math.sin(Math.PI*t),dy=-Math.round(16*rise),dx=Math.round(10*t);
   const old=ctx;ctx=pen.getContext('2d');ctx.clearRect(0,0,152,154);
   at(70,0,cloak);ctx.drawImage(face,-42,Math.round(2*t));
   rect(D,3,130,145,14);rect(rust,4,132,143,10);rect(light,54,132,73,8);
   rect(plum,74,137,Math.max(1,Math.round(24*t)),1);
   at(70+dx,dy,()=>{
     shape(robe1,13,119,29,102,46,110,37,128,24,127);
     line(D,13,137,28,72,31,73,16,137,13,137);
     line(gold,15,130,29,74);line(ochre,16,129,29,76);
     shape(hair2,14,127,18,128,17,133,12,140,11,135);
     hand();
   });
   ctx=old;requestAnimationFrame(lift);
 }
 requestAnimationFrame(lift);
}
window.MingPixel={avatarUrl,write};
})();
