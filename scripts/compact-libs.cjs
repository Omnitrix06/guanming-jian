/* Build only. Original licensed files in docs/assets remain the Node reference.
   lunar-javascript 1.7.9 (MIT), liuren-ts-lib 3.1.0 (Apache-2.0).
   Keep the calendar calculations, simplify the exposed API, bind locale to Chinese.
   See docs/assets/{lunar,liuren}-LICENSE.txt. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),acorn=require('acorn');
const assets=path.resolve(__dirname,'../docs/assets');
const read=name=>fs.readFileSync(path.join(assets,name+'.js'),'utf8').replace(/\r\n/g,'\n');
const parse=s=>acorn.parse(s,{ecmaVersion:2022});
function walk(n,visit){
 if(!n||typeof n!=='object'||visit(n)===false)return;
 for(const v of Object.values(n))if(v&&typeof v==='object')walk(v,visit);
}
function calendar(){
 const ref=require('../docs/assets/lunar');
 const raw=read('lunar');
 // No caller advances by statutory working days. Keep civil-day arithmetic.
 const source=raw.slice(raw.indexOf('  var Solar ='),raw.indexOf('  var I18n ='))
  .replace('return this.nextWorkday(days);','throw new Error("Workday mode unavailable");');
 const keep=['Solar','SolarMonth','Lunar','LunarYear','LunarMonth','EightChar','ShouXingUtil'];
 const blocks=parse(source).body.filter(n=>n.type==='VariableDeclaration'&&keep.includes(n.declarations[0].id.name));
 if(blocks.length!==keep.length)throw Error('Review lunar module names');
 const methods=new Set(('fromYmd fromYmdHms getLunar getSolar getJulianDay toYmd toYmdHms getYear getMonth getDay getTime getHour getMinute getSecond getMonthsInYear getDayCount getYearGan getYearZhi getMonthInChinese getDayInChinese getMonthInGanZhiExact getYearInGanZhiExact getEightChar setSect getPrevJie getNextJie getPrevJieQi getNextJieQi getPrevQi getName getYun getStartSolar getDaYun getGanZhi isForward getStartYear getStartMonth getStartDay getStartHour nextYear WU_XING_GAN WU_XING_ZHI ZHI_HIDE_GAN NAYIN MONTH DAY WU_HOU').split(' '));
 const key=n=>n.name??n.value;
 const isMethod=n=>n.type==='Property'&&n.value.type==='FunctionExpression';
 const utils=['SolarUtil','LunarUtil'];
 // Recompute the closure after every newly reachable method (including calls via this).
 const utility=()=>utils.map(name=>{
   const entries=Object.entries(ref[name]).filter(([k])=>methods.has(k)).map(([k,v])=>
     JSON.stringify(k)+':'+(typeof v==='function'?v.toString():JSON.stringify(v)));
   return 'var '+name+'={'+entries.join(',')+'};';
 }).join('\n');
 const collect=n=>{
   if(isMethod(n)&&!methods.has(key(n.key)))return false;
   if(n.type==='MemberExpression'&&(!n.computed||n.property.type==='Literal'))methods.add(key(n.property));
 };
 for(let last=-1;last!==methods.size;){
   last=methods.size;walk(blocks,collect);walk(parse(utility()),collect);
 }
 const parts=blocks.map(n=>{
   const cuts=[];
   walk(n,p=>{
     if(!isMethod(p))return;
     const unusedTime=n.declarations[0].id.name==='Lunar'&&key(p.key)==='getTime';
     if(!unusedTime&&methods.has(key(p.key)))return;
     cuts.push([p.start,p.end+(/^\s*,/.exec(source.slice(p.end,p.end+60))?.[0].length||0)]);
     return false;
   });
   let str='',pos=n.start;
   for(const [a,b] of cuts){str+=source.slice(pos,a);pos=b}
   return str+source.slice(pos,n.end);
 });
 const code=[utility(),...parts].join('\n').replace(/I18n\.getMessage\('([^']+)'\)/g,
   (_,k)=>JSON.stringify(ref.I18n.getMessage(k))).replace(/I18n\.getLanguage\(\)/g,'"chs"');
 if(/\b(I18n|HolidayUtil|LunarTime)\b/.test(code))throw Error('Unresolved locale');
 return '(function(){'+code+'\nObject.assign(globalThis,{Solar,Lunar,LunarYear,LunarUtil})})();';
}
function sixRen(){
 // Only this entry point is used. The input already contains the month general,
 // hour branch and day stem/branch. The ten-day period begins at the preceding 甲.
 const source=read('liuren');
 const start=source.indexOf('var sixtyJiaZi = ['),end=source.indexOf('var computeLiuRen =',start);
 if(start<0||end<0)throw Error('Review liuren entry point');
 const body=source.slice(start,end).replace('var import_tyme4ts = require("tyme4ts");','');
 // Keep the upstream functions and 720-case table. Follow their direct dependencies.
 const defs=new Map(parse(body).body.filter(n=>n.type==='VariableDeclaration').map(n=>[n.declarations[0].id.name,n]));
 const entry='globalThis.LiuRen={getLiuRenByYueJiang(yuejiang,hour,day){'+
  'const i=sixtyJiaZi.indexOf(day);if(i<0||!DiZhiArray.includes(yuejiang)||!DiZhiArray.includes(hour))throw Error("六壬干支有误");'+
  'const date={yuejiang,bazi:"-- -- "+day+" -"+hour,xun:sixtyJiaZi[i-i%10]};'+
  'const tianDiPan=getTianDiPan(date),siKe=getSiKe(date,tianDiPan),dun=getDunGan(date,tianDiPan);'+
  'return {siKe,tianDiPan,sanChuan:fillSanChuan(getSanChuan(siKe,tianDiPan),tianDiPan,dun,day[0])}}};';
 const used=new Set();
 function follow(node){
   walk(node,n=>{
     if(n.type==='Identifier'&&defs.has(n.name)&&!used.has(n.name)){
       used.add(n.name);follow(defs.get(n.name));
     }
   });
 }
 follow(parse(entry));
 const kept=[...defs].filter(([name])=>used.has(name)).map(([,d])=>body.slice(d.start,d.end));
 return '(function(){'+kept.join('\n')+'\n'+entry+'})();';
}
module.exports={calendar,sixRen};
