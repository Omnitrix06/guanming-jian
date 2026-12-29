/* Run with Node after installing the build tools. Compare the shipped browser
   subsets with the original, unmodified sources on disk. */
const {calendar,sixRen}=require('./compact-libs.cjs'),vm=require('node:vm');
const assert=require('node:assert/strict');
const lunar=require('../docs/assets/lunar'),full=require('../docs/assets/liuren');
const G=require('../docs/engine'),A=require('../docs/arts'),V=require('../docs/review');
const {transformSync}=require('esbuild'),fs=require('node:fs'),path=require('node:path');
const slim=vm.createContext({});
for(const make of [calendar,sixRen]){
 const code=transformSync(make(),{minify:true,charset:'utf8',target:'es2020'}).code;
 vm.runInContext(code,slim);
}
const same=(a,b,where)=>assert.equal(JSON.stringify(a),JSON.stringify(b),where);
const branches='子丑寅卯辰巳午未申酉戌亥',stems='甲乙丙丁戊己庚辛壬癸';
function compareRen(){
 let count=0;
 for(let d=0;d<60;d++)for(const g of branches)for(const h of branches){
  const day=stems[d%10]+branches[d%12];
  const val=slim.LiuRen.getLiuRenByYueJiang(g,h,day);
  for(const m of branches){
   const {siKe,sanChuan,tianDiPan}=full.getLiuRenByYueJiang(g,h,day,m);
   same(val,{siKe,tianDiPan,sanChuan},[day,g,h,m].join(' '));count++;
  }
 }
 console.log('天地盘、四课、三传已核对',count);
}
function profile(ref,d){
 const c=ref.Solar.fromYmdHms(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),d.getUTCHours(),d.getUTCMinutes(),d.getUTCSeconds()).getLunar();
 const ec=c.getEightChar();ec.setSect(2);
 const term=t=>[t.getName(),t.getSolar().toYmdHms()];
 return [c.getYear(),c.getMonth(),c.getDay(),c.getYearGan(),c.getYearZhi(),c.getMonthInChinese(),c.getDayInChinese(),
  ec.getYear(),ec.getMonth(),ec.getDay(),ec.getTime(),c.getYearInGanZhiExact(),c.getMonthInGanZhiExact(),
  ...[c.getPrevJie(),c.getNextJie(),c.getPrevJieQi(),c.getNextJieQi(),c.getPrevQi()].map(term)];
}
function compareCalendar(){
 let days=0,terms=0;
 for(const k of ['WU_XING_GAN','WU_XING_ZHI','ZHI_HIDE_GAN','NAYIN','MONTH','DAY','WU_HOU'])same(slim.LunarUtil[k],lunar.LunarUtil[k],k);
 for(let y=1900;y<=2100;y++){
  const year=lunar.LunarYear.fromYear(y),other=slim.LunarYear.fromYear(y);
  same(other.getJieQiJulianDays(),year.getJieQiJulianDays(),String(y));
  const months=t=>t.getMonthsInYear().map(m=>[m.getMonth(),m.getDayCount()]);
  same(months(other),months(year),String(y));
  for(const [m,n] of months(year))for(const d of [1,n])
    same(slim.Lunar.fromYmd(y,m,d).getSolar().toYmd(),lunar.Lunar.fromYmd(y,m,d).getSolar().toYmd(),[y,m,d].join('/'));
  if(y===1900||y===2100)continue;
  for(const jd of year.getJieQiJulianDays()){
    const t=Math.round((jd-2440587.5)*86400)*1000;
    if(new Date(t).getUTCFullYear()!==y)continue;
    for(const dt of [-1000,0,1000]){
     const d=new Date(t+dt);same(profile(slim,d),profile(lunar,d),d.toISOString());terms++;
    }
  }
  for(let t=Date.UTC(y,0,1);t<Date.UTC(y+1,0,1);t+=86400000){
    const d=new Date(t+((days%24)*60+(days%60))*60000);
    same(profile(slim,d),profile(lunar,d),d.toISOString());days++;
  }
 }
 console.log('公农历、四柱、节令已核对',days,'日，交接时刻前后',terms,'次');
}
function compareCharts(){
 const web=name=>fs.readFileSync(path.resolve(__dirname,'../docs',name+'.js'),'utf8');
 slim.window=slim;
 slim.document={getElementById:()=>({addEventListener(){}}),querySelectorAll:()=>[]};
 for(const name of ['calendar','library','assets/astronomy','kernel'])vm.runInContext(web(name),slim);
 const at={year:2026,month:3,day:22,hour:10,minute:15,lunar:false},yao=[7,7,7,9,8,8];
 let checked=0;
 for(const year of [1901,1943,1998,2000,2026,2099])for(const sex of [0,1]){
   const base={year,month:2,day:4,hour:4,minute:2,lunar:false,sex,at,yao,size:8};
   for(const m of [...A.methods,{id:'joint'}]){
     const v=m.id==='joint'?{...base,art:'zi',quest:{...at,year:Math.max(year,2026)}}:{...base,art:m.id};
     const a=A.calculate(v),b=slim.MingArts.calculate(v);
     same(b,a,m.id);
     a.charts.forEach((c,i)=>{
       const chosen=G.topics[checked%5];
       const parts=r=>[r.title,r.poem,r.dir,r.period,r.joint?.rows,r.raw.tables];
       same(parts(slim.MingReview.compose(b.charts[i],v,chosen,i)),parts(V.compose(c,v,chosen,i)),m.id+' '+year);checked++;
     });
   }
 }
 console.log('成笺、会判和行运对照',checked);
}
const run=process.argv[2]||'all';
if(run==='all'||run==='ren')compareRen();
if(run==='all'||run==='calendar')compareCalendar();
if(run==='all'||run==='charts')compareCharts();
