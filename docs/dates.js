/* 公农历转换也用于只打开日期选择器的场景。 */
(function(root){
  'use strict';
  const node=typeof module==='object';
  const {Lunar,LunarYear,LunarUtil,Solar}=node?require('./assets/lunar.js'):root;
  function months(year, lunar) {
    if (lunar) return LunarYear.fromYear(year).getMonthsInYear().map(m=>{
      const i=m.getMonth();
      return {i, label: (i<0?'闰':'')+LunarUtil.MONTH[Math.abs(i)]+'月', days:m.getDayCount()};
    });
    return Array.from({length:12},(_,k)=>({i:k+1,label:(k+1)+'月',days:new Date(Date.UTC(year,k+1,0)).getUTCDate()}));
  }
  function convert(input, toLunar) {
    const {year,month,day,lunar}=input;
    if (![year,month,day].every(Number.isInteger) || year<1900 || year>2100 || typeof lunar!=='boolean')
      throw Error('请检查出生年月日。');
    const item=months(year,lunar).find(m=>m.i===month);
    if (!item || day<1 || day>item.days) throw Error('该月份没有这一天，请重新选择日期。');
    if (lunar===toLunar) return {...input};
    const d=lunar?Lunar.fromYmd(year,month,day).getSolar():Solar.fromYmd(year,month,day).getLunar();
    return {...input,lunar:toLunar,year:d.getYear(),month:d.getMonth(),day:d.getDay()};
  }
  const api={months,convert,dayNames:LunarUtil.DAY};
  if(node)module.exports=api;else root.MingDates=api;
})(globalThis);
