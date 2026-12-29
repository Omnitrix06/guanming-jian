/*! lunar-javascript v1.7.9 */
;(function(root,factory){
  if (typeof define==='function'&&define.amd){
    define(factory);
  }else if(typeof module!='undefined'&&module.exports){
    module.exports = factory();
  }else{
    var o = factory();
    for(var i in o){
      root[i] = o[i];
    }
  }
})(this,function(){
  var Solar = (function(){
    var _fromDate = function(date){
      return _fromYmdHms(date.getFullYear(),date.getMonth()+1,date.getDate(),date.getHours(),date.getMinutes(),date.getSeconds());
    };
    var _fromJulianDay = function(julianDay){
      var d = Math.floor(julianDay + 0.5);
      var f = julianDay + 0.5 - d;
      var c;

      if (d >= 2299161) {
        c = Math.floor((d - 1867216.25) / 36524.25);
        d += 1 + c - Math.floor(c / 4);
      }
      d += 1524;
      var year = Math.floor((d - 122.1) / 365.25);
      d -= Math.floor(365.25 * year);
      var month = Math.floor(d / 30.601);
      d -= Math.floor(30.601 * month);
      var day = d;
      if (month > 13) {
        month -= 13;
        year -= 4715;
      } else {
        month -= 1;
        year -= 4716;
      }
      f *= 24;
      var hour = Math.floor(f);

      f -= hour;
      f *= 60;
      var minute = Math.floor(f);

      f -= minute;
      f *= 60;
      var second = Math.round(f);
      if(second>59){
        second-=60;
        minute++;
      }
      if(minute>59){
        minute-=60;
        hour++;
      }
      if(hour>23){
        hour-=24;
        day+=1;
      }
      return _fromYmdHms(year,month,day,hour,minute,second);
    };
    var _fromYmdHms = function(y,m,d,hour,minute,second){
      var oy = y;
      var om = m;
      var od = d;
      var oh = hour;
      var oi = minute;
      var os = second;
      y *= 1;
      if(isNaN(y)){
        throw new Error('wrong solar year '+oy);
      }
      m *= 1;
      if(isNaN(m)){
        throw new Error('wrong solar month '+om);
      }
      d *= 1;
      if(isNaN(d)){
        throw new Error('wrong solar day '+od);
      }
      hour *= 1;
      if(isNaN(hour)){
        throw new Error('wrong hour '+oh);
      }
      minute *= 1;
      if(isNaN(minute)){
        throw new Error('wrong minute '+oi);
      }
      second *= 1;
      if(isNaN(second)){
        throw new Error('wrong second '+os);
      }
      if(1582===y && 10===m){
        if(d>4&&d<15){
          throw new Error('wrong solar year '+y+' month '+m+' day '+d);
        }
      }
      if(m<1||m>12){
        throw new Error('wrong month ' + m);
      }
      if(d<1||d>31){
        throw new Error('wrong day ' + d);
      }
      if(1582!==y||10!==m){
        var days = SolarUtil.getDaysOfMonth(y, m);
        if(d>days){
          throw new Error('only '+days+' days in solar year '+y+' month '+m);
        }
      }
      if(hour<0||hour>23){
        throw new Error('wrong hour '+hour);
      }
      if(minute<0||minute>59){
        throw new Error('wrong minute '+minute);
      }
      if(second<0||second>59){
        throw new Error('wrong second '+second);
      }
      return {
        _p:{
          year:y,
          month:m,
          day:d,
          hour:hour,
          minute:minute,
          second:second
        },
        subtract:function(solar){
          return SolarUtil.getDaysBetween(solar.getYear(), solar.getMonth(), solar.getDay(), this._p.year, this._p.month, this._p.day);
        },
        subtractMinute:function(solar){
          var days = this.subtract(solar);
          var cm = this._p.hour * 60 + this._p.minute;
          var sm = solar.getHour() * 60 + solar.getMinute();
          var m = cm - sm;
          if (m < 0) {
            m += 1440;
            days--;
          }
          m += days * 1440;
          return m;
        },
        isAfter: function(solar) {
          if (this._p.year > solar.getYear()) {
            return true;
          }
          if (this._p.year < solar.getYear()) {
            return false;
          }
          if (this._p.month > solar.getMonth()) {
            return true;
          }
          if (this._p.month < solar.getMonth()) {
            return false;
          }
          if (this._p.day > solar.getDay()) {
            return true;
          }
          if (this._p.day < solar.getDay()) {
            return false;
          }
          if (this._p.hour > solar.getHour()) {
            return true;
          }
          if (this._p.hour < solar.getHour()) {
            return false;
          }
          if (this._p.minute > solar.getMinute()) {
            return true;
          }
          if (this._p.minute < solar.getMinute()) {
            return false;
          }
          return this._p.second > solar.getSecond();
        },
        isBefore: function(solar) {
          if (this._p.year > solar.getYear()) {
            return false;
          }
          if (this._p.year < solar.getYear()) {
            return true;
          }
          if (this._p.month > solar.getMonth()) {
            return false;
          }
          if (this._p.month < solar.getMonth()) {
            return true;
          }
          if (this._p.day > solar.getDay()) {
            return false;
          }
          if (this._p.day < solar.getDay()) {
            return true;
          }
          if (this._p.hour > solar.getHour()) {
            return false;
          }
          if (this._p.hour < solar.getHour()) {
            return true;
          }
          if (this._p.minute > solar.getMinute()) {
            return false;
          }
          if (this._p.minute < solar.getMinute()) {
            return true;
          }
          return this._p.second < solar.getSecond();
        },
        getYear:function(){
          return this._p.year;
        },
        getMonth:function(){
          return this._p.month;
        },
        getDay:function(){
          return this._p.day;
        },
        getHour:function(){
          return this._p.hour;
        },
        getMinute:function(){
          return this._p.minute;
        },
        getSecond:function(){
          return this._p.second;
        },
        getWeek:function(){
          return (Math.floor(this.getJulianDay() + 0.5) + 7000001) % 7;
        },
        getWeekInChinese:function(){
          return SolarUtil.WEEK[this.getWeek()];
        },
        /**
         * 获取当天的阳历周
         * @param start 星期几作为一周的开始，1234560分别代表星期一至星期天
         */
        getSolarWeek:function(start){
          return SolarWeek.fromYmd(this._p.year, this._p.month, this._p.day, start);
        },
        isLeapYear:function(){
          return SolarUtil.isLeapYear(this._p.year);
        },
        getFestivals:function(){
          var l = [];
          var f = SolarUtil.FESTIVAL[this._p.month+'-'+this._p.day];
          if(f){
            l.push(f);
          }
          var weeks = Math.ceil(this._p.day/7);
          var week = this.getWeek();
          f = SolarUtil.WEEK_FESTIVAL[this._p.month+'-'+weeks+'-'+week];
          if(f){
            l.push(f);
          }
          if (this._p.day + 7 > SolarUtil.getDaysOfMonth(this._p.year, this._p.month)) {
            f = SolarUtil.WEEK_FESTIVAL[this._p.month + '-0-' + week];
            if (f) {
              l.push(f);
            }
          }
          return l;
        },
        getOtherFestivals:function(){
          var l=[];
          var fs=SolarUtil.OTHER_FESTIVAL[this._p.month+'-'+this._p.day];
          if(fs){
            l=l.concat(fs);
          }
          return l;
        },
        getXingzuo:function(){
          return this.getXingZuo();
        },
        getXingZuo:function(){
          var index = 11;
          var y = this._p.month*100+this._p.day;
          if (y >= 321 && y <= 419) {
            index = 0;
          } else if (y >= 420 && y <= 520) {
            index = 1;
          } else if (y >= 521 && y <= 621) {
            index = 2;
          } else if (y >= 622 && y <= 722) {
            index = 3;
          } else if (y >= 723 && y <= 822) {
            index = 4;
          } else if (y >= 823 && y <= 922) {
            index = 5;
          } else if (y >= 923 && y <= 1023) {
            index = 6;
          } else if (y >= 1024 && y <= 1122) {
            index = 7;
          } else if (y >= 1123 && y <= 1221) {
            index = 8;
          } else if (y >= 1222 || y <= 119) {
            index = 9;
          } else if (y <= 218) {
            index = 10;
          }
          return SolarUtil.XINGZUO[index];
        },
        toYmd:function(){
          var m = this._p.month;
          var d = this._p.day;
          var y = this._p.year + '';
          while (y.length < 4) {
            y = '0' + y;
          }
          return [y,(m<10?'0':'')+m,(d<10?'0':'')+d].join('-');
        },
        toYmdHms:function(){
          return this.toYmd()+' '+[(this._p.hour<10?'0':'')+this._p.hour,(this._p.minute<10?'0':'')+this._p.minute,(this._p.second<10?'0':'')+this._p.second].join(':');
        },
        toString:function(){
          return this.toYmd();
        },
        toFullString:function(){
          var s = this.toYmdHms();
          if(this.isLeapYear()){
            s += ' 闰年';
          }
          s += ' 星期'+this.getWeekInChinese();
          var festivals = this.getFestivals();
          for(var i=0,j=festivals.length;i<j;i++){
            s += ' ('+festivals[i]+')';
          }
          s += ' '+this.getXingZuo()+'座';
          return s;
        },
        nextYear:function(years){
          var oy = years;
          years *= 1;
          if (isNaN(years)) {
            throw new Error('wrong years ' + oy);
          }
          var y = this._p.year + years;
          var m = this._p.month;
          var d = this._p.day;
          if (1582 === y && 10 === m) {
            if (d > 4 && d < 15) {
              d += 10;
            }
          } else if (2 === m) {
            if (d > 28) {
              if (!SolarUtil.isLeapYear(y)) {
                d = 28;
              }
            }
          }
          return _fromYmdHms(y, m, d, this._p.hour, this._p.minute, this._p.second);
        },
        nextMonth:function(months){
          var om = months;
          months *= 1;
          if (isNaN(months)) {
            throw new Error('wrong months ' + om);
          }
          var month = SolarMonth.fromYm(this._p.year, this._p.month).next(months);
          var y = month.getYear();
          var m = month.getMonth();
          var d = this._p.day;
          if (1582 === y && 10 === m) {
            if (d > 4 && d < 15) {
              d += 10;
            }
          } else {
            var maxDay = SolarUtil.getDaysOfMonth(y, m);
            if (d > maxDay) {
              d = maxDay;
            }
          }
          return _fromYmdHms(y, m, d, this._p.hour, this._p.minute, this._p.second);
        },
        nextDay:function(days){
          var od = days;
          days *= 1;
          if (isNaN(days)) {
            throw new Error('wrong days ' + od);
          }
          var y = this._p.year;
          var m = this._p.month;
          var d = this._p.day;
          if (1582 === y && 10 === m) {
            if (d > 4) {
              d -= 10
            }
          }
          if (days > 0) {
            d += days;
            var daysInMonth = SolarUtil.getDaysOfMonth(y, m);
            while (d > daysInMonth) {
              d -= daysInMonth;
              m++;
              if (m > 12) {
                m = 1;
                y++;
              }
              daysInMonth = SolarUtil.getDaysOfMonth(y, m);
            }
          } else if (days < 0) {
            while (d + days <= 0) {
              m--;
              if (m < 1) {
                m = 12;
                y--;
              }
              d += SolarUtil.getDaysOfMonth(y, m);
            }
            d += days;
          }
          if (1582 === y && 10 === m) {
            if (d > 4) {
              d += 10;
            }
          }
          return _fromYmdHms(y, m, d, this._p.hour, this._p.minute, this._p.second);
        },
        nextWorkday:function(days){
          var od = days;
          days *= 1;
          if (isNaN(days)) {
            throw new Error('wrong days ' + od);
          }
          var solar = _fromYmdHms(this._p.year, this._p.month, this._p.day, this._p.hour, this._p.minute, this._p.second);
          if (days !== 0) {
            var rest = Math.abs(days);
            var add = days < 1 ? -1 : 1;
            while (rest > 0) {
              solar = solar.next(add);
              var work = true;
              var holiday = HolidayUtil.getHoliday(solar.getYear(), solar.getMonth(), solar.getDay());
              if (!holiday) {
                var week = solar.getWeek();
                if (0 === week || 6 === week) {
                  work = false;
                }
              } else {
                work = holiday.isWork();
              }
              if (work) {
                rest -= 1;
              }
            }
          }
          return solar;
        },
        next:function(days, onlyWorkday){
          if (onlyWorkday) {
            return this.nextWorkday(days);
          }
          return this.nextDay(days);
        },
        nextHour:function(hours){
          var oh = hours;
          hours *= 1;
          if (isNaN(hours)) {
            throw new Error('wrong hours ' + oh);
          }
          var h = this._p.hour + hours;
          var n = h < 0 ? -1 : 1;
          var hour = Math.abs(h);
          var days = Math.floor(hour / 24) * n;
          hour = (hour % 24) * n;
          if (hour < 0) {
            hour += 24;
            days--;
          }
          var solar = this.next(days);
          return _fromYmdHms(solar.getYear(), solar.getMonth(), solar.getDay(), hour, solar.getMinute(), solar.getSecond());
        },
        getLunar:function(){
          return Lunar.fromSolar(this);
        },
        getJulianDay:function(){
          var y = this._p.year;
          var m = this._p.month;
          var d = this._p.day + ((this._p.second / 60 + this._p.minute) / 60 + this._p.hour) / 24;
          var n = 0;
          var g = false;
          if (y * 372 + m * 31 + Math.floor(d) >= 588829) {
            g = true;
          }
          if (m <= 2) {
            m += 12;
            y--;
          }
          if (g) {
            n = Math.floor(y / 100);
            n = 2 - n + Math.floor(n / 4);
          }
          return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + n - 1524.5;
        },
        getSalaryRate:function(){
          // 元旦节
          if (this._p.month === 1 && this._p.day === 1) {
            return 3;
          }
          // 劳动节
          if (this._p.month === 5 && this._p.day === 1) {
            return 3;
          }
          // 国庆
          if (this._p.month === 10 && this._p.day >= 1 && this._p.day <= 3) {
            return 3;
          }
          var lunar = this.getLunar();
          // 春节
          if (lunar.getMonth() === 1 && lunar.getDay() >= 1 && lunar.getDay() <= 3) {
            return 3;
          }
          // 端午
          if (lunar.getMonth() === 5 && lunar.getDay() === 5) {
            return 3;
          }
          // 中秋
          if (lunar.getMonth() === 8 && lunar.getDay() === 15) {
            return 3;
          }
          // 清明
          if ('清明' === lunar.getJieQi()) {
            return 3;
          }
          var holiday = HolidayUtil.getHoliday(this._p.year, this._p.month, this._p.day);
          if (holiday) {
            // 法定假日非上班
            if (!holiday.isWork()) {
              return 2;
            }
          } else {
            // 周末
            var week = this.getWeek();
            if (week === 6 || week === 0) {
              return 2;
            }
          }
          // 工作日
          return 1;
        }
      };
    };
    var _fromBaZi=function(yearGanZhi,monthGanZhi,dayGanZhi,timeGanZhi,sect,baseYear){
      sect *= 1;
      if(isNaN(sect)){
        sect = 2;
      }
      if (1 !== sect) {
        sect = 2;
      }
      baseYear *= 1;
      if(isNaN(baseYear)){
        baseYear = 1900;
      }
      var l = [];
      // 月地支距寅月的偏移值
      var m = LunarUtil.index(monthGanZhi.substring(1), LunarUtil.ZHI, -1) - 2;
      if (m < 0) {
        m += 12;
      }
      // 月天干要一致
      if (((LunarUtil.index(yearGanZhi.substring(0, 1), LunarUtil.GAN, -1) + 1) * 2 + m) % 10 !== LunarUtil.index(monthGanZhi.substring(0,1), LunarUtil.GAN, -1)) {
        return l;
      }
      // 1年的立春是辛酉，序号57
      var y = LunarUtil.getJiaZiIndex(yearGanZhi) - 57;
      if (y < 0) {
        y += 60;
      }
      y++;
      // 节令偏移值
      m *= 2;
      // 时辰地支转时刻，子时按零点算
      var h = LunarUtil.index(timeGanZhi.substring(1), LunarUtil.ZHI, -1) * 2;
      var hours = [h];
      if (0 === h && 2 === sect) {
        hours = [0, 23];
      }
      var startYear = baseYear - 1;

      // 结束年
      var endYear = new Date().getFullYear();

      while (y <= endYear) {
        if (y >= startYear) {
          // 立春为寅月的开始
          var jieQiLunar = Lunar.fromYmd(y, 1, 1);
          var jieQiList = jieQiLunar.getJieQiList();
          var jieQiTable = jieQiLunar.getJieQiTable();
          // 节令推移，年干支和月干支就都匹配上了
          var solarTime = jieQiTable[jieQiList[4 + m]];
          if (solarTime.getYear() >= baseYear) {
            // 日干支和节令干支的偏移值
            var d = LunarUtil.getJiaZiIndex(dayGanZhi) - LunarUtil.getJiaZiIndex(solarTime.getLunar().getDayInGanZhiExact2());
            if (d < 0) {
              d += 60;
            }
            if (d > 0) {
              // 从节令推移天数
              solarTime = solarTime.next(d);
            }
            for (var i = 0, j = hours.length; i < j; i++) {
              var hour = hours[i];
              var mi = 0;
              var s = 0;
              if (d === 0 && hour === solarTime.getHour()) {
                // 如果正好是节令当天，且小时和节令的小时数相等的极端情况，把分钟和秒钟带上
                mi = solarTime.getMinute();
                s = solarTime.getSecond();
              }
              // 验证一下
              var solar = Solar.fromYmdHms(solarTime.getYear(), solarTime.getMonth(), solarTime.getDay(), hour, mi, s);
              if (d === 30) {
                solar = solar.nextHour(-1);
              }
              var lunar = solar.getLunar();
              var dgz = (2 === sect) ? lunar.getDayInGanZhiExact2() : lunar.getDayInGanZhiExact();
              if (lunar.getYearInGanZhiExact() === yearGanZhi && lunar.getMonthInGanZhiExact() === monthGanZhi && dgz === dayGanZhi && lunar.getTimeInGanZhi() === timeGanZhi) {
                l.push(solar);
              }
            }
          }
        }
        y += 60;
      }
      return l;
    };
    return {
      J2000:2451545,
      fromYmd:function(y,m,d){return _fromYmdHms(y,m,d,0,0,0);},
      fromYmdHms:function(y,m,d,hour,minute,second){return _fromYmdHms(y,m,d,hour,minute,second);},
      fromDate:function(date){return _fromDate(date);},
      fromJulianDay:function(julianDay){return _fromJulianDay(julianDay);},
      fromBaZi:function(yearGanZhi,monthGanZhi,dayGanZhi,timeGanZhi,sect,baseYear){return _fromBaZi(yearGanZhi,monthGanZhi,dayGanZhi,timeGanZhi,sect,baseYear);}
    };
  })();
  var Lunar = (function(){
    var _computeJieQi = function(o,ly) {
      o['jieQiList'] = [];
      o['jieQi'] = {};
      var julianDays = ly.getJieQiJulianDays();
      for (var i = 0, j = LunarUtil.JIE_QI_IN_USE.length; i < j; i++) {
        var key = LunarUtil.JIE_QI_IN_USE[i];
        o['jieQiList'].push(key);
        o['jieQi'][key] = Solar.fromJulianDay(julianDays[i]);
      }
    };
    var _computeYear = function(o,solar,year){
      //以正月初一开始
      var offset = year - 4;
      var yearGanIndex = offset % 10;
      var yearZhiIndex = offset % 12;

      if (yearGanIndex < 0) {
        yearGanIndex += 10;
      }

      if (yearZhiIndex < 0) {
        yearZhiIndex += 12;
      }

      //以立春作为新一年的开始的干支纪年
      var g = yearGanIndex;
      var z = yearZhiIndex;

      //精确的干支纪年，以立春交接时刻为准
      var gExact = yearGanIndex;
      var zExact = yearZhiIndex;

      var solarYear = solar.getYear();
      var solarYmd = solar.toYmd();
      var solarYmdHms = solar.toYmdHms();

      //获取立春的阳历时刻
      var liChun = o['jieQi'][I18n.getMessage('jq.liChun')];
      if (liChun.getYear() !== solarYear) {
        liChun = o['jieQi']['LI_CHUN'];
      }
      var liChunYmd = liChun.toYmd();
      var liChunYmdHms = liChun.toYmdHms();

      //阳历和阴历年份相同代表正月初一及以后
      if(year===solarYear){
        //立春日期判断
        if(solarYmd<liChunYmd) {
          g--;
          z--;
        }
        //立春交接时刻判断
        if(solarYmdHms<liChunYmdHms) {
          gExact--;
          zExact--;
        }
      }else if (year < solarYear){
        if(solarYmd>=liChunYmd) {
          g++;
          z++;
        }
        if(solarYmdHms>=liChunYmdHms) {
          gExact++;
          zExact++;
        }
      }

      o['yearGanIndex'] = yearGanIndex;
      o['yearZhiIndex'] = yearZhiIndex;
      o['yearGanIndexByLiChun'] = (g<0?g+10:g)%10;
      o['yearZhiIndexByLiChun'] = (z<0?z+12:z)%12;
      o['yearGanIndexExact'] = (gExact<0?gExact+10:gExact)%10;
      o['yearZhiIndexExact'] = (zExact<0?zExact+12:zExact)%12;
    };
    var _computeMonth = function(o,solar){
      var start = null;
      var i;
      var end;
      var size = LunarUtil.JIE_QI_IN_USE.length;

      //序号：大雪以前-3，大雪到小寒之间-2，小寒到立春之间-1，立春之后0
      var index = -3;
      for(i=0;i<size;i+=2){
        end = o.jieQi[LunarUtil.JIE_QI_IN_USE[i]];
        var ymd = solar.toYmd();
        var symd = null==start?ymd:start.toYmd();
        if(ymd>=symd&&ymd<end.toYmd()){
          break;
        }
        start = end;
        index++;
      }
      var offset = (((o.yearGanIndexByLiChun+(index<0?1:0)) % 5 + 1) * 2) % 10;
      o['monthGanIndex'] = ((index<0?index+10:index) + offset) % 10;
      o['monthZhiIndex'] = ((index<0?index+12:index) + LunarUtil.BASE_MONTH_ZHI_INDEX) % 12;

      start = null;
      index = -3;
      for(i=0;i<size;i+=2){
        end = o.jieQi[LunarUtil.JIE_QI_IN_USE[i]];
        var time = solar.toYmdHms();
        var stime = null==start?time:start.toYmdHms();
        if(time>=stime&&time<end.toYmdHms()){
          break;
        }
        start = end;
        index++;
      }
      offset = (((o.yearGanIndexExact+(index<0?1:0)) % 5 + 1) * 2) % 10;
      o['monthGanIndexExact'] = ((index<0?index+10:index) + offset) % 10;
      o['monthZhiIndexExact'] = ((index<0?index+12:index) + LunarUtil.BASE_MONTH_ZHI_INDEX) % 12;
    };
    var _computeDay = function(o,solar,hour,minute){
      var noon = Solar.fromYmdHms(solar.getYear(), solar.getMonth(), solar.getDay(), 12, 0, 0);
      var offset = Math.floor(noon.getJulianDay()) - 11;
      var dayGanIndex = offset % 10;
      var dayZhiIndex = offset % 12;

      o['dayGanIndex'] = dayGanIndex;
      o['dayZhiIndex'] = dayZhiIndex;
      var dayGanExact = dayGanIndex;
      var dayZhiExact = dayZhiIndex;
      o['dayGanIndexExact2'] = dayGanExact;
      o['dayZhiIndexExact2'] = dayZhiExact;
      var hm = (hour<10?'0':'')+hour+':'+(minute<10?'0':'')+minute;
      if(hm>='23:00'&&hm<='23:59'){
        dayGanExact++;
        if(dayGanExact>=10){
          dayGanExact -= 10;
        }
        dayZhiExact++;
        if(dayZhiExact>=12){
          dayZhiExact -= 12;
        }
      }
      o['dayGanIndexExact'] = dayGanExact;
      o['dayZhiIndexExact'] = dayZhiExact;
    };
    var _computeTime = function(o,hour,minute){
      var timeZhiIndex = LunarUtil.getTimeZhiIndex((hour<10?'0':'')+hour+':'+(minute<10?'0':'')+minute);
      o['timeZhiIndex'] = timeZhiIndex;
      o['timeGanIndex'] = (o['dayGanIndexExact']%5*2+timeZhiIndex)%10;
    };
    var _computeWeek = function(o,solar){
      o['weekIndex'] = solar.getWeek();
    };
    var _compute = function(year,hour,minute,second,solar,ly){
      var o = {};
      _computeJieQi(o, ly);
      _computeYear(o, solar, year);
      _computeMonth(o, solar);
      _computeDay(o, solar, hour, minute);
      _computeTime(o, hour, minute);
      _computeWeek(o, solar);
      return o;
    };
    var _fromSolar = function(solar){
      var lunarYear = 0;
      var lunarMonth = 0;
      var lunarDay = 0;
      var ly = LunarYear.fromYear(solar.getYear());
      var lms = ly.getMonths();
      for (var i = 0, j = lms.length; i < j; i++) {
        var m = lms[i];
        var days = solar.subtract(Solar.fromJulianDay(m.getFirstJulianDay()));
        if (days < m.getDayCount()) {
          lunarYear = m.getYear();
          lunarMonth = m.getMonth();
          lunarDay = days + 1;
          break;
        }
      }
      return _new(lunarYear, lunarMonth, lunarDay, solar.getHour(), solar.getMinute(), solar.getSecond(), solar, ly);
    };
    var _fromDate = function(date){
      return _fromSolar(Solar.fromDate(date));
    };
    var _fromYmdHms = function(lunarYear,lunarMonth,lunarDay,hour,minute,second) {
      var oy = lunarYear;
      var om = lunarMonth;
      var od = lunarDay;
      var oh = hour;
      var oi = minute;
      var os = second;
      lunarYear *= 1;
      if(isNaN(lunarYear)){
        throw new Error('wrong lunar year '+oy);
      }
      lunarMonth *= 1;
      if(isNaN(lunarMonth)){
        throw new Error('wrong lunar month '+om);
      }
      lunarDay *= 1;
      if(isNaN(lunarDay)){
        throw new Error('wrong lunar day '+od);
      }
      hour *= 1;
      if(isNaN(hour)){
        throw new Error('wrong hour '+oh);
      }
      minute *= 1;
      if(isNaN(minute)){
        throw new Error('wrong minute '+oi);
      }
      second *= 1;
      if(isNaN(second)){
        throw new Error('wrong second '+os);
      }
      if(hour<0||hour>23){
        throw new Error('wrong hour '+hour);
      }
      if(minute<0||minute>59){
        throw new Error('wrong minute '+minute);
      }
      if(second<0||second>59){
        throw new Error('wrong second '+second);
      }
      var y = LunarYear.fromYear(lunarYear);
      var m = y.getMonth(lunarMonth);
      if (null == m) {
        throw new Error('wrong lunar year '+lunarYear+' month '+lunarMonth);
      }
      if (lunarDay < 1) {
        throw new Error('lunar day must bigger than 0');
      }
      var days = m.getDayCount();
      if (lunarDay > days) {
        throw new Error('only '+days+' days in lunar year '+lunarYear+' month '+lunarMonth);
      }
      var noon = Solar.fromJulianDay(m.getFirstJulianDay() + lunarDay - 1);
      var solar = Solar.fromYmdHms(noon.getYear(), noon.getMonth(), noon.getDay(), hour, minute, second);
      if (noon.getYear() !== lunarYear) {
        y = LunarYear.fromYear(noon.getYear());
      }
      return _new(lunarYear, lunarMonth, lunarDay, hour, minute, second, solar, y);
    };
    var _new = function(year,month,day,hour,minute,second,solar,ly){
      var gz = _compute(year,hour,minute,second,solar,ly);
      return {
        _p:{
          lang: I18n.getLanguage(),
          year:year,
          month:month,
          day:day,
          hour:hour,
          minute:minute,
          second:second,
          timeGanIndex:gz.timeGanIndex,
          timeZhiIndex:gz.timeZhiIndex,
          dayGanIndex:gz.dayGanIndex,
          dayZhiIndex:gz.dayZhiIndex,
          dayGanIndexExact:gz.dayGanIndexExact,
          dayZhiIndexExact:gz.dayZhiIndexExact,
          dayGanIndexExact2:gz.dayGanIndexExact2,
          dayZhiIndexExact2:gz.dayZhiIndexExact2,
          monthGanIndex:gz.monthGanIndex,
          monthZhiIndex:gz.monthZhiIndex,
          monthGanIndexExact:gz.monthGanIndexExact,
          monthZhiIndexExact:gz.monthZhiIndexExact,
          yearGanIndex:gz.yearGanIndex,
          yearZhiIndex:gz.yearZhiIndex,
          yearGanIndexByLiChun:gz.yearGanIndexByLiChun,
          yearZhiIndexByLiChun:gz.yearZhiIndexByLiChun,
          yearGanIndexExact:gz.yearGanIndexExact,
          yearZhiIndexExact:gz.yearZhiIndexExact,
          weekIndex:gz.weekIndex,
          jieQi:gz.jieQi,
          jieQiList:gz.jieQiList,
          solar:solar,
          eightChar:null
        },
        getYear:function(){return this._p.year;},
        getMonth:function(){return this._p.month;},
        getDay:function(){return this._p.day;},
        getHour:function(){return this._p.hour;},
        getMinute:function(){return this._p.minute;},
        getSecond:function(){return this._p.second;},
        getTimeGanIndex:function(){return this._p.timeGanIndex;},
        getTimeZhiIndex:function(){return this._p.timeZhiIndex;},
        getDayGanIndex:function(){return this._p.dayGanIndex;},
        getDayGanIndexExact:function(){return this._p.dayGanIndexExact;},
        getDayGanIndexExact2:function(){return this._p.dayGanIndexExact2;},
        getDayZhiIndex:function(){return this._p.dayZhiIndex;},
        getDayZhiIndexExact:function(){return this._p.dayZhiIndexExact;},
        getDayZhiIndexExact2:function(){return this._p.dayZhiIndexExact2;},
        getMonthGanIndex:function(){return this._p.monthGanIndex;},
        getMonthGanIndexExact:function(){return this._p.monthGanIndexExact;},
        getMonthZhiIndex:function(){return this._p.monthZhiIndex;},
        getMonthZhiIndexExact:function(){return this._p.monthZhiIndexExact;},
        getYearGanIndex:function(){return this._p.yearGanIndex;},
        getYearGanIndexByLiChun:function(){return this._p.yearGanIndexByLiChun;},
        getYearGanIndexExact:function(){return this._p.yearGanIndexExact;},
        getYearZhiIndex:function(){return this._p.yearZhiIndex;},
        getYearZhiIndexByLiChun:function(){return this._p.yearZhiIndexByLiChun;},
        getYearZhiIndexExact:function(){return this._p.yearZhiIndexExact;},
        getGan:function(){return this.getYearGan();},
        getZhi:function(){return this.getYearZhi();},
        getYearGan:function(){return LunarUtil.GAN[this._p.yearGanIndex+1];},
        getYearGanByLiChun:function(){return LunarUtil.GAN[this._p.yearGanIndexByLiChun+1];},
        getYearGanExact:function(){return LunarUtil.GAN[this._p.yearGanIndexExact+1];},
        getYearZhi:function(){return LunarUtil.ZHI[this._p.yearZhiIndex+1];},
        getYearZhiByLiChun:function(){return LunarUtil.ZHI[this._p.yearZhiIndexByLiChun+1];},
        getYearZhiExact:function(){return LunarUtil.ZHI[this._p.yearZhiIndexExact+1];},
        getYearInGanZhi:function(){return this.getYearGan()+this.getYearZhi();},
        getYearInGanZhiByLiChun:function(){return this.getYearGanByLiChun()+this.getYearZhiByLiChun();},
        getYearInGanZhiExact:function(){return this.getYearGanExact()+this.getYearZhiExact();},
        getMonthGan:function(){return LunarUtil.GAN[this._p.monthGanIndex+1];},
        getMonthGanExact:function(){return LunarUtil.GAN[this._p.monthGanIndexExact+1];},
        getMonthZhi:function(){return LunarUtil.ZHI[this._p.monthZhiIndex+1];},
        getMonthZhiExact:function(){return LunarUtil.ZHI[this._p.monthZhiIndexExact+1];},
        getMonthInGanZhi:function(){return this.getMonthGan()+this.getMonthZhi();},
        getMonthInGanZhiExact:function(){return this.getMonthGanExact()+this.getMonthZhiExact();},
        getDayGan:function(){return LunarUtil.GAN[this._p.dayGanIndex+1];},
        getDayGanExact:function(){return LunarUtil.GAN[this._p.dayGanIndexExact+1];},
        getDayGanExact2:function(){return LunarUtil.GAN[this._p.dayGanIndexExact2+1];},
        getDayZhi:function(){return LunarUtil.ZHI[this._p.dayZhiIndex+1];},
        getDayZhiExact:function(){return LunarUtil.ZHI[this._p.dayZhiIndexExact+1];},
        getDayZhiExact2:function(){return LunarUtil.ZHI[this._p.dayZhiIndexExact2+1];},
        getDayInGanZhi:function(){return this.getDayGan()+this.getDayZhi();},
        getDayInGanZhiExact:function(){return this.getDayGanExact()+this.getDayZhiExact();},
        getDayInGanZhiExact2:function(){return this.getDayGanExact2()+this.getDayZhiExact2();},
        getTimeGan:function(){return LunarUtil.GAN[this._p.timeGanIndex+1];},
        getTimeZhi:function(){return LunarUtil.ZHI[this._p.timeZhiIndex+1];},
        getTimeInGanZhi:function(){return this.getTimeGan()+this.getTimeZhi();},
        getShengxiao:function(){return this.getYearShengXiao();},
        getYearShengXiao:function(){return LunarUtil.SHENGXIAO[this._p.yearZhiIndex+1];},
        getYearShengXiaoByLiChun:function(){return LunarUtil.SHENGXIAO[this._p.yearZhiIndexByLiChun+1];},
        getYearShengXiaoExact:function(){return LunarUtil.SHENGXIAO[this._p.yearZhiIndexExact+1];},
        getMonthShengXiao:function(){return LunarUtil.SHENGXIAO[this._p.monthZhiIndex+1];},
        getMonthShengXiaoExact:function(){return LunarUtil.SHENGXIAO[this._p.monthZhiIndexExact+1];},
        getDayShengXiao:function(){return LunarUtil.SHENGXIAO[this._p.dayZhiIndex+1];},
        getTimeShengXiao:function(){return LunarUtil.SHENGXIAO[this._p.timeZhiIndex+1];},
        getYearInChinese:function(){
          var y = this._p.year+'';
          var s = '';
          var zero = '0'.charCodeAt(0);
          for(var i=0,j=y.length;i<j;i++){
            s+=LunarUtil.NUMBER[y.charCodeAt(i)-zero];
          }
          return s;
        },
        getMonthInChinese:function(){
          var month = this._p.month;
          return (month<0?'闰':'')+LunarUtil.MONTH[Math.abs(month)];
        },
        getDayInChinese:function(){
          return LunarUtil.DAY[this._p.day];
        },
        getPengZuGan:function(){
          return LunarUtil.PENGZU_GAN[this._p.dayGanIndex+1];
        },
        getPengZuZhi:function(){
          return LunarUtil.PENGZU_ZHI[this._p.dayZhiIndex+1];
        },
        getPositionXi:function(){
          return this.getDayPositionXi();
        },
        getPositionXiDesc:function(){
          return this.getDayPositionXiDesc();
        },
        getPositionYangGui:function(){
          return this.getDayPositionYangGui();
        },
        getPositionYangGuiDesc:function(){
          return this.getDayPositionYangGuiDesc();
        },
        getPositionYinGui:function(){
          return this.getDayPositionYinGui();
        },
        getPositionYinGuiDesc:function(){
          return this.getDayPositionYinGuiDesc();
        },
        getPositionFu:function(){
          return this.getDayPositionFu();
        },
        getPositionFuDesc:function(){
          return this.getDayPositionFuDesc();
        },
        getPositionCai:function(){
          return this.getDayPositionCai();
        },
        getPositionCaiDesc:function(){
          return this.getDayPositionCaiDesc();
        },
        getDayPositionXi:function(){
          return LunarUtil.POSITION_XI[this._p.dayGanIndex+1];
        },
        getDayPositionXiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getDayPositionXi()];
        },
        getDayPositionYangGui:function(){
          return LunarUtil.POSITION_YANG_GUI[this._p.dayGanIndex+1];
        },
        getDayPositionYangGuiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getDayPositionYangGui()];
        },
        getDayPositionYinGui:function(){
          return LunarUtil.POSITION_YIN_GUI[this._p.dayGanIndex+1];
        },
        getDayPositionYinGuiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getDayPositionYinGui()];
        },
        getDayPositionFu:function(sect){
          return (1===sect?LunarUtil.POSITION_FU:LunarUtil.POSITION_FU_2)[this._p.dayGanIndex+1];
        },
        getDayPositionFuDesc:function(sect){
          return LunarUtil.POSITION_DESC[this.getDayPositionFu(sect)];
        },
        getDayPositionCai:function(){
          return LunarUtil.POSITION_CAI[this._p.dayGanIndex+1];
        },
        getDayPositionCaiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getDayPositionCai()];
        },
        getTimePositionXi:function(){
          return LunarUtil.POSITION_XI[this._p.timeGanIndex+1];
        },
        getTimePositionXiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getTimePositionXi()];
        },
        getTimePositionYangGui:function(){
          return LunarUtil.POSITION_YANG_GUI[this._p.timeGanIndex+1];
        },
        getTimePositionYangGuiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getTimePositionYangGui()];
        },
        getTimePositionYinGui:function(){
          return LunarUtil.POSITION_YIN_GUI[this._p.timeGanIndex+1];
        },
        getTimePositionYinGuiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getTimePositionYinGui()];
        },
        getTimePositionFu:function(sect){
          return (1===sect?LunarUtil.POSITION_FU:LunarUtil.POSITION_FU_2)[this._p.timeGanIndex+1];
        },
        getTimePositionFuDesc:function(sect){
          return LunarUtil.POSITION_DESC[this.getTimePositionFu(sect)];
        },
        getTimePositionCai:function(){
          return LunarUtil.POSITION_CAI[this._p.timeGanIndex+1];
        },
        getTimePositionCaiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getTimePositionCai()];
        },
        getDayPositionTaiSui:function(sect){
          var dayInGanZhi;
          var yearZhiIndex;
          switch (sect) {
            case 1:
              dayInGanZhi = this.getDayInGanZhi();
              yearZhiIndex = this._p.yearZhiIndex;
              break;
            case 3:
              dayInGanZhi = this.getDayInGanZhi();
              yearZhiIndex = this._p.yearZhiIndexExact;
              break;
            default:
              dayInGanZhi = this.getDayInGanZhiExact2();
              yearZhiIndex = this._p.yearZhiIndexByLiChun;
          }
          var p;
          if ([I18n.getMessage('jz.jiaZi'), I18n.getMessage('jz.yiChou'), I18n.getMessage('jz.bingYin'), I18n.getMessage('jz.dingMao'), I18n.getMessage('jz.wuChen'), I18n.getMessage('jz.jiSi')].join(',').indexOf(dayInGanZhi) > -1) {
            p = I18n.getMessage('bg.zhen');
          } else if ([I18n.getMessage('jz.bingZi'), I18n.getMessage('jz.dingChou'), I18n.getMessage('jz.wuYin'), I18n.getMessage('jz.jiMao'), I18n.getMessage('jz.gengChen'), I18n.getMessage('jz.xinSi')].join(',').indexOf(dayInGanZhi) > -1) {
            p = I18n.getMessage('bg.li');
          } else if ([I18n.getMessage('jz.wuZi'), I18n.getMessage('jz.jiChou'), I18n.getMessage('jz.gengYin'), I18n.getMessage('jz.xinMao'), I18n.getMessage('jz.renChen'), I18n.getMessage('jz.guiSi')].join(',').indexOf(dayInGanZhi) > -1) {
            p = I18n.getMessage('ps.center');
          } else if ([I18n.getMessage('jz.gengZi'), I18n.getMessage('jz.xinChou'), I18n.getMessage('jz.renYin'), I18n.getMessage('jz.guiMao'), I18n.getMessage('jz.jiaChen'), I18n.getMessage('jz.yiSi')].join(',').indexOf(dayInGanZhi) > -1) {
            p = I18n.getMessage('bg.dui');
          } else if ([I18n.getMessage('jz.renZi'), I18n.getMessage('jz.guiChou'), I18n.getMessage('jz.jiaYin'), I18n.getMessage('jz.yiMao'), I18n.getMessage('jz.bingChen'), I18n.getMessage('jz.dingSi')].join(',').indexOf(dayInGanZhi) > -1) {
            p = I18n.getMessage('bg.kan');
          } else {
            p = LunarUtil.POSITION_TAI_SUI_YEAR[yearZhiIndex];
          }
          return p;
        },
        getDayPositionTaiSuiDesc:function(sect){
          return LunarUtil.POSITION_DESC[this.getDayPositionTaiSui(sect)];
        },
        getMonthPositionTaiSui:function(sect){
          var monthZhiIndex;
          var monthGanIndex;
          switch (sect) {
            case 3:
              monthZhiIndex = this._p.monthZhiIndexExact;
              monthGanIndex = this._p.monthGanIndexExact;
              break;
            default:
              monthZhiIndex = this._p.monthZhiIndex;
              monthGanIndex = this._p.monthGanIndex;
          }
          var m = monthZhiIndex - LunarUtil.BASE_MONTH_ZHI_INDEX;
          if (m < 0) {
            m += 12;
          }
          return [I18n.getMessage('bg.gen'), LunarUtil.POSITION_GAN[monthGanIndex], I18n.getMessage('bg.kun'), I18n.getMessage('bg.xun')][m % 4]
        },
        getMonthPositionTaiSuiDesc:function(sect){
          return LunarUtil.POSITION_DESC[this.getMonthPositionTaiSui(sect)];
        },
        getYearPositionTaiSui:function(sect){
          var yearZhiIndex;
          switch (sect) {
            case 1:
              yearZhiIndex = this._p.yearZhiIndex;
              break;
            case 3:
              yearZhiIndex = this._p.yearZhiIndexExact;
              break;
            default:
              yearZhiIndex = this._p.yearZhiIndexByLiChun;
          }
          return LunarUtil.POSITION_TAI_SUI_YEAR[yearZhiIndex];
        },
        getYearPositionTaiSuiDesc:function(sect){
          return LunarUtil.POSITION_DESC[this.getYearPositionTaiSui(sect)];
        },
        _checkLang:function(){
          var lang = I18n.getLanguage();
          if (this._p.lang !== lang) {
            for (var i = 0, j = LunarUtil.JIE_QI_IN_USE.length; i < j; i++) {
              var newKey = LunarUtil.JIE_QI_IN_USE[i];
              var oldKey = this._p.jieQiList[i];
              var value = this._p.jieQi[oldKey];
              this._p.jieQiList[i] = newKey;
              this._p.jieQi[newKey] = value;
            }
            this._p.lang = lang;
          }
        },
        _getJieQiSolar:function(name){
          this._checkLang();
          return this._p.jieQi[name];
        },
        getChong:function(){
          return this.getDayChong();
        },
        getChongGan:function(){
          return this.getDayChongGan();
        },
        getChongGanTie:function(){
          return this.getDayChongGanTie();
        },
        getChongShengXiao:function(){
          return this.getDayChongShengXiao();
        },
        getChongDesc:function(){
          return this.getDayChongDesc();
        },
        getSha:function(){
          return this.getDaySha();
        },
        getDayChong:function(){
          return LunarUtil.CHONG[this._p.dayZhiIndex];
        },
        getDayChongGan:function(){
          return LunarUtil.CHONG_GAN[this._p.dayGanIndex];
        },
        getDayChongGanTie:function(){
          return LunarUtil.CHONG_GAN_TIE[this._p.dayGanIndex];
        },
        getDayChongShengXiao:function(){
          var chong = this.getChong();
          for(var i=0,j=LunarUtil.ZHI.length;i<j;i++){
            if(LunarUtil.ZHI[i]===chong){
              return LunarUtil.SHENGXIAO[i];
            }
          }
          return '';
        },
        getDayChongDesc:function(){
          return '('+this.getDayChongGan()+this.getDayChong()+')'+this.getDayChongShengXiao();
        },
        getDaySha:function(){
          return LunarUtil.SHA[this.getDayZhi()];
        },
        getTimeChong:function(){
          return LunarUtil.CHONG[this._p.timeZhiIndex];
        },
        getTimeChongGan:function(){
          return LunarUtil.CHONG_GAN[this._p.timeGanIndex];
        },
        getTimeChongGanTie:function(){
          return LunarUtil.CHONG_GAN_TIE[this._p.timeGanIndex];
        },
        getTimeChongShengXiao:function(){
          var chong = this.getTimeChong();
          for(var i=0,j=LunarUtil.ZHI.length;i<j;i++){
            if(LunarUtil.ZHI[i]===chong){
              return LunarUtil.SHENGXIAO[i];
            }
          }
          return '';
        },
        getTimeChongDesc:function(){
          return '('+this.getTimeChongGan()+this.getTimeChong()+')'+this.getTimeChongShengXiao();
        },
        getTimeSha:function(){
          return LunarUtil.SHA[this.getTimeZhi()];
        },
        getYearNaYin:function(){
          return LunarUtil.NAYIN[this.getYearInGanZhi()];
        },
        getMonthNaYin:function(){
          return LunarUtil.NAYIN[this.getMonthInGanZhi()];
        },
        getDayNaYin:function(){
          return LunarUtil.NAYIN[this.getDayInGanZhi()];
        },
        getTimeNaYin:function(){
          return LunarUtil.NAYIN[this.getTimeInGanZhi()];
        },
        getSeason:function(){
          return LunarUtil.SEASON[Math.abs(this._p.month)];
        },
        _convertJieQi:function(name){
          var jq = name;
          if ('DONG_ZHI' === jq) {
            jq = I18n.getMessage('jq.dongZhi');
          } else if ('DA_HAN' === jq) {
            jq = I18n.getMessage('jq.daHan');
          } else if ('XIAO_HAN' === jq) {
            jq = I18n.getMessage('jq.xiaoHan');
          } else if ('LI_CHUN' === jq) {
            jq = I18n.getMessage('jq.liChun');
          } else if ('DA_XUE' === jq) {
            jq = I18n.getMessage('jq.daXue');
          } else if ('YU_SHUI' === jq) {
            jq = I18n.getMessage('jq.yuShui');
          } else if ('JING_ZHE' === jq) {
            jq = I18n.getMessage('jq.jingZhe');
          }
          return jq;
        },
        getJie:function(){
          for(var i=0, j=LunarUtil.JIE_QI_IN_USE.length; i<j; i+=2){
            var key = LunarUtil.JIE_QI_IN_USE[i];
            var d = this._getJieQiSolar(key);
            if(d.getYear() === this._p.solar.getYear() && d.getMonth() === this._p.solar.getMonth() && d.getDay() === this._p.solar.getDay()){
              return this._convertJieQi(key);
            }
          }
          return '';
        },
        getQi:function(){
          for(var i=1, j=LunarUtil.JIE_QI_IN_USE.length; i<j; i+=2){
            var key = LunarUtil.JIE_QI_IN_USE[i];
            var d = this._getJieQiSolar(key);
            if(d.getYear() === this._p.solar.getYear() && d.getMonth() === this._p.solar.getMonth() && d.getDay() === this._p.solar.getDay()){
              return this._convertJieQi(key);
            }
          }
          return '';
        },
        getJieQi:function(){
          for(var key in this._p.jieQi){
            var d = this._getJieQiSolar(key);
            if(d.getYear() === this._p.solar.getYear() && d.getMonth() === this._p.solar.getMonth() && d.getDay() === this._p.solar.getDay()){
              return this._convertJieQi(key);
            }
          }
          return '';
        },
        getWeek:function(){
          return this._p.weekIndex;
        },
        getWeekInChinese:function(){
          return SolarUtil.WEEK[this.getWeek()];
        },
        getXiu:function(){
          return LunarUtil.XIU[this.getDayZhi()+this.getWeek()];
        },
        getXiuLuck:function(){
          return LunarUtil.XIU_LUCK[this.getXiu()];
        },
        getXiuSong:function(){
          return LunarUtil.XIU_SONG[this.getXiu()];
        },
        getZheng:function(){
          return LunarUtil.ZHENG[this.getXiu()];
        },
        getAnimal:function(){
          return LunarUtil.ANIMAL[this.getXiu()];
        },
        getGong:function(){
          return LunarUtil.GONG[this.getXiu()];
        },
        getShou:function(){
          return LunarUtil.SHOU[this.getGong()];
        },
        getFestivals:function(){
          var l = [];
          var f = LunarUtil.FESTIVAL[this._p.month+'-'+this._p.day];
          if(f){
            l.push(f);
          }
          if (Math.abs(this._p.month) === 12 && this._p.day >= 29 && this._p.year !== this.next(1).getYear()) {
            l.push(I18n.getMessage('jr.chuXi'));
          }
          return l;
        },
        getOtherFestivals:function(){
          var l=[];
          var fs=LunarUtil.OTHER_FESTIVAL[this._p.month+'-'+this._p.day];
          if(fs){
            l=l.concat(fs);
          }
          var solarYmd = this._p.solar.toYmd();
          if(this._p.solar.toYmd() === this._getJieQiSolar(I18n.getMessage('jq.qingMing')).next(-1).toYmd()){
            l.push('寒食节');
          }

          var jq = this._getJieQiSolar(I18n.getMessage('jq.liChun'));
          var offset = 4 - jq.getLunar().getDayGanIndex();
          if (offset < 0) {
            offset += 10;
          }
          if (solarYmd === jq.next(offset + 40).toYmd()) {
            l.push('春社');
          }

          jq = this._getJieQiSolar(I18n.getMessage('jq.liQiu'));
          offset = 4 - jq.getLunar().getDayGanIndex();
          if (offset < 0) {
            offset += 10;
          }
          if (solarYmd === jq.next(offset + 40).toYmd()) {
            l.push('秋社');
          }
          return l;
        },
        getBaZi:function(){
          var bz = this.getEightChar();
          var l = [];
          l.push(bz.getYear());
          l.push(bz.getMonth());
          l.push(bz.getDay());
          l.push(bz.getTime());
          return l;
        },
        getBaZiWuXing:function(){
          var bz = this.getEightChar();
          var l = [];
          l.push(bz.getYearWuXing());
          l.push(bz.getMonthWuXing());
          l.push(bz.getDayWuXing());
          l.push(bz.getTimeWuXing());
          return l;
        },
        getBaZiNaYin:function(){
          var bz = this.getEightChar();
          var l = [];
          l.push(bz.getYearNaYin());
          l.push(bz.getMonthNaYin());
          l.push(bz.getDayNaYin());
          l.push(bz.getTimeNaYin());
          return l;
        },
        getBaZiShiShenGan:function(){
          var bz = this.getEightChar();
          var l = [];
          l.push(bz.getYearShiShenGan());
          l.push(bz.getMonthShiShenGan());
          l.push(bz.getDayShiShenGan());
          l.push(bz.getTimeShiShenGan());
          return l;
        },
        getBaZiShiShenZhi:function(){
          var bz = this.getEightChar();
          var l = [];
          l.push(bz.getYearShiShenZhi()[0]);
          l.push(bz.getMonthShiShenZhi()[0]);
          l.push(bz.getDayShiShenZhi()[0]);
          l.push(bz.getTimeShiShenZhi()[0]);
          return l;
        },
        getBaZiShiShenYearZhi:function(){
          return this.getEightChar().getYearShiShenZhi();
        },
        getBaZiShiShenMonthZhi:function(){
          return this.getEightChar().getMonthShiShenZhi();
        },
        getBaZiShiShenDayZhi:function(){
          return this.getEightChar().getDayShiShenZhi();
        },
        getBaZiShiShenTimeZhi:function(){
          return this.getEightChar().getTimeShiShenZhi();
        },
        getZhiXing:function(){
          var offset = this._p.dayZhiIndex-this._p.monthZhiIndex;
          if(offset<0){
            offset += 12;
          }
          return LunarUtil.ZHI_XING[offset+1];
        },
        getDayTianShen:function(){
          var monthZhi = this.getMonthZhi();
          var offset = LunarUtil.ZHI_TIAN_SHEN_OFFSET[monthZhi];
          return LunarUtil.TIAN_SHEN[(this._p.dayZhiIndex+offset)%12+1];
        },
        getTimeTianShen:function(){
          var dayZhi = this.getDayZhiExact();
          var offset = LunarUtil.ZHI_TIAN_SHEN_OFFSET[dayZhi];
          return LunarUtil.TIAN_SHEN[(this._p.timeZhiIndex+offset)%12+1];
        },
        getDayTianShenType:function(){
          return LunarUtil.TIAN_SHEN_TYPE[this.getDayTianShen()];
        },
        getTimeTianShenType:function(){
          return LunarUtil.TIAN_SHEN_TYPE[this.getTimeTianShen()];
        },
        getDayTianShenLuck:function(){
          return LunarUtil.TIAN_SHEN_TYPE_LUCK[this.getDayTianShenType()];
        },
        getTimeTianShenLuck:function(){
          return LunarUtil.TIAN_SHEN_TYPE_LUCK[this.getTimeTianShenType()];
        },
        getDayPositionTai:function(){
          return LunarUtil.POSITION_TAI_DAY[LunarUtil.getJiaZiIndex(this.getDayInGanZhi())];
        },
        getMonthPositionTai:function(){
          var m = this._p.month;
          if(m<0){
            return '';
          }
          return LunarUtil.POSITION_TAI_MONTH[m-1];
        },
        getDayYi:function(sect){
          sect *= 1;
          if(isNaN(sect)){
            sect = 1;
          }
          return LunarUtil.getDayYi(2 === sect ? this.getMonthInGanZhiExact() : this.getMonthInGanZhi(), this.getDayInGanZhi());
        },
        getDayJi:function(sect){
          sect *= 1;
          if(isNaN(sect)){
            sect = 1;
          }
          return LunarUtil.getDayJi(2 === sect ? this.getMonthInGanZhiExact() : this.getMonthInGanZhi(), this.getDayInGanZhi());
        },
        getDayJiShen:function(){
          return LunarUtil.getDayJiShen(this.getMonthZhiIndex(), this.getDayInGanZhi());
        },
        getDayXiongSha:function(){
          return LunarUtil.getDayXiongSha(this.getMonthZhiIndex(), this.getDayInGanZhi());
        },
        getTimeYi:function(){
          return LunarUtil.getTimeYi(this.getDayInGanZhiExact(), this.getTimeInGanZhi());
        },
        getTimeJi:function(){
          return LunarUtil.getTimeJi(this.getDayInGanZhiExact(), this.getTimeInGanZhi());
        },
        getYueXiang:function(){
          return LunarUtil.YUE_XIANG[this._p.day];
        },
        _getYearNineStar:function(yearInGanZhi){
          var indexExact = LunarUtil.getJiaZiIndex(yearInGanZhi) + 1;
          var index = LunarUtil.getJiaZiIndex(this.getYearInGanZhi()) + 1;
          var yearOffset = indexExact - index;
          if (yearOffset > 1) {
            yearOffset -= 60;
          } else if (yearOffset < -1) {
            yearOffset += 60;
          }
          var yuan = Math.floor((this._p.year + yearOffset + 2696) / 60) % 3;
          var offset = (62 + yuan * 3 - indexExact) % 9;
          if(0 === offset){
            offset = 9;
          }
          return NineStar.fromIndex(offset - 1);
        },
        getYearNineStar:function(sect){
          var yearInGanZhi;
          switch (sect) {
            case 1:
              yearInGanZhi = this.getYearInGanZhi();
              break;
            case 3:
              yearInGanZhi = this.getYearInGanZhiExact();
              break;
            default:
              yearInGanZhi = this.getYearInGanZhiByLiChun();
          }
          return this._getYearNineStar(yearInGanZhi);
        },
        getMonthNineStar:function(sect){
          var yearZhiIndex;
          var monthZhiIndex;
          switch (sect) {
            case 1:
              yearZhiIndex = this._p.yearZhiIndex;
              monthZhiIndex = this._p.monthZhiIndex;
              break;
            case 3:
              yearZhiIndex = this._p.yearZhiIndexExact;
              monthZhiIndex = this._p.monthZhiIndexExact;
              break;
            default:
              yearZhiIndex = this._p.yearZhiIndexByLiChun;
              monthZhiIndex = this._p.monthZhiIndex;
          }
          var n = 27 - (yearZhiIndex % 3 * 3);
          if (monthZhiIndex < LunarUtil.BASE_MONTH_ZHI_INDEX) {
            n -= 3;
          }
          return NineStar.fromIndex((n - monthZhiIndex) % 9);
        },
        getDayNineStar:function(){
          var solarYmd = this._p.solar.toYmd();
          var dongZhi = this._getJieQiSolar(I18n.getMessage('jq.dongZhi'));
          var dongZhi2 = this._getJieQiSolar('DONG_ZHI');
          var xiaZhi = this._getJieQiSolar(I18n.getMessage('jq.xiaZhi'));
          var dongZhiIndex = LunarUtil.getJiaZiIndex(dongZhi.getLunar().getDayInGanZhi());
          var dongZhiIndex2 = LunarUtil.getJiaZiIndex(dongZhi2.getLunar().getDayInGanZhi());
          var xiaZhiIndex = LunarUtil.getJiaZiIndex(xiaZhi.getLunar().getDayInGanZhi());
          var solarShunBai;
          var solarShunBai2;
          var solarNiZi;
          if (dongZhiIndex>29) {
            solarShunBai = dongZhi.next(60 - dongZhiIndex);
          } else {
            solarShunBai = dongZhi.next(-dongZhiIndex);
          }
          var solarShunBaiYmd = solarShunBai.toYmd();
          if (dongZhiIndex2>29) {
            solarShunBai2 = dongZhi2.next(60 - dongZhiIndex2);
          } else {
            solarShunBai2 = dongZhi2.next(-dongZhiIndex2);
          }
          var solarShunBaiYmd2 = solarShunBai2.toYmd();
          if (xiaZhiIndex>29) {
            solarNiZi = xiaZhi.next(60 - xiaZhiIndex);
          } else {
            solarNiZi = xiaZhi.next(-xiaZhiIndex);
          }
          var solarNiZiYmd = solarNiZi.toYmd();
          var offset = 0;
          if (solarYmd >= solarShunBaiYmd && solarYmd < solarNiZiYmd) {
            offset = this._p.solar.subtract(solarShunBai) % 9;
          } else if (solarYmd >= solarNiZiYmd && solarYmd < solarShunBaiYmd2){
            offset = 8 - (this._p.solar.subtract(solarNiZi) % 9);
          } else if (solarYmd >= solarShunBaiYmd2) {
            offset = this._p.solar.subtract(solarShunBai2) % 9;
          } else if (solarYmd < solarShunBaiYmd) {
            offset = (8 + solarShunBai.subtract(this._p.solar)) % 9;
          }
          return NineStar.fromIndex(offset);
        },
        getTimeNineStar:function(){
          var solarYmd = this._p.solar.toYmd();
          var asc = false;
          if((solarYmd >= this._getJieQiSolar(I18n.getMessage('jq.dongZhi')).toYmd() && solarYmd < this._getJieQiSolar(I18n.getMessage('jq.xiaZhi')).toYmd()) || solarYmd >= this._getJieQiSolar('DONG_ZHI').toYmd()){
            asc = true;
          }
          var offset = asc ? [0, 3, 6] : [8, 5, 2];
          var start = offset[this.getDayZhiIndex() % 3];
          var timeZhiIndex = this.getTimeZhiIndex();
          var index = asc ? (start + timeZhiIndex) : (start + 9 - timeZhiIndex);
          return NineStar.fromIndex(index % 9);
        },
        getSolar:function(){
          return this._p.solar;
        },
        getJieQiTable:function(){
          this._checkLang();
          return this._p.jieQi;
        },
        getJieQiList:function(){
          return this._p.jieQiList;
        },
        getNextJie:function(wholeDay){
          var conditions = [];
          for(var i=0,j=LunarUtil.JIE_QI_IN_USE.length/2;i<j;i++){
            conditions.push(LunarUtil.JIE_QI_IN_USE[i*2]);
          }
          return this._getNearJieQi(true, conditions, wholeDay);
        },
        getPrevJie:function(wholeDay) {
          var conditions = [];
          for (var i = 0, j = LunarUtil.JIE_QI_IN_USE.length / 2; i < j; i++) {
            conditions.push(LunarUtil.JIE_QI_IN_USE[i * 2]);
          }
          return this._getNearJieQi(false, conditions, wholeDay);
        },
        getNextQi:function(wholeDay) {
          var conditions = [];
          for (var i = 0, j = LunarUtil.JIE_QI_IN_USE.length / 2; i < j; i++) {
            conditions.push(LunarUtil.JIE_QI_IN_USE[i * 2 + 1]);
          }
          return this._getNearJieQi(true, conditions, wholeDay);
        },
        getPrevQi:function(wholeDay) {
          var conditions = [];
          for (var i = 0, j = LunarUtil.JIE_QI_IN_USE.length / 2; i < j; i++) {
            conditions.push(LunarUtil.JIE_QI_IN_USE[i * 2 + 1]);
          }
          return this._getNearJieQi(false, conditions, wholeDay);
        },
        getNextJieQi:function(wholeDay){return this._getNearJieQi(true, null, wholeDay);},
        getPrevJieQi:function(wholeDay){return this._getNearJieQi(false, null, wholeDay);},
        _buildJieQi:function(name, solar){
          var jie=false;
          var qi=false;
          for(var i=0,j=LunarUtil.JIE_QI.length;i<j;i++){
            if(LunarUtil.JIE_QI[i]===name){
              if(i%2===0){
                qi = true;
              }else{
                jie = true;
              }
              break;
            }
          }
          return {
            _p: {
              name: name,
              solar: solar,
              jie: jie,
              qi: qi
            },
            getName: function(){return this._p.name;},
            getSolar: function(){return this._p.solar;},
            setName: function(name){this._p.name=name;},
            setSolar: function(solar){this._p.solar=solar;},
            isJie: function(){return this._p.jie;},
            isQi: function(){return this._p.qi;},
            toString: function(){return this.getName();}
          };
        },
        _getNearJieQi:function(forward, conditions, wholeDay){
          var name = null;
          var near = null;
          var filters = {};
          var filter = false;
          if(null!=conditions){
            for(var i=0,j=conditions.length;i<j;i++){
              filters[conditions[i]] = true;
              filter = true;
            }
          }
          var today = this._p.solar[wholeDay ? 'toYmd' : 'toYmdHms']();
          for(var key in this._p.jieQi){
            var jq = this._convertJieQi(key);
            if(filter){
              if(!filters[jq]){
                continue;
              }
            }
            var solar = this._getJieQiSolar(key);
            var day = solar[wholeDay ? 'toYmd' : 'toYmdHms']();
            if(forward){
              if(day<=today){
                continue;
              }
              if(null == near || day < near[wholeDay ? 'toYmd' : 'toYmdHms']()){
                name = jq;
                near = solar;
              }
            }else{
              if(day>today){
                continue;
              }
              if(null == near || day > near[wholeDay ? 'toYmd' : 'toYmdHms']()) {
                name = jq;
                near = solar;
              }
            }
          }
          if(null==near){
            return null;
          }
          return this._buildJieQi(name, near);
        },
        getCurrentJieQi:function(){
          for(var key in this._p.jieQi){
            var d = this._getJieQiSolar(key);
            if(d.getYear() === this._p.solar.getYear() && d.getMonth() === this._p.solar.getMonth() && d.getDay() === this._p.solar.getDay()){
              return this._buildJieQi(this._convertJieQi(key), d);
            }
          }
          return null;
        },
        getCurrentJie:function(){
          for(var i=0, j=LunarUtil.JIE_QI_IN_USE.length; i<j; i+=2){
            var key = LunarUtil.JIE_QI_IN_USE[i];
            var d = this._getJieQiSolar(key);
            if(d.getYear() === this._p.solar.getYear() && d.getMonth() === this._p.solar.getMonth() && d.getDay() === this._p.solar.getDay()){
              return this._buildJieQi(this._convertJieQi(key), d);
            }
          }
          return null;
        },
        getCurrentQi:function(){
          for(var i=1, j=LunarUtil.JIE_QI_IN_USE.length; i<j; i+=2){
            var key = LunarUtil.JIE_QI_IN_USE[i];
            var d = this._getJieQiSolar(key);
            if(d.getYear() === this._p.solar.getYear() && d.getMonth() === this._p.solar.getMonth() && d.getDay() === this._p.solar.getDay()){
              return this._buildJieQi(this._convertJieQi(key), d);
            }
          }
          return null;
        },
        getEightChar:function(){
          if(!this._p.eightChar){
            this._p.eightChar=EightChar.fromLunar(this);
          }
          return this._p.eightChar;
        },
        next:function(days){
          return this._p.solar.next(days).getLunar();
        },
        getYearXun:function(){
          return LunarUtil.getXun(this.getYearInGanZhi());
        },
        getMonthXun:function(){
          return LunarUtil.getXun(this.getMonthInGanZhi());
        },
        getDayXun:function(){
          return LunarUtil.getXun(this.getDayInGanZhi());
        },
        getTimeXun:function(){
          return LunarUtil.getXun(this.getTimeInGanZhi());
        },
        getYearXunByLiChun:function(){
          return LunarUtil.getXun(this.getYearInGanZhiByLiChun());
        },
        getYearXunExact:function(){
          return LunarUtil.getXun(this.getYearInGanZhiExact());
        },
        getMonthXunExact:function(){
          return LunarUtil.getXun(this.getMonthInGanZhiExact());
        },
        getDayXunExact:function(){
          return LunarUtil.getXun(this.getDayInGanZhiExact());
        },
        getDayXunExact2:function(){
          return LunarUtil.getXun(this.getDayInGanZhiExact2());
        },
        getYearXunKong:function(){
          return LunarUtil.getXunKong(this.getYearInGanZhi());
        },
        getMonthXunKong:function(){
          return LunarUtil.getXunKong(this.getMonthInGanZhi());
        },
        getDayXunKong:function(){
          return LunarUtil.getXunKong(this.getDayInGanZhi());
        },
        getTimeXunKong:function(){
          return LunarUtil.getXunKong(this.getTimeInGanZhi());
        },
        getYearXunKongByLiChun:function(){
          return LunarUtil.getXunKong(this.getYearInGanZhiByLiChun());
        },
        getYearXunKongExact:function(){
          return LunarUtil.getXunKong(this.getYearInGanZhiExact());
        },
        getMonthXunKongExact:function(){
          return LunarUtil.getXunKong(this.getMonthInGanZhiExact());
        },
        getDayXunKongExact:function(){
          return LunarUtil.getXunKong(this.getDayInGanZhiExact());
        },
        getDayXunKongExact2:function(){
          return LunarUtil.getXunKong(this.getDayInGanZhiExact2());
        },
        toString:function(){
          return this.getYearInChinese()+'年'+this.getMonthInChinese()+'月'+this.getDayInChinese();
        },
        toFullString:function(){
          var s = this.toString();
          s += ' '+this.getYearInGanZhi()+'('+this.getYearShengXiao()+')年';
          s += ' '+this.getMonthInGanZhi()+'('+this.getMonthShengXiao()+')月';
          s += ' '+this.getDayInGanZhi()+'('+this.getDayShengXiao()+')日';
          s += ' '+this.getTimeZhi()+'('+this.getTimeShengXiao()+')时';
          s += ' 纳音['+this.getYearNaYin()+' '+this.getMonthNaYin()+' '+this.getDayNaYin()+' '+this.getTimeNaYin()+']';
          s += ' 星期'+this.getWeekInChinese();
          var festivals = this.getFestivals();
          var i;
          var j;
          for(i=0,j=festivals.length;i<j;i++){
            s += ' ('+festivals[i]+')';
          }
          festivals = this.getOtherFestivals();
          for(i=0,j=festivals.length;i<j;i++){
            s += ' ('+festivals[i]+')';
          }
          var jq = this.getJieQi();
          if(jq.length>0){
            s += ' ['+jq+']';
          }
          s += ' '+this.getGong()+'方'+this.getShou();
          s += ' 星宿['+this.getXiu()+this.getZheng()+this.getAnimal()+']('+this.getXiuLuck()+')';
          s += ' 彭祖百忌['+this.getPengZuGan()+' '+this.getPengZuZhi()+']';
          s += ' 喜神方位['+this.getDayPositionXi()+']('+this.getDayPositionXiDesc()+')';
          s += ' 阳贵神方位['+this.getDayPositionYangGui()+']('+this.getDayPositionYangGuiDesc()+')';
          s += ' 阴贵神方位['+this.getDayPositionYinGui()+']('+this.getDayPositionYinGuiDesc()+')';
          s += ' 福神方位['+this.getDayPositionFu()+']('+this.getDayPositionFuDesc()+')';
          s += ' 财神方位['+this.getDayPositionCai()+']('+this.getDayPositionCaiDesc()+')';
          s += ' 冲['+this.getDayChongDesc()+']';
          s += ' 煞['+this.getDaySha()+']';
          return s;
        },
        _buildNameAndIndex: function(name, index){
          return {
            _p:{
              name: name,
              index: index
            },
            getName: function(){return this._p.name;},
            setName: function(name){this._p.name = name;},
            getIndex: function(){return this._p.index;},
            setIndex: function(index){this._p.index = index;},
            toString: function(){return this.getName();},
            toFullString: function(){return this.getName()+'第'+this.getIndex()+'天';}
          };
        },
        getShuJiu:function(){
          var currentDay = Solar.fromYmd(this._p.solar.getYear(), this._p.solar.getMonth(), this._p.solar.getDay());
          var start = this._getJieQiSolar('DONG_ZHI');
          var startDay = Solar.fromYmd(start.getYear(), start.getMonth(), start.getDay());
          if (currentDay.isBefore(startDay)) {
            start = this._getJieQiSolar(I18n.getMessage('jq.dongZhi'));
            startDay = Solar.fromYmd(start.getYear(), start.getMonth(), start.getDay());
          }
          var endDay = Solar.fromYmd(start.getYear(), start.getMonth(), start.getDay()).next(81);
          if (currentDay.isBefore(startDay) || (!currentDay.isBefore(endDay))) {
            return null;
          }
          var days = currentDay.subtract(startDay);
          return this._buildNameAndIndex(LunarUtil.NUMBER[Math.floor(days / 9) + 1] + '九', days % 9 + 1);
        },
        getFu:function(){
          var currentDay = Solar.fromYmd(this._p.solar.getYear(), this._p.solar.getMonth(), this._p.solar.getDay());
          var xiaZhi = this._getJieQiSolar(I18n.getMessage('jq.xiaZhi'));
          var liQiu = this._getJieQiSolar(I18n.getMessage('jq.liQiu'));
          var startDay = Solar.fromYmd(xiaZhi.getYear(), xiaZhi.getMonth(), xiaZhi.getDay());

          // 第1个庚日
          var add = 6 - xiaZhi.getLunar().getDayGanIndex();
          if (add < 0) {
            add += 10;
          }
          // 第3个庚日，即初伏第1天
          add += 20;
          startDay = startDay.next(add);

          // 初伏以前
          if (currentDay.isBefore(startDay)) {
            return null;
          }

          var days = currentDay.subtract(startDay);
          if (days < 10) {
            return this._buildNameAndIndex('初伏', days + 1);
          }

          // 第4个庚日，中伏第1天
          startDay = startDay.next(10);

          days = currentDay.subtract(startDay);
          if (days < 10) {
            return this._buildNameAndIndex('中伏', days + 1);
          }

          // 第5个庚日，中伏第11天或末伏第1天
          startDay = startDay.next(10);

          var liQiuDay = Solar.fromYmd(liQiu.getYear(),liQiu.getMonth(),liQiu.getDay());

          days = currentDay.subtract(startDay);
          // 末伏
          if (liQiuDay.isAfter(startDay)) {
            // 中伏
            if (days < 10) {
              return this._buildNameAndIndex('中伏', days + 11);
            }
            // 末伏第1天
            startDay = startDay.next(10);
            days = currentDay.subtract(startDay);
          }
          if (days < 10) {
            return this._buildNameAndIndex('末伏', days + 1);
          }
          return null;
        },
        getLiuYao:function(){
          return LunarUtil.LIU_YAO[(Math.abs(this._p.month)+this._p.day-2)%6];
        },
        getWuHou:function(){
          var jieQi = this.getPrevJieQi(true);
          var jq = LunarUtil.find(jieQi.getName(), LunarUtil.JIE_QI);
          var current = Solar.fromYmd(this._p.solar.getYear(),this._p.solar.getMonth(),this._p.solar.getDay());
          var startSolar = jieQi.getSolar();
          var start = Solar.fromYmd(startSolar.getYear(),startSolar.getMonth(),startSolar.getDay());
          var index = Math.floor(current.subtract(start) / 5);
          if (index > 2) {
            index = 2;
          }
          return LunarUtil.WU_HOU[(jq.index * 3 + index) % LunarUtil.WU_HOU.length];
        },
        getHou:function(){
          var jieQi = this.getPrevJieQi(true);
          var days = this._p.solar.subtract(jieQi.getSolar());
          var max = LunarUtil.HOU.length - 1;
          var offset = Math.floor(days / 5);
          if (offset > max) {
            offset = max;
          }
          return jieQi.getName() + ' ' + LunarUtil.HOU[offset];
        },
        getDayLu:function(){
          var gan = LunarUtil.LU[this.getDayGan()];
          var zhi = LunarUtil.LU[this.getDayZhi()];
          var lu = gan + '命互禄';
          if (zhi) {
            lu += ' ' + zhi + '命进禄';
          }
          return lu;
        },
        getTime:function(){
          return LunarTime.fromYmdHms(this._p.year, this._p.month, this._p.day, this._p.hour, this._p.minute, this._p.second);
        },
        getTimes:function(){
          var l = [];
          l.push(LunarTime.fromYmdHms(this._p.year, this._p.month, this._p.day, 0, 0, 0));
          for(var i = 0; i < 12; i++){
            l.push(LunarTime.fromYmdHms(this._p.year, this._p.month, this._p.day, (i+1)*2-1, 0, 0));
          }
          return l;
        },
        getFoto:function(){return Foto.fromLunar(this);},
        getTao:function(){return Tao.fromLunar(this);}
      };
    };
    return {
      fromYmdHms:function(y,m,d,hour,minute,second){return _fromYmdHms(y,m,d,hour,minute,second);},
      fromYmd:function(y,m,d){return _fromYmdHms(y,m,d,0,0,0);},
      fromSolar:function(solar){return _fromSolar(solar);},
      fromDate:function(date){return _fromDate(date);}
    };
  })();
  var SolarWeek = (function(){
    var _fromDate = function(date,start){
      var solar = Solar.fromDate(date);
      return _fromYmd(solar.getYear(),solar.getMonth(), solar.getDay(), start);
    };
    var _fromYmd = function(y,m,d,start){
      var oy = y;
      var om = m;
      var od = d;
      y *= 1;
      if(isNaN(y)){
        throw new Error('wrong solar year '+oy);
      }
      m *= 1;
      if(isNaN(m)){
        throw new Error('wrong solar month '+om);
      }
      d *= 1;
      if(isNaN(d)){
        throw new Error('wrong solar day '+od);
      }
      start *= 1;
      if(isNaN(start)){
        start = 0;
      }
      return {
        _p:{
          year:y,
          month:m,
          day:d,
          start:start
        },
        getYear:function(){
          return this._p.year;
        },
        getMonth:function(){
          return this._p.month;
        },
        getDay:function(){
          return this._p.day;
        },
        getStart:function(){
          return this._p.start;
        },
        /**
         * 获取当前日期是在当月第几周
         * @return number 周序号，从1开始
         */
        getIndex:function(){
          var offset = Solar.fromYmd(this._p.year,this._p.month,1).getWeek() - this._p.start;
          if(offset < 0) {
            offset += 7;
          }
          return Math.ceil((this._p.day + offset)/7);
        },
        /**
         * 获取当前日期是在当年第几周
         * @return number 周序号，从1开始
         */
        getIndexInYear:function(){
          var offset = Solar.fromYmd(this._p.year,1,1).getWeek() - this._p.start;
          if(offset < 0) {
            offset += 7;
          }
          return Math.ceil((SolarUtil.getDaysInYear(this._p.year, this._p.month, this._p.day) + offset)/7);
        },
        /**
         * 周推移
         * @param weeks 推移的周数，负数为倒推
         * @param separateMonth 是否按月单独计算
         * @return object 推移后的阳历周
         */
        next: function (weeks, separateMonth) {
          var ow = weeks;
          weeks *= 1;
          if(isNaN(weeks)){
            throw new Error('wrong weeks ' + ow);
          }
          var start = this._p.start;
          if (0 === weeks) {
            return _fromYmd(this._p.year, this._p.month, this._p.day, start);
          }
          var solar = Solar.fromYmd(this._p.year, this._p.month, this._p.day);
          if (separateMonth) {
            var n = weeks;
            var week = _fromYmd(this._p.year, this._p.month, this._p.day, start);
            var month = this._p.month;
            var plus = n > 0;
            while (0 !== n) {
              solar = solar.next(plus ? 7 : -7);
              week = _fromYmd(solar.getYear(), solar.getMonth(), solar.getDay(), start);
              var weekMonth = week.getMonth();
              if (month !== weekMonth) {
                var index = week.getIndex();
                if (plus) {
                  if (1 === index) {
                    var firstDay = week.getFirstDay();
                    week = _fromYmd(firstDay.getYear(), firstDay.getMonth(), firstDay.getDay(), start);
                    weekMonth = week.getMonth();
                  } else {
                    solar = Solar.fromYmd(week.getYear(), week.getMonth(), 1);
                    week = _fromYmd(solar.getYear(), solar.getMonth(), solar.getDay(), start);
                  }
                } else {
                  var size = SolarUtil.getWeeksOfMonth(week.getYear(), week.getMonth(), start);
                  if (size === index) {
                    var lastDay = week.getFirstDay().next(6);
                    week = _fromYmd(lastDay.getYear(), lastDay.getMonth(), lastDay.getDay(), start);
                    weekMonth = week.getMonth();
                  } else {
                    solar = Solar.fromYmd(week.getYear(), week.getMonth(), SolarUtil.getDaysOfMonth(week.getYear(), week.getMonth()));
                    week = _fromYmd(solar.getYear(), solar.getMonth(), solar.getDay(), start);
                  }
                }
                month = weekMonth;
              }
              n -= plus ? 1 : -1;
            }
            return week;
          } else {
            solar = solar.next(weeks * 7);
            return _fromYmd(solar.getYear(), solar.getMonth(), solar.getDay(), start);
          }
        },
        /**
         * 获取本周第一天的阳历日期（可能跨月）
         * @return object 本周第一天的阳历日期
         */
        getFirstDay:function(){
          var solar = Solar.fromYmd(this._p.year, this._p.month, this._p.day);
          var prev = solar.getWeek() - this._p.start;
          if(prev < 0){
            prev += 7;
          }
          return solar.next(-prev);
        },
        /**
         * 获取本周第一天的阳历日期（仅限当月）
         * @return object 本周第一天的阳历日期
         */
        getFirstDayInMonth:function(){
          var index = 0;
          var days = this.getDays();
          for(var i = 0;i<days.length;i++){
            if(this._p.month===days[i].getMonth()){
              index = i;
              break;
            }
          }
          return days[index];
        },
        /**
         * 获取本周的阳历日期列表（可能跨月）
         * @return Array 本周的阳历日期列表
         */
        getDays:function(){
          var firstDay = this.getFirstDay();
          var l = [];
          l.push(firstDay);
          for(var i = 1;i<7;i++){
            l.push(firstDay.next(i));
          }
          return l;
        },
        /**
         * 获取本周的阳历日期列表（仅限当月）
         * @return Array 本周的阳历日期列表（仅限当月）
         */
        getDaysInMonth:function(){
          var days = this.getDays();
          var l = [];
          for(var i = 0;i<days.length;i++){
            var day = days[i];
            if(this._p.month!==day.getMonth()){
              continue;
            }
            l.push(day);
          }
          return l;
        },
        toString:function(){
          return this.getYear()+'.'+this.getMonth()+'.'+this.getIndex();
        },
        toFullString:function(){
          return this.getYear()+'年'+this.getMonth()+'月第'+this.getIndex()+'周';
        }
      };
    };
    return {
      /**
       * 指定年月日生成当天所在的阳历周
       * @param y 年份
       * @param m 月份
       * @param d 日期
       * @param start 星期几作为一周的开始，1234560分别代表星期一至星期天
       * @return object 阳历周
       */
      fromYmd:function(y,m,d,start){return _fromYmd(y,m,d,start);},
      /**
       * 指定日期生成当天所在的阳历周
       * @param date 日期
       * @param start 星期几作为一周的开始，1234560分别代表星期一至星期天
       * @return object 阳历周
       */
      fromDate:function(date,start){return _fromDate(date,start);}
    };
  })();
  var SolarMonth = (function(){
    var _fromDate = function(date){
      var solar = Solar.fromDate(date);
      return _fromYm(solar.getYear(),solar.getMonth());
    };
    var _fromYm = function(y,m){
      var oy = y;
      var om = m;
      y *= 1;
      if(isNaN(y)){
        throw new Error('wrong solar year '+oy);
      }
      m *= 1;
      if(isNaN(m)){
        throw new Error('wrong solar month '+om);
      }
      return {
        _p:{
          year:y,
          month:m
        },
        getYear:function(){
          return this._p.year;
        },
        getMonth:function(){
          return this._p.month;
        },
        next:function(months){
          var om = months;
          months *= 1;
          if(isNaN(months)){
            throw new Error('wrong months ' + om);
          }
          var n = months < 0 ? -1 : 1;
          var m = Math.abs(months);
          var y = this._p.year + Math.floor(m / 12) * n;
          m = this._p.month + m % 12 * n;
          if (m > 12) {
            m -= 12;
            y++;
          } else if (m < 1) {
            m += 12;
            y--;
          }
          return _fromYm(y, m);
        },
        getDays:function(){
          var l = [];
          var d = Solar.fromYmd(this._p.year,this._p.month,1);
          l.push(d);
          var days = SolarUtil.getDaysOfMonth(this._p.year,this._p.month);
          for(var i = 1;i<days;i++){
            l.push(d.next(i));
          }
          return l;
        },
        getWeeks:function(start){
          start *= 1;
          if(isNaN(start)){
            start = 0;
          }
          var l = [];
          var week = SolarWeek.fromYmd(this._p.year, this._p.month, 1, start);
          while (true) {
            l.push(week);
            week = week.next(1, false);
            var firstDay = week.getFirstDay();
            if (firstDay.getYear() > this._p.year || firstDay.getMonth() > this._p.month) {
              break;
            }
          }
          return l;
        },
        toString:function(){
          return this.getYear()+'-'+this.getMonth();
        },
        toFullString:function(){
          return this.getYear()+'年'+this.getMonth()+'月';
        }
      };
    };
    return {
      fromYm:function(y,m){return _fromYm(y,m);},
      fromDate:function(date){return _fromDate(date);}
    };
  })();
  var SolarSeason = (function(){
    var _fromDate = function(date){
      var solar = Solar.fromDate(date);
      return _fromYm(solar.getYear(),solar.getMonth());
    };
    var _fromYm = function(y,m){
      var oy = y;
      var om = m;
      y *= 1;
      if(isNaN(y)){
        throw new Error('wrong solar year '+oy);
      }
      m *= 1;
      if(isNaN(m)){
        throw new Error('wrong solar month '+om);
      }
      return {
        _p:{
          year:y,
          month:m
        },
        getYear:function(){
          return this._p.year;
        },
        getMonth:function(){
          return this._p.month;
        },
        /**
         * 获取当月是第几季度
         * @return number 季度序号，从1开始
         */
        getIndex:function(){
          return Math.ceil(this._p.month/3);
        },
        /**
         * 季度推移
         * @param seasons 推移的季度数，负数为倒推
         * @return object 推移后的季度
         */
        next:function(seasons){
          var os = seasons;
          seasons *= 1;
          if(isNaN(seasons)){
            throw new Error('wrong seasons ' + os);
          }
          var month = SolarMonth.fromYm(this._p.year, this._p.month).next(3 * seasons);
          return _fromYm(month.getYear(), month.getMonth());
        },
        /**
         * 获取本季度的月份
         * @return Array 本季度的月份列表
         */
        getMonths:function(){
          var l = [];
          var index = this.getIndex()-1;
          for(var i=0;i<3;i++){
            l.push(SolarMonth.fromYm(this._p.year,3*index+i+1));
          }
          return l;
        },
        toString:function(){
          return this.getYear()+'.'+this.getIndex();
        },
        toFullString:function(){
          return this.getYear()+'年'+this.getIndex()+'季度';
        }
      };
    };
    return {
      fromYm:function(y,m){return _fromYm(y,m);},
      fromDate:function(date){return _fromDate(date);}
    };
  })();
  var SolarHalfYear = (function(){
    var _fromDate = function(date){
      var solar = Solar.fromDate(date);
      return _fromYm(solar.getYear(),solar.getMonth());
    };
    var _fromYm = function(y,m){
      var oy = y;
      var om = m;
      y *= 1;
      if(isNaN(y)){
        throw new Error('wrong solar year '+oy);
      }
      m *= 1;
      if(isNaN(m)){
        throw new Error('wrong solar month '+om);
      }
      return {
        _p:{
          year:y,
          month:m
        },
        getYear:function(){
          return this._p.year;
        },
        getMonth:function(){
          return this._p.month;
        },
        /**
         * 获取当月是第几半年
         * @return number 半年序号，从1开始
         */
        getIndex:function(){
          return Math.ceil(this._p.month/6);
        },
        /**
         * 半年推移
         * @param halfYears 推移的半年数，负数为倒推
         * @return object 推移后的半年
         */
        next:function(halfYears){
          var oh = halfYears;
          halfYears *= 1;
          if(isNaN(halfYears)){
            throw new Error('wong halfYears ' + oh);
          }
          var month = SolarMonth.fromYm(this._p.year, this._p.month).next(6 * halfYears);
          return _fromYm(month.getYear(), month.getMonth());
        },
        /**
         * 获取本半年的月份
         * @return Array 本半年的月份列表
         */
        getMonths:function(){
          var l = [];
          var index = this.getIndex()-1;
          for(var i=0;i<6;i++){
            l.push(SolarMonth.fromYm(this._p.year,6*index+i+1));
          }
          return l;
        },
        toString:function(){
          return this.getYear()+'.'+this.getIndex();
        },
        toFullString:function(){
          return this.getYear()+'年'+['上','下'][this.getIndex()-1]+'半年';
        }
      };
    };
    return {
      fromYm:function(y,m){return _fromYm(y,m);},
      fromDate:function(date){return _fromDate(date);}
    };
  })();
  var SolarYear = (function(){
    var _fromDate = function(date){
      return _fromYear(Solar.fromDate(date).getYear());
    };
    var _fromYear = function(y){
      var oy = y;
      y *= 1;
      if(isNaN(y)){
        throw new Error('wrong solar year '+oy);
      }
      return {
        _p:{
          year:y
        },
        getYear:function(){
          return this._p.year;
        },
        next:function(years){
          var oy = years;
          years *= 1;
          if(isNaN(years)){
            throw new Error('wrong years ' + oy);
          }
          return _fromYear(this._p.year + years);
        },
        getMonths:function(){
          var l = [];
          var m = SolarMonth.fromYm(this._p.year,1);
          l.push(m);
          for(var i = 1;i<12;i++){
            l.push(m.next(i));
          }
          return l;
        },
        toString:function(){
          return this.getYear()+'';
        },
        toFullString:function(){
          return this.getYear()+'年';
        }
      };
    };
    return {
      fromYear:function(y){return _fromYear(y);},
      fromDate:function(date){return _fromDate(date);}
    };
  })();
  var LunarYear = (function(){
    var _YUAN = ['下','上','中'];
    var _YUN = ['七','八','九','一','二','三','四','五','六'];
    var _LEAP_11 = [75, 94, 170, 265, 322, 398, 469, 553, 583, 610, 678, 735, 754, 773, 849, 887, 936, 1050, 1069, 1126, 1145, 1164, 1183, 1259, 1278, 1308, 1373, 1403, 1441, 1460, 1498, 1555, 1593, 1612, 1631, 1642, 2033, 2128, 2147, 2242, 2614, 2728, 2910, 3062, 3244, 3339, 3616, 3711, 3730, 3825, 4007, 4159, 4197, 4322, 4341, 4379, 4417, 4531, 4599, 4694, 4713, 4789, 4808, 4971, 5085, 5104, 5161, 5180, 5199, 5294, 5305, 5476, 5677, 5696, 5772, 5791, 5848, 5886, 6049, 6068, 6144, 6163, 6258, 6402, 6440, 6497, 6516, 6630, 6641, 6660, 6679, 6736, 6774, 6850, 6869, 6899, 6918, 6994, 7013, 7032, 7051, 7070, 7089, 7108, 7127, 7146, 7222, 7271, 7290, 7309, 7366, 7385, 7404, 7442, 7461, 7480, 7491, 7499, 7594, 7624, 7643, 7662, 7681, 7719, 7738, 7814, 7863, 7882, 7901, 7939, 7958, 7977, 7996, 8034, 8053, 8072, 8091, 8121, 8159, 8186, 8216, 8235, 8254, 8273, 8311, 8330, 8341, 8349, 8368, 8444, 8463, 8474, 8493, 8531, 8569, 8588, 8626, 8664, 8683, 8694, 8702, 8713, 8721, 8751, 8789, 8808, 8816, 8827, 8846, 8884, 8903, 8922, 8941, 8971, 9036, 9066, 9085, 9104, 9123, 9142, 9161, 9180, 9199, 9218, 9256, 9294, 9313, 9324, 9343, 9362, 9381, 9419, 9438, 9476, 9514, 9533, 9544, 9552, 9563, 9571, 9582, 9601, 9639, 9658, 9666, 9677, 9696, 9734, 9753, 9772, 9791, 9802, 9821, 9886, 9897, 9916, 9935, 9954, 9973, 9992];
    var _LEAP_12 = [37, 56, 113, 132, 151, 189, 208, 227, 246, 284, 303, 341, 360, 379, 417, 436, 458, 477, 496, 515, 534, 572, 591, 629, 648, 667, 697, 716, 792, 811, 830, 868, 906, 925, 944, 963, 982, 1001, 1020, 1039, 1058, 1088, 1153, 1202, 1221, 1240, 1297, 1335, 1392, 1411, 1422, 1430, 1517, 1525, 1536, 1574, 3358, 3472, 3806, 3988, 4751, 4941, 5066, 5123, 5275, 5343, 5438, 5457, 5495, 5533, 5552, 5715, 5810, 5829, 5905, 5924, 6421, 6535, 6793, 6812, 6888, 6907, 7002, 7184, 7260, 7279, 7374, 7556, 7746, 7757, 7776, 7833, 7852, 7871, 7966, 8015, 8110, 8129, 8148, 8224, 8243, 8338, 8406, 8425, 8482, 8501, 8520, 8558, 8596, 8607, 8615, 8645, 8740, 8778, 8835, 8865, 8930, 8960, 8979, 8998, 9017, 9055, 9074, 9093, 9112, 9150, 9188, 9237, 9275, 9332, 9351, 9370, 9408, 9427, 9446, 9457, 9465, 9495, 9560, 9590, 9628, 9647, 9685, 9715, 9742, 9780, 9810, 9818, 9829, 9848, 9867, 9905, 9924, 9943, 9962, 10000];
    var _CACHE_YEAR = null;
    var _YMC = [11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    var _inLeap = function(arr, n) {
      for (var i = 0, j = arr.length; i < j; i++) {
        if (arr[i] === n) {
          return true;
        }
      }
      return false;
    };
    var _fromYear = function(lunarYear){
      var oy = lunarYear;
      lunarYear *= 1;
      if(isNaN(lunarYear)){
        throw new Error('wrong lunar year '+oy);
      }
      var _y = (function(){
        var offset = lunarYear - 4;
        var yearGanIndex = offset % 10;
        var yearZhiIndex = offset % 12;
        if (yearGanIndex < 0) {
          yearGanIndex += 10;
        }
        if (yearZhiIndex < 0) {
          yearZhiIndex += 12;
        }
        return {
          ganIndex: yearGanIndex,
          zhiIndex: yearZhiIndex
        }
      })();
      return {
        _p: {
          year: lunarYear,
          ganIndex: _y.ganIndex,
          zhiIndex: _y.zhiIndex,
          months: [],
          jieQiJulianDays: []
        },
        getYear:function(){return this._p.year;},
        getGanIndex:function(){return this._p.ganIndex;},
        getZhiIndex:function(){return this._p.zhiIndex;},
        getGan:function(){return LunarUtil.GAN[this._p.ganIndex+1];},
        getZhi:function(){return LunarUtil.ZHI[this._p.zhiIndex+1];},
        getGanZhi:function(){return this.getGan()+this.getZhi();},
        getJieQiJulianDays:function(){return this._p.jieQiJulianDays;},
        getDayCount:function(){
          var n = 0;
          for (var i = 0, j = this._p.months.length; i < j; i++) {
            var m = this._p.months[i];
            if (m.getYear() === this._p.year) {
              n += m.getDayCount();
            }
          }
          return n;
        },
        getMonthsInYear:function(){
          var l = [];
          for (var i = 0, j = this._p.months.length; i < j; i++) {
            var m = this._p.months[i];
            if (m.getYear() === this._p.year) {
              l.push(m);
            }
          }
          return l;
        },
        getMonths:function(){return this._p.months;},
        getMonth:function(lunarMonth){
          var om = lunarMonth;
          lunarMonth *= 1;
          if(isNaN(lunarMonth)){
            throw new Error('wrong lunarMonth ' + om);
          }
          for (var i = 0, j = this._p.months.length; i < j; i++) {
            var m = this._p.months[i];
            if (m.getYear() === this._p.year && m.getMonth() === lunarMonth) {
              return m;
            }
          }
          return null;
        },
        getLeapMonth:function(){
          for (var i = 0, j = this._p.months.length; i < j; i++) {
            var m = this._p.months[i];
            if (m.getYear() === this._p.year && m.isLeap()) {
              return Math.abs(m.getMonth());
            }
          }
          return 0;
        },
        _getZaoByGan:function(index, name){
          var offset = index - Solar.fromJulianDay(this.getMonth(1).getFirstJulianDay()).getLunar().getDayGanIndex();
          if (offset < 0) {
            offset += 10;
          }
          return name.replace('几', LunarUtil.NUMBER[offset+1]);
        },
        _getZaoByZhi:function(index, name){
          var offset = index - Solar.fromJulianDay(this.getMonth(1).getFirstJulianDay()).getLunar().getDayZhiIndex();
          if (offset < 0) {
            offset += 12;
          }
          return name.replace('几', LunarUtil.NUMBER[offset+1]);
        },
        getTouLiang:function(){
          return this._getZaoByZhi(0, '几鼠偷粮');
        },
        getCaoZi:function(){
          return this._getZaoByZhi(0, '草子几分');
        },
        getGengTian:function(){
          return this._getZaoByZhi(1, '几牛耕田');
        },
        getHuaShou:function(){
          return this._getZaoByZhi(3, '花收几分');
        },
        getZhiShui:function(){
          return this._getZaoByZhi(4, '几龙治水');
        },
        getTuoGu:function(){
          return this._getZaoByZhi(6, '几马驮谷');
        },
        getQiangMi:function(){
          return this._getZaoByZhi(9, '几鸡抢米');
        },
        getKanCan:function(){
          return this._getZaoByZhi(9, '几姑看蚕');
        },
        getGongZhu:function(){
          return this._getZaoByZhi(11, '几屠共猪');
        },
        getJiaTian:function(){
          return this._getZaoByGan(0, '甲田几分');
        },
        getFenBing:function(){
          return this._getZaoByGan(2, '几人分饼');
        },
        getDeJin:function(){
          return this._getZaoByGan(7, '几日得金');
        },
        getRenBing:function(){
          return this._getZaoByGan(2, this._getZaoByZhi(2, '几人几丙'));
        },
        getRenChu:function(){
          return this._getZaoByGan(3, this._getZaoByZhi(2, '几人几锄'));
        },
        getYuan:function(){
          return _YUAN[Math.floor((this._p.year+2696)/60)%3]+'元';
        },
        getYun:function(){
          return _YUN[Math.floor((this._p.year+2696)/20)%9]+'运';
        },
        getNineStar:function(){
          var index = LunarUtil.getJiaZiIndex(this.getGanZhi()) + 1;
          var yuan = Math.floor((this._p.year + 2696) / 60) % 3;
          var offset = (62 + yuan * 3 - index) % 9;
          if(0 === offset){
            offset = 9;
          }
          return NineStar.fromIndex(offset - 1);
        },
        getPositionXi:function(){
          return LunarUtil.POSITION_XI[this._p.ganIndex+1];
        },
        getPositionXiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getPositionXi()];
        },
        getPositionYangGui:function(){
          return LunarUtil.POSITION_YANG_GUI[this._p.ganIndex+1];
        },
        getPositionYangGuiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getPositionYangGui()];
        },
        getPositionYinGui:function(){
          return LunarUtil.POSITION_YIN_GUI[this._p.ganIndex+1];
        },
        getPositionYinGuiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getPositionYinGui()];
        },
        getPositionFu:function(sect){
          return (1===sect?LunarUtil.POSITION_FU:LunarUtil.POSITION_FU_2)[this._p.ganIndex+1];
        },
        getPositionFuDesc:function(sect){
          return LunarUtil.POSITION_DESC[this.getPositionFu(sect)];
        },
        getPositionCai:function(){
          return LunarUtil.POSITION_CAI[this._p.ganIndex+1];
        },
        getPositionCaiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getPositionCai()];
        },
        getPositionTaiSui:function(){
          return LunarUtil.POSITION_TAI_SUI_YEAR[this._p.zhiIndex];
        },
        getPositionTaiSuiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getPositionTaiSui()];
        },
        toString:function(){
          return this.getYear()+'';
        },
        toFullString:function(){
          return this.getYear()+'年';
        },
        next:function(years){
          var oy = years;
          years *= 1;
          if(isNaN(years)){
            throw new Error('wrong years ' + oy);
          }
          return LunarYear.fromYear(this._p.year + years);
        },
        _compute:function(){
          this._p.months = [];
          this._p.jieQiJulianDays = [];
          // 节气
          var jq = [];
          // 合朔，即每月初一
          var hs = [];
          // 每月天数，长度15
          var dayCounts = [];
          var months = [];
          var i;
          var j;
          var currentYear = this._p.year;
          var jd = Math.floor((currentYear - 2000) * 365.2422 + 180);
          // 355是2000.12冬至，得到较靠近jd的冬至估计值
          var w = Math.floor((jd - 355 + 183) / 365.2422) * 365.2422 + 355;
          if (ShouXingUtil.calcQi(w) > jd) {
            w -= 365.2422;
          }
          // 25个节气时刻(北京时间)，从冬至开始到下一个冬至以后
          for (i = 0; i < 26; i++) {
            jq.push(ShouXingUtil.calcQi(w + 15.2184 * i));
          }
          for (i = 0, j = LunarUtil.JIE_QI_IN_USE.length; i < j; i++) {
            if (i === 0) {
              jd = ShouXingUtil.qiAccurate2(jq[0] - 15.2184);
            } else if (i <= 26) {
              jd = ShouXingUtil.qiAccurate2(jq[i - 1]);
            } else {
              jd = ShouXingUtil.qiAccurate2(jq[25] + 15.2184 * (i - 26));
            }
            this._p.jieQiJulianDays.push(jd + Solar.J2000);
          }

          // 冬至前的初一，今年首朔的日月黄经差w
          w = ShouXingUtil.calcShuo(jq[0]);
          if (w > jq[0]) {
            w -= 29.53;
          }
          // 递推每月初一
          for (i = 0; i < 16; i++) {
            hs.push(ShouXingUtil.calcShuo(w + 29.5306 * i));
          }
          // 每月
          for (i = 0; i < 15; i++) {
            dayCounts.push(Math.floor(hs[i + 1] - hs[i]));
            months.push(i);
          }

          var prevYear = currentYear - 1;
          var leapIndex = 16;
          if (_inLeap(_LEAP_11, currentYear)) {
            leapIndex = 13;
          } else if (_inLeap(_LEAP_12, currentYear)) {
            leapIndex = 14;
          } else if (hs[13] <= jq[24]) {
            i = 1;
            while (hs[i + 1] > jq[2 * i] && i < 13) {
              i++;
            }
            leapIndex = i;
          }
          for (j = leapIndex; j < 15; j++) {
            months[j] -= 1;
          }
          var fm = -1;
          var index = -1;
          var y = prevYear;
          for (i = 0; i < 15; i++) {
            var dm = hs[i] + Solar.J2000;
            var v2 = months[i];
            var mc = _YMC[v2 % 12];
            if (1724360 <= dm && dm < 1729794) {
              mc = _YMC[(v2 + 1) % 12];
            } else if (1807724 <= dm && dm < 1808699) {
              mc = _YMC[(v2 + 1) % 12];
            } else if (dm === 1729794 || dm === 1808699) {
              mc = 12;
            }
            if (fm === -1) {
              fm = mc;
              index = mc;
            }
            if (mc < fm) {
              y += 1;
              index = 1;
            }
            fm = mc;
            if (i === leapIndex) {
              mc = -mc;
            } else if (dm === 1729794 || dm === 1808699) {
              mc = -11;
            }
            this._p.months.push(LunarMonth._(y, mc, dayCounts[i], hs[i] + Solar.J2000, index));
            index++;
          }
          return this;
        }
      }._compute();
    };
    var _fromCachedYear = function(lunarYear) {
      var y;
      if (!_CACHE_YEAR || _CACHE_YEAR.getYear() !== lunarYear) {
        y = _fromYear(lunarYear);
        _CACHE_YEAR = y;
      } else {
        y = _CACHE_YEAR;
      }
      return y;
    };
    return {
      fromYear:function(lunarYear){return _fromCachedYear(lunarYear);}
    };
  })();
  var LunarMonth = (function(){
    var _fromYm = function(lunarYear,lunarMonth){
      var oy = lunarYear;
      var om = lunarMonth;
      lunarYear *= 1;
      if(isNaN(lunarYear)){
        throw new Error('wrong lunar year '+oy);
      }
      lunarMonth *= 1;
      if(isNaN(lunarMonth)){
        throw new Error('wrong lunar month '+om);
      }
      return LunarYear.fromYear(lunarYear).getMonth(lunarMonth);
    };
    var _new = function(lunarYear, lunarMonth, dayCount, firstJulianDay, index){
      return {
        _p: {
          year: lunarYear,
          month: lunarMonth,
          dayCount: dayCount,
          firstJulianDay: firstJulianDay,
          index: index,
          zhiIndex: (Math.abs(lunarMonth) - 1 + LunarUtil.BASE_MONTH_ZHI_INDEX) % 12
        },
        getIndex:function(){return this._p.index;},
        getGanIndex:function(){
          var offset = (LunarYear.fromYear(this._p.year).getGanIndex() + 1) % 5 * 2;
          return (Math.abs(this._p.month) - 1 + offset) % 10;
        },
        getZhiIndex:function(){return this._p.zhiIndex;},
        getGan:function(){return LunarUtil.GAN[this.getGanIndex() + 1];},
        getZhi:function(){return LunarUtil.ZHI[this._p.zhiIndex + 1];},
        getGanZhi:function(){return this.getGan() + this.getZhi();},
        getYear:function(){return this._p.year;},
        getMonth:function(){return this._p.month;},
        getDayCount:function(){return this._p.dayCount;},
        getFirstJulianDay:function(){return this._p.firstJulianDay;},
        isLeap:function(){return this._p.month<0;},
        getPositionXi:function(){
          return LunarUtil.POSITION_XI[this.getGanIndex() + 1];
        },
        getPositionXiDesc:function(){
          return LunarUtil.POSITION_DESC.get(this.getPositionXi());
        },
        getPositionYangGui:function(){
          return LunarUtil.POSITION_YANG_GUI[this.getGanIndex() + 1];
        },
        getPositionYangGuiDesc:function(){
          return LunarUtil.POSITION_DESC.get(this.getPositionYangGui());
        },
        getPositionYinGui:function(){
          return LunarUtil.POSITION_YIN_GUI[this.getGanIndex() + 1];
        },
        getPositionYinGuiDesc:function(){
          return LunarUtil.POSITION_DESC.get(this.getPositionYinGui());
        },
        getPositionFu:function(sect){
          return (1 === sect ? LunarUtil.POSITION_FU : LunarUtil.POSITION_FU_2)[this.getGanIndex() + 1];
        },
        getPositionFuDesc:function(sect){
          return LunarUtil.POSITION_DESC.get(this.getPositionFu(sect));
        },
        getPositionCai:function(){
          return LunarUtil.POSITION_CAI[this.getGanIndex() + 1];
        },
        getPositionCaiDesc:function(){
          return LunarUtil.POSITION_DESC.get(this.getPositionCai());
        },
        getPositionTaiSui:function(){
          var p;
          var m = Math.abs(this._p.month);
          switch(m) {
            case 1:
            case 5:
            case 9:
              p = '艮';
              break;
            case 3:
            case 7:
            case 11:
              p = '坤';
              break;
            case 4:
            case 8:
            case 12:
              p = '巽';
              break;
            default:
              p = LunarUtil.POSITION_GAN[Solar.fromJulianDay(this.getFirstJulianDay()).getLunar().getMonthGanIndex()];
          }
          return p;
        },
        getPositionTaiSuiDesc:function(){
          return LunarUtil.POSITION_DESC[this.getPositionTaiSui()];
        },
        getNineStar:function(){
          var index = LunarYear.fromYear(this._p.year).getZhiIndex() % 3;
          var m = this._p.month;
          if (m < 0) {
            m = -m;
          }
          var monthZhiIndex = (13 + m) % 12;
          var n = 27 - (index * 3);
          if (monthZhiIndex < LunarUtil.BASE_MONTH_ZHI_INDEX) {
            n -= 3;
          }
          var offset = (n - monthZhiIndex) % 9;
          return NineStar.fromIndex(offset);
        },
        next:function(n){
          var on = n;
          n *= 1;
          if(isNaN(n)){
            throw new Error('wrong days ' + on);
          }
          if (0 === n) {
            return LunarMonth.fromYm(this._p.year, this._p.month);
          } else {
            var rest = Math.abs(n);
            var ny = this._p.year;
            var iy = ny;
            var im = this._p.month;
            var index = 0;
            var months = LunarYear.fromYear(ny).getMonths();
            var i;
            var m;
            var size;
            if (n > 0) {
              while (true) {
                size = months.length;
                for (i = 0; i < size; i++) {
                  m = months[i];
                  if (m.getYear() === iy && m.getMonth() === im) {
                    index = i;
                    break;
                  }
                }
                var more = size - index - 1;
                if (rest < more) {
                  break;
                }
                rest -= more;
                var lastMonth = months[size - 1];
                iy = lastMonth.getYear();
                im = lastMonth.getMonth();
                ny++;
                months = LunarYear.fromYear(ny).getMonths();
              }
              return months[index + rest];
            } else {
              while (true) {
                size = months.length;
                for (i = 0; i < size; i++) {
                  m = months[i];
                  if (m.getYear() === iy && m.getMonth() === im) {
                    index = i;
                    break;
                  }
                }
                if (rest <= index) {
                  break;
                }
                rest -= index;
                var firstMonth = months[0];
                iy = firstMonth.getYear();
                im = firstMonth.getMonth();
                ny--;
                months = LunarYear.fromYear(ny).getMonths();
              }
              return months[index - rest];
            }
          }
        },
        toString:function(){return this.getYear()+'年'+(this.isLeap()?'闰':'')+LunarUtil.MONTH[Math.abs(this.getMonth())]+'月('+this.getDayCount()+')天';}
      };
    };
    return {
      fromYm:function(lunarYear,lunarMonth){return _fromYm(lunarYear,lunarMonth);},
      _:function(lunarYear, lunarMonth, dayCount, firstJulianDay, index){return _new(lunarYear, lunarMonth, dayCount, firstJulianDay, index);}
    };
  })();
  var ShouXingUtil = (function(){
    var _decode = function(s) {
      var o = '0000000000';
      var o2 = o + o;
      s = s.replace(/J/g, '00');
      s = s.replace(/I/g, '000');
      s = s.replace(/H/g, '0000');
      s = s.replace(/G/g, '00000');
      s = s.replace(/t/g, '02');
      s = s.replace(/s/g, '002');
      s = s.replace(/r/g, '0002');
      s = s.replace(/q/g, '00002');
      s = s.replace(/p/g, '000002');
      s = s.replace(/o/g, '0000002');
      s = s.replace(/n/g, '00000002');
      s = s.replace(/m/g, '000000002');
      s = s.replace(/l/g, '0000000002');
      s = s.replace(/k/g, '01');
      s = s.replace(/j/g, '0101');
      s = s.replace(/i/g, '001');
      s = s.replace(/h/g, '001001');
      s = s.replace(/g/g, '0001');
      s = s.replace(/f/g, '00001');
      s = s.replace(/e/g, '000001');
      s = s.replace(/d/g, '0000001');
      s = s.replace(/c/g, '00000001');
      s = s.replace(/b/g, '000000001');
      s = s.replace(/a/g, '0000000001');
      s = s.replace(/A/g, o2 + o2 + o2);
      s = s.replace(/B/g, o2 + o2 + o);
      s = s.replace(/C/g, o2 + o2);
      s = s.replace(/D/g, o2 + o);
      s = s.replace(/E/g, o2);
      s = s.replace(/F/g, o);
      return s;
    };
    return {
      PI_2: 2*Math.PI,
      ONE_THIRD: 1.0/3,
      SECOND_PER_DAY: 86400,
      SECOND_PER_RAD: 648000 / Math.PI,
      NUT_B:[
        2.1824, -33.75705, 36e-6, -1720, 920,
        3.5069, 1256.66393, 11e-6, -132, 57,
        1.3375, 16799.4182, -51e-6, -23, 10,
        4.3649, -67.5141, 72e-6, 21, -9,
        0.04, -628.302, 0, -14, 0,
        2.36, 8328.691, 0, 7, 0,
        3.46, 1884.966, 0, -5, 2,
        5.44, 16833.175, 0, -4, 2,
        3.69, 25128.110, 0, -3, 0,
        3.55, 628.362, 0, 2, 0
      ],
      DT_AT:[
        -4000, 108371.7, -13036.80, 392.000, 0.0000,
        -500, 17201.0, -627.82, 16.170, -0.3413,
        -150, 12200.6, -346.41, 5.403, -0.1593,
        150, 9113.8, -328.13, -1.647, 0.0377,
        500, 5707.5, -391.41, 0.915, 0.3145,
        900, 2203.4, -283.45, 13.034, -0.1778,
        1300, 490.1, -57.35, 2.085, -0.0072,
        1600, 120.0, -9.81, -1.532, 0.1403,
        1700, 10.2, -0.91, 0.510, -0.0370,
        1800, 13.4, -0.72, 0.202, -0.0193,
        1830, 7.8, -1.81, 0.416, -0.0247,
        1860, 8.3, -0.13, -0.406, 0.0292,
        1880, -5.4, 0.32, -0.183, 0.0173,
        1900, -2.3, 2.06, 0.169, -0.0135,
        1920, 21.2, 1.69, -0.304, 0.0167,
        1940, 24.2, 1.22, -0.064, 0.0031,
        1960, 33.2, 0.51, 0.231, -0.0109,
        1980, 51.0, 1.29, -0.026, 0.0032,
        2000, 63.87, 0.1, 0, 0,
        2005, 64.7, 0.21, 0, 0,
        2012, 66.8, 0.22, 0, 0,
        // 2018, 69.0, 0.36, 0, 0,
        // 使用skyfeild的DE440s△T预测数据拟合
        2016, 68.1024, 0.5456, -0.0542, -0.001172,
        2020, 69.3612, 0.0422, -0.0502, 0.006216,
        2024, 69.1752, -0.0335, -0.0048, 0.000811,
        2028, 69.0206, -0.0275, 0.0055, -0.000014,
        2032, 68.9981, 0.0163, 0.0054, 0.000006,
        2036, 69.1498, 0.0599, 0.0053, 0.000026,
        2040, 69.4751, 0.1035, 0.0051, 0.000046,
        2044, 69.9737, 0.1469, 0.0050, 0.000066,
        2048, 70.6451, 0.1903, 0.0049, 0.000085,
        2050, 71.0457
      ],
      XL0:[
        10000000000,
        20, 578, 920, 1100, 1124, 1136, 1148, 1217, 1226, 1229, 1229, 1229, 1229, 1937, 2363, 2618, 2633, 2660, 2666,
        17534704567, 0.00000000000, 0.00000000000, 334165646, 4.669256804, 6283.075849991, 3489428, 4.6261024,
        12566.1517000, 349706, 2.744118, 5753.384885, 341757, 2.828866, 3.523118, 313590, 3.627670, 77713.771468,
        267622, 4.418084, 7860.419392, 234269, 6.135162, 3930.209696, 132429, 0.742464, 11506.769770, 127317, 2.037097,
        529.690965, 119917, 1.109629, 1577.343542, 99025, 5.23268, 5884.92685, 90186, 2.04505, 26.29832, 85722, 3.50849,
        398.14900, 77979, 1.17883, 5223.69392, 75314, 2.53339, 5507.55324, 50526, 4.58293, 18849.22755, 49238, 4.20507,
        775.52261, 35666, 2.91954, 0.06731, 31709, 5.84902, 11790.62909, 28413, 1.89869, 796.29801, 27104, 0.31489,
        10977.07880, 24281, 0.34481, 5486.77784, 20616, 4.80647, 2544.31442, 20539, 1.86948, 5573.14280, 20226, 2.45768,
        6069.77675, 15552, 0.83306, 213.29910, 13221, 3.41118, 2942.46342, 12618, 1.08303, 20.77540, 11513, 0.64545,
        0.98032, 10285, 0.63600, 4694.00295, 10190, 0.97569, 15720.83878, 10172, 4.26680, 7.11355, 9921, 6.2099,
        2146.1654, 9761, 0.6810, 155.4204, 8580, 5.9832, 161000.6857, 8513, 1.2987, 6275.9623, 8471, 3.6708, 71430.6956,
        7964, 1.8079, 17260.1547, 7876, 3.0370, 12036.4607, 7465, 1.7551, 5088.6288, 7387, 3.5032, 3154.6871, 7355,
        4.6793, 801.8209, 6963, 0.8330, 9437.7629, 6245, 3.9776, 8827.3903, 6115, 1.8184, 7084.8968, 5696, 2.7843,
        6286.5990, 5612, 4.3869, 14143.4952, 5558, 3.4701, 6279.5527, 5199, 0.1891, 12139.5535, 5161, 1.3328, 1748.0164,
        5115, 0.2831, 5856.4777, 4900, 0.4874, 1194.4470, 4104, 5.3682, 8429.2413, 4094, 2.3985, 19651.0485, 3920,
        6.1683, 10447.3878, 3677, 6.0413, 10213.2855, 3660, 2.5696, 1059.3819, 3595, 1.7088, 2352.8662, 3557, 1.7760,
        6812.7668, 3329, 0.5931, 17789.8456, 3041, 0.4429, 83996.8473, 3005, 2.7398, 1349.8674, 2535, 3.1647, 4690.4798,
        2474, 0.2148, 3.5904, 2366, 0.4847, 8031.0923, 2357, 2.0653, 3340.6124, 2282, 5.2220, 4705.7323, 2189, 5.5559,
        553.5694, 2142, 1.4256, 16730.4637, 2109, 4.1483, 951.7184, 2030, 0.3713, 283.8593, 1992, 5.2221, 12168.0027,
        1986, 5.7747, 6309.3742, 1912, 3.8222, 23581.2582, 1889, 5.3863, 149854.4001, 1790, 2.2149, 13367.9726, 1748,
        4.5605, 135.0651, 1622, 5.9884, 11769.8537, 1508, 4.1957, 6256.7775, 1442, 4.1932, 242.7286, 1435, 3.7236,
        38.0277, 1397, 4.4014, 6681.2249, 1362, 1.8893, 7632.9433, 1250, 1.1305, 5.5229, 1205, 2.6223, 955.5997, 1200,
        1.0035, 632.7837, 1129, 0.1774, 4164.3120, 1083, 0.3273, 103.0928, 1052, 0.9387, 11926.2544, 1050, 5.3591,
        1592.5960, 1033, 6.1998, 6438.4962, 1001, 6.0291, 5746.2713, 980, 0.999, 11371.705, 980, 5.244, 27511.468, 938,
        2.624, 5760.498, 923, 0.483, 522.577, 922, 4.571, 4292.331, 905, 5.337, 6386.169, 862, 4.165, 7058.598, 841,
        3.299, 7234.794, 836, 4.539, 25132.303, 813, 6.112, 4732.031, 812, 6.271, 426.598, 801, 5.821, 28.449, 787,
        0.996, 5643.179, 776, 2.957, 23013.540, 769, 3.121, 7238.676, 758, 3.974, 11499.656, 735, 4.386, 316.392, 731,
        0.607, 11513.883, 719, 3.998, 74.782, 706, 0.323, 263.084, 676, 5.911, 90955.552, 663, 3.665, 17298.182, 653,
        5.791, 18073.705, 630, 4.717, 6836.645, 615, 1.458, 233141.314, 612, 1.075, 19804.827, 596, 3.321, 6283.009,
        596, 2.876, 6283.143, 555, 2.452, 12352.853, 541, 5.392, 419.485, 531, 0.382, 31441.678, 519, 4.065, 6208.294,
        513, 2.361, 10973.556, 494, 5.737, 9917.697, 450, 3.272, 11015.106, 449, 3.653, 206.186, 447, 2.064, 7079.374,
        435, 4.423, 5216.580, 421, 1.906, 245.832, 413, 0.921, 3738.761, 402, 0.840, 20.355, 387, 1.826, 11856.219, 379,
        2.344, 3.881, 374, 2.954, 3128.389, 370, 5.031, 536.805, 365, 1.018, 16200.773, 365, 1.083, 88860.057, 352,
        5.978, 3894.182, 352, 2.056, 244287.600, 351, 3.713, 6290.189, 340, 1.106, 14712.317, 339, 0.978, 8635.942, 339,
        3.202, 5120.601, 333, 0.837, 6496.375, 325, 3.479, 6133.513, 316, 5.089, 21228.392, 316, 1.328, 10873.986, 309,
        3.646, 10.637, 303, 1.802, 35371.887, 296, 3.397, 9225.539, 288, 6.026, 154717.610, 281, 2.585, 14314.168, 262,
        3.856, 266.607, 262, 2.579, 22483.849, 257, 1.561, 23543.231, 255, 3.949, 1990.745, 251, 3.744, 10575.407, 240,
        1.161, 10984.192, 238, 0.106, 7.046, 236, 4.272, 6040.347, 234, 3.577, 10969.965, 211, 3.714, 65147.620, 210,
        0.754, 13521.751, 207, 4.228, 5650.292, 202, 0.814, 170.673, 201, 4.629, 6037.244, 200, 0.381, 6172.870, 199,
        3.933, 6206.810, 199, 5.197, 6262.300, 197, 1.046, 18209.330, 195, 1.070, 5230.807, 195, 4.869, 36.028, 194,
        4.313, 6244.943, 192, 1.229, 709.933, 192, 5.595, 6282.096, 192, 0.602, 6284.056, 189, 3.744, 23.878, 188,
        1.904, 15.252, 188, 0.867, 22003.915, 182, 3.681, 15110.466, 181, 0.491, 1.484, 179, 3.222, 39302.097, 179,
        1.259, 12559.038,
        62833196674749, 0.000000000000, 0.000000000000, 20605886, 2.67823456, 6283.07584999, 430343, 2.635127,
        12566.151700, 42526, 1.59047, 3.52312, 11926, 5.79557, 26.29832, 10898, 2.96618, 1577.34354, 9348, 2.5921,
        18849.2275, 7212, 1.1385, 529.6910, 6777, 1.8747, 398.1490, 6733, 4.4092, 5507.5532, 5903, 2.8880, 5223.6939,
        5598, 2.1747, 155.4204, 4541, 0.3980, 796.2980, 3637, 0.4662, 775.5226, 2896, 2.6471, 7.1135, 2084, 5.3414,
        0.9803, 1910, 1.8463, 5486.7778, 1851, 4.9686, 213.2991, 1729, 2.9912, 6275.9623, 1623, 0.0322, 2544.3144, 1583,
        1.4305, 2146.1654, 1462, 1.2053, 10977.0788, 1246, 2.8343, 1748.0164, 1188, 3.2580, 5088.6288, 1181, 5.2738,
        1194.4470, 1151, 2.0750, 4694.0030, 1064, 0.7661, 553.5694, 997, 1.303, 6286.599, 972, 4.239, 1349.867, 945,
        2.700, 242.729, 858, 5.645, 951.718, 758, 5.301, 2352.866, 639, 2.650, 9437.763, 610, 4.666, 4690.480, 583,
        1.766, 1059.382, 531, 0.909, 3154.687, 522, 5.661, 71430.696, 520, 1.854, 801.821, 504, 1.425, 6438.496, 433,
        0.241, 6812.767, 426, 0.774, 10447.388, 413, 5.240, 7084.897, 374, 2.001, 8031.092, 356, 2.429, 14143.495, 350,
        4.800, 6279.553, 337, 0.888, 12036.461, 337, 3.862, 1592.596, 325, 3.400, 7632.943, 322, 0.616, 8429.241, 318,
        3.188, 4705.732, 297, 6.070, 4292.331, 295, 1.431, 5746.271, 290, 2.325, 20.355, 275, 0.935, 5760.498, 270,
        4.804, 7234.794, 253, 6.223, 6836.645, 228, 5.003, 17789.846, 225, 5.672, 11499.656, 215, 5.202, 11513.883, 208,
        3.955, 10213.286, 208, 2.268, 522.577, 206, 2.224, 5856.478, 206, 2.550, 25132.303, 203, 0.910, 6256.778, 189,
        0.532, 3340.612, 188, 4.735, 83996.847, 179, 1.474, 4164.312, 178, 3.025, 5.523, 177, 3.026, 5753.385, 159,
        4.637, 3.286, 157, 6.124, 5216.580, 155, 3.077, 6681.225, 154, 4.200, 13367.973, 143, 1.191, 3894.182, 138,
        3.093, 135.065, 136, 4.245, 426.598, 134, 5.765, 6040.347, 128, 3.085, 5643.179, 127, 2.092, 6290.189, 125,
        3.077, 11926.254, 125, 3.445, 536.805, 114, 3.244, 12168.003, 112, 2.318, 16730.464, 111, 3.901, 11506.770, 111,
        5.320, 23.878, 105, 3.750, 7860.419, 103, 2.447, 1990.745, 96, 0.82, 3.88, 96, 4.08, 6127.66, 91, 5.42, 206.19,
        91, 0.42, 7079.37, 88, 5.17, 11790.63, 81, 0.34, 9917.70, 80, 3.89, 10973.56, 78, 2.40, 1589.07, 78, 2.58,
        11371.70, 77, 3.98, 955.60, 77, 3.36, 36.03, 76, 1.30, 103.09, 75, 5.18, 10969.97, 75, 4.96, 6496.37, 73, 5.21,
        38.03, 72, 2.65, 6309.37, 70, 5.61, 3738.76, 69, 2.60, 3496.03, 69, 0.39, 15.25, 69, 2.78, 20.78, 65, 1.13,
        7058.60, 64, 4.28, 28.45, 61, 5.63, 10984.19, 60, 0.73, 419.48, 60, 5.28, 10575.41, 58, 5.55, 17298.18, 58,
        3.19, 4732.03,
        5291887, 0.0000000, 0.0000000, 871984, 1.072097, 6283.075850, 30913, 0.86729, 12566.15170, 2734, 0.0530, 3.5231,
        1633, 5.1883, 26.2983, 1575, 3.6846, 155.4204, 954, 0.757, 18849.228, 894, 2.057, 77713.771, 695, 0.827,
        775.523, 506, 4.663, 1577.344, 406, 1.031, 7.114, 381, 3.441, 5573.143, 346, 5.141, 796.298, 317, 6.053,
        5507.553, 302, 1.192, 242.729, 289, 6.117, 529.691, 271, 0.306, 398.149, 254, 2.280, 553.569, 237, 4.381,
        5223.694, 208, 3.754, 0.980, 168, 0.902, 951.718, 153, 5.759, 1349.867, 145, 4.364, 1748.016, 134, 3.721,
        1194.447, 125, 2.948, 6438.496, 122, 2.973, 2146.165, 110, 1.271, 161000.686, 104, 0.604, 3154.687, 100, 5.986,
        6286.599, 92, 4.80, 5088.63, 89, 5.23, 7084.90, 83, 3.31, 213.30, 76, 3.42, 5486.78, 71, 6.19, 4690.48, 68,
        3.43, 4694.00, 65, 1.60, 2544.31, 64, 1.98, 801.82, 61, 2.48, 10977.08, 50, 1.44, 6836.65, 49, 2.34, 1592.60,
        46, 1.31, 4292.33, 46, 3.81, 149854.40, 43, 0.04, 7234.79, 40, 4.94, 7632.94, 39, 1.57, 71430.70, 38, 3.17,
        6309.37, 35, 0.99, 6040.35, 35, 0.67, 1059.38, 31, 3.18, 2352.87, 31, 3.55, 8031.09, 30, 1.92, 10447.39, 30,
        2.52, 6127.66, 28, 4.42, 9437.76, 28, 2.71, 3894.18, 27, 0.67, 25132.30, 26, 5.27, 6812.77, 25, 0.55, 6279.55,
        23, 1.38, 4705.73, 22, 0.64, 6256.78, 20, 6.07, 640.88,
        28923, 5.84384, 6283.07585, 3496, 0.0000, 0.0000, 1682, 5.4877, 12566.1517, 296, 5.196, 155.420, 129, 4.722,
        3.523, 71, 5.30, 18849.23, 64, 5.97, 242.73, 40, 3.79, 553.57,
        11408, 3.14159, 0.00000, 772, 4.134, 6283.076, 77, 3.84, 12566.15, 42, 0.42, 155.42,
        88, 3.14, 0.00, 17, 2.77, 6283.08, 5, 2.01, 155.42, 3, 2.21, 12566.15,
        27962, 3.19870, 84334.66158, 10164, 5.42249, 5507.55324, 8045, 3.8801, 5223.6939, 4381, 3.7044, 2352.8662, 3193,
        4.0003, 1577.3435, 2272, 3.9847, 1047.7473, 1814, 4.9837, 6283.0758, 1639, 3.5646, 5856.4777, 1444, 3.7028,
        9437.7629, 1430, 3.4112, 10213.2855, 1125, 4.8282, 14143.4952, 1090, 2.0857, 6812.7668, 1037, 4.0566,
        71092.8814, 971, 3.473, 4694.003, 915, 1.142, 6620.890, 878, 4.440, 5753.385, 837, 4.993, 7084.897, 770, 5.554,
        167621.576, 719, 3.602, 529.691, 692, 4.326, 6275.962, 558, 4.410, 7860.419, 529, 2.484, 4705.732, 521, 6.250,
        18073.705,
        903, 3.897, 5507.553, 618, 1.730, 5223.694, 380, 5.244, 2352.866,
        166, 1.627, 84334.662,
        10001398880, 0.00000000000, 0.00000000000, 167069963, 3.098463508, 6283.075849991, 1395602, 3.0552461,
        12566.1517000, 308372, 5.198467, 77713.771468, 162846, 1.173877, 5753.384885, 157557, 2.846852, 7860.419392,
        92480, 5.45292, 11506.76977, 54244, 4.56409, 3930.20970, 47211, 3.66100, 5884.92685, 34598, 0.96369, 5507.55324,
        32878, 5.89984, 5223.69392, 30678, 0.29867, 5573.14280, 24319, 4.27350, 11790.62909, 21183, 5.84715, 1577.34354,
        18575, 5.02194, 10977.07880, 17484, 3.01194, 18849.22755, 10984, 5.05511, 5486.77784, 9832, 0.8868, 6069.7768,
        8650, 5.6896, 15720.8388, 8583, 1.2708, 161000.6857, 6490, 0.2725, 17260.1547, 6292, 0.9218, 529.6910, 5706,
        2.0137, 83996.8473, 5574, 5.2416, 71430.6956, 4938, 3.2450, 2544.3144, 4696, 2.5781, 775.5226, 4466, 5.5372,
        9437.7629, 4252, 6.0111, 6275.9623, 3897, 5.3607, 4694.0030, 3825, 2.3926, 8827.3903, 3749, 0.8295, 19651.0485,
        3696, 4.9011, 12139.5535, 3566, 1.6747, 12036.4607, 3454, 1.8427, 2942.4634, 3319, 0.2437, 7084.8968, 3192,
        0.1837, 5088.6288, 3185, 1.7778, 398.1490, 2846, 1.2134, 6286.5990, 2779, 1.8993, 6279.5527, 2628, 4.5890,
        10447.3878, 2460, 3.7866, 8429.2413, 2393, 4.9960, 5856.4777, 2359, 0.2687, 796.2980, 2329, 2.8078, 14143.4952,
        2210, 1.9500, 3154.6871, 2035, 4.6527, 2146.1654, 1951, 5.3823, 2352.8662, 1883, 0.6731, 149854.4001, 1833,
        2.2535, 23581.2582, 1796, 0.1987, 6812.7668, 1731, 6.1520, 16730.4637, 1717, 4.4332, 10213.2855, 1619, 5.2316,
        17789.8456, 1381, 5.1896, 8031.0923, 1364, 3.6852, 4705.7323, 1314, 0.6529, 13367.9726, 1041, 4.3329,
        11769.8537, 1017, 1.5939, 4690.4798, 998, 4.201, 6309.374, 966, 3.676, 27511.468, 874, 6.064, 1748.016, 779,
        3.674, 12168.003, 771, 0.312, 7632.943, 756, 2.626, 6256.778, 746, 5.648, 11926.254, 693, 2.924, 6681.225, 680,
        1.423, 23013.540, 674, 0.563, 3340.612, 663, 5.661, 11371.705, 659, 3.136, 801.821, 648, 2.650, 19804.827, 615,
        3.029, 233141.314, 612, 5.134, 1194.447, 563, 4.341, 90955.552, 552, 2.091, 17298.182, 534, 5.100, 31441.678,
        531, 2.407, 11499.656, 523, 4.624, 6438.496, 513, 5.324, 11513.883, 477, 0.256, 11856.219, 461, 1.722, 7234.794,
        458, 3.766, 6386.169, 458, 4.466, 5746.271, 423, 1.055, 5760.498, 422, 1.557, 7238.676, 415, 2.599, 7058.598,
        401, 3.030, 1059.382, 397, 1.201, 1349.867, 379, 4.907, 4164.312, 360, 5.707, 5643.179, 352, 3.626, 244287.600,
        348, 0.761, 10973.556, 342, 3.001, 4292.331, 336, 4.546, 4732.031, 334, 3.138, 6836.645, 324, 4.164, 9917.697,
        316, 1.691, 11015.106, 307, 0.238, 35371.887, 298, 1.306, 6283.143, 298, 1.750, 6283.009, 293, 5.738, 16200.773,
        286, 5.928, 14712.317, 281, 3.515, 21228.392, 280, 5.663, 8635.942, 277, 0.513, 26.298, 268, 4.207, 18073.705,
        266, 0.900, 12352.853, 260, 2.962, 25132.303, 255, 2.477, 6208.294, 242, 2.800, 709.933, 231, 1.054, 22483.849,
        229, 1.070, 14314.168, 216, 1.314, 154717.610, 215, 6.038, 10873.986, 200, 0.561, 7079.374, 198, 2.614, 951.718,
        197, 4.369, 167283.762, 186, 2.861, 5216.580, 183, 1.660, 39302.097, 183, 5.912, 3738.761, 175, 2.145, 6290.189,
        173, 2.168, 10575.407, 171, 3.702, 1592.596, 171, 1.343, 3128.389, 164, 5.550, 6496.375, 164, 5.856, 10984.192,
        161, 1.998, 10969.965, 161, 1.909, 6133.513, 157, 4.955, 25158.602, 154, 6.216, 23543.231, 153, 5.357,
        13521.751, 150, 5.770, 18209.330, 150, 5.439, 155.420, 139, 1.778, 9225.539, 139, 1.626, 5120.601, 128, 2.460,
        13916.019, 123, 0.717, 143571.324, 122, 2.654, 88860.057, 121, 4.414, 3894.182, 121, 1.192, 3.523, 120, 4.030,
        553.569, 119, 1.513, 17654.781, 117, 3.117, 14945.316, 113, 2.698, 6040.347, 110, 3.085, 43232.307, 109, 0.998,
        955.600, 108, 2.939, 17256.632, 107, 5.285, 65147.620, 103, 0.139, 11712.955, 103, 5.850, 213.299, 102, 3.046,
        6037.244, 101, 2.842, 8662.240, 100, 3.626, 6262.300, 98, 2.36, 6206.81, 98, 5.11, 6172.87, 98, 2.00, 15110.47,
        97, 2.67, 5650.29, 97, 2.75, 6244.94, 96, 4.02, 6282.10, 96, 5.31, 6284.06, 92, 0.10, 29088.81, 85, 3.26,
        20426.57, 84, 2.60, 28766.92, 81, 3.58, 10177.26, 80, 5.81, 5230.81, 78, 2.53, 16496.36, 77, 4.06, 6127.66, 73,
        0.04, 5481.25, 72, 5.96, 12559.04, 72, 5.92, 4136.91, 71, 5.49, 22003.91, 70, 3.41, 7.11, 69, 0.62, 11403.68,
        69, 3.90, 1589.07, 69, 1.96, 12416.59, 69, 4.51, 426.60, 67, 1.61, 11087.29, 66, 4.50, 47162.52, 66, 5.08,
        283.86, 66, 4.32, 16858.48, 65, 1.04, 6062.66, 64, 1.59, 18319.54, 63, 5.70, 45892.73, 63, 4.60, 66567.49, 63,
        3.82, 13517.87, 62, 2.62, 11190.38, 61, 1.54, 33019.02, 60, 5.58, 10344.30, 60, 5.38, 316428.23, 60, 5.78,
        632.78, 59, 6.12, 9623.69, 57, 0.16, 17267.27, 57, 3.86, 6076.89, 57, 1.98, 7668.64, 56, 4.78, 20199.09, 55,
        4.56, 18875.53, 55, 3.51, 17253.04, 54, 3.07, 226858.24, 54, 4.83, 18422.63, 53, 5.02, 12132.44, 52, 3.63,
        5333.90, 52, 0.97, 155427.54, 51, 3.36, 20597.24, 50, 0.99, 11609.86, 50, 2.21, 1990.75, 48, 1.62, 12146.67, 48,
        1.17, 12569.67, 47, 4.62, 5436.99, 47, 1.81, 12562.63, 47, 0.59, 21954.16, 47, 0.76, 7342.46, 46, 0.27, 4590.91,
        46, 3.77, 156137.48, 45, 5.66, 10454.50, 44, 5.84, 3496.03, 43, 0.24, 17996.03, 41, 5.93, 51092.73, 41, 4.21,
        12592.45, 40, 5.14, 1551.05, 40, 5.28, 15671.08, 39, 3.69, 18052.93, 39, 4.94, 24356.78, 38, 2.72, 11933.37, 38,
        5.23, 7477.52, 38, 4.99, 9779.11, 37, 3.70, 9388.01, 37, 4.44, 4535.06, 36, 2.16, 28237.23, 36, 2.54, 242.73,
        36, 0.22, 5429.88, 35, 6.15, 19800.95, 35, 2.92, 36949.23, 34, 5.63, 2379.16, 34, 5.73, 16460.33, 34, 5.11,
        5849.36, 33, 6.19, 6268.85,
        10301861, 1.10748970, 6283.07584999, 172124, 1.064423, 12566.151700, 70222, 3.14159, 0.00000, 3235, 1.0217,
        18849.2275, 3080, 2.8435, 5507.5532, 2497, 1.3191, 5223.6939, 1849, 1.4243, 1577.3435, 1008, 5.9138, 10977.0788,
        865, 1.420, 6275.962, 863, 0.271, 5486.778, 507, 1.686, 5088.629, 499, 6.014, 6286.599, 467, 5.987, 529.691,
        440, 0.518, 4694.003, 410, 1.084, 9437.763, 387, 4.750, 2544.314, 375, 5.071, 796.298, 352, 0.023, 83996.847,
        344, 0.949, 71430.696, 341, 5.412, 775.523, 322, 6.156, 2146.165, 286, 5.484, 10447.388, 284, 3.420, 2352.866,
        255, 6.132, 6438.496, 252, 0.243, 398.149, 243, 3.092, 4690.480, 225, 3.689, 7084.897, 220, 4.952, 6812.767,
        219, 0.420, 8031.092, 209, 1.282, 1748.016, 193, 5.314, 8429.241, 185, 1.820, 7632.943, 175, 3.229, 6279.553,
        173, 1.537, 4705.732, 158, 4.097, 11499.656, 158, 5.539, 3154.687, 150, 3.633, 11513.883, 148, 3.222, 7234.794,
        147, 3.653, 1194.447, 144, 0.817, 14143.495, 135, 6.151, 5746.271, 134, 4.644, 6836.645, 128, 2.693, 1349.867,
        123, 5.650, 5760.498, 118, 2.577, 13367.973, 113, 3.357, 17789.846, 110, 4.497, 4292.331, 108, 5.828, 12036.461,
        102, 5.621, 6256.778, 99, 1.14, 1059.38, 98, 0.66, 5856.48, 93, 2.32, 10213.29, 92, 0.77, 16730.46, 88, 1.50,
        11926.25, 86, 1.42, 5753.38, 85, 0.66, 155.42, 81, 1.64, 6681.22, 80, 4.11, 951.72, 66, 4.55, 5216.58, 65, 0.98,
        25132.30, 64, 4.19, 6040.35, 64, 0.52, 6290.19, 63, 1.51, 5643.18, 59, 6.18, 4164.31, 57, 2.30, 10973.56, 55,
        2.32, 11506.77, 55, 2.20, 1592.60, 55, 5.27, 3340.61, 54, 5.54, 553.57, 53, 5.04, 9917.70, 53, 0.92, 11371.70,
        52, 3.98, 17298.18, 52, 3.60, 10969.97, 49, 5.91, 3894.18, 49, 2.51, 6127.66, 48, 1.67, 12168.00, 46, 0.31,
        801.82, 42, 3.70, 10575.41, 42, 4.05, 10984.19, 40, 2.17, 7860.42, 40, 4.17, 26.30, 38, 5.82, 7058.60, 37, 3.39,
        6496.37, 36, 1.08, 6309.37, 36, 5.34, 7079.37, 34, 3.62, 11790.63, 32, 0.32, 16200.77, 31, 4.24, 3738.76, 29,
        4.55, 11856.22, 29, 1.26, 8635.94, 27, 3.45, 5884.93, 26, 5.08, 10177.26, 26, 5.38, 21228.39, 24, 2.26,
        11712.96, 24, 1.05, 242.73, 24, 5.59, 6069.78, 23, 3.63, 6284.06, 23, 1.64, 4732.03, 22, 3.46, 213.30, 21, 1.05,
        3496.03, 21, 3.92, 13916.02, 21, 4.01, 5230.81, 20, 5.16, 12352.85, 20, 0.69, 1990.75, 19, 2.73, 6062.66, 19,
        5.01, 11015.11, 18, 6.04, 6283.01, 18, 2.85, 7238.68, 18, 5.60, 6283.14, 18, 5.16, 17253.04, 18, 2.54, 14314.17,
        17, 1.58, 7.11, 17, 0.98, 3930.21, 17, 4.75, 17267.27, 16, 2.19, 6076.89, 16, 2.19, 18073.70, 16, 6.12, 3.52,
        16, 4.61, 9623.69, 16, 3.40, 16496.36, 15, 0.19, 9779.11, 15, 5.30, 13517.87, 15, 4.26, 3128.39, 15, 0.81,
        709.93, 14, 0.50, 25158.60, 14, 4.38, 4136.91, 13, 0.98, 65147.62, 13, 3.31, 154717.61, 13, 2.11, 1589.07, 13,
        1.92, 22483.85, 12, 6.03, 9225.54, 12, 1.53, 12559.04, 12, 5.82, 6282.10, 12, 5.61, 5642.20, 12, 2.38,
        167283.76, 12, 0.39, 12132.44, 12, 3.98, 4686.89, 12, 5.81, 12569.67, 12, 0.56, 5849.36, 11, 0.45, 6172.87, 11,
        5.80, 16858.48, 11, 6.22, 12146.67, 11, 2.27, 5429.88,
        435939, 5.784551, 6283.075850, 12363, 5.57935, 12566.15170, 1234, 3.1416, 0.0000, 879, 3.628, 77713.771, 569,
        1.870, 5573.143, 330, 5.470, 18849.228, 147, 4.480, 5507.553, 110, 2.842, 161000.686, 101, 2.815, 5223.694, 85,
        3.11, 1577.34, 65, 5.47, 775.52, 61, 1.38, 6438.50, 50, 4.42, 6286.60, 47, 3.66, 7084.90, 46, 5.39, 149854.40,
        42, 0.90, 10977.08, 40, 3.20, 5088.63, 35, 1.81, 5486.78, 32, 5.35, 3154.69, 30, 3.52, 796.30, 29, 4.62,
        4690.48, 28, 1.84, 4694.00, 27, 3.14, 71430.70, 27, 6.17, 6836.65, 26, 1.42, 2146.17, 25, 2.81, 1748.02, 24,
        2.18, 155.42, 23, 4.76, 7234.79, 21, 3.38, 7632.94, 21, 0.22, 4705.73, 20, 4.22, 1349.87, 20, 2.01, 1194.45, 20,
        4.58, 529.69, 19, 1.59, 6309.37, 18, 5.70, 6040.35, 18, 6.03, 4292.33, 17, 2.90, 9437.76, 17, 2.00, 8031.09, 17,
        5.78, 83996.85, 16, 0.05, 2544.31, 15, 0.95, 6127.66, 14, 0.36, 10447.39, 14, 1.48, 2352.87, 13, 0.77, 553.57,
        13, 5.48, 951.72, 13, 5.27, 6279.55, 13, 3.76, 6812.77, 11, 5.41, 6256.78, 10, 0.68, 1592.60, 10, 4.95, 398.15,
        10, 1.15, 3894.18, 10, 5.20, 244287.60, 10, 1.94, 11856.22, 9, 5.39, 25132.30, 8, 6.18, 1059.38, 8, 0.69,
        8429.24, 8, 5.85, 242.73, 7, 5.26, 14143.50, 7, 0.52, 801.82, 6, 2.24, 8635.94, 6, 4.00, 13367.97, 6, 2.77,
        90955.55, 6, 5.17, 7058.60, 5, 1.46, 233141.31, 5, 4.13, 7860.42, 5, 3.91, 26.30, 5, 3.89, 12036.46, 5, 5.58,
        6290.19, 5, 5.54, 1990.75, 5, 0.83, 11506.77, 5, 6.22, 6681.22, 4, 5.26, 10575.41, 4, 1.91, 7477.52, 4, 0.43,
        10213.29, 4, 1.09, 709.93, 4, 5.09, 11015.11, 4, 4.22, 88860.06, 4, 3.57, 7079.37, 4, 1.98, 6284.06, 4, 3.93,
        10973.56, 4, 6.18, 9917.70, 4, 0.36, 10177.26, 4, 2.75, 3738.76, 4, 3.33, 5643.18, 4, 5.36, 25158.60,
        14459, 4.27319, 6283.07585, 673, 3.917, 12566.152, 77, 0.00, 0.00, 25, 3.73, 18849.23, 4, 2.80, 6286.60,
        386, 2.564, 6283.076, 31, 2.27, 12566.15, 5, 3.44, 5573.14, 2, 2.05, 18849.23, 1, 2.06, 77713.77, 1, 4.41,
        161000.69, 1, 3.82, 149854.40, 1, 4.08, 6127.66, 1, 5.26, 6438.50,
        9, 1.22, 6283.08, 1, 0.66, 12566.15
      ],
      XL1:[
        [22639.586, 0.78475822, 8328.691424623, 1.5229241, 25.0719, -0.123598, 4586.438, 0.1873974, 7214.06286536, -2.184756, -18.860, 0.08280, 2369.914, 2.5429520, 15542.75428998, -0.661832, 6.212, -0.04080, 769.026, 3.140313, 16657.38284925, 3.04585, 50.144, -0.2472, 666.418, 1.527671, 628.30195521, -0.02664, 0.062, -0.0054, 411.596, 4.826607, 16866.9323150, -1.28012, -1.07, -0.0059, 211.656, 4.115028, -1114.6285593, -3.70768, -43.93, 0.2064, 205.436, 0.230523, 6585.7609101, -2.15812, -18.92, 0.0882, 191.956, 4.898507, 23871.4457146, 0.86109, 31.28, -0.164, 164.729, 2.586078, 14914.4523348, -0.6352, 6.15, -0.035, 147.321, 5.45530, -7700.3894694, -1.5496, -25.01, 0.118, 124.988, 0.48608, 7771.3771450, -0.3309, 3.11, -0.020, 109.380, 3.88323, 8956.9933798, 1.4963, 25.13, -0.129, 55.177, 5.57033, -1324.1780250, 0.6183, 7.3, -0.035, 45.100, 0.89898, 25195.623740, 0.2428, 24.0, -0.129, 39.533, 3.81213, -8538.240890, 2.8030, 26.1, -0.118, 38.430, 4.30115, 22756.817155, -2.8466, -12.6, 0.042, 36.124, 5.49587, 24986.074274, 4.5688, 75.2, -0.371, 30.773, 1.94559, 14428.125731, -4.3695, -37.7, 0.166, 28.397, 3.28586, 7842.364821, -2.2114, -18.8, 0.077, 24.358, 5.64142, 16171.056245, -0.6885, 6.3, -0.046, 18.585, 4.41371, -557.314280, -1.8538, -22.0, 0.10, 17.954, 3.58454, 8399.679100, -0.3576, 3.2, -0.03, 14.530, 4.9416, 23243.143759, 0.888, 31.2, -0.16, 14.380, 0.9709, 32200.137139, 2.384, 56.4, -0.29, 14.251, 5.7641, -2.301200, 1.523, 25.1, -0.12, 13.899, 0.3735, 31085.508580, -1.324, 12.4, -0.08, 13.194, 1.7595, -9443.319984, -5.231, -69.0, 0.33, 9.679, 3.0997, -16029.080894, -3.072, -50.1, 0.24, 9.366, 0.3016, 24080.995180, -3.465, -19.9, 0.08, 8.606, 4.1582, -1742.930514, -3.681, -44.0, 0.21, 8.453, 2.8416, 16100.068570, 1.192, 28.2, -0.14, 8.050, 2.6292, 14286.150380, -0.609, 6.1, -0.03, 7.630, 6.2388, 17285.684804, 3.019, 50.2, -0.25, 7.447, 1.4845, 1256.603910, -0.053, 0.1, -0.01, 7.371, 0.2736, 5957.458955, -2.131, -19.0, 0.09, 7.063, 5.6715, 33.757047, -0.308, -3.6, 0.02, 6.383, 4.7843, 7004.513400, 2.141, 32.4, -0.16, 5.742, 2.6572, 32409.686605, -1.942, 5, -0.05, 4.374, 4.3443, 22128.51520, -2.820, -13, 0.05, 3.998, 3.2545, 33524.31516, 1.766, 49, -0.25, 3.210, 2.2443, 14985.44001, -2.516, -16, 0.06, 2.915, 1.7138, 24499.74767, 0.834, 31, -0.17, 2.732, 1.9887, 13799.82378, -4.343, -38, 0.17, 2.568, 5.4122, -7072.08751, -1.576, -25, 0.11, 2.521, 3.2427, 8470.66678, -2.238, -19, 0.07, 2.489, 4.0719, -486.32660, -3.734, -44, 0.20, 2.146, 5.6135, -1952.47998, 0.645, 7, -0.03, 1.978, 2.7291, 39414.20000, 0.199, 37, -0.21, 1.934, 1.5682, 33314.76570, 6.092, 100, -0.5, 1.871, 0.4166, 30457.20662, -1.297, 12, -0.1, 1.753, 2.0582, -8886.00570, -3.38, -47, 0.2, 1.437, 2.386, -695.87607, 0.59, 7, 0, 1.373, 3.026, -209.54947, 4.33, 51, -0.2, 1.262, 5.940, 16728.37052, 1.17, 28, -0.1, 1.224, 6.172, 6656.74859, -4.04, -41, 0.2, 1.187, 5.873, 6099.43431, -5.89, -63, 0.3, 1.177, 1.014, 31571.83518, 2.41, 56, -0.3, 1.162, 3.840, 9585.29534, 1.47, 25, -0.1, 1.143, 5.639, 8364.73984, -2.18, -19, 0.1, 1.078, 1.229, 70.98768, -1.88, -22, 0.1, 1.059, 3.326, 40528.82856, 3.91, 81, -0.4, 0.990, 5.013, 40738.37803, -0.42, 30, -0.2, 0.948, 5.687, -17772.01141, -6.75, -94, 0.5, 0.876, 0.298, -0.35232, 0, 0, 0, 0.822, 2.994, 393.02097, 0, 0, 0, 0.788, 1.836, 8326.39022, 3.05, 50, -0.2, 0.752, 4.985, 22614.84180, 0.91, 31, -0.2, 0.740, 2.875, 8330.99262, 0, 0, 0, 0.669, 0.744, -24357.77232, -4.60, -75, 0.4, 0.644, 1.314, 8393.12577, -2.18, -19, 0.1, 0.639, 5.888, 575.33849, 0, 0, 0, 0.635, 1.116, 23385.11911, -2.87, -13, 0, 0.584, 5.197, 24428.75999, 2.71, 53, -0.3, 0.583, 3.513, -9095.55517, 0.95, 4, 0, 0.572, 6.059, 29970.88002, -5.03, -32, 0.1, 0.565, 2.960, 0.32863, 1.52, 25, -0.1, 0.561, 4.001, -17981.56087, -2.43, -43, 0.2, 0.557, 0.529, 7143.07519, -0.30, 3, 0, 0.546, 2.311, 25614.37623, 4.54, 75, -0.4, 0.536, 4.229, 15752.30376, -4.99, -45, 0.2, 0.493, 3.316, -8294.9344, -1.83, -29, 0.1, 0.491, 1.744, 8362.4485, 1.21, 21, -0.1, 0.478, 1.803, -10071.6219, -5.20, -69, 0.3, 0.454, 0.857, 15333.2048, 3.66, 57, -0.3, 0.445, 2.071, 8311.7707, -2.18, -19, 0.1, 0.426, 0.345, 23452.6932, -3.44, -20, 0.1, 0.420, 4.941, 33733.8646, -2.56, -2, 0, 0.413, 1.642, 17495.2343, -1.31, -1, 0, 0.404, 1.458, 23314.1314, -0.99, 9, -0.1, 0.395, 2.132, 38299.5714, -3.51, -6, 0, 0.382, 2.700, 31781.3846, -1.92, 5, 0, 0.375, 4.827, 6376.2114, 2.17, 32, -0.2, 0.361, 3.867, 16833.1753, -0.97, 3, 0, 0.358, 5.044, 15056.4277, -4.40, -38, 0.2, 0.350, 5.157, -8257.7037, -3.40, -47, 0.2, 0.344, 4.233, 157.7344, 0, 0, 0, 0.340, 2.672, 13657.8484, -0.58, 6, 0, 0.329, 5.610, 41853.0066, 3.29, 74, -0.4, 0.325, 5.895, -39.8149, 0, 0, 0, 0.309, 4.387, 21500.2132, -2.79, -13, 0.1, 0.302, 1.278, 786.0419, 0, 0, 0, 0.302, 5.341, -24567.3218, -0.27, -24, 0.1, 0.301, 1.045, 5889.8848, -1.57, -12, 0, 0.294, 4.201, -2371.2325, -3.65, -44, 0.2, 0.293, 3.704, 21642.1886, -6.55, -57, 0.2, 0.290, 4.069, 32828.4391, 2.36, 56, -0.3, 0.289, 3.472, 31713.8105, -1.35, 12, -0.1, 0.285, 5.407, -33.7814, 0.31, 4, 0, 0.283, 5.998, -16.9207, -3.71, -44, 0.2, 0.283, 2.772, 38785.8980, 0.23, 37, -0.2, 0.274, 5.343, 15613.7420, -2.54, -16, 0.1, 0.263, 3.997, 25823.9257, 0.22, 24, -0.1, 0.254, 0.600, 24638.3095, -1.61, 2, 0, 0.253, 1.344, 6447.1991, 0.29, 10, -0.1, 0.250, 0.887, 141.9754, -3.76, -44, 0.2, 0.247, 0.317, 5329.1570, -2.10, -19, 0.1, 0.245, 0.141, 36.0484, -3.71, -44, 0.2, 0.231, 2.287, 14357.1381, -2.49, -16, 0.1, 0.227, 5.158, 2.6298, 0, 0, 0, 0.219, 5.085, 47742.8914, 1.72, 63, -0.3, 0.211, 2.145, 6638.7244, -2.18, -19, 0.1, 0.201, 4.415, 39623.7495, -4.13, -14, 0, 0.194, 2.091, 588.4927, 0, 0, 0, 0.193, 3.057, -15400.7789, -3.10, -50, 0, 0.186, 5.598, 16799.3582, -0.72, 6, 0, 0.185, 3.886, 1150.6770, 0, 0, 0, 0.183, 1.619, 7178.0144, 1.52, 25, 0, 0.181, 2.635, 8328.3391, 1.52, 25, 0, 0.181, 2.077, 8329.0437, 1.52, 25, 0, 0.179, 3.215, -9652.8694, -0.90, -18, 0, 0.176, 1.716, -8815.0180, -5.26, -69, 0, 0.175, 5.673, 550.7553, 0, 0, 0, 0.170, 2.060, 31295.0580, -5.6, -39, 0, 0.167, 1.239, 7211.7617, -0.7, 6, 0, 0.165, 4.499, 14967.4158, -0.7, 6, 0, 0.164, 3.595, 15540.4531, 0.9, 31, 0, 0.164, 4.237, 522.3694, 0, 0, 0, 0.163, 4.633, 15545.0555, -2.2, -19, 0, 0.161, 0.478, 6428.0209, -2.2, -19, 0, 0.158, 2.03, 13171.5218, -4.3, -38, 0, 0.157, 2.28, 7216.3641, -3.7, -44, 0, 0.154, 5.65, 7935.6705, 1.5, 25, 0, 0.152, 0.46, 29828.9047, -1.3, 12, 0, 0.151, 1.19, -0.7113, 0, 0, 0, 0.150, 1.42, 23942.4334, -1.0, 9, 0, 0.144, 2.75, 7753.3529, 1.5, 25, 0, 0.137, 2.08, 7213.7105, -2.2, -19, 0, 0.137, 1.44, 7214.4152, -2.2, -19, 0, 0.136, 4.46, -1185.6162, -1.8, -22, 0, 0.136, 3.03, 8000.1048, -2.2, -19, 0, 0.134, 2.83, 14756.7124, -0.7, 6, 0, 0.131, 5.05, 6821.0419, -2.2, -19, 0, 0.128, 5.99, -17214.6971, -4.9, -72, 0, 0.127, 5.35, 8721.7124, 1.5, 25, 0, 0.126, 4.49, 46628.2629, -2.0, 19, 0, 0.125, 5.94, 7149.6285, 1.5, 25, 0, 0.124, 1.09, 49067.0695, 1.1, 55, 0, 0.121, 2.88, 15471.7666, 1.2, 28, 0, 0.111, 3.92, 41643.4571, 7.6, 125, -1, 0.110, 1.96, 8904.0299, 1.5, 25, 0, 0.106, 3.30, -18.0489, -2.2, -19, 0, 0.105, 2.30, -4.9310, 1.5, 25, 0, 0.104, 2.22, -6.5590, -1.9, -22, 0, 0.101, 1.44, 1884.9059, -0.1, 0, 0, 0.100, 5.92, 5471.1324, -5.9, -63, 0, 0.099, 1.12, 15149.7333, -0.7, 6, 0, 0.096, 4.73, 15508.9972, -0.4, 10, 0, 0.095, 5.18, 7230.9835, 1.5, 25, 0, 0.093, 3.37, 39900.5266, 3.9, 81, 0, 0.092, 2.01, 25057.0619, 2.7, 53, 0, 0.092, 1.21, -79.6298, 0, 0, 0, 0.092, 1.65, -26310.2523, -4.0, -68, 0, 0.091, 1.01, 42062.5561, -1.0, 23, 0, 0.090, 6.10, 29342.5781, -5.0, -32, 0, 0.090, 4.43, 15542.4020, -0.7, 6, 0, 0.090, 3.80, 15543.1066, -0.7, 6, 0, 0.089, 4.15, 6063.3859, -2.2, -19, 0, 0.086, 4.03, 52.9691, 0, 0, 0, 0.085, 0.49, 47952.4409, -2.6, 11, 0, 0.085, 1.60, 7632.8154, 2.1, 32, 0, 0.084, 0.22, 14392.0773, -0.7, 6, 0, 0.083, 6.22, 6028.4466, -4.0, -41, 0, 0.083, 0.63, -7909.9389, 2.8, 26, 0, 0.083, 5.20, -77.5523, 0, 0, 0, 0.082, 2.74, 8786.1467, -2.2, -19, 0, 0.080, 2.43, 9166.5428, -2.8, -26, 0, 0.080, 3.70, -25405.1732, 4.1, 27, 0, 0.078, 5.68, 48857.5200, 5.4, 106, -1, 0.077, 1.85, 8315.5735, -2.2, -19, 0, 0.075, 5.46, -18191.1103, 1.9, 8, 0, 0.075, 1.41, -16238.6304, 1.3, 1, 0, 0.074, 5.06, 40110.0761, -0.4, 30, 0, 0.072, 2.10, 64.4343, -3.7, -44, 0, 0.071, 2.17, 37671.2695, -3.5, -6, 0, 0.069, 1.71, 16693.4313, -0.7, 6, 0, 0.069, 3.33, -26100.7028, -8.3, -119, 1, 0.068, 1.09, 8329.4028, 1.5, 25, 0, 0.068, 3.62, 8327.9801, 1.5, 25, 0, 0.068, 2.41, 16833.1509, -1.0, 3, 0, 0.067, 3.40, 24709.2971, -3.5, -20, 0, 0.067, 1.65, 8346.7156, -0.3, 3, 0, 0.066, 2.61, 22547.2677, 1.5, 39, 0, 0.066, 3.50, 15576.5113, -1.0, 3, 0, 0.065, 5.76, 33037.9886, -2.0, 5, 0, 0.065, 4.58, 8322.1325, -0.3, 3, 0, 0.065, 6.20, 17913.9868, 3.0, 50, 0, 0.065, 1.50, 22685.8295, -1.0, 9, 0, 0.065, 2.37, 7180.3058, -1.9, -15, 0, 0.064, 1.06, 30943.5332, 2.4, 56, 0, 0.064, 1.89, 8288.8765, 1.5, 25, 0, 0.064, 4.70, 6.0335, 0.3, 4, 0, 0.063, 2.83, 8368.5063, 1.5, 25, 0, 0.063, 5.66, -2580.7819, 0.7, 7, 0, 0.062, 3.78, 7056.3285, -2.2, -19, 0, 0.061, 1.49, 8294.9100, 1.8, 29, 0, 0.061, 0.12, -10281.1714, -0.9, -18, 0, 0.061, 3.06, -8362.4729, -1.2, -21, 0, 0.061, 4.43, 8170.9571, 1.5, 25, 0, 0.059, 5.78, -13.1179, -3.7, -44, 0, 0.059, 5.97, 6625.5702, -2.2, -19, 0, 0.058, 5.01, -0.5080, -0.3, 0, 0, 0.058, 2.73, 7161.0938, -2.2, -19, 0, 0.057, 0.19, 7214.0629, -2.2, -19, 0, 0.057, 4.00, 22199.5029, -4.7, -35, 0, 0.057, 5.38, 8119.1420, 5.8, 76, 0, 0.056, 1.07, 7542.6495, 1.5, 25, 0, 0.056, 0.28, 8486.4258, 1.5, 25, 0, 0.054, 4.19, 16655.0816, 4.6, 75, 0, 0.053, 0.72, 7267.0320, -2.2, -19, 0, 0.053, 3.12, 12.6192, 0.6, 7, 0, 0.052, 2.99, -32896.013, -1.8, -49, 0, 0.052, 3.46, 1097.708, 0, 0, 0, 0.051, 5.37, -6443.786, -1.6, -25, 0, 0.051, 1.35, 7789.401, -2.2, -19, 0, 0.051, 5.83, 40042.502, 0.2, 38, 0, 0.051, 3.63, 9114.733, 1.5, 25, 0, 0.050, 1.51, 8504.484, -2.5, -22, 0, 0.050, 5.23, 16659.684, 1.5, 25, 0, 0.050, 1.15, 7247.820, -2.5, -23, 0, 0.047, 0.25, -1290.421, 0.3, 0, 0, 0.047, 4.67, -32686.464, -6.1, -100, 0, 0.047, 3.49, 548.678, 0, 0, 0, 0.047, 2.37, 6663.308, -2.2, -19, 0, 0.046, 0.98, 1572.084, 0, 0, 0, 0.046, 2.04, 14954.262, -0.7, 6, 0, 0.046, 3.72, 6691.693, -2.2, -19, 0, 0.045, 6.19, -235.287, 0, 0, 0, 0.044, 2.96, 32967.001, -0.1, 27, 0, 0.044, 3.82, -1671.943, -5.6, -66, 0, 0.043, 5.82, 1179.063, 0, 0, 0, 0.043, 0.07, 34152.617, 1.7, 49, 0, 0.043, 3.71, 6514.773, -0.3, 0, 0, 0.043, 5.62, 15.732, -2.5, -23, 0, 0.043, 5.80, 8351.233, -2.2, -19, 0, 0.042, 0.27, 7740.199, 1.5, 25, 0, 0.042, 6.14, 15385.020, -0.7, 6, 0, 0.042, 6.13, 7285.051, -4.1, -41, 0, 0.041, 1.27, 32757.451, 4.2, 78, 0, 0.041, 4.46, 8275.722, 1.5, 25, 0, 0.040, 0.23, 8381.661, 1.5, 25, 0, 0.040, 5.87, -766.864, 2.5, 29, 0, 0.040, 1.66, 254.431, 0, 0, 0, 0.040, 0.40, 9027.981, -0.4, 0, 0, 0.040, 2.96, 7777.936, 1.5, 25, 0, 0.039, 4.67, 33943.068, 6.1, 100, 0, 0.039, 3.52, 8326.062, 1.5, 25, 0, 0.039, 3.75, 21013.887, -6.5, -57, 0, 0.039, 5.60, 606.978, 0, 0, 0, 0.039, 1.19, 8331.321, 1.5, 25, 0, 0.039, 2.84, 7211.433, -2.2, -19, 0, 0.038, 0.67, 7216.693, -2.2, -19, 0, 0.038, 6.22, 25161.867, 0.6, 28, 0, 0.038, 4.40, 7806.322, 1.5, 25, 0, 0.038, 4.16, 9179.168, -2.2, -19, 0, 0.037, 4.73, 14991.999, -0.7, 6, 0, 0.036, 0.35, 67.514, -0.6, -7, 0, 0.036, 3.70, 25266.611, -1.6, 0, 0, 0.036, 5.39, 16328.796, -0.7, 6, 0, 0.035, 1.44, 7174.248, -2.2, -19, 0, 0.035, 5.00, 15684.730, -4.4, -38, 0, 0.035, 0.39, -15.419, -2.2, -19, 0, 0.035, 6.07, 15020.385, -0.7, 6, 0, 0.034, 6.01, 7371.797, -2.2, -19, 0, 0.034, 0.96, -16623.626, -3.4, -54, 0, 0.033, 6.24, 9479.368, 1.5, 25, 0, 0.033, 3.21, 23661.896, 5.2, 82, 0, 0.033, 4.06, 8311.418, -2.2, -19, 0, 0.033, 2.40, 1965.105, 0, 0, 0, 0.033, 5.17, 15489.785, -0.7, 6, 0, 0.033, 5.03, 21986.540, 0.9, 31, 0, 0.033, 4.10, 16691.140, 2.7, 46, 0, 0.033, 5.13, 47114.589, 1.7, 63, 0, 0.033, 4.45, 8917.184, 1.5, 25, 0, 0.033, 4.23, 2.078, 0, 0, 0, 0.032, 2.33, 75.251, 1.5, 25, 0, 0.032, 2.10, 7253.878, -2.2, -19, 0, 0.032, 3.11, -0.224, 1.5, 25, 0, 0.032, 4.43, 16640.462, -0.7, 6, 0, 0.032, 5.68, 8328.363, 0, 0, 0, 0.031, 5.32, 8329.020, 3.0, 50, 0, 0.031, 3.70, 16118.093, -0.7, 6, 0, 0.030, 3.67, 16721.817, -0.7, 6, 0, 0.030, 5.27, -1881.492, -1.2, -15, 0, 0.030, 5.72, 8157.839, -2.2, -19, 0, 0.029, 5.73, -18400.313, -6.7, -94, 0, 0.029, 2.76, 16.000, -2.2, -19, 0, 0.029, 1.75, 8879.447, 1.5, 25, 0, 0.029, 0.32, 8851.061, 1.5, 25, 0, 0.029, 0.90, 14704.903, 3.7, 57, 0, 0.028, 2.90, 15595.723, -0.7, 6, 0, 0.028, 5.88, 16864.631, 0.2, 24, 0, 0.028, 0.63, 16869.234, -2.8, -26, 0, 0.028, 4.04, -18609.863, -2.4, -43, 0, 0.027, 5.83, 6727.736, -5.9, -63, 0, 0.027, 6.12, 418.752, 4.3, 51, 0, 0.027, 0.14, 41157.131, 3.9, 81, 0, 0.026, 3.80, 15.542, 0, 0, 0, 0.026, 1.68, 50181.698, 4.8, 99, -1, 0.026, 0.32, 315.469, 0, 0, 0, 0.025, 5.67, 19.188, 0.3, 0, 0, 0.025, 3.16, 62.133, -2.2, -19, 0, 0.025, 3.76, 15502.939, -0.7, 6, 0, 0.025, 4.53, 45999.961, -2.0, 19, 0, 0.024, 3.21, 837.851, -4.4, -51, 0, 0.024, 2.82, 38157.596, 0.3, 37, 0, 0.024, 5.21, 15540.124, -0.7, 6, 0, 0.024, 0.26, 14218.576, 0, 13, 0, 0.024, 3.01, 15545.384, -0.7, 6, 0, 0.024, 1.16, -17424.247, -0.6, -21, 0, 0.023, 2.34, -67.574, 0.6, 7, 0, 0.023, 2.44, 18.024, -1.9, -22, 0, 0.023, 3.70, 469.400, 0, 0, 0, 0.023, 0.72, 7136.511, -2.2, -19, 0, 0.023, 4.50, 15582.569, -0.7, 6, 0, 0.023, 2.80, -16586.395, -4.9, -72, 0, 0.023, 1.51, 80.182, 0, 0, 0, 0.023, 1.09, 5261.583, -1.5, -12, 0, 0.023, 0.56, 54956.954, -0.5, 44, 0, 0.023, 4.01, 8550.860, -2.2, -19, 0, 0.023, 4.46, 38995.448, -4.1, -14, 0, 0.023, 3.82, 2358.126, 0, 0, 0, 0.022, 3.77, 32271.125, 0.5, 34, 0, 0.022, 0.82, 15935.775, -0.7, 6, 0, 0.022, 1.07, 24013.421, -2.9, -13, 0, 0.022, 0.40, 8940.078, -2.2, -19, 0, 0.022, 2.06, 15700.489, -0.7, 6, 0, 0.022, 4.27, 15124.002, -5.0, -45, 0, 0.021, 1.16, 56071.583, 3.2, 88, 0, 0.021, 5.58, 9572.189, -2.2, -19, 0, 0.020, 1.70, -17.273, -3.7, -44, 0, 0.020, 3.05, 214.617, 0, 0, 0, 0.020, 4.41, 8391.048, -2.2, -19, 0, 0.020, 5.95, 23869.145, 2.4, 56, 0, 0.020, 0.42, 40947.927, -4.7, -21, 0, 0.019, 1.39, 5818.897, 0.3, 10, 0, 0.019, 0.71, 23873.747, -0.7, 6, 0, 0.019, 2.81, 7291.615, -2.2, -19, 0, 0.019, 5.09, 8428.018, -2.2, -19, 0, 0.019, 4.14, 6518.187, -1.6, -12, 0, 0.019, 3.85, 21.330, 0, 0, 0, 0.018, 0.66, 14445.046, -0.7, 6, 0, 0.018, 1.65, 0.966, -4.0, -48, 0, 0.018, 5.64, -17143.709, -6.8, -94, 0, 0.018, 6.01, 7736.432, -2.2, -19, 0, 0.018, 2.74, 31153.083, -1.9, 5, 0, 0.018, 4.58, 6116.355, -2.2, -19, 0, 0.018, 2.28, 46.401, 0.3, 0, 0, 0.018, 3.80, 10213.597, 1.4, 25, 0, 0.018, 2.84, 56281.132, -1.1, 36, 0, 0.018, 3.53, 8249.062, 1.5, 25, 0, 0.017, 4.43, 20871.911, -3, -13, 0, 0.017, 4.44, 627.596, 0, 0, 0, 0.017, 1.85, 628.308, 0, 0, 0, 0.017, 1.19, 8408.321, 2, 25, 0, 0.017, 1.95, 7214.056, -2, -19, 0, 0.017, 1.57, 7214.070, -2, -19, 0, 0.017, 1.65, 13870.811, -6, -60, 0, 0.017, 0.30, 22.542, -4, -44, 0, 0.017, 2.62, -119.445, 0, 0, 0, 0.016, 4.87, 5747.909, 2, 32, 0, 0.016, 4.45, 14339.108, -1, 6, 0, 0.016, 1.83, 41366.680, 0, 30, 0, 0.016, 4.53, 16309.618, -3, -23, 0, 0.016, 2.54, 15542.754, -1, 6, 0, 0.016, 6.05, 1203.646, 0, 0, 0, 0.015, 5.2, 2751.147, 0, 0, 0, 0.015, 1.8, -10699.924, -5, -69, 0, 0.015, 0.4, 22824.391, -3, -20, 0, 0.015, 2.1, 30666.756, -6, -39, 0, 0.015, 2.1, 6010.417, -2, -19, 0, 0.015, 0.7, -23729.470, -5, -75, 0, 0.015, 1.4, 14363.691, -1, 6, 0, 0.015, 5.8, 16900.689, -2, 0, 0, 0.015, 5.2, 23800.458, 3, 53, 0, 0.015, 5.3, 6035.000, -2, -19, 0, 0.015, 1.2, 8251.139, 2, 25, 0, 0.015, 3.6, -8.860, 0, 0, 0, 0.015, 0.8, 882.739, 0, 0, 0, 0.015, 3.0, 1021.329, 0, 0, 0, 0.015, 0.6, 23296.107, 1, 31, 0, 0.014, 5.4, 7227.181, 2, 25, 0, 0.014, 0.1, 7213.352, -2, -19, 0, 0.014, 4.0, 15506.706, 3, 50, 0, 0.014, 3.4, 7214.774, -2, -19, 0, 0.014, 4.6, 6665.385, -2, -19, 0, 0.014, 0.1, -8.636, -2, -22, 0, 0.014, 3.1, 15465.202, -1, 6, 0, 0.014, 4.9, 508.863, 0, 0, 0, 0.014, 3.5, 8406.244, 2, 25, 0, 0.014, 1.3, 13313.497, -8, -82, 0, 0.014, 2.8, 49276.619, -3, 0, 0, 0.014, 0.1, 30528.194, -3, -10, 0, 0.013, 1.7, 25128.050, 1, 31, 0, 0.013, 2.9, 14128.405, -1, 6, 0, 0.013, 3.4, 57395.761, 3, 80, 0, 0.013, 2.7, 13029.546, -1, 6, 0, 0.013, 3.9, 7802.556, -2, -19, 0, 0.013, 1.6, 8258.802, -2, -19, 0, 0.013, 2.2, 8417.709, -2, -19, 0, 0.013, 0.7, 9965.210, -2, -19, 0, 0.013, 3.4, 50391.247, 0, 48, 0, 0.013, 3.0, 7134.433, -2, -19, 0, 0.013, 2.9, 30599.182, -5, -31, 0, 0.013, 3.6, -9723.857, 1, 0, 0, 0.013, 4.8, 7607.084, -2, -19, 0, 0.012, 0.8, 23837.689, 1, 35, 0, 0.012, 3.6, 4.409, -4, -44, 0, 0.012, 5.0, 16657.031, 3, 50, 0, 0.012, 4.4, 16657.735, 3, 50, 0, 0.012, 1.1, 15578.803, -4, -38, 0, 0.012, 6.0, -11.490, 0, 0, 0, 0.012, 1.9, 8164.398, 0, 0, 0, 0.012, 2.4, 31852.372, -4, -17, 0, 0.012, 2.4, 6607.085, -2, -19, 0, 0.012, 4.2, 8359.870, 0, 0, 0, 0.012, 0.5, 5799.713, -2, -19, 0, 0.012, 2.7, 7220.622, 0, 0, 0, 0.012, 4.3, -139.720, 0, 0, 0, 0.012, 2.3, 13728.836, -2, -16, 0, 0.011, 3.6, 14912.146, 1, 31, 0, 0.011, 4.7, 14916.748, -2, -19, 0],
        [1.67680, 4.66926, 628.301955, -0.0266, 0.1, -0.005, 0.51642, 3.3721, 6585.760910, -2.158, -18.9, 0.09, 0.41383, 5.7277, 14914.452335, -0.635, 6.2, -0.04, 0.37115, 3.9695, 7700.389469, 1.550, 25.0, -0.12, 0.27560, 0.7416, 8956.993380, 1.496, 25.1, -0.13, 0.24599, 4.2253, -2.301200, 1.523, 25.1, -0.12, 0.07118, 0.1443, 7842.36482, -2.211, -19, 0.08, 0.06128, 2.4998, 16171.05625, -0.688, 6, 0, 0.04516, 0.443, 8399.67910, -0.36, 3, 0, 0.04048, 5.771, 14286.15038, -0.61, 6, 0, 0.03747, 4.626, 1256.60391, -0.05, 0, 0, 0.03707, 3.415, 5957.45895, -2.13, -19, 0.1, 0.03649, 1.800, 23243.14376, 0.89, 31, -0.2, 0.02438, 0.042, 16029.08089, 3.07, 50, -0.2, 0.02165, 1.017, -1742.93051, -3.68, -44, 0.2, 0.01923, 3.097, 17285.68480, 3.02, 50, -0.3, 0.01692, 1.280, 0.3286, 1.52, 25, -0.1, 0.01361, 0.298, 8326.3902, 3.05, 50, -0.2, 0.01293, 4.013, 7072.0875, 1.58, 25, -0.1, 0.01276, 4.413, 8330.9926, 0, 0, 0, 0.01270, 0.101, 8470.6668, -2.24, -19, 0.1, 0.01097, 1.203, 22128.5152, -2.82, -13, 0, 0.01088, 2.545, 15542.7543, -0.66, 6, 0, 0.00835, 0.190, 7214.0629, -2.18, -19, 0.1, 0.00734, 4.855, 24499.7477, 0.83, 31, -0.2, 0.00686, 5.130, 13799.8238, -4.34, -38, 0.2, 0.00631, 0.930, -486.3266, -3.73, -44, 0, 0.00585, 0.699, 9585.2953, 1.5, 25, 0, 0.00566, 4.073, 8328.3391, 1.5, 25, 0, 0.00566, 0.638, 8329.0437, 1.5, 25, 0, 0.00539, 2.472, -1952.4800, 0.6, 7, 0, 0.00509, 2.88, -0.7113, 0, 0, 0, 0.00469, 3.56, 30457.2066, -1.3, 12, 0, 0.00387, 0.78, -0.3523, 0, 0, 0, 0.00378, 1.84, 22614.8418, 0.9, 31, 0, 0.00362, 5.53, -695.8761, 0.6, 7, 0, 0.00317, 2.80, 16728.3705, 1.2, 28, 0, 0.00303, 6.07, 157.7344, 0, 0, 0, 0.00300, 2.53, 33.7570, -0.3, -4, 0, 0.00295, 4.16, 31571.8352, 2.4, 56, 0, 0.00289, 5.98, 7211.7617, -0.7, 6, 0, 0.00285, 2.06, 15540.4531, 0.9, 31, 0, 0.00283, 2.65, 2.6298, 0, 0, 0, 0.00282, 6.17, 15545.0555, -2.2, -19, 0, 0.00278, 1.23, -39.8149, 0, 0, 0, 0.00272, 3.82, 7216.3641, -3.7, -44, 0, 0.00270, 4.37, 70.9877, -1.9, -22, 0, 0.00256, 5.81, 13657.8484, -0.6, 6, 0, 0.00244, 5.64, -0.2237, 1.5, 25, 0, 0.00240, 2.96, 8311.7707, -2.2, -19, 0, 0.00239, 0.87, -33.7814, 0.3, 4, 0, 0.00216, 2.31, 15.9995, -2.2, -19, 0, 0.00186, 3.46, 5329.1570, -2.1, -19, 0, 0.00169, 2.40, 24357.772, 4.6, 75, 0, 0.00161, 5.80, 8329.403, 1.5, 25, 0, 0.00161, 5.20, 8327.980, 1.5, 25, 0, 0.00160, 4.26, 23385.119, -2.9, -13, 0, 0.00156, 1.26, 550.755, 0, 0, 0, 0.00155, 1.25, 21500.213, -2.8, -13, 0, 0.00152, 0.60, -16.921, -3.7, -44, 0, 0.00150, 2.71, -79.630, 0, 0, 0, 0.00150, 5.29, 15.542, 0, 0, 0, 0.00148, 1.06, -2371.232, -3.7, -44, 0, 0.00141, 0.77, 8328.691, 1.5, 25, 0, 0.00141, 3.67, 7143.075, -0.3, 0, 0, 0.00138, 5.45, 25614.376, 4.5, 75, 0, 0.00129, 4.90, 23871.446, 0.9, 31, 0, 0.00126, 4.03, 141.975, -3.8, -44, 0, 0.00124, 6.01, 522.369, 0, 0, 0, 0.00120, 4.94, -10071.622, -5.2, -69, 0, 0.00118, 5.07, -15.419, -2.2, -19, 0, 0.00107, 3.49, 23452.693, -3.4, -20, 0, 0.00104, 4.78, 17495.234, -1.3, 0, 0, 0.00103, 1.44, -18.049, -2.2, -19, 0, 0.00102, 5.63, 15542.402, -0.7, 6, 0, 0.00102, 2.59, 15543.107, -0.7, 6, 0, 0.00100, 4.11, -6.559, -1.9, -22, 0, 0.00097, 0.08, 15400.779, 3.1, 50, 0, 0.00096, 5.84, 31781.385, -1.9, 5, 0, 0.00094, 1.08, 8328.363, 0, 0, 0, 0.00094, 2.46, 16799.358, -0.7, 6, 0, 0.00094, 1.69, 6376.211, 2.2, 32, 0, 0.00093, 3.64, 8329.020, 3.0, 50, 0, 0.00093, 2.65, 16655.082, 4.6, 75, 0, 0.00090, 1.90, 15056.428, -4.4, -38, 0, 0.00089, 1.59, 52.969, 0, 0, 0, 0.00088, 2.02, -8257.704, -3.4, -47, 0, 0.00088, 3.02, 7213.711, -2.2, -19, 0, 0.00087, 0.50, 7214.415, -2.2, -19, 0, 0.00087, 0.49, 16659.684, 1.5, 25, 0, 0.00082, 5.64, -4.931, 1.5, 25, 0, 0.00079, 5.17, 13171.522, -4.3, -38, 0, 0.00076, 3.60, 29828.905, -1.3, 12, 0, 0.00076, 4.08, 24567.322, 0.3, 24, 0, 0.00076, 4.58, 1884.906, -0.1, 0, 0, 0.00073, 0.33, 31713.811, -1.4, 12, 0, 0.00073, 0.93, 32828.439, 2.4, 56, 0, 0.00071, 5.91, 38785.898, 0.2, 37, 0, 0.00069, 2.20, 15613.742, -2.5, -16, 0, 0.00066, 3.87, 15.732, -2.5, -23, 0, 0.00066, 0.86, 25823.926, 0.2, 24, 0, 0.00065, 2.52, 8170.957, 1.5, 25, 0, 0.00063, 0.18, 8322.132, -0.3, 0, 0, 0.00060, 5.84, 8326.062, 1.5, 25, 0, 0.00060, 5.15, 8331.321, 1.5, 25, 0, 0.00060, 2.18, 8486.426, 1.5, 25, 0, 0.00058, 2.30, -1.731, -4, -44, 0, 0.00058, 5.43, 14357.138, -2, -16, 0, 0.00057, 3.09, 8294.910, 2, 29, 0, 0.00057, 4.67, -8362.473, -1, -21, 0, 0.00056, 4.15, 16833.151, -1, 0, 0, 0.00054, 1.93, 7056.329, -2, -19, 0, 0.00054, 5.27, 8315.574, -2, -19, 0, 0.00052, 5.6, 8311.418, -2, -19, 0, 0.00052, 2.7, -77.552, 0, 0, 0, 0.00051, 4.3, 7230.984, 2, 25, 0, 0.00050, 0.4, -0.508, 0, 0, 0, 0.00049, 5.4, 7211.433, -2, -19, 0, 0.00049, 4.4, 7216.693, -2, -19, 0, 0.00049, 4.3, 16864.631, 0, 24, 0, 0.00049, 2.2, 16869.234, -3, -26, 0, 0.00047, 6.1, 627.596, 0, 0, 0, 0.00047, 5.0, 12.619, 1, 7, 0, 0.00045, 4.9, -8815.018, -5, -69, 0, 0.00044, 1.6, 62.133, -2, -19, 0, 0.00042, 2.9, -13.118, -4, -44, 0, 0.00042, 4.1, -119.445, 0, 0, 0, 0.00041, 4.3, 22756.817, -3, -13, 0, 0.00041, 3.6, 8288.877, 2, 25, 0, 0.00040, 0.5, 6663.308, -2, -19, 0, 0.00040, 1.1, 8368.506, 2, 25, 0, 0.00039, 4.1, 6443.786, 2, 25, 0, 0.00039, 3.1, 16657.383, 3, 50, 0, 0.00038, 0.1, 16657.031, 3, 50, 0, 0.00038, 3.0, 16657.735, 3, 50, 0, 0.00038, 4.6, 23942.433, -1, 9, 0, 0.00037, 4.3, 15385.020, -1, 6, 0, 0.00037, 5.0, 548.678, 0, 0, 0, 0.00036, 1.8, 7213.352, -2, -19, 0, 0.00036, 1.7, 7214.774, -2, -19, 0, 0.00035, 1.1, 7777.936, 2, 25, 0, 0.00035, 1.6, -8.860, 0, 0, 0, 0.00035, 4.4, 23869.145, 2, 56, 0, 0.00035, 2.0, 6691.693, -2, -19, 0, 0.00034, 1.3, -1185.616, -2, -22, 0, 0.00034, 2.2, 23873.747, -1, 6, 0, 0.00033, 2.0, -235.287, 0, 0, 0, 0.00033, 3.1, 17913.987, 3, 50, 0, 0.00033, 1.0, 8351.233, -2, -19, 0],
        [0.004870, 4.6693, 628.30196, -0.027, 0, -0.01, 0.002280, 2.6746, -2.30120, 1.523, 25, -0.12, 0.001500, 3.372, 6585.76091, -2.16, -19, 0.1, 0.001200, 5.728, 14914.45233, -0.64, 6, 0, 0.001080, 3.969, 7700.38947, 1.55, 25, -0.1, 0.000800, 0.742, 8956.99338, 1.50, 25, -0.1, 0.000254, 6.002, 0.3286, 1.52, 25, -0.1, 0.000210, 0.144, 7842.3648, -2.21, -19, 0, 0.000180, 2.500, 16171.0562, -0.7, 6, 0, 0.000130, 0.44, 8399.6791, -0.4, 3, 0, 0.000126, 5.03, 8326.3902, 3.0, 50, 0, 0.000120, 5.77, 14286.1504, -0.6, 6, 0, 0.000118, 5.96, 8330.9926, 0, 0, 0, 0.000110, 1.80, 23243.1438, 0.9, 31, 0, 0.000110, 3.42, 5957.4590, -2.1, -19, 0, 0.000110, 4.63, 1256.6039, -0.1, 0, 0, 0.000099, 4.70, -0.7113, 0, 0, 0, 0.000070, 0.04, 16029.0809, 3.1, 50, 0, 0.000070, 5.14, 8328.3391, 1.5, 25, 0, 0.000070, 5.85, 8329.0437, 1.5, 25, 0, 0.000060, 1.02, -1742.9305, -3.7, -44, 0, 0.000060, 3.10, 17285.6848, 3.0, 50, 0, 0.000054, 5.69, -0.352, 0, 0, 0, 0.000043, 0.52, 15.542, 0, 0, 0, 0.000041, 2.03, 2.630, 0, 0, 0, 0.000040, 0.10, 8470.667, -2.2, -19, 0, 0.000040, 4.01, 7072.088, 1.6, 25, 0, 0.000036, 2.93, -8.860, -0.3, 0, 0, 0.000030, 1.20, 22128.515, -2.8, -13, 0, 0.000030, 2.54, 15542.754, -0.7, 6, 0, 0.000027, 4.43, 7211.762, -0.7, 6, 0, 0.000026, 0.51, 15540.453, 0.9, 31, 0, 0.000026, 1.44, 15545.055, -2.2, -19, 0, 0.000025, 5.37, 7216.364, -3.7, -44, 0],
        [0.00001200, 1.041, -2.3012, 1.52, 25, -0.1, 0.00000170, 0.31, -0.711, 0, 0, 0]
      ],
      QI_KB:[1640650.479938, 15.21842500,
        1642476.703182, 15.21874996,
        1683430.515601, 15.218750011,
        1752157.640664, 15.218749978,
        1807675.003759, 15.218620279,
        1883627.765182, 15.218612292,
        1907369.128100, 15.218449176,
        1936603.140413, 15.218425000,
        1939145.524180, 15.218466998,
        1947180.798300, 15.218524844,
        1964362.041824, 15.218533526,
        1987372.340971, 15.218513908,
        1999653.819126, 15.218530782,
        2007445.469786, 15.218535181,
        2021324.917146, 15.218526248,
        2047257.232342, 15.218519654,
        2070282.898213, 15.218425000,
        2073204.872850, 15.218515221,
        2080144.500926, 15.218530782,
        2086703.688963, 15.218523776,
        2110033.182763, 15.218425000,
        2111190.300888, 15.218425000,
        2113731.271005, 15.218515671,
        2120670.840263, 15.218425000,
        2123973.309063, 15.218425000,
        2125068.997336, 15.218477932,
        2136026.312633, 15.218472436,
        2156099.495538, 15.218425000,
        2159021.324663, 15.218425000,
        2162308.575254, 15.218461742,
        2178485.706538, 15.218425000,
        2178759.662849, 15.218445786,
        2185334.020800, 15.218425000,
        2187525.481425, 15.218425000,
        2188621.191481, 15.218437494,
        2322147.76
      ],
      QB:_decode('FrcFs22AFsckF2tsDtFqEtF1posFdFgiFseFtmelpsEfhkF2anmelpFlF1ikrotcnEqEq2FfqmcDsrFor22FgFrcgDscFs22FgEeFtE2sfFs22sCoEsaF2tsD1FpeE2eFsssEciFsFnmelpFcFhkF2tcnEqEpFgkrotcnEqrEtFermcDsrE222FgBmcmr22DaEfnaF222sD1FpeForeF2tssEfiFpEoeFssD1iFstEqFppDgFstcnEqEpFg11FscnEqrAoAF2ClAEsDmDtCtBaDlAFbAEpAAAAAD2FgBiBqoBbnBaBoAAAAAAAEgDqAdBqAFrBaBoACdAAf1AACgAAAeBbCamDgEifAE2AABa1C1BgFdiAAACoCeE1ADiEifDaAEqAAFe1AcFbcAAAAAF1iFaAAACpACmFmAAAAAAAACrDaAAADG0'),
      SHUO_KB:[1457698.231017, 29.53067166, 1546082.512234, 29.53085106, 1640640.735300, 29.53060000, 1642472.151543, 29.53085439, 1683430.509300, 29.53086148, 1752148.041079, 29.53085097, 1807665.420323, 29.53059851, 1883618.114100, 29.53060000, 1907360.704700, 29.53060000, 1936596.224900, 29.53060000, 1939135.675300, 29.53060000, 1947168.00],
      SB:_decode('EqoFscDcrFpmEsF2DfFideFelFpFfFfFiaipqti1ksttikptikqckstekqttgkqttgkqteksttikptikq2fjstgjqttjkqttgkqtekstfkptikq2tijstgjiFkirFsAeACoFsiDaDiADc1AFbBfgdfikijFifegF1FhaikgFag1E2btaieeibggiffdeigFfqDfaiBkF1kEaikhkigeidhhdiegcFfakF1ggkidbiaedksaFffckekidhhdhdikcikiakicjF1deedFhFccgicdekgiFbiaikcfi1kbFibefgEgFdcFkFeFkdcfkF1kfkcickEiFkDacFiEfbiaejcFfffkhkdgkaiei1ehigikhdFikfckF1dhhdikcfgjikhfjicjicgiehdikcikggcifgiejF1jkieFhegikggcikFegiegkfjebhigikggcikdgkaFkijcfkcikfkcifikiggkaeeigefkcdfcfkhkdgkegieidhijcFfakhfgeidieidiegikhfkfckfcjbdehdikggikgkfkicjicjF1dbidikFiggcifgiejkiegkigcdiegfggcikdbgfgefjF1kfegikggcikdgFkeeijcfkcikfkekcikdgkabhkFikaffcfkhkdgkegbiaekfkiakicjhfgqdq2fkiakgkfkhfkfcjiekgFebicggbedF1jikejbbbiakgbgkacgiejkijjgigfiakggfggcibFifjefjF1kfekdgjcibFeFkijcfkfhkfkeaieigekgbhkfikidfcjeaibgekgdkiffiffkiakF1jhbakgdki1dj1ikfkicjicjieeFkgdkicggkighdF1jfgkgfgbdkicggfggkidFkiekgijkeigfiskiggfaidheigF1jekijcikickiggkidhhdbgcfkFikikhkigeidieFikggikhkffaffijhidhhakgdkhkijF1kiakF1kfheakgdkifiggkigicjiejkieedikgdfcggkigieeiejfgkgkigbgikicggkiaideeijkefjeijikhkiggkiaidheigcikaikffikijgkiahi1hhdikgjfifaakekighie1hiaikggikhkffakicjhiahaikggikhkijF1kfejfeFhidikggiffiggkigicjiekgieeigikggiffiggkidheigkgfjkeigiegikifiggkidhedeijcfkFikikhkiggkidhh1ehigcikaffkhkiggkidhh1hhigikekfiFkFikcidhh1hitcikggikhkfkicjicghiediaikggikhkijbjfejfeFhaikggifikiggkigiejkikgkgieeigikggiffiggkigieeigekijcijikggifikiggkideedeijkefkfckikhkiggkidhh1ehijcikaffkhkiggkidhh1hhigikhkikFikfckcidhh1hiaikgjikhfjicjicgiehdikcikggifikigiejfejkieFhegikggifikiggfghigkfjeijkhigikggifikiggkigieeijcijcikfksikifikiggkidehdeijcfdckikhkiggkhghh1ehijikifffffkhsFngErD1pAfBoDd1BlEtFqA2AqoEpDqElAEsEeB2BmADlDkqBtC1FnEpDqnEmFsFsAFnllBbFmDsDiCtDmAB2BmtCgpEplCpAEiBiEoFqFtEqsDcCnFtADnFlEgdkEgmEtEsCtDmADqFtAFrAtEcCqAE1BoFqC1F1DrFtBmFtAC2ACnFaoCgADcADcCcFfoFtDlAFgmFqBq2bpEoAEmkqnEeCtAE1bAEqgDfFfCrgEcBrACfAAABqAAB1AAClEnFeCtCgAADqDoBmtAAACbFiAAADsEtBqAB2FsDqpFqEmFsCeDtFlCeDtoEpClEqAAFrAFoCgFmFsFqEnAEcCqFeCtFtEnAEeFtAAEkFnErAABbFkADnAAeCtFeAfBoAEpFtAABtFqAApDcCGJ'),
      nutationLon2:function(t){
        var a = -1.742 * t;
        var t2 = t * t;
        var dl = 0;
        for (var i = 0, j = this.NUT_B.length; i < j; i += 5) {
          dl += (this.NUT_B[i + 3] + a) * Math.sin(this.NUT_B[i] + this.NUT_B[i + 1] * t + this.NUT_B[i + 2] * t2);
          a = 0;
        }
        return dl / 100 / this.SECOND_PER_RAD;
      },
      eLon:function(t,n){
        t /= 10;
        var v = 0;
        var tn = 1;
        var n1;
        var n2;
        var m;
        var c;
        var pn = 1;
        var n0;
        var m0 = this.XL0[pn + 1] - this.XL0[pn];
        for (var i = 0; i < 6; i++, tn *= t) {
          n1 = Math.floor(this.XL0[pn + i]);
          n2 = Math.floor(this.XL0[pn + 1 + i]);
          n0 = n2 - n1;
          if (n0 === 0) {
            continue;
          }
          if (n < 0) {
            m = n2;
          } else {
            m = Math.floor((3 * n * n0 / m0 + 0.5) + n1);
            if (i !== 0) {
              m += 3;
            }
            if (m > n2) {
              m = n2;
            }
          }
          c = 0;
          for (var j = n1; j < m; j += 3) {
            c += this.XL0[j] * Math.cos(this.XL0[j + 1] + t * this.XL0[j + 2]);
          }
          v += c * tn;
        }
        v /= this.XL0[0];
        var t2 = t * t;
        v += (-0.0728 - 2.7702 * t - 1.1019 * t2 - 0.0996 * t2 * t) / this.SECOND_PER_RAD;
        return v;
      },
      mLon:function(t,n){
        var ob = this.XL1;
        var obl = ob[0].length;
        var tn = 1;
        var v = 0;
        var j;
        var c;
        var t2 = t * t;
        var t3 = t2 * t;
        var t4 = t3 * t;
        var t5 = t4 * t;
        var tx = t - 10;
        v += (3.81034409 + 8399.684730072 * t - 3.319e-05 * t2 + 3.11e-08 * t3 - 2.033e-10 * t4) * this.SECOND_PER_RAD;
        v += 5028.792262 * t + 1.1124406 * t2 + 0.00007699 * t3 - 0.000023479 * t4 - 0.0000000178 * t5;
        if (tx > 0) {
          v += -0.866 + 1.43 * tx + 0.054 * tx * tx;
        }
        t2 /= 1e4;
        t3 /= 1e8;
        t4 /= 1e8;

        n *= 6;
        if (n < 0) {
          n = obl;
        }
        for (var i = 0, x = ob.length; i < x; i++, tn *= t) {
          var f = ob[i];
          var l = f.length;
          var m = Math.floor((n * l / obl + 0.5));
          if (i > 0) {
            m += 6;
          }
          if (m >= l) {
            m = l;
          }
          for (j = 0, c = 0; j < m; j += 6) {
            c += f[j] * Math.cos(f[j + 1] + t * f[j + 2] + t2 * f[j + 3] + t3 * f[j + 4] + t4 * f[j + 5]);
          }
          v += c * tn;
        }
        v /= this.SECOND_PER_RAD;
        return v;
      },
      gxcSunLon:function(t){
        var t2 = t * t;
        var v = -0.043126 + 628.301955 * t - 0.000002732 * t2;
        var e = 0.016708634 - 0.000042037 * t - 0.0000001267 * t2;
        return -20.49552 * (1 + e * Math.cos(v)) / this.SECOND_PER_RAD;
      },
      ev:function(t){
        var f = 628.307585 * t;
        return 628.332 + 21 * Math.sin(1.527 + f) + 0.44 * Math.sin(1.48 + f * 2) + 0.129 * Math.sin(5.82 + f) * t + 0.00055 * Math.sin(4.21 + f) * t * t;
      },
      saLon:function(t,n){
        return this.eLon(t, n) + this.nutationLon2(t) + this.gxcSunLon(t) + Math.PI;
      },
      dtExt:function(y,jsd){
        var dy = (y - 1820) / 100;
        return -20 + jsd * dy * dy;
      },
      dtCalc:function(y){
        var size = this.DT_AT.length;
        var y0 = this.DT_AT[size - 2];
        var t0 = this.DT_AT[size - 1];
        if (y >= y0) {
          var jsd = 31;
          if (y > y0 + 100) {
            return this.dtExt(y, jsd);
          }
          return this.dtExt(y, jsd) - (this.dtExt(y0, jsd) - t0) * (y0 + 100 - y) / 100;
        }
        var i;
        for (i = 0; i < size; i += 5) {
          if (y < this.DT_AT[i + 5]) {
            break;
          }
        }
        var t1 = (y - this.DT_AT[i]) / (this.DT_AT[i + 5] - this.DT_AT[i]) * 10;
        var t2 = t1 * t1;
        var t3 = t2 * t1;
        return this.DT_AT[i + 1] + this.DT_AT[i + 2] * t1 + this.DT_AT[i + 3] * t2 + this.DT_AT[i + 4] * t3;
      },
      dtT:function(t){
        return this.dtCalc(t / 365.2425 + 2000) / this.SECOND_PER_DAY;
      },
      mv:function(t){
        var v = 8399.71 - 914 * Math.sin(0.7848 + 8328.691425 * t + 0.0001523 * t * t);
        v -= 179 * Math.sin(2.543 + 15542.7543 * t) + 160 * Math.sin(0.1874 + 7214.0629 * t) + 62 * Math.sin(3.14 + 16657.3828 * t) + 34 * Math.sin(4.827 + 16866.9323 * t) + 22 * Math.sin(4.9 + 23871.4457 * t) + 12 * Math.sin(2.59 + 14914.4523 * t) + 7 * Math.sin(0.23 + 6585.7609 * t) + 5 * Math.sin(0.9 + 25195.624 * t) + 5 * Math.sin(2.32 - 7700.3895 * t) + 5 * Math.sin(3.88 + 8956.9934 * t) + 5 * Math.sin(0.49 + 7771.3771 * t);
        return v;
      },
      saLonT:function(w){
        var t;
        var v = 628.3319653318;
        t = (w - 1.75347 - Math.PI) / v;
        v = this.ev(t);
        t += (w - this.saLon(t, 10)) / v;
        v = this.ev(t);
        t += (w - this.saLon(t, -1)) / v;
        return t;
      },
      msaLon:function(t,mn,sn){
        return this.mLon(t, mn) + (-3.4E-6) - (this.eLon(t, sn) + this.gxcSunLon(t) + Math.PI);
      },
      msaLonT:function(w){
        var t;
        var v = 7771.37714500204;
        t = (w + 1.08472) / v;
        t += (w - this.msaLon(t, 3, 3)) / v;
        v = this.mv(t) - this.ev(t);
        t += (w - this.msaLon(t, 20, 10)) / v;
        t += (w - this.msaLon(t, -1, 60)) / v;
        return t;
      },
      saLonT2:function(w){
        var v = 628.3319653318;
        var t = (w - 1.75347 - Math.PI) / v;
        t -= (0.000005297 * t * t + 0.0334166 * Math.cos(4.669257 + 628.307585 * t) + 0.0002061 * Math.cos(2.67823 + 628.307585 * t) * t) / v;
        t += (w - ShouXingUtil.eLon(t, 8) - Math.PI + (20.5 + 17.2 * Math.sin(2.1824 - 33.75705 * t)) / this.SECOND_PER_RAD) / v;
        return t;
      },
      msaLonT2:function(w){
        var t;
        var l;
        var v = 7771.37714500204;
        t = (w + 1.08472) / v;
        var t2 = t * t;
        t -= (-0.00003309 * t2 + 0.10976 * Math.cos(0.784758 + 8328.6914246 * t + 0.000152292 * t2) + 0.02224 * Math.cos(0.18740 + 7214.0628654 * t - 0.00021848 * t2) - 0.03342 * Math.cos(4.669257 + 628.307585 * t)) / v;
        t2 = t * t;
        l = this.mLon(t, 20) - (4.8950632 + 628.3319653318 * t + 0.000005297 * t2 + 0.0334166 * Math.cos(4.669257 + 628.307585 * t) + 0.0002061 * Math.cos(2.67823 + 628.307585 * t) * t + 0.000349 * Math.cos(4.6261 + 1256.61517 * t) - 20.5 / this.SECOND_PER_RAD);
        v = 7771.38 - 914 * Math.sin(0.7848 + 8328.691425 * t + 0.0001523 * t2) - 179 * Math.sin(2.543 + 15542.7543 * t) - 160 * Math.sin(0.1874 + 7214.0629 * t);
        t += (w - l) / v;
        return t;
      },
      qiHigh:function(w){
        var t = this.saLonT2(w) * 36525;
        t = t - this.dtT(t) + this.ONE_THIRD;
        var v = ((t + 0.5) % 1) * this.SECOND_PER_DAY;
        if (v < 1200 || v > this.SECOND_PER_DAY - 1200) {
          t = this.saLonT(w) * 36525 - this.dtT(t) + this.ONE_THIRD;
        }
        return t;
      },
      shuoHigh:function(w){
        var t = this.msaLonT2(w) * 36525;
        t = t - this.dtT(t) + this.ONE_THIRD;
        var v = ((t + 0.5) % 1) * this.SECOND_PER_DAY;
        if (v < 1800 || v > this.SECOND_PER_DAY - 1800) {
          t = this.msaLonT(w) * 36525 - this.dtT(t) + this.ONE_THIRD;
        }
        return t;
      },
      qiLow:function(w){
        var v = 628.3319653318;
        var t = (w - 4.895062166) / v;
        t -= (53 * t * t + 334116 * Math.cos(4.67 + 628.307585 * t) + 2061 * Math.cos(2.678 + 628.3076 * t) * t) / v / 10000000;
        var n = 48950621.66 + 6283319653.318 * t + 53 * t * t + 334166 * Math.cos(4.669257 + 628.307585 * t) + 3489 * Math.cos(4.6261 + 1256.61517 * t) + 2060.6 * Math.cos(2.67823 + 628.307585 * t) * t - 994 - 834 * Math.sin(2.1824 - 33.75705 * t);
        t -= (n / 10000000 - w) / 628.332 + (32 * (t + 1.8) * (t + 1.8) - 20) / this.SECOND_PER_DAY / 36525;
        return t * 36525 + this.ONE_THIRD;
      },
      shuoLow:function(w){
        var v = 7771.37714500204;
        var t = (w + 1.08472) / v;
        t -= (-0.0000331 * t * t + 0.10976 * Math.cos(0.785 + 8328.6914 * t) + 0.02224 * Math.cos(0.187 + 7214.0629 * t) - 0.03342 * Math.cos(4.669 + 628.3076 * t)) / v + (32 * (t + 1.8) * (t + 1.8) - 20) / this.SECOND_PER_DAY / 36525;
        return t * 36525 + this.ONE_THIRD;
      },
      calcShuo:function(jd){
        var size = this.SHUO_KB.length;
        var d = 0;
        var pc = 14;
        var i;
        jd += Solar.J2000;
        var f1 = this.SHUO_KB[0] - pc, f2 = this.SHUO_KB[size - 1] - pc, f3 = 2436935;
        if (jd < f1 || jd >= f3) {
          d = Math.floor(this.shuoHigh(Math.floor((jd + pc - 2451551) / 29.5306) * Math.PI * 2) + 0.5);
        } else if (jd >= f1 && jd < f2) {
          for (i = 0; i < size; i += 2) {
            if (jd + pc < this.SHUO_KB[i + 2]) {
              break;
            }
          }
          d = this.SHUO_KB[i] + this.SHUO_KB[i + 1] * Math.floor((jd + pc - this.SHUO_KB[i]) / this.SHUO_KB[i + 1]);
          d = Math.floor(d + 0.5);
          if (d === 1683460) {
            d++;
          }
          d -= Solar.J2000;
        } else if (jd >= f2 && jd < f3) {
          d = Math.floor(this.shuoLow(Math.floor((jd + pc - 2451551) / 29.5306) * Math.PI * 2) + 0.5);
          var from = Math.floor((jd - f2) / 29.5306);
          var n = this.SB.substring(from, from+1);
          if ('1' === n) {
            d += 1;
          } else if ('2' === n) {
            d -= 1;
          }
        }
        return d;
      },
      calcQi:function(jd){
        var size = this.QI_KB.length;
        var d = 0;
        var pc = 7, i;
        jd += Solar.J2000;
        var f1 = this.QI_KB[0] - pc, f2 = this.QI_KB[size - 1] - pc, f3 = 2436935;
        if (jd < f1 || jd >= f3) {
          d = Math.floor(this.qiHigh(Math.floor((jd + pc - 2451259) / 365.2422 * 24) * Math.PI / 12) + 0.5);
        } else if (jd >= f1 && jd < f2) {
          for (i = 0; i < size; i += 2) {
            if (jd + pc < this.QI_KB[i + 2]) {
              break;
            }
          }
          d = this.QI_KB[i] + this.QI_KB[i + 1] * Math.floor((jd + pc - this.QI_KB[i]) / this.QI_KB[i + 1]);
          d = Math.floor(d + 0.5);
          if (d === 1683460) {
            d++;
          }
          d -= Solar.J2000;
        } else if (jd >= f2 && jd < f3) {
          d = Math.floor(this.qiLow(Math.floor((jd + pc - 2451259) / 365.2422 * 24) * Math.PI / 12) + 0.5);
          var from = Math.floor((jd - f2) / 365.2422 * 24);
          var n = this.QB.substring(from, from + 1);
          if ('1' === n) {
            d += 1;
          } else if ('2' === n) {
            d -= 1;
          }
        }
        return d;
      },
      qiAccurate:function(w){
        var t = this.saLonT(w) * 36525;
        return t - this.dtT(t) + this.ONE_THIRD;
      },
      qiAccurate2:function(jd){
        var d = Math.PI / 12;
        var w = Math.floor((jd + 293) / 365.2422 * 24) * d;
        var a = this.qiAccurate(w);
        if (a - jd > 5) {
          return this.qiAccurate(w - d);
        }
        if (a - jd < -5) {
          return this.qiAccurate(w + d);
        }
        return a;
      }
    };
  })();
  var SolarUtil = (function(){
    return {
      WEEK:['{w.sun}', '{w.mon}', '{w.tues}', '{w.wed}', '{w.thur}', '{w.fri}', '{w.sat}'],
      DAYS_OF_MONTH:[31,28,31,30,31,30,31,31,30,31,30,31],
      XINGZUO:['{xz.aries}', '{xz.taurus}', '{xz.gemini}', '{xz.cancer}', '{xz.leo}', '{xz.virgo}', '{xz.libra}', '{xz.scorpio}', '{xz.sagittarius}', '{xz.capricornus}', '{xz.aquarius}', '{xz.pisces}'],
      FESTIVAL: {
        '1-1': '{jr.yuanDan}',
        '2-14': '{jr.qingRen}',
        '3-8': '{jr.fuNv}',
        '3-12': '{jr.zhiShu}',
        '3-15': '{jr.xiaoFei}',
        '4-1': '{jr.yuRen}',
        '5-1': '{jr.wuYi}',
        '5-4': '{jr.qingNian}',
        '6-1': '{jr.erTong}',
        '7-1': '{jr.jianDang}',
        '8-1': '{jr.jianJun}',
        '9-10': '{jr.jiaoShi}',
        '10-1': '{jr.guoQing}',
        '10-31': '{jr.wanShengYe}',
        '11-1': '{jr.wanSheng}',
        '12-24': '{jr.pingAn}',
        '12-25': '{jr.shengDan}'
      },
      OTHER_FESTIVAL:{
        '1-8':['周恩来逝世纪念日'],
        '1-10':['中国人民警察节'],
        '1-14':['日记情人节'],
        '1-21':['列宁逝世纪念日'],
        '1-26':['国际海关日'],
        '1-27':['国际大屠杀纪念日'],
        '2-2':['世界湿地日'],
        '2-4':['世界抗癌日'],
        '2-7':['京汉铁路罢工纪念日'],
        '2-10':['国际气象节'],
        '2-19':['邓小平逝世纪念日'],
        '2-20':['世界社会公正日'],
        '2-21':['国际母语日'],
        '2-24':['第三世界青年日'],
        '3-1':['国际海豹日'],
        '3-3':['世界野生动植物日', '全国爱耳日'],
        '3-5':['周恩来诞辰纪念日', '中国青年志愿者服务日'],
        '3-6':['世界青光眼日'],
        '3-7':['女生节'],
        '3-12':['孙中山逝世纪念日'],
        '3-14':['马克思逝世纪念日', '白色情人节'],
        '3-17':['国际航海日'],
        '3-18':['全国科技人才活动日', '全国爱肝日'],
        '3-20':['国际幸福日'],
        '3-21':['世界森林日', '世界睡眠日', '国际消除种族歧视日'],
        '3-22':['世界水日'],
        '3-23':['世界气象日'],
        '3-24':['世界防治结核病日'],
        '3-29':['中国黄花岗七十二烈士殉难纪念日'],
        '4-2':['国际儿童图书日', '世界自闭症日'],
        '4-4':['国际地雷行动日'],
        '4-7':['世界卫生日'],
        '4-8':['国际珍稀动物保护日'],
        '4-12':['世界航天日'],
        '4-14':['黑色情人节'],
        '4-15':['全民国家安全教育日'],
        '4-22':['世界地球日', '列宁诞辰纪念日'],
        '4-23':['世界读书日'],
        '4-24':['中国航天日'],
        '4-25':['儿童预防接种宣传日'],
        '4-26':['世界知识产权日', '全国疟疾日'],
        '4-28':['世界安全生产与健康日'],
        '4-30':['全国交通安全反思日'],
        '5-2':['世界金枪鱼日'],
        '5-3':['世界新闻自由日'],
        '5-5':['马克思诞辰纪念日'],
        '5-8':['世界红十字日'],
        '5-11':['世界肥胖日'],
        '5-12':['全国防灾减灾日', '护士节'],
        '5-14':['玫瑰情人节'],
        '5-15':['国际家庭日'],
        '5-19':['中国旅游日'],
        '5-20':['网络情人节'],
        '5-22':['国际生物多样性日'],
        '5-25':['525心理健康节'],
        '5-27':['上海解放日'],
        '5-29':['国际维和人员日'],
        '5-30':['中国五卅运动纪念日'],
        '5-31':['世界无烟日'],
        '6-3':['世界自行车日'],
        '6-5':['世界环境日'],
        '6-6':['全国爱眼日'],
        '6-8':['世界海洋日'],
        '6-11':['中国人口日'],
        '6-14':['世界献血日', '亲亲情人节'],
        '6-17':['世界防治荒漠化与干旱日'],
        '6-20':['世界难民日'],
        '6-21':['国际瑜伽日'],
        '6-25':['全国土地日'],
        '6-26':['国际禁毒日', '联合国宪章日'],
        '7-1':['香港回归纪念日'],
        '7-6':['国际接吻日', '朱德逝世纪念日'],
        '7-7':['七七事变纪念日'],
        '7-11':['世界人口日', '中国航海日'],
        '7-14':['银色情人节'],
        '7-18':['曼德拉国际日'],
        '7-30':['国际友谊日'],
        '8-3':['男人节'],
        '8-5':['恩格斯逝世纪念日'],
        '8-6':['国际电影节'],
        '8-8':['全民健身日'],
        '8-9':['国际土著人日'],
        '8-12':['国际青年节'],
        '8-14':['绿色情人节'],
        '8-19':['世界人道主义日', '中国医师节'],
        '8-22':['邓小平诞辰纪念日'],
        '8-29':['全国测绘法宣传日'],
        '9-3':['中国抗日战争胜利纪念日'],
        '9-5':['中华慈善日'],
        '9-8':['世界扫盲日'],
        '9-9':['毛泽东逝世纪念日', '全国拒绝酒驾日'],
        '9-14':['世界清洁地球日', '相片情人节'],
        '9-15':['国际民主日'],
        '9-16':['国际臭氧层保护日'],
        '9-17':['世界骑行日'],
        '9-18':['九一八事变纪念日'],
        '9-20':['全国爱牙日'],
        '9-21':['国际和平日'],
        '9-27':['世界旅游日'],
        '9-30':['中国烈士纪念日'],
        '10-1':['国际老年人日'],
        '10-2':['国际非暴力日'],
        '10-4':['世界动物日'],
        '10-11':['国际女童日'],
        '10-10':['辛亥革命纪念日'],
        '10-13':['国际减轻自然灾害日', '中国少年先锋队诞辰日'],
        '10-14':['葡萄酒情人节'],
        '10-16':['世界粮食日'],
        '10-17':['全国扶贫日'],
        '10-20':['世界统计日'],
        '10-24':['世界发展信息日', '程序员节'],
        '10-25':['抗美援朝纪念日'],
        '11-5':['世界海啸日'],
        '11-8':['记者节'],
        '11-9':['全国消防日'],
        '11-11':['光棍节'],
        '11-12':['孙中山诞辰纪念日'],
        '11-14':['电影情人节'],
        '11-16':['国际宽容日'],
        '11-17':['国际大学生节'],
        '11-19':['世界厕所日'],
        '11-28':['恩格斯诞辰纪念日'],
        '11-29':['国际声援巴勒斯坦人民日'],
        '12-1':['世界艾滋病日'],
        '12-2':['全国交通安全日'],
        '12-3':['世界残疾人日'],
        '12-4':['全国法制宣传日'],
        '12-5':['世界弱能人士日', '国际志愿人员日'],
        '12-7':['国际民航日'],
        '12-9':['世界足球日', '国际反腐败日'],
        '12-10':['世界人权日'],
        '12-11':['国际山岳日'],
        '12-12':['西安事变纪念日'],
        '12-13':['国家公祭日'],
        '12-14':['拥抱情人节'],
        '12-18':['国际移徙者日'],
        '12-26':['毛泽东诞辰纪念日']
      },
      WEEK_FESTIVAL:{'3-0-1':'全国中小学生安全教育日','5-2-0':'母亲节','5-3-0':'全国助残日','6-3-0':'父亲节','9-3-6':'全民国防教育日','10-1-1':'世界住房日','11-4-4':'感恩节'},
      isLeapYear:function(year){
        if (year < 1600) {
          return year % 4 === 0;
        }
        return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
      },
      getDaysOfMonth:function(year, month){
        var oy = year;
        var om = month;
        year *= 1;
        if(isNaN(year)){
          throw new Error('wrong solar year '+oy);
        }
        month *= 1;
        if(isNaN(month)){
          throw new Error('wrong solar month '+om);
        }
        if (1582 === year && 10 === month) {
          return 21;
        }
        var m = month-1;
        var d = this.DAYS_OF_MONTH[m];
        if (m === 1 && this.isLeapYear(year)) {
          d++;
        }
        return d;
      },
      getDaysOfYear:function(year){
        var oy = year;
        year *= 1;
        if(isNaN(year)){
          throw new Error('wrong solar year '+oy);
        }
        if (1582 === year) {
          return 355;
        }
        return this.isLeapYear(year) ? 366: 365;
      },
      getDaysInYear:function(year, month, day){
        var oy = year;
        var om = month;
        var od = day;
        year *= 1;
        if(isNaN(year)){
          throw new Error('wrong solar year '+oy);
        }
        month *= 1;
        if(isNaN(month)){
          throw new Error('wrong solar month '+om);
        }
        day *= 1;
        if(isNaN(day)){
          throw new Error('wrong solar day '+od);
        }
        var days = 0;
        for (var i = 1; i < month; i++) {
          days += this.getDaysOfMonth(year, i);
        }
        var d = day;
        if (1582 === year && 10 === month) {
          if (day >= 15) {
            d -= 10;
          } else if (day > 4) {
            throw new Error('wrong solar year '+year+' month '+month+' day '+day);
          }
        }
        days += d;
        return days;
      },
      getDaysBetween:function(ay, am, ad, by, bm, bd){
        var oay = ay;
        var oam = am;
        var oad = ad;
        var oby = by;
        var obm = bm;
        var obd = bd;
        ay *= 1;
        if(isNaN(ay)){
          throw new Error('wrong solar year '+oay);
        }
        am *= 1;
        if(isNaN(am)){
          throw new Error('wrong solar month '+oam);
        }
        ad *= 1;
        if(isNaN(ad)){
          throw new Error('wrong solar day '+oad);
        }
        by *= 1;
        if(isNaN(by)){
          throw new Error('wrong solar year '+oby);
        }
        bm *= 1;
        if(isNaN(bm)){
          throw new Error('wrong solar month '+obm);
        }
        bd *= 1;
        if(isNaN(bd)){
          throw new Error('wrong solar day '+obd);
        }

        var n;
        var days;
        var i;
        if (ay === by) {
          n = this.getDaysInYear(by, bm, bd) - this.getDaysInYear(ay, am, ad);
        } else if (ay > by) {
          days = this.getDaysOfYear(by) - this.getDaysInYear(by, bm, bd);
          for (i = by + 1; i < ay; i++) {
            days += this.getDaysOfYear(i);
          }
          days += this.getDaysInYear(ay, am, ad);
          n = -days;
        } else {
          days = this.getDaysOfYear(ay) - this.getDaysInYear(ay, am, ad);
          for (i = ay + 1; i < by; i++) {
            days += this.getDaysOfYear(i);
          }
          days += this.getDaysInYear(by, bm, bd);
          n = days;
        }
        return n;
      },
      getWeeksOfMonth:function(year, month, start){
        var offset = Solar.fromYmd(year, month, 1).getWeek() - start;
        if (offset < 0) {
          offset += 7;
        }
        return Math.ceil((this.getDaysOfMonth(year, month) + offset)/7);
      }
    };
  })();
  var LunarUtil = (function(){
    return {
      BASE_MONTH_ZHI_INDEX:2,
      JIE_QI: ['{jq.dongZhi}', '{jq.xiaoHan}', '{jq.daHan}', '{jq.liChun}', '{jq.yuShui}', '{jq.jingZhe}', '{jq.chunFen}', '{jq.qingMing}', '{jq.guYu}', '{jq.liXia}', '{jq.xiaoMan}', '{jq.mangZhong}', '{jq.xiaZhi}', '{jq.xiaoShu}', '{jq.daShu}', '{jq.liQiu}', '{jq.chuShu}', '{jq.baiLu}', '{jq.qiuFen}', '{jq.hanLu}', '{jq.shuangJiang}', '{jq.liDong}', '{jq.xiaoXue}', '{jq.daXue}'],
      JIE_QI_IN_USE: ['DA_XUE', '{jq.dongZhi}', '{jq.xiaoHan}', '{jq.daHan}', '{jq.liChun}', '{jq.yuShui}', '{jq.jingZhe}', '{jq.chunFen}', '{jq.qingMing}', '{jq.guYu}', '{jq.liXia}', '{jq.xiaoMan}', '{jq.mangZhong}', '{jq.xiaZhi}', '{jq.xiaoShu}', '{jq.daShu}', '{jq.liQiu}', '{jq.chuShu}', '{jq.baiLu}', '{jq.qiuFen}', '{jq.hanLu}', '{jq.shuangJiang}', '{jq.liDong}', '{jq.xiaoXue}', '{jq.daXue}', 'DONG_ZHI', 'XIAO_HAN', 'DA_HAN', 'LI_CHUN', 'YU_SHUI', 'JING_ZHE'],
      CHANG_SHENG_OFFSET: {
        '{tg.jia}':1,
        '{tg.bing}':10,
        '{tg.wu}':10,
        '{tg.geng}':7,
        '{tg.ren}':4,
        '{tg.yi}':6,
        '{tg.ding}':9,
        '{tg.ji}':9,
        '{tg.xin}':0,
        '{tg.gui}':3
      },
      MONTH_ZHI:['', '{dz.yin}', '{dz.mao}', '{dz.chen}', '{dz.si}', '{dz.wu}', '{dz.wei}', '{dz.shen}', '{dz.you}', '{dz.xu}', '{dz.hai}', '{dz.zi}', '{dz.chou}'],
      CHANG_SHENG:['{ds.changSheng}', '{ds.muYu}', '{ds.guanDai}', '{ds.linGuan}', '{ds.diWang}', '{ds.shuai}', '{ds.bing}', '{ds.si}', '{ds.mu}', '{ds.jue}', '{ds.tai}', '{ds.yang}'],
      XUN:[
        '{jz.jiaZi}',
        '{jz.jiaXu}',
        '{jz.jiaShen}',
        '{jz.jiaWu}',
        '{jz.jiaChen}',
        '{jz.jiaYin}'
      ],
      XUN_KONG:[
        '{dz.xu}{dz.hai}',
        '{dz.shen}{dz.you}',
        '{dz.wu}{dz.wei}',
        '{dz.chen}{dz.si}',
        '{dz.yin}{dz.mao}',
        '{dz.zi}{dz.chou}'
      ],
      LIU_YAO:[
        '{ly.xianSheng}',
        '{ly.youYin}',
        '{ly.xianFu}',
        '{ly.foMie}',
        '{ly.daAn}',
        '{ly.chiKou}'
      ],
      HOU:['{h.first}', '{h.second}', '{h.third}'],
      WU_HOU:[
        '{h.qiuYinJie}',
        '{h.miJiao}',
        '{h.shuiQuan}',
        '{h.yanBei}',
        '{h.queShi}',
        '{h.zhiShi}',
        '{h.jiShi}',
        '{h.zhengNiao}',
        '{h.shuiZe}',
        '{h.dongFeng}',
        '{h.zheChongShiZhen}',
        '{h.yuZhi}',
        '{h.taJi}',
        '{h.houYan}',
        '{h.caoMuMengDong}',
        '{h.taoShi}',
        '{h.cangGeng}',
        '{h.yingHua}',
        '{h.xuanNiaoZhi}',
        '{h.leiNai}',
        '{h.shiDian}',
        '{h.tongShi}',
        '{h.tianShu}',
        '{h.hongShi}',
        '{h.pingShi}',
        '{h.mingJiu}',
        '{h.daiSheng}',
        '{h.louGuo}',
        '{h.qiuYinChu}',
        '{h.wangGua}',
        '{h.kuCai}',
        '{h.miCao}',
        '{h.maiQiu}',
        '{h.tangLang}',
        '{h.juShi}',
        '{h.fanShe}',
        '{h.luJia}',
        '{h.tiaoShi}',
        '{h.banXia}',
        '{h.wenFeng}',
        '{h.xiShuai}',
        '{h.yingShi}',
        '{h.fuCao}',
        '{h.tuRun}',
        '{h.daYu}',
        '{h.liangFeng}',
        '{h.baiLu}',
        '{h.hanChan}',
        '{h.yingNai}',
        '{h.tianDi}',
        '{h.heNai}',
        '{h.hongYanLai}',
        '{h.xuanNiaoGui}',
        '{h.qunNiao}',
        '{h.leiShi}',
        '{h.zheChongPiHu}',
        '{h.shuiShiHe}',
        '{h.hongYanLaiBin}',
        '{h.queRu}',
        '{h.juYou}',
        '{h.caiNai}',
        '{h.caoMuHuangLuo}',
        '{h.zheChongXianFu}',
        '{h.shuiShiBing}',
        '{h.diShi}',
        '{h.zhiRu}',
        '{h.hongCang}',
        '{h.tianQi}',
        '{h.biSe}',
        '{h.heDan}',
        '{h.huShi}',
        '{h.liTing}'
      ],
      GAN:['', '{tg.jia}', '{tg.yi}', '{tg.bing}', '{tg.ding}', '{tg.wu}', '{tg.ji}', '{tg.geng}', '{tg.xin}', '{tg.ren}', '{tg.gui}'],
      POSITION_XI:['', '{bg.gen}', '{bg.qian}', '{bg.kun}', '{bg.li}', '{bg.xun}', '{bg.gen}', '{bg.qian}', '{bg.kun}', '{bg.li}', '{bg.xun}'],
      POSITION_YANG_GUI:['', '{bg.kun}', '{bg.kun}', '{bg.dui}', '{bg.qian}', '{bg.gen}', '{bg.kan}', '{bg.li}', '{bg.gen}', '{bg.zhen}', '{bg.xun}'],
      POSITION_YIN_GUI:['', '{bg.gen}', '{bg.kan}', '{bg.qian}', '{bg.dui}', '{bg.kun}', '{bg.kun}', '{bg.gen}', '{bg.li}', '{bg.xun}', '{bg.zhen}'],
      POSITION_FU:['', '{bg.xun}', '{bg.xun}', '{bg.zhen}', '{bg.zhen}', '{bg.kan}', '{bg.li}', '{bg.kun}', '{bg.kun}', '{bg.qian}', '{bg.dui}'],
      POSITION_FU_2:['', '{bg.kan}', '{bg.kun}', '{bg.qian}', '{bg.xun}', '{bg.gen}', '{bg.kan}', '{bg.kun}', '{bg.qian}', '{bg.xun}', '{bg.gen}'],
      POSITION_CAI:['', '{bg.gen}', '{bg.gen}', '{bg.kun}', '{bg.kun}', '{bg.kan}', '{bg.kan}', '{bg.zhen}', '{bg.zhen}', '{bg.li}', '{bg.li}'],
      POSITION_TAI_SUI_YEAR: ['{bg.kan}', '{bg.gen}', '{bg.gen}', '{bg.zhen}', '{bg.xun}', '{bg.xun}', '{bg.li}', '{bg.kun}', '{bg.kun}', '{bg.dui}', '{bg.kan}', '{bg.kan}'],
      POSITION_GAN: ['{bg.zhen}', '{bg.zhen}', '{bg.li}', '{bg.li}', '{ps.center}', '{ps.center}', '{bg.dui}', '{bg.dui}', '{bg.kan}', '{bg.kan}'],
      POSITION_ZHI: ['{bg.kan}', '{ps.center}', '{bg.zhen}', '{bg.zhen}', '{ps.center}', '{bg.li}', '{bg.li}', '{ps.center}', '{bg.dui}', '{bg.dui}', '{ps.center}', '{bg.kan}'],
      POSITION_TAI_DAY:[
        '{ts.zhan}{ts.men}{ts.dui} {ps.wai}{ps.dongNan}',
        '{ts.dui}{ts.mo}{ts.ce} {ps.wai}{ps.dongNan}',
        '{ts.chu}{ts.zao}{ts.lu} {ps.wai}{ps.zhengNan}',
        '{ts.cangKu}{ts.men} {ps.wai}{ps.zhengNan}',
        '{ts.fang}{ts.chuang}{ts.xi} {ps.wai}{ps.zhengNan}',
        '{ts.zhan}{ts.men}{ts.chuang} {ps.wai}{ps.zhengNan}',
        '{ts.zhan}{ts.dui}{ts.mo} {ps.wai}{ps.zhengNan}',
        '{ts.chu}{ts.zao}{ts.ce} {ps.wai}{ps.xiNan}',
        '{ts.cangKu}{ts.lu} {ps.wai}{ps.xiNan}',
        '{ts.fang}{ts.chuang}{ts.men} {ps.wai}{ps.xiNan}',
        '{ts.zhan}{ts.men}{ts.xi} {ps.wai}{ps.xiNan}',
        '{ts.dui}{ts.mo}{ts.chuang} {ps.wai}{ps.xiNan}',
        '{ts.chu}{ts.zao}{ts.dui} {ps.wai}{ps.xiNan}',
        '{ts.cangKu}{ts.ce} {ps.wai}{ps.zhengXi}',
        '{ts.fang}{ts.chuang}{ts.lu} {ps.wai}{ps.zhengXi}',
        '{ts.zhan}{ts.daMen} {ps.wai}{ps.zhengXi}',
        '{ts.dui}{ts.mo}{ts.xi} {ps.wai}{ps.zhengXi}',
        '{ts.chu}{ts.zao}{ts.chuang} {ps.wai}{ps.zhengXi}',
        '{ts.cangKu}{ts.dui} {ps.wai}{ps.xiBei}',
        '{ts.fang}{ts.chuang}{ts.ce} {ps.wai}{ps.xiBei}',
        '{ts.zhan}{ts.men}{ts.lu} {ps.wai}{ps.xiBei}',
        '{ts.dui}{ts.mo}{ts.men} {ps.wai}{ps.xiBei}',
        '{ts.chu}{ts.zao}{ts.xi} {ps.wai}{ps.xiBei}',
        '{ts.cangKu}{ts.chuang} {ps.wai}{ps.xiBei}',
        '{ts.fang}{ts.chuang}{ts.dui} {ps.wai}{ps.zhengBei}',
        '{ts.zhan}{ts.men}{ts.ce} {ps.wai}{ps.zhengBei}',
        '{ts.dui}{ts.mo}{ts.lu} {ps.wai}{ps.zhengBei}',
        '{ts.chu}{ts.zao}{ts.men} {ps.wai}{ps.zhengBei}',
        '{ts.cangKu}{ts.xi} {ps.wai}{ps.zhengBei}',
        '{ts.zhan}{ts.fang}{ts.chuang} {ps.fangNei}{ps.bei}',
        '{ts.zhan}{ts.men}{ts.dui} {ps.fangNei}{ps.bei}',
        '{ts.dui}{ts.mo}{ts.ce} {ps.fangNei}{ps.bei}',
        '{ts.chu}{ts.zao}{ts.lu} {ps.fangNei}{ps.bei}',
        '{ts.cangKu}{ts.men} {ps.fangNei}{ps.bei}',
        '{ts.fang}{ts.chuang}{ts.xi} {ps.fangNei}{ps.center}',
        '{ts.zhan}{ts.men}{ts.chuang} {ps.fangNei}{ps.center}',
        '{ts.zhan}{ts.dui}{ts.mo} {ps.fangNei}{ps.nan}',
        '{ts.chu}{ts.zao}{ts.ce} {ps.fangNei}{ps.nan}',
        '{ts.cangKu}{ts.lu} {ps.fangNei}{ps.nan}',
        '{ts.fang}{ts.chuang}{ts.men} {ps.fangNei}{ps.xi}',
        '{ts.zhan}{ts.men}{ts.xi} {ps.fangNei}{ps.dong}',
        '{ts.dui}{ts.mo}{ts.chuang} {ps.fangNei}{ps.dong}',
        '{ts.chu}{ts.zao}{ts.dui} {ps.fangNei}{ps.dong}',
        '{ts.cangKu}{ts.ce} {ps.fangNei}{ps.dong}',
        '{ts.fang}{ts.chuang}{ts.lu} {ps.fangNei}{ps.center}',
        '{ts.zhan}{ts.daMen} {ps.wai}{ps.dongBei}',
        '{ts.dui}{ts.mo}{ts.xi} {ps.wai}{ps.dongBei}',
        '{ts.chu}{ts.zao}{ts.chuang} {ps.wai}{ps.dongBei}',
        '{ts.cangKu}{ts.dui} {ps.wai}{ps.dongBei}',
        '{ts.fang}{ts.chuang}{ts.ce} {ps.wai}{ps.dongBei}',
        '{ts.zhan}{ts.men}{ts.lu} {ps.wai}{ps.dongBei}',
        '{ts.dui}{ts.mo}{ts.men} {ps.wai}{ps.zhengDong}',
        '{ts.chu}{ts.zao}{ts.xi} {ps.wai}{ps.zhengDong}',
        '{ts.cangKu}{ts.chuang} {ps.wai}{ps.zhengDong}',
        '{ts.fang}{ts.chuang}{ts.dui} {ps.wai}{ps.zhengDong}',
        '{ts.zhan}{ts.men}{ts.ce} {ps.wai}{ps.zhengDong}',
        '{ts.dui}{ts.mo}{ts.lu} {ps.wai}{ps.dongNan}',
        '{ts.chu}{ts.zao}{ts.men} {ps.wai}{ps.dongNan}',
        '{ts.cangKu}{ts.xi} {ps.wai}{ps.dongNan}',
        '{ts.zhan}{ts.fang}{ts.chuang} {ps.wai}{ps.dongNan}'
      ],
      POSITION_TAI_MONTH:[
        '{ts.zhan}{ts.fang}{ts.chuang}',
        '{ts.zhan}{ts.hu}{ts.win}',
        '{ts.zhan}{ts.men}{ts.tang}',
        '{ts.zhan}{ts.chu}{ts.zao}',
        '{ts.zhan}{ts.fang}{ts.chuang}',
        '{ts.zhan}{ts.chuang}{ts.cang}',
        '{ts.zhan}{ts.dui}{ts.mo}',
        '{ts.zhan}{ts.ce}{ts.hu}',
        '{ts.zhan}{ts.men}{ts.fang}',
        '{ts.zhan}{ts.fang}{ts.chuang}',
        '{ts.zhan}{ts.zao}{ts.lu}',
        '{ts.zhan}{ts.fang}{ts.chuang}'
      ],
      ZHI:['', '{dz.zi}', '{dz.chou}', '{dz.yin}', '{dz.mao}', '{dz.chen}', '{dz.si}', '{dz.wu}', '{dz.wei}', '{dz.shen}', '{dz.you}', '{dz.xu}', '{dz.hai}'],
      ZHI_XING:[
        '',
        '{zx.jian}',
        '{zx.chu}',
        '{zx.man}',
        '{zx.ping}',
        '{zx.ding}',
        '{zx.zhi}',
        '{zx.po}',
        '{zx.wei}',
        '{zx.cheng}',
        '{zx.shou}',
        '{zx.kai}',
        '{zx.bi}'
      ],
      JIA_ZI:[
        '{jz.jiaZi}',
        '{jz.yiChou}',
        '{jz.bingYin}',
        '{jz.dingMao}',
        '{jz.wuChen}',
        '{jz.jiSi}',
        '{jz.gengWu}',
        '{jz.xinWei}',
        '{jz.renShen}',
        '{jz.guiYou}',
        '{jz.jiaXu}',
        '{jz.yiHai}',
        '{jz.bingZi}',
        '{jz.dingChou}',
        '{jz.wuYin}',
        '{jz.jiMao}',
        '{jz.gengChen}',
        '{jz.xinSi}',
        '{jz.renWu}',
        '{jz.guiWei}',
        '{jz.jiaShen}',
        '{jz.yiYou}',
        '{jz.bingXu}',
        '{jz.dingHai}',
        '{jz.wuZi}',
        '{jz.jiChou}',
        '{jz.gengYin}',
        '{jz.xinMao}',
        '{jz.renChen}',
        '{jz.guiSi}',
        '{jz.jiaWu}',
        '{jz.yiWei}',
        '{jz.bingShen}',
        '{jz.dingYou}',
        '{jz.wuXu}',
        '{jz.jiHai}',
        '{jz.gengZi}',
        '{jz.xinChou}',
        '{jz.renYin}',
        '{jz.guiMao}',
        '{jz.jiaChen}',
        '{jz.yiSi}',
        '{jz.bingWu}',
        '{jz.dingWei}',
        '{jz.wuShen}',
        '{jz.jiYou}',
        '{jz.gengXu}',
        '{jz.xinHai}',
        '{jz.renZi}',
        '{jz.guiChou}',
        '{jz.jiaYin}',
        '{jz.yiMao}',
        '{jz.bingChen}',
        '{jz.dingSi}',
        '{jz.wuWu}',
        '{jz.jiWei}',
        '{jz.gengShen}',
        '{jz.xinYou}',
        '{jz.renXu}',
        '{jz.guiHai}'
      ],
      TIAN_SHEN:['', '{sn.qingLong}', '{sn.mingTang}', '{sn.tianXing}', '{sn.zhuQue}', '{sn.jinKui}', '{sn.tianDe}', '{sn.baiHu}', '{sn.yuTang}', '{sn.tianLao}', '{sn.xuanWu}', '{sn.siMing}', '{sn.gouChen}'],
      ZHI_TIAN_SHEN_OFFSET: {
        '{dz.zi}': 4,
        '{dz.chou}': 2,
        '{dz.yin}': 0,
        '{dz.mao}': 10,
        '{dz.chen}': 8,
        '{dz.si}': 6,
        '{dz.wu}': 4,
        '{dz.wei}': 2,
        '{dz.shen}': 0,
        '{dz.you}': 10,
        '{dz.xu}': 8,
        '{dz.hai}': 6
      },
      TIAN_SHEN_TYPE: {
        '{sn.qingLong}': '{s.huangDao}',
        '{sn.mingTang}': '{s.huangDao}',
        '{sn.jinKui}': '{s.huangDao}',
        '{sn.tianDe}': '{s.huangDao}',
        '{sn.yuTang}': '{s.huangDao}',
        '{sn.siMing}': '{s.huangDao}',
        '{sn.tianXing}': '{s.heiDao}',
        '{sn.zhuQue}': '{s.heiDao}',
        '{sn.baiHu}': '{s.heiDao}',
        '{sn.tianLao}': '{s.heiDao}',
        '{sn.xuanWu}': '{s.heiDao}',
        '{sn.gouChen}': '{s.heiDao}'
      },
      TIAN_SHEN_TYPE_LUCK:{
        '{s.huangDao}': '{s.goodLuck}',
        '{s.heiDao}': '{s.badLuck}'
      },
      PENGZU_GAN:['', '{tg.jia}不开仓财物耗散', '{tg.yi}不栽植千株不长', '{tg.bing}不修灶必见灾殃', '{tg.ding}不剃头头必生疮', '{tg.wu}不受田田主不祥', '{tg.ji}不破券二比并亡', '{tg.geng}不经络织机虚张', '{tg.xin}不合酱主人不尝', '{tg.ren}不泱水更难提防', '{tg.gui}不词讼理弱敌强'],
      PENGZU_ZHI:['', '{dz.zi}不问卜自惹祸殃', '{dz.chou}不冠带主不还乡', '{dz.yin}不祭祀神鬼不尝', '{dz.mao}不穿井水泉不香', '{dz.chen}不哭泣必主重丧', '{dz.si}不远行财物伏藏', '{dz.wu}不苫盖屋主更张', '{dz.wei}不服药毒气入肠', '{dz.shen}不安床鬼祟入房', '{dz.you}不会客醉坐颠狂', '{dz.xu}不吃犬作怪上床', '{dz.hai}不嫁娶不利新郎'],
      NUMBER:['{n.zero}', '{n.one}', '{n.two}', '{n.three}', '{n.four}', '{n.five}', '{n.six}', '{n.seven}', '{n.eight}', '{n.nine}', '{n.ten}', '{n.eleven}', '{n.twelve}'],
      MONTH:[
        '',
        '{m.one}',
        '{m.two}',
        '{m.three}',
        '{m.four}',
        '{m.five}',
        '{m.six}',
        '{m.seven}',
        '{m.eight}',
        '{m.nine}',
        '{m.ten}',
        '{m.eleven}',
        '{m.twelve}'
      ],
      SEASON:[
        '',
        '{od.first}{sz.chun}',
        '{od.second}{sz.chun}',
        '{od.third}{sz.chun}',
        '{od.first}{sz.xia}',
        '{od.second}{sz.xia}',
        '{od.third}{sz.xia}',
        '{od.first}{sz.qiu}',
        '{od.second}{sz.qiu}',
        '{od.third}{sz.qiu}',
        '{od.first}{sz.dong}',
        '{od.second}{sz.dong}',
        '{od.third}{sz.dong}'
      ],
      SHENGXIAO:['', '{sx.rat}', '{sx.ox}', '{sx.tiger}', '{sx.rabbit}', '{sx.dragon}', '{sx.snake}', '{sx.horse}', '{sx.goat}', '{sx.monkey}', '{sx.rooster}', '{sx.dog}', '{sx.pig}'],
      DAY:[
        '',
        '{d.one}',
        '{d.two}',
        '{d.three}',
        '{d.four}',
        '{d.five}',
        '{d.six}',
        '{d.seven}',
        '{d.eight}',
        '{d.nine}',
        '{d.ten}',
        '{d.eleven}',
        '{d.twelve}',
        '{d.thirteen}',
        '{d.fourteen}',
        '{d.fifteen}',
        '{d.sixteen}',
        '{d.seventeen}',
        '{d.eighteen}',
        '{d.nighteen}',
        '{d.twenty}',
        '{d.twentyOne}',
        '{d.twentyTwo}',
        '{d.twentyThree}',
        '{d.twentyFour}',
        '{d.twentyFive}',
        '{d.twentySix}',
        '{d.twentySeven}',
        '{d.twentyEight}',
        '{d.twentyNine}',
        '{d.thirty}'
      ],
      YUE_XIANG:[
        '',
        '{yx.shuo}',
        '{yx.jiShuo}',
        '{yx.eMeiXin}',
        '{yx.eMeiXin}',
        '{yx.eMei}',
        '{yx.xi}',
        '{yx.shangXian}',
        '{yx.shangXian}',
        '{yx.jiuYe}',
        '{yx.night}',
        '{yx.night}',
        '{yx.night}',
        '{yx.jianYingTu}',
        '{yx.xiaoWang}',
        '{yx.wang}',
        '{yx.jiWang}',
        '{yx.liDai}',
        '{yx.juDai}',
        '{yx.qinDai}',
        '{yx.gengDai}',
        '{yx.jianKuiTu}',
        '{yx.xiaXian}',
        '{yx.xiaXian}',
        '{yx.youMing}',
        '{yx.youMing}',
        '{yx.eMeiCan}',
        '{yx.eMeiCan}',
        '{yx.can}',
        '{yx.xiao}',
        '{yx.hui}'
      ],
      XIU: {
        '{dz.shen}1': '{xx.bi}',
        '{dz.shen}2': '{xx.yi}',
        '{dz.shen}3': '{xx.ji}',
        '{dz.shen}4': '{xx.kui}',
        '{dz.shen}5': '{xx.gui}',
        '{dz.shen}6': '{xx.di}',
        '{dz.shen}0': '{xx.xu}',
        '{dz.zi}1': '{xx.bi}',
        '{dz.zi}2': '{xx.yi}',
        '{dz.zi}3': '{xx.ji}',
        '{dz.zi}4': '{xx.kui}',
        '{dz.zi}5': '{xx.gui}',
        '{dz.zi}6': '{xx.di}',
        '{dz.zi}0': '{xx.xu}',
        '{dz.chen}1': '{xx.bi}',
        '{dz.chen}2': '{xx.yi}',
        '{dz.chen}3': '{xx.ji}',
        '{dz.chen}4': '{xx.kui}',
        '{dz.chen}5': '{xx.gui}',
        '{dz.chen}6': '{xx.di}',
        '{dz.chen}0': '{xx.xu}',
        '{dz.si}1': '{xx.wei}',
        '{dz.si}2': '{xx.zi}',
        '{dz.si}3': '{xx.zhen}',
        '{dz.si}4': '{xx.dou}',
        '{dz.si}5': '{xx.lou}',
        '{dz.si}6': '{xx.liu}',
        '{dz.si}0': '{xx.fang}',
        '{dz.you}1': '{xx.wei}',
        '{dz.you}2': '{xx.zi}',
        '{dz.you}3': '{xx.zhen}',
        '{dz.you}4': '{xx.dou}',
        '{dz.you}5': '{xx.lou}',
        '{dz.you}6': '{xx.liu}',
        '{dz.you}0': '{xx.fang}',
        '{dz.chou}1': '{xx.wei}',
        '{dz.chou}2': '{xx.zi}',
        '{dz.chou}3': '{xx.zhen}',
        '{dz.chou}4': '{xx.dou}',
        '{dz.chou}5': '{xx.lou}',
        '{dz.chou}6': '{xx.liu}',
        '{dz.chou}0': '{xx.fang}',
        '{dz.yin}1': '{xx.xin}',
        '{dz.yin}2': '{xx.shi}',
        '{dz.yin}3': '{xx.can}',
        '{dz.yin}4': '{xx.jiao}',
        '{dz.yin}5': '{xx.niu}',
        '{dz.yin}6': '{xx.vei}',
        '{dz.yin}0': '{xx.xing}',
        '{dz.wu}1': '{xx.xin}',
        '{dz.wu}2': '{xx.shi}',
        '{dz.wu}3': '{xx.can}',
        '{dz.wu}4': '{xx.jiao}',
        '{dz.wu}5': '{xx.niu}',
        '{dz.wu}6': '{xx.vei}',
        '{dz.wu}0': '{xx.xing}',
        '{dz.xu}1': '{xx.xin}',
        '{dz.xu}2': '{xx.shi}',
        '{dz.xu}3': '{xx.can}',
        '{dz.xu}4': '{xx.jiao}',
        '{dz.xu}5': '{xx.niu}',
        '{dz.xu}6': '{xx.vei}',
        '{dz.xu}0': '{xx.xing}',
        '{dz.hai}1': '{xx.zhang}',
        '{dz.hai}2': '{xx.tail}',
        '{dz.hai}3': '{xx.qiang}',
        '{dz.hai}4': '{xx.jing}',
        '{dz.hai}5': '{xx.kang}',
        '{dz.hai}6': '{xx.nv}',
        '{dz.hai}0': '{xx.mao}',
        '{dz.mao}1': '{xx.zhang}',
        '{dz.mao}2': '{xx.tail}',
        '{dz.mao}3': '{xx.qiang}',
        '{dz.mao}4': '{xx.jing}',
        '{dz.mao}5': '{xx.kang}',
        '{dz.mao}6': '{xx.nv}',
        '{dz.mao}0': '{xx.mao}',
        '{dz.wei}1': '{xx.zhang}',
        '{dz.wei}2': '{xx.tail}',
        '{dz.wei}3': '{xx.qiang}',
        '{dz.wei}4': '{xx.jing}',
        '{dz.wei}5': '{xx.kang}',
        '{dz.wei}6': '{xx.nv}',
        '{dz.wei}0': '{xx.mao}'
      },
      XIU_LUCK:{
        '{xx.jiao}': '{s.goodLuck}',
        '{xx.kang}': '{s.badLuck}',
        '{xx.di}': '{s.badLuck}',
        '{xx.fang}': '{s.goodLuck}',
        '{xx.xin}': '{s.badLuck}',
        '{xx.tail}': '{s.goodLuck}',
        '{xx.ji}': '{s.goodLuck}',
        '{xx.dou}': '{s.goodLuck}',
        '{xx.niu}': '{s.badLuck}',
        '{xx.nv}': '{s.badLuck}',
        '{xx.xu}': '{s.badLuck}',
        '{xx.wei}': '{s.badLuck}',
        '{xx.shi}': '{s.goodLuck}',
        '{xx.qiang}': '{s.goodLuck}',
        '{xx.kui}': '{s.badLuck}',
        '{xx.lou}': '{s.goodLuck}',
        '{xx.vei}': '{s.goodLuck}',
        '{xx.mao}': '{s.badLuck}',
        '{xx.bi}': '{s.goodLuck}',
        '{xx.zi}': '{s.badLuck}',
        '{xx.can}': '{s.goodLuck}',
        '{xx.jing}': '{s.goodLuck}',
        '{xx.gui}': '{s.badLuck}',
        '{xx.liu}': '{s.badLuck}',
        '{xx.xing}': '{s.badLuck}',
        '{xx.zhang}': '{s.goodLuck}',
        '{xx.yi}': '{s.badLuck}',
        '{xx.zhen}': '{s.goodLuck}'
      },
      XIU_SONG:{
        '{xx.jiao}': '角星造作主荣昌，外进田财及女郎，嫁娶婚姻出贵子，文人及第见君王，惟有埋葬不可用，三年之后主瘟疫，起工修筑坟基地，堂前立见主人凶。',
        '{xx.kang}': '亢星造作长房当，十日之中主有殃，田地消磨官失职，接运定是虎狼伤，嫁娶婚姻用此日，儿孙新妇守空房，埋葬若还用此日，当时害祸主重伤。',
        '{xx.di}': '氐星造作主灾凶，费尽田园仓库空，埋葬不可用此日，悬绳吊颈祸重重，若是婚姻离别散，夜招浪子入房中，行船必定遭沉没，更生聋哑子孙穷。',
        '{xx.fang}': '房星造作田园进，钱财牛马遍山岗，更招外处田庄宅，荣华富贵福禄康，埋葬若然用此日，高官进职拜君王，嫁娶嫦娥至月殿，三年抱子至朝堂。',
        '{xx.xin}': '心星造作大为凶，更遭刑讼狱囚中，忤逆官非宅产退，埋葬卒暴死相从，婚姻若是用此日，子死儿亡泪满胸，三年之内连遭祸，事事教君没始终。',
        '{xx.tail}': '尾星造作主天恩，富贵荣华福禄增，招财进宝兴家宅，和合婚姻贵子孙，埋葬若能依此日，男清女正子孙兴，开门放水招田宅，代代公侯远播名。',
        '{xx.ji}': '箕星造作主高强，岁岁年年大吉昌，埋葬修坟大吉利，田蚕牛马遍山岗，开门放水招田宅，箧满金银谷满仓，福荫高官加禄位，六亲丰禄乐安康。',
        '{xx.dou}': '斗星造作主招财，文武官员位鼎台，田宅家财千万进，坟堂修筑贵富来，开门放水招牛马，旺蚕男女主和谐，遇此吉宿来照护，时支福庆永无灾。',
        '{xx.niu}': '牛星造作主灾危，九横三灾不可推，家宅不安人口退，田蚕不利主人衰，嫁娶婚姻皆自损，金银财谷渐无之，若是开门并放水，牛猪羊马亦伤悲。',
        '{xx.nv}': '女星造作损婆娘，兄弟相嫌似虎狼，埋葬生灾逢鬼怪，颠邪疾病主瘟惶，为事遭官财失散，泻利留连不可当，开门放水用此日，全家财散主离乡。',
        '{xx.xu}': '虚星造作主灾殃，男女孤眠不一双，内乱风声无礼节，儿孙媳妇伴人床，开门放水遭灾祸，虎咬蛇伤又卒亡，三三五五连年病，家破人亡不可当。',
        '{xx.wei}': '危星不可造高楼，自遭刑吊见血光，三年孩子遭水厄，后生出外永不还，埋葬若还逢此日，周年百日取高堂，三年两载一悲伤，开门放水到官堂。',
        '{xx.shi}': '室星修造进田牛，儿孙代代近王侯，家贵荣华天上至，寿如彭祖八千秋，开门放水招财帛，和合婚姻生贵儿，埋葬若能依此日，门庭兴旺福无休。',
        '{xx.qiang}': '壁星造作主增财，丝蚕大熟福滔天，奴婢自来人口进，开门放水出英贤，埋葬招财官品进，家中诸事乐陶然，婚姻吉利主贵子，早播名誉著祖鞭。',
        '{xx.kui}': '奎星造作得祯祥，家内荣和大吉昌，若是埋葬阴卒死，当年定主两三伤，看看军令刑伤到，重重官事主瘟惶，开门放水遭灾祸，三年两次损儿郎。',
        '{xx.lou}': '娄星修造起门庭，财旺家和事事兴，外进钱财百日进，一家兄弟播高名，婚姻进益生贵子，玉帛金银箱满盈，放水开门皆吉利，男荣女贵寿康宁。',
        '{xx.vei}': '胃星造作事如何，家贵荣华喜气多，埋葬贵临官禄位，夫妇齐眉永保康，婚姻遇此家富贵，三灾九祸不逢他，从此门前多吉庆，儿孙代代拜金阶。',
        '{xx.mao}': '昴星造作进田牛，埋葬官灾不得休，重丧二日三人死，尽卖田园不记增，开门放水招灾祸，三岁孩儿白了头，婚姻不可逢此日，死别生离是可愁。',
        '{xx.bi}': '毕星造作主光前，买得田园有余钱，埋葬此日添官职，田蚕大熟永丰年，开门放水多吉庆，合家人口得安然，婚姻若得逢此日，生得孩儿福寿全。',
        '{xx.zi}': '觜星造作有徒刑，三年必定主伶丁，埋葬卒死多因此，取定寅年使杀人，三丧不止皆由此，一人药毒二人身，家门田地皆退败，仓库金银化作尘。',
        '{xx.can}': '参星造作旺人家，文星照耀大光华，只因造作田财旺，埋葬招疾哭黄沙，开门放水加官职，房房子孙见田加，婚姻许遁遭刑克，男女朝开幕落花。',
        '{xx.jing}': '井星造作旺蚕田，金榜题名第一光，埋葬须防惊卒死，狂颠风疾入黄泉，开门放水招财帛，牛马猪羊旺莫言，贵人田塘来入宅，儿孙兴旺有余钱。',
        '{xx.gui}': '鬼星起造卒人亡，堂前不见主人郎，埋葬此日官禄至，儿孙代代近君王，开门放水须伤死，嫁娶夫妻不久长，修土筑墙伤产女，手扶双女泪汪汪。',
        '{xx.liu}': '柳星造作主遭官，昼夜偷闭不暂安，埋葬瘟惶多疾病，田园退尽守冬寒，开门放水遭聋瞎，腰驼背曲似弓弯，更有棒刑宜谨慎，妇人随客走盘桓。',
        '{xx.xing}': '星宿日好造新房，进职加官近帝王，不可埋葬并放水，凶星临位女人亡，生离死别无心恋，要自归休别嫁郎，孔子九曲殊难度，放水开门天命伤。',
        '{xx.zhang}': '张星日好造龙轩，年年并见进庄田，埋葬不久升官职，代代为官近帝前，开门放水招财帛，婚姻和合福绵绵，田蚕人满仓库满，百般顺意自安然。',
        '{xx.yi}': '翼星不利架高堂，三年二载见瘟惶，埋葬若还逢此日，子孙必定走他乡，婚姻此日不宜利，归家定是不相当，开门放水家须破，少女恋花贪外郎。',
        '{xx.zhen}': '轸星临水造龙宫，代代为官受皇封，富贵荣华增寿禄，库满仓盈自昌隆，埋葬文昌来照助，宅舍安宁不见凶，更有为官沾帝宠，婚姻龙子入龙宫。'
      },
      ZHENG:{
        '{xx.jiao}': '{wx.mu}',
        '{xx.jing}': '{wx.mu}',
        '{xx.kui}': '{wx.mu}',
        '{xx.dou}': '{wx.mu}',
        '{xx.kang}': '{wx.jin}',
        '{xx.gui}': '{wx.jin}',
        '{xx.lou}': '{wx.jin}',
        '{xx.niu}': '{wx.jin}',
        '{xx.di}': '{wx.tu}',
        '{xx.liu}': '{wx.tu}',
        '{xx.vei}': '{wx.tu}',
        '{xx.nv}': '{wx.tu}',
        '{xx.fang}': '{wx.ri}',
        '{xx.xing}': '{wx.ri}',
        '{xx.mao}': '{wx.ri}',
        '{xx.xu}': '{wx.ri}',
        '{xx.xin}': '{wx.yue}',
        '{xx.zhang}': '{wx.yue}',
        '{xx.bi}': '{wx.yue}',
        '{xx.wei}': '{wx.yue}',
        '{xx.tail}': '{wx.huo}',
        '{xx.yi}': '{wx.huo}',
        '{xx.zi}': '{wx.huo}',
        '{xx.shi}': '{wx.huo}',
        '{xx.ji}': '{wx.shui}',
        '{xx.zhen}': '{wx.shui}',
        '{xx.can}': '{wx.shui}',
        '{xx.qiang}': '{wx.shui}'
      },
      ANIMAL:{
        '{xx.jiao}': '{dw.jiao}',
        '{xx.dou}': '{dw.xie}',
        '{xx.kui}': '{dw.lang}',
        '{xx.jing}': '{dw.han}',
        '{xx.kang}': '{dw.long}',
        '{xx.niu}': '{dw.niu}',
        '{xx.lou}': '{dw.gou}',
        '{xx.gui}': '{dw.yang}',
        '{xx.nv}': '{dw.fu}',
        '{xx.di}': '{dw.he}',
        '{xx.vei}': '{dw.zhi}',
        '{xx.liu}': '{dw.zhang}',
        '{xx.fang}': '{dw.tu}',
        '{xx.xu}': '{dw.shu}',
        '{xx.mao}': '{dw.ji}',
        '{xx.xing}': '{dw.ma}',
        '{xx.xin}': '{dw.huLi}',
        '{xx.wei}': '{dw.yan}',
        '{xx.bi}': '{dw.wu}',
        '{xx.zhang}': '{dw.lu}',
        '{xx.tail}': '{dw.hu}',
        '{xx.shi}': '{dw.zhu}',
        '{xx.zi}': '{dw.hou}',
        '{xx.yi}': '{dw.she}',
        '{xx.ji}': '{dw.bao}',
        '{xx.qiang}': '{dw.xu}',
        '{xx.can}': '{dw.yuan}',
        '{xx.zhen}': '{dw.yin}'
      },
      GONG:{
        '{xx.jiao}': '{ps.dong}',
        '{xx.jing}': '{ps.nan}',
        '{xx.kui}': '{ps.xi}',
        '{xx.dou}': '{ps.bei}',
        '{xx.kang}': '{ps.dong}',
        '{xx.gui}': '{ps.nan}',
        '{xx.lou}': '{ps.xi}',
        '{xx.niu}': '{ps.bei}',
        '{xx.di}': '{ps.dong}',
        '{xx.liu}': '{ps.nan}',
        '{xx.vei}': '{ps.xi}',
        '{xx.nv}': '{ps.bei}',
        '{xx.fang}': '{ps.dong}',
        '{xx.xing}': '{ps.nan}',
        '{xx.mao}': '{ps.xi}',
        '{xx.xu}': '{ps.bei}',
        '{xx.xin}': '{ps.dong}',
        '{xx.zhang}': '{ps.nan}',
        '{xx.bi}': '{ps.xi}',
        '{xx.wei}': '{ps.bei}',
        '{xx.tail}': '{ps.dong}',
        '{xx.yi}': '{ps.nan}',
        '{xx.zi}': '{ps.xi}',
        '{xx.shi}': '{ps.bei}',
        '{xx.ji}': '{ps.dong}',
        '{xx.zhen}': '{ps.nan}',
        '{xx.can}': '{ps.xi}',
        '{xx.qiang}': '{ps.bei}'
      },
      SHOU:{
        '{ps.dong}':'{sn.qingLong}',
        '{ps.nan}':'{sn.zhuQue}',
        '{ps.xi}':'{sn.baiHu}',
        '{ps.bei}':'{sn.xuanWu}'
      },
      FESTIVAL:{
        '1-1':'{jr.chunJie}',
        '1-15':'{jr.yuanXiao}',
        '2-2':'{jr.longTou}',
        '5-5':'{jr.duanWu}',
        '7-7':'{jr.qiXi}',
        '8-15':'{jr.zhongQiu}',
        '9-9':'{jr.chongYang}',
        '12-8':'{jr.laBa}'
      },
      OTHER_FESTIVAL:{'1-4':['接神日'],'1-5':['隔开日'],'1-7':['人日'],'1-8':['谷日','顺星节'],'1-9':['天日'],'1-10':['地日'],'1-20':['天穿节'],'1-25':['填仓节'],'1-30':['正月晦'],'2-1':['中和节'],'2-2':['社日节'],'3-3':['上巳节'],'5-20':['分龙节'],'5-25':['会龙节'],'6-6':['天贶节'],'6-24':['观莲节'],'6-25':['五谷母节'],'7-15':['中元节'],'7-22':['财神节'],'7-29':['地藏节'],'8-1':['天灸日'],'10-1':['寒衣节'],'10-10':['十成节'],'10-15':['下元节'],'12-7':['驱傩日'],'12-16':['尾牙'],'12-24':['祭灶日']},
      CHONG:['{dz.wu}', '{dz.wei}', '{dz.shen}', '{dz.you}', '{dz.xu}', '{dz.hai}', '{dz.zi}', '{dz.chou}', '{dz.yin}', '{dz.mao}', '{dz.chen}', '{dz.si}'],
      CHONG_GAN:['{tg.wu}', '{tg.ji}', '{tg.geng}', '{tg.xin}', '{tg.ren}', '{tg.gui}', '{tg.jia}', '{tg.yi}', '{tg.bing}', '{tg.ding}'],
      CHONG_GAN_TIE:['{tg.ji}', '{tg.wu}', '{tg.xin}', '{tg.geng}', '{tg.gui}', '{tg.ren}', '{tg.yi}', '{tg.jia}', '{tg.ding}', '{tg.bing}'],
      CHONG_GAN_4:['{tg.geng}', '{tg.xin}', '{tg.ren}', '{tg.gui}', '', '', '{tg.jia}', '{tg.yi}', '{tg.bing}', '{tg.ding}'],
      HE_GAN_5:['{tg.ji}', '{tg.geng}', '{tg.xin}', '{tg.ren}', '{tg.gui}', '{tg.jia}', '{tg.yi}', '{tg.bing}', '{tg.ding}', '{tg.wu}'],
      HE_ZHI_6:['{dz.chou}', '{dz.zi}', '{dz.hai}', '{dz.xu}', '{dz.you}', '{dz.shen}', '{dz.wei}', '{dz.wu}', '{dz.si}', '{dz.chen}', '{dz.mao}', '{dz.yin}'],
      SHA:{
        '{dz.zi}':'{ps.nan}',
        '{dz.chou}':'{ps.dong}',
        '{dz.yin}':'{ps.bei}',
        '{dz.mao}':'{ps.xi}',
        '{dz.chen}':'{ps.nan}',
        '{dz.si}':'{ps.dong}',
        '{dz.wu}':'{ps.bei}',
        '{dz.wei}':'{ps.xi}',
        '{dz.shen}':'{ps.nan}',
        '{dz.you}':'{ps.dong}',
        '{dz.xu}':'{ps.bei}',
        '{dz.hai}':'{ps.xi}'
      },
      POSITION_DESC:{
        '{bg.kan}':'{ps.zhengBei}',
        '{bg.gen}':'{ps.dongBei}',
        '{bg.zhen}':'{ps.zhengDong}',
        '{bg.xun}':'{ps.dongNan}',
        '{bg.li}':'{ps.zhengNan}',
        '{bg.kun}':'{ps.xiNan}',
        '{bg.dui}':'{ps.zhengXi}',
        '{bg.qian}':'{ps.xiBei}',
        '{ps.center}':'{ps.zhong}'
      },
      NAYIN:{
        '{jz.jiaZi}': '{ny.haiZhong}{wx.jin}',
        '{jz.jiaWu}': '{ny.shaZhong}{wx.jin}',
        '{jz.bingYin}': '{ny.luZhong}{wx.huo}',
        '{jz.bingShen}': '{ny.shanXia}{wx.huo}',
        '{jz.wuChen}': '{ny.daLin}{wx.mu}',
        '{jz.wuXu}': '{ny.pingDi}{wx.mu}',
        '{jz.gengWu}': '{ny.luPang}{wx.tu}',
        '{jz.gengZi}': '{ny.biShang}{wx.tu}',
        '{jz.renShen}': '{ny.jianFeng}{wx.jin}',
        '{jz.renYin}': '{ny.jinBo}{wx.jin}',
        '{jz.jiaXu}': '{ny.shanTou}{wx.huo}',
        '{jz.jiaChen}': '{ny.fuDeng}{wx.huo}',
        '{jz.bingZi}': '{ny.jianXia}{wx.shui}',
        '{jz.bingWu}': '{ny.tianHe}{wx.shui}',
        '{jz.wuYin}': '{ny.chengTou}{wx.tu}',
        '{jz.wuShen}': '{ny.daYi}{wx.tu}',
        '{jz.gengChen}': '{ny.baiLa}{wx.jin}',
        '{jz.gengXu}': '{ny.chaiChuan}{wx.jin}',
        '{jz.renWu}': '{ny.yangLiu}{wx.mu}',
        '{jz.renZi}': '{ny.sangZhe}{wx.mu}',
        '{jz.jiaShen}': '{ny.quanZhong}{wx.shui}',
        '{jz.jiaYin}': '{ny.daXi}{wx.shui}',
        '{jz.bingXu}': '{ny.wuShang}{wx.tu}',
        '{jz.bingChen}': '{ny.shaZhong}{wx.tu}',
        '{jz.wuZi}': '{ny.piLi}{wx.huo}',
        '{jz.wuWu}': '{ny.tianShang}{wx.huo}',
        '{jz.gengYin}': '{ny.songBo}{wx.mu}',
        '{jz.gengShen}': '{ny.shiLiu}{wx.mu}',
        '{jz.renChen}': '{ny.changLiu}{wx.shui}',
        '{jz.renXu}': '{ny.daHai}{wx.shui}',
        '{jz.yiChou}': '{ny.haiZhong}{wx.jin}',
        '{jz.yiWei}': '{ny.shaZhong}{wx.jin}',
        '{jz.dingMao}': '{ny.luZhong}{wx.huo}',
        '{jz.dingYou}': '{ny.shanXia}{wx.huo}',
        '{jz.jiSi}': '{ny.daLin}{wx.mu}',
        '{jz.jiHai}': '{ny.pingDi}{wx.mu}',
        '{jz.xinWei}': '{ny.luPang}{wx.tu}',
        '{jz.xinChou}': '{ny.biShang}{wx.tu}',
        '{jz.guiYou}': '{ny.jianFeng}{wx.jin}',
        '{jz.guiMao}': '{ny.jinBo}{wx.jin}',
        '{jz.yiHai}': '{ny.shanTou}{wx.huo}',
        '{jz.yiSi}': '{ny.fuDeng}{wx.huo}',
        '{jz.dingChou}': '{ny.jianXia}{wx.shui}',
        '{jz.dingWei}': '{ny.tianHe}{wx.shui}',
        '{jz.jiMao}': '{ny.chengTou}{wx.tu}',
        '{jz.jiYou}': '{ny.daYi}{wx.tu}',
        '{jz.xinSi}': '{ny.baiLa}{wx.jin}',
        '{jz.xinHai}': '{ny.chaiChuan}{wx.jin}',
        '{jz.guiWei}': '{ny.yangLiu}{wx.mu}',
        '{jz.guiChou}': '{ny.sangZhe}{wx.mu}',
        '{jz.yiYou}': '{ny.quanZhong}{wx.shui}',
        '{jz.yiMao}': '{ny.daXi}{wx.shui}',
        '{jz.dingHai}': '{ny.wuShang}{wx.tu}',
        '{jz.dingSi}': '{ny.shaZhong}{wx.tu}',
        '{jz.jiChou}': '{ny.piLi}{wx.huo}',
        '{jz.jiWei}': '{ny.tianShang}{wx.huo}',
        '{jz.xinMao}': '{ny.songBo}{wx.mu}',
        '{jz.xinYou}': '{ny.shiLiu}{wx.mu}',
        '{jz.guiSi}': '{ny.changLiu}{wx.shui}',
        '{jz.guiHai}': '{ny.daHai}{wx.shui}'
      },
      WU_XING_GAN:{
        '{tg.jia}':'{wx.mu}',
        '{tg.yi}':'{wx.mu}',
        '{tg.bing}':'{wx.huo}',
        '{tg.ding}':'{wx.huo}',
        '{tg.wu}':'{wx.tu}',
        '{tg.ji}':'{wx.tu}',
        '{tg.geng}':'{wx.jin}',
        '{tg.xin}':'{wx.jin}',
        '{tg.ren}':'{wx.shui}',
        '{tg.gui}':'{wx.shui}'
      },
      WU_XING_ZHI:{
        '{dz.yin}':'{wx.mu}',
        '{dz.mao}':'{wx.mu}',
        '{dz.si}':'{wx.huo}',
        '{dz.wu}':'{wx.huo}',
        '{dz.chen}':'{wx.tu}',
        '{dz.chou}':'{wx.tu}',
        '{dz.xu}':'{wx.tu}',
        '{dz.wei}':'{wx.tu}',
        '{dz.shen}':'{wx.jin}',
        '{dz.you}':'{wx.jin}',
        '{dz.hai}':'{wx.shui}',
        '{dz.zi}':'{wx.shui}'
      },
      SHI_SHEN:{
        '{tg.jia}{tg.jia}':'{ss.biJian}',
        '{tg.jia}{tg.yi}':'{ss.jieCai}',
        '{tg.jia}{tg.bing}':'{ss.shiShen}',
        '{tg.jia}{tg.ding}':'{ss.shangGuan}',
        '{tg.jia}{tg.wu}':'{ss.pianCai}',
        '{tg.jia}{tg.ji}':'{ss.zhengCai}',
        '{tg.jia}{tg.geng}':'{ss.qiSha}',
        '{tg.jia}{tg.xin}':'{ss.zhengGuan}',
        '{tg.jia}{tg.ren}':'{ss.pianYin}',
        '{tg.jia}{tg.gui}':'{ss.zhengYin}',
        '{tg.yi}{tg.yi}':'{ss.biJian}',
        '{tg.yi}{tg.jia}':'{ss.jieCai}',
        '{tg.yi}{tg.ding}':'{ss.shiShen}',
        '{tg.yi}{tg.bing}':'{ss.shangGuan}',
        '{tg.yi}{tg.ji}':'{ss.pianCai}',
        '{tg.yi}{tg.wu}':'{ss.zhengCai}',
        '{tg.yi}{tg.xin}':'{ss.qiSha}',
        '{tg.yi}{tg.geng}':'{ss.zhengGuan}',
        '{tg.yi}{tg.gui}':'{ss.pianYin}',
        '{tg.yi}{tg.ren}':'{ss.zhengYin}',
        '{tg.bing}{tg.bing}':'{ss.biJian}',
        '{tg.bing}{tg.ding}':'{ss.jieCai}',
        '{tg.bing}{tg.wu}':'{ss.shiShen}',
        '{tg.bing}{tg.ji}':'{ss.shangGuan}',
        '{tg.bing}{tg.geng}':'{ss.pianCai}',
        '{tg.bing}{tg.xin}':'{ss.zhengCai}',
        '{tg.bing}{tg.ren}':'{ss.qiSha}',
        '{tg.bing}{tg.gui}':'{ss.zhengGuan}',
        '{tg.bing}{tg.jia}':'{ss.pianYin}',
        '{tg.bing}{tg.yi}':'{ss.zhengYin}',
        '{tg.ding}{tg.ding}':'{ss.biJian}',
        '{tg.ding}{tg.bing}':'{ss.jieCai}',
        '{tg.ding}{tg.ji}':'{ss.shiShen}',
        '{tg.ding}{tg.wu}':'{ss.shangGuan}',
        '{tg.ding}{tg.xin}':'{ss.pianCai}',
        '{tg.ding}{tg.geng}':'{ss.zhengCai}',
        '{tg.ding}{tg.gui}':'{ss.qiSha}',
        '{tg.ding}{tg.ren}':'{ss.zhengGuan}',
        '{tg.ding}{tg.yi}':'{ss.pianYin}',
        '{tg.ding}{tg.jia}':'{ss.zhengYin}',
        '{tg.wu}{tg.wu}':'{ss.biJian}',
        '{tg.wu}{tg.ji}':'{ss.jieCai}',
        '{tg.wu}{tg.geng}':'{ss.shiShen}',
        '{tg.wu}{tg.xin}':'{ss.shangGuan}',
        '{tg.wu}{tg.ren}':'{ss.pianCai}',
        '{tg.wu}{tg.gui}':'{ss.zhengCai}',
        '{tg.wu}{tg.jia}':'{ss.qiSha}',
        '{tg.wu}{tg.yi}':'{ss.zhengGuan}',
        '{tg.wu}{tg.bing}':'{ss.pianYin}',
        '{tg.wu}{tg.ding}':'{ss.zhengYin}',
        '{tg.ji}{tg.ji}':'{ss.biJian}',
        '{tg.ji}{tg.wu}':'{ss.jieCai}',
        '{tg.ji}{tg.xin}':'{ss.shiShen}',
        '{tg.ji}{tg.geng}':'{ss.shangGuan}',
        '{tg.ji}{tg.gui}':'{ss.pianCai}',
        '{tg.ji}{tg.ren}':'{ss.zhengCai}',
        '{tg.ji}{tg.yi}':'{ss.qiSha}',
        '{tg.ji}{tg.jia}':'{ss.zhengGuan}',
        '{tg.ji}{tg.ding}':'{ss.pianYin}',
        '{tg.ji}{tg.bing}':'{ss.zhengYin}',
        '{tg.geng}{tg.geng}':'{ss.biJian}',
        '{tg.geng}{tg.xin}':'{ss.jieCai}',
        '{tg.geng}{tg.ren}':'{ss.shiShen}',
        '{tg.geng}{tg.gui}':'{ss.shangGuan}',
        '{tg.geng}{tg.jia}':'{ss.pianCai}',
        '{tg.geng}{tg.yi}':'{ss.zhengCai}',
        '{tg.geng}{tg.bing}':'{ss.qiSha}',
        '{tg.geng}{tg.ding}':'{ss.zhengGuan}',
        '{tg.geng}{tg.wu}':'{ss.pianYin}',
        '{tg.geng}{tg.ji}':'{ss.zhengYin}',
        '{tg.xin}{tg.xin}':'{ss.biJian}',
        '{tg.xin}{tg.geng}':'{ss.jieCai}',
        '{tg.xin}{tg.gui}':'{ss.shiShen}',
        '{tg.xin}{tg.ren}':'{ss.shangGuan}',
        '{tg.xin}{tg.yi}':'{ss.pianCai}',
        '{tg.xin}{tg.jia}':'{ss.zhengCai}',
        '{tg.xin}{tg.ding}':'{ss.qiSha}',
        '{tg.xin}{tg.bing}':'{ss.zhengGuan}',
        '{tg.xin}{tg.ji}':'{ss.pianYin}',
        '{tg.xin}{tg.wu}':'{ss.zhengYin}',
        '{tg.ren}{tg.ren}':'{ss.biJian}',
        '{tg.ren}{tg.gui}':'{ss.jieCai}',
        '{tg.ren}{tg.jia}':'{ss.shiShen}',
        '{tg.ren}{tg.yi}':'{ss.shangGuan}',
        '{tg.ren}{tg.bing}':'{ss.pianCai}',
        '{tg.ren}{tg.ding}':'{ss.zhengCai}',
        '{tg.ren}{tg.wu}':'{ss.qiSha}',
        '{tg.ren}{tg.ji}':'{ss.zhengGuan}',
        '{tg.ren}{tg.geng}':'{ss.pianYin}',
        '{tg.ren}{tg.xin}':'{ss.zhengYin}',
        '{tg.gui}{tg.gui}':'{ss.biJian}',
        '{tg.gui}{tg.ren}':'{ss.jieCai}',
        '{tg.gui}{tg.yi}':'{ss.shiShen}',
        '{tg.gui}{tg.jia}':'{ss.shangGuan}',
        '{tg.gui}{tg.ding}':'{ss.pianCai}',
        '{tg.gui}{tg.bing}':'{ss.zhengCai}',
        '{tg.gui}{tg.ji}':'{ss.qiSha}',
        '{tg.gui}{tg.wu}':'{ss.zhengGuan}',
        '{tg.gui}{tg.xin}':'{ss.pianYin}',
        '{tg.gui}{tg.geng}':'{ss.zhengYin}'
      },
      ZHI_HIDE_GAN:{
        '{dz.zi}': ['{tg.gui}'],
        '{dz.chou}': ['{tg.ji}', '{tg.gui}', '{tg.xin}'],
        '{dz.yin}': ['{tg.jia}', '{tg.bing}', '{tg.wu}'],
        '{dz.mao}': ['{tg.yi}'],
        '{dz.chen}': ['{tg.wu}', '{tg.yi}', '{tg.gui}'],
        '{dz.si}': ['{tg.bing}', '{tg.geng}', '{tg.wu}'],
        '{dz.wu}': ['{tg.ding}', '{tg.ji}'],
        '{dz.wei}': ['{tg.ji}', '{tg.ding}', '{tg.yi}'],
        '{dz.shen}': ['{tg.geng}', '{tg.ren}', '{tg.wu}'],
        '{dz.you}': ['{tg.xin}'],
        '{dz.xu}': ['{tg.wu}', '{tg.xin}', '{tg.ding}'],
        '{dz.hai}': ['{tg.ren}', '{tg.jia}']
      },
      YI_JI:[
        '{yj.jiSi}',
        '{yj.qiFu}',
        '{yj.qiuSi}',
        '{yj.kaiGuang}',
        '{yj.suHui}',
        '{yj.qiJiao}',
        '{yj.zhaiJiao}',
        '{yj.muYu}',
        '{yj.chouShen}',
        '{yj.zaoMiao}',
        '{yj.siZhao}',
        '{yj.fenXiang}',
        '{yj.xieTu}',
        '{yj.chuHuo}',
        '{yj.diaoKe}',
        '{yj.jiaQu}',
        '{yj.DingHun}',
        '{yj.naCai}',
        '{yj.wenMing}',
        '{yj.naXu}',
        '{yj.guiNing}',
        '{yj.anChuang}',
        '{yj.heZhang}',
        '{yj.guanJi}',
        '{yj.dingMeng}',
        '{yj.jinRenKou}',
        '{yj.caiYi}',
        '{yj.wanMian}',
        '{yj.kaiRong}',
        '{yj.xiuFen}',
        '{yj.qiZuan}',
        '{yj.poTu}',
        '{yj.anZang}',
        '{yj.liBei}',
        '{yj.chengFu}',
        '{yj.chuFu}',
        '{yj.kaiShengFen}',
        '{yj.heShouMu}',
        '{yj.ruLian}',
        '{yj.yiJiu}',
        '{yj.puDu}',
        '{yj.ruZhai}',
        '{yj.anXiang}',
        '{yj.anMen}',
        '{yj.xiuZao}',
        '{yj.qiJi}',
        '{yj.dongTu}',
        '{yj.shangLiang}',
        '{yj.shuZhu}',
        '{yj.kaiJing}',
        '{yj.zuoBei}',
        '{yj.chaiXie}',
        '{yj.poWu}',
        '{yj.huaiYuan}',
        '{yj.buYuan}',
        '{yj.faMuZuoLiang}',
        '{yj.zuoZhao}',
        '{yj.jieChu}',
        '{yj.kaiZhuYan}',
        '{yj.chuanPing}',
        '{yj.gaiWuHeJi}',
        '{yj.kaiCe}',
        '{yj.zaoCang}',
        '{yj.saiXue}',
        '{yj.pingZhi}',
        '{yj.zaoQiao}',
        '{yj.zuoCe}',
        '{yj.zhuDi}',
        '{yj.kaiChi}',
        '{yj.faMu}',
        '{yj.kaiQu}',
        '{yj.jueJing}',
        '{yj.saoShe}',
        '{yj.fangShui}',
        '{yj.zaoWu}',
        '{yj.heJi}',
        '{yj.zaoChuChou}',
        '{yj.xiuMen}',
        '{yj.dingSang}',
        '{yj.zuoLiang}',
        '{yj.xiuShi}',
        '{yj.jiaMa}',
        '{yj.kaiShi}',
        '{yj.guaBian}',
        '{yj.naChai}',
        '{yj.qiuCai}',
        '{yj.kaiCang}',
        '{yj.maiChe}',
        '{yj.zhiChan}',
        '{yj.guYong}',
        '{yj.chuHuoCai}',
        '{yj.anJiXie}',
        '{yj.zaoCheQi}',
        '{yj.jingLuo}',
        '{yj.yunNiang}',
        '{yj.zuoRan}',
        '{yj.guZhu}',
        '{yj.zaoChuan}',
        '{yj.geMi}',
        '{yj.zaiZhong}',
        '{yj.quYu}',
        '{yj.jieWang}',
        '{yj.muYang}',
        '{yj.anDuiWei}',
        '{yj.xiYi}',
        '{yj.ruXue}',
        '{yj.liFa}',
        '{yj.tanBing}',
        '{yj.jianGui}',
        '{yj.chengChuan}',
        '{yj.duShui}',
        '{yj.zhenJiu}',
        '{yj.chuXing}',
        '{yj.yiXi}',
        '{yj.fenJu}',
        '{yj.TiTou}',
        '{yj.zhengShou}',
        '{yj.naChu}',
        '{yj.buZhuo}',
        '{yj.tianLie}',
        '{yj.jiaoNiuMa}',
        '{yj.huiQinYou}',
        '{yj.fuRen}',
        '{yj.qiuYi}',
        '{yj.zhiBing}',
        '{yj.ciSong}',
        '{yj.qiJiDongTu}',
        '{yj.poWuHuaiYuan}',
        '{yj.gaiWu}',
        '{yj.zaoCangKu}',
        '{yj.liQuanJiaoYi}',
        '{yj.jiaoYi}',
        '{yj.liQuan}',
        '{yj.anJi}',
        '{yj.huiYou}',
        '{yj.qiuYiLiaoBing}',
        '{yj.zhuShi}',
        '{yj.yuShi}',
        '{yj.xingSang}',
        '{yj.duanYi}',
        '{yj.guiXiu}',
        '{s.none}'
      ],
      LU:{
        '{tg.jia}':'{dz.yin}',
        '{tg.yi}':'{dz.mao}',
        '{tg.bing}':'{dz.si}',
        '{tg.ding}':'{dz.wu}',
        '{tg.wu}':'{dz.si}',
        '{tg.ji}':'{dz.wu}',
        '{tg.geng}':'{dz.shen}',
        '{tg.xin}':'{dz.you}',
        '{tg.ren}':'{dz.hai}',
        '{tg.gui}':'{dz.zi}',
        '{dz.yin}':'{tg.jia}',
        '{dz.mao}':'{tg.yi}',
        '{dz.si}':'{tg.bing},{tg.wu}',
        '{dz.wu}':'{tg.ding},{tg.ji}',
        '{dz.shen}':'{tg.geng}',
        '{dz.you}':'{tg.xin}',
        '{dz.hai}':'{tg.ren}',
        '{dz.zi}':'{tg.gui}'
      },
      DAY_YI_JI:'30=192531010D:838454151A4C200C1E23221D212726,030F522E1F00=2430000C18:8319000776262322200C1E1D,06292C2E1F04=32020E1A26:7917155B0001025D,0F522E38201D=162E3A0A22:790F181113332C2E2D302F1554,7001203810=0E1A263202:79026A17657603,522E201F05=0D19250131:7911192C2E302F00030401060F1571292A75,707C20522F=0C18243000:4F2C2E2B383F443D433663,0F01478A20151D=0E1A320226:3840,0001202B892F=14202C3808:3807504089,8829=0E1A263202:383940,6370018A75202B454F6605=32020E1A26:38394089,0001202B22=16223A0A2E:384C,8A2020=2B3707131F:2C2E5B000739337C38802D44484C2425201F1E272621,5229701535=121E2A3606:2C2E2D2B156343364C,0F4729710D708A20036A1904=0D19250131:5040262789,0F7129033B=202C380814:5040000738,0F7D7C584F012063452B35=1A2632020E:50400089,8813=1A2632020E:69687011180F791966762627201E,0352292E8034=182430000C:291503000D332E53261F2075,0F5238584F450B=000C182430:297170192C2E2D2F2B3E363F4C,0F521563200103470B=131F2B3707:297115030102195283840D332C2E,0F1F5863201D8A02=222E3A0A16:261F1E20232289,52290058363F32=16222E3A0A:261F201E232289,8D39=0D19310125:262322271E201D21,52450F4F09=0D19253101:262322271E202189,1F4526=16222E3A0A:262322271F1E20,712906=0F1B273303:17262322274050,80387C6B2C=0915212D39:1707702C2E71291F20,0F52000106111D15=16222E3A0A:170007386A7448363F261F1E,030F79636F2026=030F1B2733:1784832C2E5B26201F,0F010D2913=182430000C:175447440D15838477656A49,2B2E1F8A202228=101C283404:70504C7889,8803=0D19250131:700F181126151E20001A7919,8D2F=0915212D39:705283845B0D2F71,0F202E4106=3606121E2A:70786289,06802E1F23=1824000C30:70076A363F,292017=202C380814:700718111A302F717566,0F2B2E2026=3B0B17232F:70545283842E71291A7933192A5D5A5040,090C384F45208A1D6B38=212D390915:7039170F45513A2C2E7129242526271F201D,00010352153A=15212D3909:703911170E2C2E2D2F4B15712952633D,092B8A2027=010D192531:702D155483840F63262720,53292F017D4F38442B2E1F4717=16222E3A0A:705C4C39171A4F0E7971295B5248,0F2E1F1D37=1A2632020E:2E260F27201F,523815292F1A22=0E1A260232:64262322271F2021,0F2F293822=2F3B0B1723:161A0F1526271F4C,586103473818=2430000C18:161A7889,292E1F0F386131=17232F3B0B:04795B3F651A5D,0F5201062016=14202C3808:04170F79195D1A637566363F76,01522E8A2039=132B37071F:0470170F191A134C8384662426232227201E,8D08=0D19253101:040370181123220F1326271E2021,29153B=0D19310125:040307177938494C,0F26207017=0E2632021A:0403010218111A17332C2E2D2B15713E6575,45382064291D=142C380820:04033918110F0D2C2E7129332D2B72528384547566,8D1C=1830000C24:040318111A17332C15290D200C7A,4745063835=0F2733031B:040318111A16175B795452848315302F6563395D,387029202E=14202C3808:04031975363F6366,0F5401202C5283842E2F1E=0E1A320226:0403080618111A16332E2F152A09537919702C5445490D75072B,8063203820=182430000C:04067033392C7161262322271E1D210C,8D2F=101C283404:3F4889,881C=2733030F1B:3F74397677658988,0F3847201D=293505111D:3F8B657789,0F2029702E7D35=111D293505:3F8B6589,1F200A=020E1A2632:3F656477,0F2B71292005=111D290535:3F6589,8810=0F1B273303:3F88,2B38200F1C=293505111D:0F83843D363F776424,15462F2C520329712A=0F1B273303:0F17795B54838458,52807C3811=121E2A3606:0F172C2E387129363F7566512D4E4461,01034752203A=172F3B0B23:0F171511793F76584C,0347200C1D20=2D39091521:0F175B3975660745514F2B4825201E211D,010352292E2E=0F1B273303:0F170070792C2E261F,040341232228=05111D2935:0F1700707129385C363F3D1F1E232226,80412B202F14=14202C3808:0F17000728705448757A,522E1F15562F05=30000C1824:0F17000102061979454F3A15477677,241F8A2021=2F3B0B1723:0F17000102060370392E52838453331F,452F2C266A79292B203810=0C18243000:0F170001020E032A70692C2E302F802D2B0D7129474C201F2322,5211183809615D34=1A2632020E:0F171170792F5B1566770001032C2B802D,29387C207134=14202C3808:0F0D33000103452E528384297115752620,63386F7014=15212D3909:0F7045332C2E71201F1D21,4701155229530327=101C283404:0F70161715232238838426271F20,7D035219=121E2A3606:0F705B0004037C5D15653F1F26,522B473809=131F2B0737:0F705215261E20,012E1F25=182430000C:0F707B7C00012F75,52201B=2531010D19:0F706A151E201D528384544466,47010C2E292F2C3820=14202C3808:0F707500261E20,382E1F05=3606121E2A:0F161A17452F0D33712C2E2B5443633F,150170208A0327=0E1A263202:0F150370002E0D3979528384532971331F1E20,477D0D=06121E2A36:0F5B8370000102060403161A494447,386A418A201A=17232F3B0B:0F03700D332C2E2971152F52838463,01004547380C26=101C283404:0F03700D33195284835329711563,01260038206B0E=131F2B3707:0F03706A4F0D332C528384532E29711563,4500750F=131F2B3707:0F0370010239332E2C19528384532971156375262720,8D18=17232F3B0B:0F0370390D332C192E2971637547202322,581528=0E1A263202:0F0302791566046F,29710D722A38528384202E4530=0E1A263202:0F030102392E15634447001F1E,293845200D707538=1E2A360612:0F0300017039712952542D2C302F80380D2A363F3349483E616320,1118150C1F2E20=33030F1B27:0F03000102700D29713963451F0C20,528338542F15806128=121E2A3606:0F030001027039452971150D332C2F6327,2052838403=2C38081420:0F030001022A0D3945297115528384637020,476A382E1F4426=010D192531:0F03390D332C1929711563261D2E2322,382000521118750C706B15=131F2B3707:0F033915666A52261E272048,382E2F6329712C0114=0D19253101:0F52838403700D332C29712E1F27201E2322,1545017505=131F2B3707:0F528400012E7129,092026=3707131F2B:0F528471295B795D2B155333565A446375661F201E272621,00016B0C4113=14202C3808:0F280001363F8B4326232220,2E1F47032F7D35=16222E3A0A:0F0211195465756679,2F384570202B6A10=15212D3909:0F0102700D332C2E2F0319528384531529716345261F2322,8D32=101C283404:0F0102037039330D5284832971152E1F0C,0026206B37=16222E3A0A:0F003854,20521D2106=020E1A2632:0F00175058,5D6B80382E16=1B2733030F:0F00701784831952712C2E1526271F,033806201F=2B3707131F:0F00701A17830E544C5C78,7129632E1F38208A452F16=15212D3909:0F00040370396A742E15444948,458A384F2021=16222E3A0A:0F005B261F20,2E2F1D=2531010D19:0F0003450D3329712C2E2F1575,528A63705A20587D7C12=17232F3B0B:0F00030D70332C2E3952838453542971156375,6B2019=1B2733030F:0F000301020D297115332E1F0C,165220262E=121E2A3606:0F00030102700D332E2C192971155383846375261F1E20,8D1F=33030F1B27:0F00030102700D19297115332C2B535448,2E45208A00=2632020E1A:0F00030102705283842E544779,2920454F754C3836=16222E3A0A:0F0052037029710D332C15,7545584F8A201D2121=121E2A3606:0F00074850,8A2036=0D25310119:0F00071A706A717677492923221E202726,80522E1F39=1E2A360612:0F006A385040740717,1F70631E=212D390915:0F006A1938271779,565A4575522F801F1E632B=121E2A3606:0F00010D0302703352838453297115632E,208A454F2B=0E1A263202:0F000170390D332E2971152F63751F1E20,52846A381F=14202C3808:0F000106387129,2E1F24=14202C3808:0F0001062E7129,522010=0814202C38:0F0001062871292E7C528384032C5C2A15767765,11185D8A206B08=131F2B0737:0F0001067C1F20,522900=202C380814:0F0001020D700339332C192A83842971152E1F0C20262322,065256386110=111D293505:0F000102700D332C2E297115383F631F20,0347562B=14202C3808:0F000102700D332C712E15261F201E,80036A61473831=0C18243000:0F000102700D335283845329711563,38048A7D45202A=14202C3808:0F000102702E15471F1E,294F2B452C2F268011=0D19253101:0F0001022E792D3E75663D19,472063703852292B39=222E3A0A16:0F0001022E154826271F1E203874362322,036312=0D19253101:0F000102032971152C2E19,4720637038522B15=111D293505:0F000102030D70332E3919528384532971152B2F201F0C,8D1B=232F3B0B17:0F000102030D7033528384534529711520,63475814=131F2B3707:0F000102030D332C2E195283845329716375261E2322,8D19=15212D3909:0F00010203700D332C2E1929711552838453637526202322,8D09=111D293505:0F00010203700D332E2F192971152B52838453631F20,8D33=1A2632020E:0F00010203700D332E2F1929711552838453261F201E2322,8D03=2E3A0A1622:0F0001020370332C2E2F1575261F,2971476A458352380C=111D293505:0F0001020370332E2F0D19297115637566302B2C3979,8D08=000C182430:0F000102037039297175261F1D21,454F2E1563410F=17232F3B0B:0F0001020370390D3319297115632E2C752620212322,8D07=3606121E2A:0F0001020370390D332C1929712E157563548384534C,20248A38=16222E3A0A:0F0001020370390D1952838453542971631F0C,152036=14202C3808:0F00010203703915632719792322,80262045297158750F=111D293505:0F00010203528384157033,752971206B452F2B262E05=3404101C28:0F00010206030D7129302F79802D7C2B5C4744,11701D2052843833=111D293505:0F00010206181139702E1F686F6A792D2C304E153375664923221D21,52296B0D800D=15212D3909:0F000102070D70332C2E19528384297115637526201E2322,8D05=2C38081420:0F0001021A175D2C19152E302F7183846379,8A20704F7545410A=131F2B3707:0F001A651707,565A58202E1F476320=121E36062A:0F11707B7C5271291E20,2E1F39=111D293505:0F11700001522E71291F20,2B07=131F2B0737:0F11700001397129,2E2002=111D293505:0F11707129,2E1F2002=131F37072B:0F1152702E2F71291F20,000103=131F37072B:0F1152702E2F71291F20,7A3A=111D293505:0F117B7C2C2E71291F20,520300=111D350529:0F110001702E2F71291F20,0621=101C280434:0F11000170717B,522E1F0A=06121E2A36:0F110001708471292E1F20,03388051561C=121E2A3606:0F1100017B7C702E7129,522B22=2D39091521:0F110039702C2E522F1574487B7C2D4E804B,098A204538612B=05111D2935:0F1118795B65170002195D,52382E8A201E=2531010D19:0F111829711500010370390D332E750C201F,4552832F382B8004=2A3606121E:0F1118175C000301027039450D29332C2E2F15631F,8A582020=31010D1925:0F1118032A0D545283841A802D2C2E2B71296366774744201F26232221,010900150C06=2C38081420:0F11180300706A2E1549466319,292F26806B382B20754506=2E3A0A1622:0F1118528384530001035C702971152B332C2E63201F1E23222621,6B75452D4F802E=111D293505:0F1118060300017B7C792E39767566261F20,7129805136=232F3B0B17:0F111800171A454F514E3A3871157765443D23221E262720,80612E1F1C=212D390915:0F11180003706A4F0D332C2E192971155363751F20262322,524746416128=3B0B17232F:0F111800037039450D2971332C632026,1F2E2B38528327=3B0B17232F:0F11180006032A0D70332E011954838471152C202322,58477D630C=0814202C38:0F1118000106287129705B032C2E302F802D4E2B201F,528458384108=380814202C:0F11180001027039302971542F7526201E,63472E151F583A=1E2A360612:0F1118000102030D70332C2E192971158384535426201E2322,471F1B=1F2B370713:0F1118000102030D70332C2E195283845329711563261F0C20,4745752522=3505111D29:0F1118000102030D70332E2C192971153953631F0C262720,5284612528=390915212D:0F111800010203700D332C2E192971152F4B49471F270C2322,52562B2029=390915212D:0F111800010203391929710D1552838453,2075708A456309410F=0A16222E3A:0F111800010206032A0D097170292D302F1575761320,521F47251D=1F2B370713:0F18000102111A1703154F2C2E382D2F807566,7163708A1F207D2A=05111D2935:0F111800017C5C2C2E7129,527015382021=2B3707131F:0F11185C0370332D152322528384636626271E,2F292C2E1F00010601=2430000C18:0F11185C0001092A0D7014692983847B7C2C2E302F802D2B,06454F208A2E=0D19253101:0F11181200171A7919547638,5215201D09=3A0A16222E:0F1A1716007015713F261F2720,5263587D2B470304=111D293505:0F1A0070153871291F20,7A7629=010D192531:0F181179005B712980152D4E2A0D533358,5270208A11=0814202C38:0F181138171A7975665B52845415,47701F8A2013=121E2A3606:0F181117795B5C007054292A0D690403332D2C2E66632B3D,8A454F3822=121E2A3606:0F1811705200012E71291F20,382A=16222E0A3A:0F1811705200012E71291F20,062B27=14202C0838:0F18117052000171291E20,2E1F27=16222E0A3A:0F18117000012E71291F20,527A06=111D290535:0F1811700001062E2F1F20,712912=14202C3808:0F181100062839707952542C2E302F03565A7566441F1E,0D29802B2029=1824300C00:0F181100012C2E7129,522025=121E2A0636:0F18110001261F20,03522E=0915212D39:0F18110001702C2E7129,6F454F098A2025=030F1B2733:0F18110001702C2E71291F0D2B152F2127,5283162014=16222E3A0A:0F18110001707B7C0D7129,52565A152B2034=17232F3B0B:0F1811000104037115454F7677657B7C392023222726210C,52092E1F27=3707131F2B:0F181100010603797B7C802D302F2B6743441F202322,2952477D2528=14202C0838:0F181100017B7C2E71291F20,036F33=0D19253101:0F18110001027939706954528384685D15565A75201E1D26,29032E11=182430000C:0F1811000102062A0D2C2D804B2B672E2F7129,70471F8A2030=17232F3B0B:0F5C707971292C2E0E032A0D6A804B2D8C2B3348634C,52110915462031=15212D3909:0F5C5B0001032A0D7052842C2E71291F20,1118517D462B=0F1B273303:0F5C111800015B712952841F20,756A251A=2733030F1B:1545332C2E2F84836375662620,0F0003700D71292B1C=0E1A320226:1516291211020056,06382007=000C182430:1551000403706A454F3A3D771F262322271E1D21,382B41522016=17232F3B0B:1500443626271F1E,29710F47380D19520337=182430000C:150001021745512E443D65262322,2B63387C18=192531010D:151A83842627202322,580F7003632E1F297C26=0E1A263202:15391A302F83845475662627201E,0F702E4629004708=3606121E2A:5B000102073911522C302F3A678C363F33490D482425200C1E2322,0F15382E1F6116=1E2A360612:5B71297000010611182A0D39792C2E332D4E80151F202621,52454F3804=2C38081420:5B11180001020328700D332C2E195283847115632F751F2720,290F476630=0C18243000:201E27262322,8902=3404101C28:2A0D11180F52848353037039156358332C2E,3820002628=010D192531:4089,030F565A61206B27=1824300C00:4089,8836=1C28340410:0370833F0F6A5215,010D582E1F202C2F2938=112935051D:03700F,79192C2E2D715275262322271F201D2136=112935051D:0370110F45510D3371290941614C522623222720,8D3B=152D390921:03047039171A533852443D363F,8D11=0F1B273303:030402111A16175B4F3A2B153E0079015D54528483696A51,7006200F05=0F1B270333:03041A174533302F56795B3E808339528454,700F292026=121E2A3606:037B7C2E2F261F20,0F14=1E2A360612:030270170F45513A2C71295283842A0D532D24252623222720,155A382E1F2F=1B2733030F:03027011170D332D2C2E2F716152838454,010F201F2C=121E2A3606:03027039450D332C2F2D2971528384636626202322,581535=212D390915:03020E0F18110D332C2E2D2F4971293E615244756653,8A202531=1B2733030F:030102703945802D2C512B7129092322270C7566,112E528325=2D39091521:030102062C2E543E3D636679,380D19462971001F=293505111D:03111A171538193E3F,0F632C2E70454F200C19=17232F3B0B:031A2B7915656A,0F177001204529710D632E2F02=32020E1A26:033945302F838475262720,297071000F2E1F3810=17232F3B0B:0339332C2E1575201E26,0F520D631F29712A72473826=390915212D:0339332C2E302B66201D1F27,0D2971010015520F6B0E=15212D3909:03392D2E332F211D201F1E27,0F7015380029710D195824=16223A0A2E:036F791E20,522E1F31=1D29350511:5283845B79037B7C802D2C2E4E302F2B38493D4463664C1F2021,0F0D712917=15212D3909:5283845303702971150D2F,388A6A6D0F2012=111D293505:528384530370331929272E2B2F631F1D20,0F156B380E=0D19253101:528384530339454F0D297115332E2F637520,0F00705802=2A3606121E:528384530339332E152C2F58631F20,380D000F2900=283404101C:528384530003010215392C20,1112180F29560D2E1F754511=15212D3909:5283845300031929150D332C2E63,0F217045208A717521=3505111D29:5283845300010670802D2C2E4E155B201F1E232221,380F71296A0E=17232F3B0B:5283845354037029711575262720,631F58000F2E38010D=111D293505:528384000103451915332C2E631F2720,29716A0D0F7019=1D29350511:5283840001032E1570637566302F391F,0F4729712030=16222E3A0A:5283845479036A2627201E,0F380D70297115012F1A=1F2B370713:528384542E03700F111869565A7566631F1E2021,297138000C31=121E2A3606:52838454443D65002C2E15495D1F,0F417D712B38630F=0D19253101:5283845444360F11756415,2C2F29016B472E2B20381D=212D390915:528384545363000103332E15,0F1F197029710D757D2032=121E2A3606:528384546315332C2E2F26201F2322,0F0D45002971756B17=192531010D:52838454754C2971150301022E,0F63206A0938268A4117=1B2733030F:52848353000103297115332E2F19,0F8A514F6A6620754526=1824300C00:528403395B2F1E20,0F012D=0B17232F3B:5254700001020612692D4E584647336375662E1F1E,71290D262037=131F2B3707:525400045B17791A565D754C7866,2E1F207C34=0F2733031B:483F89,8838=232F3B0B17:767779392623222789,152B1F1D200E=0A16222E3A:767789,528300292025=14202C3808:7665261F20,0F291A=222E3A0A16:7665262322271F201E21,0F0029807124=1824000C30:7889,292E1F24=101C283404:8D,8832=1D29350511:63767789,522E0006206B31=131F2B3707:7B7C343589,0F7038=2632020E1A:7B7C343589,520F20=0E1A260232:7B34,8812=1C28340410:02703918110F7919155283756626232227201E,012C2E1F0C29=121E2A3606:020F11161A17454F2C2E2D302F2B38434C,2070016328=1824300C00:02060418110D332C2E415B637566262322271F20,520F23=142038082C:07504089,0F010C=15212D3909:07262723221F40,0F7129523B=2430000C18:0717363F1A2C4F3A67433D8B,71290F0103471A=2531010D19:0704031118528384542D2E4E49201F1E1D2127,292B000C3B=283404101C:073F7765644889,012014=111D293505:074048261F202322,0F71454F1500018008=111D293505:07404826271F1E2089,882C=0D19253101:07565A5283845463756677261F20,010F15296120=2F3B0B1723:07487677393F89,0F2952151F1D30=111D293505:074889,06520F3808=17232F3B0B:074889,883B=131F2B3707:074889,8832=15212D3909:07762623221F1E20,000F1552296B2F2A=0D19253101:0776776A742623221F200C211D1E,11180F2F5206802B0B=04101C2834:0776776564,000F29382011=101C283404:0706397B7C794C636A48,520F7129472026=14202C3808:077C343589,880A=380814202C:076A79040363660F5D363F,52292E1F20382F15560123=16223A0A2E:076A696819,0F2918=222E3A0A16:076A171552847983546578,712970010F2D=182430000C:076A48,45752F29384C0F204F612B30=131F2B3707:076A7626271F1E20,0D0F29382F2E0E=0814202C38:07343589,065238=1C28340410:070039201F0C2789,06030F292F23=101C280434:076564,0F292002=0D19253101:073918111A17332C2E71292322271F1E20481D45548384,38002F702A=1824300C00:7C343589,8801=172F3B0B23:6A79363F65,0F292B7118=1B2733030F:6A170F19,5845754C201F4F382430=1B2733030F:6A170F1963766F,5452201F32=0C18243000:6A0339332C20528384531563,29713801000F0C47806B3B=2A3606121E:77766564000789,0F52201E8A01=202C380814:1F2027260076232289,0F29528339=0F1B330327:3435,8809=0F1B273303:34357B7C,8818=121E2A3606:34357B7C7789,0F291D=232F3B0B17:34357B7C89,0F2021=33030F1B27:34357B7C89,030F27=390915212D:34357B7C89,712917=1D29350511:3435073989,8802=2C38081420:34357C89,0111180F292006=30000C1824:34357C89,71291A=14202C3808:34357C89,8A2036=182430000C:3435000789,8835=232F3B0B17:34350089,0F2025=3707131F2B:34353989,0F2037=0D25310119:343589,0F52202D=0F1B273303:343589,0F7152290D=131F2B3707:343589,8830=121E2A3606:343589,881C=16222E3A0A:343589,8819=131F2B3707:343589,880F=15212D3909:343589,8832=14202C3808:343589,8813=0D19253101:343589,8811=17232F3B0B:343589,881E=142C380820:017018110F1A2E15495247838463462322271F,8D03=0F1B270333:0103040818111A155284262322271E20217A79708330,38472E631B=14202C3808:010670170F0E3A294152838454262322271F201E,2E1815442C=0F1B273303:01067071292C2E1F20,1103150F520A=17232F0B3B:010670181126271F202165,293816=182430000C:0106111839513A2C2E2D2F8C804B4723221F63,7152292037=0F2733031B:010203040618110F3315292A271D200C6339171A712C2E30491E21,7A21=0E1A260232:010206040318110F2E292A27200C70072C302F541F392B49,381512=1A2632020E:010206110F452C2E7129095B5226232227201F0C,58804B036B2B381C=142C380820:01023918112E2D493E52756624262322271F20,8D12=121E2A3606:008354,06462F2E1F27=030F1B2733:00797084831754,0F2E472D4E1F06=0D19250131:0079701811072C2E01060F33152627200C7A1A302F4576631F2B,8052382900=172F3B0B23:00790F072C2E0103047018111A262322271E7A302F5448637545,293815561E=101C340428:007952151E20,0F2E1F33=0F1B273303:007984831A160F1719,632E20471D6B01=152D390921:0079110F0304062A528423222627207A19701A2C2E2F5D83,294513=0F1B273303:0079181A165B332F2B262322271E2021030469702D4E49712930845D,454F05=152139092D:0079192E2F030417332D1552847A5D,4E201F=162E3A0A22:003826232277,632E20523A=0D19310125:0038262389,521513=1C28340410:00384089,0F202E157C07=04101C2834:00384089,152967631F=101C283404:00384740,0F2037=1C28340410:00387765504089,0F157C04=131F37072B:00385476,521F13=16222E3A0A:003854767789,2E1F522010=131F2B3707:003854637519,205D1D1F52151E210F=121E2A3606:003889,52201F1D4733=121E2A3606:003889,881F=212D390915:001D23221E2789,52290F2E1F202B=07131F2B37:002C7080305C784C62,2E1F472001=283404101C:004D64547589,0F292E=131F2B3707:005040,522E1F0F2C2004=3404101C28:005089,032C2E1F33=182430000C:005089,8815=192531010D:00261F23221E201D2189,8D12=131F2B3707:00261F2322271E200C89,8D1E=121E2A3606:0026271E20,2F2E1F33=16222E3A0A:002627241F1E20232289,8D33=14202C3808:002627651E20232289,881B=182430000C:00262789,292C2E1F2B2F2A=07131F2B37:00262322271F1E203F8B65,52290F038002=15212D3909:001779332D2322271E2007760304,38290F1C=1F2B370713:00173883546365756619,466115201F701D47522434=0D25310119:00170F79191A6540,712909387C2015=0E1A263202:00170F332C2E2D2F802952443F26232227201F,15637C383A=132B37071F:00170F7665776489,8D2A=390915212D:00177689,0F52804F2507=2E3A0A1622:00177179546A76,0F52443D1F2D=0915212D39:0070,0F292C2E791F13=131F2B3707:007083624C,0F38202E7D4F45471F7107=380814202C:00704F0D332C2E2D15363F261F20274C,0F2906036F4703=3404101C28:00702C2E164C157126271F1E202425363F,29386A032B0F=0F1B273303:00700F1715262720,472E386309=15212D0939:007022230726,2E17712952302F15=15212D3909:00704889,8834=1C28340410:0070784889,0345201F21=2D39091521:007007482089,2E1F58470B=0D19253101:0070071A010618110F5B52846775,6326202E=16222E3A0A:00701A17794C0F302F715475,2E454F8A20243A=0F1B330327:007018111A1617192E15382627201F656477,4F090A=0F1B273303:002E2F18110F5B3315292A26271F20210C7A70710102393E19,035A37=14202C3808:002E4344793F26271F20,03702C2F292B381A31=0E1A263202:00161A5D454F153826201E27,7D0D2904=152139092D:0004037039180F332D152952262322271F0C533A83,4117804735=1F2B370713:0004037B7C0F79494766754667,80293869208A1E=162E3A0A22:00040301067018111A0F332C15292A261E200C7A7919712F5D52838454,5617454F06=3404101C28:000403110F527079156523221E2027,0129802E1F6B1D=1830000C24:0004031A170F11332C2E302F1571292A657677451949,70201D5218=102834041C:0004031811171A5B332C2E155D52,0D29204504=17233B0B2F:00040318110F1519262322271E2021,52831F3825=3B0B17232F:00046A7966444C7765,010C202F38520F70292E31=14202C3808:003F261F202789,8836=131F2B3707:003F657789,7152290F032B3A=2632020E1A:003F651F0C2027232289,0F292B=16222E3A0A:003F89,8836=212D390915:000F76,032E1F522C292B22=2B3707131F:000F7765,2E1F7C4607=0F1B273303:000F01111A1615292A2627200C2C670279538384543E49,634512=0F1B273303:000F1320,6380382936=0F2733031B:000F1323222627,2E3829031535=0D25310119:00676589,0F200F=0C18243000:00401D232289,71290F47202B=101C283404:0040395089,8803=30000C1824:004023222089,0F291118470D=0A16222E3A:004089,0F5211=1A2632020E:004089,0F0147200B=3A0A16222E:00037039454F0D332971152C4C48,090F476341382E0A=111D293505:00037039041A26271F1E202322,0F2F2C335129452E0D3A3B=222E3A0A16:000370396A450D332F4B154C,0F208A7D41381F2E14=0F1B273303:00030401061A16170F332E71292627200C02696A45514F0D2C2D4E497A,2B0B=0F1B273303:000304111A33152D2E302F71292A5284530770022B,0F6345203B=0F1B330327:00030418111617332E2D2F292A52845407020D302B,090F452001=0F1B273303:000304080618110F1A2E2D0D3371292A2C302F7566010239454E802B,632039=2430000C18:00036A7415384878,45751F20240F522E834F2E=182430000C:000301394F2E154763751F27,0F707A802629710D192035=14202C3808:0003391983845475,2E1F0F6A702971722A0D04=0F1B270333:00483F,6338200F2A=3B0B17232F:00481F2023221E27262189,0F292C2E1B=122A36061E:0076645089,8819=202C380814:0076777566262322271F201E,0F111852290D=101C283404:00763989,0F2036=1E2A360612:00788B89,0671292E25=010D192531:00784C793989,0F29702E1F208A21=31010D1925:0006261F1E201D212322,0F2938111801=2A3606121E:00060403702C2E4C154947443D651F,0D2920=101C283404:0006522E261F20,0F712939=2632020E1A:00060724232227261F2025,520F157929382F22=31010D1925:0006547677,0F5229151F201B=0E1A320226:00061A161718110F292A0C26271F21797001022F49,470D=0814202C38:002876396577261F20,5283290F37=212D390915:0028397976771E232227,0F522E47442027=121E2A3606:006389,8822=101C280434:007B7C3989,881E=1830000C24:007B343589,8805=2E3A0A1622:00021719792B155D5466774962,010611180F292030=14202C3808:00020370454F0D3933192C2E2D156375261F202322,0F7123=0E1A260232:0002070818111A16175B153E445D5452848365647576,2038454F15=182430000C:0007385476771548,52061F2024=2D39091521:0007504089,0F29157030=15212D3909:0007504089,060F71702F2918=15212D3909:0007504089,880B=17232F0B3B:000770171989,0F2E20382F=0B17232F3B:00077089,522E1F8A202C=07131F2B37:000704036939487C4466,0F7011293821=1824000C30:000715547776,521F18=0E2632021A:0007030401021811171A0F2E2322271F1E706749528483,202F293800=0F1B330327:00077663,0F297138202C=0B17232F3B:000776776548,0F1118152E1F2017=121E2A3606:00077665776489,52830F208A14=1A2632020E:00077B7C4834353989,2952203B=2632020E1A:00076A386563,0F7D8A2066454F52754C15=1E2A360612:00076A0F3874485040,06707C2509=3606121E2A:00076A74504089,5229702C7D15=14202C3808:00076A74173926271F1E20,0F7029522B09=000C182430:00076A54196348767765,7920297115528A0D382B16=101C283404:000734357B7C3989,0F528329200C=06121E2A36:0007343589,290F7104=2E3A0A1622:0007343589,0F292F702012=182430000C:0007343589,0F71296B708003=15212D3909:0007343589,7129706300=0D19310125:0007010618111A332D302F15262322271E530270164C,560F712924=0E1A263202:000701020618111A1752848354230C7027,262038292C=111D293505:0007711F204840,010F29153814=17232F3B0B:00076527262322,1552835A201D0F382D=0D19253101:0007363F8B3989,09292C208A0F28=030F1B2733:000739483F66,0F208A2B0A=04101C2834:0007397B7C343589,0106522008=020E1A2632:0007396A48343589,0F203A=283404101C:00073934357B7C89,0F5223=3505111D29:000739343589,032010=0A16222E3A:000739343589,520F2F=111D293505:000739343589,8A200A=15212D0939:00077A7089,8817=17232F3B0B:000789,8D3B=172F3B0B23:000789,8815=1B2733030F:007C343589,881B=212D390915:007C343589,8812=15212D3909:006A79190F6F2627,6B46204538290B=380814202C:006A38075040,0F630141202B454F2D=121E2A3606:006A5040077448,702B2C0F2F292E=0B17232F3B:006A583F232227261F20,0F291547031C=232F3B0B17:006A6F391974,0F2E614447702C292F71201F38521F=31010D1925:0034353989,522E1F2B=0D19253101:00343589,060F5200=2A3606121E:00343589,7129565A01=131F2B3707:00343589,883B=111D350529:00343589,8800=152D390921:000150402627,0F292F2B1E=2733030F1B:00010F17505840,565A80385283846315=101C283404:000103020611187B7C2D4E616439201E0C26,522E474429=101C283404:0001030239450D297115332C2E4C,0F542070528438632C=101C283404:000103392E54837548,19700F58157A20381F=1830000C24:00010670175B71292A152322271E,03637C2B380F=0E1A263202:0001067052842E71291F20,030F38477533=131F2B3707:0001067011185B0D332C2E2D712909262322271F200C,0F5263250C=17232F0B3B:000106040318111A170F33292A26276A201D0C7A71077C1F1E74694F,520A=0D19253101:0001060403232226380F767754,568020152D=111D293505:000106025B75712904032D302F382B2A0D801E20,2E1F0F0C=0D19253101:00010607155B5C26271E2021165D83,38470F2920=16222E3A0A:000106073018110F3329271E0C7A0D75,3826201508=0F1B273303:00010618111A16332C2E2F2D27200C07483A450D,1552843825=0E1A263202:000102261E2027,03476F700F2971382E39=15212D3909:0001027007834878,2E388A201D17=131F2B3707:00010203450D3329152C2E2F5375,0F638A6A1D382D=0E1A263202:000102030D70332C2E29712F534426201F1E,0F38152F=121E2A3606:0001020370450D332C2E2D152971,0F52838A201D1B=1D29350511:0001020370528384631575712D2E4E3E581F1E1D,292C2B452620803A=222E3A0A16:0001020370392F2971152B54754C,458A1F0F20462C=14202C3808:0001020370392F80712B546675201E26,1F58472E152F=16222E3A0A:000102037039714515750D33,201D381F092E0F1103=32020E1A26:000102030F7039453319152E2D2F63751F0C1E20,71290D38472C=16222E3A0A:000102035270392E2D5863,0F381D2B2921201511=131F2B3707:0001020352666A,0F7020262938172F3A=2430000C18:00010203332C2E2F1558631F,0F1920707A2971264627=05111D2935:0001020311180F702E1F7952838468332D6749443E46630C1E1D21,292B2035=1C28340410:000102031118396375664819,1D4138702080291F=232F3B0B17:000102033945332C6375201D21,0F1929710D702D=101C283404:00010203390D3329152C2B751E20,2E1F54475352458316=111D293505:0001020339161745514F2C190F1A152E2D2F304979,8D13=17232F3B0B:00010203396A79637566201D211E,29387D71707A30=101C283404:000102033911170D3319152E2F0947442627201F,8D25=3505111D29:000102031811392E2D19528384543E4463751F20,152F1A290F0D=0E1A263202:0001020626232227201E,0F2E03801F0F=101C283404:0001020617385483,030F47202B6B1B=2733030F1B:000102060F17705283797823221E2027,2E712910=121E2A3606:000102062A397129797B7C2E1F2425,162F5D20262B=182430000C:0001020603691817452C2E2D498344,412B6A09633808=3A0A16222E:0001020603700F7B7C2E1F692D48302F565A586366240C21,2B151A292039=17232F3B0B:000102060717706A33392D2E4E674447482322271E210C,71292B4F2023=33030F1B27:0001020607036A5D397C2163664744,0F4E25208A08=04101C2834:000102060775261F20,71290F70150C=101C283404:00010206111803302F565A802D4E2B881F261E0C,0D0F521B=16222E3A0A:00010206090D5B7952838454685D7B7C443D77656366201F1E,030F47454F24=010D192531:000102071283542627201D210C4C78,29580F2E6352031F01=32020E1A26:00010275261E0C2322,6303706F0F292E1F19=0E2632021A:000102081A158483262322270C1E,700F292E1B=101C283404:00011A1615262322271F1E200C214C,472B0F1124=3707131F2B:00013974150726271F1E200C,0F06520D297170382B4507=17233B0B2F:000118111A16175B154C26271E200C232279302F5D528384547543,0F297C7A03=17232F3B0B:000118111A332C2E2D1571292A2627200C7A1979,387C02=172F3B0B23:000118111A332C2E2D1571292A23222627200C7A791970302F5D5283845456,387C454F1F=0E1A263202:0001081811171A160F1571292A26271E20396476452B0D,632E523813=15212D3909:00211D1E232289,8D16=0E2632021A:006526232227201F,8926=05111D2935:00657689,6B0F5225=16223A0A2E:00654C89,8D03=2A3606121E:006589,2970472008=15212D3909:001A170F5B332E2D7129261E203E5D,1503528306=152139092D:001A170F1379232227761926,71293833=1C28340410:001A1715838444363F261F1E200C2322,0F476B52036338=14202C3808:001A2B5448701938754C,152E20242510=0D19253101:0039504089,8D39=283404101C:003926271E20747677642322480C06,2E1F38=0F1B273303:0039262322271E201D210C0748766465776A,150F382939=202C380814:0039332C2E2D2F152B4644261F1E,0F7019382971637A31=192531010D:0039787989,1F2E2010=101C283404:0039787089,2E1F8A034F206B29=05111D2935:00398B7989,0F200C=131F2B3707:0039077426271F1E20,0F29713852832B632D=14202C3808:0039076A7426271F2048,0F79197029717A382C=0E1A263202:00397C343548,8929=3B0B17232F:003934357B7C89,0F2028=16222E0A3A:0039343589,8D34=16222E3A0A:0039343589,880B=111D293505:0039343589,8805=17233B0B2F:0039343589,882E=101C283404:0039343589,8806=17233B0B2F:00390103040618111A17332C2E262322271E157A7071302F45631F2075,807C2B=0915212D39:00396577647969271E2322,52012E1F2620612D=16222E3A0A:00391A6A15384C4943363F7448,0F0379472B6319=192531010D:00394C786F89,0F2E442035=182430000C:003989,882A=121E2A3606:003989,8816=13191F252B313701070D:003989,8801=0D19310125:003989,880D=0F1B273303:0018112C2E01040607332D292A09270C2322696870302F47023945,382052801C=101C340428:00190F153917701A48,472E1F200334=1F2B370713:00195475667689,5229152E2019=222E3A0A16:004C504089,0F5215470A=3A0A16222E:005C702C2F802B154C78,5A562E1F208A45466319=102834041C:0089,090F1538=131F2B3707:71297C790001062A0F802D,5215705D2F=0E1A263202:7100030170391959152E2D2F2B,0F201F4F75668A3824=030F1B2733:5483846376656419786A,298030201A=2430000C18:5452838479195D00012A0D7B7C2C2E3348156366242526201E,0F71292D=07131F2B37:54528384700001020339482D301571565A363F637566,06292B201F8A29=030F1B2733:54528384036F796A153E65,7129631D=2733030F1B:5452848303152F802C2D,2E1F208A7A700F29710C7D22=33030F1B27:118384155B20272E1F21,0F03380E=0E1A263202:1179302F842627201E,0071292E1F0E=06121E2A36:11177B7C52842C2E5B1F20,060071292F0F0E=101C283404:110F70528475660D7129,012E1F20262A=101C283404:110F03706A795215636626271E,0C012F38062C292B07=020E1A2632:110F0001702C2E7129201F,52060C=0E1A263202:110F00017052792E1F1E,71290D2B2020=293505111D:110F1A6A702C2E1952838453712F6375,45201500011D=101C340428:11037B7C2E2F7129,0F52200B=0E1A263202:11000170792C2E7129,0F52201F01=111D350529:110001527B7C2E75,0F2009=04101C2834:1100010206702D804E2B2620,0F52540D00=131F2B3707:110001392E1F20,0F712932=17232F3B0B:117154528384292C2E302D4E092A0D50407970443D,5680410023=2B3707131F:111879690001020370396A2E2D528384543E637566,0F380D58292000=222E3A0A16:111879076A1A171523221E272024,5229700F1D012E2B0C2F0B=06121E2A36:111817000106702C2E71292A0D33802D302F4E2B44,0F52252029=07131F2B37:11180F000704030D7C684580302F153867534775,70204119=2430000C18:11180F00012A0D70795D7B7C39332D2C2E4E4863664C,064F478A2037=1E2A360612:11180F000152548471702C2E2D4E303348492A156144474C63,8A201F38450618=202C380814:11180F000128032A0D7129302C2E2F2D802B09411F1E20,5284543824=2F3B0B1723:11180F0001020370391952845329712B632E7B7C792D2C8020,385D151E=293505111D:11180F0001020339700D29716375662E1F2620,3815568016=16222E3A0A:11180F000102587B7C5283847971302F804B2B497675,09612E1F201E=232F3B0B17:11180F00010E715229702E79692C2D2B15093954444C66,2F565A806132=131F2B3707:11180F71297052838454792A0D33802D153853201F1E212627,012F56476628=3707131F2B:11180F71297000010604032A0D793969302F33802D636675,201F52565A1E18=1D29350511:11180F5C000102030D332C2E195329711563261F202322,52843A=202C380814:11180370392A0D3329712C2F156375795B5D,450C8A00382E1F20010C=3A0A16222E:11185283847975661271393D692D15565A201E262322,292F060D0C02=30000C1824:111852838470795B302F404533802D152B39201E23221D212726,0F2E1F010D2923=2D39091521:111852838453546319297115030D332B2C,060F8A2E38201F38=0D19253101:111800020D041A796933483E5347446563751F1D212026,010F09150C17=2430000C18:1118000717161A2C2E3371292B56433D6375363F,0F010347208A09=020E1A2632:111800012A0D2C705271292E201F,1538617904=30000C1824:11180001032A0D70795B2C2E302F802D4E152B33714161201F26,520958470A=000C182430:11180001020439332C2E302F2B5844477515634C1F2721,0F520D19267A2971702037=232F3B0B17:111800010206037939695483845D2D2E4E446375661F262120,0F52290D7123=31010D1925:111800010206071979697C67474475664C,0F16298A2014=182430000C:11187129705B79000106032A0D397B6F7C802D2C2B61756627261E0C1D21,0F2E15414732=192531010D:111871545283842979397B7C69152B2A0D33485324251F1D1E26,6B00702F800C201E=1F2B370713:5D0007363F232227261E21,037C0F471F202E=0E1A263202:6526232227201F,880E=111D293505:653989,8806=131F2B3707:363F6526232227201E89,8832=1A2632020E:1A454F548384,881D=121E2A3606:1A38712975,0F201A=0E1A263202:1A162623227954,0001710F290C=0F1B273303:1A16170F13152654,3852204F32=0F1B273303:1A5D453A332C2E2F4B25262322271F201E1D21,000F704723=2F3B0B1723:3950177089,522E1F0F201A=1D29350511:39701117302F713819297566,004551152C2E201D1F34=121E2A3606:393589,881A=15212D3909:393589,882C=182430000C:393589,8825=101C283404:393589,881C=2531010D19:394089,71294709636F7C440D=0D19253101:3948007889,8D38=2430000C18:394889,8811=111D293505:394889,882A=0E1A263202:3907,8807=0D19253101:39343589,8831=101C283404:393489,8801=222E3A0A16:390050404C89,0F528329692018=131F2B3707:39006A26201F,0F520D38580629712B09=380814202C:390001022C2E302F1575804B2D261F20,0D0F0319707D5229717A15=17232F3B0B:3989,8D11=0A16222E3A:181179838454637566,0F5229012007=111D293505:18117915384C,52200E=0C18243000:1811795B032C2E302F802D4163754C27261E1D2120,010D0F29521F29=16222E0A3A:1811795B5466,01202F=192531010D:181179000607040D03302F5283844F3A45512B1533664C47,090F702E208A2B=0B17232F3B:18117900012C2E5B1F20,0F710D52291A=122A36061E:181179190E332C2E2D52637566262322271F20,8D02=0F1B273303:181117332C2E1526232227201F1E3E,38030F522922=142038082C:181170792C2F7129,52201F=121E36062A:18117001061579,71292023=121E2A3606:18117000012C2E7129,522024=3505111D29:18110F3900010203700D3329711563752E1F0C201D,38525D1A=101C283404:18110F197983842E230C271F1E7A70525463,2620291503=111D293505:1811002E1F8384,0F2022=1824000C30:181100012C2E2F1F,0F3821=142038082C:181100012C2E2F1F20,0F5229=14202C3808:181100015B3875,2E2034=15212D3909:181100012A0D2C2E2F2B2D304E447129841F,0F09416138200F=0814202C38:181100012A0D52842953411E20,2E1F0F47152F=131F2B3707:18110001032A0D845B7129302F791533536678,0F208A1F1D33=17232F3B0B:18115452840001712970802D2C2E302F2B2A0D78791F,0F204758610E=0F1B273303:18111A16175B3315262322271F1E201D215D838454433E363F754551,00030F290D=0C18243000:18115C0001702A2C2E2F5283847129795B6375802D154C,1F208A2407=15212D3909:88,262052830D=17232F3B0B:88,8D17=102834041C:88,8D0B=15212D0939:88,8D24=121E2A0636:88,8D09=17232F0B3B:88,8D13=111D293505:1979,3F2F2E45207D37=112935051D:1966583F6589,8831=16222E3A0A:4C4089,880C=0C18243000:4C78,297172380D2A2E0F47484112=16222E3A0A:5C0F1811790070528471291F20,2F0380512514=1C28340410:5C0001020652835B0E03804B2D4E2B752024210C,292E565A36=1A2632020E:5C11180001027170520D2984832B15200C,03802E386333=15212D3909:89,6B34=111D293505:89,8D',
      TIME_YI_JI:'0D28=,2C2E2128=,2C2E0110=,2C2E0C1F=,2C2E7A701B1C=,01022308=,01026D003026=,000106037A702D02=,000106037A702802=,000106037A703131=,000106037A70341B=,000106087A701F0E=,000106087A702E15=,000106087A702C2E0E39=,000106087A702C2E0D2B=,881727=,88032D=,88352F=,882B2F=,882125=,882A22=,880C1E=,880220=,88161A=,882018=,883422=,880113=,880B11=,883315=,882915=,881F17=,88150D=,88122E=,88302A=,88262A=,883A28=,880826=,881C2C=,881905=,882303=,880F09=,88050B=,883701=,882D01=,88060C=,882410=,881A12=,882E0E=,88380E=,881010=,883630=,881834=,880E38=,882232=,882C30=,88043A=,881E0A=,880006=,883208=,880A04=,881400=,882808=,883137=,883B35=,882737=,881D39=,88133B=,880933=,88251D=,882F1B=,881B1F=,88111D=,880719=,88391B=,88212D=,7A702C0B15=,7A70551515=,7A70552D00=,7A7D2C2E1334=382C,000106083528=382C,7A70000106080504=382C7A6C55700F197120,00010608223A=380006082C,01026D0D2C=380006082C,01027A70551D30=380006082C0F71295283,01027A703636=380006082C0F71295283,0102416D1226=380006082C7A706C550F297120,0102251C=380006082C7A6C55700F197120,01026D2300=3800010608,2C2E0324=3800010608,7A702C2E082E=3800010608,7A70552C2E3B34=38000106082C,2F8026330C=38000106082C,2F80267A701622=38000106082C7A70556C0F197120,1904=38000106082C7A6C55700F197120,1514=38000106087A70556C0F197120,2C2E3138=38000106087A70556C0F197120,2C2E0B10=38000106087A6C55700F197120,2C2E2B28=387A6C55700F197120,000106082C2E2E16=38082C,000106037A700E3A=38082C,000106037A703708=38082C6C550F197120,000106037A701B20=38082C6C550F197120,000106037A70111C=38082C6C550F197120,000106037A703A2D=2C38,000106082733=2C38,000106081015=2C38020F71295283,000106083817=2C2920,7A700F03=2C2920,616D1839=2C292070556C100F,00010608161B=2C2920020F7100010608,302B=2C2920556C0F1971,7A701E07=2C2920010F,1B1B=2C2920010670100F00,352B=2C292000010206100F70,082B=2C292000010206100F707A,0C21=2C292000010870556C100F7A,0617=2C29206C0F1971,7A70552807=2C29207A70556C0F197100010206,122F=2C29207A706C55100F1971,1017=2C29207A706C55100F1971,2731=2C20,616D0436=2C2070550F,7A7D01022E12=2C200F71295283,01021831=2C20556C0F1971,7A702912=2C20100F52,01026D1D33=2C807138152952,000106080E31=2C80713815295270556C100F,000106083201=2C80713815295270556C100F7A,000106080327=2C80713815295202100F,000106037A702B2B=2C80713815295202100F,000106037A702801=2C80713815295202100F,000106083639=2C80713815295202100F7A7055,00010608341D=2C807138152952556C100F,000106037A701B23=2C807138152952010F6C55,7A70302D=2C8071381529520102100F7A7055,2231=2C8071381529520102100F7A6C55,1F13=2C80713815295200010206100F20,7A70313B=2C8071381529526C550F,000106037A701A15=2C8071381529527A70550F,000106080219=2C8071381529527A70556C0F19,000106082E0D=2C80713815295208556C100F,000106037A70161F=2C80711529525670556C100F,000106083813=2C80711529525670556C100F,000106082D05=2C807115295256020F7A706C55,2237=2C80711529525602100F,000106081F0D=2C80711529525602100F55,000106037A702627=2C8071152952560102100F7A706C,2C33=2C8071152952560102100F7A706C,0939=2C80711529525601100F7A7055,416D021F=2C80711529525600010206100F70,0E37=2C80711529525600010870556C10,2129=2C8071152952566C550F,7A702519=2C8071152952566C550F19,7A702417=2C8071152952566C55100F19,000106037A70043B=2C8071152952566C55100F19,000106037A700C1B=2C8071152952566C55100F19,7A703B31=2C8071152952566C100F19,7A705500010603172D=2C8071152952567A70550F,416D3A2F=2C8071152952567A70556C100F,1901=2C8071152952567A706C55100F19,1119=2C8071152952567A6C55700F19,1C2B=2C80711529525608556C100F,000106037A701403=2C80711529525608556C100F,000106037A70071D=2C80711529525608100F55,000106037A701908=292C20,7A7D01026D2E0F=292C200102100F7A7055,032C=292C20000608,0102071C=292C206C550F1971,000106037A700E33=292C207A70556C000108,0503=2920550F,7A702C2E0721=2920556C100F,7A702C1225=2920000108556C100F,7A702C2E1F11=2900010870556C100F7A,032C201A11=297A70556C100F,032C200E35=297A70556C100F,032C20000A=70556C0F197120,7A7D3A29=70556C100F2C20,000106081C25=70556C100F2C20,000106082805=70556C100F2C20,000106082F20=70556C100F2C20,00010608150C=70556C100F29522002,7A7D000106033314=70556C100F,00010608032C20122A=70556C08,7A7D000106032415=70100F2C715220,000106081A0D=4B0F2C20,000106037A701902=4B0F2C20,000106080E3B=4B0F20,7A702C000106032E17=0F2C09382920,7A7000010603363B=0F2C093829206C55,000106037A70082C=0F29528320,7A2C71707D01026D0718=0F712952832C20,7A7D01021C26=0F712952832C20,7A7D01026D3918=0F712952832C2038000608,01027A70552126=0F712952832C2010,01021330=0F712952832C207A7055,01021118=0F712952832C207A7055,01023524=0F715220,7A70552C2E3419=20556C0F1971,7A702C2E1D31=2000010206100F,7A702C1E05=0270290F2C207A,00010608212C=0270550F,00010608032C200C23=0270550F,00010608032C203706=0270550F20,000106082C2E2520=0270550F20,7A7D000106032E13=0270550F202C807115295256,000106081620=020F29528320,000106087A2C71707D0112=020F2952832055,7A2C71707D000106030F08=020F20,7A7055000106032A23=020F712952832C20,2521=020F712952832C20,000106082F21=020F712952832C20,000106080003=020F712952832C20,7A700432=020F712952832C2038000106086C,7A701E03=020F712952832C2070556C10,000106081623=020F712952832C2001,2236=020F712952832C2001,000B=020F712952832C2001,7A70552C36=020F712952832C20013800,416D341E=020F712952832C20017055,7A7D0E32=020F712952832C200110,7A7D0329=020F712952832C2001107A706C55,262D=020F712952832C20017A7055,1229=020F712952832C2000010608,122D=020F712952832C2000010608,1011=020F712952832C2000010608,0A0B=020F712952832C2000010608,1F0F=020F712952832C2000010870556C,1A0E=020F712952832C206C55,7A703312=020F712952832C2010,000106037A70172A=020F712952832C2010,7A7055000106033B3B=020F712952832C2010,416D000106037A700B12=020F712952832C20106C55,000106037A700615=020F712952832C207A7055,3203=020F712952832C207A7055,201B=020F712952832C207A706C5510,2023=020F712952832C207A6C7055,2A1B=020F7129528320,000106087A702C2629=020F7129528320,7A702C2E3709=020F7129528320,7A702C000106083A24=020F7129528320,7A70552C2E341A=020F712952832038000106087A70,2C2E1C2D=020F712952832001,7A702C2E0611=020F712952832001,7A702C2E021A=020F712952832001,7A7D2C2E3815=020F71295283200100,7A702C2E3024=020F71295283200110,616D2C2E093B=020F71295283206C55,7A702C2E000106030505=020F71295283206C55,7A702C030C1A=020F71295283207A706C55,000106082C2E3705=020F712952837A706C55,032C201F0C=02550F20,000106037A700508=02550F20,000106037A703029=02550F20,000106087A702C2E3027=02550F202C807115295256,000106037A703526=02100F2C29528320,000106037A70150E=02100F2C29528320,00010608380F=02100F2C29528320,000106083527=02100F2C29528320,7A70000106031C27=02100F2C2955528320,000106081227=02100F2C29555283207A706C,00010608060F=02100F2C29555283207A706C,000106081D34=02100F7020,7A7D000106030F02=02100F7055528315,2F8026000106083920=02100F7055528315,2F802600010608212A=02100F7055528315,000106082A20=02100F7055528315,000106083A26=02100F7055528315,000106080439=02100F7055528315,000106080008=02100F7055528315,000106081B21=02100F7055528315,00010608071B=02100F7055528315,000106080D24=02100F7055528315,000106082C2E2C32=02100F7055528315,000106082C2E2B2C=02100F7055528315,00010608032C201402=02100F7055528315,00010608032C20391C=02100F7055528315,7A7D000106031F10=02100F705552831538,2F8026000106082D06=02100F70555283157A,2F802600010608290D=02100F20,7A702C000106032416=02100F20,616D000106037A702C34=02100F20292C,7A70000106031C2A=02100F528315,7A7055000106032234=02100F528315,7A7055000106032A21=02100F55528315,000106037A703313=02100F55528315,000106037A700509=02100F55528315,000106037A702D03=02100F55528315,000106037A700613=02100F55528315,000106037A702235=02100F55528315,000106037A70391D=02100F55528315,000106037A70100F=02100F55528315,000106087A702C111B=02100F55528315,000106087A702C2E2916=02100F55528315,7A2C71707D000106030430=02100F55528315,7A2C71707D000106033B32=02100F55528315,7A2C71707D000106081903=02100F55528315,7A702C2E000106033A27=02100F55528315,7A702C000106030931=02100F55528315,7A702C000106030C1C=02100F55528315,7A70000106032735=02100F555283152C8071,000106037A700B13=02100F555283152C807138,000106037A701517=02100F555283152C807138,000106037A702917=02100F555283156C,000106037A703136=550F522010,7A2C71707D01022A1E=550F715220,7A702C2E1333=550F715220,7A702C2E000106081405=556C,000106087A702C2E0433=556C,7A70000106083B38=556C0F197120,7A702C2E1E01=556C0F19712001,7A702C2E190B=556C000108,7A70230B=556C000108,7A702C2E1A0F=556C0001082C807115295256,7A701830=556C0008,7A2C71707D01023814=556C100F295220,7A2C71707D03082F=556C100F295220,7A702C0C1D=556C100F295220,7A702C2E00010603021D=556C100F295220,7A70000106031121=556C100F2952202C,7A701835=556C100F2952202C80713815,000106037A703B30=556C100F29522002,000106037A70290C=556C100F29522002,7A70000106030930=556C100F2952200238,000106037A702B27=556C100F2952200102,7A702C2E3812=556C08,000106037A701012=556C08,000106037A701621=556C08,7A702C2E000106033209=556C08,7A702C2E000106032021=556C082C807138152952,000106037A700009=556C082C807138152952,000106037A702A1D=807138152952000170100F,032C200A05=807138152952000170100F,032C20273B=8071381529527A706C550F,032C203423=80711529525600010870556C100F,032C201511=80711529525600010870556C100F,032C20183B=80711529525600010870556C100F,032C203311=010F2C80093829206C55,7A702B29=010F2C80093829206C55,7A70616D3A25=010F2C09382920,7A70550825=010F2C093829207A6C5570,201E=010F09382920,7A702C2E352E=010670100F2C71522000,1C28=010670100F7152207A6C55,2C2E2E11=0106100F7152,7A70032C203205=0106100F71526C,7A70032C202A19=0102290F20,7A702C2E2A1F=010270290F2C207A6C55,2413=010270290F2C207A6C55,0437=010270290F2C207A6C55,0935=010270550F,032C201B18=010270550F20,2B24=010270550F20,2F80261906=010270550F20,2C2E2732=010270550F20,2C2E071A=010270550F20,2C2E3700=010270550F20,7A7D1724=010270550F203800,2F80263921=010270550F202C29,416D290F=010270550F202C807138152952,1619=010270550F202C8071381529527A,3207=010270550F202C80711529525600,0829=010270550F2000,060D=010270550F2000,0001=010270550F2000,2736=010270550F207A,1B1E=010270550F207A,2C2E140B=010270550F207A6C,0114=010270550F7A6C,032C202C3B=010270550F7A6C,032C20201F=0102550F20,7A702C1A13=0102550F20,7A702C3637=0102550F20,7A702C280B=0102550F20,7A702C223B=0102550F20,7A702C032D04=0102100F2C29528320,7A701409=0102100F2C29528320,7A70552307=0102100F2C2952832000,0005=0102100F295283,032C207A700A00=0102100F2955528320,7A2C71707D082D=0102100F2955528320,7A702C2E2809=0102100F295552832000,7A702C2E2B2D=0102100F7055528315,021E=0102100F7055528315,0C20=0102100F7055528315,2F80263420=0102100F7055528315,2F80261510=0102100F7055528315,2F80262E10=0102100F7055528315,2F80262806=0102100F7055528315,2F80263134=0102100F7055528315,2F80261D38=0102100F7055528315,2F8026251A=0102100F7055528315,2F80263A2A=0102100F7055528315,2F80267A7D1120=0102100F7055528315,2F80267A7D0824=0102100F7055528315,2C2E1E00=0102100F7055528315,2C2E7A2F1D=0102100F7055528315,032C200A06=0102100F7055528315,7A7D2C2E1C2E=0102100F70555283153800,2F80261832=0102100F70555283153800,2C2E280A=0102100F70555283153800,2C2E320A=0102100F705552831538007A,2738=0102100F705552831538007A6C,2F80260720=0102100F705552831538007A6C,2F8026032B=0102100F70555283152C292000,1907=0102100F70555283152C292000,3703=0102100F70555283152C292000,2739=0102100F70555283152C29207A,251B=0102100F70555283152C29207A,2B25=0102100F70555283152C29207A6C,1331=0102100F70555283152C207A,0D29=0102100F70555283152C80717A,1B1D=0102100F70555283158071,032C200D2D=0102100F705552831500,1725=0102100F705552831500,352D=0102100F705552831500,0C19=0102100F705552831500,150F=0102100F705552831500,3025=0102100F705552831500,0F07=0102100F705552831500,1E09=0102100F705552831500,251F=0102100F705552831500,010C=0102100F705552831500,2F80261A10=0102100F705552831500,2F80261016=0102100F705552831500,2F80260934=0102100F705552831500,2F80262910=0102100F705552831500,2F80267A7D1A14=0102100F705552831500,2C2E2304=0102100F705552831500,7A7D3421=0102100F7055528315002C2920,212F=0102100F7055528315002C807138,111F=0102100F7055528315002C807138,3135=0102100F7055528315008071,032C200828=0102100F7055528315007A6C,2022=0102100F70555283156C,7A7D140A=0102100F70555283156C,7A7D2C2E2127=0102100F70555283157A,1618=0102100F70555283157A,0B0F=0102100F70555283157A,1836=0102100F70555283157A,172E=0102100F70555283157A,2F8026352A=0102100F70555283157A,2F80262B2E=0102100F70555283157A,2F8026082A=0102100F70555283157A,2F80262306=0102100F70555283157A,2F80263702=0102100F70555283157A,2F80262C38=0102100F70555283157A,2F80261E06=0102100F70555283157A,2F80261B1A=0102100F70555283157A,2F8026032A=0102100F70555283157A,2C2E1F14=0102100F70555283157A,2C2E3810=0102100F70555283157A,2C2E262C=0102100F70555283157A29,032C20201A=0102100F70555283157A00,2F80260A02=0102100F70555283157A00,2F80261838=0102100F70555283157A6C,2F80260E34=0102100F70555283157A6C,2F80260438=0102100F70555283157A6C,2C2E2F1A=0102100F70555283157A6C,2C2E2305=0102100F528315,7A70553525=0102100F5283152C8071,7A70550723=0102100F528315807138,7A7055032C200D2A=0102100F55528315,2F80267A2C71707D3316=0102100F55528315,2F80267A2C71707D1224=0102100F55528315,2F80267A2C71707D212E=0102100F55528315,2F80267A700616=0102100F55528315,2F80267A70380C=0102100F55528315,2F80267A700434=0102100F55528315,2F80267A702A18=0102100F55528315,7A2C71707D2628=0102100F55528315,7A2C71707D100C=0102100F55528315,7A2C71707D2F80261729=0102100F55528315,7A701F15=0102100F55528315,7A70240E=0102100F55528315,7A703632=0102100F55528315,7A701339=0102100F55528315,7A700115=0102100F55528315,7A702C2C37=0102100F55528315,7A702C320B=0102100F55528315,7A702C3206=0102100F55528315,7A702C2E2238=0102100F55528315,616D2F80267A2C71707D3816=0102100F555283153800,2F80267A701406=0102100F555283153800,2F80267A700111=0102100F555283152C8071,7A700501=0102100F555283152C8071,7A70370B=0102100F555283152C807138,7A703B37=0102100F555283152C80713800,7A701C2F=0102100F555283152920,7A702C240F=0102100F555283152920,7A702C0A03=0102100F555283152920,7A702C0221=0102100F55528315292000,7A702C2E3317=0102100F55528315292000,7A702C2E3634=0102100F5552831500,2F80267A2C71707D3028=0102100F5552831500,7A2C71707D111A=0102100F5552831500,7A2C71707D071E=0102100F5552831500,7A2C71707D2913=0102100F5552831500,7A702F19=0102100F5552831500,7A702301=0102100F5552831500,7A702C3919=0102100F5552831500,7A702C3B33=0102100F5552831500,7A702C2E0223=0102100F5552831500,7A702C03032F=0102100F55528315006C,7A702C2E262E=0102100F555283156C,2F80267A70032E=0102100F555283156C,7A2C71707D0F0B=0102100F555283156C,7A701D3B=0102100F555283156C,7A702C2E030116=01100F1571292C20,2F80267A703200=01100F1571292C20,7A7055370A=01100F1571292C2000,7A701B22=01100F1571292C2000,7A701E04=01100F1571292C2000,416D1336=01100F1571292C20007A70556C,391A=01100F1571292C20007A6C7055,1C24=01100F1571292C207A7055,2F80260D2E=01100F15712920,7A702C2E2D0A=01100F15712920,7A702C2E2800=01100F15712920027A7055,2C2E251E=01100F157129207A70556C,2C2E1228=01100F157129207A70556C,416D2C2E050A=01100F5220,7A70550000=01100F5220,616D2624=01100F5220,616D2F80267A702804=01100F5220006C,7A70550F06=01100F52207A70556C,2C2E2F1E=01100F52207A70556C,2C2E1014=01100F527A70556C,032C20161E=01100F712920,7A702C2E0A0A=01100F71522C2920,616D161C=0070100F292C20,01020F04=0006100F7020,7A7D01026D183A=0006100F7020,616D0102201C=0006100F20,7A2C71707D01026D1D37=000170100F292C20,2F18=000170100F292C802038,161D=00014B0F,032C201338=00014B0F2C2002,2F80261728=00014B0F20,2C2E0F0A=00014B0F20,7A2C71707D1833=00014B0F20,7A702C1407=00014B0F20,7A702C1401=0001060838,2C2E1123=0001060838,416D032C202019=000106082C38,2C31=000106082C38,391F=000106082C38,2523=000106082C38,7A70416D1C29=000106082C38020F71295283,3811=000106082C38020F71295283,7A700937=000106082C386C550F197120,7A700117=00010252100F29202C7A706C55,1337=00010206700F202C807138152952,3A2E=00010206100F7020,616D0610=00010206100F20,7A2C71707D0328=00010206100F20,7A700F01=00010206100F20,7A702C3310=00010206100F20,7A702C2E3139=0001100F298020,7A702C2625=00010870556C100F2C20,1909=00010870556C100F2C20,391E=00010870556C100F2C20,2124=00010870556C100F2C20,2F80267A7D0F00=00010870556C100F2C2038,2D09=00010870556C100F2C2002,0500=00010870556C100F2C207A,2C39=00010870556C100F2C207A,2518=00010870556C100F2C207A,0B0C=00010870556C100F2C207A,2F80262911=00010870556C100F7A,032C200007=000108556C100F2C2029,7A700A07=000108556C100F2C2029,7A701332=000108556C100F20,2C2E7A70100D=000108556C100F20,7A702C2E2239=000108556C100F20,7A702C2E0A01=000108556C100F20,7A702C2E380D=0001086C100F2C20,7A70551D36=0001086C100F2C20,7A70552F1F=000108100F70552920,010D=000108100F70552920,616D0507=000108100F705529202C80713815,0B0D=000108100F705529202C8071157A,3133=000108100F7055292002,2309=000108100F7055292002,416D0002=000108100F705529207A,2F80263202=000108100F705529207A,2F80263638=000108100F705529207A,2C2E2A1A=000108100F705529207A38,2F80262414=000108100F705529207A6C,2C2E2E14=000108100F552920,7A2C71707D1404=000108100F552920,7A2C71707D0B17=000108100F552920,7A70330D=000108100F552920,7A702C172F=000108100F552920,7A702C2E3707=000108100F5529206C,616D7A702C2E302E=6C55700F197120,2C2E7A7D0C22=6C55700F197120,7A7D01026D1E02=6C550F297120,000106037A703923=6C550F297120,7A702C2E03230A=6C550F1920,7A2C71707D240C=6C550F19200210,7A2C71707D000106031A16=6C550F197120,000106037A701513=6C550F197120,7A703A2B=6C550F197120,7A701837=6C550F197120,7A702F23=6C550F197120,7A702F22=6C550F197120,7A702D07=6C550F197120,7A702C2E3922=6C550F197120,7A700102093A=6C550F197120,7A70000106031B19=6C550F197120,616D7A70071F=6C550F197120,616D7A702C2E212B=6C550F197120,616D7A702C2E000106032734=6C550F197120292C,000106037A700325=6C550F1971200001020610,7A702C122B=6C550F19712008,000106037A702411=6C100F2952,7A7055032C20010E=100F2C29528320,01023704=100F2C29528320,0102363A=100F292C206C55,000106037A702B26=100F2920,7A2C71707D01026D302C=100F7055528315,01021E08=100F7055528315,01022730=100F7055528315,01021512=100F7055528315,010200352C=100F7055528315,7A7D01026D2F1C=100F7055528315,7A7D01026D0222=100F70555283153800,01026D2412=100F70555283157A,01022230=100F70555283157A,0102060E=100F70555283157A6C,01022C3A=100F70555283157A6C,01026D1F12=100F1571292C20,01026D3B36=100F1571292C20,01026D1516=100F1571292C20,000106037A702302=100F1571292C20,000106037A701D32=100F1571292C20,000106082F8026330E=100F1571292C20,000106086D2A1C=100F1571292C20,7A7001026D313A=100F1571292C20,7A7000010603341C=100F1571292C20,416D7A70000106032B2A=100F1571292C2002,000106037A700326=100F1571292C20556C,000106037A70273A=100F1571292C2000,01026D0722=100F1571292C2000,01026D2E0C=100F1571292C206C55,000106037A701408=100F1571292C207A706C55,01022020=100F1571292C207A706C55,000106081726=100F1571292C207A6C7055,0102290E=100F1571292C207A6C7055,000106080932=100F1571292C207A6C7055,000106080D26=100F52,00010608032C20100E=100F5283153800,01027A70550B16=100F5220,2F8026000106081122=100F5220,6D010200133A=100F5220,01026D1F16=100F5220,000106037A703132=100F5220,000106083B3A=100F5220,000106082522=100F5220,00010608190A=100F5220,000106082C2E021C=100F5220,7A70000106030936=100F52202C,01026D3A2C=100F52206C55,01027A701A0C=100F52206C55,000106037A700E30=100F52206C55,000106037A700A08=100F52207A706C55,000106083204=100F52207A6C5570,01026D0B0E=100F55528315,01027A2C71707D0004=100F55528315,7A2C71707D01026D1D3A=100F55528315,7A2C71707D01026D3418=100F5552831500,7A2C71707D0102201D=100F712920,7A702C2E00010608030E36=100F71522C2920,01023635=100F715229,00010608032C20021B=7A70550F2C715220,1900=7A70550F715220,2C2E0A09=7A70556C,00010608172C=7A70556C,00010608032C200B14=7A70556C,00010608032C202914=7A70556C0F197120,2C2E0938=7A70556C0F197120,000106082C2E111E=7A70556C000108,0502=7A70556C000108,2F80260D2F=7A70556C0001082C807138152952,2D0B=7A70556C0001082C807138152952,3633=7A70556C0001082C807115295256,0C18=7A70556C0008,01020218=7A70556C0008,0102302F=7A70556C100F295220,000106082C35=7A70556C100F295220,000106081E0B=7A70556C100F2952202C807115,3130=7A70556C100F29522002,000106080506=7A70556C100F29522001,2C2E330F=7A70556C100F29522001022C8071,010F=7A70556C100F295220010200,0435=7A70556C100F295280713815,032C200614=7A70556C100F295201,032C20122C=7A70556C100F29520102,032C203B39=7A706C550F297120,0F05=7A706C550F297102,032C200D25=7A706C550F19712001,616D2233=7A706C550F19712000010608,2626=7A6C70550F197120,01021A17=7A6C70550F197120,00010608262F=7A6C70550F1971202C29,000106083529=7A6C70550F19712002,616D000106082D08=7A6C70550F197120103800,0102341F=7A6C55700F197120,2C2E172B=082C38,7A7055000106030D27=082C38,7A70000106030827=08556C100F2C20,000106037A702803=08556C100F2C20,000106037A701013=08556C100F2C20,7A7000010603262B=08556C100F2C20,7A7000010603240D=08556C100F2C20,7A70000106033631=08556C100F2C20,7A70000106030431=08556C100F20,7A702C2E000106031D35=08100F552920,000106037A701335=08100F552920,000106037A700612=08100F55292038,000106037A70',
      SHEN_SHA:[
        '{s.none}',
        '{sn.tianEn}',
        '{sn.mingFei}',
        '{sn.muCang}',
        '{sn.buJiang}',
        '{sn.siXiang}',
        '{sn.mingFeiDui}',
        '{sn.wuHe}',
        '{sn.sanHe}',
        '{sn.chuShen}',
        '{sn.yueDe}',
        '{sn.yueKong}',
        '{sn.yueDeHe}',
        '{sn.yueEn}',
        '{sn.shiYin}',
        '{sn.wuFu}',
        '{sn.shengQi}',
        '{sn.jinKui}',
        '{sn.xiangRi}',
        '{sn.yinDe}',
        '{sn.liuHe}',
        '{sn.yiHou}',
        '{sn.qingLong}',
        '{sn.xuShi}',
        '{sn.mingTang}',
        '{sn.wangRi}',
        '{sn.yaoAn}',
        '{sn.guanRi}',
        '{sn.jiQi}',
        '{sn.fuDe}',
        '{sn.liuYi}',
        '{sn.jinTang}',
        '{sn.baoGuang}',
        '{sn.minRi}',
        '{sn.linRi}',
        '{sn.tianMa}',
        '{sn.jingAn}',
        '{sn.puHu}',
        '{sn.yiMa}',
        '{sn.tianHou}',
        '{sn.yangDe}',
        '{sn.tianXi}',
        '{sn.tianYi}',
        '{sn.siMing}',
        '{sn.shengXin}',
        '{sn.yuYu}',
        '{sn.shouRi}',
        '{sn.shiDe}',
        '{sn.jieShen}',
        '{sn.shiYang}',
        '{sn.tianCang}',
        '{sn.tianWu}',
        '{sn.yuTang}',
        '{sn.fuSheng}',
        '{sn.tianDe}',
        '{sn.tianDeHe}',
        '{sn.tianYuan}',
        '{sn.tianShe}',
        '{sn.tianFu}',
        '{sn.yinShen}',
        '{sn.jieChu}',
        '{sn.wuXu}',
        '{sn.wuLi}',
        '{sn.chongRi}',
        '{sn.fuRi}',
        '{sn.xueZhi}',
        '{sn.tianZei}',
        '{sn.tuFu}',
        '{sn.youHuo}',
        '{sn.baiHu}',
        '{sn.xiaoHao}',
        '{sn.zhiSi}',
        '{sn.heKui}',
        '{sn.jieSha}',
        '{sn.yueSha}',
        '{sn.yueJian}',
        '{sn.wangWang}',
        '{sn.daShi}',
        '{sn.daBai}',
        '{sn.xianChi}',
        '{sn.yanDui}',
        '{sn.zhaoYao}',
        '{sn.jiuKan}',
        '{sn.jiuJiao}',
        '{sn.tianGang}',
        '{sn.siShen}',
        '{sn.yueHai}',
        '{sn.siQi}',
        '{sn.yuePo}',
        '{sn.daHao}',
        '{sn.tianLao}',
        '{sn.yuanWu}',
        '{sn.yueYan}',
        '{sn.yueXu}',
        '{sn.guiJi}',
        '{sn.xiaoShi}',
        '{sn.tianXing}',
        '{sn.zhuQue}',
        '{sn.jiuKong}',
        '{sn.tianLi}',
        '{sn.diHuo}',
        '{sn.fourHit}',
        '{sn.daSha}',
        '{sn.gouChen}',
        '{sn.baZhuan}',
        '{sn.zaiSha}',
        '{sn.tianHuo}',
        '{sn.xueJi}',
        '{sn.tuHu}',
        '{sn.yueXing}',
        '{sn.chuShuiLong}',
        '{sn.diNang}',
        '{sn.baFeng}',
        '{sn.siFei}',
        '{sn.siJi}',
        '{sn.siQiong}',
        '{sn.wuMu}',
        '{sn.yinCuo}',
        '{sn.siHao}',
        '{sn.yangCuo}',
        '{sn.guChen}',
        '{sn.xiaoHui}',
        '{sn.daHui}',
        '{sn.baLong}',
        '{sn.qiNiao}',
        '{sn.jiuHu}',
        '{sn.liuShe}',
        '{sn.tianGou}',
        '{sn.xingHen}',
        '{sn.liaoLi}',
        '{sn.suiBo}',
        '{sn.zhuZhen}',
        '{sn.sanSang}',
        '{sn.sanYin}',
        '{sn.yinDaoChongYang}',
        '{sn.yinWei}',
        '{sn.yinYangJiaoPo}',
        '{sn.yinYangJuCuo}',
        '{sn.yinYangJiChong}',
        '{sn.guiKu}',
        '{sn.danYin}',
        '{sn.jueYin}',
        '{sn.chunYang}',
        '{sn.yangCuoYinChong}',
        '{sn.qiFu}',
        '{sn.chengRi}',
        '{sn.guYang}',
        '{sn.jueYang}',
        '{sn.chunYin}',
        '{sn.daTui}',
        '{sn.siLi}',
        '{sn.yangPoYinChong}'
      ],
      DAY_SHEN_SHA: [
        ';000002300F14156869717A3F;01001617495C40413C425D6A;0209000C041831031906054A5E6B4B5F;033500041A1B032C06054C4D4E60;04002D321C1D1E104F50615152;05111F53546C55433C3E;062E200721220D01566E44;070B2333242F45;08360A2526242F080157583D59;091234080162463C3D5A;0A270728292A5B6364653F79;0B0237130E2B4748727A3E66;0C09020C04300F0314150568696D;0D3504031617495C40413C6F425D6A;0E38183119064A5E6B4B5F;0F001A1B032C064C4D4E60;10002D321C1D1E104F50615152;110B00111F53546C55433C3E;12360A002E200721220D015644;13002333456D;142526242F080157583F3D59;15001234080162463C3D5A;16090004270728292A5B636465;17350204130E032B47483E66;1802300F14156869;19031617495C40413C425D6A;1A1831031906054A5E6B4B5F;1B0B1A1B032C06054C4D4E;1C360A2D321C1D1E104F50615152;1D111F53546C55433C3E;1E2E200721220D01563F44;1F23334573;20090C042526242F080157583D;2135041234080162463C3D5A;22270728292A5B636465;2302130E032B47483E66;2402300F0314150568696E;250B031617495C40413C425D6A;26360A18311906054A5E6B4B5F;271A1B2C06054C4D4E60;282D321C1D1E104F506151523F;29111F53546C55433C3E;2A090C042E200721220D015644;2B350423334567;2C2526242F0857583D59;2D001234080162463C3D5A;2E00270728292A5B63646574;2F0B0002130E032B47483E66;30360A0002300F141505686975;31001617495C40413C425D6A676D;3218311906054A5E6B4B3F675F76;331A1B2C06054C4D4E60;34090C042D321C1D1E104F50615152;353504111F53546C55433C6F3E;362E200721220D5644;3723334567;382526242F08015758703D6759;390B123408016246703C3D5A84;3A360A270728292A5B636465;3B02130E2B47483E66;',
        ';00090002272A536C4C4D4E41717A;0100300F3103233C6151523F66;020004180E032406150543405D;03000C041A1D340617054A5E6B4F50;04002D1B555F;050B112526321C2B3C42654B3E60;060A2E2014100547546246;0712070D161F566A;0822192F0148453D44;092C083301575868695B633C3D;0A0937131E495C6459;0B020721282903727A3F3E5A;0C020427032A05536C4C4D4E416D;0D0C04300F03233C6F61515266;0E38180E24061543405D;0F0B001A1D3406174A5E6B4F5078;100A002D1B555F;1100112526321C2B3C42654B3E60;12002E2014100147546246;130012070D161F566A6D;140922192F080148453D44;152C083301575868695B633C3F3D44;160413031E495C6459;17020C0407212829033E5A;1802272A536C4C4D4E41;190B300F3103233C61515266;1A0A180E032406150543405D;1B1A1D340617014A5E6B4F50;1C2D1B555F;1D112526321C2B3C42654B3E60;1E092E2014100147546246;1F12070D161F56736E6A3F;200422192F080148453D44;210C042C083301575868695B633C3D;22131E495C6459;230B0207212829033E5A;240A0227032A05536C4C4D4E41;25300F31233C61515266;26180E2406150543405D;271A1D340617054A5E6B4F50;28092D1B555F;29112526321C2B3C42654B3F3E60;2A042E2014100147546246;2B0C0412070D161F566A67;2C22192F0848453D44;2D0B002C083301575868695B633C3D85;2E0A0013031E495C6459;2F0002072128293E5A;300002272A05536C4C4D4E4175;3100300F31233C6151526E676D66;3209180E2406150543405D;331A1D340617054A5E6B4F503F76;34042D1B555F;350C04112526321C2B3C6F42654B3E60;362E20141047546246;370B12070D161F566A67;380A22192F08014845703D6744;392C083301575868695B63703C3D74;3A131E495C6459;3B02072128293E5A;',
        ';00000207282931032B717A6E5D59;01000314473C5A;020A000427182526300F1D16062A054F506A;03360B00041A1906055562464066;04002D2C154A5E6B6C733F788B;0512111B0E1E17483C3E;060C2E20321C016869655F;0753544960;08350907210D230810015B63564B3D77;091324081F014C4D4E453C423D;0A2203342F57586461515244;0B02032C4341727A3E;0C0A020407282931032B055D6D59;0D360B040314473C6F5A;0E3827182526300F1D16062A4F506A3F;0F001A19065562464066;10000C2D2C154A5E6B6C86;110012111B0E1E17483C3E;123509002E20321C0168696E655F;13005354495C6D60;1407210D230810015B63564B3D7F;1537130324081F014C4D4E453C423D;160A042203342F57586461515244;17360B0204033343413E;1802072829312B5D3F59;190314473C5A;1A0C27182526300F1D16062A054F506A;1B1A1906055562464066;1C35092D2C154A5E6B6C;1D12111B0E1E17483C3E;1E2E20321C016869655F;1F5354495C60;200A0407210D230810015B63564B3D80;21360B04130324081F014C4D4E453C423D;2222342F5758646151523F44;2302033343413E;24020C072829312B055D59;2514473C5A;26120927182526300F1D16062A054F506A;271A1906055562464066;282D2C154A5E6B6C76;2912111B0E1E17483C3E;2A0A042E20321C016869655F;2B360B045354495C6760;2C07210D2308105B63564B3F3D77;2D00130324081F014C4D4E453C423D;2E000C22342F57586461515244;2F00023343413E;3035090002072829312B05755D59;310014473C676D5A;3227182526300F1D16062A054F506A67;331A1906055562464066;340A042D2C154A5E6B6C;35360B0412111B0E1E17483C6F3E;362E20321C6869653F5F;375354495C6760;380C07210D230810015B6356704B3D677774;391324081F014C4D4E45703C423D;3A350922342F57586461515244;3B023343413E;',
        ';000A00220362463C44;010B00072128291D334F50645D;02360002230605534855423F59;03000212300F24060568695A;0400042E27342A495C403C8C;050C04184A5E6B3E66788D76;06091A1B2B15014C4D4E;07352D321C14175B636151526577;0811130E16080147546C433C6A3D5F;0920070D190801563D60;0A0A032C2F104541;0B0B252631031E1F57584B3E;0C362203056246717B3C3F6D44;0D072128291D334F50645D;0E020423065348554259;0F00020C0412300F240668696E5A;1009002E12342A495C403C;113500184A5E6B3E66;12001A1B2B15014C4D4E;13002D321C14175B63615152656D77;140A11130E0316080147546C433C6F6A3D5F;150B20070D03190801563D60;1636032C2F104541733F;17252631031E1F5758727B4B3E;1804220362463C44;190C04072128291D334F50645D;1A09022306055348554259;1B3502120D0F24060568695A;1C2E27342A495C403C;1D184A5E6B3E66;1E0A381A1B2B15014C4D4E;1F0B2D321C14175B63615152657F;20363711130E0316080147546C433C6A3F3D5F;2120070D03190801563D60;2204032C2F104541;230C042526311E1F57584B3E;2409220562463C44;2535072128291D334F50645D;26022306055348554259;270212300F24060568695A;280A2E27342A495C403C6F;290B184A5E6B3E66;2A361A1B2B15014C4D4E3F81;2B2D321C14175B6361515265678074;2C0411130E03160847546C433C6A3D5F;2D000C0420070D190801566E3D60;2E09002C2F104541;2F35002526311E1F57584B3E;300022056246703C44;3100072128291D334F50645D676D;320A02230605534855426759;330B02120D0F2406056869755A;34362E27342A495C403C3F;35184A5E6B3E6676;36041A1B2B154C4D4E81;370C042D321C14175B6361515265677774;380911130E16080147546C433C6A3D675F;393520070D190801563D60;3A2C2F104541;3B2526311E1F5758704B3E87;',
        ';00001D2F10575868694F503C;0100122B1F495C5564;0209000207222829140605655D44;03000216063305474C4D4E51526A4B3F;04000C042E300F193C6159;0504182C43403E5A;06271A1E2A014A5E6B6C5B6342;070B2D1B1366;080A112526321C0815013C3D;0920032308170153546246413D;0A07210D310324565F;0B0E033448453E60;0C091D2F1005575868694F50717B3C6D;0D122B1F495C553F;0E020C04072228291406655D44;0F000204160633474C4D4E51526A4B;10002E300F193C6159;110B00182C43403E5A;120A00271A1E2A014A5E6B6C5B6342;13002D1B13036D66;14112526321C030815013C6F3D;1520032308170153546246413D;160907210D31032456735F;170E344845727B3F3E60;180C041D2F10575868694F503C;1904122B1F495C5564;1A0207222829140605655D44;1B0B0216063305474C4D4E51526A4B;1C0A2E300F193C6159;1D182C43403E5A;1E38271A1E2A014A5E6B6C5B6342;1F2D1B130366;2009112526321C030815013C3D;21202308170153546246413F3D;220C0407210D3103565F;23040E3448453E60;241D2F1005575868694F503C;250B122B1F495C5564;260A0207222829140605655D44;270216063305474C4D4E51526A4B;282E300F193C6F616E59;29182C43403E5A;2A09271A1E2A014A5E6B6C5B63427988;2B372D1B133F6766;2C0C04112526321C0308153C3D;2D0004202308170153546246413D;2E0007210D3124565F;2F0B000E3448453E60;300A001D2F1005575868694F50703C89;3100122B1F495C5564676D;320207222829140605655D6744;330216063305474C4D4E7551526A4B;34092E300F193C6159;35182C43403F3E5A;360904271A1E2A4A5E6B6C5B634278;37042D1B136766;38112526321C0815013C3D67;390B202308170153546246413D;3A0A07210D3124566E5F;3B0E03344845703E60;',
        ';003509001E2F554C4D4E453C51525D5F;010057586C646160;0200020E06100543;0300020721282923061F0565;0400042E2224533C7344;05360B04182526300F34335B633F3E74;060A1A13016246404B59;070C2D2B4A5E6B5A;0827111B0314082A0148413C3D;0920321C310316080148413C3D;0A35090319154754495C42;0B12070D1D2C174F50563E;0C1E2F05554C4D4E45717B3C51525D6D5F;0D57586C646160;0E02040E061043;0F360B0002040721282923061F653F;100A002E2224533C44;11000C182526300F34335B633E;12001A1303016246404B59;13002D032B4A5E6B6D5A;14350927111B0314082A0148413C6F3D;1520321C310316080168696A3D66;1619154754495C426E;1712070D1D2C174F5056727B3E;18041E2F554C4D4E453C51525D5F;19360B0457586C64613F60;1A0A020E06100543;1B020C0721282923061F0565;1C2E2224533C44;1D182526300F34335B633E;1E3509381A1303016246404B59;1F2D032B4A5E6B5A;2027111B14082A0148413C3D;2120321C3116080168696A3D66;22040319154754495C42;23360B0412070D1D2C174F50563F3E;240A1E2F05554C4D4E453C51525D5F;250C57586C646160;26020E06100543;27020721282923061F0565;2835092E2224533C6F44;29182526300F34335B633E;2A1A13016246404B5982;2B2D2B4A5E6B675A76;2C0427111B0314082A48413C3D;2D360B000420321C3116080168696A3F3D66;2E0A0019154754495C42;2F000C12070D1D2C174F50563E;30001E2F05554C4D4E45703C51525D5F;310057586C6461676D608E;323509020E0610054367;33020721282923061F057565;342E2224533C6E44;35182526300F34335B633E7974;3637041A13036246404B5982;37360B042D2B4A5E6B3F675A76;380A27111B14082A0148413C3D67;390C20321C3116080168696A3D66;3A0319154754495C42;3B12070D1D2C174F5056703E;',
        ';0000302007210D341556;01000217455D;020A0025262B2F060557586C5F;030B001406056246603C8F;0436000207282916105B6364656A;0537130E191F47483E;0622300F2C0168693F44;07021E33495C40413C;08090C04184A5E423D59;093504121A1B0308014C4D4E51524B3D5A;0A02272D321C1D232A4F507E61;0B1124535455433E66;0C0A2E2007210D341505566D;0D0B0217455D;0E3625262B2F0657586C;0F00140662463C4260;10000207282916105B6364656A3F79;1100130E191F47483E;1209350C0422300F032C01686944;1335000204031E33495C40413C6D;1418310308014A5E6B3D59;15121A1B0308014C4D4E51524B3D5A;160A02272D321C1D232A4F507E61;170B1124535455433C6F6E3E66;18362E2007210D341556;190217455D;1A25262B060557586C3F5F;1B14060562463C4260;1C09020C0407282916105B6364656A;1D3504130E03191F47483E;1E22300F032C01686944;1F02031E495C40413C;200A183108014A5E6B3D59;210B121A1B08014C4D4E51524B3D5A;223602272D321C1D232A4F507E61;231124535455433C3E66;242E2007210D34150556717C3F;25021745735D;26090C0425262B2F060557586C5F;27350414060562463C4260;280207282916105B6364656A74;29130E03191F47483E;2A0A22300F2C01686944;2B0B021E33495C40413C6F67;2C36381831034A5E6B3D59;2D00121A1B08014C4D4E51524B3D5A;2E0002272D321C1D232A4F507E613F;2F00112453545543727C3C3E66;3009000C042E2007210D34150556;313500020417455D676D;3225262B2F060557586C70675F;331406056246703C426084;340A0207282916105B6364656A;350B130E191F47486E3E;363622300F032C7544;37021E33495C40413C67;38183108014A5E6B3F3D675976;39121A1B08014C4D4E51524B3D5A;3A09020C04272D321C1D232A4F507E61;3B35041124535455433C3E66;',
        ';000A002E27202C2A475462464B;010B0002070D1E5666;02002F06150548456E5D;0300061705575868695B633C;040002130323495C645F;0507212829249060;0609341001534C4D4E415152;070212300F31031F3C61423F;080418220E032B080143403D44;090C041A1D14080833014A5E6B6C4F503D;0A0A022D1B16556A59;0B0B112526321C193C653E5A;0C2E27202C2A05475462464B6D;0D02070D1E5666;0E2F061548455D;0F000617575868695B633C85;10090002371323495C645F;11000721282903243F3E60;12000403341001534C4D4E415152;1300020C0412300F31031F3C61426D;140A18220E032B080143403D44;150B1A1D140833014A5E6B6C4F503D;16022D1B16556A59;17112526321C193C6F653E5A;182E27202C2A475462464B;1902070D1E5666;1A092F06150548455D;1B061705575868695B633C3F79;1C0204130323495C645F;1D0C040721282903243E60;1E0A03341001534C4D4E415152;1F0B0227300F311F3C6142;2018220E2B080143406E3D44;211A1D140833014A5E6B6C4F503D;22022D1B16556A59;23112526321C193C653E5A;24092E27202C2A0547546246717C4B;2502070D1E56733F66;26042F06150548455D;270C04061705575868695B633C;280A02130323495C645F;290B07212829243E60;2A341001534C4D4E415152;2B0212300F311F3C6F614267;2C3818220E032B0843403D44;2D001A1D140833014A5E6B5B4F503D78;2E0900022D1B16556A59;2F00112526321C19727C3C653F3E5A;3000042E27202C2A05475462464B;3100020C04070D1E56676D66;320A2F0615054845705D67;330B061705575868695B63703C74;34021323495C645F;3507212829243E60;36033410534C4D4E41755152;370212300F311F3C614267;380918220E2B080143403D6744;391A1D140833014A5E6B6C4F503F3D76;3A02042D1B16556A59;3B0C04112526321C193C653E5A;',
        ';00002E20391C246869655D59;010002345354495C5A;023509002707210D062A055B6356515277;0300132B06054C4D4E453C66;04000203142F1557586473614B3F;0512161743416A3E;060C072829310319015F;07360B02032C476C3C6E60;080A04182526300F1D1E0810014F503D;09041A081F01556246403D;0A022D224A5E6B4486;0B111B0E2333483C423E;0C35092E20321C24056869655D6D59;0D02345354495C5A;0E2707210D062A5B635651523F77;0F00132B064C4D4E453C66;1000020C03142F15575864614B;11360B001203161743416A3E;120A0004072829310319015F;13000204032C476C3C6D60;14182526300F1D1E0810014F503D;151A081F01556246403D;163509022D224A5E6B44;17111B0E2333483C6F423E;182E20321C246869655D3F59;1902345354495C5A;1A0C2707210D062A055B635651527F;1B360B3713032B06054C4D4E453C66;1C0A020403142F15575864614B;1D041203161743416A3E;1E0728293119015F;1F022C476C3C60;203509182526300F1D1E08104F503D;211A081F01556246403D;22022D224A5E6B3F447891;23111B0E2333483C423E;240C2E20321C24056869717C655D59;25360B021C5354495C6E5A;260A042707210D062A055B6356515280;270413032B06054C4D4E453C66;2802142F15575864614B;2912161743416A3E;2A35090728293119015F;2B022C476C3C6F6760;2C38182526300F1D1E08104F503F3D;2D001A081F01556246403D;2E0002092D224A5E6B4476;2F360B00111B0E233348727C3C423E;300A00042E20321C24056869655D59;31000204345354495C676D5A;322707210D062A055B6356705152677774;33132B06054C4D4E45703C66;34350902142F15575864614B;3512161743416A3E;36072829310319753F5F;37022C476C3C6760;380C182526300F1D1E0810014F503D67;39360B1A081F01556246403D;3A0A02042D224A5E6B44;3B04111B0E2333483C423E;',
        ';00090038041A221B194C4D4E44;0135000C042D321C2C335B6361655D77;02002E11130E1E06054754433C59;03001220070D0605565A;0400272F2A454142;050B252631032357583E66;06360A0324150162463C;07072128291D34174F50644B;080208015348553F3D5F;0902300F2B080168693D60;0A09041410495C403C6F;0B35090418161F4A5E6B6C5152403E;0C1A221B19054C4D4E6D44;0D2D321C2C335B6361655D77;0E2E11130E1E064754433C6E59;0F0B351220070D0306565A;10360A0027032F2A454142;1100252631032357583E66;12000324150162463C3F;1300072128291D34174F50644B6D;1409020408015348553D5F;1535020C04300F2B080168693D60;161410495C403C;1718161F4A5E6B6C51526A3E;181A221B194C4D4E4481;190B0A2E11130E031E06054754433C59;1A360A2E11130E031E06054754433C59;1B1220070D030605565A;1C27032F2A454173423F;1D252631032357583E66;1E090424150162463C;1F350C04072128291D34174F50644B;200208015348553D5F;2102300F2B080168693D60;221410495C403C92;230B18161F4A5E6B6C51526A3E7893;24360A1A221B19054C4D4E44;252D321C2C335B6361655D7F;26372E11130E031E06054754433C3F59;271220070D030605565A;280904272F2A454142;29350C042526312357583E66;2A2415016246703C;2B072128291D34174F50644B67;2C02085348556E3D5F;2D090002300F2B080168693D60;2E360A001410495C403C;2F0018161F4A5E6B6C51526A3E;30001A221B19054C4D4E717D3F4481;31002D321C2C335B6361655D676D8074;3209042E11130E1E06054754433C6F6759;33350C042720070D0605565A;34272F2A454142;35252631235758703E6687;36241562463C;370B072128291D34174F50644B67;38360A023A015348553D675F;3902300F2B08016869753D60;3A1410495C403C3F;3B18161F4A5E6B6C727D51526A3E76;',
        ';0000380C041A23104A5E6B5B63;010004122D1B13241F838A;020A002E11252622321C3406053C5D44;030B00200306330553544641;040007210D312B5659;050E031448453E5A;060E1D162F2A01575868694F503C6A;0719495C556466;0809020728292C081501515242653D;09021E081701474C4D4E3F3D;0A0C04300F3C6F614B5F;0B041843403E60;0C0A1A2310054A5E6B5B636D;0D0B122D1B1303241F838A94;0E2E11252622321C34063C5D44;0F002003063353546C624641;100007210D31032B5659;11000E031448453E5A;120900271D162F2A01575868694F503C6A;130019495C55643F6D66;14020C040728292C081501515242653D;1502041E081701474C4D4E3D;160A300F3C614B5F;170B1843403E60;181A23104A456B5B6378;19122D1B1303241F9583;1A2E11252622321C033406053C5D44;1B200306330553546C6246416E;1C0907210D31032B567359;1D0E1448453F3E5A;1E0C04271D163B2A01575868694F503C6A;1F0419495C556466;200A020728292C081501515242653D;210B021E081701474C4D4E3D;22300F3C614B5F;231843403E60;241A2310054A5E425B63;25122D1B1303241F;26092E11252622321C033406053C5D44;272006330553546C6246413F;280C0407210D312B5659;29040E1448453E5A;2A0A271D162F2A01575868694F50703C6A89;2B0B19495C55646766;2C020728292C0815515242653D;2D00021E081701474C4D4E3D;2E00300F3C614B5F;2F001843403E60;3009001A2310054A5E6B5B63717D7988;310037122D1B13241F3F676D;320C042E11252622321C3406053C6F5D6744;33042006330553546C624641;340A07210D312B5659;350B0E03144845703E5A;36271D162F2A575868694F503C6A;3719495C55646766;38020728292C081501515242653D67;39021E081701474C4D4E756E3D;3A09300F3C614B5F;3B184340727D3F3E60;',
        ';000A003837041A1316624640425D6A5F;01360B00042D194A5E6B4B60;020009111B032C06100548413C;030020321C310310061F056869;0400224754495C7344;05070D1D334F505651523F3E;063509232F01554C4D4E453C59;070C24575864615A;0802270E34082A01433D;09020721282908016E653D66;0A0A042B15536C3C6F;0B360B0412182526300F14175B633E;0C1A13031605624640425D6A6D5F;0D2D03194A5E6B4B60;0E2E111B33061048413C;0F0020321C31031E061F68693F;1035090022034754495C44;11000C070D1D334F505651523E;1200232F01554C4D4E453C59;130024575864616D5A;140A0204270E0F082A01433D;15360B0204072128290801653D66;162B15536C3C;17121825260D0F14175B633E;181A1316624640425D6A5F82;192D03194A5E6B4B3F60;1A35092E111B032C061048413C;1B0C20321C31031E061F056869;1C224754495C44;1D07121D334F505651523E;1E0A04232F01554C4D4E453C59;1F360B0424575864615A;2002270E34082A01433D;2102072128290801653D66;222B15536C3C;2312182526300F14175B633F3E;2435091A13031605624640425D6A5F;250C2D03194A5E6B4B60;262E111B2C06100548413C;2720321C311E061F056869;280A04224746495C44;29360B04070D1D334F505651523E;2A232F01554C4D4E45703C59;2B2457586461675A96;2C02270E34082A433D;2D0002072128290801653F3D66;2E3509002B15536C3C;2F000C12182526300F14175B633E;30001A1316624640717D425D6A5F82;31002D194A5E6B4B676D6076;320A042E111B2C06100548413C6F67;33360B0420321C311E061F0568696E;3422034754495C44;35070D1D334F50567051523E;36232F554C4D4E453C59;3724575864613F675A;38350902270E34082A01433D67;39020C07212829080175653D66;3A2B15536C3C;3B12182526300F14175B63727D3E7974;'
      ],
      getTimeZhiIndex:function(hm){
        if(!hm){
          return 0;
        }
        if(hm.length>5){
          hm = hm.substring(0,5);
        }
        var x = 1;
        for(var i=1;i<22;i+=2){
          if(hm>=((i<10?'0':'')+i+':00')&&hm<=((i+1<10?'0':'')+(i+1)+':59')){
            return x;
          }
          x++;
        }
        return 0;
      },
      convertTime:function(hm){
        return this.ZHI[this.getTimeZhiIndex(hm)+1];
      },
      getJiaZiIndex:function(ganZhi){
        return this.index(ganZhi, this.JIA_ZI, 0);
      },
      hex:function(n){
        var hex = n.toString(16);
        if(hex.length<2){
          hex = '0'+hex;
        }
        return hex.toUpperCase();
      },
      getDayYi:function(monthGanZhi,dayGanZhi){
        var l = [];
        var day = this.hex(this.getJiaZiIndex(dayGanZhi));
        var month = this.hex(this.getJiaZiIndex(monthGanZhi));
        var right = this.DAY_YI_JI;
        var index = right.indexOf(day+'=');
        while(index>-1) {
          right = right.substring(index+3);
          var left = right;
          if (left.indexOf('=')>-1) {
            left = left.substring(0, left.indexOf('=') - 2);
          }
          var matched = false;
          var months = left.substring(0, left.indexOf(':'));
          var i;
          var j;
          for (i = 0, j = months.length; i < j; i += 2) {
            if (months.substring(i, i+2)===month) {
              matched = true;
              break;
            }
          }
          if(matched) {
            var ys = left.substring(left.indexOf(':') + 1);
            ys = ys.substring(0, ys.indexOf(','));
            for (i = 0, j = ys.length; i < j; i += 2) {
              l.push(this.YI_JI[parseInt(ys.substring(i, i+2),16)]);
            }
            break;
          }
          index = right.indexOf(day+'=');
        }
        if(l.length<1){
          l.push(this.SHEN_SHA[0]);
        }
        return l;
      },
      getDayJi:function(monthGanZhi,dayGanZhi){
        var l = [];
        var day = this.hex(this.getJiaZiIndex(dayGanZhi));
        var month = this.hex(this.getJiaZiIndex(monthGanZhi));
        var right = this.DAY_YI_JI;
        var index = right.indexOf(day+'=');
        while(index>-1) {
          right = right.substring(index+3);
          var left = right;
          if (left.indexOf('=')>-1) {
            left = left.substring(0, left.indexOf('=') - 2);
          }
          var matched = false;
          var months = left.substring(0, left.indexOf(':'));
          var i;
          var j;
          for (i = 0, j = months.length; i < j; i += 2) {
            if (months.substring(i, i+2)===month) {
              matched = true;
              break;
            }
          }
          if(matched) {
            var js = left.substring(left.indexOf(',')+1);
            for (i = 0, j = js.length; i < j; i += 2) {
              l.push(this.YI_JI[parseInt(js.substring(i, i+2),16)]);
            }
            break;
          }
          index = right.indexOf(day+'=');
        }
        if(l.length<1){
          l.push(this.SHEN_SHA[0]);
        }
        return l;
      },
      getDayJiShen:function(monthZhiIndex, dayGanZhi){
        var l = [];
        var m = monthZhiIndex - 2;
        if (m < 0) {
          m += 12;
        }
        var index = this.getJiaZiIndex(dayGanZhi).toString(16).toUpperCase();
        if (index.length < 2) {
          index = '0' + index;
        }
        var matcher = new RegExp(';' + index + '(.[^;]*)', 'g').exec(this.DAY_SHEN_SHA[m]);
        if (matcher) {
          var data = matcher[1];
          for (var i = 0, j = data.length; i < j; i += 2) {
            var n = parseInt(data.substring(i, i + 2), 16);
            if (n < 60) {
              l.push(this.SHEN_SHA[n + 1]);
            }
          }
        }
        if(l.length < 1) {
          l.push(this.SHEN_SHA[0]);
        }
        return l;
      },
      getDayXiongSha:function(monthZhiIndex, dayGanZhi){
        var l = [];
        var m = monthZhiIndex - 2;
        if (m < 0) {
          m += 12;
        }
        var index = this.getJiaZiIndex(dayGanZhi).toString(16).toUpperCase();
        if (index.length < 2) {
          index = '0' + index;
        }
        var matcher = new RegExp(';' + index + '(.[^;]*)', 'g').exec(this.DAY_SHEN_SHA[m]);
        if (matcher) {
          var data = matcher[1];
          for (var i = 0, j = data.length; i < j; i += 2) {
            var n = parseInt(data.substring(i, i + 2), 16);
            if (n >= 60) {
              l.push(this.SHEN_SHA[n + 1]);
            }
          }
        }
        if(l.length < 1) {
          l.push(this.SHEN_SHA[0]);
        }
        return l;
      },
      getTimeYi:function(dayGanZhi,timeGanZhi){
        var l = [];
        var day = this.hex(this.getJiaZiIndex(dayGanZhi));
        var time = this.hex(this.getJiaZiIndex(timeGanZhi));
        var index = this.TIME_YI_JI.indexOf(day+time+'=');
        if(index>-1) {
          var left = this.TIME_YI_JI.substring(index + 5);
          if (left.indexOf('=')>-1) {
            left = left.substring(0, left.indexOf('=') - 4);
          }
          var ys = left.substring(0, left.indexOf(','));
          for (var i = 0, j = ys.length; i < j; i += 2) {
            l.push(this.YI_JI[parseInt(ys.substring(i, i+2), 16)]);
          }
        }
        if(l.length<1){
          l.push(this.SHEN_SHA[0]);
        }
        return l;
      },
      getTimeJi:function(dayGanZhi,timeGanZhi){
        var l = [];
        var day = this.hex(this.getJiaZiIndex(dayGanZhi));
        var time = this.hex(this.getJiaZiIndex(timeGanZhi));
        var index = this.TIME_YI_JI.indexOf(day+time+'=');
        if(index>-1) {
          var left = this.TIME_YI_JI.substring(index + 5);
          if (left.indexOf('=')>-1) {
            left = left.substring(0, left.indexOf('=') - 4);
          }
          var js = left.substring(left.indexOf(',')+1);
          for (var i = 0, j = js.length; i < j; i += 2) {
            l.push(this.YI_JI[parseInt(js.substring(i, i+2), 16)]);
          }
        }
        if(l.length<1){
          l.push(this.SHEN_SHA[0]);
        }
        return l;
      },
      getXunIndex:function(ganZhi){
        var diff = this.find(ganZhi, this.GAN).index - this.find(ganZhi, this.ZHI).index;
        if (diff < 0) {
          diff += 12;
        }
        return Math.floor(diff/2);
      },
      getXun:function(ganZhi){
        return this.XUN[this.getXunIndex(ganZhi)];
      },
      getXunKong:function(ganZhi){
        return this.XUN_KONG[this.getXunIndex(ganZhi)];
      },
      index:function(name, names, offset) {
        for (var i = 0, j = names.length; i < j; i++) {
          if (names[i] === name) {
            return i + offset;
          }
        }
        return -1;
      },
      find:function(s, arr){
        for (var i = 0, j = arr.length; i < j; i++) {
          var v = arr[i];
          if (v.length < 1) {
            continue;
          }
          if (s.indexOf(v) > -1) {
            return {
              index: i,
              value: v
            }
          }
        }
        return null;
      }
    };
  })();
  var HolidayUtil = (function(_NAMES){
    var _SIZE = 18;
    var _ZERO='0'.charCodeAt(0);
    var _TAG_REMOVE = '~';
    var _NAMES_IN_USE=_NAMES,_DATA='200112290020020101200112300020020101200201010120020101200201020120020101200201030120020101200202091020020212200202101020020212200202121120020212200202131120020212200202141120020212200202151120020212200202161120020212200202171120020212200202181120020212200204273020020501200204283020020501200205013120020501200205023120020501200205033120020501200205043120020501200205053120020501200205063120020501200205073120020501200209286020021001200209296020021001200210016120021001200210026120021001200210036120021001200210046120021001200210056120021001200210066120021001200210076120021001200301010120030101200302011120030201200302021120030201200302031120030201200302041120030201200302051120030201200302061120030201200302071120030201200302081020030201200302091020030201200304263020030501200304273020030501200305013120030501200305023120030501200305033120030501200305043120030501200305053120030501200305063120030501200305073120030501200309276020031001200309286020031001200310016120031001200310026120031001200310036120031001200310046120031001200310056120031001200310066120031001200310076120031001200401010120040101200401171020040122200401181020040122200401221120040122200401231120040122200401241120040122200401251120040122200401261120040122200401271120040122200401281120040122200405013120040501200405023120040501200405033120040501200405043120040501200405053120040501200405063120040501200405073120040501200405083020040501200405093020040501200410016120041001200410026120041001200410036120041001200410046120041001200410056120041001200410066120041001200410076120041001200410096020041001200410106020041001200501010120050101200501020120050101200501030120050101200502051020050209200502061020050209200502091120050209200502101120050209200502111120050209200502121120050209200502131120050209200502141120050209200502151120050209200504303020050501200505013120050501200505023120050501200505033120050501200505043120050501200505053120050501200505063120050501200505073120050501200505083020050501200510016120051001200510026120051001200510036120051001200510046120051001200510056120051001200510066120051001200510076120051001200510086020051001200510096020051001200512310020060101200601010120060101200601020120060101200601030120060101200601281020060129200601291120060129200601301120060129200601311120060129200602011120060129200602021120060129200602031120060129200602041120060129200602051020060129200604293020060501200604303020060501200605013120060501200605023120060501200605033120060501200605043120060501200605053120060501200605063120060501200605073120060501200609306020061001200610016120061001200610026120061001200610036120061001200610046120061001200610056120061001200610066120061001200610076120061001200610086020061001200612300020070101200612310020070101200701010120070101200701020120070101200701030120070101200702171020070218200702181120070218200702191120070218200702201120070218200702211120070218200702221120070218200702231120070218200702241120070218200702251020070218200704283020070501200704293020070501200705013120070501200705023120070501200705033120070501200705043120070501200705053120070501200705063120070501200705073120070501200709296020071001200709306020071001200710016120071001200710026120071001200710036120071001200710046120071001200710056120071001200710066120071001200710076120071001200712290020080101200712300120080101200712310120080101200801010120080101200802021020080206200802031020080206200802061120080206200802071120080206200802081120080206200802091120080206200802101120080206200802111120080206200802121120080206200804042120080404200804052120080404200804062120080404200805013120080501200805023120080501200805033120080501200805043020080501200806074120080608200806084120080608200806094120080608200809135120080914200809145120080914200809155120080914200809276020081001200809286020081001200809296120081001200809306120081001200810016120081001200810026120081001200810036120081001200810046120081001200810056120081001200901010120090101200901020120090101200901030120090101200901040020090101200901241020090125200901251120090125200901261120090125200901271120090125200901281120090125200901291120090125200901301120090125200901311120090125200902011020090125200904042120090404200904052120090404200904062120090404200905013120090501200905023120090501200905033120090501200905284120090528200905294120090528200905304120090528200905314020090528200909276020091001200910016120091001200910026120091001200910036120091001200910046120091001200910055120091003200910065120091003200910075120091003200910085120091003200910105020091003201001010120100101201001020120100101201001030120100101201002131120100213201002141120100213201002151120100213201002161120100213201002171120100213201002181120100213201002191120100213201002201020100213201002211020100213201004032120100405201004042120100405201004052120100405201005013120100501201005023120100501201005033120100501201006124020100616201006134020100616201006144120100616201006154120100616201006164120100616201009195020100922201009225120100922201009235120100922201009245120100922201009255020100922201009266020101001201010016120101001201010026120101001201010036120101001201010046120101001201010056120101001201010066120101001201010076120101001201010096020101001201101010120110101201101020120110101201101030120110101201101301020110203201102021120110203201102031120110203201102041120110203201102051120110203201102061120110203201102071120110203201102081120110203201102121020110203201104022020110405201104032120110405201104042120110405201104052120110405201104303120110501201105013120110501201105023120110501201106044120110606201106054120110606201106064120110606201109105120110912201109115120110912201109125120110912201110016120111001201110026120111001201110036120111001201110046120111001201110056120111001201110066120111001201110076120111001201110086020111001201110096020111001201112310020120101201201010120120101201201020120120101201201030120120101201201211020120123201201221120120123201201231120120123201201241120120123201201251120120123201201261120120123201201271120120123201201281120120123201201291020120123201203312020120404201204012020120404201204022120120404201204032120120404201204042120120404201204283020120501201204293120120501201204303120120501201205013120120501201205023020120501201206224120120623201206234120120623201206244120120623201209295020120930201209305120120930201210016120121001201210026120121001201210036120121001201210046120121001201210056120121001201210066120121001201210076120121001201210086020121001201301010120130101201301020120130101201301030120130101201301050020130101201301060020130101201302091120130210201302101120130210201302111120130210201302121120130210201302131120130210201302141120130210201302151120130210201302161020130210201302171020130210201304042120130404201304052120130404201304062120130404201304273020130501201304283020130501201304293120130501201304303120130501201305013120130501201306084020130612201306094020130612201306104120130612201306114120130612201306124120130612201309195120130919201309205120130919201309215120130919201309225020130919201309296020131001201310016120131001201310026120131001201310036120131001201310046120131001201310056120131001201310066120131001201310076120131001201401010120140101201401261020140131201401311120140131201402011120140131201402021120140131201402031120140131201402041120140131201402051120140131201402061120140131201402081020140131201404052120140405201404062120140405201404072120140405201405013120140501201405023120140501201405033120140501201405043020140501201405314120140602201406014120140602201406024120140602201409065120140908201409075120140908201409085120140908201409286020141001201410016120141001201410026120141001201410036120141001201410046120141001201410056120141001201410066120141001201410076120141001201410116020141001201501010120150101201501020120150101201501030120150101201501040020150101201502151020150219201502181120150219201502191120150219201502201120150219201502211120150219201502221120150219201502231120150219201502241120150219201502281020150219201504042120150405201504052120150405201504062120150405201505013120150501201505023120150501201505033120150501201506204120150620201506214120150620201506224120150620201509038120150903201509048120150903201509058120150903201509068020150903201509265120150927201509275120150927201510016120151001201510026120151001201510036120151001201510046120151001201510056120151001201510066120151001201510076120151001201510106020151001201601010120160101201601020120160101201601030120160101201602061020160208201602071120160208201602081120160208201602091120160208201602101120160208201602111120160208201602121120160208201602131120160208201602141020160208201604022120160404201604032120160404201604042120160404201604303120160501201605013120160501201605023120160501201606094120160609201606104120160609201606114120160609201606124020160609201609155120160915201609165120160915201609175120160915201609185020160915201610016120161001201610026120161001201610036120161001201610046120161001201610056120161001201610066120161001201610076120161001201610086020161001201610096020161001201612310120170101201701010120170101201701020120170101201701221020170128201701271120170128201701281120170128201701291120170128201701301120170128201701311120170128201702011120170128201702021120170128201702041020170128201704012020170404201704022120170404201704032120170404201704042120170404201704293120170501201704303120170501201705013120170501201705274020170530201705284120170530201705294120170530201705304120170530201709306020171001201710016120171001201710026120171001201710036120171001201710045120171004201710056120171001201710066120171001201710076120171001201710086120171001201712300120180101201712310120180101201801010120180101201802111020180216201802151120180216201802161120180216201802171120180216201802181120180216201802191120180216201802201120180216201802211120180216201802241020180216201804052120180405201804062120180405201804072120180405201804082020180405201804283020180501201804293120180501201804303120180501201805013120180501201806164120180618201806174120180618201806184120180618201809225120180924201809235120180924201809245120180924201809296020181001201809306020181001201810016120181001201810026120181001201810036120181001201810046120181001201810056120181001201810066120181001201810076120181001201812290020190101201812300120190101201812310120190101201901010120190101201902021020190205201902031020190205201902041120190205201902051120190205201902061120190205201902071120190205201902081120190205201902091120190205201902101120190205201904052120190405201904062120190405201904072120190405201904283020190501201905013120190501201905023120190501201905033120190501201905043120190501201905053020190501201906074120190607201906084120190607201906094120190607201909135120190913201909145120190913201909155120190913201909296020191001201910016120191001201910026120191001201910036120191001201910046120191001201910056120191001201910066120191001201910076120191001201910126020191001202001010120200101202001191020200125202001241120200125202001251120200125202001261120200125202001271120200125202001281120200125202001291120200125202001301120200125202001311120200125202002011120200125202002021120200125202004042120200404202004052120200404202004062120200404202004263020200501202005013120200501202005023120200501202005033120200501202005043120200501202005053120200501202005093020200501202006254120200625202006264120200625202006274120200625202006284020200625202009277020201001202010017120201001202010026120201001202010036120201001202010046120201001202010056120201001202010066120201001202010076120201001202010086120201001202010106020201001202101010120210101202101020120210101202101030120210101202102071020210212202102111120210212202102121120210212202102131120210212202102141120210212202102151120210212202102161120210212202102171120210212202102201020210212202104032120210404202104042120210404202104052120210404202104253020210501202105013120210501202105023120210501202105033120210501202105043120210501202105053120210501202105083020210501202106124120210614202106134120210614202106144120210614202109185020210921202109195120210921202109205120210921202109215120210921202109266020211001202110016120211001202110026120211001202110036120211001202110046120211001202110056120211001202110066120211001202110076120211001202110096020211001202201010120220101202201020120220101202201030120220101202201291020220201202201301020220201202201311120220201202202011120220201202202021120220201202202031120220201202202041120220201202202051120220201202202061120220201202204022020220405202204032120220405202204042120220405202204052120220405202204243020220501202204303120220501202205013120220501202205023120220501202205033120220501202205043120220501202205073020220501202206034120220603202206044120220603202206054120220603202209105120220910202209115120220910202209125120220910202210016120221001202210026120221001202210036120221001202210046120221001202210056120221001202210066120221001202210076120221001202210086020221001202210096020221001202212310120230101202301010120230101202301020120230101202301211120230122202301221120230122202301231120230122202301241120230122202301251120230122202301261120230122202301271120230122202301281020230122202301291020230122202304052120230405202304233020230501202304293120230501202304303120230501202305013120230501202305023120230501202305033120230501202305063020230501202306224120230622202306234120230622202306244120230622202306254020230622202309295120230929202309306120231001202310016120231001202310026120231001202310036120231001202310046120231001202310056120231001202310066120231001202310076020231001202310086020231001202312300120240101202312310120240101202401010120240101202402041020240210202402101120240210202402111120240210202402121120240210202402131120240210202402141120240210202402151120240210202402161120240210202402171120240210202402181020240210202404042120240404202404052120240404202404062120240404202404072020240404202404283020240501202405013120240501202405023120240501202405033120240501202405043120240501202405053120240501202405113020240501202406084120240610202406094120240610202406104120240610202409145020240917202409155120240917202409165120240917202409175120240917202409296020241001202410016120241001202410026120241001202410036120241001202410046120241001202410056120241001202410066120241001202410076120241001202410126020241001202501010120250101202501261020250129202501281120250129202501291120250129202501301120250129202501311120250129202502011120250129202502021120250129202502031120250129202502041120250129202502081020250129202504042120250404202504052120250404202504062120250404202504273020250501202505013120250501202505023120250501202505033120250501202505043120250501202505053120250501202505314120250531202506014120250531202506024120250531202509287020251001202510017120251001202510027120251001202510037120251001202510047120251001202510057120251001202510067120251001202510077120251001202510087120251001202510117020251001202601010120260101202601020120260101202601030120260101202601040020260101202602141020260217202602151120260217202602161120260217202602171120260217202602181120260217202602191120260217202602201120260217202602211120260217202602221120260217202602231120260217202602281020260217202604042120260405202604052120260405202604062120260405202605013120260501202605023120260501202605033120260501202605043120260501202605053120260501202605093020260501202606194120260619202606204120260619202606214120260619202609206020261001202609255120260925202609265120260925202609275120260925202610016120261001202610026120261001202610036120261001202610046120261001202610056120261001202610066120261001202610076120261001202610106020261001202701010120270101202701020120270101202701030120270101202701311020270206202702051120270206202702061120270206202702071120270206202702081120270206202702091120270206202702101120270206202702111120270206202702121120270206202702131120270206202702141020270206202704032120270405202704042120270405202704052120270405202705013120270501202705023120270501202705033120270501202705043120270501202705053120270501202705083020270501202706094120270609202709155120270915202709266020271001202710016120271001202710026120271001202710036120271001202710046120271001202710056120271001202710066120271001202710076120271001202710096020271001';
    var _DATA_IN_USE = _DATA;
    var _padding = function(n){
      return (n<10?'0':'')+n;
    };
    var _ymd = function(s){
      return s.indexOf('-')<0?(s.substring(0,4)+'-'+s.substring(4,6)+'-'+s.substring(6)):s;
    };
    var _buildHoliday = function(day,name,work,target){
      return {
        _p:{
          day:_ymd(day),
          name:name,
          work:work,
          target:_ymd(target)
        },
        getDay:function(){
          return this._p.day;
        },
        setDay:function(v){
          this._p.day = _ymd(v);
        },
        getName:function(){
          return this._p.name;
        },
        setName:function(v){
          this._p.name = v;
        },
        isWork:function(){
          return this._p.work;
        },
        setWork:function(v){
          this._p.work = v;
        },
        getTarget:function(){
          return this._p.target;
        },
        setTarget:function(v){
          this._p.target = _ymd(v);
        },
        toString:function(){
          return this._p.day+' '+this._p.name+(this._p.work?'调休':'')+' '+this._p.target;
        }
      };
    };
    var _buildHolidayForward = function(s){
      var day = s.substring(0,8);
      var name = _NAMES_IN_USE[s.charCodeAt(8)-_ZERO];
      var work = s.charCodeAt(9)===_ZERO;
      var target = s.substring(10, 18);
      return _buildHoliday(day,name,work,target);
    };
    var _buildHolidayBackward = function(s){
      var size = s.length;
      var day = s.substring(size-18,size-10);
      var name = _NAMES_IN_USE[s.charCodeAt(size-10)-_ZERO];
      var work = s.charCodeAt(size-9)===_ZERO;
      var target = s.substring(size-8);
      return _buildHoliday(day,name,work,target);
    };
    var _findForward = function(key){
      var start = _DATA_IN_USE.indexOf(key);
      if(start<0) {
        return null;
      }
      var right = _DATA_IN_USE.substring(start);
      var n = right.length%_SIZE;
      if(n>0){
        right = right.substring(n);
      }
      while((0!==right.indexOf(key))&&right.length>=_SIZE){
        right = right.substring(_SIZE);
      }
      return right;
    };
    var _findBackward = function(key){
      var start = _DATA_IN_USE.lastIndexOf(key);
      if(start<0) {
        return null;
      }
      var keySize = key.length;
      var left = _DATA_IN_USE.substring(0,start+keySize);
      var size = left.length;
      var n = size%_SIZE;
      if(n>0){
        left = left.substring(0,size-n);
      }
      size = left.length;
      while((size-keySize!==left.lastIndexOf(key))&&size>=_SIZE){
        left = left.substring(0,size-_SIZE);
        size = left.length;
      }
      return left;
    };
    var _findHolidaysForward = function(key){
      var l = [];
      var s = _findForward(key);
      if(null==s) {
        return l;
      }
      while(0===s.indexOf(key)){
        l.push(_buildHolidayForward(s));
        s = s.substring(_SIZE);
      }
      return l;
    };
    var _findHolidaysBackward = function(key){
      var l = [];
      var s = _findBackward(key);
      if(null==s) {
        return l;
      }
      var size = s.length;
      var keySize = key.length;
      while(size-keySize===s.lastIndexOf(key)){
        l.push(_buildHolidayBackward(s));
        s = s.substring(0,size-_SIZE);
        size = s.length;
      }
      l.reverse();
      return l;
    };
    var _getHoliday = function(args){
      var l = [];
      switch(args.length){
        case 1:
          l = _findHolidaysForward(args[0].replace(/-/g,''));
          break;
        case 3:
          l = _findHolidaysForward(args[0]+_padding(args[1])+_padding(args[2]));
          break;
      }
      return l.length<1?null:l[0];
    };
    var _getHolidays = function(args){
      var l = [];
      switch(args.length){
        case 1:
          l = _findHolidaysForward((args[0]+'').replace(/-/g,''));
          break;
        case 2:
          l = _findHolidaysForward(args[0]+_padding(args[1]));
          break;
      }
      return l;
    };
    var _getHolidaysByTarget = function(args){
      var l = [];
      switch(args.length){
        case 1:
          l = _findHolidaysBackward((args[0]+'').replace(/-/g,''));
          break;
        case 3:
          l = _findHolidaysBackward(args[0]+_padding(args[1])+_padding(args[2]));
          break;
      }
      return l;
    };
    var _fixNames = function(names){
      if(names){
        _NAMES_IN_USE = names;
      }
    };
    var _fixData = function(data){
      if(!data){
        return;
      }
      var append = [];
      while(data.length>=_SIZE){
        var segment = data.substring(0,_SIZE);
        var day = segment.substring(0,8);
        var remove = _TAG_REMOVE === segment.substring(8, 9);
        var holiday = _getHoliday([day]);
        if(!holiday){
          if (!remove) {
            append.push(segment);
          }
        }else{
          var nameIndex = -1;
          for(var i=0,j=_NAMES_IN_USE.length;i<j;i++){
            if(_NAMES_IN_USE[i]===holiday.getName()){
              nameIndex = i;
              break;
            }
          }
          if(nameIndex>-1){
            var old = day + String.fromCharCode(nameIndex + _ZERO) + (holiday.isWork() ? '0' : '1') + holiday.getTarget().replace(/-/g, '');
            _DATA_IN_USE = _DATA_IN_USE.replace(new RegExp(old, 'g'), remove ? '' : segment);
          }
        }
        data = data.substring(_SIZE);
      }
      if(append.length>0){
        _DATA_IN_USE += append.join('');
      }
    };
    var _fix = function(args){
      switch(args.length){
        case 1:
          _fixData(args[0]);
          break;
        case 2:
          _fixNames(args[0]);
          _fixData(args[1]);
          break;
      }
    };
    return {
      NAMES:_NAMES,
      getHoliday:function(){return _getHoliday(arguments);},
      getHolidays:function(){return _getHolidays(arguments);},
      getHolidaysByTarget:function(){return _getHolidaysByTarget(arguments);},
      fix:function(){_fix(arguments);}
    };
  })(['元旦节','春节','清明节','劳动节','端午节','中秋节','国庆节','国庆中秋','抗战胜利日']);
  var NineStar = (function(){
    var _fromIndex=function(index){
      return {
        _p:{index:index},
        getNumber:function(){return NineStarUtil.NUMBER[this._p.index];},
        getColor:function(){return NineStarUtil.COLOR[this._p.index];},
        getWuXing:function(){return NineStarUtil.WU_XING[this._p.index];},
        getPosition:function(){return NineStarUtil.POSITION[this._p.index];},
        getPositionDesc:function(){return LunarUtil.POSITION_DESC[this.getPosition()];},
        getNameInXuanKong:function(){return NineStar.NAME_XUAN_KONG[this._p.index];},
        getNameInBeiDou:function(){return NineStar.NAME_BEI_DOU[this._p.index];},
        getNameInQiMen:function(){return NineStar.NAME_QI_MEN[this._p.index];},
        getNameInTaiYi:function(){return NineStar.NAME_TAI_YI[this._p.index];},
        getLuckInQiMen:function(){return NineStar.LUCK_QI_MEN[this._p.index];},
        getLuckInXuanKong:function(){return NineStarUtil.LUCK_XUAN_KONG[this._p.index];},
        getYinYangInQiMen:function(){return NineStarUtil.YIN_YANG_QI_MEN[this._p.index];},
        getTypeInTaiYi:function(){return NineStar.TYPE_TAI_YI[this._p.index];},
        getBaMenInQiMen:function(){return NineStar.BA_MEN_QI_MEN[this._p.index];},
        getSongInTaiYi:function(){return NineStar.SONG_TAI_YI[this._p.index];},
        getIndex:function(){return this._p.index;},
        toString:function(){return this.getNumber()+this.getColor()+this.getWuXing()+this.getNameInBeiDou();},
        toFullString:function(){
          var s = this.getNumber();
          s += this.getColor();
          s += this.getWuXing();
          s += ' ';
          s += this.getPosition();
          s += '(';
          s += this.getPositionDesc();
          s += ') ';
          s += this.getNameInBeiDou();
          s += ' 玄空[';
          s += this.getNameInXuanKong();
          s += ' ';
          s += this.getLuckInXuanKong();
          s += '] 奇门[';
          s += this.getNameInQiMen();
          s += ' ';
          s += this.getLuckInQiMen();
          if(this.getBaMenInQiMen().length>0) {
            s += ' ';
            s += this.getBaMenInQiMen();
            s += '门';
          }
          s += ' ';
          s += this.getYinYangInQiMen();
          s += '] 太乙[';
          s += this.getNameInTaiYi();
          s += ' ';
          s += this.getTypeInTaiYi();
          s += ']';
          return s;
        }
      };
    };
    return {
      NAME_BEI_DOU:['天枢','天璇','天玑','天权','玉衡','开阳','摇光','洞明','隐元'],
      NAME_XUAN_KONG:['贪狼','巨门','禄存','文曲','廉贞','武曲','破军','左辅','右弼'],
      NAME_QI_MEN:['天蓬','天芮','天冲','天辅','天禽','天心','天柱','天任','天英'],
      BA_MEN_QI_MEN:['休','死','伤','杜','','开','惊','生','景'],
      NAME_TAI_YI:['太乙','摄提','轩辕','招摇','天符','青龙','咸池','太阴','天乙'],
      TYPE_TAI_YI:['吉神','凶神','安神','安神','凶神','吉神','凶神','吉神','吉神'],
      SONG_TAI_YI:['门中太乙明，星官号贪狼，赌彩财喜旺，婚姻大吉昌，出入无阻挡，参谒见贤良，此行三五里，黑衣别阴阳。','门前见摄提，百事必忧疑，相生犹自可，相克祸必临，死门并相会，老妇哭悲啼，求谋并吉事，尽皆不相宜，只可藏隐遁，若动伤身疾。','出入会轩辕，凡事必缠牵，相生全不美，相克更忧煎，远行多不利，博彩尽输钱，九天玄女法，句句不虚言。','招摇号木星，当之事莫行，相克行人阻，阴人口舌迎，梦寐多惊惧，屋响斧自鸣，阴阳消息理，万法弗违情。','五鬼为天符，当门阴女谋，相克无好事，行路阻中途，走失难寻觅，道逢有尼姑，此星当门值，万事有灾除。','神光跃青龙，财气喜重重，投入有酒食，赌彩最兴隆，更逢相生旺，休言克破凶，见贵安营寨，万事总吉同。','吾将为咸池，当之尽不宜，出入多不利，相克有灾情，赌彩全输尽，求财空手回，仙人真妙语，愚人莫与知，动用虚惊退，反复逆风吹。','坐临太阴星，百祸不相侵，求谋悉成就，知交有觅寻，回风归来路，恐有殃伏起，密语中记取，慎乎莫轻行。','迎来天乙星，相逢百事兴，运用和合庆，茶酒喜相迎，求谋并嫁娶，好合有天成，祸福如神验，吉凶甚分明。'],
      LUCK_QI_MEN:['大凶','大凶','小吉','大吉','大吉','大吉','小凶','小吉','小凶'],
      fromIndex:function(index){return _fromIndex(index);}
    };
  })();
  var EightChar = (function(){
    var _fromLunar=function(lunar){
      return {
        _p:{sect:2,lunar:lunar},
        setSect:function(sect){
          sect *= 1;
          this._p.sect=(1===sect)?1:2;
        },
        getSect:function(){return this._p.sect;},
        getDayGanIndex:function(){return 2===this._p.sect?this._p.lunar.getDayGanIndexExact2():this._p.lunar.getDayGanIndexExact();},
        getDayZhiIndex:function(){return 2===this._p.sect?this._p.lunar.getDayZhiIndexExact2():this._p.lunar.getDayZhiIndexExact();},
        getYear:function(){return this._p.lunar.getYearInGanZhiExact();},
        getYearGan:function(){return this._p.lunar.getYearGanExact();},
        getYearZhi:function(){return this._p.lunar.getYearZhiExact();},
        getYearHideGan:function(){return LunarUtil.ZHI_HIDE_GAN[this.getYearZhi()];},
        getYearWuXing:function(){return LunarUtil.WU_XING_GAN[this.getYearGan()]+LunarUtil.WU_XING_ZHI[this.getYearZhi()];},
        getYearNaYin:function(){return LunarUtil.NAYIN[this.getYear()];},
        getYearShiShenGan:function(){return LunarUtil.SHI_SHEN[this.getDayGan()+this.getYearGan()];},
        getYearShiShenZhi:function(){
          var dayGan = this.getDayGan();
          var hideGan = LunarUtil.ZHI_HIDE_GAN[this.getYearZhi()];
          var l = [];
          for(var i=0,j=hideGan.length;i<j;i++){
            l.push(LunarUtil.SHI_SHEN[dayGan+hideGan[i]]);
          }
          return l;
        },
        _getDiShi:function(zhiIndex){
          var offset = LunarUtil.CHANG_SHENG_OFFSET[this.getDayGan()];
          var index = offset + (this.getDayGanIndex()%2===0?zhiIndex:-zhiIndex);
          if(index>=12){
            index -= 12;
          }
          if(index<0){
            index += 12;
          }
          return LunarUtil.CHANG_SHENG[index];
        },
        getYearDiShi:function(){return this._getDiShi(this._p.lunar.getYearZhiIndexExact());},
        getYearXun:function(){return this._p.lunar.getYearXunExact()},
        getYearXunKong:function(){return this._p.lunar.getYearXunKongExact()},
        getMonth:function(){return this._p.lunar.getMonthInGanZhiExact();},
        getMonthGan:function(){return this._p.lunar.getMonthGanExact();},
        getMonthZhi:function(){return this._p.lunar.getMonthZhiExact();},
        getMonthHideGan:function(){return LunarUtil.ZHI_HIDE_GAN[this.getMonthZhi()];},
        getMonthWuXing:function(){return LunarUtil.WU_XING_GAN[this.getMonthGan()]+LunarUtil.WU_XING_ZHI[this.getMonthZhi()];},
        getMonthNaYin:function(){return LunarUtil.NAYIN[this.getMonth()];},
        getMonthShiShenGan:function(){return LunarUtil.SHI_SHEN[this.getDayGan()+this.getMonthGan()];},
        getMonthShiShenZhi:function(){
          var dayGan = this.getDayGan();
          var hideGan = LunarUtil.ZHI_HIDE_GAN[this.getMonthZhi()];
          var l = [];
          for(var i=0,j=hideGan.length;i<j;i++){
            l.push(LunarUtil.SHI_SHEN[dayGan+hideGan[i]]);
          }
          return l;
        },
        getMonthDiShi:function(){return this._getDiShi(this._p.lunar.getMonthZhiIndexExact());},
        getMonthXun:function(){return this._p.lunar.getMonthXunExact()},
        getMonthXunKong:function(){return this._p.lunar.getMonthXunKongExact()},
        getDay:function(){return 2===this._p.sect?this._p.lunar.getDayInGanZhiExact2():this._p.lunar.getDayInGanZhiExact();},
        getDayGan:function(){return 2===this._p.sect?this._p.lunar.getDayGanExact2():this._p.lunar.getDayGanExact();},
        getDayZhi:function(){return 2===this._p.sect?this._p.lunar.getDayZhiExact2():this._p.lunar.getDayZhiExact();},
        getDayHideGan:function(){return LunarUtil.ZHI_HIDE_GAN[this.getDayZhi()];},
        getDayWuXing:function(){return LunarUtil.WU_XING_GAN[this.getDayGan()]+LunarUtil.WU_XING_ZHI[this.getDayZhi()];},
        getDayNaYin:function(){return LunarUtil.NAYIN[this.getDay()];},
        getDayShiShenGan:function(){return '日主';},
        getDayShiShenZhi:function(){
          var dayGan = this.getDayGan();
          var hideGan = LunarUtil.ZHI_HIDE_GAN[this.getDayZhi()];
          var l = [];
          for(var i=0,j=hideGan.length;i<j;i++){
            l.push(LunarUtil.SHI_SHEN[dayGan+hideGan[i]]);
          }
          return l;
        },
        getDayDiShi:function(){return this._getDiShi(this.getDayZhiIndex());},
        getDayXun:function(){return 2===this._p.sect?this._p.lunar.getDayXunExact2():this._p.lunar.getDayXunExact()},
        getDayXunKong:function(){return 2===this._p.sect?this._p.lunar.getDayXunKongExact2():this._p.lunar.getDayXunKongExact()},
        getTime:function(){return this._p.lunar.getTimeInGanZhi();},
        getTimeGan:function(){return this._p.lunar.getTimeGan();},
        getTimeZhi:function(){return this._p.lunar.getTimeZhi();},
        getTimeHideGan:function(){return LunarUtil.ZHI_HIDE_GAN[this.getTimeZhi()];},
        getTimeWuXing:function(){return LunarUtil.WU_XING_GAN[this.getTimeGan()]+LunarUtil.WU_XING_ZHI[this.getTimeZhi()];},
        getTimeNaYin:function(){return LunarUtil.NAYIN[this.getTime()];},
        getTimeShiShenGan:function(){return LunarUtil.SHI_SHEN[this.getDayGan()+this.getTimeGan()];},
        getTimeShiShenZhi:function(){
          var dayGan = this.getDayGan();
          var hideGan = LunarUtil.ZHI_HIDE_GAN[this.getTimeZhi()];
          var l = [];
          for(var i=0,j=hideGan.length;i<j;i++){
            l.push(LunarUtil.SHI_SHEN[dayGan+hideGan[i]]);
          }
          return l;
        },
        getTimeDiShi:function(){return this._getDiShi(this._p.lunar.getTimeZhiIndex());},
        getTimeXun:function(){return this._p.lunar.getTimeXun();},
        getTimeXunKong:function(){return this._p.lunar.getTimeXunKong();},
        getTaiYuan:function(){
          var ganIndex = this._p.lunar.getMonthGanIndexExact() + 1;
          if(ganIndex>=10){
            ganIndex -= 10;
          }
          var zhiIndex = this._p.lunar.getMonthZhiIndexExact() + 3;
          if(zhiIndex>=12){
            zhiIndex -= 12;
          }
          return LunarUtil.GAN[ganIndex+1]+LunarUtil.ZHI[zhiIndex+1];
        },
        getTaiYuanNaYin:function(){return LunarUtil.NAYIN[this.getTaiYuan()];},
        getTaiXi:function(){
          var lunar = this._p.lunar;
          var ganIndex = (2 === this._p.sect) ? lunar.getDayGanIndexExact2() : lunar.getDayGanIndexExact();
          var zhiIndex = (2 === this._p.sect) ? lunar.getDayZhiIndexExact2() : lunar.getDayZhiIndexExact();
          return LunarUtil.HE_GAN_5[ganIndex]+LunarUtil.HE_ZHI_6[zhiIndex];
        },
        getTaiXiNaYin:function(){return LunarUtil.NAYIN[this.getTaiXi()];},
        getMingGong:function(){
          var monthZhiIndex = LunarUtil.index(this.getMonthZhi(), LunarUtil.MONTH_ZHI, 0);
          var timeZhiIndex = LunarUtil.index(this.getTimeZhi(), LunarUtil.MONTH_ZHI, 0);
          var offset = monthZhiIndex + timeZhiIndex;
          offset = (offset >= 14 ? 26 : 14) - offset;
          var ganIndex = (this._p.lunar.getYearGanIndexExact() + 1) * 2 + offset;
          while (ganIndex > 10) {
            ganIndex -= 10;
          }
          return LunarUtil.GAN[ganIndex] + LunarUtil.MONTH_ZHI[offset];
        },
        getMingGongNaYin:function(){return LunarUtil.NAYIN[this.getMingGong()];},
        getShenGong:function(){
          var monthZhiIndex = LunarUtil.index(this.getMonthZhi(), LunarUtil.MONTH_ZHI, 0);
          var timeZhiIndex = LunarUtil.index(this.getTimeZhi(), LunarUtil.ZHI, 0);
          var offset = monthZhiIndex + timeZhiIndex;
          if (offset > 12) {
            offset -= 12;
          }
          var ganIndex = (this._p.lunar.getYearGanIndexExact() + 1) * 2 + offset;
          while (ganIndex > 10) {
            ganIndex -= 10;
          }
          return LunarUtil.GAN[ganIndex] + LunarUtil.MONTH_ZHI[offset];
        },
        getShenGongNaYin:function(){return LunarUtil.NAYIN[this.getShenGong()];},
        getLunar:function(){return this._p.lunar;},
        getYun:function(gender, sect){
          sect *= 1;
          sect = (2 === sect) ? sect : 1;
          var lunar = this.getLunar();
          var yang = 0 === lunar.getYearGanIndexExact() % 2;
          var man = 1 === gender;
          var forward = (yang && man) || (!yang && !man);
          var start = (function(){
            var prev = lunar.getPrevJie();
            var next = lunar.getNextJie();
            var current = lunar.getSolar();
            var start = forward ? current : prev.getSolar();
            var end = forward ? next.getSolar() : current;

            var year;
            var month;
            var day;
            var hour = 0;

            if (2 === sect) {
              var minutes = end.subtractMinute(start);
              year = Math.floor(minutes / 4320);
              minutes -= year * 4320;
              month = Math.floor(minutes / 360);
              minutes -= month * 360;
              day = Math.floor(minutes / 12);
              minutes -= day * 12;
              hour = minutes * 2;
            } else {
              var endTimeZhiIndex = (end.getHour() === 23) ? 11 : LunarUtil.getTimeZhiIndex(end.toYmdHms().substring(11, 16));
              var startTimeZhiIndex = (start.getHour() === 23) ? 11 : LunarUtil.getTimeZhiIndex(start.toYmdHms().substring(11, 16));
              // 时辰差
              var hourDiff = endTimeZhiIndex - startTimeZhiIndex;
              // 天数差
              var dayDiff = end.subtract(start);
              if (hourDiff < 0) {
                hourDiff += 12;
                dayDiff--;
              }
              var monthDiff = Math.floor(hourDiff * 10 / 30);
              month = dayDiff * 4 + monthDiff;
              day = hourDiff * 10 - monthDiff * 30;
              year = Math.floor(month / 12);
              month = month - year * 12;
            }

            return {
              year: year,
              month: month,
              day: day,
              hour: hour
            };
          })();
          var buildLiuYue = function(liuNian, index){
            return {
              _p: {
                index: index,
                liuNian: liuNian
              },
              getIndex:function(){return this._p.index;},
              getMonthInChinese:function(){return LunarUtil.MONTH[this._p.index + 1];},
              getGanZhi:function(){
                var yearGanIndex = LunarUtil.find(this._p.liuNian.getGanZhi(), LunarUtil.GAN).index - 1;
                var offset = [2, 4, 6, 8, 0][yearGanIndex % 5];
                var gan = LunarUtil.GAN[(this._p.index + offset) % 10 + 1];
                var zhi = LunarUtil.ZHI[(this._p.index + LunarUtil.BASE_MONTH_ZHI_INDEX) % 12 + 1];
                return gan + zhi;
              },
              getXun:function(){return LunarUtil.getXun(this.getGanZhi());},
              getXunKong:function(){return LunarUtil.getXunKong(this.getGanZhi());}
            };
          };
          var buildLiuNian = function(daYun, index){
            return {
              _p: {
                year: daYun.getStartYear() + index,
                age: daYun.getStartAge() + index,
                index: index,
                daYun: daYun,
                lunar: daYun.getLunar()
              },
              getYear: function(){return this._p.year;},
              getAge: function(){return this._p.age;},
              getIndex: function(){return this._p.index;},
              getLunar: function(){return this._p.lunar;},
              getGanZhi: function(){
                var offset = LunarUtil.getJiaZiIndex(this._p.lunar.getJieQiTable()[I18n.getMessage('jq.liChun')].getLunar().getYearInGanZhiExact()) + this._p.index;
                if (this._p.daYun.getIndex() > 0) {
                  offset += this._p.daYun.getStartAge() - 1;
                }
                offset %= LunarUtil.JIA_ZI.length;
                return LunarUtil.JIA_ZI[offset];
              },
              getXun:function(){return LunarUtil.getXun(this.getGanZhi());},
              getXunKong:function(){return LunarUtil.getXunKong(this.getGanZhi());},
              getLiuYue: function(){
                var l = [];
                for (var i = 0; i < 12; i++) {
                  l.push(buildLiuYue(this,i));
                }
                return l;
              }
            };
          };
          var buildXiaoYun = function(daYun, index, forward){
            return {
              _p: {
                year: daYun.getStartYear() + index,
                age: daYun.getStartAge() + index,
                index: index,
                daYun: daYun,
                forward: forward,
                lunar: daYun.getLunar()
              },
              getYear: function(){return this._p.year;},
              getAge: function(){return this._p.age;},
              getIndex: function(){return this._p.index;},
              getGanZhi: function(){
                var offset = LunarUtil.getJiaZiIndex(this._p.lunar.getTimeInGanZhi());
                var add = this._p.index + 1;
                if (this._p.daYun.getIndex() > 0) {
                  add += this._p.daYun.getStartAge() - 1;
                }
                offset += this._p.forward ? add : -add;
                var size = LunarUtil.JIA_ZI.length;
                while (offset < 0) {
                  offset += size;
                }
                offset %= size;
                return LunarUtil.JIA_ZI[offset];
              },
              getXun:function(){return LunarUtil.getXun(this.getGanZhi());},
              getXunKong:function(){return LunarUtil.getXunKong(this.getGanZhi());}
            };
          };
          var buildDaYun = function(yun, index){
            var birthYear = yun.getLunar().getSolar().getYear();
            var year = yun.getStartSolar().getYear();
            var startYear;
            var startAge;
            var endYear;
            var endAge;
            if (index < 1) {
              startYear = birthYear;
              startAge = 1;
              endYear = year - 1;
              endAge = year - birthYear;
            } else {
              var add = (index - 1) * 10;
              startYear = year + add;
              startAge = startYear - birthYear + 1;
              endYear = startYear + 9;
              endAge = startAge + 9;
            }
            return {
              _p: {
                startYear: startYear,
                endYear: endYear,
                startAge: startAge,
                endAge: endAge,
                index: index,
                yun: yun,
                lunar: yun.getLunar()
              },
              getStartYear: function(){return this._p.startYear;},
              getEndYear: function(){return this._p.endYear;},
              getStartAge: function(){return this._p.startAge;},
              getEndAge: function(){return this._p.endAge;},
              getIndex: function(){return this._p.index;},
              getLunar: function(){return this._p.lunar;},
              getGanZhi: function(){
                if (this._p.index < 1) {
                  return '';
                }
                var offset = LunarUtil.getJiaZiIndex(this._p.lunar.getMonthInGanZhiExact());
                offset += this._p.yun.isForward() ? this._p.index : -this._p.index;
                var size = LunarUtil.JIA_ZI.length;
                if (offset >= size) {
                  offset -= size;
                }
                if (offset < 0) {
                  offset += size;
                }
                return LunarUtil.JIA_ZI[offset];
              },
              getXun:function(){return LunarUtil.getXun(this.getGanZhi());},
              getXunKong:function(){return LunarUtil.getXunKong(this.getGanZhi());},
              getLiuNian: function(n){
                if (!n) {
                  n = 10;
                }
                if (this._p.index < 1) {
                  n = this._p.endYear-this._p.startYear+1;
                }
                var l = [];
                for (var i = 0; i < n; i++) {
                  l.push(buildLiuNian(this,i));
                }
                return l;
              },
              getXiaoYun: function(n){
                if (!n) {
                  n = 10;
                }
                if (this._p.index < 1) {
                  n = this._p.endYear-this._p.startYear+1;
                }
                var l = [];
                for (var i = 0; i < n; i++) {
                  l.push(buildXiaoYun(this,i,this._p.yun.isForward()));
                }
                return l;
              }
            };
          };
          return {
            _p: {
              gender: gender,
              startYear: start.year,
              startMonth: start.month,
              startDay: start.day,
              startHour: start.hour,
              forward: forward,
              lunar: lunar
            },
            getGender: function(){return this._p.gender;},
            getStartYear: function(){return this._p.startYear;},
            getStartMonth: function(){return this._p.startMonth;},
            getStartDay: function(){return this._p.startDay;},
            getStartHour: function(){return this._p.startHour;},
            isForward: function(){return this._p.forward;},
            getLunar: function(){return this._p.lunar;},
            getStartSolar: function(){
              var solar = this._p.lunar.getSolar();
              solar = solar.nextYear(this._p.startYear);
              solar = solar.nextMonth(this._p.startMonth);
              solar = solar.next(this._p.startDay);
              return solar.nextHour(this._p.startHour);
            },
            getDaYun: function(n){
              if (!n) {
                n = 10;
              }
              var l = [];
              for (var i = 0; i < n; i++) {
                l.push(buildDaYun(this,i));
              }
              return l;
            }
          };
        },
        toString:function(){return this.getYear()+' '+this.getMonth()+' '+this.getDay()+' '+this.getTime();}
      };
    };
    return {
      fromLunar:function(lunar){return _fromLunar(lunar);}
    };
  })();
  var LunarTime = (function(){
    var _fromYmdHms=function(lunarYear,lunarMonth,lunarDay,hour,minute,second){
      var lunar=Lunar.fromYmdHms(lunarYear,lunarMonth,lunarDay,hour,minute,second);
      var zhiIndex=LunarUtil.getTimeZhiIndex([(hour<10?'0':'')+hour,(minute<10?'0':'')+minute].join(':'));
      var ganIndex = (lunar.getDayGanIndexExact() % 5 * 2 + zhiIndex) % 10;
      return {
        _p:{
          ganIndex:ganIndex,
          zhiIndex:zhiIndex,
          lunar:lunar
        },
        getGanIndex:function(){return this._p.ganIndex;},
        getZhiIndex:function(){return this._p.zhiIndex;},
        getGan:function(){return LunarUtil.GAN[this._p.ganIndex+1];},
        getZhi:function(){return LunarUtil.ZHI[this._p.zhiIndex+1];},
        getGanZhi:function(){return this.getGan()+this.getZhi();},
        getShengXiao:function(){return LunarUtil.SHENGXIAO[this._p.zhiIndex+1];},
        getPositionXi:function(){return LunarUtil.POSITION_XI[this._p.ganIndex + 1];},
        getPositionXiDesc:function(){return LunarUtil.POSITION_DESC[this.getPositionXi()];},
        getPositionYangGui:function(){return LunarUtil.POSITION_YANG_GUI[this._p.ganIndex + 1];},
        getPositionYangGuiDesc:function(){return LunarUtil.POSITION_DESC[this.getPositionYangGui()];},
        getPositionYinGui:function(){return LunarUtil.POSITION_YIN_GUI[this._p.ganIndex + 1];},
        getPositionYinGuiDesc:function(){return LunarUtil.POSITION_DESC[this.getPositionYinGui()];},
        getPositionFu:function(sect){return (1===sect?LunarUtil.POSITION_FU:LunarUtil.POSITION_FU_2)[this._p.ganIndex + 1];},
        getPositionFuDesc:function(sect){return LunarUtil.POSITION_DESC[this.getPositionFu(sect)];},
        getPositionCai:function(){return LunarUtil.POSITION_CAI[this._p.ganIndex + 1];},
        getPositionCaiDesc:function(){return LunarUtil.POSITION_DESC[this.getPositionCai()];},
        getNaYin:function(){return LunarUtil.NAYIN[this.getGanZhi()];},
        getTianShen:function(){
          return LunarUtil.TIAN_SHEN[(this._p.zhiIndex + LunarUtil.ZHI_TIAN_SHEN_OFFSET[this._p.lunar.getDayZhiExact()]) % 12 + 1];
        },
        getTianShenType:function(){return LunarUtil.TIAN_SHEN_TYPE[this.getTianShen()];},
        getTianShenLuck:function(){return LunarUtil.TIAN_SHEN_TYPE_LUCK[this.getTianShenType()];},
        getChong:function(){return LunarUtil.CHONG[this._p.zhiIndex];},
        getSha:function(){return LunarUtil.SHA[this.getZhi()];},
        getChongShengXiao:function(){
          var chong = this.getChong();
          for (var i = 0, j = LunarUtil.ZHI.length; i < j; i++) {
            if (LunarUtil.ZHI[i]===chong) {
              return LunarUtil.SHENGXIAO[i];
            }
          }
          return '';
        },
        getChongDesc:function(){return '(' + this.getChongGan() + this.getChong() + ')' + this.getChongShengXiao();},
        getChongGan:function(){return LunarUtil.CHONG_GAN[this._p.ganIndex];},
        getChongGanTie:function(){return LunarUtil.CHONG_GAN_TIE[this._p.ganIndex];},
        getYi:function(){return LunarUtil.getTimeYi(this._p.lunar.getDayInGanZhiExact(), this.getGanZhi());},
        getJi:function(){return LunarUtil.getTimeJi(this._p.lunar.getDayInGanZhiExact(), this.getGanZhi());},
        getNineStar:function(){
          var solarYmd = this._p.lunar.getSolar().toYmd();
          var jieQi = this._p.lunar.getJieQiTable();
          var asc = false;
          if (solarYmd>=jieQi[I18n.getMessage('jq.dongZhi')].toYmd() && solarYmd<jieQi[I18n.getMessage('jq.xiaZhi')].toYmd()) {
            asc = true;
          }
          var offset = asc ? [0, 3, 6] : [8, 5, 2];
          var start = offset[this._p.lunar.getDayZhiIndex() % 3];
          var index = asc ? (start + this._p.zhiIndex) : (start + 9 - this._p.zhiIndex);
          return NineStar.fromIndex(index % 9);
        },
        getXun:function(){return LunarUtil.getXun(this.getGanZhi());},
        getXunKong:function(){return LunarUtil.getXunKong(this.getGanZhi());},
        getMinHm:function(){
          var hour = this._p.lunar.getHour();
          if(hour <1){
            return '00:00';
          }else if(hour > 22){
            return '23:00';
          }
          if(hour%2===0){
            hour-=1;
          }
          return (hour<10?'0':'')+hour+':00';
        },
        getMaxHm:function(){
          var hour = this._p.lunar.getHour();
          if (hour <1){
            return '00:59';
          } else if (hour > 22) {
            return '23:59';
          }
          if(hour%2!==0){
            hour+=1;
          }
          return (hour<10?'0':'')+hour+':59';
        },
        toString:function(){return this.getGanZhi();}
      };
    };
    return {
      fromYmdHms:function(lunarYear,lunarMonth,lunarDay,hour,minute,second){return _fromYmdHms(lunarYear,lunarMonth,lunarDay,hour,minute,second);}
    };
  })();
  var FotoUtil = (function(){
    var XIU_OFFSET = [11, 13, 15, 17, 19, 21, 24, 0, 2, 4, 7, 9];
    var _f=function(name,result,everyMonth,remark){
      return {
        _p:{
          name:name,
          result:result?result:'',
          everyMonth:!!everyMonth,
          remark:remark?remark:''
        },
        getName:function(){return this._p.name;},
        getResult:function(){return this._p.result;},
        isEveryMonth:function(){return this._p.everyMonth;},
        getRemark:function(){return this._p.remark;},
        toString:function(){return this._p.name;},
        toFullString:function(){
          var l = [this._p.name];
          if(this._p.result) {
            l.push(this._p.result);
          }
          if(this._p.remark) {
            l.push(this._p.remark);
          }
          return l.join(' ');
        }
      };
    };
    var _getXiu=function(m,d){
      return FotoUtil.XIU_27[(XIU_OFFSET[Math.abs(m)-1] + d - 1) % FotoUtil.XIU_27.length];
    };
    var dj='犯者夺纪';
    var js='犯者减寿';
    var ss='犯者损寿';
    var xl='犯者削禄夺纪';
    var jw='犯者三年内夫妇俱亡';
    var _y=_f('杨公忌');
    var _t=_f('四天王巡行', '', true);
    var _d=_f('斗降', dj, true);
    var _s=_f('月朔', dj, true);
    var _w=_f('月望', dj, true);
    var _h=_f('月晦', js, true);
    var _l=_f('雷斋日', js, true);
    var _j=_f('九毒日', '犯者夭亡，奇祸不测');
    var _r=_f('人神在阴', '犯者得病', true, '宜先一日即戒');
    var _m=_f('司命奏事', js, true, '如月小，即戒廿九');
    var _hh=_f('月晦', js, true, '如月小，即戒廿九');
    return {
      XIU_27:[
        '{xx.jiao}',
        '{xx.kang}',
        '{xx.di}',
        '{xx.fang}',
        '{xx.xin}',
        '{xx.tail}',
        '{xx.ji}',
        '{xx.dou}',
        '{xx.nv}',
        '{xx.xu}',
        '{xx.wei}',
        '{xx.shi}',
        '{xx.qiang}',
        '{xx.kui}',
        '{xx.lou}',
        '{xx.vei}',
        '{xx.mao}',
        '{xx.bi}',
        '{xx.zi}',
        '{xx.can}',
        '{xx.jing}',
        '{xx.gui}',
        '{xx.liu}',
        '{xx.xing}',
        '{xx.zhang}',
        '{xx.yi}',
        '{xx.zhen}'
      ],
      DAY_ZHAI_GUAN_YIN:['1-8','2-7','2-9','2-19','3-3','3-6','3-13','4-22','5-3','5-17','6-16','6-18','6-19','6-23','7-13','8-16','9-19','9-23','10-2','11-19','11-24','12-25'],
      FESTIVAL:{
        '1-1': [_f('天腊，玉帝校世人神气禄命', xl), _s],
        '1-3': [_f('万神都会', dj), _d],
        '1-5': [_f('五虚忌')],
        '1-6': [_f('六耗忌'), _l],
        '1-7': [_f('上会日', ss)],
        '1-8': [_f('五殿阎罗天子诞', dj), _t],
        '1-9': [_f('玉皇上帝诞', dj)],
        '1-13': [_y],
        '1-14': [_f('三元降', js), _t],
        '1-15': [_f('三元降', js), _f('上元神会', dj), _w, _t],
        '1-16': [_f('三元降', js)],
        '1-19': [_f('长春真人诞')],
        '1-23': [_f('三尸神奏事'), _t],
        '1-25': [_h, _f('天地仓开日', '犯者损寿，子带疾')],
        '1-27': [_d],
        '1-28': [_r],
        '1-29': [_t],
        '1-30': [_hh, _m, _t],
        '2-1': [_f('一殿秦广王诞', dj), _s],
        '2-2': [_f('万神都会', dj), _f('福德土地正神诞', '犯者得祸')],
        '2-3': [_f('文昌帝君诞', xl), _d],
        '2-6': [_f('东华帝君诞'), _l],
        '2-8': [_f('释迦牟尼佛出家', dj), _f('三殿宋帝王诞', dj), _f('张大帝诞', dj), _t],
        '2-11': [_y],
        '2-14': [_t],
        '2-15': [_f('释迦牟尼佛涅槃', xl), _f('太上老君诞', xl), _f('月望', xl, true), _t],
        '2-17': [_f('东方杜将军诞')],
        '2-18': [_f('四殿五官王诞', xl), _f('至圣先师孔子讳辰', xl)],
        '2-19': [_f('观音大士诞', dj)],
        '2-21': [_f('普贤菩萨诞')],
        '2-23': [_t],
        '2-25': [_h],
        '2-27': [_d],
        '2-28': [_r],
        '2-29': [_t],
        '2-30': [_hh, _m, _t],
        '3-1': [_f('二殿楚江王诞', dj), _s],
        '3-3': [_f('玄天上帝诞', dj), _d],
        '3-6': [_l],
        '3-8': [_f('六殿卞城王诞', dj), _t],
        '3-9': [_f('牛鬼神出', '犯者产恶胎'), _y],
        '3-12': [_f('中央五道诞')],
        '3-14': [_t],
        '3-15': [_f('昊天上帝诞', dj), _f('玄坛诞', dj), _w, _t],
        '3-16': [_f('准提菩萨诞', dj)],
        '3-19': [_f('中岳大帝诞'), _f('后土娘娘诞'), _f('三茅降')],
        '3-20': [_f('天地仓开日', ss), _f('子孙娘娘诞')],
        '3-23': [_t],
        '3-25': [_h],
        '3-27': [_f('七殿泰山王诞'), _d],
        '3-28': [_r, _f('苍颉至圣先师诞', xl), _f('东岳大帝诞')],
        '3-29': [_t],
        '3-30': [_hh, _m, _t],
        '4-1': [_f('八殿都市王诞', dj), _s],
        '4-3': [_d],
        '4-4': [_f('万神善会', '犯者失瘼夭胎'), _f('文殊菩萨诞')],
        '4-6': [_l],
        '4-7': [_f('南斗、北斗、西斗同降', js), _y],
        '4-8': [_f('释迦牟尼佛诞', dj), _f('万神善会', '犯者失瘼夭胎'), _f('善恶童子降', '犯者血死'), _f('九殿平等王诞'), _t],
        '4-14': [_f('纯阳祖师诞', js), _t],
        '4-15': [_w, _f('钟离祖师诞'),  _t],
        '4-16': [_f('天地仓开日', ss)],
        '4-17': [_f('十殿转轮王诞', dj)],
        '4-18': [_f('天地仓开日', ss), _f('紫徽大帝诞', ss)],
        '4-20': [_f('眼光圣母诞')],
        '4-23': [_t],
        '4-25': [_h],
        '4-27': [_d],
        '4-28': [_r],
        '4-29': [_t],
        '4-30': [_hh, _m, _t],
        '5-1': [_f('南极长生大帝诞', dj), _s],
        '5-3': [_d],
        '5-5': [_f('地腊', xl), _f('五帝校定生人官爵', xl), _j, _y],
        '5-6': [_j, _l],
        '5-7': [_j],
        '5-8': [_f('南方五道诞'), _t],
        '5-11': [_f('天地仓开日', ss),_f('天下都城隍诞')],
        '5-12': [_f('炳灵公诞')],
        '5-13': [_f('关圣降', xl)],
        '5-14': [_f('夜子时为天地交泰', jw), _t],
        '5-15': [_w, _j, _t],
        '5-16': [_f('九毒日', jw), _f('天地元气造化万物之辰', jw)],
        '5-17': [_j],
        '5-18': [_f('张天师诞')],
        '5-22': [_f('孝娥神诞', dj)],
        '5-23': [_t],
        '5-25': [_j, _h],
        '5-26': [_j],
        '5-27': [_j, _d],
        '5-28': [_r],
        '5-29': [_t],
        '5-30': [_hh, _m, _t],
        '6-1': [_s],
        '6-3': [_f('韦驮菩萨圣诞'), _d, _y],
        '6-5': [_f('南赡部洲转大轮', ss)],
        '6-6': [_f('天地仓开日', ss), _l],
        '6-8': [_t],
        '6-10': [_f('金粟如来诞')],
        '6-14': [_t],
        '6-15': [_w, _t],
        '6-19': [_f('观世音菩萨成道', dj)],
        '6-23': [_f('南方火神诞', '犯者遭回禄'), _t],
        '6-24': [_f('雷祖诞', xl), _f('关帝诞', xl)],
        '6-25': [_h],
        '6-27': [_d],
        '6-28': [_r],
        '6-29': [_t],
        '6-30': [_hh, _m, _t],
        '7-1': [_s, _y],
        '7-3': [_d],
        '7-5': [_f('中会日', ss, false, '一作初七')],
        '7-6': [_l],
        '7-7': [_f('道德腊', xl), _f('五帝校生人善恶', xl), _f('魁星诞', xl)],
        '7-8': [_t],
        '7-10': [_f('阴毒日', '', false, '大忌')],
        '7-12': [_f('长真谭真人诞')],
        '7-13': [_f('大势至菩萨诞', js)],
        '7-14': [_f('三元降', js), _t],
        '7-15': [_w, _f('三元降', dj),_f('地官校籍', dj), _t],
        '7-16': [_f('三元降', js)],
        '7-18': [_f('西王母诞', dj)],
        '7-19': [_f('太岁诞', dj)],
        '7-22': [_f('增福财神诞', xl)],
        '7-23': [_t],
        '7-25': [_h],
        '7-27': [_d],
        '7-28': [_r],
        '7-29': [_y, _t],
        '7-30': [_f('地藏菩萨诞', dj), _hh, _m, _t],
        '8-1': [_s, _f('许真君诞')],
        '8-3': [_d, _f('北斗诞', xl), _f('司命灶君诞', '犯者遭回禄')],
        '8-5': [_f('雷声大帝诞', dj)],
        '8-6': [_l],
        '8-8': [_t],
        '8-10': [_f('北斗大帝诞')],
        '8-12': [_f('西方五道诞')],
        '8-14': [_t],
        '8-15': [_w, _f('太明朝元', '犯者暴亡', false, '宜焚香守夜'), _t],
        '8-16': [_f('天曹掠刷真君降', '犯者贫夭')],
        '8-18': [_f('天人兴福之辰', '', false, '宜斋戒，存想吉事')],
        '8-23': [_f('汉恒候张显王诞'), _t],
        '8-24': [_f('灶君夫人诞')],
        '8-25': [_h],
        '8-27': [_d, _f('至圣先师孔子诞', xl), _y],
        '8-28': [_r, _f('四天会事')],
        '8-29': [_t],
        '8-30': [_f('诸神考校', '犯者夺算'), _hh, _m, _t],
        '9-1': [_s, _f('南斗诞', xl), _f('北斗九星降世', dj, false, '此九日俱宜斋戒')],
        '9-3': [_d, _f('五瘟神诞')],
        '9-6': [_l],
        '9-8': [_t],
        '9-9': [_f('斗母诞', xl), _f('酆都大帝诞'), _f('玄天上帝飞升')],
        '9-10': [_f('斗母降', dj)],
        '9-11': [_f('宜戒')],
        '9-13': [_f('孟婆尊神诞')],
        '9-14': [_t],
        '9-15': [_w, _t],
        '9-17': [_f('金龙四大王诞', '犯者遭水厄')],
        '9-19': [_f('日宫月宫会合', js), _f('观世音菩萨诞', js)],
        '9-23': [_t],
        '9-25': [_h, _y],
        '9-27': [_d],
        '9-28': [_r],
        '9-29': [_t],
        '9-30': [_f('药师琉璃光佛诞', '犯者危疾'), _hh, _m, _t],
        '10-1': [_s, _f('民岁腊', dj), _f('四天王降', '犯者一年内死')],
        '10-3': [_d, _f('三茅诞')],
        '10-5': [_f('下会日', js), _f('达摩祖师诞', js)],
        '10-6': [_l, _f('天曹考察', dj)],
        '10-8': [_f('佛涅槃日', '', false, '大忌色欲'), _t],
        '10-10': [_f('四天王降', '犯者一年内死')],
        '10-11': [_f('宜戒')],
        '10-14': [_f('三元降', js), _t],
        '10-15': [_w, _f('三元降', dj), _f('下元水府校籍', dj), _t],
        '10-16': [_f('三元降', js), _t],
        '10-23': [_y, _t],
        '10-25': [_h],
        '10-27': [_d, _f('北极紫徽大帝降')],
        '10-28': [_r],
        '10-29': [_t],
        '10-30': [_hh, _m, _t],
        '11-1': [_s],
        '11-3': [_d],
        '11-4': [_f('至圣先师孔子诞', xl)],
        '11-6': [_f('西岳大帝诞')],
        '11-8': [_t],
        '11-11': [_f('天地仓开日', dj), _f('太乙救苦天尊诞', dj)],
        '11-14': [_t],
        '11-15': [_f('月望', '上半夜犯男死 下半夜犯女死'), _f('四天王巡行', '上半夜犯男死 下半夜犯女死')],
        '11-17': [_f('阿弥陀佛诞')],
        '11-19': [_f('太阳日宫诞', '犯者得奇祸')],
        '11-21': [_y],
        '11-23': [_f('张仙诞', '犯者绝嗣'), _t],
        '11-25': [_f('掠刷大夫降', '犯者遭大凶'), _h],
        '11-26': [_f('北方五道诞')],
        '11-27': [_d],
        '11-28': [_r],
        '11-29': [_t],
        '11-30': [_hh, _m, _t],
        '12-1': [_s],
        '12-3': [_d],
        '12-6': [_f('天地仓开日', js), _l],
        '12-7': [_f('掠刷大夫降', '犯者得恶疾')],
        '12-8': [_f('王侯腊', dj), _f('释迦如来成佛之辰'), _t, _f('初旬内戊日，亦名王侯腊', dj)],
        '12-12': [_f('太素三元君朝真')],
        '12-14': [_t],
        '12-15': [_w, _t],
        '12-16': [_f('南岳大帝诞')],
        '12-19': [_y],
        '12-20': [_f('天地交道', '犯者促寿')],
        '12-21': [_f('天猷上帝诞')],
        '12-23': [_f('五岳诞降'), _t],
        '12-24': [_f('司今朝天奏人善恶', '犯者得大祸')],
        '12-25': [_f('三清玉帝同降，考察善恶', '犯者得奇祸'), _h],
        '12-27': [_d],
        '12-28': [_r],
        '12-29': [_f('华严菩萨诞'), _t],
        '12-30': [_f('诸神下降，察访善恶', '犯者男女俱亡')]
      },
      OTHER_FESTIVAL:{
        '1-1': ['弥勒菩萨圣诞'],
        '1-6': ['定光佛圣诞'],
        '2-8': ['释迦牟尼佛出家'],
        '2-15': ['释迦牟尼佛涅槃'],
        '2-19': ['观世音菩萨圣诞'],
        '2-21': ['普贤菩萨圣诞'],
        '3-16': ['准提菩萨圣诞'],
        '4-4': ['文殊菩萨圣诞'],
        '4-8': ['释迦牟尼佛圣诞'],
        '4-15': ['佛吉祥日'],
        '4-28': ['药王菩萨圣诞'],
        '5-13': ['伽蓝菩萨圣诞'],
        '6-3': ['韦驮菩萨圣诞'],
        '6-19': ['观音菩萨成道'],
        '7-13': ['大势至菩萨圣诞'],
        '7-15': ['佛欢喜日'],
        '7-24': ['龙树菩萨圣诞'],
        '7-30': ['地藏菩萨圣诞'],
        '8-15': ['月光菩萨圣诞'],
        '8-22': ['燃灯佛圣诞'],
        '9-9': ['摩利支天菩萨圣诞'],
        '9-19': ['观世音菩萨出家'],
        '9-30': ['药师琉璃光佛圣诞'],
        '10-5': ['达摩祖师圣诞'],
        '10-20': ['文殊菩萨出家'],
        '11-17': ['阿弥陀佛圣诞'],
        '11-19': ['日光菩萨圣诞'],
        '12-8': ['释迦牟尼佛成道'],
        '12-23': ['监斋菩萨圣诞'],
        '12-29': ['华严菩萨圣诞']
      },
      getXiu:function(m,d){return _getXiu(m,d);}
    }
  })();
  var Foto = (function(){
    var _fromYmdHms=function(y,m,d,hour,minute,second){
      return _fromLunar(Lunar.fromYmdHms(y+Foto.DEAD_YEAR-1,m,d,hour,minute,second));
    };
    var _fromLunar=function(lunar){
      return {
        _p: {
          lunar: lunar
        },
        getLunar:function(){return this._p.lunar;},
        getYear:function(){
          var sy = this._p.lunar.getSolar().getYear();
          var y = sy-Foto.DEAD_YEAR;
          if(sy===this._p.lunar.getYear()){
            y++;
          }
          return y;
        },
        getMonth:function(){return this._p.lunar.getMonth();},
        getDay:function(){return this._p.lunar.getDay();},
        getYearInChinese:function(){
          var y = this.getYear()+'';
          var s = '';
          var zero = '0'.charCodeAt(0);
          for(var i=0,j=y.length;i<j;i++){
            s+=LunarUtil.NUMBER[y.charCodeAt(i)-zero];
          }
          return s;
        },
        getMonthInChinese:function(){return this._p.lunar.getMonthInChinese();},
        getDayInChinese:function(){return this._p.lunar.getDayInChinese();},
        getFestivals:function(){
          var l = FotoUtil.FESTIVAL[this.getMonth()+'-'+this.getDay()];
          return l?l:[];
        },
        getOtherFestivals:function(){
          var l=[];
          var fs=FotoUtil.OTHER_FESTIVAL[this.getMonth()+'-'+this.getDay()];
          if(fs){
            l=l.concat(fs);
          }
          return l;
        },
        isMonthZhai:function(){
          var m = this.getMonth();
          return 1===m||5===m||9===m;
        },
        isDayYangGong:function(){
          var l = this.getFestivals();
          for(var i=0,j=l.length;i<j;i++){
            if('杨公忌'===l[i].getName()){
              return true;
            }
          }
          return false;
        },
        isDayZhaiShuoWang:function(){
          var d = this.getDay();
          return 1===d||15===d;
        },
        isDayZhaiSix:function(){
          var d = this.getDay();
          if(8===d||14===d||15===d||23===d||29===d||30===d){
            return true;
          }else if(28===d){
            var m = LunarMonth.fromYm(this._p.lunar.getYear(), this.getMonth());
            if(30!==m.getDayCount()){
              return true;
            }
          }
          return false;
        },
        isDayZhaiTen:function() {
          var d = this.getDay();
          return 1===d||8===d||14===d||15===d||18===d||23===d||24===d||28===d||29===d||30===d;
        },
        isDayZhaiGuanYin:function() {
          var k = this.getMonth()+'-'+this.getDay();
          for(var i=0,j=FotoUtil.DAY_ZHAI_GUAN_YIN.length;i<j;i++){
            if(k===FotoUtil.DAY_ZHAI_GUAN_YIN[i]){
              return true;
            }
          }
          return false;
        },
        getXiu:function(){
          return FotoUtil.getXiu(this.getMonth(), this.getDay());
        },
        getXiuLuck:function(){
          return LunarUtil.XIU_LUCK[this.getXiu()];
        },
        getXiuSong:function(){
          return LunarUtil.XIU_SONG[this.getXiu()];
        },
        getZheng:function(){
          return LunarUtil.ZHENG[this.getXiu()];
        },
        getAnimal:function(){
          return LunarUtil.ANIMAL[this.getXiu()];
        },
        getGong:function(){
          return LunarUtil.GONG[this.getXiu()];
        },
        getShou:function(){
          return LunarUtil.SHOU[this.getGong()];
        },
        toString:function(){
          return this.getYearInChinese()+'年'+this.getMonthInChinese()+'月'+this.getDayInChinese();
        },
        toFullString:function(){
          var s = this.toString();
          var fs = this.getFestivals();
          for(var i=0,j=fs.length;i<j;i++){
            s += ' ('+fs[i]+')';
          }
          return s;
        }
      };
    };
    return {
      DEAD_YEAR:-543,
      fromYmdHms:function(y,m,d,hour,minute,second){return _fromYmdHms(y,m,d,hour,minute,second);},
      fromYmd:function(y,m,d){return _fromYmdHms(y,m,d,0,0,0);},
      fromLunar:function(lunar){return _fromLunar(lunar);}
    };
  })();
  var TaoFestival = (function(){
    var _f=function(name,remark){
      return {
        _p:{
          name:name,
          remark:remark?remark:''
        },
        getName:function(){return this._p.name;},
        getRemark:function(){return this._p.remark;},
        toString:function(){return this._p.name;},
        toFullString:function(){
          var l = [this._p.name];
          if(this._p.remark) {
            l.push('['+this._p.remark+']');
          }
          return l.join('');
        }
      };
    };
    return {
      create:function(name,remark){return _f(name,remark);}
    };
  })();
  var TaoUtil = (function(){
    var _f = TaoFestival.create;
    return {
      SAN_HUI:['1-7','7-7','10-15'],
      SAN_YUAN:['1-15','7-15','10-15'],
      WU_LA:['1-1','5-5','7-7','10-1','12-8'],
      AN_WU:['{dz.wei}', '{dz.xu}', '{dz.chen}', '{dz.yin}', '{dz.wu}', '{dz.zi}', '{dz.you}', '{dz.shen}', '{dz.si}', '{dz.hai}', '{dz.mao}', '{dz.chou}'],
      BA_HUI:{
        '{jz.bingWu}':'天会',
        '{jz.renWu}':'地会',
        '{jz.renZi}':'人会',
        '{jz.gengWu}':'日会',
        '{jz.gengShen}':'月会',
        '{jz.xinYou}':'星辰会',
        '{jz.jiaChen}':'五行会',
        '{jz.jiaXu}':'四时会'
      },
      BA_JIE:{
        '{jq.liChun}':'东北方度仙上圣天尊同梵炁始青天君下降',
        '{jq.chunFen}':'东方玉宝星上天尊同青帝九炁天君下降',
        '{jq.liXia}':'东南方好生度命天尊同梵炁始丹天君下降',
        '{jq.xiaZhi}':'南方玄真万福天尊同赤帝三炁天君下降',
        '{jq.liQiu}':'西南方太灵虚皇天尊同梵炁始素天君下降',
        '{jq.qiuFen}':'西方太妙至极天尊同白帝七炁天君下降',
        '{jq.liDong}':'西北方无量太华天尊同梵炁始玄天君下降',
        '{jq.dongZhi}':'北方玄上玉宸天尊同黑帝五炁天君下降'
      },
      FESTIVAL: {
        '1-1': [_f('天腊之辰', '天腊，此日五帝会于东方九炁青天')],
        '1-3': [_f('郝真人圣诞'), _f('孙真人圣诞')],
        '1-5': [_f('孙祖清静元君诞')],
        '1-7': [_f('举迁赏会', '此日上元赐福，天官同地水二官考校罪福')],
        '1-9': [_f('玉皇上帝圣诞')],
        '1-13': [_f('关圣帝君飞升')],
        '1-15': [_f('上元天官圣诞'), _f('老祖天师圣诞')],
        '1-19': [_f('长春邱真人(邱处机)圣诞')],
        '1-28': [_f('许真君(许逊天师)圣诞')],
        '2-1': [_f('勾陈天皇大帝圣诞'), _f('长春刘真人(刘渊然)圣诞')],
        '2-2': [_f('土地正神诞'), _f('姜太公圣诞')],
        '2-3': [_f('文昌梓潼帝君圣诞')],
        '2-6': [_f('东华帝君圣诞')],
        '2-13': [_f('度人无量葛真君圣诞')],
        '2-15': [_f('太清道德天尊(太上老君)圣诞')],
        '2-19': [_f('慈航真人圣诞')],
        '3-1': [_f('谭祖(谭处端)长真真人圣诞')],
        '3-3': [_f('玄天上帝圣诞')],
        '3-6': [_f('眼光娘娘圣诞')],
        '3-15': [_f('天师张大真人圣诞'), _f('财神赵公元帅圣诞')],
        '3-16': [_f('三茅真君得道之辰'), _f('中岳大帝圣诞')],
        '3-18': [_f('王祖(王处一)玉阳真人圣诞'), _f('后土娘娘圣诞')],
        '3-19': [_f('太阳星君圣诞')],
        '3-20': [_f('子孙娘娘圣诞')],
        '3-23': [_f('天后妈祖圣诞')],
        '3-26': [_f('鬼谷先师诞')],
        '3-28': [_f('东岳大帝圣诞')],
        '4-1': [_f('长生谭真君成道之辰')],
        '4-10': [_f('何仙姑圣诞')],
        '4-14': [_f('吕祖纯阳祖师圣诞')],
        '4-15': [_f('钟离祖师圣诞')],
        '4-18': [_f('北极紫微大帝圣诞'), _f('泰山圣母碧霞元君诞'), _f('华佗神医先师诞')],
        '4-20': [_f('眼光圣母娘娘诞')],
        '4-28': [_f('神农先帝诞')],
        '5-1': [_f('南极长生大帝圣诞')],
        '5-5': [_f('地腊之辰', '地腊，此日五帝会于南方三炁丹天'), _f('南方雷祖圣诞'), _f('地祗温元帅圣诞'), _f('雷霆邓天君圣诞')],
        '5-11': [_f('城隍爷圣诞')],
        '5-13': [_f('关圣帝君降神'), _f('关平太子圣诞')],
        '5-18': [_f('张天师圣诞')],
        '5-20': [_f('马祖丹阳真人圣诞')],
        '5-29': [_f('紫青白祖师圣诞')],
        '6-1': [_f('南斗星君下降')],
        '6-2': [_f('南斗星君下降')],
        '6-3': [_f('南斗星君下降')],
        '6-4': [_f('南斗星君下降')],
        '6-5': [_f('南斗星君下降')],
        '6-6': [_f('南斗星君下降')],
        '6-10': [_f('刘海蟾祖师圣诞')],
        '6-15': [_f('灵官王天君圣诞')],
        '6-19': [_f('慈航(观音)成道日')],
        '6-23': [_f('火神圣诞')],
        '6-24': [_f('南极大帝中方雷祖圣诞'), _f('关圣帝君圣诞')],
        '6-26': [_f('二郎真君圣诞')],
        '7-7': [_f('道德腊之辰', '道德腊，此日五帝会于西方七炁素天'), _f('庆生中会', '此日中元赦罪，地官同天水二官考校罪福')],
        '7-12': [_f('西方雷祖圣诞')],
        '7-15': [_f('中元地官大帝圣诞')],
        '7-18': [_f('王母娘娘圣诞')],
        '7-20': [_f('刘祖(刘处玄)长生真人圣诞')],
        '7-22': [_f('财帛星君文财神增福相公李诡祖圣诞')],
        '7-26': [_f('张三丰祖师圣诞')],
        '8-1': [_f('许真君飞升日')],
        '8-3': [_f('九天司命灶君诞')],
        '8-5': [_f('北方雷祖圣诞')],
        '8-10': [_f('北岳大帝诞辰')],
        '8-15': [_f('太阴星君诞')],
        '9-1': [_f('北斗九皇降世之辰')],
        '9-2': [_f('北斗九皇降世之辰')],
        '9-3': [_f('北斗九皇降世之辰')],
        '9-4': [_f('北斗九皇降世之辰')],
        '9-5': [_f('北斗九皇降世之辰')],
        '9-6': [_f('北斗九皇降世之辰')],
        '9-7': [_f('北斗九皇降世之辰')],
        '9-8': [_f('北斗九皇降世之辰')],
        '9-9': [_f('北斗九皇降世之辰'), _f('斗姥元君圣诞'), _f('重阳帝君圣诞'), _f('玄天上帝飞升'), _f('酆都大帝圣诞')],
        '9-22': [_f('增福财神诞')],
        '9-23': [_f('萨翁真君圣诞')],
        '9-28': [_f('五显灵官马元帅圣诞')],
        '10-1': [_f('民岁腊之辰', '民岁腊，此日五帝会于北方五炁黑天'), _f('东皇大帝圣诞')],
        '10-3': [_f('三茅应化真君圣诞')],
        '10-6': [_f('天曹诸司五岳五帝圣诞')],
        '10-15': [_f('下元水官大帝圣诞'), _f('建生大会', '此日下元解厄，水官同天地二官考校罪福')],
        '10-18': [_f('地母娘娘圣诞')],
        '10-19': [_f('长春邱真君飞升')],
        '10-20': [_f('虚靖天师(即三十代天师弘悟张真人)诞')],
        '11-6': [_f('西岳大帝圣诞')],
        '11-9': [_f('湘子韩祖圣诞')],
        '11-11': [_f('太乙救苦天尊圣诞')],
        '11-26': [_f('北方五道圣诞')],
        '12-8': [_f('王侯腊之辰', '王侯腊，此日五帝会于上方玄都玉京')],
        '12-16': [_f('南岳大帝圣诞'), _f('福德正神诞')],
        '12-20': [_f('鲁班先师圣诞')],
        '12-21': [_f('天猷上帝圣诞')],
        '12-22': [_f('重阳祖师圣诞')],
        '12-23': [_f('祭灶王', '最适宜谢旧年太岁，开启拜新年太岁')],
        '12-25': [_f('玉帝巡天'), _f('天神下降')],
        '12-29': [_f('清静孙真君(孙不二)成道')]
      }
    }
  })();
  var NineStarUtil = (function(){
    return {
      NUMBER:[
        '{n.one}',
        '{n.two}',
        '{n.three}',
        '{n.four}',
        '{n.five}',
        '{n.six}',
        '{n.seven}',
        '{n.eight}',
        '{n.nine}'
      ],
      WU_XING:[
        '{wx.shui}',
        '{wx.tu}',
        '{wx.mu}',
        '{wx.mu}',
        '{wx.tu}',
        '{wx.jin}',
        '{wx.jin}',
        '{wx.tu}',
        '{wx.huo}'
      ],
      POSITION:[
        '{bg.kan}',
        '{bg.kun}',
        '{bg.zhen}',
        '{bg.xun}',
        '{ps.center}',
        '{bg.qian}',
        '{bg.dui}',
        '{bg.gen}',
        '{bg.li}'
      ],
      LUCK_XUAN_KONG:[
        '{s.goodLuck}',
        '{s.badLuck}',
        '{s.badLuck}',
        '{s.goodLuck}',
        '{s.badLuck}',
        '{s.goodLuck}',
        '{s.badLuck}',
        '{s.goodLuck}',
        '{s.goodLuck}'
      ],
      YIN_YANG_QI_MEN:[
        '{s.yang}',
        '{s.yin}',
        '{s.yang}',
        '{s.yang}',
        '{s.yang}',
        '{s.yin}',
        '{s.yin}',
        '{s.yang}',
        '{s.yin}'
      ],
      COLOR:[
        '{s.white}',
        '{s.black}',
        '{s.blue}',
        '{s.green}',
        '{s.yellow}',
        '{s.white}',
        '{s.red}',
        '{s.white}',
        '{s.purple}'
      ]
    }
  })();
  var Tao = (function(){
    var _fromYmdHms=function(y,m,d,hour,minute,second){
      return _fromLunar(Lunar.fromYmdHms(y+Tao.BIRTH_YEAR,m,d,hour,minute,second));
    };
    var _fromLunar=function(lunar){
      return {
        _p: {
          lunar: lunar
        },
        getLunar:function(){return this._p.lunar;},
        getYear:function(){
          return this._p.lunar.getYear()-Tao.BIRTH_YEAR;
        },
        getMonth:function(){return this._p.lunar.getMonth();},
        getDay:function(){return this._p.lunar.getDay();},
        getYearInChinese:function(){
          var y = this.getYear()+'';
          var s = '';
          var zero = '0'.charCodeAt(0);
          for(var i=0,j=y.length;i<j;i++){
            s+=LunarUtil.NUMBER[y.charCodeAt(i)-zero];
          }
          return s;
        },
        getMonthInChinese:function(){return this._p.lunar.getMonthInChinese();},
        getDayInChinese:function(){return this._p.lunar.getDayInChinese();},
        getFestivals:function(){
          var l=[];
          var fs=TaoUtil.FESTIVAL[this.getMonth()+'-'+this.getDay()];
          if(fs){
            l=l.concat(fs);
          }
          var jq = this._p.lunar.getJieQi();
          if(I18n.getMessage('jq.dongZhi')===jq){
            l.push(TaoFestival.create('元始天尊圣诞'));
          }else if(I18n.getMessage('jq.xiaZhi')===jq){
            l.push(TaoFestival.create('灵宝天尊圣诞'));
          }
          var f = TaoUtil.BA_JIE[jq];
          if(f){
            l.push(TaoFestival.create(f));
          }
          f = TaoUtil.BA_HUI[this._p.lunar.getDayInGanZhi()];
          if(f){
            l.push(TaoFestival.create(f));
          }
          return l;
        },
        _isDayIn:function(days){
          var md = this.getMonth() + '-' + this.getDay();
          for(var i=0,j=days.length;i<j;i++){
            if(md===days[i]){
              return true;
            }
          }
          return false;
        },
        isDaySanHui:function(){return this._isDayIn(TaoUtil.SAN_HUI);},
        isDaySanYuan:function(){return this._isDayIn(TaoUtil.SAN_YUAN);},
        isDayBaJie:function(){return !!TaoUtil.BA_JIE[this._p.lunar.getJieQi()];},
        isDayWuLa:function(){return this._isDayIn(TaoUtil.WU_LA);},
        isDayBaHui:function(){return !!TaoUtil.BA_HUI[this._p.lunar.getDayInGanZhi()];},
        isDayMingWu:function(){return I18n.getMessage('tg.wu')===this._p.lunar.getDayGan();},
        isDayAnWu:function(){return this._p.lunar.getDayZhi()===TaoUtil.AN_WU[Math.abs(this.getMonth())-1]},
        isDayWu:function(){return this.isDayMingWu()||this.isDayAnWu()},
        isDayTianShe:function(){
          var ret = false;
          var mz = this._p.lunar.getMonthZhi();
          var dgz = this._p.lunar.getDayInGanZhi();
          if ([I18n.getMessage('dz.yin'), I18n.getMessage('dz.mao'), I18n.getMessage('dz.chen')].join(',').indexOf(mz) > -1) {
            if (I18n.getMessage('jz.wuYin') === dgz) {
              ret = true;
            }
          } else if ([I18n.getMessage('dz.si'), I18n.getMessage('dz.wu'), I18n.getMessage('dz.wei')].join(',').indexOf(mz) > -1) {
            if (I18n.getMessage('jz.jiaWu') === dgz) {
              ret = true;
            }
          } else if ([I18n.getMessage('dz.shen'), I18n.getMessage('dz.you'), I18n.getMessage('dz.xu')].join(',').indexOf(mz) > -1) {
            if (I18n.getMessage('jz.wuShen') === dgz) {
              ret = true;
            }
          } else if ([I18n.getMessage('dz.hai'), I18n.getMessage('dz.zi'), I18n.getMessage('dz.chou')].join(',').indexOf(mz) > -1) {
            if (I18n.getMessage('jz.jiaZi') === dgz) {
              ret = true;
            }
          }
          return ret;
        },
        toString:function(){
          return this.getYearInChinese()+'年'+this.getMonthInChinese()+'月'+this.getDayInChinese();
        },
        toFullString:function(){
          return '道曆'+this.getYearInChinese()+'年，天運'+this._p.lunar.getYearInGanZhi()+'年，'+this._p.lunar.getMonthInGanZhi()+'月，'+this._p.lunar.getDayInGanZhi()+'日。'+this.getMonthInChinese()+'月'+this.getDayInChinese()+'日，'+this._p.lunar.getTimeZhi()+'時。';
        }
      };
    };
    return {
      BIRTH_YEAR:-2697,
      fromYmdHms:function(y,m,d,hour,minute,second){return _fromYmdHms(y,m,d,hour,minute,second);},
      fromYmd:function(y,m,d){return _fromYmdHms(y,m,d,0,0,0);},
      fromLunar:function(lunar){return _fromLunar(lunar);}
    };
  })();
  var I18n = (function(){
    var _defaultLang = 'chs';
    var _lang = _defaultLang;
    var _inited = false;
    var _messages = {
      'chs': {
        'tg.jia': '甲',
        'tg.yi': '乙',
        'tg.bing': '丙',
        'tg.ding': '丁',
        'tg.wu': '戊',
        'tg.ji': '己',
        'tg.geng': '庚',
        'tg.xin': '辛',
        'tg.ren': '壬',
        'tg.gui': '癸',
        'dz.zi': '子',
        'dz.chou': '丑',
        'dz.yin': '寅',
        'dz.mao': '卯',
        'dz.chen': '辰',
        'dz.si': '巳',
        'dz.wu': '午',
        'dz.wei': '未',
        'dz.shen': '申',
        'dz.you': '酉',
        'dz.xu': '戌',
        'dz.hai': '亥',
        'zx.jian': '建',
        'zx.chu': '除',
        'zx.man': '满',
        'zx.ping': '平',
        'zx.ding': '定',
        'zx.zhi': '执',
        'zx.po': '破',
        'zx.wei': '危',
        'zx.cheng': '成',
        'zx.shou': '收',
        'zx.kai': '开',
        'zx.bi': '闭',
        'jz.jiaZi': '甲子',
        'jz.yiChou': '乙丑',
        'jz.bingYin': '丙寅',
        'jz.dingMao': '丁卯',
        'jz.wuChen': '戊辰',
        'jz.jiSi': '己巳',
        'jz.gengWu': '庚午',
        'jz.xinWei': '辛未',
        'jz.renShen': '壬申',
        'jz.guiYou': '癸酉',
        'jz.jiaXu': '甲戌',
        'jz.yiHai': '乙亥',
        'jz.bingZi': '丙子',
        'jz.dingChou': '丁丑',
        'jz.wuYin': '戊寅',
        'jz.jiMao': '己卯',
        'jz.gengChen': '庚辰',
        'jz.xinSi': '辛巳',
        'jz.renWu': '壬午',
        'jz.guiWei': '癸未',
        'jz.jiaShen': '甲申',
        'jz.yiYou': '乙酉',
        'jz.bingXu': '丙戌',
        'jz.dingHai': '丁亥',
        'jz.wuZi': '戊子',
        'jz.jiChou': '己丑',
        'jz.gengYin': '庚寅',
        'jz.xinMao': '辛卯',
        'jz.renChen': '壬辰',
        'jz.guiSi': '癸巳',
        'jz.jiaWu': '甲午',
        'jz.yiWei': '乙未',
        'jz.bingShen': '丙申',
        'jz.dingYou': '丁酉',
        'jz.wuXu': '戊戌',
        'jz.jiHai': '己亥',
        'jz.gengZi': '庚子',
        'jz.xinChou': '辛丑',
        'jz.renYin': '壬寅',
        'jz.guiMao': '癸卯',
        'jz.jiaChen': '甲辰',
        'jz.yiSi': '乙巳',
        'jz.bingWu': '丙午',
        'jz.dingWei': '丁未',
        'jz.wuShen': '戊申',
        'jz.jiYou': '己酉',
        'jz.gengXu': '庚戌',
        'jz.xinHai': '辛亥',
        'jz.renZi': '壬子',
        'jz.guiChou': '癸丑',
        'jz.jiaYin': '甲寅',
        'jz.yiMao': '乙卯',
        'jz.bingChen': '丙辰',
        'jz.dingSi': '丁巳',
        'jz.wuWu': '戊午',
        'jz.jiWei': '己未',
        'jz.gengShen': '庚申',
        'jz.xinYou': '辛酉',
        'jz.renXu': '壬戌',
        'jz.guiHai': '癸亥',
        'sx.rat': '鼠',
        'sx.ox': '牛',
        'sx.tiger': '虎',
        'sx.rabbit': '兔',
        'sx.dragon': '龙',
        'sx.snake': '蛇',
        'sx.horse': '马',
        'sx.goat': '羊',
        'sx.monkey': '猴',
        'sx.rooster': '鸡',
        'sx.dog': '狗',
        'sx.pig': '猪',
        'dw.long': '龙',
        'dw.niu': '牛',
        'dw.gou': '狗',
        'dw.yang': '羊',
        'dw.tu': '兔',
        'dw.shu': '鼠',
        'dw.ji': '鸡',
        'dw.ma': '马',
        'dw.hu': '虎',
        'dw.zhu': '猪',
        'dw.hou': '猴',
        'dw.she': '蛇',
        'dw.huLi': '狐',
        'dw.yan': '燕',
        'dw.bao': '豹',
        'dw.yuan': '猿',
        'dw.yin': '蚓',
        'dw.lu': '鹿',
        'dw.wu': '乌',
        'dw.jiao': '蛟',
        'dw.lang': '狼',
        'dw.fu': '蝠',
        'dw.zhang': '獐',
        'dw.xu': '獝',
        'dw.xie': '獬',
        'dw.han': '犴',
        'dw.he': '貉',
        'dw.zhi': '彘',
        'wx.jin': '金',
        'wx.mu': '木',
        'wx.shui': '水',
        'wx.huo': '火',
        'wx.tu': '土',
        'wx.ri': '日',
        'wx.yue': '月',
        'n.zero': '〇',
        'n.one': '一',
        'n.two': '二',
        'n.three': '三',
        'n.four': '四',
        'n.five': '五',
        'n.six': '六',
        'n.seven': '七',
        'n.eight': '八',
        'n.nine': '九',
        'n.ten': '十',
        'n.eleven': '十一',
        'n.twelve': '十二',
        'd.one': '初一',
        'd.two': '初二',
        'd.three': '初三',
        'd.four': '初四',
        'd.five': '初五',
        'd.six': '初六',
        'd.seven': '初七',
        'd.eight': '初八',
        'd.nine': '初九',
        'd.ten': '初十',
        'd.eleven': '十一',
        'd.twelve': '十二',
        'd.thirteen': '十三',
        'd.fourteen': '十四',
        'd.fifteen': '十五',
        'd.sixteen': '十六',
        'd.seventeen': '十七',
        'd.eighteen': '十八',
        'd.nighteen': '十九',
        'd.twenty': '二十',
        'd.twentyOne': '廿一',
        'd.twentyTwo': '廿二',
        'd.twentyThree': '廿三',
        'd.twentyFour': '廿四',
        'd.twentyFive': '廿五',
        'd.twentySix': '廿六',
        'd.twentySeven': '廿七',
        'd.twentyEight': '廿八',
        'd.twentyNine': '廿九',
        'd.thirty': '三十',
        'm.one': '正',
        'm.two': '二',
        'm.three': '三',
        'm.four': '四',
        'm.five': '五',
        'm.six': '六',
        'm.seven': '七',
        'm.eight': '八',
        'm.nine': '九',
        'm.ten': '十',
        'm.eleven': '冬',
        'm.twelve': '腊',
        'w.sun': '日',
        'w.mon': '一',
        'w.tues': '二',
        'w.wed': '三',
        'w.thur': '四',
        'w.fri': '五',
        'w.sat': '六',
        'xz.aries': '白羊',
        'xz.taurus': '金牛',
        'xz.gemini': '双子',
        'xz.cancer': '巨蟹',
        'xz.leo': '狮子',
        'xz.virgo': '处女',
        'xz.libra': '天秤',
        'xz.scorpio': '天蝎',
        'xz.sagittarius': '射手',
        'xz.capricornus': '摩羯',
        'xz.aquarius': '水瓶',
        'xz.pisces': '双鱼',
        'bg.qian': '乾',
        'bg.kun': '坤',
        'bg.zhen': '震',
        'bg.xun': '巽',
        'bg.kan': '坎',
        'bg.li': '离',
        'bg.gen': '艮',
        'bg.dui': '兑',
        'ps.center': '中',
        'ps.dong': '东',
        'ps.nan': '南',
        'ps.xi': '西',
        'ps.bei': '北',
        'ps.zhong': '中宫',
        'ps.zhengDong': '正东',
        'ps.zhengNan': '正南',
        'ps.zhengXi': '正西',
        'ps.zhengBei': '正北',
        'ps.dongBei': '东北',
        'ps.dongNan': '东南',
        'ps.xiBei': '西北',
        'ps.xiNan': '西南',
        'ps.wai': '外',
        'ps.fangNei': '房内',
        'jq.dongZhi': '冬至',
        'jq.xiaoHan': '小寒',
        'jq.daHan': '大寒',
        'jq.liChun': '立春',
        'jq.yuShui': '雨水',
        'jq.jingZhe': '惊蛰',
        'jq.chunFen': '春分',
        'jq.qingMing': '清明',
        'jq.guYu': '谷雨',
        'jq.liXia': '立夏',
        'jq.xiaoMan': '小满',
        'jq.mangZhong': '芒种',
        'jq.xiaZhi': '夏至',
        'jq.xiaoShu': '小暑',
        'jq.daShu': '大暑',
        'jq.liQiu': '立秋',
        'jq.chuShu': '处暑',
        'jq.baiLu': '白露',
        'jq.qiuFen': '秋分',
        'jq.hanLu': '寒露',
        'jq.shuangJiang': '霜降',
        'jq.liDong': '立冬',
        'jq.xiaoXue': '小雪',
        'jq.daXue': '大雪',
        'sn.qingLong': '青龙',
        'sn.baiHu': '白虎',
        'sn.zhuQue': '朱雀',
        'sn.xuanWu': '玄武',
        'sn.mingTang': '明堂',
        'sn.tianXing': '天刑',
        'sn.tianDe': '天德',
        'sn.jinKui': '金匮',
        'sn.yuTang': '玉堂',
        'sn.siMing': '司命',
        'sn.tianLao': '天牢',
        'sn.gouChen': '勾陈',
        'sn.tianEn': '天恩',
        'sn.muCang': '母仓',
        'sn.shiYang': '时阳',
        'sn.shengQi': '生气',
        'sn.yiHou': '益后',
        'sn.zaiSha': '灾煞',
        'sn.tianHuo': '天火',
        'sn.siJi': '四忌',
        'sn.baLong': '八龙',
        'sn.fuRi': '复日',
        'sn.xuShi': '续世',
        'sn.yueSha': '月煞',
        'sn.yueXu': '月虚',
        'sn.xueZhi': '血支',
        'sn.tianZei': '天贼',
        'sn.wuXu': '五虚',
        'sn.tuFu': '土符',
        'sn.guiJi': '归忌',
        'sn.xueJi': '血忌',
        'sn.yueDe': '月德',
        'sn.yueEn': '月恩',
        'sn.siXiang': '四相',
        'sn.wangRi': '王日',
        'sn.tianCang': '天仓',
        'sn.buJiang': '不将',
        'sn.wuHe': '五合',
        'sn.mingFeiDui': '鸣吠对',
        'sn.yueJian': '月建',
        'sn.xiaoShi': '小时',
        'sn.tuHu': '土府',
        'sn.wangWang': '往亡',
        'sn.yaoAn': '要安',
        'sn.siShen': '死神',
        'sn.tianMa': '天马',
        'sn.jiuHu': '九虎',
        'sn.qiNiao': '七鸟',
        'sn.liuShe': '六蛇',
        'sn.guanRi': '官日',
        'sn.jiQi': '吉期',
        'sn.yuYu': '玉宇',
        'sn.daShi': '大时',
        'sn.daBai': '大败',
        'sn.xianChi': '咸池',
        'sn.shouRi': '守日',
        'sn.tianWu': '天巫',
        'sn.fuDe': '福德',
        'sn.liuYi': '六仪',
        'sn.jinTang': '金堂',
        'sn.yanDui': '厌对',
        'sn.zhaoYao': '招摇',
        'sn.jiuKong': '九空',
        'sn.jiuKan': '九坎',
        'sn.jiuJiao': '九焦',
        'sn.xiangRi': '相日',
        'sn.baoGuang': '宝光',
        'sn.tianGang': '天罡',
        'sn.yueXing': '月刑',
        'sn.yueHai': '月害',
        'sn.youHuo': '游祸',
        'sn.chongRi': '重日',
        'sn.shiDe': '时德',
        'sn.minRi': '民日',
        'sn.sanHe': '三合',
        'sn.linRi': '临日',
        'sn.shiYin': '时阴',
        'sn.mingFei': '鸣吠',
        'sn.siQi': '死气',
        'sn.diNang': '地囊',
        'sn.yueDeHe': '月德合',
        'sn.jingAn': '敬安',
        'sn.puHu': '普护',
        'sn.jieShen': '解神',
        'sn.xiaoHao': '小耗',
        'sn.tianDeHe': '天德合',
        'sn.yueKong': '月空',
        'sn.yiMa': '驿马',
        'sn.tianHou': '天后',
        'sn.chuShen': '除神',
        'sn.yuePo': '月破',
        'sn.daHao': '大耗',
        'sn.wuLi': '五离',
        'sn.yinDe': '阴德',
        'sn.fuSheng': '福生',
        'sn.tianLi': '天吏',
        'sn.zhiSi': '致死',
        'sn.yuanWu': '元武',
        'sn.yangDe': '阳德',
        'sn.tianXi': '天喜',
        'sn.tianYi': '天医',
        'sn.yueYan': '月厌',
        'sn.diHuo': '地火',
        'sn.fourHit': '四击',
        'sn.daSha': '大煞',
        'sn.daHui': '大会',
        'sn.tianYuan': '天愿',
        'sn.liuHe': '六合',
        'sn.wuFu': '五富',
        'sn.shengXin': '圣心',
        'sn.heKui': '河魁',
        'sn.jieSha': '劫煞',
        'sn.siQiong': '四穷',
        'sn.chuShuiLong': '触水龙',
        'sn.baFeng': '八风',
        'sn.tianShe': '天赦',
        'sn.wuMu': '五墓',
        'sn.baZhuan': '八专',
        'sn.yinCuo': '阴错',
        'sn.siHao': '四耗',
        'sn.yangCuo': '阳错',
        'sn.siFei': '四废',
        'sn.sanYin': '三阴',
        'sn.xiaoHui': '小会',
        'sn.yinDaoChongYang': '阴道冲阳',
        'sn.danYin': '单阴',
        'sn.guChen': '孤辰',
        'sn.yinWei': '阴位',
        'sn.xingHen': '行狠',
        'sn.liaoLi': '了戾',
        'sn.jueYin': '绝阴',
        'sn.chunYang': '纯阳',
        'sn.suiBo': '岁薄',
        'sn.yinYangJiaoPo': '阴阳交破',
        'sn.yinYangJuCuo': '阴阳俱错',
        'sn.yinYangJiChong': '阴阳击冲',
        'sn.zhuZhen': '逐阵',
        'sn.yangCuoYinChong': '阳错阴冲',
        'sn.qiFu': '七符',
        'sn.tianGou': '天狗',
        'sn.chengRi': '成日',
        'sn.tianFu': '天符',
        'sn.guYang': '孤阳',
        'sn.jueYang': '绝阳',
        'sn.chunYin': '纯阴',
        'sn.yinShen': '阴神',
        'sn.jieChu': '解除',
        'sn.yangPoYinChong': '阳破阴冲',
        'sn.sanSang': '三丧',
        'sn.guiKu': '鬼哭',
        'sn.daTui': '大退',
        'sn.siLi': '四离',
        'ss.biJian': '比肩',
        'ss.jieCai': '劫财',
        'ss.shiShen': '食神',
        'ss.shangGuan': '伤官',
        'ss.pianCai': '偏财',
        'ss.zhengCai': '正财',
        'ss.qiSha': '七杀',
        'ss.zhengGuan': '正官',
        'ss.pianYin': '偏印',
        'ss.zhengYin': '正印',
        's.none': '无',
        's.huangDao': '黄道',
        's.heiDao': '黑道',
        's.goodLuck': '吉',
        's.badLuck': '凶',
        's.yin': '阴',
        's.yang': '阳',
        's.white': '白',
        's.black': '黑',
        's.blue': '碧',
        's.green': '绿',
        's.yellow': '黄',
        's.red': '赤',
        's.purple': '紫',
        'jr.chuXi': '除夕',
        'jr.chunJie': '春节',
        'jr.yuanXiao': '元宵节',
        'jr.longTou': '龙头节',
        'jr.duanWu': '端午节',
        'jr.qiXi': '七夕节',
        'jr.zhongQiu': '中秋节',
        'jr.chongYang': '重阳节',
        'jr.laBa': '腊八节',
        'jr.yuanDan': '元旦节',
        'jr.qingRen': '情人节',
        'jr.fuNv': '妇女节',
        'jr.zhiShu': '植树节',
        'jr.xiaoFei': '消费者权益日',
        'jr.wuYi': '劳动节',
        'jr.qingNian': '青年节',
        'jr.erTong': '儿童节',
        'jr.yuRen': '愚人节',
        'jr.jianDang': '建党节',
        'jr.jianJun': '建军节',
        'jr.jiaoShi': '教师节',
        'jr.guoQing': '国庆节',
        'jr.wanShengYe': '万圣节前夜',
        'jr.wanSheng': '万圣节',
        'jr.pingAn': '平安夜',
        'jr.shengDan': '圣诞节',
        'ds.changSheng': '长生',
        'ds.muYu': '沐浴',
        'ds.guanDai': '冠带',
        'ds.linGuan': '临官',
        'ds.diWang': '帝旺',
        'ds.shuai': '衰',
        'ds.bing': '病',
        'ds.si': '死',
        'ds.mu': '墓',
        'ds.jue': '绝',
        'ds.tai': '胎',
        'ds.yang': '养',
        'h.first': '初候',
        'h.second': '二候',
        'h.third': '三候',
        'h.qiuYinJie': '蚯蚓结',
        'h.miJiao': '麋角解',
        'h.shuiQuan': '水泉动',
        'h.yanBei': '雁北乡',
        'h.queShi': '鹊始巢',
        'h.zhiShi': '雉始雊',
        'h.jiShi': '鸡始乳',
        'h.zhengNiao': '征鸟厉疾',
        'h.shuiZe': '水泽腹坚',
        'h.dongFeng': '东风解冻',
        'h.zheChongShiZhen': '蛰虫始振',
        'h.yuZhi': '鱼陟负冰',
        'h.taJi': '獭祭鱼',
        'h.houYan': '候雁北',
        'h.caoMuMengDong': '草木萌动',
        'h.taoShi': '桃始华',
        'h.cangGeng': '仓庚鸣',
        'h.yingHua': '鹰化为鸠',
        'h.xuanNiaoZhi': '玄鸟至',
        'h.leiNai': '雷乃发声',
        'h.shiDian': '始电',
        'h.tongShi': '桐始华',
        'h.tianShu': '田鼠化为鴽',
        'h.hongShi': '虹始见',
        'h.pingShi': '萍始生',
        'h.mingJiu': '鸣鸠拂其羽',
        'h.daiSheng': '戴胜降于桑',
        'h.louGuo': '蝼蝈鸣',
        'h.qiuYinChu': '蚯蚓出',
        'h.wangGua': '王瓜生',
        'h.kuCai': '苦菜秀',
        'h.miCao': '靡草死',
        'h.maiQiu': '麦秋至',
        'h.tangLang': '螳螂生',
        'h.juShi': '鵙始鸣',
        'h.fanShe': '反舌无声',
        'h.luJia': '鹿角解',
        'h.tiaoShi': '蜩始鸣',
        'h.banXia': '半夏生',
        'h.wenFeng': '温风至',
        'h.xiShuai': '蟋蟀居壁',
        'h.yingShi': '鹰始挚',
        'h.fuCao': '腐草为萤',
        'h.tuRun': '土润溽暑',
        'h.daYu': '大雨行时',
        'h.liangFeng': '凉风至',
        'h.baiLu': '白露降',
        'h.hanChan': '寒蝉鸣',
        'h.yingNai': '鹰乃祭鸟',
        'h.tianDi': '天地始肃',
        'h.heNai': '禾乃登',
        'h.hongYanLai': '鸿雁来',
        'h.xuanNiaoGui': '玄鸟归',
        'h.qunNiao': '群鸟养羞',
        'h.leiShi': '雷始收声',
        'h.zheChongPiHu': '蛰虫坯户',
        'h.shuiShiHe': '水始涸',
        'h.hongYanLaiBin': '鸿雁来宾',
        'h.queRu': '雀入大水为蛤',
        'h.juYou': '菊有黄花',
        'h.caiNai': '豺乃祭兽',
        'h.caoMuHuangLuo': '草木黄落',
        'h.zheChongXianFu': '蛰虫咸俯',
        'h.shuiShiBing': '水始冰',
        'h.diShi': '地始冻',
        'h.zhiRu': '雉入大水为蜃',
        'h.hongCang': '虹藏不见',
        'h.tianQi': '天气上升地气下降',
        'h.biSe': '闭塞而成冬',
        'h.heDan': '鹖鴠不鸣',
        'h.huShi': '虎始交',
        'h.liTing': '荔挺出',
        'ts.zhan': '占',
        'ts.hu': '户',
        'ts.win': '窗',
        'ts.fang': '房',
        'ts.chuang': '床',
        'ts.lu': '炉',
        'ts.zao': '灶',
        'ts.dui': '碓',
        'ts.mo': '磨',
        'ts.xi': '栖',
        'ts.chu': '厨',
        'ts.ce': '厕',
        'ts.cang': '仓',
        'ts.cangKu': '仓库',
        'ts.daMen': '大门',
        'ts.men': '门',
        'ts.tang': '堂',
        'ly.xianSheng': '先胜',
        'ly.xianFu': '先负',
        'ly.youYin': '友引',
        'ly.foMie': '佛灭',
        'ly.daAn': '大安',
        'ly.chiKou': '赤口',
        'yj.jiSi': '祭祀',
        'yj.qiFu': '祈福',
        'yj.qiuSi': '求嗣',
        'yj.kaiGuang': '开光',
        'yj.suHui': '塑绘',
        'yj.qiJiao': '齐醮',
        'yj.zhaiJiao': '斋醮',
        'yj.muYu': '沐浴',
        'yj.chouShen': '酬神',
        'yj.zaoMiao': '造庙',
        'yj.siZhao': '祀灶',
        'yj.fenXiang': '焚香',
        'yj.xieTu': '谢土',
        'yj.chuHuo': '出火',
        'yj.diaoKe': '雕刻',
        'yj.jiaQu': '嫁娶',
        'yj.DingHun': '订婚',
        'yj.naCai': '纳采',
        'yj.wenMing': '问名',
        'yj.naXu': '纳婿',
        'yj.guiNing': '归宁',
        'yj.anChuang': '安床',
        'yj.heZhang': '合帐',
        'yj.guanJi': '冠笄',
        'yj.dingMeng': '订盟',
        'yj.jinRenKou': '进人口',
        'yj.caiYi': '裁衣',
        'yj.wanMian': '挽面',
        'yj.kaiRong': '开容',
        'yj.xiuFen': '修坟',
        'yj.qiZuan': '启钻',
        'yj.poTu': '破土',
        'yj.anZang': '安葬',
        'yj.liBei': '立碑',
        'yj.chengFu': '成服',
        'yj.chuFu': '除服',
        'yj.kaiShengFen': '开生坟',
        'yj.heShouMu': '合寿木',
        'yj.ruLian': '入殓',
        'yj.yiJiu': '移柩',
        'yj.puDu': '普渡',
        'yj.ruZhai': '入宅',
        'yj.anXiang': '安香',
        'yj.anMen': '安门',
        'yj.xiuZao': '修造',
        'yj.qiJi': '起基',
        'yj.dongTu': '动土',
        'yj.shangLiang': '上梁',
        'yj.shuZhu': '竖柱',
        'yj.kaiJing': '开井开池',
        'yj.zuoBei': '作陂放水',
        'yj.chaiXie': '拆卸',
        'yj.poWu': '破屋',
        'yj.huaiYuan': '坏垣',
        'yj.buYuan': '补垣',
        'yj.faMuZuoLiang': '伐木做梁',
        'yj.zuoZhao': '作灶',
        'yj.jieChu': '解除',
        'yj.kaiZhuYan': '开柱眼',
        'yj.chuanPing': '穿屏扇架',
        'yj.gaiWuHeJi': '盖屋合脊',
        'yj.kaiCe': '开厕',
        'yj.zaoCang': '造仓',
        'yj.saiXue': '塞穴',
        'yj.pingZhi': '平治道涂',
        'yj.zaoQiao': '造桥',
        'yj.zuoCe': '作厕',
        'yj.zhuDi': '筑堤',
        'yj.kaiChi': '开池',
        'yj.faMu': '伐木',
        'yj.kaiQu': '开渠',
        'yj.jueJing': '掘井',
        'yj.saoShe': '扫舍',
        'yj.fangShui': '放水',
        'yj.zaoWu': '造屋',
        'yj.heJi': '合脊',
        'yj.zaoChuChou': '造畜稠',
        'yj.xiuMen': '修门',
        'yj.dingSang': '定磉',
        'yj.zuoLiang': '作梁',
        'yj.xiuShi': '修饰垣墙',
        'yj.jiaMa': '架马',
        'yj.kaiShi': '开市',
        'yj.guaBian': '挂匾',
        'yj.naChai': '纳财',
        'yj.qiuCai': '求财',
        'yj.kaiCang': '开仓',
        'yj.maiChe': '买车',
        'yj.zhiChan': '置产',
        'yj.guYong': '雇佣',
        'yj.chuHuoCai': '出货财',
        'yj.anJiXie': '安机械',
        'yj.zaoCheQi': '造车器',
        'yj.jingLuo': '经络',
        'yj.yunNiang': '酝酿',
        'yj.zuoRan': '作染',
        'yj.guZhu': '鼓铸',
        'yj.zaoChuan': '造船',
        'yj.geMi': '割蜜',
        'yj.zaiZhong': '栽种',
        'yj.quYu': '取渔',
        'yj.jieWang': '结网',
        'yj.muYang': '牧养',
        'yj.anDuiWei': '安碓磑',
        'yj.xiYi': '习艺',
        'yj.ruXue': '入学',
        'yj.liFa': '理发',
        'yj.tanBing': '探病',
        'yj.jianGui': '见贵',
        'yj.chengChuan': '乘船',
        'yj.duShui': '渡水',
        'yj.zhenJiu': '针灸',
        'yj.chuXing': '出行',
        'yj.yiXi': '移徙',
        'yj.fenJu': '分居',
        'yj.TiTou': '剃头',
        'yj.zhengShou': '整手足甲',
        'yj.naChu': '纳畜',
        'yj.buZhuo': '捕捉',
        'yj.tianLie': '畋猎',
        'yj.jiaoNiuMa': '教牛马',
        'yj.huiQinYou': '会亲友',
        'yj.fuRen': '赴任',
        'yj.qiuYi': '求医',
        'yj.zhiBing': '治病',
        'yj.ciSong': '词讼',
        'yj.qiJiDongTu': '起基动土',
        'yj.poWuHuaiYuan': '破屋坏垣',
        'yj.gaiWu': '盖屋',
        'yj.zaoCangKu': '造仓库',
        'yj.liQuanJiaoYi': '立券交易',
        'yj.jiaoYi': '交易',
        'yj.liQuan': '立券',
        'yj.anJi': '安机',
        'yj.huiYou': '会友',
        'yj.qiuYiLiaoBing': '求医疗病',
        'yj.zhuShi': '诸事不宜',
        'yj.yuShi': '馀事勿取',
        'yj.xingSang': '行丧',
        'yj.duanYi': '断蚁',
        'yj.guiXiu': '归岫',
        'xx.bi': '毕',
        'xx.yi': '翼',
        'xx.ji': '箕',
        'xx.kui': '奎',
        'xx.gui': '鬼',
        'xx.di': '氐',
        'xx.xu': '虚',
        'xx.wei': '危',
        'xx.zi': '觜',
        'xx.zhen': '轸',
        'xx.dou': '斗',
        'xx.lou': '娄',
        'xx.liu': '柳',
        'xx.fang': '房',
        'xx.xin': '心',
        'xx.shi': '室',
        'xx.can': '参',
        'xx.jiao': '角',
        'xx.niu': '牛',
        'xx.vei': '胃',
        'xx.xing': '星',
        'xx.zhang': '张',
        'xx.tail': '尾',
        'xx.qiang': '壁',
        'xx.jing': '井',
        'xx.kang': '亢',
        'xx.nv': '女',
        'xx.mao': '昴',
        'sz.chun': '春',
        'sz.xia': '夏',
        'sz.qiu': '秋',
        'sz.dong': '冬',
        'od.first': '孟',
        'od.second': '仲',
        'od.third': '季',
        'yx.shuo': '朔',
        'yx.jiShuo': '既朔',
        'yx.eMeiXin': '蛾眉新',
        'yx.eMei': '蛾眉',
        'yx.xi': '夕',
        'yx.shangXian': '上弦',
        'yx.jiuYe': '九夜',
        'yx.night': '宵',
        'yx.jianYingTu': '渐盈凸',
        'yx.xiaoWang': '小望',
        'yx.wang': '望',
        'yx.jiWang': '既望',
        'yx.liDai': '立待',
        'yx.juDai': '居待',
        'yx.qinDai': '寝待',
        'yx.gengDai': '更待',
        'yx.jianKuiTu': '渐亏凸',
        'yx.xiaXian': '下弦',
        'yx.youMing': '有明',
        'yx.eMeiCan': '蛾眉残',
        'yx.can': '残',
        'yx.xiao': '晓',
        'yx.hui': '晦',
        'ny.sangZhe': '桑柘',
        'ny.baiLa': '白蜡',
        'ny.yangLiu': '杨柳',
        'ny.jinBo': '金箔',
        'ny.haiZhong': '海中',
        'ny.daHai': '大海',
        'ny.shaZhong': '沙中',
        'ny.luZhong': '炉中',
        'ny.shanXia': '山下',
        'ny.daLin': '大林',
        'ny.pingDi': '平地',
        'ny.luPang': '路旁',
        'ny.biShang': '壁上',
        'ny.jianFeng': '剑锋',
        'ny.shanTou': '山头',
        'ny.fuDeng': '覆灯',
        'ny.jianXia': '涧下',
        'ny.tianHe': '天河',
        'ny.chengTou': '城头',
        'ny.daYi': '大驿',
        'ny.chaiChuan': '钗钏',
        'ny.quanZhong': '泉中',
        'ny.daXi': '大溪',
        'ny.wuShang': '屋上',
        'ny.piLi': '霹雳',
        'ny.tianShang': '天上',
        'ny.songBo': '松柏',
        'ny.shiLiu': '石榴',
        'ny.changLiu': '长流'
      },
      'en': {
        'tg.jia': 'Jia',
        'tg.yi': 'Yi',
        'tg.bing': 'Bing',
        'tg.ding': 'Ding',
        'tg.wu': 'Wu',
        'tg.ji': 'Ji',
        'tg.geng': 'Geng',
        'tg.xin': 'Xin',
        'tg.ren': 'Ren',
        'tg.gui': 'Gui',
        'dz.zi': 'Zi',
        'dz.chou': 'Chou',
        'dz.yin': 'Yin',
        'dz.mao': 'Mao',
        'dz.chen': 'Chen',
        'dz.si': 'Si',
        'dz.wu': 'Wu',
        'dz.wei': 'Wei',
        'dz.shen': 'Shen',
        'dz.you': 'You',
        'dz.xu': 'Xu',
        'dz.hai': 'Hai',
        'zx.jian': 'Build',
        'zx.chu': 'Remove',
        'zx.man': 'Full',
        'zx.ping': 'Flat',
        'zx.ding': 'Stable',
        'zx.zhi': 'Hold',
        'zx.po': 'Break',
        'zx.wei': 'Danger',
        'zx.cheng': 'Complete',
        'zx.shou': 'Collect',
        'zx.kai': 'Open',
        'zx.bi': 'Close',
        'jz.jiaZi': 'JiaZi',
        'jz.yiChou': 'YiChou',
        'jz.bingYin': 'BingYin',
        'jz.dingMao': 'DingMao',
        'jz.wuChen': 'WuChen',
        'jz.jiSi': 'JiSi',
        'jz.gengWu': 'GengWu',
        'jz.xinWei': 'XinWei',
        'jz.renShen': 'RenShen',
        'jz.guiYou': 'GuiYou',
        'jz.jiaXu': 'JiaXu',
        'jz.yiHai': 'YiHai',
        'jz.bingZi': 'BingZi',
        'jz.dingChou': 'DingChou',
        'jz.wuYin': 'WuYin',
        'jz.jiMao': 'JiMao',
        'jz.gengChen': 'GengChen',
        'jz.xinSi': 'XinSi',
        'jz.renWu': 'RenWu',
        'jz.guiWei': 'GuiWei',
        'jz.jiaShen': 'JiaShen',
        'jz.yiYou': 'YiYou',
        'jz.bingXu': 'BingXu',
        'jz.dingHai': 'DingHai',
        'jz.wuZi': 'WuZi',
        'jz.jiChou': 'JiChou',
        'jz.gengYin': 'GengYin',
        'jz.xinMao': 'XinMao',
        'jz.renChen': 'RenChen',
        'jz.guiSi': 'GuiSi',
        'jz.jiaWu': 'JiaWu',
        'jz.yiWei': 'YiWei',
        'jz.bingShen': 'BingShen',
        'jz.dingYou': 'DingYou',
        'jz.wuXu': 'WuXu',
        'jz.jiHai': 'JiHai',
        'jz.gengZi': 'GengZi',
        'jz.xinChou': 'XinChou',
        'jz.renYin': 'RenYin',
        'jz.guiMao': 'GuiMao',
        'jz.jiaChen': 'JiaChen',
        'jz.yiSi': 'YiSi',
        'jz.bingWu': 'BingWu',
        'jz.dingWei': 'DingWei',
        'jz.wuShen': 'WuShen',
        'jz.jiYou': 'JiYou',
        'jz.gengXu': 'GengXu',
        'jz.xinHai': 'XinHai',
        'jz.renZi': 'RenZi',
        'jz.guiChou': 'GuiChou',
        'jz.jiaYin': 'JiaYin',
        'jz.yiMao': 'YiMao',
        'jz.bingChen': 'BingChen',
        'jz.dingSi': 'DingSi',
        'jz.wuWu': 'WuWu',
        'jz.jiWei': 'JiWei',
        'jz.gengShen': 'GengShen',
        'jz.xinYou': 'XinYou',
        'jz.renXu': 'RenXu',
        'jz.guiHai': 'GuiHai',
        'sx.rat': 'Rat',
        'sx.ox': 'Ox',
        'sx.tiger': 'Tiger',
        'sx.rabbit': 'Rabbit',
        'sx.dragon': 'Dragon',
        'sx.snake': 'Snake',
        'sx.horse': 'Horse',
        'sx.goat': 'Goat',
        'sx.monkey': 'Monkey',
        'sx.rooster': 'Rooster',
        'sx.dog': 'Dog',
        'sx.pig': 'Pig',
        'dw.long': 'Dragon',
        'dw.niu': 'Ox',
        'dw.gou': 'Dog',
        'dw.yang': 'Goat',
        'dw.tu': 'Rabbit',
        'dw.shu': 'Rat',
        'dw.ji': 'Rooster',
        'dw.ma': 'Horse',
        'dw.hu': 'Tiger',
        'dw.zhu': 'Pig',
        'dw.hou': 'Monkey',
        'dw.she': 'Snake',
        'dw.huLi': 'Fox',
        'dw.yan': 'Swallow',
        'dw.bao': 'Leopard',
        'dw.yuan': 'Ape',
        'dw.yin': 'Earthworm',
        'dw.lu': 'Deer',
        'dw.wu': 'Crow',
        'dw.lang': 'Wolf',
        'dw.fu': 'Bat',
        'wx.jin': 'Metal',
        'wx.mu': 'Wood',
        'wx.shui': 'Water',
        'wx.huo': 'Fire',
        'wx.tu': 'Earth',
        'wx.ri': 'Sun',
        'wx.yue': 'Moon',
        'n.zero': '0',
        'n.one': '1',
        'n.two': '2',
        'n.three': '3',
        'n.four': '4',
        'n.five': '5',
        'n.six': '6',
        'n.seven': '7',
        'n.eight': '8',
        'n.nine': '9',
        'n.ten': '10',
        'n.eleven': '11',
        'n.twelve': '12',
        'w.sun': 'Sunday',
        'w.mon': 'Monday',
        'w.tues': 'Tuesday',
        'w.wed': 'Wednesday',
        'w.thur': 'Thursday',
        'w.fri': 'Friday',
        'w.sat': 'Saturday',
        'xz.aries': 'Aries',
        'xz.taurus': 'Taurus',
        'xz.gemini': 'Gemini',
        'xz.cancer': 'Cancer',
        'xz.leo': 'Leo',
        'xz.virgo': 'Virgo',
        'xz.libra': 'Libra',
        'xz.scorpio': 'Scorpio',
        'xz.sagittarius': 'Sagittarius',
        'xz.capricornus': 'Capricornus',
        'xz.aquarius': 'Aquarius',
        'xz.pisces': 'Pisces',
        'bg.qian': 'Qian',
        'bg.kun': 'Kun',
        'bg.zhen': 'Zhen',
        'bg.xun': 'Xun',
        'bg.kan': 'Kan',
        'bg.li': 'Li',
        'bg.gen': 'Gen',
        'bg.dui': 'Dui',
        'ps.center': 'Center',
        'ps.dong': 'East',
        'ps.nan': 'South',
        'ps.xi': 'West',
        'ps.bei': 'North',
        'ps.zhong': 'Center',
        'ps.zhengDong': 'East',
        'ps.zhengNan': 'South',
        'ps.zhengXi': 'West',
        'ps.zhengBei': 'North',
        'ps.dongBei': 'Northeast',
        'ps.dongNan': 'Southeast',
        'ps.xiBei': 'Northwest',
        'ps.xiNan': 'Southwest',
        'jq.dongZhi': 'Winter Solstice',
        'jq.xiaoHan': 'Lesser Cold',
        'jq.daHan': 'Great Cold',
        'jq.liChun': 'Spring Beginning',
        'jq.yuShui': 'Rain Water',
        'jq.jingZhe': 'Awakening from Hibernation',
        'jq.chunFen': 'Spring Equinox',
        'jq.qingMing': 'Fresh Green',
        'jq.guYu': 'Grain Rain',
        'jq.liXia': 'Beginning of Summer',
        'jq.xiaoMan': 'Lesser Fullness',
        'jq.mangZhong': 'Grain in Ear',
        'jq.xiaZhi': 'Summer Solstice',
        'jq.xiaoShu': 'Lesser Heat',
        'jq.daShu': 'Greater Heat',
        'jq.liQiu': 'Beginning of Autumn',
        'jq.chuShu': 'End of Heat',
        'jq.baiLu': 'White Dew',
        'jq.qiuFen': 'Autumnal Equinox',
        'jq.hanLu': 'Cold Dew',
        'jq.shuangJiang': 'First Frost',
        'jq.liDong': 'Beginning of Winter',
        'jq.xiaoXue': 'Light Snow',
        'jq.daXue': 'Heavy Snow',
        'sn.qingLong': 'Azure Dragon',
        'sn.baiHu': 'White Tiger',
        'sn.zhuQue': 'Rosefinch',
        'sn.xuanWu': 'Black Tortoise',
        'sn.tianEn': 'Serene Grace',
        'sn.siShen': 'Death',
        'sn.tianMa': 'Pegasus',
        'sn.baLong': 'Eight Dragon',
        'sn.jiuHu': 'Nine Tiger',
        'sn.qiNiao': 'Seven Bird',
        'sn.liuShe': 'Six Snake',
        's.none': 'None',
        's.goodLuck': 'Good luck',
        's.badLuck': 'Bad luck',
        's.yin': 'Yin',
        's.yang': 'Yang',
        's.white': 'White',
        's.black': 'Black',
        's.blue': 'Blue',
        's.green': 'Green',
        's.yellow': 'Yellow',
        's.red': 'Red',
        's.purple': 'Purple',
        'jr.chuXi': 'Chinese New Year\'s Eve',
        'jr.chunJie': 'Luna New Year',
        'jr.yuanXiao': 'Lantern Festival',
        'jr.duanWu': 'Dragon Boat Festival',
        'jr.qiXi': 'Begging Festival',
        'jr.zhongQiu': 'Mid-Autumn Festival',
        'jr.laBa': 'Laba Festival',
        'jr.yuanDan': 'New Year\'s Day',
        'jr.qingRen': 'Valentine\'s Day',
        'jr.fuNv': 'Women\'s Day',
        'jr.xiaoFei': 'Consumer Rights Day',
        'jr.zhiShu': 'Arbor Day',
        'jr.wuYi': 'International Worker\'s Day',
        'jr.erTong': 'Children\'s Day',
        'jr.qingNian': 'Youth Day',
        'jr.yuRen': 'April Fools\' Day',
        'jr.jianDang': 'Party\'s Day',
        'jr.jianJun': 'Army Day',
        'jr.jiaoShi': 'Teachers\' Day',
        'jr.guoQing': 'National Day',
        'jr.wanShengYe': 'All Saints\' Eve',
        'jr.wanSheng': 'All Saints\' Day',
        'jr.pingAn': 'Christmas Eve',
        'jr.shengDan': 'Christmas Day',
        'ts.zhan': 'At',
        'ts.hu': 'Household',
        'ts.zao': 'Cooker',
        'ts.dui': 'Pestle',
        'ts.xi': 'Habitat',
        'ts.win': 'Window',
        'ts.fang': 'Room',
        'ts.chuang': 'Bed',
        'ts.lu': 'Stove',
        'ts.mo': 'Mill',
        'ts.chu': 'Kitchen',
        'ts.ce': 'Toilet',
        'ts.cang': 'Depot',
        'ts.cangKu': 'Depot',
        'ts.daMen': 'Gate',
        'ts.men': 'Door',
        'ts.tang': 'Hall',
        'ly.xianSheng': 'Win first',
        'ly.xianFu': 'Lose first',
        'ly.youYin': 'Friend\'s referral',
        'ly.foMie': 'Buddhism\'s demise',
        'ly.daAn': 'Great safety',
        'ly.chiKou': 'Chikagoro',
        'yj.jiSi': 'Sacrifice',
        'yj.qiFu': 'Pray',
        'yj.qiuSi': 'Seek heirs',
        'yj.kaiGuang': 'Consecretion',
        'yj.suHui': 'Paint sculptural',
        'yj.qiJiao': 'Build altar',
        'yj.zhaiJiao': 'Taoist rites',
        'yj.muYu': 'Bathing',
        'yj.chouShen': 'Reward gods',
        'yj.zaoMiao': 'Build temple',
        'yj.siZhao': 'Offer kitchen god',
        'yj.fenXiang': 'Burn incense',
        'yj.xieTu': 'Earth gratitude',
        'yj.chuHuo': 'Expel the flame',
        'yj.diaoKe': 'Carving',
        'yj.jiaQu': 'Marriage',
        'yj.DingHun': 'Engagement',
        'yj.naCai': 'Proposing',
        'yj.wenMing': 'Ask name',
        'yj.naXu': 'Uxorilocal marriage',
        'yj.guiNing': 'Visit parents',
        'yj.anChuang': 'Bed placing',
        'yj.heZhang': 'Make up accounts',
        'yj.guanJi': 'Crowning adulthood',
        'yj.dingMeng': 'Make alliance',
        'yj.jinRenKou': 'Adopt',
        'yj.caiYi': 'Dressmaking',
        'yj.wanMian': 'Cosmeticsurgery',
        'yj.kaiRong': 'Open face',
        'yj.xiuFen': 'Grave repair',
        'yj.qiZuan': 'Open coffin',
        'yj.poTu': 'Break earth',
        'yj.anZang': 'Burial',
        'yj.liBei': 'Tombstone erecting',
        'yj.chengFu': 'Formation of clothes',
        'yj.chuFu': 'Mourning clothes removal',
        'yj.kaiShengFen': 'Open grave',
        'yj.heShouMu': 'Make coffin',
        'yj.ruLian': 'Body placing',
        'yj.yiJiu': 'Move coffin',
        'yj.puDu': 'Save soul',
        'yj.ruZhai': 'Enter house',
        'yj.anXiang': 'Incenst placement',
        'yj.anMen': 'Door placing',
        'yj.xiuZao': 'Repair',
        'yj.qiJi': 'Digging',
        'yj.dongTu': 'Break ground',
        'yj.shangLiang': 'Beam placing',
        'yj.shuZhu': 'Erecting pillars',
        'yj.kaiJing': 'Open pond and well',
        'yj.zuoBei': 'Make pond and fill water',
        'yj.chaiXie': 'Smash house',
        'yj.poWu': 'Break house',
        'yj.huaiYuan': 'Demolish',
        'yj.buYuan': 'Mending',
        'yj.faMuZuoLiang': 'Make beams',
        'yj.zuoZhao': 'Make stove',
        'yj.jieChu': 'Removal',
        'yj.kaiZhuYan': 'Build beam',
        'yj.chuanPing': 'Build door',
        'yj.gaiWuHeJi': 'Cover house',
        'yj.kaiCe': 'Open toilet',
        'yj.zaoCang': 'Build depot',
        'yj.saiXue': 'Block nest',
        'yj.pingZhi': 'Repair roads',
        'yj.zaoQiao': 'Build bridge',
        'yj.zuoCe': 'Build toilet',
        'yj.zhuDi': 'Fill',
        'yj.kaiChi': 'Open pond',
        'yj.faMu': 'Lumbering',
        'yj.kaiQu': 'Canalization',
        'yj.jueJing': 'Dig well',
        'yj.saoShe': 'Sweep house',
        'yj.fangShui': 'Drainage',
        'yj.zaoWu': 'Build house',
        'yj.heJi': 'Close ridge',
        'yj.zaoChuChou': 'Livestock thickening',
        'yj.xiuMen': 'Repair door',
        'yj.dingSang': 'Fix stone',
        'yj.zuoLiang': 'Beam construction',
        'yj.xiuShi': 'Decorate wall',
        'yj.jiaMa': 'Erect horse',
        'yj.kaiShi': 'Opening',
        'yj.guaBian': 'Hang plaque',
        'yj.naChai': 'Accept wealth',
        'yj.qiuCai': 'Seek wealth',
        'yj.kaiCang': 'Open depot',
        'yj.maiChe': 'Buy car',
        'yj.zhiChan': 'Buy property',
        'yj.guYong': 'Hire',
        'yj.chuHuoCai': 'Delivery',
        'yj.anJiXie': 'Build machine',
        'yj.zaoCheQi': 'Build car',
        'yj.jingLuo': 'Build loom',
        'yj.yunNiang': 'Brew',
        'yj.zuoRan': 'Dye',
        'yj.guZhu': 'Cast',
        'yj.zaoChuan': 'Build boat',
        'yj.geMi': 'Harvest honey',
        'yj.zaiZhong': 'Farming',
        'yj.quYu': 'Fishing',
        'yj.jieWang': 'Netting',
        'yj.muYang': 'Graze',
        'yj.anDuiWei': 'Build rub',
        'yj.xiYi': 'Learn',
        'yj.ruXue': 'Enter school',
        'yj.liFa': 'Haircut',
        'yj.tanBing': 'Visiting',
        'yj.jianGui': 'Meet noble',
        'yj.chengChuan': 'Ride boat',
        'yj.duShui': 'Cross water',
        'yj.zhenJiu': 'Acupuncture',
        'yj.chuXing': 'Travel',
        'yj.yiXi': 'Move',
        'yj.fenJu': 'Live apart',
        'yj.TiTou': 'Shave',
        'yj.zhengShou': 'Manicure',
        'yj.naChu': 'Feed livestock',
        'yj.buZhuo': 'Catch',
        'yj.tianLie': 'Hunt',
        'yj.jiaoNiuMa': 'Train horse',
        'yj.huiQinYou': 'Meet friends',
        'yj.fuRen': 'Go post',
        'yj.qiuYi': 'See doctor',
        'yj.zhiBing': 'Treat',
        'yj.ciSong': 'Litigation',
        'yj.qiJiDongTu': 'Lay foundation',
        'yj.poWuHuaiYuan': 'Demolish',
        'yj.gaiWu': 'Build house',
        'yj.zaoCangKu': 'Build depot',
        'yj.liQuanJiaoYi': 'Covenant trade',
        'yj.jiaoYi': 'Trade',
        'yj.liQuan': 'Covenant',
        'yj.anJi': 'Install machine',
        'yj.huiYou': 'Meet friends',
        'yj.qiuYiLiaoBing': 'Seek treatment',
        'yj.zhuShi': 'Everything Sucks',
        'yj.yuShi': 'Do nothing else',
        'yj.xingSang': 'Funeral',
        'yj.duanYi': 'Block ant hole',
        'yj.guiXiu': 'Place beam',
        'xx.bi': 'Finish',
        'xx.yi': 'Wing',
        'xx.ji': 'Sieve',
        'xx.kui': 'Qui',
        'xx.gui': 'Ghost',
        'xx.di': 'Foundation',
        'xx.xu': 'Virtual',
        'xx.wei': 'Danger',
        'xx.zi': 'Mouth',
        'xx.zhen': 'Cross-bar',
        'xx.dou': 'Fight',
        'xx.lou': 'Weak',
        'xx.liu': 'Willow',
        'xx.fang': 'House',
        'xx.xin': 'Heart',
        'xx.shi': 'Room',
        'xx.can': 'Join',
        'xx.jiao': 'Horn',
        'xx.niu': 'Ox',
        'xx.vei': 'Stomach',
        'xx.xing': 'Star',
        'xx.zhang': 'Chang',
        'xx.tail': 'Tail',
        'xx.qiang': 'Wall',
        'xx.jing': 'Well',
        'xx.kang': 'Kang',
        'xx.nv': 'Female',
        'xx.mao': 'Mao',
        'sz.chun': 'Spring',
        'sz.xia': 'Summer',
        'sz.qiu': 'Autumn',
        'sz.dong': 'Winter',
        'yx.shuo': 'New',
        'yx.eMeiXin': 'New waxing',
        'yx.eMei': 'Waxing',
        'yx.xi': 'Evening',
        'yx.shangXian': 'First quarter',
        'yx.jiuYe': 'Nine night',
        'yx.night': 'Night',
        'yx.jianYingTu': 'Gibbous',
        'yx.xiaoWang': 'Little full',
        'yx.wang': 'Full',
        'yx.jianKuiTu': 'Disseminating',
        'yx.xiaXian': 'Third quarter',
        'yx.eMeiCan': 'Waning waxing',
        'yx.can': 'Waning',
        'yx.xiao': 'Daybreak',
        'yx.hui': 'Obscure',
        'ny.sangZhe': 'Cudrania',
        'ny.baiLa': 'Wax',
        'ny.yangLiu': 'Willow',
        'ny.jinBo': 'Foil',
        'ny.haiZhong': 'Sea',
        'ny.daHai': 'Ocean',
        'ny.shaZhong': 'Sand',
        'ny.luZhong': 'Stove',
        'ny.shanXia': 'Piedmont',
        'ny.daLin': 'Forest',
        'ny.pingDi': 'Land',
        'ny.luPang': 'Roadside',
        'ny.biShang': 'Wall',
        'ny.jianFeng': 'Blade',
        'ny.shanTou': 'Hilltop',
        'ny.fuDeng': 'Light',
        'ny.jianXia': 'Valleyn',
        'ny.tianHe': 'River',
        'ny.chengTou': 'City',
        'ny.daYi': 'Post',
        'ny.chaiChuan': 'Ornaments',
        'ny.quanZhong': 'Spring',
        'ny.daXi': 'Stream',
        'ny.wuShang': 'Roof',
        'ny.piLi': 'Thunderbolt',
        'ny.tianShang': 'Sky',
        'ny.songBo': 'Coniferin',
        'ny.shiLiu': 'Pomegranate',
        'ny.changLiu': 'Flows'
      }
    };

    var _objs = {
      'LunarUtil': LunarUtil,
      'SolarUtil': SolarUtil,
      'TaoUtil': TaoUtil,
      'FotoUtil': FotoUtil,
      'NineStarUtil': NineStarUtil
    };
    var _dictString = {
      'LunarUtil': {
        'TIAN_SHEN_TYPE': {},
        'TIAN_SHEN_TYPE_LUCK': {},
        'XIU_LUCK': {},
        'LU': {},
        'XIU': {},
        'SHA': {},
        'POSITION_DESC': {},
        'NAYIN': {},
        'WU_XING_GAN': {},
        'WU_XING_ZHI': {},
        'SHOU': {},
        'GONG': {},
        'FESTIVAL': {},
        'ZHENG': {},
        'ANIMAL': {},
        'SHI_SHEN': {},
        'XIU_SONG': {}
      },
      'SolarUtil': {
        'FESTIVAL': {}
      },
      'TaoUtil': {
        'BA_HUI': {},
        'BA_JIE': {}
      }
    };
    var _dictNumber = {
      'LunarUtil': {
        'ZHI_TIAN_SHEN_OFFSET': {},
        'CHANG_SHENG_OFFSET': {}
      }
    };
    var _dictArray = {
      'LunarUtil': {
        'ZHI_HIDE_GAN': {}
      }
    };
    var _arrays = {
      'LunarUtil': {
        'GAN': [],
        'ZHI': [],
        'JIA_ZI': [],
        'ZHI_XING': [],
        'XUN': [],
        'XUN_KONG': [],
        'CHONG': [],
        'CHONG_GAN': [],
        'CHONG_GAN_TIE': [],
        'HE_GAN_5': [],
        'HE_ZHI_6': [],
        'SHENGXIAO': [],
        'NUMBER': [],
        'POSITION_XI': [],
        'POSITION_YANG_GUI': [],
        'POSITION_YIN_GUI': [],
        'POSITION_FU': [],
        'POSITION_FU_2': [],
        'POSITION_CAI': [],
        'POSITION_TAI_SUI_YEAR': [],
        'POSITION_GAN': [],
        'POSITION_ZHI': [],
        'JIE_QI': [],
        'JIE_QI_IN_USE': [],
        'TIAN_SHEN': [],
        'SHEN_SHA': [],
        'PENGZU_GAN': [],
        'PENGZU_ZHI': [],
        'MONTH_ZHI': [],
        'CHANG_SHENG': [],
        'HOU': [],
        'WU_HOU': [],
        'POSITION_TAI_DAY': [],
        'POSITION_TAI_MONTH': [],
        'YI_JI': [],
        'LIU_YAO': [],
        'MONTH': [],
        'SEASON': [],
        'DAY': [],
        'YUE_XIANG': []
      },
      'SolarUtil': {
        'WEEK': [],
        'XINGZUO': []
      },
      'TaoUtil': {
        'AN_WU': []
      },
      'FotoUtil': {
        'XIU_27': []
      },
      'NineStarUtil': {
        'NUMBER': [],
        'WU_XING': [],
        'POSITION': [],
        'LUCK_XUAN_KONG': [],
        'YIN_YANG_QI_MEN': [],
        'COLOR': []
      }
    };

    var _updateArray = function(c) {
      var v = _arrays[c];
      var o = _objs[c];
      for (var k in v) {
        var arr = v[k];
        for (var i = 0, j = arr.length; i < j; i++) {
          o[k][i] = arr[i].replace(/{(.[^}]*)}/g, function($0, $1) {
            return _getMessage($1);
          });
        }
      }
    };

    var _updateStringDictionary = function(c) {
      var v = _dictString[c];
      var o = _objs[c];
      for (var k in v) {
        var dict = v[k];
        for (var key in dict){
          var i = key.replace(/{(.[^}]*)}/g, function($0, $1) {
            return _getMessage($1);
          });
          o[k][i] = dict[key].replace(/{(.[^}]*)}/g, function($0, $1) {
            return _getMessage($1);
          });
        }
      }
    };

    var _updateNumberDictionary = function(c) {
      var v = _dictNumber[c];
      var o = _objs[c];
      for (var k in v) {
        var dict = v[k];
        for (var key in dict){
          var i = key.replace(/{(.[^}]*)}/g, function($0, $1) {
            return _getMessage($1);
          });
          o[k][i] = dict[key];
        }
      }
    };

    var _updateArrayDictionary = function(c) {
      var v = _dictArray[c];
      var o = _objs[c];
      for (var k in v) {
        var dict = v[k];
        for (var key in dict){
          var x = key.replace(/{(.[^}]*)}/g, function($0, $1) {
            return _getMessage($1);
          });
          var arr = dict[key];
          for (var i = 0, j = arr.length; i < j; i++) {
            arr[i] = arr[i].replace(/{(.[^}]*)}/g, function($0, $1) {
              return _getMessage($1);
            });
          }
          o[k][x] = arr;
        }
      }
    };

    var _update = function() {
      var c;
      for (c in _arrays) {
        _updateArray(c);
      }
      for (c in _dictString) {
        _updateStringDictionary(c);
      }
      for (c in _dictNumber) {
        _updateNumberDictionary(c);
      }
      for (c in _dictArray) {
        _updateArrayDictionary(c);
      }
    };

    var _setLanguage = function(lang) {
      if (_messages[lang]) {
        _lang = lang;
        _update();
      }
    };

    var _getLanguage = function() {
      return _lang;
    };

    var _setMessages = function(lang, messages) {
      if (!messages) {
        return;
      }
      if (!_messages[lang]) {
        _messages[lang] = {};
      }
      for (var key in messages) {
        _messages[lang][key] = messages[key];
      }
      _update();
    };

    var _getMessage = function(key) {
      var s = _messages[_lang][key];
      if (undefined === s) {
        s = _messages[_defaultLang][key];
      }
      if (undefined === s) {
        s = key;
      }
      return s;
    };

    var _initArray = function(c) {
      var v = _arrays[c];
      var o = _objs[c];
      for (var k in v) {
        v[k].length = 0;
        var arr = o[k];
        for (var i = 0, j = arr.length; i < j; i++) {
          v[k].push(arr[i]);
        }
      }
    };

    var _initDictionary = function(c, type) {
      var v;
      switch(type){
        case 'string':
          v = _dictString[c];
          break;
        case 'number':
          v = _dictNumber[c];
          break;
        case 'array':
          v = _dictArray[c];
          break;
        default:
      }
      var o = _objs[c];
      for (var k in v) {
        var dict = o[k];
        for (var key in dict) {
          v[k][key] = dict[key];
        }
      }
    };

    var _init = function() {
      if (_inited) {
        return;
      }
      _inited = true;
      var c;
      for (c in _arrays) {
        _initArray(c);
      }
      for (c in _dictString) {
        _initDictionary(c, 'string');
      }
      for (c in _dictNumber) {
        _initDictionary(c, 'number');
      }
      for (c in _dictArray) {
        _initDictionary(c, 'array');
      }
      _setLanguage(_defaultLang);
    };
    _init();
    return {
      getLanguage:function(){return _getLanguage();},
      setLanguage:function(lang){_setLanguage(lang);},
      getMessage:function(key){return _getMessage(key);},
      setMessages:function(lang,messages){_setMessages(lang,messages);}
    };
  })();
  return {
    ShouXingUtil:ShouXingUtil,
    SolarUtil:SolarUtil,
    LunarUtil:LunarUtil,
    FotoUtil:FotoUtil,
    TaoUtil:TaoUtil,
    NineStarUtil:NineStarUtil,
    Solar:Solar,
    Lunar:Lunar,
    Foto:Foto,
    Tao:Tao,
    NineStar:NineStar,
    EightChar:EightChar,
    SolarWeek:SolarWeek,
    SolarMonth:SolarMonth,
    SolarSeason:SolarSeason,
    SolarHalfYear:SolarHalfYear,
    SolarYear:SolarYear,
    LunarMonth:LunarMonth,
    LunarYear:LunarYear,
    LunarTime:LunarTime,
    HolidayUtil:HolidayUtil,
    I18n: I18n
  };
});
;
/* 原创七言句及当代解读。分隔符左侧用作检索键，不参与排盘。 */
(function (root) {
  'use strict';
  function rows(raw) {
    return Object.fromEntries(raw.trim().split('\n').map(line => {
      const [key, ...text] = line.trim().split('|');
      return [key, text];
    }));
  }
  const stems = rows(`
甲|长松拔地穿云去|长松向上，枝条却不能各自为主。你若有好几个想去的方向，先认准一件值得做十年的事，让别的本领绕着它长。
乙|青藤绕石寻高处|藤蔓会拐弯，也能登高。遇上正面走不通的事，你的长处在于换一条路，或找到一个可以借力的支点。
丙|一轮晓日开千嶂|日出时，山路一同显出来。你有把事情讲明、把人带动起来的潜力。越是兴头上，越要给安静的人留一句话的空当。
丁|书窗一点灯如豆|窗边的火只照亮几页纸，恰够人读完一本书。你适合细水长流地用功，也容易注意到旁人略过的细处。
戊|千峰不动云来去|云来云往，山仍在原处。你能在意见纷杂时守住主意。若原先的条件已经变了，也值得重新量一次山路。
己|一畦细土藏千种|泥土看似平常，却能把种子养成收获。你擅长照料尚未成形的事情，尤其要记得给自己的那一畦也留出工夫。
庚|百炼青锋初出匣|刀锋在磨石上才见分晓。你适合在实做中校正判断，遇到乱局也敢下决心。下刀前先问清哪一部分必须保留。
辛|素镜新磨尘影尽|镜面一净，细处便清楚了。你对分寸和品质有自己的眼光。把这份挑剔用在最要紧的一处，往往就能见出不同。
壬|大江回抱千山转|江水绕山，仍向远处流。你善于把不同来路的人和消息连在一起。越是路多，越要说得清自己想去的地方。
癸|一帘细雨沾庭草|细雨入夜，天亮才看得出润了多少土地。你善于察觉微小的变化，有些心意若只藏在细节里，对方未必读得懂。
`);
  // 取四时中的一幅景，不据单一季节断强弱或喜忌。
  const seasons = rows(`
木春|春木向阳|新芽犹待几分阳|春木有生意，也有余寒。刚见起色时，先看哪些条件能让它持续生长，别急着把枝叶铺得太开。
木夏|绿荫听雨|一溪清润送微凉|夏木枝繁，最怕忙到根下缺水。手里的事情一多，先给最重要的那件留出固定时间。
木秋|秋木成材|风过疏林见栋梁|叶落后才看清木材的纹理。经历了一段积累，此时最有价值的事，可能是删去旁枝，留下一件成品。
木冬|归根候春|根藏深雪待朝阳|冬木把生机收在根里。暂时看不到进展时，练一门日后会反复用到的本领，远比四处求快更合这一象。
火春|春焰新生|轻掩春帘护寸光|春风里的一点火苗，要护着才能长明。新起的兴致若有一件每天都能做完的小事托住，就容易走得更远。
火夏|长夏得雨|云送甘霖洗暑光|盛夏的火已经够旺，一场雨才显得可贵。急着定夺时，给自己留一晚冷静，次日再看哪些话仍愿说出口。
火秋|秋灯续焰|秋深添炭夜初长|秋风渐凉，火要有后续的燃料。一时热闹过后，谁还愿意投入时间，谁才是可以长久同行的人。
火冬|寒夜守灯|一炉温意抵严霜|冬夜护火，挡风比添柴更急。精力有限时，把最容易打断你的那件琐事先移开。
土春|冻土初开|东风解冻好耕桑|土地刚化开，适合试种。心里没底的计划，先拿很小的一块地方试一回，看看究竟缺了什么。
土夏|甘霖入畦|一犁甘雨入田香|暑土得雨，紧实的土块才松得开。若越使劲越难动，不妨先补齐欠缺的条件，再接着做。
土秋|晴雨知时|半畦晴色半畦凉|秋田要分清哪一块该收、哪一块还需养。手上几件事进度不同，不必逼它们同一天见成果。
土冬|寒田待暖|雪下深藏一脉阳|冻土下仍有生机。遇到外部条件暂时不许的事，可以先备好材料，想清楚看到什么信号再动手。
金春|春山蕴玉|春山深处玉初藏|春金藏在土中，质地还要慢慢显出来。一门手艺刚入门时，找个好样本细细拆解，比急着证明自己更有用。
金夏|炉边知度|炎天淬炼要清凉|盛暑中的金，关键在火候。紧张的磨炼过后，留一段空白复看，才看得出哪些功夫真的长在了身上。
金秋|秋金出匣|几番锤炼始生光|秋金可成器，先要知道做成什么器。把作品交到会用它的人手里试一试，长短便一目了然。
金冬|雪中藏锋|寒深敛彩待晴阳|深冬的金暂收光彩。有人催你表态时，先问事实够不够支撑判断，晚一步开口也有分量。
水春|春江有岸|两岸新堤护水长|春水解冻，河岸给它方向。新想法多起来时，先定下一段期限，看其中哪一个能走完全程。
水夏|旱溪逢雨|暑天一雨涨池塘|夏水易耗，遇雨才有补给。若一直在给别人帮忙，给自己的休息也留一个不被占用的时段。
水秋|秋水澄明|天高云散水生光|秋水一澄，深浅都看得见。把亲眼所见与听来的说法分开，有件让你犹豫的事或许会简单很多。
水冬|冰河待渡|冰开须借一分阳|水在严寒中也会凝住。想让停着的事再度流动，先找一个最容易谈拢的小问题，从那里破冰。
`);
  const links = rows(`
申子辰|数派清流归一壑|几股水汇到一起才走得远。散在各处的经验若能用来解决同一个问题，便能互相成全。
亥卯未|千枝共借一庭雨|一场雨能养满庭的树。与其各自从头摸索，不妨把大家都用得上的办法整理出来，彼此借力。
寅午戌|众炬相传明远路|火把一程程传下去，路才亮得久。把已经会的事教给另一个人，也让自己有余力走下一程。
巳酉丑|众手磨成一面镜|一面好镜要经几道工。各有所长的人若先商量好怎样才算做完，合力就会比各做各的更出色。
子午|两岸潮声催解缆|两股力量都在催你。先分辨哪一件真有期限，哪一件只是旁人着急，再决定为哪一边先解缆。
丑未|旧径新畦分两处|熟悉的路和新开的田各有牵挂。可以给新方向一小块试验的地方，等有了收成再考虑扩大。
寅申|行到山回须换辙|想向前走，却碰上山势转弯。目的可以保留，原先那套方法则值得换一换，尤其别把改道当作失败。
卯酉|花影横窗催取舍|一边想留住盛开的花，一边盼着早些结果。若两愿难全，想想哪一件过了时节最难重来。
辰戌|风翻旧页开新卷|旧事未结，新事已到。先说清上一段做到哪里算交代完，下一步才能走得轻。
巳亥|舟逢逆浪宜收棹|逆风里急着划船，容易白费气力。先听清反对声中哪一条是实情，再判断该等风还是换一条水道。
子丑|静水依堤成一碧|水有岸，才映得出完整的天。相互照应也要有边界，越亲近越值得把自己的难处说明白。
寅亥|山泉暗入林间去|泉水入林，帮忙的人未必站在明处。不妨找出那位常替你补上细节的人，把感谢说给对方听。
卯戌|花径相逢同驻足|因为一件共同在意的小事停下脚步，往往比刻意套近乎更容易交心。留意谁和你在同一处放慢了脚步。
辰酉|云开共照一泓水|云散以后，两人终于能看同一片水。意见不同时，找一件双方都能亲自核对的事，话就有了落脚处。
巳申|曲径相通山外路|两条看似相反的路，可能通向同一个地方。先问彼此想解决什么，再谈各自的做法。
午未|并辔徐行过柳岸|并肩走得远，要肯等一等步子慢的人。遇到长久的约定，先试一段双方都自在的节奏。
`);
  const places = rows(`
子|墨池|墨池留白容新笔|落笔时肯留白，后来才有地方添新意。替尚未出现的机会保留一点余地。
丑|柳岸|柳岸低垂舟可系|柳岸能停船。给忙乱的日子找一件固定可做的小事，让自己随时有处靠岸。
寅|广谷|谷口风来闻远响|谷中有回声。把一个主意讲给不同经历的人听，留意哪一句得到了意外的回应。
卯|琼林|百花各有含苞日|一林花木各有花期。衡量进步时，回头看看自己去年最难做到的那件事。
辰|草泽|草泽深时寻旧迹|草深会遮路。拿不准下一步时，找回上一次奏效的条件，看看今天还剩下几分。
巳|大驿|驿路逢人先问渡|驿站是来往消息汇集的地方。出发前请教一个刚从那条路回来的人，往往能少绕一弯。
午|烽堠|高台望远知风色|高台看得远，也最先受风。替人拿主意之前，先给最坏的情况留一条退路。
未|花园|满园花木勤疏理|花园要常常疏枝。把一件已经不合时宜的安排放下，给真正想养的花腾一块地方。
申|名都|长街百铺凭君择|走进热闹的长街，人人都说自家好。出门前先想清楚自己来找什么。
酉|寺钟|一杵疏钟穿暮霭|钟声不必密，听得清就够了。想让一句话被记住，试着把最要紧的意思单独说出来。
戌|烧原|野火过原留宿种|草木退去才看清地面。结束一件事时，留住其中下次仍能用的经验。
亥|悬河|水落千岩终入海|水从高处落下，终有去处。思绪一多，先把它们写在一页纸上，再找共同的方向。
`);
  const endings = rows(`
比肩|并肩各有一程长|同路人能替你壮胆，方向仍要自己选。若无人同行也愿意做的事，值得多给些时间。|各凭一技立同行|和能力相近的人共事，最能看出自己的长处。试着独立负责一块能说清成果的工作。|两心相敬日方长|好的相处允许两个人各有天地。约一次共同喜欢的活动，也坦然留出各自独处的时间。|往来有据两无妨|朋友相约花钱，最怕默认彼此想法相同。做决定前先说各自舒服的范围。|同窗切磋见短长|找位进度相近的同伴，各自独立解同一道题再交换思路，差异处最值得下功夫。
劫财|众力分明好远航|你能从伙伴那里得到推力，也容易多揽一份责任。答应之前，先说清哪些事各自承担。|同舟先议舵归谁|合作有机会带来进展，开头最该定下的是谁做决定、谁负责收尾。|莫教人语乱心房|旁人的意见多了，反而听不清彼此的意思。挑个安静的时候，直接问问对方怎么想。|公私有界少纷忙|人情和钱搅在一起容易为难。遇到代付或合用的开销，双方先确认金额和期限。|师友相争辨一章|争论会照出理解的盲点。把分歧写成一个能查证的问题，再回到原文找答案。
食神|慢火熬来滋味长|有些本事要在喜欢里慢慢养成。看一件事是否适合长做，可以看无人催促时你还愿不愿意继续。|细磨一艺自生香|适合把熟悉的本领做得精细。选一件常做的作品，按实际用过它的人的意见再改一版。|一蔬一饭见情长|感情容易在平常日子里加深。记住对方随口说起的小喜好，比猜测一句话的深意更有用。|小技经年亦有粮|留意那些已经有人愿意请你再做一次的手艺。算一算花的时间和材料，才看得清实际所得。|讲与人听理自彰|把刚学的内容讲给初学者听。哪一处只能重复书上的词，哪一处就值得重读。
伤官|别开一径见天光|你可能比别人更早看出旧办法的局限。带着一个可试的新办法开口，真知灼见才容易被听见。|巧思先试小文章|发现流程不顺时，做个小样让人实际比较。能看见的改进，比当众指出谁错了更能服人。|直言也可带温良|坦白是长处，语气决定对方能否听完。先说发生了什么，再说自己的感受，给对方回应的空隙。|巧思还须细度量|新点子最容易让人忽略花费。把必要成本和出于兴致想添的东西分开列一遍。|疑处深追自有方|别轻易放过那个让你不服气的结论。找一个反例试试，再写出它成立的条件。
偏财|远客携来别样光|转机有时来自不熟悉的圈子。听听行外人如何处理同一件事，再挑一点带回来试。|门外新朋启一窗|跨行交流可能让你发现原有本领的新用处。找一位不同岗位的人，问问对方最费时的步骤。|偶逢知己莫匆忙|相识时的新鲜感很动人。多看几次日常相处，尤其看双方如何应对一次临时变动。|满街春色细商量|机会看起来多的时候，先弄清哪些只是一次性的进账，别把它们当成长久的余量。|他山一石助文章|换一本不同写法的书，或借另一门课的办法重做旧题。两种解释能对上，理解才更稳。
正财|积少终能满一仓|你要找的踏实感，往往来自看得见的小成果。每周留下一个做完的东西，过些时候再回头数一数。|寸功累处见专长|可靠的交付最能替你说话。把每次做成的事和实际效果记下来，下次便有具体依据。|细水长流暖一堂|这份心意看重能否落在日常。比起许下很远的愿，先把下次见面的安排稳稳做到。|涓滴分明始满塘|看清平日的钱去了哪里，心里才容易有底。翻一遍近期账目，留意那些忘了用途的固定支出。|日添一页满书囊|把进度定到今天能做完的大小。每天留一道旧题复做，月底就能看出哪些知识真正留下了。
七杀|临风握舵辨航向|事情越急，越要分辨最先该做的那一步。先处理会影响全局的难点，其余的可以慢一点。|过岭先询路短长|有难度的任务能磨出本领。接手前先找最可能受阻的环节，确认遇到问题时谁能支援。|疾风过后话衷肠|一着急就容易把关心说成催促。等情绪缓一缓，给彼此各一次完整说出担忧的机会。|急潮来处护行囊|限时和催促容易让人漏看条件。给非必要的大笔开销留一段再考虑的时间。|先攻一隘路方长|把最怕的部分拆出一道典型题，限时独立做完，再看自己卡在知识还是速度上。
正官|心中有尺步安详|在选择多的时候，清楚的原则能替你省力。想一想哪条承诺最值得守，也给意外留些余地。|一诺如期名自扬|适合用可验证的承诺建立信任。动手前就把交付的内容和时间对清楚，有变化尽早说明。|守约方知情意长|你在意的是承诺有回应。把各自理解的认真说具体，看看对见面、联系和未来的期待是否相近。|量入留余心不慌|有些支出早能料到。把一年中固定会遇到的花费写在日历上，临到眼前就少一分慌乱。|循纲提领少迷航|先弄清要达到什么标准。拿一份样题或评分说明，逐条检查自己的答案少了什么。
偏印|独坐听松意自长|你容易从旁人不留意的地方得到启发。给独处留点位置，也给这些灵感找一次落地的机会。|冷门深处有专长|一项很少有人愿意细究的难题，可能正适合你。试着把研究所得写成同伴能用的说明。|莫凭猜想度情长|敏感能让你察觉变化，也可能把沉默读得太深。先说出你看到的细节，再请对方解释。|细看毫厘辨短长|意外开销常藏在小字里。面对陌生的付费方式，留意续费、退出和附加费用。|旁通曲径再归纲|旁读能带来惊喜，也容易走远。每读一段新材料，就写一句它如何回答原来的问题。
正印|前人灯火照行囊|身边也许已有能借鉴的经验。请人讲讲第一次做这件事时犯过的错，往往比只问诀窍有用。|问道归来试一章|向有经验的人请教后，尽快独立做一次。把结果带回去再问，第二回谈话会更有收获。|也将心事与人商|习惯照顾别人，也要让对方知道你需要什么。试着说出一件希望对方为你做的小事。|旧物重寻亦有光|添置新东西之前，先看看手头已经拥有的工具和服务。或许只差学会其中一项功能。|循源读罢见明光|适合顺着资料回到最初的定义。读完合上书，用自己的例子重讲一遍，再核对原文。
`);
  // 行取月干，列取时干。若无时柱，改按年、月二干。
  const overall = rows(`
比劫|同道易逢，主意难同。可与人并肩起步，到了岔路口，仍要自己择路。|有同伴相激，才思更容易显露。平日相互切磋的东西，最有望做成自己的作品。|事常因人而起，成在往来有度。起初靠交情，长久还得靠彼此都认可的分寸。|你既想自作主张，又在意共同的规矩。先立下大家都肯守的约定，反而更能放开手脚。|与人同行时容易得灵感，独处时才想得透。热闹处听见的话，回到灯下再细想一遍。
食伤|有才思，也盼知音。把尚未完工的东西拿给懂行的人看一眼，或许正好补上欠缺的一笔。|才思来得快，心也容易旁骛。能耐住最后那段平淡的功夫，巧思才留得下来。|一技在手，还要遇见用得上它的人。留意旁人反复向你请教的事，那里最值得深耕。|你善于发现旧法的不足，也常受旧法牵绊。先做出一件经得起检验的东西，话才有分量。|心里有想说的话，也有尚未想通的地方。带着自己的疑问去读书，回来往往能讲得更明白。
财星|你看重事情落到实处，身边却各有主意。找一个愿意分担琐碎日常的人，比多得几声赞同更难得。|从寻常难处入手，反能生出巧思。看似不起眼的一点改动，可能是你最有用的本领。|心细，肯经营，容易把零散所得攒成家底。只是处处都求眼前有回报，有时会错过慢熟的果子。|能把琐事做妥，也就容易被托付更重的事。每多接一份信任，先看自己还余几分力气。|你想看见实效，又舍不得放下求知的兴味。把正在学的东西用在眼前的一件小事上，两头都能照顾到。
官杀|一个人担得久了，容易把求助看成示弱。找到能与你各守一端的伙伴，难事也有了转圜。|规矩多的地方，反倒看得出你的巧劲。守住真正的底线，余下的做法可以大胆改。|你在意把责任尽好，也该看清付出的代价。事情能不能长久，要看日常是否还留得下余裕。|遇事肯担，容易把别人的期许也一并背上。分清哪一件真正归自己负责，脚下就稳了。|难题在前，良师在侧。越是被催着拿出答案，越值得回头把根本的道理弄明白。
印星|独自琢磨能入深处，与人对谈能见盲点。找一个敢问你为什么的人，胜过多听一番附和。|积在心里的学问，到了讲给别人听时才见真章。越能说得浅白，越能见出功夫。|所学要有用武之地。把手头已有的经验用来解决一个真难处，下一条路就容易显出来。|你愿意把来龙去脉想透，有时反而迟迟不动。给自己一个明确的交付日期，心思便有了着落。|你的长处在于追根问底，难处也在于总觉得还缺一本书。读到能独立判断时，就可以试着落笔了。
`);
  const book = {stems, seasons, links, places, endings, overall, topics: ['综合','事业','姻缘','财运','学业']};
  if (typeof module === 'object') module.exports = book;
  else root.MingBook = book;
})(globalThis);
;
/* 历法与撰句分离。排盘只用 Civil time (UTC+8)，不读取运行设备的时区。 */
(function (root) {
  'use strict';
  const node = typeof module === 'object';
  const { Solar, Lunar, LunarYear, LunarUtil } = node ? require('./assets/lunar.js') : root;
  const book = node ? require('./verses.js') : root.MingBook;
  const { urls } = node ? require('./catalog.js') : root.MingCatalog;
  const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥', elements = '木火土金水';
  const pad = x => String(x).padStart(2,'0');
  const phase = x => LunarUtil.WU_XING_GAN[x] || LunarUtil.WU_XING_ZHI[x];
  const rootUrl = 'https://zh.wikisource.org/zh-hans/';
  const yuan = rootUrl + '淵海子平#', san = rootUrl + '三命通會/卷二#', four = rootUrl + '三命通會/卷四#';
  const refs = {
    day: ['《渊海子平》论日为主', yuan + '论日为主'],
    hidden: ['《渊海子平》又地支藏遁歌', yuan + '又地支藏遁歌'],
    season: ['《渊海子平》论月令', yuan + '论月令'],
    stem: ['《滴天髓阐微》通神论·天干',urls.di],
    month: ['《子平真诠》论用神',urls.zhen],
    yin: ['《子平真诠》论阴阳生克',urls.yin],
    method: ['《命理约言》看命总法',urls.yue],
    nayin: ['《五行精纪》卷一',urls.jing],
    nayinSan: ['《三命通会》总论纳音',rootUrl+'三命通會/卷一#总论纳音'],
    heaven: ['《淮南子》天文训',rootUrl+'淮南子/天文訓'],
    cycles: ['《五行大义》卷二',rootUrl+'五行大義/2'],
    time: ['《三命通会》论遁月时', san + '论遁月时'],
    place: ['《三命通会》十二支分配地理', san + '十二支分配地理'],
    三合: ['《三命通会》论支元三合', san + '论支元三合'],
    六合: ['《三命通会》论支元六合', san + '论支元六合'],
    相冲: ['《三命通会》论冲击', san + '论冲击'],
    ...Object.fromEntries([...elements].map(x=>[x,['《三命通会》卷四·论'+x, four+'论'+x]]))
  };
  for (const stem of GAN) for (const season of '春夏秋冬') {
    const title='三'+season+stem+phase(stem);
    refs[title]=['《穷通宝鉴》'+title,rootUrl+'穷通宝鉴#'+title];
  }
  const jie=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];
  for(const term of jie) refs[term]=['《月令七十二候集解》'+term,rootUrl+'月令七十二候集解#'+({惊蛰:'驚蟄',芒种:'芒種'}[term]||term)];
  const trines = ['申子辰','亥卯未','寅午戌','巳酉丑'];
  const opposing = ['子午','丑未','寅申','卯酉','辰戌','巳亥'];
  const pairs = ['子丑','寅亥','卯戌','辰酉','巳申','午未'];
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
  // 五行相生次序。同行、我生、我克、克我、生我，分阴阳异同。
  const gods = [['比肩','劫财'],['食神','伤官'],['偏财','正财'],['七杀','正官'],['偏印','正印']];
  const categories=['比劫','食伤','财星','官杀','印星'];
  function relation(a,b) {
    const delta=(elements.indexOf(phase(b))-elements.indexOf(phase(a))+5)%5;
    const same=GAN.indexOf(a)%2===GAN.indexOf(b)%2;
    const x=phase(a),y=phase(b);
    const label=[x+'与'+y+'同属一行',x+'生'+y,x+'克'+y,y+'克'+x,y+'生'+x][delta];
    return {god:gods[delta][same?0:1],label:label+'，阴阳'+(same?'相同':'相异')};
  }
  function links(branches) {
    const hits=[];
    for (const [type,sets] of [['三合',trines],['相冲',opposing],['六合',pairs]]) {
      for (const id of sets) {
        if ([...id].every(z=>branches.includes(z))) hits.push({type,id,label:id+type});
      }
    }
    // 只作文学选材，非命理吉凶的优先级。
    return hits.sort((a,b)=>Number(b.id.includes(branches[2]))-Number(a.id.includes(branches[2])));
  }
  function calculate(input) {
    const {year,month,day,hour,minute}=convert(input,false);
    const unknown=hour===null;
    if (!unknown && (![hour,minute].every(Number.isInteger) || hour<0 || hour>23 || minute<0 || minute>59))
      throw Error('请填写北京时间，或勾选时辰不详。');
    if(year<1901 || year>2099) throw Error('可推算的公历日期为 1901 年至 2099 年，请调整生辰。');
    const instant=(h,m,s)=>Solar.fromYmdHms(year,month,day,h,m,s).getLunar();
    const start=instant(unknown?0:hour,unknown?0:minute,0);
    const end=instant(unknown?23:hour,unknown?59:minute,59);
    function chart(d) {
      const eight=d.getEightChar();
      eight.setSect(2);
      const names=['年柱','月柱','日柱','时柱'];
      const p=[eight.getYear(),eight.getMonth(),eight.getDay()];
      if(!unknown) p.push(eight.getTime());
      const dm=p[2][0], elem=phase(dm);
      const pillars=p.map(([g,z],i)=>({
        name:names[i],g,z,gan:phase(g),zhi:phase(z),hidden:LunarUtil.ZHI_HIDE_GAN[z].join(''),
        god:i===2?'日主':relation(dm,g).god,nayin:LunarUtil.NAYIN[g+z]
      }));
      const m=p[1][1], season='春夏秋冬'[Math.floor(((ZHI.indexOf(m)+10)%12)/3)];
      const branches=p.map(x=>x[1]);
      const matches=links(branches);
      const other=unknown?1:3, g=p[other][0], r=relation(dm,g);
      const tally=Object.fromEntries([...elements].map(e=>[e,[...p.join('')].filter(x=>phase(x)===e).length]));
      return {pillars,dm,elem,season,m,matches,tally,god:r.god,other,g,reason:r.label,
        solar:d.getSolar().toYmd(),lunar:d.getYear()+'年'+d.getMonthInChinese()+'月'+d.getDayInChinese(),
        time:unknown?'时辰不详':pad(hour)+':'+pad(minute)+' '+p[3][1]+'时',
        codes:p.join(' '),prev:d.getPrevJie().getName(),next:d.getNextJie().getName()};
    }
    const first=chart(start);
    const result={input:{...input},charts:[first]};
    if(start.getMonthInGanZhiExact()!==end.getMonthInGanZhiExact() || start.getYearInGanZhiExact()!==end.getYearInGanZhiExact()) {
      const term=start.getNextJie();
      result.change={name:term.getName(),at:term.getSolar().toYmdHms().slice(11)};
      result.charts.push(chart(end));
    }
    return result;
  }
  // 将原典的观察角度放回当前四柱，不依单一条目定格局或吉凶。
  function readings(c) {
    const {m,pillars,dm,elem,season,prev,next}=c;
    const main=pillars[1].hidden[0],visible=pillars.filter((p,i)=>i!==2&&p.g===main);
    const status=visible.length?'也见于'+visible.map(p=>p.name[0]+'干').join('、'):'在已知的其他柱天干中未见';
    const pos=jie.indexOf(prev);
    const label='孟仲季'[pos%3]+season;
    const chapter='三'+season+dm+elem;
    const order=['正','二','三','四','五','六','七','八','九','十','十一','十二'][pos];
    const day=pillars[2];
    return [
      {name:'月支藏干',text:m+'中藏'+[...pillars[1].hidden].join('、')+'。按排盘库的藏干次序，取'+main+phase(main)+'为本气，对'+dm+elem+'日主而言是'+relation(dm,main).god+'。'+main+status+'。这里只核对本气是否在年、月、时干中出现，不凭这一项定格局。',refs:['hidden','month','method']},
      {name:'四时调候',text:'从'+prev+'到下一节'+next+'为'+m+'月，属'+label+'。查《穷通宝鉴》时，可从〈'+chapter+'〉找'+order+'月的论述。这里按交节分月，不能直接套用农历月份。',refs:[prev,chapter]},
      {name:'日主与纳音',text:'单看日干'+dm+'，日主属'+elem+'。把日柱'+day.g+day.z+'作为一组查六十甲子，纳音为'+day.nayin+'。两种名称取法不同，纳音不计入明字五行，也不用于改写判词。',refs:['heaven','nayin','nayinSan']}
    ];
  }
  function read(c,topic='综合') {
    const idx=book.topics.indexOf(topic);
    if(idx<0) throw Error('请选择所问事项。');
    const {dm,elem,m,season,matches,pillars,god,g,other,reason}=c;
    const [l1,e1]=book.stems[dm], [title,l2,e2]=book.seasons[elem+season];
    const hit=matches[0], z=pillars[2].z, [place,scene,thought]=book.places[z];
    const [l3,e3]=hit?book.links[hit.id]:[scene,thought];
    const [l4,e4]=book.endings[god].slice(idx*2,idx*2+2);
    const source=other===3?'时干':'月干';
    const earlier=other===3?1:0;
    const a=gods.findIndex(pair=>pair.includes(pillars[earlier].god));
    const b=gods.findIndex(pair=>pair.includes(god));
    const overall=book.overall[categories[a]][b];
    const overviewRule=(earlier?'月干':'年干')+pillars[earlier].g+'为'+pillars[earlier].god+'（'+categories[a]+'），'+source+g+'为'+god+'（'+categories[b]+'）。总批将两组含义合读，采用本系统撰写的二十五种组合。';
    const lines=[
      {line:l1,text:e1,tag:dm+elem+'日主',why:'日柱为'+dm+z+'，取日干'+dm+'为日主。'+dm+'属'+(GAN.indexOf(dm)%2?'阴':'阳')+elem+'，首句借其气质写景。',refs:['day','stem']},
      {line:l2,text:e2,tag:m+'月 · '+season+elem,why:c.prev+'至'+c.next+'为'+m+'月。以月支定四时，再将日主的'+elem+'放在'+season+'季里取象。',refs:['season',elem]},
      {line:l3,text:e3,tag:hit?hit.label:z+' · '+place,why:hit?'地支见'+[...hit.id].join('、')+'，取'+hit.type+'的'+({三合:'汇聚',相冲:'相向',六合:'相合'})[hit.type]+'之意。这里只作比喻，不据此断吉凶或合化。':'所见地支没有成组的三合、六冲或六合，改用日支“'+z+'”的地理意象“'+place+'”入句。',refs:[hit?hit.type:'place']},
      {line:l4,text:e4,tag:topic+' · '+god,why:(other===1?'时辰不详，改取月干。':'')+'日干'+dm+elem+'与'+source+g+phase(g)+'，'+reason+'，按十神通称为'+god+'。末句据此回应所问。',refs:['cycles','yin']}
    ];
    return {title,topic,overall,overviewRule,lines,readings:readings(c),poem:lines.map((x,i)=>x.line+(i%2?'。':'，')).join('\n')};
  }
  const api={calculate,read,convert,months,refs,relation,links,topics:book.topics,dayNames:LunarUtil.DAY,branches:ZHI};
  if(node) module.exports=api;
  else root.GuanMing=api;
})(globalThis);
;
/* 依通行卦序自撰的大象读法。 */
(function(root,rows){if(typeof module==='object')module.exports=rows;else root.YiGloss=rows})(globalThis,
[["乾","乘风振翼向朝阳","天空昼夜运转，志向也要靠日常功夫托住。挑一件最能长本领的事，给它留出每天的头一个钟点。"],
 ["坤","厚土无声育稻粱","沃土肯接住不同的种子。别人托付新事时，听完来意再看自己尚有几分余力，接下的便细心照料。"],
 ["屯","云拥春雷草破荒","春雷响过，嫩芽还要顶开泥土。开头千头万绪，找个熟悉门道的人一起理出第一步，做完再铺开。"],
 ["蒙","泉出青山问路长","山泉刚出石缝，还在寻找河道。把最不懂的一点写成具体问题，请人示范一回，再亲手重做一遍。"],
 ["需","云深未雨且备粮","云已聚拢，雨何时落还说不准。等答复的日子里，先备好后面要用的东西，也给自己约个再问的日期。"],
 ["讼","云升水落各殊方","云往高处升，水朝低处流，两人的主张也可能各奔一方。翻出最初的约定，圈出彼此理解有别的几个字再谈。"],
 ["师","地脉潜流聚八方","地底的水各有来路，汇到一处才有力量。众人合做一件事，先推举能服众的人，把分工当面说清。"],
 ["比","涓涓相汇满陂塘","水沿着地势汇在一起。想找长久的伙伴，不妨先合做一件小事，看双方能否守时，也看出了差错谁肯担待。"],
 ["小畜","风收薄霭待天光","风把云聚了起来，离落雨还差一点。手里的条件尚未齐备，先补上最容易忽略的一项，别急着许诺日期。"],
 ["履","虎尾徐行步有章","从虎尾旁经过，一步也马虎不得。到陌生场合办事，先打听规矩和各人权限，再开口提出自己的请求。"],
 ["泰","天地通时百草芳","天地之气相通，草木才有舒展的余地。趁大家都愿意交谈，把平日难说的事提出来，一起定个办法。"],
 ["否","云隔重关暂敛芒","天高地远，消息一时传不过去。话递出去几回都没回音，可以先收住新增的承诺，保全自己能做的部分。"],
 ["同人","旷野联灯照四方","两盏灯隔着旷野也能彼此照见。把想做的事公开讲清楚，给平时少有来往、却志趣相投的人留个位置。"],
 ["大有","日满高天万户光","日光普照，各家都得了亮。手头宽裕或有了成绩，记得把出力者的名字写全，让功劳和所得彼此相称。"],
 ["谦","山藏地底不争芒","高山也肯藏身土下。听见赞许，坦然领下属于自己的那份，再把台前没被看见的功夫讲给大家听。"],
 ["豫","春雷动地鼓声扬","春雷一起，人也跟着振奋。趁兴致正浓，把下一次相聚的日子和各人愿做的小事约好，让热情有个去处。"],
 ["随","雷歇平湖月满窗","暮色降临，湖中的雷声也歇了。今天若已尽力，不妨顺着时辰收工，把难下的决定留到明早再看。"],
 ["蛊","风穿旧屋检危梁","风过山下的旧屋，才听见哪根梁在响。遇到反复出现的麻烦，沿着上一次出错的经过，找出最早的疏漏。"],
 ["临","近水方知岸短长","走到泽边，才看清岸线如何曲折。想替人出主意，先到对方平日做事的地方看看，请他讲最难的一步。"],
 ["观","风过千畴辨稻香","风走遍田野，捎来各处不同的消息。下结论之前，多走一处、多问一人，尤其听听与自己预想相反的见闻。"],
 ["噬嗑","硬壳敲开果仁香","果核横在齿间，咬得开才尝得到果仁。事情迟迟谈不拢，把唯一卡住的条件单列出来，按原先说好的规则办。"],
 ["贲","山前灯火映新妆","灯火照亮山纹，远看格外动人。润饰言辞或外观之前，先让人看清最重要的内容，别让花样遮住了本意。"],
 ["剥","山石渐崩先固墙","山石渐渐剥落，底下的土更要护住。手头的事接连缩减时，先保留维持日常所必需的部分，再谈扩展。"],
 ["复","地底微雷唤一阳","第一声雷还藏在地下，春意已悄悄回转。要重拾停过的事，从当初做得最顺手的一小段开始，慢慢找回节奏。"],
 ["无妄","雷催时雨润农桑","雷声应时而来，庄稼也按节候生长。眼前若有意外，先核实发生了什么，别急着替旁人揣测动机。"],
 ["大畜","胸藏万卷蓄锋芒","山间能容一片天，人的见识也能越积越深。挑一件前人办过的相似事情，连同失败的经过一并读完。"],
 ["颐","一言一饭细思量","口能进食，也能出言。想想每天听进了哪些话，又把哪些话传给了别人，来路不清的消息先停在自己这里。"],
 ["大过","众肩齐护一危梁","屋梁已经压弯，再添一点也吃力。把肩上的事情摊开，找出最能减轻负担的一件，协商延期或请人分担。"],
 ["坎","重滩稳渡莫争航","水过一滩又逢一滩，难处可能接连出现。把上次脱困的步骤记下来，每走一段都确认还有稳妥的落脚处。"],
 ["离","一灯传焰满庭光","火有所依，光才能相续。想让一门手艺传下去，把最难说清的步骤亲手演一遍，再请接手的人做给你看。"],
 ["咸","一泓山泽纳云光","山顶的水面空明，云影才能落进去。想听到别人的真心话，问完就静一静，别急着替对方补完下半句。"],
 ["恒","风雷几度守帆樯","风向时有变化，船仍可朝原定的地方行。给长久的打算定一条能坚持的底线，忙起来也留一小段时间去做。"],
 ["遁","退入青山路更长","山与天渐行渐远，退一步也能留住从容。遇上无休止的纠缠，简短说明自己的界限，减少不必有的接触。"],
 ["大壮","雷动长空不逞强","雷在高天，声势正盛。此时你的话分量更重，做决定前留出片刻，让最不方便开口的人也能说出顾虑。"],
 ["晋","旭日升时万里光","朝阳越过地平线，许多东西开始看得清。想争取下一步机会，选一件最能说明本领的成果，讲清自己做了什么。"],
 ["明夷","日落深山护烛光","太阳沉入地平线，屋里仍可留一盏灯。周围听不进不同意见时，把观察好好记下，另找合适的时机商谈。"],
 ["家人","炉边一诺暖厅堂","炉火生风，家里一句话也会牵动旁人。与亲近的人商量一件常做的家务，说清轮到谁、何时做，再照约定去做。"],
 ["睽","灯高水静各生光","火焰向上，泽水向下，彼此看法有别很自然。先找出双方都想办成的那件事，做法上容许各试一条路。"],
 ["蹇","山回水阻问津梁","山路遇水，眼前的捷径可能已走不通。停下来查清自己欠缺什么，向熟悉这段路的人问问有没有别的走法。"],
 ["解","雷过疏林雨送凉","一场雷雨散去闷热，积久的结也有松动之时。误会若已说开，约好怎样补救，就让旧话停在这里。"],
 ["损","少取一瓢泽水长","山下的水有尽头，少舀一瓢便多一分余地。冲动时想立刻得到的东西，隔一晚再看是否还那么需要。"],
 ["益","风雷相助百苗长","风雷相伴，秧苗趁势长高。身边有人把同一件事做得更好，不妨请他教你其中一招，今天就拿来试试。"],
 ["夬","水满高堤宜早商","水蓄到高处，总要有条出路。拖延已久的决定若有了足够依据，就把理由公开讲明，也安排好受影响的人。"],
 ["姤","风递他乡一缕香","风从天底下吹来，捎着意想不到的新消息。偶遇的人或机会很吸引你时，先多了解一层来历，再谈长久的约定。"],
 ["萃","众水归湖共护塘","水聚成湖，岸边的准备也要跟上。召集许多人做事，除了商量相聚的日子，还要约好临时有变时由谁通知。"],
 ["升","破土新枝日向阳","嫩木从地下钻出来，每天只长一点。把想登上的高度分成几级，先选一个本月就能看出进步的小目标。"],
 ["困","泽枯留水护新秧","泽水渐少，有限的水要留给最值得养的秧苗。处处受限时，先认清哪件事不能放下，其余的容许自己暂缓。"],
 ["井","修绳汲水润邻乡","老井常在，绳短桶漏仍然打不上水。大家共用的东西若久无人管，找出最先坏的那一处，约好以后谁来照料。"],
 ["革","泽底燃薪易旧章","水火相遇，旧有的平衡开始改变。打算更换用惯的做法，先向受影响的人讲清缘由，再定一个大家来得及准备的日子。"],
 ["鼎","百味同炉各有香","鼎中调和百味，先得把鼎安放稳当。几个人合做新事，先说好谁掌火候、谁添材料，各人的长处才用得上。"],
 ["震","惊雷过耳定行藏","接连的雷声让人一惊，也提醒人留神。意外消息传来时，先稳住手上在做的事，等核实消息再决定去留。"],
 ["艮","山外重山止有方","前面一山又一山，走到哪里停也要心中有数。给眼前这件事定一个完成标准，到了就收手，别无休止地添改。"],
 ["渐","山上青松岁岁苍","山上的树一年添一圈年轮。想让一段关系更亲近些，先看前一步是否已经站稳，给彼此适应的工夫。"],
 ["归妹","携手还须计久长","雷声掠过湖面，初遇的激动终会平静。结伴之前，聊聊日常怎样相处，也说说将来遇到分歧时该怎样商量。"],
 ["丰","雷电交辉照八荒","雷电齐至，四野一时亮透。趁人手和消息都齐全，把积压的疑问核对清楚，并把这次的判断依据留下来。"],
 ["旅","山头客火照行囊","山上的火照亮一程，行旅之人还得换地方。到了新环境，先问清本地习惯，把随身要紧的东西收在一处。"],
 ["巽","风穿细隙满回廊","风一阵阵吹进长廊，细小的缝隙也能通达。传话时把要紧处讲得简明，再听收话人复述一遍，看意思是否传到。"],
 ["兑","两泽相通笑语长","相连的湖泽彼此滋润，朋友也能在谈笑之间互相启发。下次见面，带一个真正好奇的问题，交换各自试过的办法。"],
 ["涣","风吹浪散望归樯","风吹水面，波纹渐渐散开。人心涣散时，找回当初相聚的缘由，邀大家先来做一件都还在意的小事。"],
 ["节","一池春水有堤防","水有堤岸，才蓄得住也放得出。给时间或开销定个能长久守住的限度，遇到特殊情况也留一点调整的空隙。"],
 ["中孚","风行泽面动心房","风看不见，湖上的波纹却是真切的。要让人信任你，先兑现一件答应过的小事，若有耽搁也及早相告。"],
 ["小过","低飞小翼避风狂","小鸟贴近地面飞，容易找到落脚的枝头。眼下不妨把步子放小，信件多核一遍，见人多问一声，先把细处做好。"],
 ["既济","舟抵前湾系岸旁","船已经渡过河，系牢缆绳才算妥当。事情刚做成时，趁记忆还新，把最后的检查和交接再过一遍。"],
 ["未济","隔水灯明莫急航","隔岸的灯已看得见，脚下还有一段水路。临近完成时，把剩下的事项一一分清先后，尤其别省去最后那次核对。"]]
);
;
/* 观命笺 · 十门。模型只依赖给定的时间和爻值，生成器不读系统时钟、不取随机数。 */
(function(root){
'use strict';
const node=typeof module==='object';
const G=node?require('./engine.js'):root.GuanMing;
const B=node?require('./verses.js'):root.MingBook;
const C=node?require('./catalog.js'):root.MingCatalog;
const {Solar,LunarUtil:L}=node?require('./assets/lunar.js'):root;
const gloss=node?require('./gloss.js'):root.YiGloss;
const gan='甲乙丙丁戊己庚辛壬癸',z=G.branches,ph='木火土金水',numbers='零一二三四五六七八九十';
const mod=(x,n)=>(x%n+n)%n,arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const gz=i=>gan[i%10]+z[i%12],cycle=arr(60,gz),el=x=>L.WU_XING_GAN[x]||L.WU_XING_ZHI[x];
const rel=(x,y)=>mod(ph.indexOf(y)-ph.indexOf(x),5);
const relation=(x,y)=>[x+'行相和',x+'生'+y,x+'克'+y,y+'克'+x,y+'生'+x][rel(x,y)];
const line=(tag,[line,text],context='')=>({tag,line,text:context+text});
const table=(title,head,rows)=>({title,head:head.split(' '),rows});
const branch=(b,tag,context)=>line(tag,B.places[b].slice(1),context);
const lights=[
 ['风过疏林新叶展','树木向外抽枝，能长到哪里，得试过才知道。先留一小块地方，容许新想法生根。'],
 ['一灯照见满庭花','灯光让细处显形。若心中已有想法，挑最能说明它的一个例子给人看。'],
 ['平畴雨足待新禾','沃土要靠年年照料。手里的事若进展缓慢，先看日常所需是否备齐。'],
 ['石上新磨一寸锋','金要在石上磨出锋口。事情过多时，先分清哪些值得细做，哪些做到合用即可。'],
 ['溪回石畔自成湾','水遇阻便换一条路。留意眼前能走通的小径，给自己一次转身的机会。']
];
const element=(e,tag,why)=>line(tag,lights[ph.indexOf(e)],why);
const scenes=[
 ['双桨同催一叶舟','同气重在配合。两边都肯用力，也要商量好先后，才不会让船在水上打转。'],
 ['檐前分雨润邻畦','一方滋养另一方。看清自己的付出流向哪里，给手头最有希望的事留一份力。'],
 ['引水循渠过短墙','约束也能使力量有去处。先把可以做主的范围圈出来，再在范围里好好施展。'],
 ['溪逢石隙转回廊','外来的限制让脚步慢下来。把明确的条件记下来，避开正面相持，另找入口。'],
 ['远泉入砚墨生香','有所承接，笔下才有余地。回头找一份旧记录，或向帮过你的人再请教一次。']
];
const paired=(x,y,tag,why)=>line(tag,scenes[rel(x,y)],why+relation(x,y)+'。');
const endings=[
 ['新枝且向空庭试','挑件一直想做的小事，给它七天试一试。到时只看它是否值得再养一程。','拣取一枝先试春','把新想法做成一页样稿，拿给真正要用它的人看，再决定下一步。','留得春光各自开','约一次两人都没尝试过的小活动。也给彼此留出各自安排的时间。','小圃新栽看土宜','试一项新开支前，先列一份小预算。用过几回后，再看它给生活添了什么。','一芽初破问春深','顺着最感兴趣的一处往下问。选一个小问题，用一周时间追到能讲清楚为止。'],
 ['一窗灯火照初心','把眼下最想做的事用一句话说出来。若还有些含混，先请熟悉你的人听一听。','明灯共照案头图','在大家动手前，先把交付的样子画给同伴看，问一遍哪里还没讲明白。','隔窗灯暖话分明','与其反复猜一句话的意思，可以讲明当时的感受，听对方把那天的事说完。','灯下重看旧账痕','把最近几笔容易忽略的扣款单列，逐个确认用途和续费日。','讲到分明夜未央','找个人听你把新知识讲一遍。说到卡住的地方，正好就是下一次复习的起点。'],
 ['一畦耕罢一畦平','把积着的事收好一件再开一件。今晚留一点能安稳休息的时间。','先筑平基再架梁','梳理一遍反复用到的材料。留一份随时能接手的记录，下回合作会轻松得多。','寻常茶饭见相知','把陪伴放进日常的小约定里。留心一顿饭、一段路上，谁在照顾谁的节奏。','仓中留谷待来春','先写下每月固定要付的几项，给偶尔出现的大额开销预留余地。','日积微尘亦作山','把练习分到每天固定的一小段时间。隔几天重做一道旧题，看看哪一步真正熟了。'],
 ['剪却繁枝月满庭','划去一件无须再做的事，把省来的精力放在最难取舍的那一步。','裁成一尺合身衣','和同伴约好怎样才算完成。下一项临时要求出现时，先问哪一项可以往后放。','玉有分棱亦可亲','说出一件你愿意一起做的事，也坦白一件需要独处的事。清楚的边界能让人安心。','细量长短再裁绸','给这次花费设个上限，把用得上的部分与只是好看的部分分开再考虑。','删繁方见卷中纲','合上书，把整章压成三条要点，再翻回去找漏掉的那一条。'],
 ['曲岸回舟别有津','碰壁时可以暂缓一步。换个时间或请另一位熟悉情况的人讲讲看法。','借得回潮好转篷','原先的方案被挡住时，列出两个代替办法，和相关的人一起比较各自的代价。','听尽潮声再应歌','先复述你听到的意思，请对方补充。留一点安静，往往比急着解释更接近彼此。','细水循源到远汀','沿时间顺序把进账和付款的日子标出来，看看哪些时段需要留得宽些。','沿溪溯到水来时','从一道错题往回找，直到碰见第一个没弄懂的概念，再换一种例子试试。']
];
// 结句以门类、所问与五行合写。门类对应的五句依次为综合、事业、姻缘、财运、学业。
const codas={
 lu:'听取余音辨缓急 千锤方得一声清 两弦相应自成音 粟米成仓在细收 清声出自日常功',
 wei:'星移自有定盘针 各安其位众星明 两心相照似双星 库中先辨旧时珍 静夜开卷认星河',
 star:'月有盈亏莫计程 晨星引路趁天明 两地同看一月圆 潮来潮往记盈虚 循星细辨斗杓移',
 base:'莫催花信过篱来 耕耘自有应时功 相知何必四时同 粮入仓时念岁寒 一岁功夫在日新',
 yi:'进退还须看此时 先明所处再图前 彼此相看各一方 取舍由来贵有度 细读一爻通始终',
 liuyao:'彼岸风声此岸闻 同舟先问掌帆人 隔水相呼待应声 须知来处与归程 两相参看识真章',
 mei:'枝头一点报春声 花开先看一枝头 并蒂还须各有根 落花结子数枝头 一点梅心悟岁寒',
 dun:'九陌分途择一门 叩得新门问旧师 半掩柴扉待客来 出入须留一把关 窗开一扇见青山',
 ren:'到得前湾再问津 一程交付一程人 雁字往来意渐真 细数来时几渡船 循着来踪问始终'
};
function closing(e,topic,art,from){
 const i=G.topics.indexOf(topic),j=ph.indexOf(e),[fallback,text]=endings[j].slice(2*i,2*i+2);
 // 以门类专句为主。火、木动象取五行句，其余取本门句，均为选材约定。
 const verse=j<2?fallback:codas[art].split(' ')[i];
 return line(topic+' · '+e+'象',[verse,from+'取'+e+'，借'+['生发','照明','承载','裁取','流转'][j]+'之意。'+text]);
}
const methods=C.schools.slice(0,10).map((s,i)=>({
 id:s.id,name:s.name,rank:s.rank,books:s.books.slice(0,3),ask:i>=5,coins:i===5||i===6,optional:[0,1,4].includes(i),
 tip:['日主、月令与十神','年干支、纳音与禄位','命身宫与十四主星','七政黄经与四余推步','节气、物候与五行','本卦、动爻与之卦','八宫、世应与六亲','年月日时起卦与体用','时家拆补与九宫转盘','月将、四课与三传'][i]
}));
function method(id='zi'){
 const m=methods.find(x=>x.id===id);
 if(!m)throw Error('请选择推演门类。');
 return m;
}
const terms='冬至 小寒 大寒 立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪'.split(' ');
const ja=x=>x.getName();
function calculate(v){
 const m=method(v.art),a=G.calculate(v);
 if(m.id==='zi')return a;
 if(v.hour===null&&!m.optional)throw Error(m.name+'需要明确时辰，请选择时间后再生成。');
 if(m.coins&&(!Array.isArray(v.yao)||v.yao.length!==6||!v.yao.every(x=>[6,7,8,9].includes(x))))throw Error('请起卦或从初爻到上爻录入六个爻值。');
 const {year,month,day}=G.convert(v,false),unknown=v.hour===null;
 const at=end=>Solar.fromYmdHms(year,month,day,v.hour??(end?23:0),v.minute??(end?59:0),end?59:0).getLunar();
 const d=at(false),end=at(true);
 const term=ja(d.getPrevJieQi()),next=end.getPrevJieQi();
 if(['base','dun','ren'].includes(m.id)&&term!==ja(next)){
   a.change={name:ja(next),at:next.getSolar().toYmdHms().slice(11)};
   if(!a.charts[1])a.charts.push({...a.charts[0]});
 }else if(!['lu','liuyao','ren'].includes(m.id)){
   delete a.change;a.charts.length=1;
 }
 a.charts.forEach((c,i)=>{
   const l=i?end:d,prev=l.getPrevJieQi(),j=terms.indexOf(ja(prev));
   const t=l.getSolar().getJulianDay(),start=prev.getSolar().getJulianDay(),stop=l.getNextJieQi().getSolar().getJulianDay();
   Object.assign(c,{art:m.id,yao:m.coins?[...v.yao]:null,term:ja(prev),j,qi:ja(l.getPrevQi()),hou:Math.min(2,Math.max(0,Math.floor(3*(t-start)/(stop-start)))),
    yearStem:l.getYearGan(),yearBranch:l.getYearZhi(),month:l.getMonth(),day:l.getDay(),h:z.indexOf(c.pillars[3]?.z),
    utc:Date.UTC(year,month-1,day,(v.hour??0)-8,v.minute??0)});
   if(m.id==='base'&&!a.change){
     const last=Math.min(2,Math.max(0,Math.floor(3*(end.getSolar().getJulianDay()-start)/(stop-start))));
     if(last!==c.hou)c.houEnd=last;
   }
 });
 return a;
}
const twos=(s)=>s.split(' ');
const sounds=twos('海底潜金待浪平 炉中星火映窗明 林深自有栋梁材 路畔黄泥印履痕 剑气初凝石上霜 山头一炬照归程 涧水穿岩细有声 城上层泥护万家 白蜡初融见器形 柳条低拂渡头船 泉眼清凉出石间 瓦上新泥护雨眠 一声霹雳破沉云 松柏经霜见旧青 长河千里抱山行 沙深淘尽始逢金 山下炊烟起暮村 平野疏林接远岑 壁上新泥留燕迹 金箔轻铺满室辉 小灯一盏护微明 天河清浅绕星流 驿路黄尘记客踪 银钗金钏映妆台 桑柘成阴护小村 溪声浩荡下重峦 沙岸平铺印雁行 日照长空万里明 石榴花照小庭红 百川归海纳千帆');
const nayins=cycle.map(x=>L.NAYIN[x]);
function lu(c,topic){
 const [y,m,d,h]=c.pillars,home='寅卯巳午巳午申酉亥子'[gan.indexOf(y.g)],e=y.nayin.at(-1);
 const hit=c.pillars.filter(p=>p.z===home).map(p=>p.name).join('、');
 return {title:y.nayin+'笺',brief:y.g+y.z+'年 · '+y.nayin+' · 禄在'+home,
 overall:'年干'+y.g+'为禄，年支'+y.z+'为命，年柱纳音'+y.nayin+'为身。以年、日两柱的纳音对读，'+relation(e,d.nayin.at(-1))+'。'+(hit?'所见'+hit+'逢年干禄位。':'所见各支没有落在年干禄位上。'),
 lines:[line('年命 · '+y.nayin,[sounds[Math.floor(nayins.indexOf(y.nayin)/2)],'把年干支'+y.g+y.z+'合起来看，纳音取'+y.nayin+'。'+lights[ph.indexOf(e)][1]]),
 branch(home,'年禄 · '+home,'按十干禄位，'+y.g+'禄在'+home+'，借'+B.places[home][0]+'写景。'),
 paired(e,d.nayin.at(-1),'年日纳音','年为'+y.nayin+'，日为'+d.nayin+'，'),
 closing((h||m).nayin.at(-1),topic,'lu',(h?'时柱':'月柱')+(h||m).nayin)],
 tables:[table('年命与各柱纳音','柱位 干支 纳音 与年音关系',c.pillars.map(p=>[p.name,p.g+p.z,p.nayin,relation(e,p.nayin.at(-1))]))],
 note:'沿用立春换年。禄、命、身分取年干、年支、年柱纳音，另按年干查禄位。末句用'+(h?'时':'月')+'柱纳音五行。这里只比较纳音，不推古法格局与行运。'};
}
const seasons=twos('冬阳一线透疏林 雪尽溪桥雁影低 冰深泉底动微澜 柳眼初开向暖风 春雨沾衣草色新 雷过山中万窍开 花影平分昼夜长 清风吹绿陌头桑 一畦新雨润茶芽 绿阴初覆小池塘 麦穗微黄尚未齐 田间收种两相催 日长庭树午阴圆 轻风过竹送初蝉 暮雨翻荷洗暑尘 一叶随风报早秋 暑气渐收云自闲 露凝秋草一庭白 平分秋色照江天 凉入芦花雁字斜 霜染层林万叶丹 柴门渐掩北风来 松间初雪印归踪 满山飞雪护梅根');
function base(c,topic){
 const p=c.pillars[1],e=p.zhi,order=[0,1,4,3,2].map(i=>ph[(ph.indexOf(e)+i)%5]),q=c.hou;
 const names=['初候','二候','三候'],images=L.WU_HOU.slice(3*c.j,3*c.j+3),status='旺相休囚死';
 const other=c.houEnd,both=other!=null;
 const view=both?names[q]+'“'+images[q]+'”与'+names[other]+'“'+images[other]+'”':names[q]+' · '+images[q];
 const span=c.time==='时辰不详'?'当天':'该分钟';
 const change=span+'跨越估算的候界，'+view+'均有可能。';
 return {title:c.term+'物候',brief:c.term+' · '+view,
 overall:c.term+'在'+c.m+'月，按月支取'+e+'当令，'+order[1]+'相。日干'+c.dm+'属'+c.elem+'，在这套时令表中居“'+status[order.indexOf(c.elem)]+'”位。'+(both?change:'可借眼下的物候“'+images[q]+'”想一想自己的节奏。'),
 lines:[line(c.term,[seasons[c.j],c.term+'之后渐入'+terms[(c.j+1)%24]+'。四时缓缓相接，为下一段做准备时，也给眼前的事留出收尾的工夫。']),
 both?line('候界 · 物候',['一日风光两候分',change+'不指定其中一候。']):line(names[q]+' · 物候',[
 ['小径初闻履迹轻','最早的变化常常很小。把一个刚刚出现的迹象记下来，过几天再看看它的去向。'],
 ['一川渐满半篙深','事情正在成形。回看最初的打算，选出一件已经可以着手的事。'],
 ['风到前溪又一程','这一节已走过大半。收好用得上的经验，给下个阶段空出时间。']][q],'古人记此候为“'+images[q]+'”。'),
 element(e,c.m+'月 · '+e+'旺','依月支取当令之象。'),closing(c.elem,topic,'base','日干'+c.dm)],
 tables:[table('节内三候','候序 物候 进度',images.map((x,i)=>[names[i],x,both&&(i===q||i===other)?'可能':i===q?'此时':i<q?'已过':'将至'])),table('五行时令','旺 相 休 囚 死',[order])],
 note:'据相邻节气交接时刻将这一节气等分三段，近似划候。物候用历法库所列传统名称，不能代表当地实况。寅卯木、巳午火、申酉金、亥子水、辰戌丑未土。旺相休囚死是时令术语，不涉及人的安危。末句取日干五行。'};
}


// 以农历年月日时安命身宫、定局、安紫府两系。
const palaces=twos('命宫 兄弟 夫妻 子女 财帛 疾厄 迁移 交友 官禄 田宅 福德 父母');
const stars=twos('紫微 天机 太阳 武曲 天同 廉贞 天府 太阴 贪狼 巨门 天相 天梁 七杀 破军');
const starPoems=twos('北辰居定众星环 机杼声中巧织纹 晨光先到小楼东 磨成利器试秋风 一瓯清茗坐春风 竹影分明过粉墙 深院重门护旧藏 月入帘栊照细尘 花开别径引蜂来 细问溪源到石根 两岸相连一架桥 老树撑开半亩阴 一骑风前过险关 旧岸开渠引活泉');
const meanings=twos('定主次。众人各有想法时，先把最要紧的一项写在中间。 巧思。先画清步骤和衔接处，遇到变化便知道该改哪里。 分享。把已知的来龙去脉讲给同伴听，省去彼此猜测的时间。 执行。选一个可验收的目标，把承诺落到时间和数量上。 舒展。先让人感到可以自在说话，再去谈难办的事。 分寸。把愿意承担的范围提前说清，照顾彼此的感受。 收储。清点手里已有的人力与材料，分好位置，留点备用。 体察。留意话音的变化，也给没有说出口的意思一点时间。 好奇。顺着兴趣试一次新方法，体验之后再定去留。 辨析。意见相左时，先问清双方用的是不是同一个意思。 协调。摆出双方的需要，看看自己能在哪个环节搭一把手。 照应。传授经验时，给初学的人一次自己动手的机会。 决断。先想好遇到什么情况就停手，临到关头会更果断。 更新。旧办法不再合用时，挑一个可恢复的环节先改。');
function wei(c,topic){
 const month=Math.abs(c.month)+Number(c.month<0&&c.day>15),life=mod(1+month-c.h,12),body=(1+month+c.h)%12;
 const stem=b=>gan[(gan.indexOf(c.yearStem)%5*2+2+mod(b-2,12))%10];
 const tone=L.NAYIN[stem(life)+z[life]],k='  水木金土火'.indexOf(tone.at(-1)),fill=mod(-c.day,k);
 const emperor=mod(1+(c.day+fill)/k+(fill%2?-fill:fill),12),store=mod(4-emperor,12);
 const wheel=arr(12,()=>[]);
 [0,-1,-3,-4,-5,-8].forEach((d,i)=>wheel[mod(emperor+d,12)].push(stars[i]));
 [0,1,2,3,4,5,6,10].forEach((d,i)=>wheel[(store+d)%12].push(stars[i+6]));
 const here=b=>palaces[mod(life-b,12)],pick=b=>wheel[b].length?b:(b+6)%12;
 const focus=mod(life-[0,8,2,4,10][G.topics.indexOf(topic)],12);
 const desc=b=>here(b)+'在'+z[b]+(wheel[b].length?'，见':'，无主星，参对宫')+wheel[pick(b)].join('、');
 const first=wheel[pick(life)][0],idx=stars.indexOf(first);
 const pivot=focus===life?mod(life-6,12):focus,second=wheel[pick(pivot)].find(s=>s!==first)||wheel[pick(pivot)][0],j=stars.indexOf(second);
 const ju=tone.at(-1)+numbers[k]+'局';
 return {title:first+'入笺',brief:'命在'+z[life]+' · 身在'+z[body]+' · '+ju,
 overall:desc(life)+'。身宫落在'+z[body]+'（'+here(body)+'）。'+desc(pivot)+'，把两处的意象放在一起看。',
 lines:[line(first+' · '+(pick(life)===life?'命宫':'对宫'),[starPoems[idx],'从命宫'+(life===pick(life)?'取':'借对宫')+first+'，这里读作'+meanings[idx]]),
 branch(z[body],'身宫 · '+z[body],'身宫与'+here(body)+'同在'+z[body]+'位。'),
 second===first?element(el(z[pivot]),here(pivot)+' · '+z[pivot],'命迁一线同参'+first+'，再看'+z[pivot]+'位的五行。'):line(here(pivot)+' · '+second,[starPoems[j],(pivot===pick(pivot)?'此宫见':'此宫无主星，借对宫')+second+'，取其'+meanings[j]]),
 closing(el(z[focus]),topic,'wei',here(focus)+'在'+z[focus]+'，')],
 tables:[table('十二宫与十四主星','宫位 宫干支 主星 身宫',palaces.map((name,i)=>{const b=mod(life-i,12);return [name,stem(b)+z[b],wheel[b].join('、')||'无主星',b===body?'身宫':'—']}))],
 note:'农历正月从寅起，顺数至生月，逆时定命、顺时定身。以春节换年，闰月十六日起按下月安宫，日期仍取本日。命宫纳音'+tone+'，得'+ju+'。生数'+c.day+'补'+fill+'，紫微在'+z[emperor]+'，天府在'+z[store]+'。综合参迁移，事业看官禄，姻缘看夫妻，财运看财帛，学业借福德看心性。末句取所问宫支五行。只排本命主星，不另排辅煞与限运。',
 sources:[['安星法对读','https://ziweiscience.com/index.php/2024/06/25/anxingfa/']]};
}
const degrees=v=>(Math.round(mod(v,360)*100)%36000/100).toFixed(2)+'°';
function fourPoints(t){
 const T=t.tt/36525;
 const north=125.0445479-1934.1362891*T+.0020754*T**2+T**3/467441-T**4/60616000;
 const apogee=263.3532465+4069.0137287*T-.01032*T**2-T**3/80053+T**4/18999000;
 return [north+180,north,apogee,189.47383189446+t.ut*126.720777/3600].map(x=>mod(x,360));
}
const zodiac=twos('白羊 金牛 双子 巨蟹 狮子 室女 天秤 天蝎 人马 摩羯 宝瓶 双鱼');
const moonNames=twos('朔前后 娥眉月 上弦前后 盈凸月 望前后 亏凸月 下弦前后 残月');
const moonPoem=twos('月隐重云待复明 新月如钩挂柳梢 半轮清影上东墙 一轮将满尚留弓 满庭明月照人归 月过中天照旧桥 半窗残月落西楼 晓月依稀伴远星');
const moonText=twos('暂时看不到轮廓时，可以先在心里把方向定下来。 轮廓才露出一点，给刚萌生的念头再添一笔。 已能看见一半。检视眼前的进度，想想还有哪一面尚待补齐。 离圆满只差一点，找一个肯挑错的人替你看最后一遍。 月光照得最满时，把已经做好的部分拿出来分享。 亮处渐收，适合从满满的行程里挑出最值得保留的一项。 收尾也有章法，用一张清单把未尽的心愿安放好。 让已经过去的事沉淀下来，留点空白给下一次出发。');
function star(c,topic){
 const A=node?require('./assets/astronomy.js'):root.Astronomy;
 const t=A.MakeTime(new Date(c.utc));
 const bodies=['Sun','Moon','Jupiter','Mars','Saturn','Venus','Mercury'];
 const titles=twos('日 月 木星 火星 土星 金星 水星 罗睺 计都 月孛 紫炁');
 const degreesAll=bodies.map(b=>A.Ecliptic(A.GeoVector(b,t,true)).elon).concat(fourPoints(t));
 const sign=i=>Math.floor(mod(degreesAll[i],360)/30),house=i=>'戌酉申未午巳辰卯寅丑子亥'[sign(i)];
 const dist=(i,j)=>Math.abs(mod(degreesAll[i]-degreesAll[j]+180,360)-180);
 const close=(i,a)=>a.sort((x,y)=>dist(i,x)-dist(i,y))[0];
 const near=close(1,[2,3,4,5,6]),point=close(0,[7,8,9,10]);
 const angle=mod(degreesAll[1]-degreesAll[0],360),p=Math.floor((angle+22.5)/45)%8;
 const solar=house(0),lunar=house(1);
 const extras=[
 ['两岸回望水云间','降交点借作从外转向内的时刻，适合收一收分散的心思。'],
 ['云开一线见高天','升交点借作跨过边界的时刻，试着在熟悉的圈子外听一种看法。'],
 ['月行远处看山小','借月球远地点作远观之意。将眼前的小事放到一年的尺度上看一次。'],
 ['悠悠紫气过重关','紫炁按匀速推移，借它写日积月累。给重要的小事定一个固定时刻。']];
 return {title:'日月同观',brief:'日入'+solar+' · 月入'+lunar+' · '+moonNames[p],
 overall:'太阳在'+zodiac[sign(0)]+'宫，月亮在'+zodiac[sign(1)]+'宫。月比日顺行相差'+degrees(angle)+'，约为'+moonNames[p]+'。五星中，'+titles[near]+'与月亮的黄经差最小，为'+degrees(dist(1,near))+'。',
 lines:[line('月相 · '+moonNames[p],[moonPoem[p],moonText[p]]),element(ph[near-2],'五曜 · '+titles[near],'五曜中取黄经最接近月亮的'+titles[near]+'入诗。'),
 line('四余 · '+titles[point],extras[point-7],'四余中，'+titles[point]+'与太阳的黄经差最小，约'+degrees(dist(0,point))+'。'),closing(el(lunar),topic,'star','月在'+lunar+'宫，')],
 tables:[table('七政与四余 · 回归黄道','星曜 黄经 黄道宫 宫支',degreesAll.map((v,i)=>[titles[i],degrees(v),zodiac[sign(i)],house(i)]))],
 note:'七政用 Astronomy Engine 2.1.19 计算地心视黄经，春分点起十二等宫。月相按日月黄经差分八段。四余为推算点，依《清史稿》卷五十所载修订名目，以计都为月球平升交点、罗睺为其对点，月孛为平远地点。紫炁依清历日行约 126.720777 角秒匀推，历元近似取 1743 年 12 月 23 日北京地方平时零点。远近仅比较黄经差，末句取月宫支五行。未排地平命宫、宿度与限运。',
 sources:[['《清史稿》卷五十','https://zh.wikisource.org/zh-hant/清史稿/卷50'],['星历算法','https://github.com/cosinekitty/astronomy/blob/master/source/js/README.md'],['月球平轨道要素','https://pymeeus.readthedocs.io/en/latest/_modules/pymeeus/Moon.html']]};
}


// 位 0 是初爻，阴 0 阳 1。卦序表每对字为上卦、下卦。
const tri='坤震坎兑艮离巽乾',triEl='土木水金土火木金',nature='地雷水泽山火风天',prior='乾兑离震巽坎艮坤';
const order=twos('乾乾 坤坤 坎震 艮坎 坎乾 乾坎 坤坎 坎坤 巽乾 乾兑 坤乾 乾坤 乾离 离乾 坤艮 震坤 兑震 艮巽 坤兑 巽坤 离震 艮离 艮坤 坤震 乾震 艮乾 艮震 兑巽 坎坎 离离 兑艮 震巽 乾艮 震乾 离坤 坤离 巽离 离兑 坎艮 震坎 艮兑 巽震 兑乾 乾巽 兑坤 坤巽 兑坎 坎巽 兑离 离巽 震震 艮艮 巽艮 震兑 震离 离艮 巽巽 兑兑 巽坎 坎兑 巽兑 震艮 坎离 离坎');
const hexNames=order.map(([a,b])=>tri.indexOf(a)*8+tri.indexOf(b));
const trigram=bits=>tri[bits>>3]+tri[bits&7];
const hex=x=>gloss[hexNames.indexOf(x)],name=x=>hex(x)[0];
const dir=x=>nature[x>>3]+nature[x&7];
const gua=(tag,x)=>line(tag+' · '+name(x),hex(x).slice(1),dir(x)+'为'+name(x)+'。');
const seats='初二三四五上';
const strokes=['⚋','⚊'];
function cast(yao){
 const bits=yao.reduce((x,v,i)=>x|((v&1)<<i),0),moves=arr(6,i=>i).filter(i=>[6,9].includes(yao[i]));
 const change=moves.reduce((x,i)=>x^(1<<i),bits);
 const mutual=((bits>>1)&7)|(((bits>>2)&7)<<3);
 return {bits,moves,change,mutual};
}
function timeHex(c){
 const u=z.indexOf(c.yearBranch)+1+Math.abs(c.month)+c.day,total=u+c.h+1;
 const num=n=>tri.indexOf(prior[(n-1)%8]);
 const bits=num(u)*8+num(total);
 return arr(6,i=>i===(total-1)%6?((bits>>i)&1?9:6):((bits>>i)&1?7:8));
}
const trigLines=twos('厚土平铺万里田 春雷一鼓醒千门 溪流百折自归川 泽畔风来起笑声 山色无言定客心 一点明光穿晓雾 风入疏帘不动尘 天开万里任鹏飞');
const trigText=twos('地能承载。先听懂别人的托付，再看看哪部分自己接得住。 雷声催动。把迟迟没动的那一步拆小，先动手做五分钟。 水行险处，先探清深浅。备下一条退路，行动时才从容。 泽水相通。试着把话说得温和一点，请对方谈谈不同看法。 山有止意。事先约定何时收手，走到界限便歇一歇。 火能照物。找一份可以核对的资料，看清问题出在何处。 风能入隙。与其一次说尽，试着分几次了解细节。 天行不息。为想做的事留出固定时间，在重复中积累功夫。');
const trigLine=(t,tag,pre)=>line(tag+' · '+tri[t],[trigLines[t],trigText[t]],pre);
const palaceMasks=[0,1,3,7,15,31,23,16],world=[5,0,1,2,3,4,3,2];
const families=twos('兄弟 子孙 妻财 官鬼 父母'),beasts=twos('青龙 朱雀 勾陈 螣蛇 白虎 玄武');
const branches=twos('未巳卯丑亥酉 子寅辰午申戌 寅辰午申戌子 巳卯丑亥酉未 辰午申戌子寅 卯丑亥酉未巳 丑亥酉未巳卯 子寅辰午申戌');
function najia(bits,dm){
 const idx=palaceMasks.findIndex(x=>((bits^x)>>3)===((bits^x)&7)),palace=(bits^palaceMasks[idx])&7;
 const shi=world[idx],ying=(shi+3)%6,first=[0,0,1,1,2,3,4,4,5,5][gan.indexOf(dm)];
 const rows=arr(6,i=>{
  const t=i<3?bits&7:bits>>3,b=branches[t][i],s=(i<3?'乙庚戊丁丙己辛甲':'癸庚戊丁丙己辛壬')[t];
  return {stem:s,b,e:el(b),kin:families[rel(triEl[palace],el(b))],beast:beasts[(first+i)%6]};
 });
 return {shi,ying,rows,palace};
}
function oracle(c,topic){
 const isMei=c.art==='mei',yao=isMei?timeHex(c):c.yao;
 const {bits:x,moves,change:y,mutual:u}=cast(yao),lo=x&7,hi=x>>3;
 const moving=moves.map(i=>seats[i]).join('、'),variant=moves.length>0;
 const brief=name(x)+(variant?' → '+name(y):' · 静卦')+' · '+(variant?moving+'爻动':'六爻皆静');
 const title=name(x)+(variant?'之'+name(y):'静观');
 const draw=i=>[seats[i]+'爻',String(yao[i]),strokes[x>>i&1]+(moves.includes(i)?(yao[i]===6?' ×':' ○'):''),strokes[y>>i&1]];
 const tables=[table('六爻图 · 初爻在下','爻位 爻值 '+name(x)+'卦 '+(variant?name(y)+'卦':'原卦'),arr(6,j=>draw(5-j)))];
 const key='爻值自下而上为 '+yao.join('、')+'。六为老阴，九为老阳，遇老则变，七阳八阴不变。';
 if(c.art==='liuyao'){
   const {shi,ying,rows,palace}=najia(x,c.dm),a=rows[shi],b=rows[ying],d=c.pillars[2];
   const kin=twos('同伴与竞争 表达与舒展 资源与安排 责任与规则 资料与支持');
   const who=(v,i,t)=>t+'在'+seats[i]+'爻，'+v.stem+v.b+'属'+v.e+'，为'+v.kin+'，借指'+kin[families.indexOf(v.kin)]+'。';
   const pos=i=>i===shi?'世':i===ying?'应':'';
   return {title:name(x)+'卦笺',brief:tri[palace]+'宫 · '+brief,
   overall:dir(x)+'为'+name(x)+'，归'+tri[palace]+'宫，宫属'+triEl[palace]+'。世爻看自己，应爻看对面，二者为'+relation(a.e,b.e)+'。'+(variant?moving+'爻发动，变为'+name(y)+'卦。':'六爻皆静，先看当前的相处方式。'),
   lines:[branch(a.b,'世 · '+a.kin,who(a,shi,'世')),branch(b.b,'应 · '+b.kin,who(b,ying,'应')),paired(a.e,b.e,'世应关系','按世、应地支看，'),closing(a.e,topic,'liuyao','世爻'+a.b)],
   tables:[table('纳甲装卦 · '+c.m+'月 '+d.g+d.z+'日','爻位 本卦 纳甲 六亲 六神 之卦',arr(6,j=>{const i=5-j,v=rows[i],g=draw(i);return [seats[i]+pos(i),g[2],v.stem+v.b+v.e,v.kin,v.beast,g[3]]}))],
   note:key+'按本卦八宫定位世应，以宫五行定六亲，日干起六神。世应取象并用世爻五行收句，本表只列世应、六亲。细解可按来意参看明爻，未推旺衰与应期。',
   sources:[['纳甲与世应规则','https://lhttjdr.github.io/calendar/docs/folk/liuyao']]};
 }
 if(isMei){
   const a=moves[0]<3?hi:lo,b=moves[0]<3?lo:hi,e=triEl[a],f=triEl[b];
   const sum=z.indexOf(c.yearBranch)+1+Math.abs(c.month)+c.day;
   tables.unshift(table('本、互、变卦','卦象 卦名 上卦 下卦',[x,u,y].map((n,i)=>[['本卦','互卦','变卦'][i],name(n),tri[n>>3],tri[n&7]])));
   return {title,brief:name(x)+' · 互'+name(u)+' · 变'+name(y),
    overall:'本卦'+name(x)+'，'+moving+'爻动。'+tri[a]+e+'为体，'+tri[b]+f+'为用，'+['体用比和','体生用','体克用','用克体','用生体'][rel(e,f)]+'。以'+name(u)+'看过程，以'+name(y)+'看变化后的另一种走法。',
    lines:[gua('本卦',x),paired(e,f,'体用','以体为己、以用为事，'),gua('变卦',y),closing(e,topic,'mei','体卦'+tri[a])],tables,
    note:'农历年支'+c.yearBranch+'取'+(z.indexOf(c.yearBranch)+1)+'，月取'+Math.abs(c.month)+'，日取'+c.day+'，合'+sum+'，除八取上卦。加'+z[c.h]+'时数'+(c.h+1)+'得'+(sum+c.h+1)+'，除八取下卦，除六取动爻。余零取末位，闰月按同月数。二三四爻为下互、三四五爻为上互。动爻所在为用，静者为体。末句取体卦五行。',
    sources:[['《梅花易数》卷一','https://zh.wikisource.org/zh-hans/梅花易數/卷一']]};
 }
 const changed=variant?gua('之卦',y):trigLine(hi,'上卦','上卦用来看外部环境。');
 return {title,brief,overall:dir(x)+'为'+name(x)+'，下'+tri[lo]+'上'+tri[hi]+'。'+(variant?moving+'爻动，变为'+dir(y)+name(y)+'。先看眼下的处境，再想一想变化后该如何回应。':'六爻皆静，合看上下两象，想一想哪些条件值得保持。'),
 lines:[gua('本卦',x),trigLine(lo,'下卦','下卦借作自己可以先动手的地方。'),changed,closing(triEl[y>>3],topic,'yi',name(y)+'的上卦'+tri[y>>3])],tables,
 note:key+'本笺取《大象》意象作白话解读，多爻动时一并变卦，不另择单条爻辞断事。末句取'+(variant?'之':'本')+'卦上卦的五行。日期只作起卦记录。',
 sources:[['《周易》大象','https://zh.wikisource.org/zh-hans/周易/大象']]};
}


// 时家转盘。符头五日一换，局数按节气和三元取表。
const juTable=twos('174 285 396 852 963 174 396 417 528 417 528 639 936 825 714 258 147 936 714 693 582 693 582 471');
const ring=[1,8,3,4,9,2,7,6],doors='休生伤杜景死惊开',sky='蓬任冲辅英芮柱心',gods=twos('值符 腾蛇 太阴 六合 白虎 玄武 九地 九天');
const house=' 坎坤震巽中乾兑艮离',houseEl=' 水土木木土金金土火';
const doorLines=twos('倦鸟归林月满溪 春风到处草初萌 竹过锋刃更分明 小院深深护嫩苗 晴光铺展锦屏开 落叶归根护旧林 一声钟响醒行人 推窗便见远山青');
const doorText=twos('休息。给自己留点安静的时间，把没想透的事再过一遍。 生长。把有限的时间用在已经有一点起色的事情上。 修整。看看话语或步骤中哪里太急，给彼此留点余地。 收束。先在小范围里把准备工作做足，等想法成熟再分享。 呈现。把要点做成一张图或一个例子，让人一眼看懂。 结束。给迟迟没有收尾的事情做个小结，把能留下的经验带走。 提醒。突然听到的消息值得再核实一次，等听到完整经过再行动。 打开。给最关键的那个人发一个明确的邀请，事情就有了入口。');
function dun(c,topic){
 const [, ,d,h]=c.pillars,index=cycle.indexOf(d.g+d.z),hour=cycle.indexOf(h.g+h.z);
 const yuan=Math.floor(index/5)%3,ju=Number(juTable[c.j][yuan]),sign=c.j<12?1:-1;
 const order='戊己庚辛壬癸丁丙乙',earth=Array(10),find=i=>ring.indexOf(i===5?2:i);
 [...order].forEach((v,i)=>earth[1+mod(ju-1+i*sign,9)]=v);
 const xun=Math.floor(hour/10),key=order[xun],origin=earth.indexOf(key),pos=find(origin);
 const starAt=find(earth.indexOf(h.g==='甲'?key:h.g)),doorAt=find(1+mod(origin-1+sign*(hour%10),9));
 const label=i=>house[i]+numbers[i]+'宫',door=doors[pos]+'门',star=origin===5?'天禽':'天'+sky[pos];
 const juName=(sign===1?'阳':'阴')+'遁'+numbers[ju]+'局',e=houseEl[ring[doorAt]];
 const cell=i=>{
  if(i===5)return [label(i),'寄坤','—','—','—',earth[5]];
  const p=ring.indexOf(i),s=mod(p-starAt+pos,8),b=ring[s];
  return [label(i),gods[mod((p-starAt)*sign,8)],b===2?'芮·禽':'天'+sky[s],doors[mod(p-doorAt+pos,8)]+'门',earth[b]+(b===2?'·'+earth[5]:''),earth[i]];
 };
 const seq=[4,9,2,3,5,7,8,1,6];
 return {title:door+'观局',brief:juName+' · '+star+' · '+door,
 overall:c.term+'期间，日符头为'+gz(index-index%5)+'，取'+'上中下'[yuan]+'元'+juName+'。值符'+star+'落'+label(ring[starAt])+'，值使'+door+'落'+label(ring[doorAt])+'。这首诗从当值的门和它落下的宫读起。',
 lines:[line('值使 · '+door,[doorLines[pos],'此局以'+door+'为值使，借它提示'+doorText[pos]]),
 trigLine(tri.indexOf(house[ring[starAt]]),'值符落宫',star+'随时干落'+label(ring[starAt])+'。'),
 paired(houseEl[ring[pos]],e,'门与宫',door+'属'+houseEl[ring[pos]]+'，所落宫属'+e+'，'),closing(e,topic,'dun',label(ring[doorAt]))],
 tables:[{...table('九宫转盘 · 上南下北','宫位 八神 九星 八门 天盘 地盘',seq.map(cell)),grid:true}],
 note:'按时家转盘拆补，遇节气换局，甲己符头定三元。时柱'+h.g+h.z+'在'+gz(10*xun)+'旬，遁于'+key+'。中五寄坤，天禽随天芮。末句取值使所落宫的五行。休、生、伤、杜、景、死、惊、开是传统门名，只取象意，不作人身吉凶判断。',
 sources:[['时家转盘方法参照','https://github.com/SpenserCai/qimen-rs']]};
}
function ren(c,topic){
 const qi=terms.indexOf(c.qi),general=z[mod(1-qi/2,12)],day=c.dm+c.pillars[2].z;
 const R=node?require('./assets/liuren.js'):root.LiuRen;
 const {siKe:k,sanChuan:s,tianDiPan:p}=R.getLiuRenByYueJiang(general,z[c.h],day,c.m);
 const three=[s.chuChuan,s.zhongChuan,s.moChuan],labels=['初传','中传','末传'],steps=three.map(v=>v[0]);
 const parts=steps.map((b,i)=>branch(b,labels[i]+' · '+b,labels[i]+'取'+b+el(b)+'，借来看'+['起因','经过','收束'][i]+'。'));
 // 伏吟等同一地支复现时，区分叙事位置。
 if(new Set(steps).size<3){
  if(steps[0]===steps[1])parts[1]=line('中传 · '+steps[1],['再到桥边听水声','中传与初传同见'+steps[1]+'，经过仍牵着起头的事。换个人讲讲经过，看看哪里被忽略。']);
  if(steps.slice(0,2).includes(steps[2]))parts[2]=line('末传 · '+steps[2],['一程归处认来踪','末传又遇'+steps[2]+'，回到最初的问题，看看现在能否给它一个新回答。']);
 }
 return {title:'三传入笺',brief:general+'将加'+z[c.h]+' · '+steps.join(' → '),
 overall:c.qi+'后用'+general+'将，加在'+z[c.h]+'时。'+day+'日得'+s.keTi+'课，初传'+steps[0]+'，中传'+steps[1]+'，末传'+steps[2]+'。从起因到收束，依次为'+steps.map(el).join('、')+'。',
 lines:[...parts,closing(el(steps[2]),topic,'ren','末传'+steps[2])],
 tables:[table('四课 · 自右向左读','课次 四课 三课 二课 一课',[['上神',...arr(4,i=>k['ke'+(4-i)][0][0])],['下神',...arr(4,i=>k['ke'+(4-i)][0][1])]]),
 table('三传 · '+s.keTi,'次序 地支 天将 六亲 遁干',three.map((a,i)=>[labels[i],...a.map(v=>v||'空')])),
 table('天地盘','地盘 天盘 天将',Object.keys(p.diPan).map(i=>[p.diPan[i],p.tianPan[i],p.tianJiang[i]]))],
 note:'按中气换月将，月将加占时，取日干支及其上神立四课。三传按 liuren-ts-lib 3.1.0 内置课表，涉害等取法与部分传本有别。判词分读三传地支，末句取末传五行，不据此断具体应期。',
 sources:[['六壬课表与算法','https://github.com/look-fate/liuren-ts-lib']]};
}
const calculators={lu,wei,star,base,yi:oracle,liuyao:oracle,mei:oracle,dun,ren};
function read(c,topic='综合'){
 if(!G.topics.includes(topic))throw Error('请选择所问事项。');
 if(!c.art||c.art==='zi')return G.read(c,topic);
 const r=calculators[c.art](c,topic);
 return {...r,topic,poem:r.lines.map((s,i)=>s.line+(i%2?'。':'，')).join('\n')};
}
const api={calculate,read,methods,method,cast,najia,hexNames,timeHex,fourPoints};
if(node)module.exports=api;else root.MingArts=api;
})(globalThis);
;
/* 七言词谱。每行含两种主语，后续四组各两种述语，依次为进、守、缓、变。
   每首锁定一条叙事线。偶句同用普通话 ang/iang/uang 韵，未套近体平仄。 */
(function(root){
'use strict';
const sw=s=>s.split(' ');
const mood=sw('进 守 缓 变');
const frames=[
 ['竹径','阶前 篱边 门前 山中 溪头 阶下 庭中 窗前',[
 '新篁 青竹 迎风起 穿云去 依岩立 临风立 承寒露 凝霜色 随风转 斜穿径',
 '嫩叶 细叶 接朝阳 引曙光 带清香 护幽芳 覆薄霜 染微黄 映斜阳 换新装',
 '竹笋 春笋 争先出 穿泥起 披青箨 藏深节 犹待雨 眠泥底 斜穿土 从旁出',
 '清泉 细雨 润千行 送清凉 护根长 养幽芳 入土凉 滴声长 绕短墙 过石梁',
 '竹影 枝影 拂衣过 连云动 依墙静 随人坐 浓如墨 遮来路 随日转 横斜出',
 '竹径 幽径 达山庄 到南冈 引清凉 带花香 尚凝霜 入苍茫 转回廊 通别乡'
 ]],
 ['灯花','窗前 楼头 庭中 帘边 门前 檐下 阁中 阶前',[
 '灯火 烛火 随风起 通宵照 无声照 依然在 含烟暗 微微颤 随风转 移新处',
 '灯花 烛花 吐焰长 照明堂 映短墙 伴书香 隔轻霜 透微光 落衣裳 映回廊',
 '夜色 暮色 开云隙 迎初月 深如水 沉如墨 遮人眼 迷归路 随风散 随星转',
 '星河 明月 照千乡 引归航 洒清光 伴疏窗 隔云长 未生光 转西厢 照他乡',
 '夜雨 晚雨 随风歇 收声早 敲窗细 滴檐静 连宵落 催人止 随风转 穿帘入',
 '檐灯 纱灯 照前方 引客忙 护微光 伴夜长 待朝阳 隐薄霜 换新光 移过墙'
 ]],
 ['南畴','村前 溪边 山间 田间 城南 桥头 坡前 陇头',[
 '沃土 新土 迎春醒 开新垄 留根脉 藏新种 犹带冻 凝寒气 经犁转 初翻起',
 '麦苗 青苗 沐朝阳 拔节长 护田庄 满南冈 畏寒霜 待晴光 换新妆 向暖阳',
 '春水 渠水 穿畦去 开新路 依堤过 沿畦走 逢沙阻 犹未至 随坡转 分流去',
 '和风 微风 送稻香 度平冈 拂田庄 带草香 过野凉 带微霜 换旧凉 转东墙',
 '老农 耕者 扶犁进 荷锄起 巡阡陌 看禾黍 停锄望 犹观雨 移新垄 开新畦',
 '谷穗 新谷 映晴阳 渐盈仓 带清香 压枝黄 待秋阳 待天光 换新粮 送邻庄'
 ]],
 ['琢玉','案前 灯前 山中 窗前 庭中 堂前 斋中 阁中',[
 '璞玉 白玉 初开面 迎光现 存真色 藏温润 犹蒙尘 仍含雾 初磨就 新裁罢',
 '玉纹 石纹 透华光 映晴阳 细而长 辨圆方 隐微光 待端详 换新妆 映斜阳',
 '巧匠 玉匠 操刀起 扬眉笑 量深浅 依纹琢 停刀看 犹斟酌 调刀势 另裁样',
 '玉屑 石屑 落衣裳 舞斜阳 伴炉香 入匣藏 带微凉 映寒霜 转流光 沾素裳',
 '清水 泉水 涤尘去 穿石过 无声绕 平如镜 凝寒色 微生冻 随纹转 分流去',
 '玉色 宝色 露锋芒 耀明堂 润而光 静中藏 待磨光 尚深藏 换新光 别有光'
 ]],
 ['行舟','滩头 江心 江边 湖中 湾中 洲前 矶前 波间',[
 '小艇 轻舟 乘潮去 迎风发 依堤泊 临流住 逢风阻 犹搁浅 回帆去 寻新渡',
 '白帆 归帆 趁风张 过重冈 映斜阳 带水光 隔烟茫 待风扬 转他乡 向南方',
 '浪头 潮水 推舟去 穿湾入 轻拍岸 依沙落 高如壁 拦归路 随风转 分南北',
 '渔灯 船灯 引归航 照前方 守微光 伴夜长 隔寒霜 隐苍茫 过横塘 照别航',
 '白鹭 沙鸟 凌空起 冲云去 收双翼 依舟立 低飞急 避风雨 回头望 寻新渚',
 '水路 航路 接长江 向朝阳 近渔庄 入荷香 雾茫茫 隔风霜 转横塘 见新航'
 ]]
];
const finals=[
 ['山间 云间 江头 溪边 天边 城南 林间 岭南','心事 心愿 书笺上 付行旅 说与月 藏怀里 留明日 搁一夜 重新理 从头叙','明月 星光 照行装 伴归航 静临窗 入小窗 隔薄霜 隐微茫 照他乡 过短墙'],
 ['铺开 细看 初看 翻开 展开 再看 试看 重翻','长策 新计 交同伴 付初试 分头记 留案上 询同道 细推敲 重修订 从头议','图卷 蓝图 见锋芒 意气扬 辨短长 定周详 待商量 待端详 换新章 易旧章'],
 ['门前 桥边 窗前 帘前 庭中 檐下 阶前 楼头','心意 衷曲 当面叙 向君诉 寄明月 藏诗里 留几日 迟些诉 换词说 重新叙','双影 人影 共徜徉 倚斜阳 伴茶香 映轩窗 隔纱窗 待春阳 转回廊 过短墙'],
 ['村前 田间 城南 山间 江边 桥头 坡前 村南','收支 钱谷 分行记 逐条列 依时记 分开计 查明细 再清点 从头算 重新计','稻穗 麦穗 映晴阳 渐盈仓 带清香 粒粒香 待秋阳 尚含霜 换新粮 送邻坊'],
 ['重温 再读 初翻 细读 灯前 窗前 重翻 夜读','疑处 难处 亲身试 细求证 先圈点 逐条记 留明日 书笺上 换角看 从头问','一卷 千卷 见华章 放清光 字生香 意味长 待思量 待推详 换新章 别有方']
];

const banks=frames.map(([title,loc,rows])=>rows.map(r=>[sw(loc),sw(r)]));
const last=finals.map(([loc,x,y])=>[[sw('且将 试把 欲将 愿把 先将 且把 今将 还将'),sw(x)],[sw(loc),sw(y)]]);
function pack(bank,mode,n){
 const [loc,w]=bank;
 return loc[n%8]+w[(n>>3)%2]+w[2+mode*2+(n>>4)%2];
}
function catalog(){
 const unique=new Set();
 for(const group of [...banks,...last])for(const bag of group)for(let m=0;m<4;m++)for(let n=0;n<32;n++)unique.add(pack(bag,m,n));
 return unique;
}
// 种子只在同一意象和同一判断的同义表达中选字，绝不决定吉凶。
function compose({theme,dir,topic,seed,size,source}){
 const k='木火土金水'.indexOf(theme),i=['综合','事业','姻缘','财运','学业'].indexOf(topic),m=mood.indexOf(dir);
 if(k<0||i<0||m<0)throw Error('判词取象不完整');
 const chosen=[...banks[k],...last[i]],slots=size===8?[0,1,2,3,4,5,6,7]:[0,1,6,7];
 let v=17;
 for(const ch of seed)v=(Math.imul(v,131)+ch.charCodeAt(0))>>>0;
 const used=new Set(),nouns=new Set();

 const lines=slots.map(slot=>{
   const b=chosen[slot];v=(Math.imul(v,1664525)+1013904223)>>>0;
   let n=v>>>27;
   for(let t=0;t<32;t++){
     const w=pack(b,m,n);
     if(!used.has(w.slice(0,2))&&!nouns.has(w.slice(-1)))break;
     n=(n+1)%32;
   }
   const line=pack(b,m,n);used.add(line.slice(0,2));nouns.add(line.slice(-1));
   return {line,variant:m*2+((n>>4)&1),source,slot};
 });
 return {title:frames[k][0]+['初开','静守','待晴','新境'][m],lines,poem:lines.map((s,i)=>s.line+(i%2?'。':'，')).join('\n')};
}
const api={compose,catalog,mood};
if(typeof module==='object')module.exports=api;else root.MingInk=api;
})(globalThis);
;
(function(root,notes){if(typeof module==='object')module.exports=notes;else root.YiNotes=notes})(globalThis,
[
 [
  "乾",
  "进",
  "天行不息，眼下宜自己先领一步。",
  "方向已经想清，也能持续投入时间"
 ],
 [
  "坤",
  "守",
  "厚土承物，先把接下的事稳稳做完。",
  "别人又来相托，手上还有未尽的责任"
 ],
 [
  "屯",
  "缓",
  "春芽破土费力，先请熟手带过第一关。",
  "事情刚刚起步，各项先后还理不清"
 ],
 [
  "蒙",
  "缓",
  "山泉初出，弄懂一个疑点再往下走。",
  "关键一步还不会做，身边有人可请教"
 ],
 [
  "需",
  "缓",
  "云聚未雨，宜备好所需，约期再问。",
  "进展有赖对方答复，眼下仍有余暇"
 ],
 [
  "讼",
  "变",
  "天水背行，先把争议之处同原约对照。",
  "双方各执一词，最初的约定仍可查证"
 ],
 [
  "师",
  "进",
  "众流可合，推一位大家信服的人领头。",
  "人手已经凑齐，尚缺能作决定的人"
 ],
 [
  "比",
  "进",
  "涓流相亲，不妨先约对方共办一事。",
  "双方都有合作意愿，尚不熟悉彼此习惯"
 ],
 [
  "小畜",
  "缓",
  "风聚薄云，先把缺的那一项补齐。",
  "准备已近齐全，唯有一项条件尚未落实"
 ],
 [
  "履",
  "守",
  "履近虎尾，守好自己的分寸再开口。",
  "初到陌生场合，还不清楚谁能作主"
 ],
 [
  "泰",
  "进",
  "天地气通，趁彼此愿谈时解开旧结。",
  "从前难以开口的事，双方如今都肯商量"
 ],
 [
  "否",
  "守",
  "天地相隔，收住新承诺，顾好手中事。",
  "几次联络未得回应，原有事务仍须照管"
 ],
 [
  "同人",
  "进",
  "旷野举灯，把来意说给圈外人听。",
  "目标能够公开，也愿接纳新伙伴"
 ],
 [
  "大有",
  "进",
  "日照四方，分一份有余之力助人。",
  "已有成果可分享，出力的人也能辨明"
 ],
 [
  "谦",
  "守",
  "山藏地中，受人赞许时也提一提同伴。",
  "众人合力做成的事，赞许却集中在你一人"
 ],
 [
  "豫",
  "进",
  "雷动人欢，趁兴把下次行动约定。",
  "大家热情正高，却还没有具体安排"
 ],
 [
  "随",
  "缓",
  "雷歇湖中，顺势停一晚再作决定。",
  "一日奔波已倦，眼前的事也容得稍候"
 ],
 [
  "蛊",
  "变",
  "旧梁遇风作响，须从最早的疏漏改起。",
  "相同麻烦再三出现，临时补救难以持久"
 ],
 [
  "临",
  "进",
  "临岸方知水势，宜亲自走到事发处。",
  "准备替别人拿主意，却还只听过转述"
 ],
 [
  "观",
  "缓",
  "风过千畴，宜再听一处不同的声音。",
  "眼下所得消息相似，却都出自同一方"
 ],
 [
  "噬嗑",
  "进",
  "硬壳横在眼前，照约定解开这道难题。",
  "其余条件都已谈妥，唯有一项争执未决"
 ],
 [
  "贲",
  "守",
  "山前火映，修饰宜止于照清本意。",
  "主要内容已定，正在斟酌怎样呈现"
 ],
 [
  "剥",
  "守",
  "山石剥落，先稳住赖以立足的根基。",
  "可用的时间或人手减少，难以处处兼顾"
 ],
 [
  "复",
  "进",
  "地底雷回，从最熟悉的一步重新做起。",
  "旧事停下已有一阵，如今有意再试"
 ],
 [
  "无妄",
  "守",
  "雷应时而动，遇意外宜据实应对。",
  "事情偏离预想，尚不清楚对方的本意"
 ],
 [
  "大畜",
  "缓",
  "山中蓄势，先借前人的得失磨眼力。",
  "打算承担更难的事，尚缺可参照的经验"
 ],
 [
  "颐",
  "守",
  "言语也有出入，存疑的消息暂留口中。",
  "听到牵涉别人的说法，来处却不清楚"
 ],
 [
  "大过",
  "变",
  "梁弯已见重负，须减去一事或请人分担。",
  "几项责任压在一处，已挤占必要的休息"
 ],
 [
  "坎",
  "守",
  "重滩相接，每过一关都要站稳脚跟。",
  "眼前的难处刚解，后面仍有相似考验"
 ],
 [
  "离",
  "进",
  "一灯传百灯，趁有人愿学时把诀窍教出去。",
  "已有一套可靠做法，也找到了接手的人"
 ],
 [
  "咸",
  "缓",
  "山上有泽，问过以后且静待对方开口。",
  "你已表明心意，对方还没有说出想法"
 ],
 [
  "恒",
  "守",
  "风向虽变，守住每日都能兑现的约定。",
  "长久的目标未变，日子却比从前忙碌"
 ],
 [
  "遁",
  "变",
  "山远天高，宜退开一步，少作无谓周旋。",
  "已经讲明界限，对方仍反复纠缠"
 ],
 [
  "大壮",
  "守",
  "雷声正盛，宜让不常开口的人把话说完。",
  "你能左右决定，旁人却显得有所顾虑"
 ],
 [
  "晋",
  "进",
  "朝阳出地，可把成果摆出来争取机会。",
  "已有拿得出手的实绩，恰逢有人问起"
 ],
 [
  "明夷",
  "守",
  "日沉地底，记下所见，另择时机再谈。",
  "一时无人肯听异议，稍后仍有商量余地"
 ],
 [
  "家人",
  "守",
  "炉边一诺，贵在把分内小事照常办妥。",
  "亲近的人长期共事，已有清楚分工"
 ],
 [
  "睽",
  "变",
  "火升泽下，目标相同也可各试一法。",
  "双方想要同样的结果，却争执该怎样做"
 ],
 [
  "蹇",
  "变",
  "山路逢水，宜回头向识途的人问路。",
  "原定走法受阻，尚有其他途径可探"
 ],
 [
  "解",
  "变",
  "雷雨已过，把追究旧话改为商量补救。",
  "误会已经澄清，双方也愿弥补损失"
 ],
 [
  "损",
  "守",
  "山下的水有限，少取一瓢便多一分余地。",
  "一时兴起想添新物，手边已有够用的东西"
 ],
 [
  "益",
  "进",
  "风雷相助，学来一个长处便动手试试。",
  "身边有人做得更好，也愿讲明其中门道"
 ],
 [
  "夬",
  "进",
  "水满高堤，宜说明缘由，尽早作出决断。",
  "事情已拖了些时日，作决定的依据已齐"
 ],
 [
  "姤",
  "缓",
  "风送新香，且问清来路再议长久。",
  "忽有陌生机会来到，所知仍限于初见"
 ],
 [
  "萃",
  "进",
  "众水归湖，召集同伴时也约好应变之法。",
  "多人即将相聚，还缺临时联络的安排"
 ],
 [
  "升",
  "进",
  "新木出土，选眼前够得着的一级往上走。",
  "远处的目标已定，眼下还能再添一点功夫"
 ],
 [
  "困",
  "守",
  "泽中水少，有限的心力只护最要紧的事。",
  "处处受到限制，暂时无法照顾所有请求"
 ],
 [
  "井",
  "变",
  "井泉仍在，先修好从井里汲水的工具。",
  "现成的条件尚在，取用时却屡屡受阻"
 ],
 [
  "革",
  "变",
  "水火相激，旧法该换，先议何时换。",
  "原来的做法已难维持，新办法也试过了"
 ],
 [
  "鼎",
  "变",
  "鼎中调味，按各人所长重新分派职责。",
  "人手本已够用，却常有人忙得顾不过来"
 ],
 [
  "震",
  "缓",
  "惊雷乍响，先稳住手边事，再核实消息。",
  "突来的消息打乱安排，尚未得到证实"
 ],
 [
  "艮",
  "守",
  "重山有止，做到原定的分寸即可收手。",
  "原先要求已经达到，仍有人提议反复添改"
 ],
 [
  "渐",
  "进",
  "山木添年轮，待前一步走稳再近一分。",
  "彼此已适应现状，也愿尝试下一步"
 ],
 [
  "归妹",
  "缓",
  "雷动泽上，先谈日后的难处再许长约。",
  "初识时颇为投契，尚未一起处理过分歧"
 ],
 [
  "丰",
  "进",
  "雷电齐至，趁四野通明把积疑查清。",
  "知情的人和所需材料眼下难得齐备"
 ],
 [
  "旅",
  "守",
  "山头借火，暂居之地宜先守当地规矩。",
  "身在新环境，预计只作短暂停留"
 ],
 [
  "巽",
  "进",
  "风入回廊，要紧的嘱托宜再传一遍。",
  "事情需经多人转达，细节容易在中途走样"
 ],
 [
  "兑",
  "进",
  "两泽相连，带着一个具体的疑问去会友。",
  "朋友各有经验，也愿相互请教切磋"
 ],
 [
  "涣",
  "变",
  "风吹波散，重拾旧愿，从一件小事聚人。",
  "同伴渐渐疏远，仍有一件共同在意的事"
 ],
 [
  "节",
  "守",
  "池水有岸，定下平日守得住的限度。",
  "同一件事屡次多占时间，已影响日常安排"
 ],
 [
  "中孚",
  "守",
  "风过留纹，先兑现一件小事让人放心。",
  "对方在意你的诚意，已有承诺可以履行"
 ],
 [
  "小过",
  "守",
  "飞鸟宜低，多留心一处容易出错的细节。",
  "眼前的事规模不大，却有几处需要核对"
 ],
 [
  "既济",
  "守",
  "船已靠岸，系好缆绳再安心离开。",
  "主要事情已经办成，尚未逐项检查交接"
 ],
 [
  "未济",
  "缓",
  "隔水见灯，最后一段仍要循次走完。",
  "离完成只差几步，关键一项还未确认"
 ]
]);
;
/* 各层分别保留原始证据。行运、分歧与细解均为本站的文学读法。 */
(function(root){
'use strict';
const node=typeof module==='object',G=node?require('./engine.js'):root.GuanMing;
const windows=new WeakMap();
// 子时在民用日期的两端，不能用正午代填。只比较与当前交节侧相容的时段。
function possibilities(c,natal){
 if(windows.has(c))return windows.get(c);
 const [year,month,day]=c.solar.split('-').map(Number),date={year,month,day,lunar:false};
 const shown=G.calculate({...date,hour:null,minute:null});
 const offset=shown.change?.at.split(':').reduce((s,x)=>60*s+Number(x),0);
 const after=!!shown.change&&shown.charts[1].codes===c.codes;
 const slots=[0,1,3,5,7,9,11,13,15,17,19,21,23],rows=[];
 const clock=s=>[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':');
 for(const [i,hour] of slots.entries()){
   const min=Math.max(hour*3600,after?offset:0);
   const max=Math.min((slots[i+1]??24)*3600,shown.change&&!after?offset:86400);
   if(min>=max)continue;
   // 同一时段内时干支固定，年月日柱使用所选交节侧。
   const t=G.calculate({...date,hour,minute:0}).charts[0].pillars[3];
   const pillars=[...c.pillars,t],model=natal({...c,pillars,matches:G.links(pillars.map(u=>u.z))});
   rows.push({from:clock(min),until:clock(max),pillar:t.g+t.z,dir:model.dir,level:model.level,clash:model.clash,god:model.god});
 }
 const dirs=[...new Set(rows.map(r=>r.dir))],consistent=dirs.length===1;
 const summary=(shown.change?'交节'+(after?'后':'前')+'，':'')+
   (consistent?'可选时段均取“'+dirs[0]+'”。':'不同时段可得“'+dirs.join('、')+'”，暂不定向。');
 const same=key=>rows.every(r=>r[key]===rows[0][key]);
 const common='各段同见'+c.m+'月、'+c.pillars[2].g+c.pillars[2].z+'日。'+
   (same('level')?'强弱均为“'+rows[0].level+'”。':'强弱随时柱而异。')+
   (same('clash')?(rows[0].clash?'日支在各段都遇冲。':'各段均未见日支受冲。'):'部分时段的时支与日支相冲。')+
   (same('god')?'月令取用线索均为'+rows[0].god+'。':'月令藏干是否透出会改变取用线索。');
 const result={rows,dirs,summary,common,dir:consistent?dirs[0]:'待'};
 windows.set(c,result);
 return result;
}
const dayImages='寒江浮素月 晓雪映晴川 春山初见绿 东风吹细柳 雨过见青山 槐阴初覆井 荷风送晚凉 萤火入疏林 秋声来远树 金风拂画栏 雁过满天霜 灯下听潮生'.split(' ');
const voices={
 比肩:['并辔还须各认程','分工','和同伴各说清自己负责的一段'],
 劫财:['共渡须知谁掌舵','边界','先划清双方各自能支配的部分'],
 食神:['慢火烹茶自有香','熟练','从已经熟悉的做法中选一件，完整做完'],
 伤官:['旧曲新弹细辨声','表达','换种说法，把想修正的地方说具体'],
 偏财:['市桥两岸问行商','取舍','比较两条可行路径，留意额外的付出'],
 正财:['灯前细数一仓粮','收支','把稳定可用的时间和资源列清'],
 七杀:['急雨来时先系舟','压力','先看哪一道期限最紧，提前留出余地'],
 正官:['循阶而上看门规','规则','核实对方明确提出的要求'],
 偏印:['旁开一卷问前贤','旁证','再找一个不同的例子核对'],
 正印:['案上留书待后学','积累','整理已经得到的资料和帮助']
};
// 同一干支在大运和流月重现时，长线看安排，月内看一次能核对的具体行动。
const smallSteps={
 比肩:['短笺逐项记分工','约同伴确认这次各自负责的事'],
 劫财:['檐下分明各系舟','把这次需要别人同意的一项先问清'],
 食神:['小火新烹一盏茶','独立做完一个熟悉的小任务'],
 伤官:['素纸重题一两行','把一句含糊的要求改成一个例子'],
 偏财:['两岸舟来问渡钱','比较两种安排各要多花多少工夫'],
 正财:['细看囊中几日粮','按这几周实际余下的时间重排一次'],
 七杀:['雨脚初来先闭窗','给最近的一道期限留出一天余地'],
 正官:['循例先查一纸文','对照一条明确要求检查准备是否齐全'],
 偏印:['再翻邻卷辨同异','另找一个例子核对当前的疑问'],
 正印:['旧卷新添一页笺','把这一回用得上的资料单列一页']
};
const aim={综合:'论眼前的事',事业:'说到前程',姻缘:'说到两个人的情分',财运:'说到家常用度',学业:'说到读书做学问'};
const images={
 比肩:['并辔是两匹马挨着走，缰绳仍各在手里。','这一程，同行的人分得清各自的路，反倒能相伴得久。'],
 劫财:['同坐一条船，若人人都抢着掌舵，船就只好打转。','人情可以长久，谁能替谁作主，却得早些讲明。'],
 食神:['这盏茶贵在火候，水一滚就倒，茶香还出不来。','日复一日的细功夫，最初不起眼，往后才尝得出滋味。'],
 伤官:['旧曲还是旧曲，换了指法，听的人就能听出新意。','一句话让人听懂容易，叫人肯听进去，倒须慢慢练。'],
 偏财:['桥两头的行商各有见闻，问过两边才晓得路上的花费。','来往的机会再多，也得留意自己肯拿什么去换。'],
 正财:['粮仓里点得清的那几袋，才够一家人安排日子。','这一程要算长账。常年接得上的，才禁得住细水长流。'],
 七杀:['急雨来时先系舟，手上许多事也有个缓急之分。','一遇忙乱，先保全那件丢了最难补的事。'],
 正官:['上了台阶还得过门槛，门里的规矩值得早些打听。','规矩弄清了，知道哪一步由自己作主，脚下反而从容。'],
 偏印:['旁开一卷，是让另一份见闻来印证手里的这一份。','久走一条路，最容易把惯例当成了唯一的走法。'],
 正印:['案上那卷旧书，是前人留给后来者的一段路。','多年积下的手记和经验，回头翻看，常能替人省些弯路。']
};
function periodReading(row,c,topic){
 const god=G.relation(c.dm,row.code[0]).god,[annualLine,point,annualAction]=voices[god];
 const [line,action]=row.title==='流月'?smallSteps[god]:[annualLine,annualAction];
 const scene=row.title==='流月'?'这一个月，且把“'+line+'”落在一件小事上。':images[god][row.title==='大运'?1:0];
 const image=dayImages[G.branches.indexOf(row.code[1])];
 const scope=row.title==='大运'?'十载看'+{分工:'同舟',边界:'分寸',熟练:'积功',表达:'新声',取舍:'去留',收支:'盈虚',压力:'缓急',规则:'绳墨',旁证:'异同',积累:'耕耘'}[point]:image;
 const flag=G.links([c.pillars[2].z,row.code[1]])[0];
 const caution=flag?.type==='相冲'?'与日支相冲，留一步调整的余地。':flag?.type==='六合'?'与日支六合，可留意协作的条件。':'';
 return {...row,god,point,verse:row.code+scope+'，'+line+'。',
   reading:scene+aim[topic]+'，'+action+'。'+caution+'（取象于'+god+'）'};
}
function finishPeriod(t,c,topic){
 if(!t?.annual||t.calendarOnly)return t;
 const readings=[t.decade,t.annual,t.monthly].filter(Boolean).map(row=>periodReading(row,c,topic));
 const thread=readings.map(x=>x.title+'看'+x.point).join('，')+'。';
 return {...t,readings,thread};
}
// 行和列分别为生辰和问事的四向，逐格解释，不用十门投票。
const axes='进守缓变';
const pairs=[
 ['进','两边都见可行之处，先迈一小步。'],['守','长线有空间，眼下先巩固手里的基础。'],['缓','长线可铺开，眼前的条件仍需核实。'],['变','目标可以保留，眼前换一条走法。'],
 ['守','眼前有机会，先在原有范围内试行。'],['守','两边都重延续，先把已有安排做稳。'],['缓','根基可以留，眼下先等要点明确。'],['变','保留原来的长处，只改眼前受阻的一环。'],
 ['缓','眼前虽有机会，长期条件仍有缺口。'],['缓','先补足长线所缺，再决定哪些承诺能维持。'],['缓','两边都需核实条件，先不做难以撤回的决定。'],['缓','眼前想变，先弄清长期的牵制。'],
 ['变','借眼前可行的小事，试一条新的路。'],['变','保持眼前运转，同时试着调整长期做法。'],['缓','长线需要调整，眼下仍宜先查清阻力。'],['变','两边都见转折，可先改变一件能撤回的小事。']
];
function combine(birth,ask){
 const [dir,note]=pairs[axes.indexOf(birth.dir)*4+axes.indexOf(ask.dir)];
 return {dir,note,agree:birth.dir===ask.dir,theme:birth.a.theme};
}
// 只在缺时且跨时段取向不一致时使用这组独立的中性题签。
function unplaced(theme,topic,voice,size,c,options){
 const i='木火土金水'.indexOf(theme);
 const shared=[...new Set(options.rows.map(x=>x.god))];
 const start=['窗前新竹影参差','檐前灯影映疏窗','垄上新泥带晚香','石上微光隐旧纹','桥下清波映远山'][i];
 const [one,two]={
  综合:['且将心事分行记','留取余笺待细详'],
  事业:['案头两策分开写','未定行程莫画疆'],
  姻缘:['两处心声须各听','莫凭片语定炎凉'],
  财运:['簿中来去分行记','未见全篇待细详'],
  学业:['卷中疑处留空白','细问来由再续章']
 }[topic];
 const rows=[
  [start,'起象 · '+theme,voice],[c.m+'月'+dayImages[G.branches.indexOf(c.m)],'时分',options.common],
  ['纸上三栏犹可读','已知','年月日三柱已有依据。'],['时辰一格尚空行','未知','缺失的时柱不以午时代替。'],
  ['几路云帆随水转','变化','时支可能带来新的相冲或根气。'],['归来仍见旧河梁','共处','这里保留已知三柱的共同信息。'],
  [shared.length===1?voices[shared[0]][0]:one,topic+' · 所问','先区分已经确认的事实和仍需补充的条件。'],[two,topic+' · 收句','在下方逐时试排中对比“'+options.dirs.join('、')+'”。这些都是假设，不能当成已知生时。']
 ];
 const lines=(size===8?[0,1,2,3,4,5,6,7]:[0,1,6,7]).map(slot=>({slot,line:rows[slot][0],tag:rows[slot][1],text:rows[slot][2],source:'zi'}));
 return {title:'留白待时',poem:lines.map((r,i)=>r.line+(i%2?'。':'，')).join('\n'),lines};
}
const api={possibilities,finishPeriod,combine,unplaced};
if(node)module.exports=api;else root.MingInsights=api;
})(globalThis);
;
/* 六爻分题。传统六亲的称谓和当代情境类比分列。只描述明爻，冲合不等同成败。 */
(function(root){
'use strict';
const node=typeof module==='object',A=node?require('./arts.js'):root.MingArts,G=node?require('./engine.js'):root.GuanMing;
const seats='初二三四五上';
const targets={
 综合:[['两条路如何取舍','世应','比较己方能做的和对面的条件'],['异地安顿','父母','借住所、契据看安顿条件'],['重启旧事','世','先看自己重新发动的条件'],['事务交叠','官鬼','以牵制自己的事务为线索']],
 事业:[['求职','官鬼','借功名、职事看岗位条件'],['职务调整','官鬼','看新职责和考核要求'],['转行','官鬼','新旧职责相较，不代断录用'],['小店经营','妻财','看货品、收支和周转']],
 姻缘:[['初识','应','留意对方明确说出的意愿'],['磨合','世应','双方的要求分开核实'],['异地','世应','比较双方可安排的时间'],['共同规划','世应','区分自己的打算和对方的承诺']],
 财运:[['日常收支','妻财','看日用钱物'],['等待回款','妻财','看约定款项'],['添置物品','妻财','看需要的物件'],['合伙分账','妻财','按共同款项对账，另参世应']],
 学业:[['考试','父母','此处只问试卷与复习资料，不断名次'],['选择方向','世应','比较自身兴趣和课程条件'],['论文','父母','看文稿与所据资料'],['申请材料','父母','看文书和证明是否齐全']]
};
function link(z,b,name){
 if(!b)return '';
 if(z===b)return '临'+name+'建';
 const relation=G.links([z,b])[0];
 return relation?name+(relation.type==='相冲'?'冲':'合'):'';
}
function analyse(c,topic,index,dir){
 const spec=targets[topic]?.[index];
 if(!spec)return null;
 const [object,kind,why]=spec,{bits,moves}=A.cast(c.yao),n=A.najia(bits,c.dm);
 const split=topic==='财运'&&index===3;
 const rows=[],secondary=[];
 n.rows.forEach((r,i)=>{
   const hit=kind==='世应'?i===n.shi||i===n.ying:kind==='世'?i===n.shi:kind==='应'?i===n.ying:r.kin===kind;
   if(!hit&&!(split&&(i===n.shi||i===n.ying)))return;
   const links=[link(r.b,c.m,'月'),link(r.b,c.pillars?.[2].z,'日')].filter(Boolean);
   const moving=moves.includes(i);
   const mark=i===n.shi?'世':i===n.ying?'应':'';
   const name=seats[i]+'爻'+r.b+r.e+'（'+(moving?'动':'静')+'）';
   (hit?rows:secondary).push({i,kind:r.kin,mark,moving,links,text:name+[mark,...links].filter(Boolean).join('、')});
 });
 const relevant=[...rows,...secondary];
 const weak=relevant.some(r=>r.links.some(x=>x.endsWith('冲')));
 const response=relevant.some(r=>r.links.some(x=>!x.endsWith('冲')));
 const active=relevant.some(r=>r.moving);
 // 仅调整分题提示，不把“明爻未见”或某一爻位解释成吉凶。
 const pick=!rows.length?'待':weak&&response?'变':weak?'缓':active?'变':dir;
 const reason=!rows.length?'本卦明爻未见'+kind+'，未查伏神。分题暂不定向。':weak&&response?'冲与合或临建并见，分开核实条件。':weak?'所取爻遇冲，先核实这项牵制。':active?'所取爻发动，预留调整余地。':'所参各爻静且未见日月冲，沿用全盘方向。';
 const text=object+'参看'+kind+'，'+why+'。'+(rows.length?'本卦见'+rows.map(r=>r.text).join('、')+'。':'')+(secondary.length?'另见'+secondary.map(r=>r.text).join('、')+'。':'')+reason+'未合断旺衰或应期。';
 return {text,pick,rows,secondary,reason,kind,object};
}
const api={targets,analyse};
if(node)module.exports=api;else root.MingFocus=api;
})(globalThis);
;
// 每组按“进、守、缓、变”排列。来意和处境由来客选定，不参加排盘或取向。
(function(root){
'use strict';
const node=typeof module==='object';
const F=node?require('./focus.js'):root.MingFocus;
const A=node?require('./arts.js'):root.MingArts;
const E=node?require('./evidence.js'):root.MingEvidence;
const prompts={
 综合:['近来心里挂念的，属哪一桩？',[
  ['两事难选','一溪分水绕双桥','各走一小步，看看哪边能得到真实回应。','先留下两边都用得着的准备。','把各自最难反悔的一步圈出来，先弄清代价。','除了二选一，试问能否分两段做。'],
  ['初到异乡','客路初逢陌上灯','先找一个每周能去的地方，认识一位熟面孔。','把吃住和通勤的节奏安顿下来。','先实走一遍日常路线，再定长住的地方。','试试换一条路，看看哪些地方更方便。'],
  ['旧事重启','故园新笋破春泥','挑一件还做得来的小事，今天接上。','先捡回最管用的旧习惯。','查一查上次停下的原因还在不在。','这次从最容易坚持的一步重新开始。'],
  ['琐事缠身','案头诸事似丝长','先办一件做完就能让别人接手的事。','每天留一段不接新事的时间。','把确有期限的事和可以商量的事分开。','把总要返工的一件事换个顺序试试。']
 ]],
 事业:['同问前程，客官走到了哪一步？',[
  ['正在求职','袖中一纸待投门','挑一个匹配的岗位，附上一份对得上要求的作品。','保留最能说明能力的一段经历，围绕它准备面试。','先核对岗位职责和实际工作内容，再决定是否投递。','把简历里的一项职责改成一件亲手解决过的问题。'],
  ['在职求升','旧阶更上一层楼','拿最近交付的成果，约负责人谈下一步职责。','先把手上的一件事做成别人可接手的样板。','先问清考核标准和评议时间，别靠猜测加码。','若眼下没有空缺，试问能否先负责一项小任务。'],
  ['考虑转行','旧舟欲试别江潮','找一位同行聊一次真实的工作日。','盘点能带走的本领，拿旧作品和新岗位逐项对照。','先把新方向的日常工作摸清，再作决定。','试做一份新行业的小任务，看看兴趣能否落到手上。'],
  ['经营小店','小店初悬一面旗','请一位老客试用新品，听他讲哪处不顺手。','把回头客最在意的那一点守住。','先问几位没再来的客人，哪里让他们犹豫。','只换一处陈列，记下客人询问的变化。']
 ]],
 姻缘:['这一问，想谈两个人之间的哪件事？',[
  ['初识有意','隔岸桃花映水明','发出一次容易婉拒的邀请。','照常往来，看看是否彼此都愿意主动。','给对方答复的空间，不从沉默里猜心意。','换一个双方都喜欢的话题，看看谈话是否自在。'],
  ['相处磨合','同檐共听夜来风','找一件彼此都愿意调整的小事，试行一周。','留住双方都舒服的相处习惯。','各自说清感受，再商量解决办法。','把“你总是”换成“这一次我希望”。'],
  ['异地相处','两城灯火隔重山','一起约定下次通话的时间。','留下双方都做得到的联系频率。','先问清彼此的作息，别把迟回当作疏远。','把长谈换成一次共同做的小事，再聊感受。'],
  ['想谈将来','一盏清茶话岁长','先谈一个具体问题，比如希望在哪里生活。','回看彼此已经说好并做到了的事。','先听对方是否也有意愿谈长远安排。','各写下最在意的三件事，再比较相同和不同。']
 ]],
 财运:['说到钱财，哪一笔最叫你挂心？',[
  ['日常收支','灯下翻开旧账簿','从最近七天的收支开始记一页账。','把每月固定支出单列出来。','先找出金额不明的几笔支出。','试按用途分类，找出容易漏记的一项。'],
  ['等待回款','归舟未见水云间','把交付凭据和约定日期列清，向对方确认进度。','把双方确认过的金额和日期留好记录。','核对验收步骤，分清是资料未齐还是尚在排期。','换一种问法，直接问下一步由谁核对。'],
  ['添置物件','市上琳琅满眼春','先把最常用的功能当场试一遍。','写下必须满足的三个条件，逐项比对。','把后续维护和耗材也列入比较。','问问能否先借用体验，再决定需要哪一种。'],
  ['合伙分账','两家灯火共一舟','把共同认可的一笔账对清，再逐项往下核。','沿用双方都看得懂的凭据和记账方式。','先标出分歧所在，分别核实金额与分工。','将出资、工时和费用分开列给彼此看。']
 ]],
 学业:['书案上的难处，在哪一头？',[
  ['准备考试','灯前摊卷夜初长','限时做一份小卷，找出最能改进的一类题。','隔两天重做旧错题，确认能独立写出步骤。','先对照考试范围，找出尚未覆盖的章节。','把一段重读时间换成合卷自测。'],
  ['选择方向','书山岔路入云深','各试听一节课，记下还想追问的问题。','先学两个方向共用的基础课。','比较实际课程和作业，别只看专业名称。','试着做一项跨两个方向的小作业。'],
  ['论文研究','一案残编待细寻','选一个能用手头资料回答的问题，先做一张图。','先把已有结果的来源和复现步骤补齐。','把最关键的结论和证据逐一配对，标出空缺。','从最难解释的反例入手，重写研究问题。'],
  ['申请材料','几页新笺待雁传','先请熟悉要求的人试读一份材料。','把已核过的材料按期限归档。','核实最新清单，逐件确认格式和截止时间。','按审核者的阅读顺序重排材料，先放最关键的证据。']
 ]]
};
const bounds=[
 ['先不补充','',''],
 ['时间紧','忙里留得半时闲','若只剩半小时，就把这一步缩到半小时内能做完。'],
 ['独自摸索','独行先辨路边碑','独自摸索时，找一份可核实的实例作对照。'],
 ['家中有牵挂','院里灯明亦待归','先留出照顾家人的时间，再安排余下的事。'],
 ['有人可商量','且听同行一席言','把最拿不定的一点交给信得过的人，请他指出遗漏。'],
 ['刚有过挫折','雨后重看旧日痕','把上次受挫的原因写清，尤其留意这次有什么不同。'],
 ['刚换了地方','新乡先认旧时星','在新地方，先核对本地条件与过去有何不同。']
];
const endings=['且试春风第一程','且将根本细栽培','且待浮云过远山','另向溪头觅渡船'];
// 所问变细后，逐句末两条只谈当事人自己选的事。与四向对应的行动仍保留在赠言中。
const questions={
 综合:[
  ['把两条路各自要放弃的东西写在纸上。','哪一种代价是你愿意承受的？'],
  ['刚到一地，先留意什么事情最消耗精力。','过一周再看，有哪一件已经不必求人也能办妥？'],
  ['旧事再拾，今天的条件和当时未必相同。','从上次留下的东西里挑一件仍可用的，省去重头来过的工夫。'],
  ['手上事情多，未必件件都要亲自做。','挑出一件能推迟或商量分担的事。']
 ],
 事业:[
  ['把岗位要求和自己的经历并排看，哪一项最有凭据？','面试时，用一个具体例子说清自己的做法和结果。'],
  ['把做得好和能承担更大责任分开看。','如果接手下一级职责，谁能接住你现在的工作？'],
  ['想离开旧环境和喜欢新行业，是两个不同的问题。','把最向往的工作拆成日常任务，再看自己是否愿意长期做。'],
  ['同样是生意清淡，路过的人少和进门后没有买是两回事。','分别记下进店和回头的人数，看看变化究竟发生在哪里。']
 ],
 姻缘:[
  ['初识时的好感要留给双方慢慢确认。','对方若表示不愿继续，就尊重这个回答。'],
  ['先分清是生活习惯不同，还是对同一件事有不同期待。','下次再遇到这件事，双方各愿意调整哪一点？'],
  ['联系的长短和彼此感到的亲近并不总是一致。','问问对方，什么时候最需要陪伴，什么时间更想独处。'],
  ['一起生活涉及许多细节，先谈各自最看重的一件。','若答案不同，给双方留下重新考虑的余地。']
 ],
 财运:[
  ['把偶尔一次的大额支出与经常出现的小额支出分列。','先找出能解释这个月差异的一项。'],
  ['约定应付、已经验收和实际到账是三个节点。','下一次核对时，把尚未完成的那一步写清楚。'],
  ['想一想过去一个月，什么时候确实需要它。','如果同样的需要再次出现，手边有什么东西可以代用？'],
  ['先确认彼此记的是同一段时间、同一批款项。','把已经确认和仍需核实的项目分列。']
 ],
 学业:[
  ['区分不会做、没读懂题和时间不够三种失分原因。','重做时只看这类问题是否减少，不用一次分数给自己下定论。'],
  ['兴趣可以从入门课开始验证，困难往往在后面的练习里显现。','选一道有难度的练习，看看愿不愿意继续追问。'],
  ['区分资料直接支持的发现和仍待检验的解释。','假如换一个例子，结论还能成立到哪一步？'],
  ['把每项要求和对应的证明材料摆在一起。','找一个不了解你的人试读，看看他能否迅速找到所需内容。']
 ]
};
function select(input,topic){
 const p=prompts[topic];
 if(!p||!input||input.topic!==topic||!Number.isInteger(input.caseId)||!Number.isInteger(input.bound))return null;
 const scene=p[1][input.caseId],bound=bounds[input.bound];
 return scene&&bound?{scene,bound,code:{topic,caseId:input.caseId,bound:input.bound}}:null;
}
function focus(c,topic,caseId){
 return F.analyse(c,topic,caseId,'守')?.text||'来意未明，暂看世应。';
}
const seasons='仲冬 岁暮 初春 仲春 暮春 初夏 仲夏 季夏 初秋 仲秋 暮秋 初冬'.split(' ');
const scenes={木:'林下',火:'灯下',土:'田畔',金:'砚畔',水:'舟中'};
const tails=[
 '试新程 守初心 待佳音 另寻津 听远音',
 '趁朝光 留余晷 待云开 换行程 惜分阴',
 '独探幽 认旧痕 问来人 访新途 辨路痕',
 '寄家书 护灯火 问归期 议归程 听家音',
 '约同游 话平生 问良朋 议新程 听友声',
 '再扬帆 理旧篇 待初晴 换新弦 读旧笺',
 '访新邻 觅安居 辨乡音 问他津 认疏星'
].map(t=>t.split(' '));
const lens={
 比肩:['同伴','和处境相近的人互相核对做法','把能独立办到的部分圈出来。'],
 劫财:['分担','先确认谁能分担哪一段','别把还没答应的帮助算进安排。'],
 食神:['熟练','留下一次从头到尾做完的记录','看看哪一步已经可以稳定重复。'],
 伤官:['表达','把最容易被误解的一句换成实例','让不熟悉情况的人复述一遍意思。'],
 偏财:['机会','在两种做法之间比较额外的付出','同时留意被占去的时间原本能做什么。'],
 正财:['用度','按每周实际可用的时间列一张表','只把能持续做到的部分排进下周。'],
 七杀:['压力','先标出最难挪动的一道期限','给最容易耽搁的一步留出余地。'],
 正官:['要求','把对方说过的条件逐项写下','分清明确要求和自己的推测。'],
 偏印:['旁证','再找一例做法不同的经历对照','看看换了条件后还有哪一点成立。'],
 正印:['积累','先把已有的材料按用途归拢','挑一份最能说明情况的记录留作凭据。']
};

function describe(r,c){
 const id=r.main.id,orig=r.joint?r.joint.originals.find((_,i)=>r.joint.rows[i].id===id):r.raw;
 if(id==='zi')return c.pillars.length===3?'生时未详。时柱可能补入新的根或透干，强弱仅作三柱初读。':'格局看月令，扶抑看根气与生助。二者各有所问，不能从日干推出家境或性格。';
 if(id==='lu')return '纳音是两柱的旧称。相生相克只说明取象关系，禄位不等于俸禄。';
 if(id==='wei'){
  const rows=orig.tables[0].rows,i=['综合','事业','姻缘','财运','学业'].indexOf(r.topic),k=[0,8,2,4,10][i],other=rows[(k+6)%12];
  return rows[k][0]+(rows[k][2]==='无主星'?'为空宫，借对宫参照':'见'+rows[k][2])+'。对宫'+other[0]+'为'+other[2]+'。这里只列主星，未合辅煞和限运。';
 }
 if(id==='star')return '星历给出日月位置。以月相比作行动节奏是本站拟意，无法用来确定个人遭遇。';
 if(id==='base')return '节气三候按时间近似等分。古书中的风土物象不能代替你所在之地的实际物候。';
 if(id==='yi')return orig.brief+'。'+(orig.brief.includes('静卦')?'六爻未变，只读本卦。':'从本卦看起点，列出动爻，再借之卦设想变化。未逐爻占断。');
 if(id==='liuyao')return '正诗先读世应。补充来意后，分题参看六亲或世应，另列动静与月日冲合。今人的事由是类比，不作吉凶断语。';
 if(id==='mei')return '体用有前后，旧例有当时的场景。未说明的见闻留空，不把书中故事套到你身上。';
 if(id==='dun')return '门与宫需合看，还要辨所问何事。本站只读值使和落宫，不据一个门名判人吉凶。';
 return '初、中、末三传依次取象。所选传法可能和别本不同，三传并不对应三个已知事件。';
}
function interpret(r,c,v){
 const id=r.main.id,j=r.joint,selected=select(v.occasion,r.topic),birth=!A.method(id).ask;
 const cross=j&&(j.ask.conflict||j.birth.conflict||!j.agree);
 const base={notice:describe(r,c),refs:[...(birth||j?['san','tan']:[]),...(!birth||j?['meihua']:[])],methods:[...new Set(j?[j.birth.a.id,j.birth.b.id,j.ask.a.id,j.ask.b.id]:[id])]};
 if(cross)base.notice='十门中有不同读法，保留分歧。'+base.notice;
 if(!selected)return base;
 const {scene,bound,code}=selected;
 const liu=j?j.charts[j.rows.findIndex(x=>x.id==='liuyao')]:id==='liuyao'?c:null;
 const assessment=liu?F.analyse(liu,r.topic,code.caseId,r.dir):null;
 const kin=assessment?.text||'';
 // 十门中的六爻只修饰本题。保留全局的缓行条件，不用一门覆盖整组。
 const hold=!!j&&r.dir==='缓'&&assessment?.pick==='变';
 const applied=hold?'缓':assessment?.pick||r.dir;
 const i='进守缓变待'.indexOf(applied);
 const labels=[scene[0],...(code.bound?[bound[0]]:[])];
 const month=seasons['子丑寅卯辰巳午未申酉戌亥'.indexOf(c.m)],place=scenes[r.theme];
 const verse=scene[1]+'，'+month+place+tails[code.bound][i]+'。';
 const origin='上句取“'+scene[0]+'”。下句从'+(j?'生辰':'')+c.m+'月取“'+month+'”，从'+r.theme+'象取“'+place+'”，末三字随'+(code.bound?'“'+bound[0]+'”与':'')+'分题方向而定。';
 const bridge=(j?'生辰取“'+j.birth.dir+'”，问事取“'+j.ask.dir+'”，合看取“'+r.dir+'”。':r.dir==='待'?'逐时试排有分歧，暂不定向。':r.main.name+'从'+r.main.rule[0]+'取“'+r.dir+'”。')+
  (assessment?(hold?'六爻有变，合看仍缓。':'')+'分题'+(applied==='待'?'暂不定向':'取“'+applied+'”')+'。':'');
 const pair=questions[r.topic][code.caseId],n=r.period?.p;
 const gods=n?.options?[...new Set(n.options.rows.map(row=>row.god))]:n?[n.god]:[];
 const use=gods.length===1?lens[gods[0]]:null;
 const lensName=n?.options?'各段共同的'+gods[0]:j?'生辰四柱的'+gods[0]:gods[0];
 const varying=gods.length>1;
 const suggestion=applied==='待'?pair[0]:scene[2+i];
 const hint=use?'从'+lensName+'借“'+use[0]+'”意，'+use[1]+'。':
   varying?'时柱未定，可分别想想'+gods.map(g=>lens[g][1]).join('，或')+'。':'';
 const advice=suggestion+hint+bound[2];
 const practical=suggestion;
 return {...base,detail:{code,labels,verse,origin,bridge,advice,kin,applied,practical}};

}
function citations(r){
 const o=r.occasion;
 return [...new Set([...o.methods.flatMap(id=>E.artBooks[id]),...(r.joint&&o.detail?E.artBooks.zi:[]),...o.refs,...(o.detail?.kin?['zeng','huo']:[])])];
}
const api={prompts,bounds,endings,select,interpret,focus,citations};
if(node)module.exports=api;else root.MingOccasion=api;
})(globalThis);
;
/* 七言判词逐句读本。依景物、句位及末三字查原句。~ 为句首的地点或动作，@ 为实际入诗的名物。
   每个词条依次写明取譬的侧重、字面、由景及事的理由。末联直接对应所问题目。 */
(function(root){
'use strict';
const topics=['综合','事业','姻缘','财运','学业'];
const readings={
 木:[
  {
   迎风起:["借","~的@迎风仰起了梢头。“起”字里有一股风托着。","竹子自己长高要些时日，风一到，梢头却能当即抬起来。这是说你手上已有几分底子，正好借一把外力。"],
   穿云去:["长","~的@向上长，望去仿佛穿进了云里。","诗里只叫你瞧竹尖，你倒往下数数竹节。底下缺了哪一节，上头也够不着那片云。"],
   依岩立:["伴","~的@靠着山石立住。“依”是挨着，也有倚靠的意思。","岩石替竹挡风，不能替竹生根。此处要分清，旁人的照应能帮到哪一步。"],
   临风立:["根","~的@迎着风，竹身仍立得直。“临”是面对。","竹叶动得厉害，竹根却没动。看一件事稳不稳，得看受了搅扰还守得住什么。"],
   承寒露:["耗","夜里寒气重，~的@上承着一颗颗冷露。","一滴露很轻，满枝的露却能压低竹梢。贫道怕的是许多小负担落在同一人身上。"],
   凝霜色:["辨","~的@结了霜，青色上蒙了一层白。","白的是霜，底下的竹子原是什么颜色，要等霜化开才好认。眼下的一次冷遇，未必说明常态。"],
   随风转:["顺","~的@让风吹得转了个方向，根仍埋在原处。","这是借竹梢的软，保住竹竿的直。外头条件改了，走法可以让一让，心里要紧的那件事还留着。"],
   斜穿径:["转","~的@斜斜伸过一条小路。“径”就是窄路。","竹子横在路中，路在竹后还通着。眼前绕半步，比硬要移走这丛竹容易。"]
  },
  {
   接朝阳:["机","天刚亮，~的@就迎上了头一缕阳光。","“接”字要紧。叶子早已舒展开，太阳一出来才接得住。时机到手以前，有些事就得备好。"],
   引曙光:["现","曙光是破晓时的光。~的@先亮起来，把人的目光也引了过去。","远处的人看不见竹根有多深，先看见的是发亮的叶尖。要让人识得全貌，得先有一样拿得出手的东西。"],
   带清香:["稳","~的@散着一股淡淡的香气，挨近了才能闻见。","香气清淡，久处才认得。这句说，有些好处得在寻常日子里反复见着，才算靠得住。"],
   护幽芳:["藏","~的@遮着僻静处的一点花香。“幽”说它藏得深。","竹叶替花挡了风，花才留得住香。还没长成的东西，早早拿出去让人评，容易受扰。"],
   覆薄霜:["待","~的@给薄薄一层霜盖住了。","说它“薄”，是叫你分清暂时的不便和久长的难处。先看这层阻碍靠什么才能消。"],
   染微黄:["近","~的@刚透出一点黄，满枝还没有变色。","“微”字只许你说看见了苗头。是一片老叶正常转黄，还是整株缺水，要再看几片才知道。"],
   映斜阳:["看","~的@让傍晚斜照的阳光映出了另一种颜色。","叶子还是那几片，光从侧面来，叶脉便清楚了。换一双眼看，常能看出自己漏掉的细处。"],
   换新装:["改","~的@换了一身新绿，诗里把长新叶说成换衣裳。","竹子换叶，地下的根还在。旧法子若已显得费力，先试着换一层做法。"]
  },
  {
   争先出:["步","~的@一个接一个抢着冒出地面。","地底的笋隔着泥，看不出谁长得好。头一步做出来，才有东西可比较。"],
   穿泥起:["阻","~的@顶破头上那层泥，露出了尖。","整片地都硬，笋尖却只顶开一小处。力气集中在最卡人的一处，才容易见效。"],
   披青箨:["限","“箨”读 tuò，是包着竹笋的壳。~的@还披着青壳。","壳把嫩笋护在里面，剥早了反倒伤它。有的规矩看着碍事，却替你挡了风险。"],
   藏深节:["藏","~的@外面还裹着笋壳，一节节竹身藏在里面。","看不见节，竹子日后却靠它长高。眼下有些工夫，得等用到时才显得出分量。"],
   犹待雨:["待","~的@迟迟没长高，还等一场雨。“犹”是还、仍旧。","笋已在土里，缺的只是让它长起来的水。事情若只差一个条件，就盯住那一个。"],
   眠泥底:["停","~的@埋在泥底，像睡着了一样。","“眠”字留有生机。土面没动静，地底怎样还不知道，别急着扒开来看。"],
   斜穿土:["转","~的@偏了个角度，从土里斜着钻出来。","笋能绕开硬土，靠的是肯改方向。通往同一个地方，未必只许走正门。"],
   从旁出:["另","~的@从老竹旁边的空处冒了出来。","竹根在地下相连，新笋却另占一处。老本钱也能长出一条原先没留意的路。"]
  },
  {
   润千行:["借","~的@滋润着一行行竹子。“行”在这里读如“杭”。","一股水按着行列流过去，许多株都能受益。有一种帮忙，能连带解开几桩难处。"],
   送清凉:["余","~的@捎来凉意，把近处的暑气压了下去。","竹子没有立刻拔高，先得了喘息的余地。眼前能替你省下力气的，也是实在的好处。"],
   护根长:["根","~的@渗到地下，护着竹根继续生长。","水绕过枝叶，直往根上去。把力气花在维持长久的地方，日后才不必处处补救。"],
   养幽芳:["伴","~的@养着藏在竹林深处的香草。","香气归了花，水却日日供着它。你看哪件事一直顺手，背后也许有个人在悄悄照应。"],
   入土凉:["辨","~的@渗进地里，连土也带上了凉意。","水能解渴，也会带来寒气。同一件事换个时候做，得到的好处就有差别。"],
   滴声长:["耗","~的@一滴接一滴，响了很久。","诗里不说水大，只说声长。容易低估的，是一点小事拖久了，占去多少心力。"],
   绕短墙:["改","~的@沿着矮墙拐弯，从墙边流了过去。","墙没有拆，水把直路改成了弯路。暂时不能改的条件，不妨先留着，另排先后。"],
   过石梁:["换","“石梁”是石桥。~的@越过桥面，到了另一边。","过了桥，水还接得上。这里在问，换了地方，手上的哪些东西仍旧用得着。"]
  },
  {
   拂衣过:["近","~的@掠过衣襟，像一只手轻轻拂了过去。","影子能落到衣上，说明人已走近了竹林。远处的消息，到了自己能亲手碰一碰的时候。"],
   连云动:["现","~的@连着天上的云影一起摇动。","小小一枝，投下的影子却连到远处。一件事做出个样子，旁人才能看见它还有什么用处。"],
   依墙静:["稳","~的@落在墙面上，安安静静不动。","墙给影子一个固定的落处。心里拿不定时，找一件平常能做准的事作参照。"],
   随人坐:["伴","人在~坐下，@也落在身旁，好像陪着人坐。","影子没替人说话，却始终在场。肯花工夫陪你把事做完的人，往往比一句热心话更要紧。"],
   浓如墨:["辨","~的@黑得像浓墨，下面的东西瞧不清了。","影子越深，越会把本来分开的几样东西盖成一片。笼统下结论，容易冤枉其中一件。"],
   遮来路:["阻","~的@遮住了来时的那条路。","来路被遮，回头便不容易。向前多走一步以前，值得先看看，万一不合适还能不能退。"],
   随日转:["看","~的@随着太阳移动，慢慢转向另一边。","竹竿没挪，影子却挪了。前后看法若不同，先找找是事情变了，还是看它的时机变了。"],
   横斜出:["分","~的@一道横着，一道斜着，各往一边伸。","从一丛竹里分出几道影子，说明原先拢在一起的事也能拆开办。"]
  },
  {
   达山庄:["到","~的@一路通到山里的村庄。","“达”写的是走到有人接应的地方。走了多远不如看这一程究竟办成了什么。"],
   到南冈:["到","~的@一直伸到南边的山脊。“冈”是低矮的山脊。","到了山脊，眼前这一段路便看全了。这里说的是一段路的结果，还没有替下一程下断语。"],
   引清凉:["余","~的@把林中凉风引到跟前。","小路让人走得下去，还因为沿路能歇脚。留下缓一口气的地方，这份安稳才守得久。"],
   带花香:["长","~的@一路飘着花香，花丛已被甩在身后。","花开有时，香却能带出老远。看一样东西的分量，得看事过之后还能留下什么。"],
   尚凝霜:["停","~的@上还结着霜。“尚”是到了此刻仍然如此。","看得见路，也得看脚下滑不滑。等到阻力真的消了再动，比凭日子猜更稳。"],
   入苍茫:["限","~的@渐渐伸进一片分不清远近的暮色里。","路到了眼力尽处，后头的光景就不能凭空补上。先把能说准的范围圈出来。"],
   转回廊:["顺","~的@拐了个弯，接上一段有顶的曲廊。","露天小路接上了廊檐，下雨也有了遮挡。原先的安排遇上变化，正可借已有的条件接着走。"],
   通别乡:["换","~的@通向另一处村落。“别乡”指别的乡里。","走的还是脚下这条小路，能去的地方却多了一处。旧本领放在另一处，也许会有新用。"]
  }
 ],
 火:[
  {
   随风起:["借","风一来，~的@忽然蹿高了一截。“随”点出这股力从外头来。","风能催旺火苗，也会停。眼下若有人推你一把，得想想这阵风过去，靠什么接着烧。"],
   通宵照:["长","~的@从入夜一直亮到了天明。“通宵”就是一整夜。","火头再高，也得有油有芯才能熬过长夜。这句看重的是后劲。"],
   无声照:["稳","~的@静静地亮着，四下无人说话。","你未必留意灯还在，等它一灭，才知道多少事离不得这一点光。平常做惯的事也有这样的分量。"],
   依然在:["根","~的@还亮在原处。“依然”暗含周围已有了变化。","四下景象变了，灯却认得出。盘点一下经过变动仍能留在你手里的东西，便知道能靠什么立足。"],
   含烟暗:["辨","~的@裹在烟里，光色发暗。“含烟”说火还在烧。","隔着烟看，难分是火小，还是烟浓。先弄清什么挡住了眼睛，再论好坏。"],
   微微颤:["近","~的@只轻轻抖了一下，火苗还没熄。","风是看不见的，从火苗的颤动才觉出窗缝漏风。小异样能指个方向，凭它还说不准缘由。"],
   随风转:["顺","~的@被风吹得偏向一边。“随”说明火苗是被带着走的。","灯芯还在原处，变的是风向。先看外头哪条条件改了，再想自己该怎样应对。"],
   移新处:["换","有人把~的@移开了。灯换了位置，里面还是原来那簇火。","一盏灯，朝墙摆只照出砖纹，挪到门边就能照路。光的用处，得看它落在什么地方。"]
  },
  {
   吐焰长:["现","~的灯芯向上吐出一道长长的火舌。","火芯藏在里头，火焰升起来，远处的人才看得见。有了底子，还得让人亲眼见一回。"],
   照明堂:["到","~的@把正厅照亮了。“明堂”在这里说的是敞亮的厅堂。","上一句看灯怎么亮，这一句看它照亮了什么。做事也得有个旁人能看清的结果。"],
   映短墙:["限","~的@照在一截矮墙上。“映”是光落在墙面。","墙有边，光照到哪里看得很清楚。先把自己照应得过来的那一段守好。"],
   伴书香:["藏","~的@照着书页。“书香”借书卷的气味写读书的日子。","一夜里灯光只照着几页，日积月累却能读完一部书。看不见的功课也在添底气。"],
   隔轻霜:["隔","~的@隔着一层薄霜，轮廓有些发虚。","霜虽薄，也能让一盏灯看成一团光。中间只隔一次转述，意思就可能变了。"],
   透微光:["待","~的@只透出一丝亮。“透”说明还有东西挡着。","这一线光够认出门在何处，门后是什么还瞧不清。下一步要等一件看得见的凭据。"],
   落衣裳:["看","~的@落在衣襟上。“落”写光从高处照到人身上。","原来举灯要看路，却先照到了自己身上。这是提醒你，换到对方那头，看看他能从你这里读出什么。"],
   映回廊:["转","~的@映在回廊上。回廊是沿着庭院曲折回环的走廊。","廊有弯，灯放在原处，再亮也照不到转角后面。先照清眼前这一折，才能看见下一段。"]
  },
  {
   开云隙:["机","~的@里，云层裂开一道缝，露出一点天光。","天还没全亮，缝已开了。能利用的是这段短短的空当，迟些云又可能合拢。"],
   迎初月:["步","~的@中升起一弯新月。“初月”刚露出细细一线。","月光还照不亮整条路，认出第一个路口却够了。这里许你先试一步。"],
   深如水:["余","~的@像深水一般，把白日的嘈杂都浸没了。","水静才能见影。先给自己腾出一段清静的工夫，才听得见心里真正挂念什么。"],
   沉如墨:["限","~的@像墨汁一样浓，远处近处混成一色。","夜越深，越该记得灯能照多远。到自己熟悉的范围为止，往外便得多问一句。"],
   遮人眼:["阻","~的@遮住视线，眼前的物件看不分明。","这句只说看不见，没说前头断了路。卡住你的也许只是少了一条消息。"],
   迷归路:["停","~的@让人认不出来时的路。“迷”说人失了方向。","方向还没辨明，脚步越快，回头越难。得先找到一处认得准的路标。"],
   随风散:["辨","~的@像雾一样被风吹散，原先看不清的东西露出来了。","夜色散开，景物各归其位。多得一条实情，先前的判断就得跟着重看。"],
   随星转:["顺","~的@随着星星移位而渐深，诗里借星移写时辰过去。","星位移了，先前认的方向也得重校。当初讲好的话到了今日，还作不作数？"]
  },
  {
   照千乡:["换","~的@把清光洒向许多村庄。“千”是说照得远。","一处灯火只能照一院，天光却是各处共用的。把眼光放远，手上这件事也许另有用处。"],
   引归航:["到","~的@给夜里返航的船指明了方向。","船靠天上的光认方向，最终仍得靠岸。这是让你先说清，到哪一步才算抵达。"],
   洒清光:["伴","~的@洒下清亮的光，周围景物一同显了出来。","两个人在同一片光下，才看得见彼此站在哪里。各自的打算也得摆在同一处谈。"],
   伴疏窗:["稳","~的@照在窗棂稀疏的窗子上，陪着窗内的人。","“伴”写的是一直都在。要看一份照应靠不靠得住，平常日子比一时的热闹更能说明。"],
   隔云长:["隔","~的@藏在云后，望着格外遥远。“长”说相隔得远。","看上去远，很可能是中间多了一层。隔着人问来的话，最好找当事人核对。"],
   未生光:["近","~的@还没显出明亮的光。“未”只说此刻。","还没亮，既可能天色未到，也可能云层未散。眼前没有回音，不能代对方作答。"],
   转西厢:["看","~的@移到西厢房一侧，西边的窗子亮了。","光先前照着你这一头，如今落在另一户窗前。换到另一边看，才知道对方碰到了什么。"],
   照他乡:["另","~的@也照到远方的异乡。","近处只有一扇窗，窗外还有同一片夜空。一个地方没着落，不能把别处的门也关了。"]
  },
  {
   随风歇:["步","~的@随着风势减弱停了下来。“歇”是暂时止住。","雨停给你一个出门的机会，地上却还湿。第一步轻些，正好试试脚下。"],
   收声早:["余","~的@比预想中更早停了，耳边听不到雨声了。","原本要等雨的那段工夫空了出来。好处在多了一点余地，未必非得立刻塞满。"],
   敲窗细:["稳","~的@一滴滴轻敲窗户，声响细小而有节奏。","雨点轻，屋里的人仍能照常做事。守得住自己的节奏，小干扰就不容易打断要紧事。"],
   滴檐静:["藏","~的@顺着屋檐滴落，四周静得能听清水声。","只有大声响停了，小声响才听得见。留心平常被热闹盖住的那一点需要。"],
   连宵落:["耗","~的@接连几夜下个不停。“连宵”说接连几个夜晚。","一场雨能挡，连着几夜，旧瓦的缝便会漏水。反复出现的难处最耗人。"],
   催人止:["停","~的@下得紧，逼得行人收住脚步。","诗里是雨催人停，赶路的心还在。外头条件不许，歇一歇也不等于改了主意。"],
   随风转:["余","~的@给风一吹，雨脚斜向另一边。","风变了，原来避雨的地方也会淋湿。旧安排里留一点空，遇上临时变化才挪得开。"],
   穿帘入:["阻","~的@被风吹进帘内，连屋里的东西也沾了水。","雨已越过了帘，外头的事开始影响屋里。先找出最早受影响的那一处。"]
  },
  {
   照前方:["现","~的@把门前一段路照得清清楚楚。","光落在门外，来人就知道该往哪里走。你能做什么，也得让来找你的人一眼看明白。"],
   引客忙:["伴","~的@亮起来，客人便循着光找上门来。","灯给来人指路，来人让这盏灯派上用场。事要往前走，得有人接得住你这头递出的信儿。"],
   护微光:["根","~的@护住了风里一点弱小的光。","留住火种，随时可以续上灯油。眼下最该护住的，是往后还能够重新开始的凭借。"],
   伴夜长:["长","~的@陪着人熬过漫漫长夜。","夜越长，越能分出一时亮堂和经得起久用的差别。长久靠的是补给跟得上。"],
   待朝阳:["待","~的@还亮着，等清晨的太阳升起来。","灯光够过门槛，天亮才看得清远路。要走得更远，还缺一件自己点不亮的东西。"],
   隐薄霜:["限","~的@隐在一层薄霜后，光线有了模糊的边。","亮处到暗处之间有一段看不真。把能认准的和凭猜想的分开，这才知道话能说到哪儿。"],
   换新光:["改","~的@重新亮起来。“换”的是光色，灯盏还留着。","老灯剪一剪芯，火就能亮些。若毛病只在一处，整件推倒重来未免可惜。"],
   移过墙:["分","~的@被提到了墙的另一边，原先背光的地方也亮了。","一盏灯移过去，这边就暗些。你想把力气用到新地方，先要清楚从哪一头匀出来。"]
  }
 ],
 土:[
  {
   迎春醒:["机","~的@入春解冻，诗里说它睡醒了。","一冬没下过锄的地，如今锄头入得去了。所谓机会，就是从前拦着你的那一关有了松动。"],
   开新垄:["步","~的@上新培出一道田垄，好让种子落脚。","先有这一垄，再有满田的庄稼。肯先圈出一小块地方来试，才知道种不种得活。"],
   留根脉:["根","~的@还留着上季作物的根系。","地上看似空了，地下的根却能再发芽。旧事留下来的好处，要到再用时才知道。"],
   藏新种:["藏","~的@里埋着新下的种子，还不见苗。","种子先得在暗处扎根。眼下看不到成果，有些准备却一天也省不得。"],
   犹带冻:["待","~的@还没化透，锄下去仍有冻块。","种子已经有了，土却还不接纳它。要紧的是辨出开工还缺哪一样条件。"],
   凝寒气:["停","~的@还积着寒气，地温没有升起来。","看天晴就急着下种，可能把种子冻坏。表面见好，还得看看里面暖了没有。"],
   经犁转:["看","~的@让犁头翻了个面，底下的土露了出来。","“转”字有翻出底细的意思。过去只看表面，这次不妨把平常压在底下的事翻上来。"],
   初翻起:["改","~的@刚翻过一遍，旧田沟还依稀可见。","同一块地，翻松以后便能重新安排种法。这句给你留住老底，又给你重来的余地。"]
  },
  {
   沐朝阳:["借","~的@沐浴在早晨的阳光里。“沐”写整株苗都照到了光。","苗已经出了土，才有叶子接得住光。手里先有点成形的东西，外力才帮得上忙。"],
   拔节长:["长","~的@茎节伸长，往上蹿高了一截。","拔节是实实在在多长了一段。要看有没有长进，可以拿今日同上一回比。"],
   护田庄:["伴","~的@围着庄子，像一道青色的护栏。","苗当然挡不住风雨，能护住庄户的是往后的口粮。眼下的照料，图的是日后有个依靠。"],
   满南冈:["稳","~的@连成一片，铺满南边的山坡。","一株长得出挑不算满坡。好在同样的办法换到另一块地也用得上。"],
   畏寒霜:["辨","~的@还嫩，一阵霜就可能卷了叶。","老树熬得过的冷，新苗未必熬得过。别拿别人经得住的分量来量自己。"],
   待晴光:["近","~的@已经出土，正等云开见日。","出苗和成熟隔着一季的工夫。事情有了开头，让人欢喜，却还不能当作已有了收成。"],
   换新妆:["现","~的@换了一层新绿，像换了衣裳。","根在地下长了许久，到了换叶才让人看出差别。你也得让别人看见新添的那一分本领。"],
   向暖阳:["换","~的@偏向有阳光、有暖意的一边生长。","哪一面暖，哪一面就长得快。看一处地方合不合你，要看它能否养得起你的长处。"]
  },
  {
   穿畦去:["步","~的@流过一道道菜畦。“畦”是用小土埂隔开的田块。","水沿沟流，先浇到最近的一畦。手里的事也有先后，先做得出反应的那一段。"],
   开新路:["另","~的@冲开一道新水路。","一处通了水，原先浇不到的地也能种了。一个办法学会，能做的事便多出一项。"],
   依堤过:["限","~的@挨着堤岸流过，没有漫出去。","堤岸拦住水，也把水送到该去的地方。有些界限守得明白，彼此才好长久相处。"],
   沿畦走:["根","~的@沿着田畦边的老沟流动。","以前开沟费的力，如今省下来了。手里已有一条常走得通的路，值得留着。"],
   逢沙阻:["阻","~的@在泥沙淤积处打了个转，下不去了。","上游有水，下游却干。找准淤住的那一小段，比往上游再添一桶水管用。"],
   犹未至:["待","~的@还没有流到田里。“犹”写等候已有一阵。","上游说放了水，田里却没见湿。中间还隔着一段路，得知道现在走到了哪儿。"],
   随坡转:["顺","~的@顺着坡势拐弯，绕到低处。","水只管往低处走，方向却随地形改。事情有了新条件，旧的次序也得跟着调。"],
   分流去:["分","~的@到了岔口，一股水分成几股。","两边都有地要浇，分出去一股，这边就少一股。先分清轻重才不会两头落空。"]
  },
  {
   送稻香:["现","~的@把成熟稻子的香气带了过来。","田里有了收成，远处的人凭一阵香才知道。做得好，也得有条路让旁人知道。"],
   度平冈:["机","~的@越过平缓的山冈。“度”是越过。","山势一低，风便过去了。碰上门槛低些的时机，原先难办的事就值得再问一回。"],
   拂田庄:["稳","~的@轻轻掠过田舍，禾苗随风点头。","“拂”字分寸轻，苗能通风又不倒伏。合适的力气，是用完了明日仍能照样做。"],
   带草香:["藏","~的@带来一缕青草香，草地还在视线之外。","闻着香才知道草还长着。有些事情没有明说，日常的一点用心却留得下痕迹。"],
   过野凉:["近","~的@一过旷野，身上就觉出凉意。","先是身上觉凉，再去看天色。感觉可以提醒你留意，究竟变了什么还得找证据。"],
   带微霜:["耗","~的@吹来，草叶上已添了一层薄霜。","“微”说眼前受损很轻。若一连几夜都这样，嫩叶就受不住了。"],
   换旧凉:["改","~的@吹散了原先积下的凉气。","风一过，旧日笼在心上的冷意也有机会散。上回不顺的事，可以换个做法再看。"],
   转东墙:["转","~的@绕过屋角，吹到了东边墙下。","迎面有墙，风从旁边也能过去。正面谈不拢，还有没有绕开争处的办法？"]
  },
  {
   扶犁进:["长","~的@扶稳犁把，向前开出一条长沟。","第一道犁沟直了，后面每一趟都有了准绳。头一回做细，省的是往后的工夫。"],
   荷锄起:["步","~的@扛起锄头准备下地。“荷”在这里是扛。","谈了半晌天气，此刻手上终于有了动作。动手一次，就能知道土到底硬不硬。"],
   巡阡陌:["辨","~的@沿田埂来回看。“阡陌”是田间纵横的小路。","庄稼照常长，仍要走到地边才知道哪一处缺水。看惯的事尤其容易漏看一角。"],
   看禾黍:["量","~的@低头察看庄稼的长势。“禾黍”泛指谷物。","种了几亩写在纸上，能收多少还要看穗子。心里盘算的数得拿实情校一校。"],
   停锄望:["停","~的@停下锄头，抬起头来看远处。","锄下去就难把幼苗接回去。遇到回不了头的一步，停这一下很值。"],
   犹观雨:["辨","~的@还在望着雨势，迟迟没有下田。","雨小能润土，雨大能冲苗。事情对你是利是弊，差在分量上。"],
   移新垄:["换","~的@从原来的一垄移到新开的田垄旁。","田还是这片田，换一垄，日照和水量都不同。人也有在一处费劲、换一处顺手的时候。"],
   开新畦:["另","~的@新整出一小方田，四旁用土埂隔开。","另开一畦，便能试一种新作物，老田的庄稼仍在。试新路也能给自己留条回路。"]
  },
  {
   映晴阳:["到","~的@在晴日下泛着金光。","能在日头下摊开给人看的，是已经结出来的谷粒。看事情走了多远，得看落到手里的成果。"],
   渐盈仓:["到","~的@一批批运回来，粮仓渐渐装满了。","“渐”字说得明白，一回只添一点，得回回有余粮入仓，才有后头的满。"],
   带清香:["余","~的@散着新粮特有的清香。","粮进了仓，香气还留着。眼下这桩事办完以后，能留给下一回什么好处？"],
   压枝黄:["长","~的@熟得金黄，饱满的谷粒把穗头压低了。","穗子垂得低，常是里面装得实。光看外头气势，容易低估了日积月累的分量。"],
   待秋阳:["待","~的@等着秋日的阳光晒透。","已经结穗，还得等晒干才好久存。眼看快成了，末尾那道手续更不能省。"],
   待天光:["限","~的@还在暗处，得等天亮才看得清。","眼下只摸着一把谷粒，还说不准整仓成色。把话留在有把握的地方。"],
   换新粮:["分","~的@收下来，仓里的陈粮要换成这一季的新粮。","旧粮先吃尽，新粮又没入仓，中间便有一段空当。换的时候，得看前后能否接上。"],
   送邻庄:["伴","~的@装好送往邻近的村庄。","粮一出自家的门，就牵涉另一家肯不肯接、怎么接。凡事有交接，便得听两头的说法。"]
  }
 ],
 金:[
  {
   初开面:["现","~的@刚切开一小面，露出里面的玉质。","玉还没雕成器，凭这一小面，行家已能看出些成色。先让人见到真东西，才好往下谈。"],
   迎光现:["借","~的@迎着亮处一照，原本看不清的颜色显了出来。","光没给玉添半分成色，却让人看得清。这里的助力，是有人能把你已有的好处照出来。"],
   存真色:["根","~的@保留着天然的色泽。“真”是本来的样子。","再怎样切磨，有一种成色磨掉就可惜。要先认出自己最值钱的地方。"],
   藏温润:["藏","~的@看着朴素，细看才有柔和润泽的光。","“藏”说好处不在第一眼。要等人拿在手里用过，才知道它有多妥帖。"],
   犹蒙尘:["辨","~的@表面还盖着一层灰。","尘一擦能去，裂纹却在玉里。先分清是眼下的误会，还是事情本身真有难处。"],
   仍含雾:["停","~的@像裹在雾里，里头的纹理还分辨不清。","玉隔着雾看，瑕疵和花纹容易认反。最怕心里先有了价，手上还没看明白。"],
   初磨就:["改","~的@刚磨出个模样。“就”是做成。","玉料本来就有，磨掉一点粗糙，拿在手里便不同了。旧办法值得先修一处试试。"],
   新裁罢:["换","~的@刚刚依着新样子切好。“罢”是做完。","同一块料，留长能做簪，取圆能做佩。换个用场，长处短处都会跟着变。"]
  },
  {
   透华光:["机","~的@透出明亮的光彩。“华”在这里说光彩。","光恰好从纹路透出来，此刻最容易认清成色。遇到人肯仔细看的时候，别把要紧处藏着。"],
   映晴阳:["现","~的@在日光下清清楚楚，深浅都看得见。","好纹和杂色一并见光，经得住细看才让人放心。拿得出长处，也要能说清分寸。"],
   细而长:["长","~的@像条细线，一直延伸到很远。","细说的是眼下的分量，长说的是能维持多久。小好处能一直有，便值得珍惜。"],
   辨圆方:["限","顺着~的@看，能分辨这块料哪里宜取圆，哪里宜留方。","圆与方各有用处，得先看材料容得下什么形状。给自己定一条做得到的界限。"],
   隐微光:["近","~的@里隐约藏着一丝光亮。","这一点亮，叫人值得再看一眼。凭一个亮点就断定满块都是好玉，却还太早。"],
   待端详:["待","~的@还得拿近了仔细看。“端详”就是反复察看。","粗看像一道纹，翻过面也许是条缝。得把没看过的那一面补齐了再说。"],
   换新妆:["看","~的@显出新花样，仿佛换了装束。","纹路长在里面，显成什么图样，要看人从哪头看。换个问法，眼前的毛病也许另有解释。"],
   映斜阳:["转","斜照的日光把~的@映得格外分明。","正面照过去一片亮，斜着照才看见凹凸。直问未必问得出，换个侧面也能求证。"]
  },
  {
   操刀起:["步","~的@拿起刻刀，准备落下第一刀。“操”是拿在手里。","图样画得再好，头一刀下去才知道石头吃不吃刀。先从一小处试手。"],
   扬眉笑:["到","~的@看着手中材料，眉头舒展开了。","匠人笑在看出这块料能做什么。眼下可喜的是有了做得成的把握，离交出成品还有一程。"],
   量深浅:["量","~的@先比量玉料的厚薄，看能下多深的刀。","刀深一分就少一分料。自己手头有多少余地，得在答应人家以前量清楚。"],
   依纹琢:["稳","~的@照着玉料原有的纹路雕刻。“琢”指雕磨玉石。","顺纹下刀省力，逆纹硬刻反容易崩。沿用已经试顺的办法，自有它的道理。"],
   停刀看:["停","~的@把刻刀停在手里，低头察看。","这一刀下去，少掉的料就添不回来了。越是难以回头的事，越值得停下来复核。"],
   犹斟酌:["辨","~的@仍在反复权衡，迟迟没有动刀。","雕得深，花纹才显眼，雕得浅，还能多留几分料。两样都有得有失，得先问你更舍不得哪一样。"],
   调刀势:["顺","~的@把刀尖放斜，改了下刀的方向和力道。","遇上硬处，手腕跟着松紧，刀锋才不易崩。人也得跟着实际的阻力改一改分寸。"],
   另裁样:["另","~的@重新画了个样子，预备另作一件器物。","原先画的图容不下这道纹，换张图，纹理倒能成为花样。试试给同一份材料另找一条路。"]
  },
  {
   落衣裳:["耗","~的@纷纷落在做活人的衣襟上。","玉器一点点成形，料也在一点点变少。只看做成了多少，容易忘记算上耗掉的那一份。"],
   舞斜阳:["近","~的@飞到斜阳里，一粒粒发亮，像在跳舞。","有碎屑飞出来，说明刀已经动了。动了工和交得出成品，得分开看。"],
   伴炉香:["藏","~的@落在香炉旁，和袅袅的香烟作伴。","香都烧过一回，案上才多出这点碎屑。一件精细活，外人看不见的往往是所费的时辰。"],
   入匣藏:["余","~的@也收进小盒子里。“匣”是带盖的盒。","大块料用完，碎料还另有用处。能把余下的东西收好，下一回就少费一点工夫。"],
   带微凉:["近","~的@摸起来还有一点凉意。","拾起一片能知道冷暖，凭这一片却猜不出整件器物的样子。眼前的线索有用，也有限度。"],
   映寒霜:["隔","~的@反着冷光，看起来跟地上的霜一样白。","隔远看两样都是白的，拿到手里，一样会化，一样还在。传来的话也得经得起这样一验。"],
   转流光:["看","~的@一动，反射的亮光也跟着转。","同一粒碎玉，换个角度便一明一暗。只听一边的说法，最容易把一时的亮当成全部。"],
   沾素裳:["耗","~的@粘在素净的衣服上，留下了痕迹。","你原想改的是玉，衣裳也得跟着洗。变动一处，往往还连着一笔没想到的开销。"]
  },
  {
   涤尘去:["辨","~的@把玉面上的灰冲掉了。“涤”就是洗。","洗得掉的是灰，洗过还在的才值得细看。去掉外头的说辞，看看还剩什么实情。"],
   穿石过:["长","~的@穿过石隙，从另一头流了出来。","流水靠的是不断，石头再硬，也有缝隙可循。能不能接着做第二回，比头回使多大劲要紧。"],
   无声绕:["伴","~的@悄悄从石头四周绕过。","水沿石边流，既没有搬开石头，也没有停下。彼此肯留些位置，便能相安。"],
   平如镜:["辨","~的@平静得像镜子，照得出物件本来的形状。","手还搅在水里，照见的脸就会变样。心里有气的时候听来的话，过后值得再核实一遍。"],
   凝寒色:["限","~的@映着冷冷的光，看上去满是寒意。","冷色是眼睛看见的，冷到什么地步还得伸手去试。能肯定的事，到哪里就说到哪里。"],
   微生冻:["耗","~的@表面结起一层薄冰，水还在底下流。","薄冰再结厚一点，原来通畅的地方就会慢下来。反复出现的小阻滞，值得趁早理清。"],
   随纹转:["改","~的@沿着石头上的纹路拐弯。","水把一道道凹槽显了出来。顺着已有的痕迹改，比硬凿出一道新沟省力。"],
   分流去:["分","~的@遇到石头，分作几股流走了。","一股水走不过去，分到石头两侧倒有了空处。原来打包在一起的事，可以分头处理。"]
  },
  {
   露锋芒:["到","~的@从新磨出的棱角上显露出来。“锋芒”借亮边说才气。","开头只看材料，到了这里已经能认出手艺。说自己有本事，得有一样实物能作证。"],
   耀明堂:["现","~的@照得厅堂生辉。","玉从案头摆进厅堂，便从自己把玩变成众人共见。成果到能给旁人看的时候，才知道谁认这份好。"],
   润而光:["根","~的@柔润又有光泽，明亮却不刺眼。","玉最耐看的，是看久了仍觉得舒服的那一层光。留得住人的长处，常在分寸上。"],
   静中藏:["长","~的@含在玉里，静着看才显出来。","好玉经得起久看，日日相处才知道的好处也一样。眼下平淡，未必分量轻。"],
   待磨光:["待","~的@还要等最后一道打磨才显得出来。","料已经成形，表面还粗。只差末尾一道工夫的时候，最要问准这一步由谁收尾。"],
   尚深藏:["阻","~的@还藏在深处，外面看不真。","想看深处的成色，须先知道外面还隔了几层。眼下该查的是哪一层最难过。"],
   换新光:["换","~的@在新的光线下显出了另一层光泽。","同一块玉，换个摆放的地方，显出来的成色就不同。手里的东西未必要换，也许只是放错了位置。"],
   别有光:["另","~的@另有一层光彩。“别”说的是先前未曾注意到。","本想取它的白，磨开倒见一脉翠。原来的打算若做不成，别漏看了另一种可能。"]
  }
 ],
 水:[
  {
   乘潮去:["借","~的@借着涨潮的水势离岸。“乘”是借力。","潮水替人省了几桨，船头朝哪儿却得自己定。有助力时，最该想清楚拿它来做什么。"],
   迎风发:["步","~的@迎着风动身了。“发”在这里是启程。","写的是出发，彼岸还没写到。眼下可走的是头一段，先试过才知道船好不好使。"],
   依堤泊:["根","~的@靠着堤岸停下。“泊”是停船。","泊船要有系缆的地方。先认稳眼下可靠的依托，风起时才不至于跟水漂。"],
   临流住:["稳","~的@在流水旁停住。“住”说的是船停，水还在走。","四周都在动，船却能守住位置。旁人忙着赶路时，你也有自己的节奏可守。"],
   逢风阻:["阻","~的@遇上逆风，往前划很吃力。","风是从船外吹来的。先辨出哪股力在同你较劲，别一上来便怪自己桨划得慢。"],
   犹搁浅:["待","~的@船底触到了浅滩，还浮不起来。","水浅时多上一个人，船反倒陷得深。先看缺的水位何时够，别忙着往船上加东西。"],
   回帆去:["顺","~的@扳回船帆，调头朝来路驶去。","迎风硬扯帆会翻船。先回到能掌舵的水面，才有机会再选一回。"],
   寻新渡:["换","~的@沿水面寻找另一个渡口。","要去的仍是对岸，能上岸的地方却有好几处。原先那处不合适，就值得换个落脚点。"]
  },
  {
   趁风张:["机","~的@趁风吹来，正好鼓了起来。","有风还须有人升帆。趁得上这一阵，靠的是早早把帆索理顺。"],
   过重冈:["长","隔着水岸望去，~的@已经掠过层层山冈。","船行水上，山冈在岸上，拿一座座山作记号才看得出走了多远。进展也得找个参照。"],
   映斜阳:["余","~的@映着夕阳，天色快晚了。","斜阳提醒人白日还剩多少。守住眼下的平稳，也得算准还能走几程。"],
   带水光:["伴","~的@沾上了水面反照的亮光。","帆的光有一半来自水面。眼下看似一人的功劳，背后也许另有人托着。"],
   隔烟茫:["隔","~的@隔着水雾，只看得见模糊的影子。","帆看得见，船往哪儿开却认不准。中间隔着人或消息，尤其容易猜错来意。"],
   待风扬:["停","~的@还垂着，等风把它吹起来。","一面帆能做的准备已经做完了。眼下欠的那阵风，靠自己多催几声也催不来。"],
   转他乡:["另","~的@改变朝向，驶往别处的村镇。","这一转连目的地也变了。原先只想有一条路可走，如今也可以问问，还有哪里值得去。"],
   向南方:["改","~的@转向南边，船跟着换了航向。","南是诗里给船定的方向。贫道借它说，几种走法摆在眼前，总得选一条试出个结果。"]
  },
  {
   推舟去:["步","~的@托着船往前送了一段。","船离开岸边，水势究竟顺不顺手就试出来了。动一小步，能换回实在的消息。"],
   穿湾入:["借","~的@越过湾口，涌进了内湾。","外头的水能推到湾里，靠的是中间有个开口。旁人递来的好意，也得有个地方接得住。"],
   轻拍岸:["稳","~的@一下一下轻轻拍着岸边。","水来又退，岸边却自有一定的节拍。要分清一时起伏和真正变了的规矩。"],
   依沙落:["限","~的@贴着沙滩退了下去，露出水边的痕迹。","潮一退，水到过哪里就看得清了。趁事情平静，把彼此各管哪一截说清楚。"],
   高如壁:["耗","~的@高高竖起，像一堵墙。","浪最高时冲过去，船上要耗的力气格外多。眼前这道难处，得算上硬闯的代价。"],
   拦归路:["阻","~的@封住了回去的水路。","去时顺手，未必还能原路返回。能否回头，也是动身前要问清的一件事。"],
   随风转:["顺","~的@被风带向另一边。","水流也能受风摆布。你看到人忽然改口，背后或许还有一层外头的变动。"],
   分南北:["分","~的@在岔口分开，一股往南，一股往北。","同来的水也会分道。原本绑在一块的事，走到这里各有各的轻重。"]
  },
  {
   引归航:["到","~的@照出归船该靠向哪一头。","水面宽，认准岸边的灯才知道还差多远。事先认准什么叫办成，心里便有数。"],
   照前方:["现","~的@照亮了船头前面的一段水路。","水底有礁，照亮了才有机会绕过去。肯把眼前的情形摊开，同行的人才好一同出力。"],
   守微光:["根","~的@在风里守着一点亮。","灯虽小，夜里还能凭它认出船的位置。最要紧的那点依靠，宁可少些也别弄丢。"],
   伴夜长:["伴","~的@陪着行船的人过了一整夜。","天黑时点一回灯容易，半夜还肯起来添油才费心。相伴的分量，要看后来有没有人照应。"],
   隔寒霜:["辨","~的@隔着寒霜，灯光有些发白。","光色冷，可能只是霜厚。仅凭听上去的语气，很难判断事情本身的好坏。"],
   隐苍茫:["近","~的@隐进一片水雾里，远远望去，水天已分不清。","亮点忽隐忽现，可能是船走远，也可能是雾浓。消息中断本身，还给不出缘故。"],
   过横塘:["转","~的@越过横塘，光点从塘的一头移到另一头。","看不见整条船，也能循着灯光认出它走过的路。直接看不清的事，往往有别的凭据可以查。"],
   照别航:["看","~的@又照出了另一条航道。","眼睛只盯着原来那条线，两边都容易漏看。换个位置站一站，才知道还有什么选法。"]
  },
  {
   凌空起:["现","~的@振翅离开水面，飞到半空。","鸟伏在沙滩时容易看漏，飞起来就认得出了。藏在心里的意思也得有个看得见的举动。"],
   冲云去:["机","~的@借一股劲向云里飞去。","鸟升得高，最容易看清前头的水道。趁眼界最开阔的时候，把几条路放在一起比一比。"],
   收双翼:["余","~的@落了下来，把两只翅膀收好。","翅膀收起来，下一程才有气力再飞。眼下能歇手的地方，也算这件事的好处。"],
   依舟立:["伴","~的@挨着船边站住。","鸟借船歇脚，船却照样有自己的去处。有人相助是好事，仍得听听对方愿意送多远。"],
   低飞急:["近","~的@贴近水面，飞得很急。","看得见的是鸟飞得低，远处有没有风雨还要再看天。一个异样，够提醒你留神，却不够下定论。"],
   避风雨:["限","~的@找地方躲开风雨。","知道哪一阵风自己受不住，才会先找遮蔽处。量一量自己能担到哪里，也是一种本领。"],
   回头望:["看","~的@已飞出一段，又回过头看。","一回头，离岸多远、偏了多少才看得明白。换了路，也得拿最初的心愿对一对。"],
   寻新渚:["换","~的@另找一块落脚的沙洲。“渚”是水中的小块陆地。","鸟能飞远，靠的是沿途有地方歇脚。想换一个去处，先看那里容不容得你安顿。"]
  },
  {
   接长江:["长","~的@从小水面接入了大江。","一段水路走通，往后才有了更远的路。眼下做成的一件小事，贵在下一次还能接着用。"],
   向朝阳:["到","~的@朝着初升的太阳伸展。","天亮了，航向也能再对一遍。先认一处能抵达的地方，免得走了许久还不知偏没偏。"],
   近渔庄:["根","~的@已靠近渔人聚居的村落。","有渔庄就有靠岸补给的地方。心里知道哪里可以安顿，往后才敢从容打算。"],
   入荷香:["稳","~的@穿进荷丛，一路能闻见清香。","船走得平缓，人才有余暇闻香。平常日子过得舒不舒服，也是值得保留的好处。"],
   雾茫茫:["辨","~的@满是浓雾，远近都难分辨。","雾里看去处处相似，容易把两条不同的路当成一条。等有一处能认准的标记再作判断。"],
   隔风霜:["待","~的@给风霜隔断，前头的情形看不见。","隔在中间的是一段坏天气。先问清哪一件事过了，船才可以走。"],
   转横塘:["改","~的@拐了个弯，转入一片横塘。","长河和池塘水势不同，进了塘还使原来的力，船就转不过来。换了处境，手法也该换。"],
   见新航:["另","~的@尽头，又露出一条可以通船的新水道。","见到新航道，只说明多了个选项。它浅不浅、能不能载你这条船，还得亲自探一探。"]
  }
 ],
 综合:[
  {
   书笺上:["“书”是写，“笺”是小幅信纸。把@写在一张小纸上。","一张笺能写的字有限。若只许写一句，最舍不得删的，往往就是牵住你的那件事。"],
   付行旅:["把@带上路，交给一程奔走去检验。","愿意想一想和愿意为它走一趟，分量不同。亲自试过才晓得自己情愿付出多少。"],
   说与月:["把@讲给月亮听。月亮在这里充当听话的人。","月亮不会劝你选哪条路。把旁人的意见放一放，你最盼的究竟是什么？"],
   藏怀里:["先把@揣在心里，暂不向外人说。","一句话刚说出口，旁人的期待就跟了来。没拿定的主意，留给自己想明白也好。"],
   留明日:["把今天牵挂的@留到明天再看。","若隔夜还放不下，才值得细查。倘若一觉醒来淡了，昨夜急的也许只是一口气。"],
   搁一夜:["把@暂且放下一晚。“搁”是放下，明日还可拾起。","能迟一晚的是自己拿主意的工夫。若有人正等你回话，先让他知道要等多久。"],
   重新理:["“理”本有理顺丝缕的意思。这里要把@一件件分开。","想做、该做、怕做不好，这三样容易缠成一个结。先问清究竟是哪一种拽着你。"],
   从头叙:["把@从开头说起，一直说到今天。","起初想解的那件事，如今还在吗？若早已过去，眼下舍不得的或许是已经花掉的工夫。"]
  },
  {
   照行装:["~的@照在出门要带的行李上。","行囊装不下所有家当。真要迈出这一步，哪一样少了就走不了，先把它备齐。"],
   伴归航:["~的@陪着返程的船一路到家。","“归”给出门的人留了个落脚点。试过一程以后，还能回到怎样的日子，动身时就该想好。"],
   静临窗:["~的@静静照到窗前。","窗把外头的喧闹挡开。等四下安静仍想留下来的那一件，才值得你多给些日子。"],
   入小窗:["~的@从一扇小窗照进来。","窗小，照不遍满屋，却够把案头看清。先把自己能作主的一件事办妥，旁的容后再看。"],
   隔薄霜:["~的@与人之间，隔了一层薄霜。","即使只隔一层，你见到的也可能变了样。经人转告的事，少补猜测，多问一句原话。"],
   隐微茫:["~的@在远处若隐若现，轮廓模糊。","看得见一点方向，仍看不清终点。答应人家时，只答应眼下有把握的那一段。"],
   照他乡:["~的@也照着别的乡里。","同一片光下，各处的日子却不同。把你的打算放进另一种日常里想想，原先的顾虑还成立吗？"],
   过短墙:["~的@越过矮墙，落到另一面。","墙能拦脚步，挡不住光。人还过不去，消息却可以先递过去，听到回音再想怎么走。"]
  }
 ],
 事业:[
  {
   交同伴:["把@交给一起做事的人过目。","交出去便要让人接得住。若你不在旁边解说，对方能看出头一件该做什么吗？"],
   付初试:["把@拿出来先试一次。“初试”在这里指初次尝试。","一试就能知道，纸上最顺的那一步，换到实际做时要花多少工夫。"],
   分头记:["把@按不同的经手人或事项分开写。","计划里一个“我们”，常藏着谁都以为对方会做的活。分开记，才看得出缺了哪只手。"],
   留案上:["把@留在书桌上，先不发出去。","案上的字还能改，一旦许了人便多了一份责任。先守住手头答应过的差事。"],
   询同道:["把@拿去问做过这行的人。“同道”是走过相近道路的人。","外人看见的是名头，行内人才知道日常。问他最忙的一天怎么过，比问一句好不好更有用。"],
   细推敲:["把@一字一句来回斟酌。“推敲”是反复比较哪种说法妥当。","“能做”和“由你负责”只差几个字，担子却不同。模糊的地方先请人说准。"],
   重修订:["把@重新校改。“重”读 chóng，是再一次。“修订”指对着已有的稿子增删。","要紧的是一个“修”字。修稿时把已有的实绩留住，改的是怎样让人看出它的用处。"],
   从头议:["把@退回开头，再商量一次。","若两个人连最后要交出什么都没说到一处，争先做哪一步也白费力气。"]
  },
  {
   见锋芒:["~@，其中最出色的部分开始显露。“锋芒”本指刀剑的尖端。","刀快不快，切过才知道。你最拿手的那一项，也得有一件办成的事来作证。"],
   意气扬:["~@，想到将来要做的事，人也精神起来。","图上画的是盼头，精神振作才是此刻真有的收获。趁着兴头办成一件实事，心气才续得上。"],
   辨短长:["~@，分辨各处的长处和短处。","本事离了用场就难分高低。一个做得慢却少出错的人，碰到讲求精细的活，慢也有慢的用处。"],
   定周详:["~@，把安排定得周全细密。","想得周全，要连出岔子时谁接手也想过。这样才知道自己承诺的事有没有着落。"],
   待商量:["~@，上面的安排还要等人一起议定。","“待”字留给另一方。只要还有一人没明确点头，就先把它当一份打算。"],
   待端详:["~@，还要凑近仔细察看。","远看图样漂亮，近看才见接缝。差事的名头听着好，落到一天里究竟做些什么？"],
   换新章:["~@，仿佛翻到了新的一章。这里借书里的篇章，比人生的一段经历。","这一章得写在日子里。前一句改的是纸上的打算，末句问的是，照这么改了，你的生活会有什么不同？"],
   易旧章:["~@，要更改从前的章程。“易”是更改，“章”在这里是规矩。","做不下去的也许只有一条旧规矩。把那条找出来谈，比一口气换掉整盘安排更有把握。"]
  }
 ],
 姻缘:[
  {
   当面叙:["把@面对面讲给对方听。","当面说有个好处，话没说清还能立即解释。对方若不愿继续，话也要收得住。"],
   向君诉:["把@讲给心里惦记的那个人。“君”是对那人的称呼。","“诉”字只管你这一头。你可以把喜欢说清楚，对方怎么答，仍由对方自己作主。"],
   寄明月:["把@托给明月遥寄，写的是想念一个人。","同看一轮月，心里所想未必相同。这一句能说你的牵挂，对方的心意还得听本人说。"],
   藏诗里:["把@写进诗句里，含蓄地藏起来。","藏得深，心意便容易被猜错。若真有一件事希望对方明白，留下句直白的话更体贴。"],
   留几日:["把@在心里留几天再讲。","过几日看那份心情还在不在，才分得开一时冲动和想长久相处的心愿。"],
   迟些诉:["把@稍晚些再说出口。","这句讲时机。一个人正忙或气还未消时，听进去的常是语气，等彼此愿意听再谈内容。"],
   换词说:["心里那份@仍在，只把说法换一换。","一句“你总不理我”把人推去辩解，换成“我想找段时间好好聊聊”，对方就知道你盼什么。"],
   重新叙:["把@重新讲一遍，让先前没说清的也有机会说出来。","同一段旧事，你记住自己受了委屈，对方也许记住自己当时害怕。两边都说完，才知道误会落在哪儿。"]
  },
  {
   共徜徉:["~的@并肩慢慢走着。“徜徉”是从容漫步。","一个人走得再快，也走不出一个“共”字。看的是两边愿不愿意等一等、靠近些。"],
   倚斜阳:["~的@相依在斜阳里，写的是傍晚相伴的光景。","夕阳只一小会儿，寻常的傍晚却有许多。两个人能否自在地消磨平常时光，更值得看。"],
   伴茶香:["~的@相对而坐，身旁飘着茶香。","一杯茶有凉有热，说话也有起有落。有话能说，没话也能安坐，便有相处的余地。"],
   映轩窗:["~的@映在带窗棂的窗子上。“轩窗”是屋里的窗。","诗从人的心意写到屋里的日常。谁记得对方的习惯，谁愿分担琐事，在这里才看得真切。"],
   隔纱窗:["~的@隔着一层窗纱，看得见轮廓，看不清神情。","猜测就像这层纱。眼前一份亲近究竟是礼貌还是情意，要由对方亲口说明。"],
   待春阳:["~的@正等春日的暖阳。","暖意要等两边都有。等候并不能换来答应，若对方已经拒绝，就尊重这句话。"],
   转回廊:["~的@绕过曲折的长廊，暂时离开了视线。","话讲僵的时候，留个转弯的地方。先从两个人都能谈的一件小事重新开口。"],
   过短墙:["~的@从矮墙上掠过，墙挡住了人，影子却越了过去。","你可以先让对方知道自己的心意。那道边界要不要跨过，须得两个人都愿意。"]
  }
 ],
 财运:[
  {
   分行记:["把@按进账和出账各写一行。","混在一行，只知道经手多少。拆开才看得清，最后有多少还在自己手上。"],
   逐条列:["把@一笔接一笔写下来。","总数报得出，未必每笔都记对。列到能和一张张凭据相认，才知道差额从哪儿来。"],
   依时记:["把@照实际发生的日子记下。","同样的总数，月初要付、月底才收，中间就会有一段接不上。日子也得入账。"],
   分开计:["按不同用处，把@分开合计。","同一笔钱若既当余钱又留作下月开销，等于许给了两处。分开才看得出哪一份已经有主。"],
   查明细:["把@的总数拆开，逐笔核对来路。","总账偏了一截，常常藏在不起眼的小数里。先找第一笔对不上的地方。"],
   再清点:["把@重新核一遍数目。","第二次最好换个凭据对照。同一张单子抄两回，漏掉的那一笔还是找不回来。"],
   从头算:["把@退回到起初的数目，从那里往后重算。","如果两个人认的起数就不同，往后每一步都算对了，结尾也对不上。"],
   重新计:["另换个算法，算一遍@。","把一次付的和月月要付的分开再看，原先显得便宜的东西，也许只是第一回花得少。"]
  },
  {
   映晴阳:["~的@在晴朗的日光下泛着金光。","阳光照见的是穗子。账上也得分清亲眼看见的数目和口头估出来的数目。"],
   渐盈仓:["~的@收割脱粒后，一批批填满粮仓。","“渐”字说的是积累。进来多少是一回事，每一回能留下多少，才决定粮仓能不能满。"],
   带清香:["~的@散发着谷物的清香。","粮留在手里，能吃能用，才闻得着香。先看看已有的钱物究竟帮你解决了什么。"],
   粒粒香:["~的@结出的谷粒，每一粒都有香气。","一穗从一粒粒看，才知道小数目也有分量。把反复发生的小额收支合起来看一回。"],
   待秋阳:["~的@还要等秋阳晒透，才能收进仓里。","有了穗，和有了能用的粮，中间还隔着收晒。约好的款项和已经到账的钱也隔着这一步。"],
   尚含霜:["~的@上还挂着霜，谷粒的成色未看清。","收成还没称过，账面上的估数便留有变动。先把确定和待定的数分开放。"],
   换新粮:["~的@熟了，新收的粮食要接替陈粮。","“换”字讲前后衔接。上一笔何时用完，下一笔何时真到手，这两个日子得对着看。"],
   送邻坊:["~的@收下来，送往邻近的街坊。","粮从这家送到那家，中间要过几双手。谁交给谁、交了多少，最好两边都认得同一张凭据。"]
  }
 ],
 学业:[
  {
   亲身试:["遇到@，把书合上，自己动手试一遍。","看人做时每步都懂，自己一做才会停笔。停下来的地方，才是这一回要学的。"],
   细求证:["碰到@，把依据一层层找出来核对。","答案碰巧写对，不等于中间推得通。每一步都说得出凭什么，才经得起换一道题来问。"],
   先圈点:["先在@旁边画圈作记号。","圈得越小，问题越清楚。从整章都难到只剩一句不明白，就知道该从哪儿问起。"],
   逐条记:["把@一条条记在纸上。","几道题都卡在同一步，缺的也许是一条基础。把相似的疑问放在一处，才认得出这个结。"],
   留明日:["把@留到明日再试。","过一夜，记住的答题次序会淡些。还能自己想起下一步，才知哪些道理真正留住了。"],
   书笺上:["“书”在此处是写。把@写在一张小纸条上。","只写一个“难”，明日还得重看一遍。写到“前一句如何推出后一句”，下回就有着手处。"],
   换角看:["把@换个角度来看。“角”在此处是看问题的方向。","一段话绕不明白，画成图或换个反例，原先藏着的条件常会露出来。"],
   从头问:["把@追溯到起头的那一句。","后头的难处，常是开头默认了一件未经证实的事。顺着推理往回走，找到最早说不清的一步。"]
  },
  {
   见华章:["~@，读见了文采出众的篇章。","好文章让你眼前一亮，能说清它好在哪里，才有可能把那一招用到自己的笔下。"],
   放清光:["~@，仿佛书页里透出亮光。","这光比的是豁然明白。原来只能背的一句，如今能换成自己的话讲给旁人听，才叫通了。"],
   字生香:["~@，连字句都仿佛有了香气。","香要慢慢品。同一行字，第二遍读能察觉头遍漏掉的意思，便是重读的收获。"],
   意味长:["~@，合上书以后，还有一层意思留在心头。","读完仍能提出一个好问题，说明你开始看出书里没有说尽的地方。"],
   待思量:["~@，还有一层意思要静下来想。","书页翻过去，疑问未必过去。把最不敢确定的那一句单独留出来，下一回专看它。"],
   待推详:["~@，其中道理还要逐步推求、细看。","推得太快，容易跳过一层依据。试把省略的那一步补上，便知自己到底懂了几分。"],
   换新章:["~@，翻到新的一章，换了讲法。","旧知识到了新题目里认不认得出，才是这一句要问的。把例子一换，再看原理还用不用得上。"],
   别有方:["~@，发现原来还有另一种办法。“方”就是方法。","两种解法看似相远，常常只在某一步分了岔。把分开的地方圈出来，便知道各适合什么情形。"]
  }
 ]
};

// 各行按综合、事业、姻缘、财运、学业排列。
const examples={
 借:["有人肯引路，正好请他把你带到能问准话的人跟前。","旁人能替你引见，到了桌前，得由你拿出做过的活。","朋友能安排相识，愿不愿再见，得看你们两个人。","核账时若有人熟悉来路，请他带你认一遍原始单据。","先生能点出错在何处，改过以后还得自己再做一遍。"],
 长:["若说近来有无长进，看看从前要人领着的事，如今能独自做几步。","问前程，最有分量的是你如今能独当一面的那道工序。","一回相谈甚欢可喜，往后几次是否依然相互惦记，更能说明情分。","账面一天的宽裕，和月月结余，是两回事。","读完合上书，过几天还能自己讲出几层道理？"],
 伴:["像约好一道出门，临时下雨了，谁还会来同你商量改道？","同人共事，平常说好谁接手，到紧急时还接不接得住？","两个人能否相互体谅，看一方累的时候，另一方愿意怎样分担。","钱过两家手，最好双方都认得同一笔数、同一个日子。","同窗能相互点拨，轮到自己落笔时还要各有主见。"],
 根:["若两条路都能走，先看哪条容得下你最想守的那件事。","在差事上，哪怕换一块招牌也能带走的，多半是你亲手练熟的功夫。","放在感情里，先看两个人能否好好听完彼此的话，尊重彼此的选择。","说到钱，先点清每月少不了的几笔，再看余下多少。","题目换个模样，仍能讲明白的那条原理，便是你的根底。"],
 耗:["一次只晚半个时辰，回回如此，一周又要赔上多少工夫？","一件随口应下的杂事，若日日都来，会不会耽搁你的正事？","每次不舒服都说算了，日子久了，攒下的委屈谁看得见？","一笔小钱不显眼，若隔几日就有一笔，合起来再看。","每遇同类题都从头翻书，兴许总在同一步失手。"],
 辨:["拿一次碰壁和过去几回并排看，才晓得这回特殊在哪里。","一回事情没办成，究竟是手艺欠火候，还是条件临时变了？","一次回话慢，可能只是那日忙。要懂对方在想什么，还得听本人说。","账上若多了一笔，先分清是新进的钱，还是旧账迟到。","一道题失手，重读题目能做出来，和从头就不懂，补法可不同。"],
 顺:["约定的时日若改了，原来答应的几件事还排得开吗？","对方若把交期提前，能交的内容也得重新商量。","两个人作息变了，原来约定的见面时辰也可再商量。","一笔钱的来去日子变了，就该重看同一段的收支。","能整块用来读书的时间少了，原来一口气读完的章节也可分几回。"],
 转:["两件事一时难决，能不能先问到决定这两件事的那个人？","想知道一份差事合不合身，问一句上周最忙时做了哪些活，比问累不累更具体。","谈将来太远，不妨先聊下次两个人都空的一天想怎么过。","总数暂时对不上，从一张双方都认的收据向前后查。","正面解不出，试举个最简单的例子，看结论在哪一步站住了。"],
 机:["若有人这会儿愿意细听，把最怕说不清的那件事先讲。","轮到你说自己的长处，拿得出一件成品，便省了许多解释。","两边若都乐意继续聊，正好商量下回何时方便。","趁经手的人和凭据都在，把日期、数目当面认一遍。","有人肯替你指点，先把卡住的那一步标出来。"],
 现:["你若盼人相帮，得让他知道自己究竟在哪一步犯了难。","说你做事细，不如拿出一份曾替人查出差错的记录。","一句“有空见”听不出多少心意，彼此肯为这次见面留出工夫就具体了。","一笔款项有没有落定，凭据上的日期和金额比口头印象清楚。","一段学问懂了多少，给没读过的人讲一遍，便听得出来。"],
 稳:["选一件忙起来也能照常做的小事，看看一周后还守不守得住。","忙时仍能按约交活的那套办法，值得留下。","闲时相聚容易，忙起来仍能提前打声招呼，才见平日的体贴。","把反复出现的几笔单列，就知道平常一个月大致用去多少。","读书的工夫若不多，日日能自己讲明白一个小问题也很可观。"],
 藏:["眼下别人看不见的那些准备，哪一件已经能派上用场？","一份交得准时的活，背后也有你提早查出的几处差错。","对方曾经认真记下你怎样才舒服，这也算一份心意。","翻翻平时不显眼的明细，有没有一笔隔一阵便要付的钱？","书边记下的几个疑问，往后往往比抄下的整页答案更管用。"],
 待:["说一句“再等等”得有个由头，你等的是谁的一句准话？","问差事，先分清还差谁点头，还是还差你交一件东西。","两个人的事，动身前总要等彼此都愿意，沉默不能当作点头。","盼着的钱还差一道手续，和款已到手，得分开算。","一段话读不下去，先找那条还没弄明白的前提。"],
 近:["若只听到一句“有可能”，便再问一句何时能有准信。","旁人说一声有兴趣，离约定何时开工、由谁交接，还有一段路。","一回主动联络是一次靠近，能否再往下走，要问彼此的意愿。","收到一条通知，先看看它写的是已受理还是已办妥。","今天碰巧答对，明天换个问法还能讲出来吗？"],
 看:["换作同你一起办事的人，他最担心哪一步耽搁？","若你是接手的人，从头到尾最想先问清哪一步？","你记得的是自己等了很久，对方当时经历了什么，听他讲一遍再说。","把账从对方经手的那一日算起，看看两边差的是哪几天。","站在阅卷人的位置看一遍，哪一句还得靠他替你猜？"],
 改:["同样是求人帮忙，把“帮我看看”换成“这一处你怎么看”，回话就容易具体。","试把长篇说明换成一个看得懂的样件，看人家还追问什么。","与其让对方猜，不妨把埋怨换成一句能商量的请求。","一笔大数看不出缘由，改按用途归在几处，哪头多了便一目了然。","一遍遍重读还不懂，可把书合上，画出各步之间的关系。"],
 步:["挑一件做完还能回头的小事，试过再看要不要走远。","若只用半天做个小样，哪一步最能试出自己合不合手？","从一次双方都方便的短约开始，看彼此相处是否自在。","先取最近一天的数对一遍，看看有没有漏记。","挑一道没看过答案的题，从第一行开始独自做一次。"],
 阻:["一桩事停住，先找出最后一个已经办完的环节。","差事迟迟没下文，要分清是事情暂搁、缺人拍板，还是交去的材料不全。","若两人总在同一处谈不下去，试问双方各自最难让步的是什么。","看一笔钱停在哪里，先对上经手、确认和到账各自的日期。","找到第一行跟不上的推理，往往比从头再读一遍省力。"],
 限:["属于别人作主的那一半，别替他许下。","接下一件活，你能定的事和得请别人点头的事，要提前分清。","喜欢一个人，也得把对方说过的界限放在心上。","账还没对齐，便只认那几笔双方都确认过的数。","手里的例子能说明这一种情形，推到别处还得另找凭据。"],
 停:["若事情一旦定下便难撤回，先留一晚把条件看全。","口头说好和真正定下还有距离，旧差事如何交接也得算进去。","对方若说需要一点时间，就给彼此留出这段安静。","数目还有一处对不上，先把有疑处标出来，别忙着画结账的勾。","同一段读到分神，再硬背下去，容易把前后两句混在一起。"],
 另:["原先只想在两件事里挑一件，也许还能先办一件，再接另一件。","同一门手艺，除了眼前这个去处，还有谁也用得上？","若眼下相处的办法让两边都累，可问问彼此有没有更自在的相处方式。","一件东西若只用一回，借用和买下是两笔不同的账。","同一个道理，看不懂这本书的讲法，可以另找一个例子来对照。"],
 余:["留下一段能自行安排的工夫，临时有事才转得开。","估算一件差事要几天时，别把返工和等人回话的工夫漏了。","两个人各自有能安心独处的工夫，再见面时也有新话可说。","算完账还要问一句，余下的钱里，有多少已经另有用途？","课业排满之前，给回头查错也留一段工夫。"],
 换:["若眼前处处费力，换个时辰、换个地方，这件事还会同样难办吗？","同一门本领，在人手齐全的地方不显眼，放到正缺这门手艺的地方就有了分量。","同样一句心里话，在众人跟前说和私下安静说，听的人感受会不同。","同一笔钱放在不同用处上，先看它能解哪一件眼前的难。","在书里背熟的一条道理，能否拿到一道陌生题里用？"],
 分:["一天只得这些工夫，添上新事，就得想好从哪一件旧事里让出时间。","两件差事都要你担，便要商量好哪件先交，哪件能交给旁人。","一同过日子的事，哪些要两人商量，哪些留给各人自己定？","两头都要用的那笔钱，切莫在两张账上各算一遍。","读书和动笔各需工夫，哪一头如今占去了大半？"],
 到:["做到哪一步你才愿意说这件事办妥了？把那一步先认准。","说一件差事做得好，是按时交出，还是接手的人拿去就能用？","两人若有约定，要看彼此能不能把答应的事落在日常。","账面写着应收，和自己手里已有可用的钱，得分开看。","把答案收起来，再做一回，才知道哪些步骤已经吃透。"],
 隔:["别人带来的那句话，原来是在什么情形下说的？","转述一句“那边同意了”，还得听听真正作主的人同意了哪几条。","旁人传来一句喜欢也好，冷淡也好，都不能替那个人表态。","别人说钱已到哪一步，最好对照经手人的凭据。","转引的一句话，放回原文前后两段，还能得出同样的意思吗？"],
 量:["把这周真能挪出来的工夫数一数，便知道能答应下几件事。","差事落到手里，你可调用多少人、多少工夫，和担子是否相称？","各自能腾出多少时间，亲口说明白，比猜测对方有几分心更稳。","除去已经有去处的那几笔，剩下多少才是能安排的数？","先计一次从读题到独立写完究竟花多久，再排余下的功课。"]
};
// 同一个譬喻，遇到具体来意时，换成这件事里能看见的例子。
const cases={
 综合:[
  {分:'若两件事撞在一处，分别写下最迟要答复的日子，看看是否真得舍掉一件。',换:'想想两条路各自最寻常的一天，哪一种日子容得下你最牵挂的人？',转:'若两边都怕选错，先问问哪一边容你试过再定。'},
  {伴:'刚到一个地方，知道遇事可以问谁，比记住几条街名更管用。',稳:'初来时先找一条走惯的路、一个吃得惯的去处，日子便有个准。',换:'换了住处，旧日过得舒服的那一段日常还安放得下吗？'},
  {改:'旧事要捡起来，先把当初绊住你的那一步换个做法。',根:'重拾旧事时，先从上回已经做成的那半截接起。',待:'当初叫你停下的那个条件，如今真的变了吗？'},
  {分:'把琐事分成等别人回话的和自己能办完的，便看得出哪头先动。',阻:'若三件琐事都在等同一个人回话，先把那句话问准。',耗:'每天都来打断你的小事，合在一处办能省几趟？'}
 ],
 事业:[
  {换:'譬如你在柜台上常替人理清错账，去应聘对账的差事，这件杂活就成了你的长处。',转:'新差事往后有多大前程，一时问不准。先问“进门头一个月，谁带我，做什么？”这一段听明白了，才知道值不值得去。',待:'若对方只说回去等消息，最好问清还差哪道面谈，何时方便再联系。',现:'求职时，一张自己整理过、隐去姓名的样表，就能让人看出你的细心。',隔:'介绍人说的待遇，和用人一方亲口讲的条件，得对得上。'},
  {换:'问升迁，旧位置看你能独自办妥几件事，新位置还要看你能否带人一同办妥。',转:'眼下若谈不到名分，先问能不能带一次新人，让人看见你怎样安排活计。',限:'若只是担子重了一层，能调谁、能定什么还照旧，这一步究竟升在哪里？',到:'升任要看原先的活谁接、往后的事谁定，才分得出夸奖和任命。'},
  {换:'转行时，先找新旧两边都少不了的一项本事。比如常给客人讲清用法的人，到了新行也有教新人的底子。',转:'一时进不了新行，能否先接一件新旧两行都要做的小活？',步:'若真想换行，取一份新行当的日常活试做半天，比光看名头更知甘苦。'},
  {换:'问开店，同样一件货，搁在里间无人细问，挪到客人等候的地方，才能看出原先是没人要，还是没人看见。',转:'客人进门、拿起来看、买下，是三个弯。先看人多半在哪一道弯上停住，才知道该改哪里。',近:'有人停步问价是有了兴头。过几天还会不会再进这扇门，得分开看。',到:'头次来多半是图个新鲜，第二回进店还指名找同一样东西，才看出招牌在哪儿。'}
 ],
 姻缘:[
  {近:'刚认识，肯聊一晚和愿意再约一次，是两层意思。',步:'你若想约对方见面，话说得容易答应，也要让人能自在地拒绝。',待:'你已把心意说过一回，下一句便留给对方，没回音时也不必追问。'},
  {改:'“你怎么又忘了”换成“下回迟到能先告诉我吗”，两个人就有了一件能商量的事。',耗:'若回回都是同一个人退让，面上虽静，心里未必真过得去。',看:'你盼的是一句安慰，对方急着替你想办法，两个好意也会错开。'},
  {顺:'隔着两座城，若一方刚换了作息，旧日通话的时辰便要重新约。',隔:'隔着屏幕，一句短短的“好”听不出语气。若心里不安，等彼此有空再问清。',稳:'异地相处，一段两边都守得住的通话时间，胜过一句“我一直在”。'},
  {分:'说到往后一起过日子，工作、住处、照顾家人，各自肯让到哪一步？',转:'谈一辈子太远，先说说若有一方要换城市，两个人预备怎样商量。',到:'说好以后住在一处，下一步是谁去了解住处、何时再议？'}
 ],
 财运:[
  {耗:'每天随手一笔，月底合起来，可能就是你一直在找的那段差额。',量:'先把房租和下月一定要付的数圈出来，眼前余下的钱才看得准。',分:'若日用和替人垫的钱记在一起，单看余额很难明白自己花了多少。'},
  {阻:'等回款时，问清材料交齐没有、谁还没验收、款有没有汇出，才能知道该找谁。',待:'等回款，先分清是交付还没验收，还是已经验收、只等排期。',隔:'经手人说“办了”，要分清是递交了申请，还是款已经汇出。',近:'收到一条受理通知，和账户上见到钱，仍是两回事。'},
  {耗:'添置一件东西，买时只付一次，往后耗材和维护却回回都要用。',步:'真要添置，拿自己平常最常做的事，当场试一回。',看:'把价签遮起来，想想上一个月里，有几回真能用上它？'},
  {分:'合伙分账时，把垫款、共同支出和该分的余款分开列。',隔:'两边各拿一张账单，从第一笔日期不同的地方看起。',阻:'两家账面若差了一截，先看某笔垫款是否在两边各算了一回。'}
 ],
 学业:[
  {近:'备考时，做过的题一眼认准，还得另找一道没见过的才知懂了几分。',步:'取一道没做过的题，照考场的时限从头写完，看看在哪一步停了笔。',耗:'若每回都在同一类小题上耗尽工夫，整张卷子的时间也就被它挤走了。'},
  {转:'拿不准该读哪一门，就把两门课的入门作业各做一道，看看哪一头你还想追问。',换:'同样喜欢写字，做史料考辨和写故事，过的是两种日子。选方向时得看每天在做什么。',步:'先试听一节，再亲自做完那节课的作业。做完还想学，才知兴趣落在哪儿。'},
  {限:'论文里只看过一处的材料，落笔便留住“在这一处”几个字。',隔:'论文里若有经人转引的一句判断，回到原文看看它限定了哪些条件。',辨:'若一条材料和你的论断相反，先看两边说的是不是同一种情形。',阻:'论文卡在结论，回头找找最早缺证据的那一步。'},
  {现:'申请材料里，把最能证明你适合的那件事放到第一页，读的人才容易找着。',看:'请一个不熟悉你的人看一遍，他能复述出哪件事最能说明你的本领？',改:'把一长列头衔换成一件由你亲手办妥的事，读的人便知道你真正做过什么。'}
 ]
};
// 为生时有分歧的留白诗另解字句。按实得的月景和末联取义。
const seasonal={
 寒江浮素月:'清冷的江面映着一轮白月。“素”说的是月色洁白。',
 晓雪映晴川:'清晨，雪光映着放晴后的河面。“晓”是天刚亮。',
 春山初见绿:'春山才泛出一点绿色。“初”说的是刚刚开始。',
 东风吹细柳:'春风吹动纤细的柳枝，枝条随风摆动。',
 雨过见青山:'一阵雨停，云气散去，青山露出来了。',
 槐阴初覆井:'槐树新长出的浓荫刚好盖住井口。',
 荷风送晚凉:'傍晚的风穿过荷塘，把凉意送到人身边。',
 萤火入疏林:'萤火虫带着点点亮光，飞进稀疏的林子。',
 秋声来远树:'秋风摇动远处的树，枝叶的声响传了过来。',
 金风拂画栏:'“金风”指秋风，风从彩绘的栏杆旁轻轻掠过。',
 雁过满天霜:'雁群飞过，天地间一片寒气。“霜”点出秋深。',
 灯下听潮生:'灯火已点起，坐在灯下听见潮水渐渐涨上来。'
};
const missing={
 窗前新竹影参差:'新竹的影子落在窗前，长短不齐。“参差”就是错落不齐。',
 檐前灯影映疏窗:'檐下的灯光穿过稀疏的窗棂，照出一格格明暗。',
 垄上新泥带晚香:'傍晚，从田垄上新翻的泥土里透出一股清香。',
 石上微光隐旧纹:'石面上只有一点反光，原来的纹理还藏在暗处。',
 桥下清波映远山:'桥下的水面映出远山，山影随水波摇动。',
 纸上三栏犹可读:'纸上的三列字仍然看得清。“犹”是仍旧。',
 时辰一格尚空行:'本该写时辰的那一格还空着，纸上少了一行字。',
 几路云帆随水转:'远处几条挂帆的船，随不同的水势各自转向。',
 归来仍见旧河梁:'水路虽不同，归来都能见到原先那座桥。“河梁”就是桥。',
 且将心事分行记:'把心里惦记的事一桩写一行，不混在一起。',
 留取余笺待细详:'多留些空白的纸，等以后仔细察看再写。',
 案头两策分开写:'把两种打算分别写在案头的两张纸上。',
 未定行程莫画疆:'走哪条路还没定，先别在图上画死边界。',
 两处心声须各听:'两个人各有一份心里话，都得分别听一听。',
 莫凭片语定炎凉:'别凭一句半句话判断情意的冷暖。“炎凉”借温度说亲疏。',
 簿中来去分行记:'账本上收进和付出的数，分成两行写清。',
 未见全篇待细详:'整本还没看完，留下疑处等细看。',
 卷中疑处留空白:'读书时把不明白的地方留出空白。',
 细问来由再续章:'先问清前因后果，再接着写下一章。',
 并辔还须各认程:'“并辔”说两匹马并排走，各自还得认清行程。',
 共渡须知谁掌舵:'大家一起乘船过河，要知道是谁把着舵。',
 慢火烹茶自有香:'茶用小火慢慢煮，香气自然透出来。',
 旧曲新弹细辨声:'把旧日曲子换一种弹法，仔细分辨前后声音的差别。',
 市桥两岸问行商:'走到集市桥的两头，分别问过往做生意的人。',
 灯前细数一仓粮:'点亮灯，把仓里存下的粮仔细清点一遍。',
 急雨来时先系舟:'骤雨将到，先把船拴牢。“系”在这里是拴住。',
 循阶而上看门规:'顺着台阶上去，先看清入门的规矩。',
 旁开一卷问前贤:'另翻一本书，看前人怎样解这个问题。',
 案上留书待后学:'把书留下来，让后来求学的人有东西可以查。'
};
const notes={
 新篁:'“新篁”就是新长的竹子。',烛花:'“烛花”是烛芯烧久后结成的花状物，这里借它写烛光。',灯花:'“灯花”是灯芯燃久后结出的花状物，这里借它写灯光。',
 璞玉:'“璞”指未经雕琢的玉。',长策:'“长策”指长远的谋划。',衷曲:'“衷曲”是藏在心里不容易说出口的话。',钱谷:'“钱谷”指钱粮，借来说财物。',蓝图:'“蓝图”原指图纸，这里比作对前程的打算。',千卷:'“千卷”泛指许多书。'
};
const locations={矶前:'临水的岩石前',陇头:'田埂上',洲前:'水中沙洲前',斋中:'书房里',滩头:'河滩上',阁中:'楼阁里',庭中:'院里',波间:'水波间',楼头:'楼上',帘前:'帘子前',案前:'书桌前'};
function decode(line,template){
 const place=line.slice(0,2),noun=line.slice(2,4);
 const prep=notes[noun]||'';
 const what=({灯花:'灯光',烛花:'烛光',长策:'长远的打算',衷曲:'心里话',钱谷:'钱粮',新计:'新拟的计划',图卷:'那幅图',蓝图:'这张图',疑处:'不懂的地方',难处:'最难的一处',一卷:'一卷书',千卷:'许多书',新篁:'新竹',双影:'两道身影',归帆:'归船的帆'})[noun]||noun;
 const subject=line.endsWith('移新处')?(noun==='灯火'?'那盏灯':'那支蜡烛'):what;
 return prep+template.replaceAll('~',locations[place]||place).replaceAll('@',subject);
}
// 同一首诗中，同一个生活例子只讲一回。前文有呼应时才引用上句。
function explain(r,s,seen){
 const k=s.slot,word=s.line.slice(-3),d=r.occasion.detail,prior=r.lines[0].line.slice(-3);
 if(r.dir==='待'){
  const gloss=k===1?'“'+s.line.slice(0,2)+'”是排盘所用的节令月。'+(seasonal[s.line.slice(2)]||''):missing[s.line];
  if(!gloss)throw Error('留白诗缺少白话 '+s.line);
  return {gloss};
 }
 const end=k>=6;
 const row=readings[end?r.topic:r.theme][end?k-6:k][word];
 if(!row)throw Error('未收录的诗句 '+s.line);
 const [key,literal,why]=end?['',...row]:row;
 const gloss=decode(s.line,literal);
 if(end)return {gloss,text:'“'+word+'”，'+why};
 let example='';
 if(!seen.has(key)){
  const choice=d&&cases[r.topic][d.code.caseId][key];
  example=choice||examples[key][topics.indexOf(r.topic)];
  seen.add(key);
 }
 let text=why;
 if(k===1&&word==='映回廊'){
  const spot=r.lines[0].line.slice(0,2);
  text=prior==='移新处'?'上句为什么要移灯？回廊有弯，灯留在'+(locations[spot]||spot)+'，再亮也照不到拐角后面。灯随人挪一步，路才多亮一段。':
    '上句火苗随风偏，这里才看见光落在廊上。廊有弯，一点光只能照清一段，后头还有几折，眼下看不尽。';
 }
 if(k===0&&word==='移新处'&&r.topic==='事业'){
  text=d?.code.caseId===3?'这句说店里的好东西也得摆对地方。灯在柜底下再亮，门口的人又怎会看见？':'贫道拿灯火比你的本事。灯对着墙，只照得见砖纹，移到门边，就能替人照路。';
 }
 return {gloss,text,example};
}
const api={explain};
if(typeof module==='object')module.exports=api;else root.MingReading=api;
})(globalThis);
;
/* 依七言词谱的实词释景。每句的八个述语按进、守、缓、变各两种排列。 */
(function(root){
'use strict';
const Reading=typeof module==='object'?require('./reading'):root.MingReading;
const keyWords={
 木:[
  ["迎","竹梢先迎风，根还稳稳地扎在地下。"],
  ["穿","竹子能穿云，全靠底下一节托着一节。"],
  ["依","竹有岩石可依，才经得住山风。"],
  ["立","任它风过几回，竹竿总有个站得住的根脚。"],
  ["承","露水一滴虽轻，积多了也压弯竹梢。"],
  ["霜","青竹蒙了霜，眼下还看不清它本来的颜色。"],
  ["转","竹梢能转，正因竹根扎得稳。"],
  ["斜","竹斜过小径，人绕半步，又是通途。"]
 ],
 火:[
  ["起","风来火起，亮得最好的那一刻，莫叫它空过。"],
  ["照","一灯照彻长夜，贵在明处有人做事。"],
  ["无声","一盏灯默默亮着，屋里人就有了依靠。"],
  ["依然","看惯了这盏灯，往往忘了它替你照过多少夜路。"],
  ["烟","光是有的，眼下还隔着一层烟。"],
  ["颤","火苗才颤了一下，先找风从哪道缝里来。"],
  ["转","火随风转，辨清风向，才知道灯该往哪边护。"],
  ["移","挪的是灯，火种还在。"]
 ],
 土:[
  ["醒","冻了一冬的地松了，正好落下第一锄。"],
  ["开","垄先开出来，种子才有地方落脚。"],
  ["根","田里的根留着，来年便省一番从头栽种的功夫。"],
  ["藏","好种子要在土里藏一阵，才扎得下根。"],
  ["冻","锄头落在冻土上，越使蛮力，手上越疼。"],
  ["寒","地里的寒气没散，先把种子护好。"],
  ["犁","犁把底下的好土翻上来，田还是那块田。"],
  ["翻","旧地新翻，眼前这一亩还可以有别的种法。"]
 ],
 金:[
  ["开","玉面初开，正好叫识货的人瞧瞧成色。"],
  ["迎","玉一迎光，藏着的好纹理便显了出来。"],
  ["真","琢玉的人，最怕下手太多，磨掉了本色。"],
  ["藏","温润藏在石中，懂行的人看得出它的分量。"],
  ["尘","尘在表面，玉在底下，眼前这一眼还算不得准。"],
  ["雾","隔雾看玉，亮处暗处都容易看错。"],
  ["磨","玉磨出一面，下一刀就得照着新露出的纹路走。"],
  ["裁","料还是那块好料，样子倒可以另裁。"]
 ],
 水:[
  ["乘","潮到了，船底下就多了一股托着你的力。"],
  ["发","扬帆要趁风，掌舵还得靠自己。"],
  ["泊","有个靠得住的泊处，潮来潮去也能安稳。"],
  ["住","水自流，船自停，船家心里有自己的时辰。"],
  ["阻","风正顶着船头，这会儿硬划最费气力。"],
  ["浅","船搁在浅处，须先探一探底下有多深。"],
  ["回","回一回帆，方才错过的水路还能再看一眼。"],
  ["寻","彼岸还在那里，过河却可以另寻一处渡口。"]
 ]
};

const counsel={
 综合:{
  进:["心里若已有个去处，先走一程，路上的消息比原地猜想来得真。","你一动身，谁肯同行、哪条路能走，就渐渐明白了。","一时走得顺，容易把后头的事也一口应下。","先开个小头。有人肯接下第二步，或你独自也能把它做完，再把打算往远处定。"],
  守:["眼下最值钱的，是那件风吹雨打过，至今仍靠得住的东西。","守住一件有把握的事，旁的事情再变，脚下还有着落。","旧法用惯了，容易把早就不合身的那一截也留着。","哪天原先天天催着你跑的事，能照常办妥又腾出半日，便有余力顾别处了。"],
  缓:["这回且容自己慢半步。眼前还少一句准话。","多等一程，有些原本瞒在热闹里的难处会自己露出来。","若连等什么都说不清，缓着缓着，日子就白过了。","把决定所缺的那条消息说清。等它有了凭据，或约好的日子已到，就重新作一回取舍。"],
  变:["你心里要去的地方可以先留着，到那里，兴许还有第二条路。","原来最费劲的一处，换个人、换个次序，也许就能松动。","若把一切都推倒重来，连原先管用的部分也丢了。","新路先走一小段。若省下了旧日那番周折，又没添一笔新负担，才值得继续走。"],
  待:["先从能看清的那几笔说起。","眼前已经办成的事，足够给下一步作个参照。","光挑自己爱听的那一面，容易把猜想当成了主意。","若能找到可靠的出生记录，再对照时段。找不到，便以眼前哪件事已经有了着落来定先后。"]
 },
 事业:{
  进:["有一手真功夫，就该让用得上它的人看见了。","主动把一桩事从头做到尾，旁人便知道哪份担子能托给你。","一听有人叫好就多揽几桩，最先答应的事反而容易耽搁。","留意那句“这件事交给你，怎么样”。若连交付的日子、能调动的人手也谈得清，就有了实处。"],
  守:["你手里那件拿得稳的活儿，正是往后谈前程的本钱。","一件难事交到你手上，次次都有交代，久了便有人记住你。","总替人收拾残局，却没人说得清你做成了什么，容易吃暗亏。","等到别人来问你“这事是怎么办成的”，把做法教出去，自己便有空接下一桩。"],
  缓:["门里究竟缺个什么人，先问明白，再把力气使进去。","多打听一句，便能分清好听的名头和每天真正要做的活。","替一个还没说定的机会，先推掉手里已有的安排。","等职责归谁、条件如何、第一件事做什么都有了明确答复，再看值不值得接。"],
  变:["你手里的真功夫，换个地方兴许更使得开。","一件旁人习以为常的本领，换到正缺它的地方，就显出了分量。","一时厌了眼前的人和事，容易连自己多年攒下的长处也一并舍掉。","换个场合试一次。若有人肯为同一手本事再来找你，便有了转身的凭据。"],
  待:["这笺能帮你看清手里有什么，去留二字还得多留一笔。","已经做成的事，换到哪里都能拿出来作凭据。","把一种可能当成定局，急着辞旧或应新。","先把两边一天究竟要做什么问明白。哪边容得下你的长处和牵挂，便更有眉目。"]
 },
 姻缘:{
  进:["两颗心隔着一层猜测，肯说一句真心话，便给彼此留了一扇门。","把自己的心意见诸言语，对方才有机会给你一个真实的答复。","自己盼得急，就把对方的客气听成了应允。","若对方也主动约下一回，愿意说自己的打算，才算两边都有脚步。若明确谢绝，就停在这里。"],
  守:["情分能不能长，常常藏在那些平常到不值一提的小事里。","日日说到做到，比一时的热络更能叫人安心。","为了相安无事，次次都把自己的委屈咽下去。","等到两个人都敢说“不方便”，又能一起另约时间，这份相处就多了一层自在。"],
  缓:["眼下最难的，是给对方留一句自己说出口的话。","留些空隙，彼此才分得清一时心动和长久的心愿。","把沉默当作默许，或者拿漫长的等待换一个答复。","对方若愿意主动把没说完的话接下去，才有再谈的余地。明说不愿意，就尊重这句答复。"],
  变:["相同的事总绕回老地方，先换一回说话的法子。","把一句埋怨说成心里真正的需要，对方才知道从何处回应。","若每一回都只有一个人改，换多少说法也会累。","下次遇见同一件小事，看看双方有没有各自做到先前说好的一点。那才是变化落了地。"],
  待:["一张笺写得出你的牵挂，写不尽另一个人的心。","你可以说清自己的期待，也可以听对方亲口作答。","把一句含糊的话反复琢磨，替人添上本来没说的意思。","看双方是否都愿意把时间留给彼此。若一方已经明确拒绝，便尊重这份选择。"]
 },
 财运:{
  进:["正经来路上若已有了收成，先看看这一回是怎么挣来的。","弄清哪一笔收入能再有第二次，往后安排日用就更有底。","把偶然多得的一笔，当作月月都能指望的进项。","下一回同样的事情办完，款项也如约到了，再看这条来路能不能长久。"],
  守:["守财先守日常。银钱点得清，心里才好有个数。","经常要用的钱先有着落，临时添一件事便少些忙乱。","只盯着一笔大的，漏了隔三岔五流出去的几笔小数。","翻过一个完整的收支周期，若该付的都已付清，余下的数才值得拿来商量。"],
  缓:["账上有个数，和手里有了钱，中间还隔着几道手续。","等凭据齐了再核一遍，容易看出哪一笔尚未算清。","拿还在路上的钱，去应眼前已到期的事。","等金额、日期和实际到账记录能对得上，再把这笔钱算进手里的余量。"],
  变:["钱从哪儿来，往哪儿去，换个分法记一回，便知哪里漏得多。","把偶尔花的和月月花的分开，容易找到真正牵动日用的那一项。","只见眼前省下一笔，却漏算后头还得添的工夫和费用。","下一个月照同样的分法再算一遍。若总数有余，日常也没受影响，便知改对了地方。"],
  待:["手上的账簿能翻，往后的进项还得等实据。","已收、已付两栏，随时都能自己核对。","把说好的数和实到的数记在同一栏里。","等尚未确认的款项有了回单，再来核这笔账，便比猜日子可靠。"]
 },
 学业:{
  进:["书读到这里，合上书，才好看哪一段真进了心里。","亲手解一道没见过的题，学到的东西便有了用武之地。","熟题做得顺手，便以为换个问法也一定会。","隔上几日，遇到一个新例子还能从头讲通，才好往下读一章。"],
  守:["学问有时像煨茶，火稳了，滋味才慢慢出来。","把最常用的一段根基练熟，后面的难处会少许多。","一味重读顺眼的几页，最怕碰的那道坎却总绕过去。","上回需要翻书的一步，这回能自己推出来了，便可把练习加深一层。"],
  缓:["书上一个小小的疑处，常是后面许多难处的根。","肯停下来追问一句“凭什么”，往后就少背一串死规矩。","卡在一处太久，渐渐连自己到底不懂什么也说不清。","能把第一个不明白的步骤指给别人看，听完解释又能自己做一遍，才算过去了。"],
  变:["这卷书读熟了还过不去，不妨把同一道理换个模样讲。","从例子倒回去找道理，能看出原来哪一步只是记住了字面。","书换了好几本，原来那一道疑问却没带过去。","把题目换个问法，依然能说清为何这么做，便知道新法子有用。"],
  待:["书读到了哪一页容易数，懂到了哪一层，得自己试过。","已经会的部分能作根基，难处也可以一处处找出来。","拿一次得失，替往后所有的功夫下结论。","换一道同类题，能独自做完并说出缘由，再据此安排下一段。"]
 }
};

const closeUps={
 综合:[
  ["两座桥都能过河，须先看桥的那一头各通往哪里。","两边若有一段共同的准备，先做它，两条路就都还留着。","只比较哪条路好走，忘了问自己最舍不得丢掉什么。","把两边都要付的代价说出来。哪一边即使没有旁人夸奖，你也愿意去做，心里就有了倾向。"],
  ["陌生地方的一盏灯，常是头一个能叫出你名字的人。","固定去一家小店、走一条熟路，陌生的地方就慢慢有了熟人。","只在最累的那天判断自己适不适合留下。","哪天临时遇上一件小麻烦，你知道上哪儿、找谁办，脚下就开始生根了。"],
  ["新笋从旧根上生。往日没做完的事，常有一截可以接着用。","旧稿、旧工具、旧相识，能替你省下从头摸索的工夫。","只记得当年的兴致，忘了究竟是哪件事叫你停了手。","把上次停下来的那一步再走一遍。这回能独自跨过去，重拾旧事才有了底。"],
  ["丝线乱，越一把攥紧越难理。先找能抽出来的那一头。","有一件事若办完，旁人也能接着动手，先解这一扣最划算。","谁催得响就先顾谁，自己有期限的事反倒拖到最后。","等你能把一件事交出去，隔天也无需再替人收尾，手里才算真松开了一根线。"]
 ],
 事业:[
  ["袖里揣的是履历。客官，纸还未递出去，这扇门也由你挑。","过去亲手办成的一件事，比一长串自夸的话更能让人记住你。","只问这扇门肯不肯开，忘了问进去以后，每天过的是什么日子。","听见对方追问“当时你是怎样办成的”，便是该细讲的时机。把最难的那一步讲给他听。"],
  ["台阶一层连着一层。上面那一级，要担的事也跟着多了。","把一个难处解决了，还能教会旁人接手，这份本事最能显出分量。","新担子先扛上了，能作什么主、旧活交给谁却一直没说清。","等管事的人开始和你商量能做什么主、能用多少人、几时交接，这一步才从口头肯定走到实处。"],
  ["旧舟也能渡新江，只是要先探探那边的水深。","旧行里练成的手艺，或许恰好能填新行里的一处空。","拿旧行最难过的一天，去比新行最光鲜的一面。","试过新行里最琐碎的一桩活，隔天仍愿意再做一回，才值得把路探得更远。"],
  ["小旗招来的是头一眼，能留住人的，是进门以后那一回照应。","老客肯回头的缘由，就是这家店最值得留住的招牌。","看见门口热闹，就以为店里有了起色。进门、成交、再来，是三件事。","留意客人第二回进门时先问哪样东西。若还肯带朋友来，便知道这块招牌立在哪里。"]
 ],
 姻缘:[
  ["隔岸花好看，水里还有一层倒影。给彼此一点工夫，看看真实的模样。","一回两个人都自在的见面，比隔着屏幕猜来猜去更能看清心意。","把自己的盼头，添进对方寻常的一句客气话里。","你邀过一回之后，若对方也主动提起下一次，才算彼此都有意。对方若谢绝，就尊重这句话。"],
  ["两个人在一处听风，一个嫌冷，一个嫌闷，先问各自想把窗开多大。","把争执缩到一件具体的小事上，双方就有了商量的余地。","每次都争谁有理，最后没人记得最初想解决什么。","下回同样的小事再来，两人能在动气前想起先前的约定，便有了变化。"],
  ["两城的灯都亮着，两个人得空的时辰却未必相同。","把一段两个人都方便的时间留出来，隔着山也能把日常说给对方听。","只凭回信快慢猜感情深浅，漏看了对方真正能拿出来的时间。","原定的见面若有变动，双方愿意一起另找日子，这比一句“改天再说”更有着落。"],
  ["一盏茶谈不了一辈子，倒够两个人各说一件最在意的日常。","从住在哪里、怎样分担家事谈起，能看清彼此心里的将来是什么样。","两人都说“以后”，心里想的却可能是两种日子。","意见不同时，双方仍肯把自己的顾虑说完，也愿意为对方留余地，才好再谈下一步。"]
 ],
 财运:[
  ["旧账有用，就在于上个月和这个月可以摊开来对照。","找到一笔反复出现的小开销，就能说明一部分钱去了哪里。","只记得这月买过一件贵的，漏掉每隔几天就添一笔的花费。","到月底再核一遍。若不靠临时借补也能付清日用，才说明安排有了余地。"],
  ["归舟还在云水间。约定的日子和船真靠岸，要分开来算。","把交付、验收和付款分开核对，便知道该向谁问哪一步。","听见“已安排”就当成到账，先答应了别处的支出。","对方能说出还缺哪份材料、由谁确认、哪天复核，事情才有了可追问的下文。最终以到账为准。"],
  ["满市春色，先问自己买回去以后，哪天真用得着。","把用途说具体，便容易分清哪一样值得带回家。","眼里只有眼下的价钱，忘了往后的维护、收纳和闲置。","下回再碰到相同的需要，手边的东西确实顶不上，再看是否值得添置。"],
  ["两家共坐一条船，谁出的船钱、谁摇的桨，都要有人记得。","把出资、工时、垫付款分开列，容易看出分歧究竟出在哪笔。","一人算的是进账，另一人算的是扣过成本后能分的钱。","各自独立算一遍，连每一笔凭据和分摊口径都能对上，再谈怎么分就容易了。"]
 ],
 学业:[
  ["夜长卷多，别只看灯点了多久，还要看合卷后剩下多少。","找准反复丢分的那类题，下一回练习就有了准头。","看懂了答案便以为自己会做，到了限时又卡在同一处。","隔两天换一道同类题，计时独立做完，还能讲出上次错在哪里，这一关才算过了。"],
  ["书山的岔路，远看都好。各走一小段，才知哪条路自己走得住。","各试一份真正的入门作业，兴趣和擅长就有了可以对照的实物。","喜欢听人讲这一行的故事，却没碰过它每天要做的练习。","遇到第一道难题，哪一门让你第二天还想回来追问，便值得再往深处读。"],
  ["几页残编能照亮一角。照到哪里，话就先说到哪里。","把一句主张和它所据的材料摆在一起，论文里最扎实的一段就显出来了。","证据只够说明眼前这个例子，落笔时却写成了处处如此。","找一个最不合预想的例子试一试。若能说明论断在哪些条件下仍成立，文章便有了骨架。"],
  ["笺要托雁传，收信人可没在你身边听过前因后果。","把每项要求和一份能作证的材料放在一起，读的人便容易找着要点。","经历写了许多，最能回答对方问题的那一件反被埋住。","请一个不熟悉这段经历的人读一遍。若他能说清你申请什么、凭什么，材料便写到了点上。"]
 ]
};


const words={综合:'问眼前这桩事',事业:'问前程',姻缘:'问姻缘',财运:'问财帛',学业:'问学业'};
// 分题另取与进、缓、变相应的利处。守沿用各题可以保留的长处。
const gains={
 综合:[
  ["各试一件最小的事，比两条路在心里打架强。","能亲眼看一次两边平常的光景，就少一分凭想象作决定的险。","两条路未必非得舍掉一条。问问先后做、分开做，能不能两边都顾全。"],
  ["肯先同身边人打个招呼，往后就多一扇能敲的门。","先过几个平常日子，才知道一处落脚地到底合不合用。","换一条常走的街，兴许便能找到更合你作息的去处。"],
  ["旧日留下的最后一页，正好接着往下写。","先弄清上次断在哪儿，就能少走一回老路。","当年的愿望还在，今日可以另找一个做得下去的开头。"],
  ["先办那件别人正等你答复的事，一声回音能解几个人的难。","看清哪些真有期限，几件虚惊就能从日程上划去。","把反复上门的几件琐事合在一处办，能省出一段整工夫。"]
 ],
 事业:[
  ["拿一件与岗位相合的作品去敲门，能让人当场看出你会什么。","多问一句“进门第一月做什么”，便能看清这份差事合不合身。","你往日做惯了的活，兴许正是新东家四处找人做的。"],
  ["若能带着实绩去谈下一步，便不必只等旁人提起你。","先问清上一级看重什么，能省下许多用错地方的辛苦。","正式的位子还没空出来，兴许先有一件可由你领头的差事。"],
  ["新行里的一次小试，能把心里的向往变成手里的一件作品。","跟着行里人看一遍最忙的一天，便知自己肯不肯过这种日子。","不必一下子跨得太远，两行之间或许有一份两边本事都用得上的活。"],
  ["先把拿手的那一样摆到客人看得见的地方，看看谁肯停下脚步。","慢看几日，便能分清是路过的人少了，还是人进了门却没挑中东西。","同一样货换个摆法，客人多问的那一句，就能告诉你原先漏了什么。"]
 ],
 姻缘:[
  ["把邀请说得明白些，对方也容易自在地答应或婉拒。","多相处几回，才看得出你喜欢的是眼前这个人，还是心里那幅画像。","换个两个人都自在的场合，或许能听到平日没说出口的话。"],
  ["愿意先把自己在意的事说清，争执就有了一个能落脚的地方。","等气头过去，才容易听清一句重话底下藏着的委屈。","把“你怎么总是这样”换成“下回咱们能不能这样办”，话就好接多了。"],
  ["把下一次见面的打算提出来，牵挂也就有了可以一起商量的事。","等两边的日程都落定再相约，能少几回空等。","日日追着问行踪若已让人疲累，换成彼此都盼着的一次长谈也好。"],
  ["把希望过怎样的日子说出来，才知道两人的打算在哪里相合。","一件大事若还有人犹豫，听完顾虑再决定，彼此都少一分勉强。","把将来落到眼前一件两个人要分担的事上，许多想法就看得清了。"]
 ],
 财运:[
  ["趁每一笔还记得清，翻出凭据，能把漏掉的小钱找回来。","等固定要付的几笔都入了账，再看余量就清楚了。","按用途重排这几笔钱，哪一项月月多花就看得出来。"],
  ["若交付和验收都有记录，拿着凭据去问，便容易问到确切的一步。","先对清金额和验收记录，再催问，少来回一趟。","若总在同一处等回音，换个问法，问清下一步由谁经手。"],
  ["知道这件东西将用在何处，挑选时便有个轻重先后。","隔些日子再看那件心头好，便容易分清一时喜欢和经常要用。","换成借用或先试一回，也能看出它合不合手。"],
  ["两边各拿一份原始记录来对，先认下没有争议的那几笔。","分歧的那一笔暂且单列，找齐凭据再算，免得越理越乱。","把垫的钱和该分的钱另列两栏，原先绕在一处的数就解开了。"]
 ],
 学业:[
  ["照考场的时辰完整做一套题，哪一步最费时间立刻能看见。","先把最常错的一步弄通，后头几套题都受用。","把错题的条件换一换再做，才好知道自己会的是方法还是那道题。"],
  ["各找一节课、一件作业亲自试，心里的轻重就有了实据。","先去看高年级最费工夫的作业，便知道自己愿不愿意久学。","两门都喜欢，找一件能把两门本领合在一起的小题试试。"],
  ["先把证据最齐的一段写完整，余下的缺口便显出来了。","先追到最初那份材料，便能看清原话究竟说到了哪一步。","从一个不合预想的例子倒着查，也许正好找出原来说法漏掉的条件。"],
  ["先把最能说明本领的一件作品送人试读，能及早知道哪里没讲明白。","先核对要求和截止日，免得在不要紧的一页上磨掉了工夫。","把最能回答要求的经历提到前头，读的人就不必在长篇里翻找。"]
 ]
};
const lastWord={
 综合:[
  ["两件事各自要你带上什么，又得放下什么？","若走了一段觉得不合，哪一头还能回得去？","把两边劝你的话都按下，余下的是哪份心愿？","两件事里，哪一件今天就能问到实情？","两条路各自的好处，哪些是你亲眼见过的？","还有哪一点没问明白，叫你迟迟不能取舍？","若换个地方过日子，你还会在这两件事之间犹豫吗？","把眼下拦着你的条件拿掉一条，两件事还非得二选一吗？"],
  ["到了新地方，旧日的习惯里你最想带上哪一样？","在异乡，有没有一处地方已经让你觉得像回家？","到新地方以后，哪一段独处的时间最叫你自在？","新住处四周，哪一件小事你已能独自办妥？","别人说这里难适应，究竟难在你也会遇见的地方吗？","新地方还没住熟，头几天的不便不必当成长久。","旧日能安身的那点习惯，到这里还容得下吗？","陌生地方隔着一道门，邻里兴许正好知道你要问的路。"],
  ["再动身时，旧事里最该捡回来的是哪一件？","万一这次又得停下，有没有地方能把进度留好？","当年做这事时最欢喜的那一刻，你还记得吗？","翻一页旧稿，哪一行能直接接下去？","当初听来的难处，如今还确有其事吗？","先别急着许完工的日子，试着做一回才知生疏了多少。","旧事若换到今天的环境里，难处还相同吗？","当初卡住的地方，有没有人后来已经走通过？"],
  ["忙里要出门，真得由你亲自跑的有几趟？","这几件琐事办到哪一步，今晚就可以安心回家？","若今日只收一个尾，你最想了却哪件事？","先办手边不用等人回话的那一件。","旁人转来的急事，原主说的期限究竟是哪天？","哪一件还没收到准信，却占着你大半心思？","若请熟手来看，他会把哪几件合在一处办？","人一时走不开，能否先把要紧的口信送到？"]
 ],
 事业:[
  ["求职时，哪份旧作最能让人当场认出你的长处？","若给你半刻钟说自己，哪一件旧事讲起来最有底气？","招人的几条要求里，哪一条你做过不止一回？","若明日到任，头一周交什么、交给谁，问明白了吗？","待遇和工时还有哪一条，只听介绍人提过？","若去跟着做一天，你最想看看哪段活？","换了这份差事，哪件以前没机会做的事能由你上手？","上一回求职，卡在递履历还是当面谈？下一回只改那一步。"],
  ["升上一级以后，你过去哪项成绩还能教给别人？","和上级谈承担新职责时，哪一件实绩你说得最笃定？","上一级多出来的责任，哪些你已经在承担？","若往上走，手里的旧活谁来接，先说得清吗？","职位的事，还得哪一位管事的人点头？","只知要带人，究竟能定人选、能排工期，还是只负责收尾？","若真升任，明天起多了哪一件能由你作主的事？","旧分工里哪一条不改，你就算升了也办不成事？"],
  ["旧行积下的哪件作品，拿给新行的人看也看得懂？","说起换行，最叫你振奋的是哪一件具体的活？","新行看重的，恰好是你旧行拿手的，还是平日绕着走的？","学新手艺需要多久，这段日子旧活怎样收尾？","转行以前，有没有一位真在做这行的人愿意讲讲难处？","若把新行的名头遮住，单看每天做的事，你仍愿意吗？","换了行，最想过的那种日子究竟改在哪一处？","旧行用得顺手的一条规矩，到了新行还管用吗？"],
  ["若只许在店门口摆一样东西，你靠什么让人停步？","若有新客问起，哪一样货你最敢细细讲给他听？","同行都有的货，老客为何单肯来你这家？","明天若一下子来了几位熟客，谁招呼、谁拿货，分得开吗？","若想改店里的老规矩，常来的客人有什么不方便？","进门看了很久又离开的客人，临走前问的是什么？","货架若换了位置，客人能不能一进门就找到他要的东西？","店里的哪条老规矩，反而让想回来的人觉得麻烦？"]
 ],
 姻缘:[
  ["第一次邀约过后，对方也愿意提起下一次吗？","见面时，静下来不说话的片刻，两个人都自在吗？","一杯茶的工夫，彼此是否都能说上自己想说的话？","他对日常小事的态度，和初见的印象合得上吗？","那一句让你心动的话，对方亲口说过是什么意思吗？","初相识，留给对方愿意靠近或停下的余地。","这次不好接的话，换个彼此都轻松的话题会怎样？","想多了解一步，先看对方愿不愿意聊到这里。"],
  ["若总是一人迁就，能否把下一回的安排交给另一人来定？","上一次好好相处的傍晚，你们做对了哪件小事？","能否挑一个双方都不赶时间的时候，坐下来把那句话说完？","家里哪件琐事，总让同一个人默默收尾？","你最介意的那一句，对方当时想表达什么？","气头过去后，两个人还愿意把这件事谈完吗？","下次再遇到那件小事，你希望对方具体怎么做？","谁都不愿被碰的那道界限，你们各自说清过吗？"],
  ["下次见面是两人都愿意奔赴，还是一直只由一方赶路？","两地的傍晚，有多久能留给彼此？","隔着屏幕同吃一顿饭，会不会比硬找话题轻松些？","能否让对方知道你最平常的一天是怎么过的？","那条读来生硬的消息，若听见语气，你还会这样想吗？","若一方正忙，愿意等到何时再联系，两边约定了吗？","长谈总凑不齐时间，换成两人都方便的短通话可好？","两座城隔得远，下一次靠近需要谁挪出哪段时间？"],
  ["提到往后住在哪里，两个人都能把自己的盼头说出来吗？","将来一个平常的傍晚，你们各自盼着怎样过？","能否趁一次安静相处，只把将来最在意的那件事谈清？","住到同一屋檐下，你们打算怎样分担家里的事？","对方谈到以后时，哪一句是承诺，哪一句还是设想？","你想谈长远，对方也愿意在这个时候谈吗？","若一个人得去别处工作，你们还有别的安排吗？","双方家里的事，哪些愿意一起担，哪些仍想自己作主？"]
 ],
 财运:[
  ["上个月那几笔进账，哪几笔已经实际到手？","连看几个月，哪一笔结余是每个月都能留下的？","日常哪一笔花费不大，却真能省你不少事？","若把天天花的零数加起来，一个月是多少？","下次进账以前，哪几笔日用已经定了？","这个月账上还有哪一笔数是估出来的？","上一笔钱用完和下一笔进来，中间隔几日？","若这笔是替人垫的，交给了谁、还了多少，两头都有记录吗？"],
  ["对方说已付款，你这边能查到对应的记录吗？","若款是分次回的，哪几笔确已到手？","这次已经收到的部分，够不够抵上当初先垫的那一笔？","几次零星回款加起来，和双方认过的总数还差多少？","你等的是对方验收、内部排期，还是已经汇出的那笔钱？","这笔款里还有哪部分，两边尚未确认？","新一批交付以前，旧款的日期和金额有没有单独记清？","款从经手人转到付款人，中间哪一处还没确认？"],
  ["标出来的价钱里，包含了送到家和装好的那一笔吗？","若这件东西年年都用，几回下来合计要花多少？","它能替你省掉哪件日日要做的麻烦事？","附带的零件，哪几样每用一回都得另买？","是眼下就缺这一件，还是等到了用它的时节才需要？","价钱之外，还有哪一笔维护开销没问准？","旧件还能用多久，新件什么时候真能接上？","谁出钱、谁用、将来由谁保管，都说好了吗？"],
  ["把两家的账并排放下，哪一笔两边记法不同？","几次分账后，公用的那份余款各自记了多少？","合作里谁额外出了工夫，这一份当初怎样说的？","两家人各自垫的小数，是否都列在单子上了？","还没实际收来的数，这次两边打算怎样记？","账里有没有一笔，只在一方的簿子上见得到？","上一期留下的余款，这一期从哪一栏接起？","分出去的每一笔，交的人和收的人都留了凭据吗？"]
 ],
 学业:[
  ["对照一份好答案，哪一步写得比你清楚？","把问题换个问法，你还能当场讲通吗？","第二遍读题时，才看见的那个限制条件是什么？","合上卷子，心里最想追问的还是哪道题？","刚才做对的题里，有哪一道其实拿不准？","把答案略去的那一步写出来，自己能接得上吗？","换一组条件，原来的解法还能用到哪一步？","两种解法放进考场，哪一种更不易在半路出错？"],
  ["哪一篇入门文章让你愿意自己试着写上一段？","哪门课听完以后，你能立刻给旁人讲个例子？","哪一本书，你隔一阵还愿意翻开？","下课以后，哪一门还让你惦记着没解开的疑问？","哪个方向你只喜欢听人谈，还没动手试过？","两门课的日常功课，你能否各做一回再比？","换到这个方向，原来学过的哪样东西还用得上？","你喜欢的是这一门的题目，还是它解决问题的方法？"],
  ["读到一篇好文章，作者怎样从证据走到结论？","你自己的结论，能不能用一句话说明依据？","回头细读原文，哪一个限定词以前没留意？","文章收尾处留下的疑问，哪一个最值得接着做？","材料里最不合预想的那个例子，能怎么解释？","论证中哪一步还缺原文、数据或推导？","换一组材料，你的结论在哪些条件下仍成立？","若用另一种办法核对，哪条证据最能分出两种解释？"],
  ["你读过的好材料，哪一句能让人立刻记住写它的人？","只读第一页，旁人能说出你最有把握的本领吗？","你写的哪句话，值得保留原来自己的口气？","合上材料，你最盼别人记住的是哪件事？","申请条件里还有哪一条，你没拿准对方究竟要看什么？","若有人追问一项经历，你能指到对应的作品或证明吗？","换一个申请去处，最该挪到开头的是哪一段经历？","那一项长处，除了写在纸上，还能用什么作品呈现？"]
 ]
};
const openEnds={
 综合:['若只试一回，哪条路更容易回头？','新地方，哪件事已有了着落？','上次停下的那一步，如今还有别的走法吗？','哪件事办完，旁的几件就能松一松？'],
 事业:['把两边每日要做的活列在一处，你更愿意过哪种日子？','若担了新职，头一件想办的事是什么？','撇开名头，换行之后的日常合不合你？','进门的客人最常开口问什么？'],
 姻缘:['心意如何，且听对方自己怎样说。','两个人各自最盼对方懂得哪一件事？','隔着两座城，哪段时间两个人都方便？','把将来换成平常的一天，你们想过的日子相近吗？'],
 财运:['这个月多出来的那笔开销，下个月还会再来吗？','这笔钱如今走到哪一步了，谁能给一句准话？','把价签遮住，想想这一件到底会用几回。','同一笔款，两边算的是同一段日子吗？'],
 学业:['合起答案来，你能独自走到哪一步？','哪门功课，遇到难处你还想追问？','若有人追问凭什么，哪组材料能说明白？','只让人读一页，你希望他记住哪段经历？']
};
// 这里的问话取自来意。与月令有关的例子只在已见同一线索时使用。
const seeking={
 比肩:'同别人做过的那桩事，挑出由你作主的那一步说给人听。',
 劫财:'若写的是合力做成的事，细说你替旁人解了哪一处围。',
 食神:'一件从生疏做到熟练的活，正好拿来讲讲你是怎么学会的。',
 伤官:'履历上若写着“负责某事”，试把它改成“当时遇到什么难处，我怎样解开”。',
 偏财:'有两份差事可选时，试把同一段经历各写一遍，看看哪边用得上。',
 正财:'你替人省下的工夫、少出的差错，能说准几分，便写几分。',
 七杀:'赶过一回急活，先说最难的一刻，你把哪件事排在了前头。',
 正官:'把招人的那几行字摊开，拣一条你手里真有凭据的来答。',
 偏印:'别人都照老法子做时，你可曾试过另一条路？那段经过值得写下来。',
 正印:'若有一件旧作能让人一眼看出你的功底，便把它放在最容易看到的地方。'
};
const family={
 综合:['两条路都算了自己的得失，偏偏漏了家里那份照应由谁接手。','新地方再称心，若一趟回家要来回折腾许久，日子久了也会累。','把从前的日程原样搬回来，家里今日要你照应的事可曾算进去？','家里的事你样样都应了，到头来连商量分担的工夫也没有。'],
 事业:['怕的是点了头，才想起问一周里有几晚得晚归。','担子添了，家里那一份却还照旧落在你身上。','换行头几个月要多花的工夫，容易同家里离不开你的时辰撞在一处。','只顾着多开几个时辰的门，却没算这几笔生意值不值得家人跟着熬夜。'],
 姻缘:['刚有几分好感，便把家人的期待一股脑儿放到对方身上。','两个人的难处还没说完，就急着请家里人来评理。','为照顾家里临时改了约，却忘了让远方等你的人早些知道。','说好了往后一起过，却没谈过双方家里需要人照应时怎么办。'],
 财运:['家里那笔隔几个月才用一次的钱，最容易从月账上漏掉。','家中已有定日要用的钱，别先指望一笔还未到账的款。','只算眼前买得起，漏掉了日后维护和家里的固定用度。','家里的急用和合伙的款项若混到一处，日后两边都难说清。'],
 学业:['把复习全排在家里最忙的时候，一被打断就得熬夜补。','只问家人盼你学哪门，自己肯不肯花几年功夫却没想清。','写作总被家事打断，下回接着写时，最容易忘掉一条材料的出处。','要家人帮忙备的一份证明，若拖到最后才问，未必来得及。']
};
const giftEnds=[
 ['“试新程”留了个试字，先走一段，回头再定。','“守初心”问的是，你起初为何要做这件事？','“待佳音”要等的是当事人一句明白话。','“另寻津”说的是另找渡口，心里要去的地方仍可留着。','“听远音”留了一段空白，等消息传到，再细辨来处。'],
 ['“趁朝光”，把一天里精神最足的那阵子留给最费心的事。','“留余晷”是请你把时辰留宽些。若半路耽搁，还有转圜。','“待云开”，越赶时间，越要等那句要紧的话听真了再动身。','“换行程”，你看，若把先后调一调，能否少跑一趟？','“惜分阴”，远处看不准，眼下这一刻却握在你手里。'],
 ['“独探幽”，一个人走生路，别忘了在认得的地方做个记号。','“认旧痕”，回头看一眼，你从前走通的那条路可还在？','“问来人”，若一时无人可问，就找一份从头到尾说得明白的旧例。','“访新途”，身边没人带路，先把新旧两条路各试一小段。','“辨路痕”，翻翻旧日记下的事，从中找一处可以核实的痕迹。'],
 ['“寄家书”，人要往前走，也得早些同家里商量好谁来照应。','“护灯火”，家里那盏灯，值得你替它留一段不轻易挪动的工夫。','“问归期”，先把来去的日子问准，家里才好安排。','再看“议归程”。出门的事谈妥前，先同家里算算，几时能回来一道吃顿饭？','“听家音”，家里究竟哪一刻最需要你，听家人亲口说说。'],
 ['“约同游”，有人能商量，不妨请他陪你把头一步走一回。','“话平生”，问问相熟的人，哪件事你一向做得稳，自己却看得轻。','“问良朋”，请那位朋友挑一处你没想到的难处。','“议新程”，把两条路都讲给朋友听，看他在哪儿追问得最细。','“听友声”，请朋友说说亲眼看见的事，主意留给自己拿。'],
 ['“再扬帆”，上回遇着风浪，这次先试一段近水，看看船稳不稳。','“理旧篇”，从旧事里拣出一件仍管用的，先保住那点功夫。','“待初晴”，上回吃过的亏，这回先看当时的难处还在不在。','“换新弦”，弦不合，琴还在。上回失手的那一步，值得换个办法。','“读旧笺”，把当初绊住你的那一件事，拿到今日再看一回。'],
 ['“访新邻”，刚到新地方，头一回不妨跟着熟悉这里的人走。','“觅安居”，先在新地方安顿好每天少不了的几件事。','“辨乡音”，初来乍到，多听听本地人怎样说，再认准规矩。','“问他津”，旧路在新地方走不通，先问问本地人平常从哪儿过。','“认疏星”，星虽稀，认得一两颗也能辨方向。先找两件熟悉的小事落脚。']
];
const undecided={
 木:'同一扇窗前，日头一移，竹影便有长短。生时还未问明，几种影子都得留着。',
 火:'你看，灯光穿过窗格，落在这里是明，落在那里是暗。缺了生时，这两处光景都得讲给你听。',
 土:'泥土里已有气息，究竟哪一垄先出苗，此时还看不分明。',
 金:'石面露出一点光，底下的纹路还藏着。尚未看清的地方，贫道不替你下刀。',
 水:'远山映在水里，波纹一动，山影就变。生时留白，几种可能都说得通。'
};
const neutralClose={
 综合:['心事分行写开，便知道哪一件少了凭据。','这张纸还留着空处，容你日后添上亲眼见到的事。'],
 事业:['两条去路各写一页，看看靠得住的条件各有几条。','路还没走实，别先给自己的本事画一道界线。'],
 姻缘:['两颗心要分开听，你有你的心愿，对方也有自己的话。','一两句话说不尽长久的情分。对方说出的界限，却要放在心上。'],
 财运:['进账、出账分两行，没拿准的数单独留着。','账还缺了几页，先别急着合计余数。'],
 学业:['空着的那一格，恰好说明下一次该从哪里问起。','先问清这一步怎么来的，后面几页才接得上。']
};
const oldSayings={
 并辔还须各认程:'两骑并行，也各有一副缰绳。能同行到哪一程，彼此得先说好。',
 共渡须知谁掌舵:'共坐一船，先问谁来掌舵，各自担哪一份。',
 慢火烹茶自有香:'茶的滋味要等它慢慢出来。已经会的事，再做得细一些。',
 旧曲新弹细辨声:'同一支曲子，轻重一换，听来便不同。说不清的地方，换个例子试试。',
 市桥两岸问行商:'桥两边的行情要分头打听，才知道各自的代价。',
 灯前细数一仓粮:'眼下先点清仓里的粮，心里才知道能用多久。',
 急雨来时先系舟:'雨要来，先系紧最容易被冲走的船。留意不能耽搁的那一件。',
 循阶而上看门规:'上台阶前先看清门里的规矩，免得白费脚力。',
 旁开一卷问前贤:'再翻一本别人的旧例，对照看看哪些地方与你相同。',
 案上留书待后学:'前人留下的文字有它的用处，把已有的记录找来翻一翻。'
};
function uncertain(r,s){
 const o=r.period.p.options;
 if(s.slot===0)return undecided[r.theme];
 if(s.slot===1)return '月景是借来点时节的。能按节令认出所生的月份，仍推不出当天的时辰。';
 if(s.slot===2)return '纸上三栏指年、月、日。已知的这三笔，够看一个大概。';
 if(s.slot===3)return '空着的那一栏原要填生时。随手补个正午，极可能把意思带偏。';
 if(s.slot===4)return '水势一变，船就有了几种走向。把能落下的时辰逐个排过，会读出“'+o.dirs.join('、')+'”几种意思。';
 if(s.slot===5)return '无论船从哪条水路来，桥还是那座桥。几种排法都说得通的地方，才是这回可以细谈的。';
 return oldSayings[s.line]||neutralClose[r.topic][s.slot-6];
}
function interpret(r,c){
 const d=r.occasion.detail,dir=r.dir,question=r.topic;
 const variant=d?.applied||dir;
 const axis=counsel[question][dir];
 const first=r.lines[0],index=first.variant;
 const [token,image]=dir==='待'?['','']:keyWords[r.theme][index];
 const welcome=['客官，'+words[question]+'，且看这','客官'+words[question]+'，贫道看重这'];
 const opening=dir==='待'?'客官，生时这一笔还空着，贫道得给你留两面话。'+axis[0]:
  welcome[r.lines[1].variant%2]+'“'+token+'”'+(token.length===1?'字':'二字')+'。'+image+axis[0];
 const message=c.houEnd!=null?'这时恰逢候界，'+r.brief+'，两候并列。':'';
 const method=r.overall;
 const aim=d?closeUps[question][d.code.caseId]:axis;
 const [,baseGain,risk,turn]=aim;
 const adjustment='进缓变'.indexOf(variant);
 const gain=d&&adjustment>=0?gains[question][d.code.caseId][adjustment]:baseGain;
 const caution=d?.code.bound===3?family[question][d.code.caseId]:risk;
 const contrast=r.joint&&!r.joint.agree?'长远与眼前，两处看的光景不同。'+r.joint.note:'';
 const note=d&&variant!==dir?(variant==='待'?'这首诗说的是全局。单问“'+d.labels[0]+'”，本卦缺了所参的明爻，先别定进退。':
 '大处读作“'+dir+'”，单看“'+d.labels[0]+'”这一层，六爻提醒你'+({变:'预留变通的余地',缓:'先查清牵制',进:'把握眼前的机会',守:'守住现有条件'}[variant])+'。'):contrast;
 const tags=r.lines.length===4?['起','承','转','合']:['起句','承句','颔联上句','颔联下句','颈联上句','颈联下句','收意','结句'];
 const seen=new Set();
 const plain=r.lines.map((s,i)=>{
  const {gloss,text:meaning,example=''}=Reading.explain(r,s,seen);
  let text=dir==='待'?uncertain(r,s):meaning;
  if(d&&s.slot===6){
   const god=r.period?.p.god;
   const ask=question==='事业'&&d.code.caseId===0&&god&&!r.period.p.unknown;
   if(ask&&s.line.endsWith('重修订')&&god==='伤官')text+='譬如履历上只写“负责收银”，人家看不出你会查错。若真做过，不妨写清你怎样查出了那笔重复入账的钱。';
   else if(ask)text+=seeking[god];
   else if(dir==='待')text+=d.practical;
  }
  if(d&&s.slot===7){
   const home=question==='事业'&&d.code.caseId===0&&d.code.bound===3&&s.line.endsWith('换新章');
   const closing=dir==='待'?openEnds[question][d.code.caseId]:lastWord[question][d.code.caseId][s.variant];
   text+=home?'你说家中有牵挂。倘若换了这份差事，往后能赶回家陪家人吃晚饭，这顿饭便是你的“新章”。':closing;
  }
  return {...s,gloss,text,example,tag:tags[i]};
 });
 const gift=d?aim[0]+giftEnds[d.code.bound]['进守缓变待'.indexOf(variant)]:'';
 return {lines:plain,overall:opening+message,talk:{token,gain,caution,turn,note,gift,method}};
}
const api={interpret};
if(typeof module==='object')module.exports=api;else root.MingStory=api;
})(globalThis);
;
/* 观命笺 · 会判。先取证，再判断方向与条件，最后把结果交给撰句器。
 * “进守缓变”、主参选择、合议规则是本站编写的解读层，不是古籍的量化结论。
 */
(function(root){
'use strict';
const node=typeof module==='object';
const G=node?require('./engine.js'):root.GuanMing,A=node?require('./arts.js'):root.MingArts;
const Ink=node?require('./ink.js'):root.MingInk,yi=node?require('./yi-notes.js'):root.YiNotes;
const C=node?require('./catalog.js'):root.MingCatalog;
const I=node?require('./insights.js'):root.MingInsights;
const Story=node?require('./story.js'):root.MingStory;
const O=node?require('./occasion.js'):root.MingOccasion;
const {Solar,LunarUtil:L}=node?require('./assets/lunar.js'):root;
const elements='木火土金水',el=b=>L.WU_XING_GAN[b]||L.WU_XING_ZHI[b],step=(x,n)=>elements[(elements.indexOf(x)+n+5)%5];
const relative=(x,y)=>(elements.indexOf(y)-elements.indexOf(x)+5)%5;
const label={进:'宜进',守:'宜守',缓:'宜缓',变:'宜转',待:'时辰待定'};
const sw=s=>s.split(' ');
const rules={
 zi:['月令与根气','月令先看本气透干，再看其余藏干。对照同类根气与印比，综合审慎取向。'],
 lu:['年日纳音','年取本，日取应。按年音与日音的生克方向读两者的配合。'],
 wei:['所问宫主星','综合取命宫，其余依次取官禄、夫妻、财帛、福德。空宫借对宫，双星异向保留分歧。'],
 star:['月相盈亏','取日月黄经差的八段为节奏，月宫五行为诗中景物。星历支持位置，方向属于文学类比。'],
 base:['月支时令','以月支为时令，结合日干五行辨旺相休囚死。末字是时令术语，与个人安危无关。'],
 yi:['本卦与之卦','先读本卦，再读所有动爻变后的之卦。静卦取本卦，动卦以新处境为参照。'],
 liuyao:['世应动静','以世为己、应为彼，先比较地支五行，再辨世应是否发动、动后如何变化。补充近况后另看所取明爻的动静与日月冲合。'],
 mei:['体用前后','静卦为体，动卦为用。比较用卦变化前后与体卦的关系。'],
 dun:['值使与落宫','先取值使门的行动含义，再检查宫五行对门的生克。宫克门时收敛原先的进取倾向。'],
 ren:['三传始终','以初传看起因，中传看过程，末传看收束。先看重复，再读前后生克。']
};
const wiki='https://zh.wikisource.org/zh-hans/';
const zhen=i=>C.urls.zhen.replace('chapter-009','chapter-'+i);
const refs={
 zi:[['《子平真诠》用神变化',zhen('011')],['得时与失时',zhen('007')],['《命理约言》看用神法','https://www.suanzhun.net/dianji/mingliyueyan/917.html']],
 lu:[['《五行精纪》卷一',C.urls.jing],['《三命通会》总论纳音',wiki+'三命通會/卷一#总论纳音']],
 wei:[['《紫微斗数全书》安身命例',wiki+'紫微斗數全書/卷二#安身命例'],['诸星问答论',wiki+'紫微斗數全書/卷一#諸星問答論']],
 star:[['《明史》回回历法一',wiki+'明史/卷37'],['《清史稿》卷五十',wiki+'清史稿/卷50']],
 base:[['《月令七十二候集解》',wiki+'月令七十二候集解'],['《五行大义》卷二',wiki+'五行大義/2']],
 yi:[['《周易》大象',wiki+'周易/大象'],['《周易》彖',wiki+'周易/彖']],
 liuyao:[['《增删卜易》浑天甲子章',wiki+'增刪卜易#浑天甲子章第四'],['以钱代蓍画法',wiki+'欽定古今圖書集成/博物彙編/藝術典/第544卷#以钱代蓍画法']],
 mei:[['《梅花易数》年月日时起例',wiki+'梅花易數/卷一#年月日时起例'],['体用总诀',wiki+'梅花易數/卷二#体用总诀']],
 dun:[['《遁甲演义》',C.byId.yan.sources[0][1]],['烟波钓叟歌',wiki+'煙波釣叟歌']],
 ren:[['《六壬指南》大六壬心印赋',wiki+'六壬指南/1#大六壬心印赋'],['九天玄女指掌赋',wiki+'六壬指南/2#大六壬九天玄女指掌赋']],
 cycle:[['《三命通会》论大运',wiki+'三命通會/卷二#论大运'],['《命理约言》看流年大运法','https://www.suanzhun.net/dianji/mingliyueyan/921.html'],['《子平真诠》论行运',zhen('026')]]
};
const advice=[
 ['先做一件能在这周完成的小事。|等到真实的反馈，再决定是否多走一步。','留下已经能反复做好的安排。|一周后回看，它是否还给你留有余力。','先把无法确定的条件写下来。|找一个可以核验的消息来源，等信息补全再决定。','把卡住的环节单独拎出来。|改一处做法，和原来的结果放在一起比。'],
 ['把最有把握的部分做成样稿，先交给真正要用它的人。|若对方能说清它解决了什么，再约下一步。','先把分工、期限和交付标准定清。|做完这一轮，再谈新的职责。','先问清谁能拍板、还缺哪些条件。|没拿到确认前，保留调整日程的余地。','从旧方案里找出最费力的一步。|用一次小范围试做检验替代方案。'],
 ['说清你想一起做的事，也留时间听对方的意愿。|彼此都愿意再往前走，才算有了下一步。','把说好的小事做好，留意对方是否自在。|从寻常相处里看彼此需要的距离。','别用沉默替对方下结论。|等双方都愿意谈时，先核对各自听到的意思。','换个双方都放松的时刻谈分歧。|从一件能共同调整的小事开始。'],
 ['先弄清每笔收入和支出的时间。|确定可用的余量，再考虑一笔小额安排。','分开日常所需和临时开销。|先给固定支出留足，再看看哪里可以节省。','把缺失的费用明细补齐。|金额、用途和期限核对清楚之前，暂缓承诺。','回看最近几笔反复发生的支出。|把一项不再合适的安排改掉，再比较两个月的账目。'],
 ['挑一道能检验新知识的题独立完成。|能把思路讲给别人听，再去试更难的一题。','把复习留在每天固定的一小段时间。|隔几天合上书重做一次，看看哪些步骤已经熟练。','找到第一步讲不清的地方。|回到那个概念，读一个例子再重新作答。','给同一问题试两种解法。|把不同的步骤标出来，判断哪种思路能迁移到新题。']
];
const directions='进守缓变';
function counsel(topic,dir){return advice[G.topics.indexOf(topic)][directions.indexOf(dir)].split('|')}
const modes={进:'条件已有呼应，可以小步试行。',守:'现有基础值得保留，宜把节奏稳住。',缓:'仍有条件牵制，宜等要点核实。',变:'前后形势有转折，宜留出另一种安排。'};
function pair(a,b){
 const i=relative(a,b);
 return {dir:'守守变缓进'[i],relation:[a+'与'+b+'比和',a+'生'+b,a+'克'+b,b+'克'+a,b+'生'+a][i],reason:['两端同气，重在协作','由己向外付出，需要留力','要改变对面，先换施力的办法','外来条件形成制约','外部对自身形成承接'][i]};
}
function natal(c){
 const p=c.pillars,e=c.elem,m=p[1],support=step(e,-1),pool=p.filter((_,i)=>i!==2);
 const hid=[...m.hidden],shown=hid.filter(g=>pool.some(s=>s.g===g)),pick=shown[0]||hid[0];
 const god=G.relation(c.dm,pick).god;
 const roots=p.filter(v=>[...v.hidden].some(g=>el(g)===e)),help=pool.filter(s=>[e,support].includes(s.gan));
 const season=[e,support].includes(el(hid[0])),root=roots.length>0,aid=help.length>0;
 // 三个判据独立列示，避免把字数等同于力量。
 const strong=season&&root&&aid,weak=!season&&(!root||!aid);
 const level=p.length<4?'三柱暂参':strong?'偏强':weak?'偏弱':'强弱待辨';
 const consider=p.length<4?[]:strong?[step(e,1),step(e,2)]:weak?[support,e]:[];
 const clash=c.matches.some(t=>t.type==='相冲'&&t.id.includes(p[2].z));
 const options=p.length<4?I.possibilities(c,natal):null;
 const dir=options?options.dir:clash?'变':weak?'缓':strong?'进':'守';
 const name=!shown.length?god+'本气线索':god==='比肩'||god==='劫财'?god+'透干线索':god+'格候选';
 const relation=shown.length?(shown[0]===hid[0]?'本气见透，透干有':'本气未透，余气见')+shown.join('、'):'未透，暂取本气'+pick;
 const report=m.z+'月藏'+m.hidden+'，'+relation+'。'+pick+'对'+c.dm+'为'+god+'，列作'+name+'。';
 const why='月令本气'+hid[0]+el(hid[0])+(season?'生扶':'不生扶')+'日主，同类根在'+(roots.map(v=>v.z).join('、')||'所见各支中未显')+'，印比透干'+(help.map(s=>s.g).join('、')||'未见')+'。';
 const use=p.length<4?'时柱未详，先读前三柱，不定喜用。':strong?'扶抑思路先看'+consider[0]+'泄秀，再看'+consider[1]+'耗身。':weak?'扶抑思路先看'+support+'生身，再看'+e+'帮身。':'令、根、助未同向，暂不指定喜用。';
 return {god,name,report,why,level,use,consider,dir,clash,options,theme:e,brief:c.dm+e+'日主，'+level+'。'+(options?options.summary:clash?'日支遇冲，先看变化。':use),unknown:p.length===3};
}
function addPeriod(v,c,side=0){
 const p=natal(c);
 if(!v.at)return {p};
 const at=v.at;
 const reading=G.calculate(at);
 const same=(a,b)=>a&&b&&['year','month','day','hour','minute'].every(k=>a[k]===b[k]);
 const linked=!!v.quest&&same(G.convert(at,false),G.convert(v.quest,false));
 const turn=reading.change||A.calculate({...at,art:'base'}).change||null;
 const selected=turn&&(linked?v.qside:v.pside)===1?1:0;
 const target=reading.charts[selected]||reading.charts[0];
 const [year,month]=target.pillars;
 const impact=(title,code)=>{
   const g=code[0],b=code[1],a=G.relation(c.dm,g).god,flag=G.links([c.pillars[2].z,b])[0];
   return {title,code,meaning:a+' · '+el(g)+'／'+el(b),note:(flag?'与日支'+flag.label+'。':'')+(p.consider.length?(p.consider.includes(el(g))?'天干与扶抑候选相应。':'天干未落入扶抑候选。'):'强弱待辨，只列关系。')};
 };
 const annual=impact('流年',year.g+year.z),monthly=impact('流月',month.g+month.z);
 const born=G.convert(v,false),targetDate=G.convert(at,false);
 const targetStamp=target.solar+' '+target.time.slice(0,5)+(selected?':59':':00');
 const result={p,annual,monthly,linked,turn,selected,date:targetStamp.slice(0,16),monthSpan:target.prev+'至'+target.next,steps:[]};
 const unknown=c.time==='时辰不详'||v.hour===null;
 const hm=v=>[v.hour,v.minute].map(x=>String(x).padStart(2,'0')).join(':');
 const before=target.solar<c.solar||(!unknown&&target.solar===c.solar&&
   (hm(at)<hm(v)||(hm(at)===hm(v)&&turn&&selected<side)));
 if(before||(unknown&&target.solar===c.solar)){
  result.calendarOnly=true;
  result.info=(before?'参看时刻早于出生。':'参看与出生同日，生时未明，先后待定。')+'仅列历法干支，不作个人行运解读。';
  for(const row of [annual,monthly]){row.meaning='';row.note=''}
  return result;
 }
 if(unknown||![0,1].includes(v.sex)){
  result.info=v.hour===null?'生时未知，未推起运时刻。':'未选传统排运参数，保留流年、流月，不排十年运。';return result;
 }
 const birth=Solar.fromYmdHms(born.year,born.month,born.day,v.hour,v.minute,side?59:0);
 const ec=birth.getLunar().getEightChar();ec.setSect(2);
 const yun=ec.getYun(v.sex,2),start=yun.getStartSolar();
 const count=Math.max(8,Math.floor((targetDate.year-born.year)/10)+1);
 const steps=yun.getDaYun(count+1).slice(1).map((d,i)=>({code:d.getGanZhi(),stamp:start.nextYear(i*10).toYmdHms()}));
 const active=steps.filter(t=>t.stamp<=targetStamp).at(-1);
 result.info=(v.sex?'男命':'女命')+'，'+(yun.isForward()?'顺行':'逆行')+'。起运间隔约'+yun.getStartYear()+'年'+yun.getStartMonth()+'月'+yun.getStartDay()+'日'+yun.getStartHour()+'小时，首次交运在 '+start.toYmdHms().slice(0,16)+'。';
 if(active)result.decade=impact('大运',active.code);
 else result.info+='参看时刻尚未起运。';
 result.steps=steps.map(t=>({...t,current:t===active}));
 return result;
}

// 典籍只说明取象来源。进守缓变是本项目给定的读法，每一项附有保留意见。
refs.lu=[['《五行精纪》卷九',wiki+'五行精紀#論五行三'],['《三命通会》论十干禄',wiki+'三命通會/卷三#论十干禄']];
refs.base[1]=['《三命通会》五行时令',wiki+'三命通會/卷二#论五行旺相休囚死并寄生十二宫'];
refs.dun=[['《易学象数论》遁甲发凡',wiki+'易學象數論_(底本不詳)/遁甲發凡'],['《遁甲演义》时家奇门',wiki+'遁甲演義_(四庫全書本)/卷1']];
const gua=bits=>yi[A.hexNames.indexOf(bits)];
const trig='土木水金土火木金';
function judge(c,topic,original){
 const id=c.art||'zi',r=original||A.read(c,topic),p=c.pillars;
 const out=(dir,theme,basis,limit)=>({id,name:A.method(id).name,dir,theme,basis,limit,refs:refs[id],rule:rules[id],brief:r.brief||c.codes});
 if(id==='zi'){
  const n=natal(c);
  return out(n.dir,n.theme,n.brief,(n.unknown?'时辰未详，按三柱核对各可选时段。':'')+n.report);
 }
 if(id==='lu'){
  const x=p[0].nayin,y=p[2].nayin,a=x.at(-1),b=y.at(-1),t=pair(a,b);
  return out(t.dir,a,'年为'+x+'，日为'+y+'。'+t.relation+'，'+t.reason+'。','年音看起点，日音看承接。年干禄位另列，不能据有禄无禄断收入。');
 }
 if(id==='wei'){
  const wheel=r.tables[0].rows,index=[0,8,2,4,10][G.topics.indexOf(topic)],row=wheel[index],borrow=row[2]==='无主星',stars=(borrow?wheel[(index+6)%12][2]:row[2]).split('、');
  const kinds={紫微:'进',天机:'变',太阳:'进',武曲:'进',天同:'守',廉贞:'守',天府:'守',太阴:'守',贪狼:'变',巨门:'缓',天相:'守',天梁:'守',七杀:'进',破军:'变'};
  const ds=stars.map(s=>kinds[s]),cross=new Set(ds).size>1;
  return out(cross?'变':ds[0],el(row[1][1]),row[0]+'在'+row[1]+'，'+(borrow?'空宫借对宫':'见')+stars.map((s,i)=>s+'取“'+ds[i]+'”').join('、')+'。'+(cross?'两星提示不同，先分开考虑。':''),'仅依十四主星取象，闰月十六日起借次月安宫。未合辅煞与限运。');
 }
 if(id==='star'){
  const phase=r.brief.split(' · ')[2],n=sw('朔前后 娥眉月 上弦前后 盈凸月 望前后 亏凸月 下弦前后 残月').indexOf(phase);
  const b=r.tables[0].rows[1][3];
  return out('缓进进守守变变缓'[n],el(b),'月在'+b+'宫，约为'+phase+'。'+r.lines[0].text,'只以月相写节奏，不能据星体黄经远近推定个人遭遇。');
 }
 if(id==='base'){
  const rank=r.tables[1].rows[0].indexOf(c.elem);
  return out('进进守缓缓'[rank],p[1].zhi,c.term+'，'+c.m+'月'+p[1].zhi+'当令，'+c.dm+c.elem+'处于“'+'旺相休囚死'[rank]+'”位。'+(c.houEnd!=null?'所给时段跨候，'+r.brief+'，两候并列。':r.tables[0].rows[c.hou][1]+'是本候的传统物象。'),'月支看季节，一项时令不能代替四柱中根气与援助的合看。');
 }
 if(['yi','mei','liuyao'].includes(id)){
   const {bits:x,change:y,moves}=A.cast(id==='mei'?A.timeHex(c):c.yao),one=gua(x),two=gua(y);
   if(id==='yi'){
     return out(two[1],trig[y>>3],one[0]+'卦'+(x===y?'六爻皆静。':'变'+two[0]+'。')+two[2],(x!==y?'本卦先提示“'+one[1]+'”，变化后取“'+two[1]+'”。':'')+'适用于'+two[3]+'的情形。');
   }
   if(id==='mei'){
     const lo=moves[0]<3,a=trig[lo?x>>3:x&7],b=trig[lo?x&7:x>>3],f=trig[lo?y&7:y>>3];
     const start=pair(a,b),after=pair(a,f);
     return out(after.dir,a,one[0]+'变'+two[0]+'，体属'+a+'，用由'+b+'转'+f+'。变化后'+after.relation+'，'+after.reason+'。','本卦'+start.relation+'，读作“'+start.dir+'”。互卦供看过程，不单独计为一门。');
   }
   const n=A.najia(x,c.dm),a=n.rows[n.shi],b=n.rows[n.ying],start=pair(a.e,b.e);
   const changed=A.najia(y,c.dm),after=pair(changed.rows[n.shi].e,changed.rows[n.ying].e);
   const moving=moves.includes(n.shi)||moves.includes(n.ying);
   const dir=moving&&start.dir!==after.dir?'变':start.dir;
   return out(dir,a.e,'世为'+a.b+a.e+'，应为'+b.b+b.e+'。'+start.relation+'，'+start.reason+'。',moving?'世应有动，原爻位变后为'+after.relation+'，取“'+after.dir+'”作后续参考。':'世应未动，保持本卦的世应关系。未作应期推断。');
 }
 if(id==='dun'){
  const door=r.brief.split(' · ')[2],row=r.tables[0].rows.find(a=>a[3]===door);
  const a='水土木木火土金金'['休生伤杜景死惊开'.indexOf(door[0])],b='水土木木土金金土火'['坎坤震巽中乾兑艮离'.indexOf(row[0][0])];
  const hold=relative(a,b)===3,base='守进缓守进缓变进'['休生伤杜景死惊开'.indexOf(door[0])];
  return out(hold&&base==='进'?'守':base,b,door+'落'+row[0]+'，'+pair(a,b).relation+'。'+r.lines[0].text.split('。')[0]+'。',hold?'宫克门，进取的读法从缓。门名只作象征。':'仅按值使门与落宫读行动方式，门名不指人身吉凶。');
 }
 const s=r.tables[1].rows.map(v=>v[1]),e=s.map(el),t=pair(e[0],e[1]),u=pair(e[1],e[2]);
 const repeat=new Set(s).size<3;
 return out(repeat?'守':u.dir,e[2],'三传'+s.join('、')+'，前段'+t.relation+'，后段'+u.relation+'。'+(repeat?'传支重见，先复核旧事。':u.reason+'。'),'课表采用 liuren-ts-lib 所收取传法，部分涉害课与《大六壬探原》异传。');
}
// 一组只选一个主参和一个互参。共享同一组爻值或时令的其他门类不增加“票数”。
const anchors=[['zi','wei','yi','mei'],['wei','zi','dun','liuyao'],['wei','zi','liuyao','mei'],['zi','wei','liuyao','ren'],['zi','base','yi','dun']];
function grouping(list,ids){
 const [a,b]=ids.map(id=>list.find(v=>v.id===id));
 const diff=a.dir!==b.dir,conflict=diff&&[a.dir,b.dir].includes('进')&&[a.dir,b.dir].includes('缓');
 const others=list.filter(x=>x!==a&&x!==b);
 // 旁参只有跨三个方法得出同一个异向时才改判，避免重复输入被简单累加。
 const allOther=others.every(x=>x.dir===others[0].dir)&&others[0].dir!==a.dir;
 const revise=allOther&&!conflict;
 const opposite=allOther&&[a.dir,others[0].dir].includes('缓');
 const dir=conflict?'缓':revise?(opposite?'缓':'变'):a.dir;
 const align=list.filter(v=>v.dir===a.dir).map(v=>v.name);
 const alt=list.filter(v=>v.dir!==a.dir).map(v=>v.name+'取'+v.dir);
 const note=conflict?'主互一进一缓，先查阻力，取“缓”。':revise?'三门旁参同取“'+others[0].dir+'”，与主参不同，合看取“'+dir+'”。':diff?'两门着眼点不同，依主参定调。':'主参和互参同向。';
 const why='主参'+a.name+'取'+a.dir+'，互参'+b.name+'取'+b.dir+'。'+
    (conflict?'一进一缓，取缓，旁参不改。':revise?'旁参'+others.map(r=>r.name).join('、')+'同取'+others[0].dir+'，合看取'+dir+'。':'旁参未形成一致异向，沿用主参。');
 return {a,b,dir,diff,conflict,revise,why,text:a.name+'取“'+a.dir+'”，'+b.name+'取“'+b.dir+'”。'+note,
  shared:align.length>1?align.join('、')+'同取“'+a.dir+'”。':'只有'+a.name+'取“'+a.dir+'”。',other:alt.length?alt.join('，')+'。':'本组五门方向相同。'};
}
function compare(list,topic){
 const k=anchors[G.topics.indexOf(topic)],birth=grouping(list.slice(0,5),k.slice(0,2)),ask=grouping(list.slice(5),k.slice(2));
 return {birth,ask,...I.combine(birth,ask)};
}
function all(v,topic='综合',side=0,qside=0){
 if(v.hour===null||!v.quest||v.quest.hour===null)throw Error('十门会判需要出生与问事的完整时间。');
 const civil=x=>{const d=G.convert(x,false);return Date.UTC(d.year,d.month-1,d.day,x.hour,x.minute)};
 const lag=civil(v.quest)-civil(v);
 if(lag<0||(!lag&&side>qside&&A.calculate({...v,art:'base'}).change))throw Error('问事不可早于出生，请核对交节前后。');
 const rows=[],originals=[],charts=[];
 let turn=null,birthTurn=null;
 for(const m of A.methods){
  const base=m.ask?v.quest:v;
  const a=A.calculate({year:base.year,month:base.month,day:base.day,hour:base.hour,minute:base.minute,lunar:base.lunar,art:m.id,...(m.coins?{yao:v.yao}:{})});
  const c=a.charts[m.ask?qside:side]||a.charts[0];
  if(a.change){if(m.ask)turn=a.change;else birthTurn=a.change}
  const r=A.read(c,topic);
  rows.push(judge(c,topic,r));originals.push(r);charts.push(c);
 }
 return {rows,charts,originals,turn,birthTurn,...compare(rows,topic)};
}
function read(c,v,topic='综合',side=0){
 const raw=A.read(c,topic);
 const joint=v.quest?all(v,topic,side,v.qside||0):null;
 const main=joint?joint.ask.a:judge(c,topic,raw);
 const dir=joint?joint.dir:main.dir,theme=joint?joint.theme:main.theme;
 const basis=joint?'生辰取“'+joint.birth.dir+'”，问事取“'+joint.ask.dir+'”，合看取“'+dir+'”。'+joint.note:main.basis;
 const period=(!c.art||c.art==='zi')?I.finishPeriod(addPeriod(v,c,side),c,topic):null;
 const move=dir==='待'?'生时未定，下面只列各时段共同可见的线索。':modes[dir];
 const overview=basis+(joint?'':move);
 // 校订“强弱待辨”的措辞时，已存完整四柱的选句顺序保持不变。
 const seed=[main.id,main.brief,topic,dir,theme,main.basis.replace('强弱待辨','强弱参见'),joint?joint.rows.map(r=>r.brief).join('／'):''].join('·');
 const poetry=dir==='待'?I.unplaced(theme,topic,main.basis,v.size,c,period.p.options):Ink.compose({theme,dir,topic,seed,size:v.size||4,source:main.id});
 const result={...raw,...poetry,brief:joint?'生辰 · '+joint.birth.dir+'　问事 · '+joint.ask.dir+'　合看 · '+dir:raw.brief,overall:overview,raw,main,dir,theme,joint,period};
 result.occasion=O.interpret(result,c,v);
 Object.assign(result,Story.interpret(result,c));
 if(result.occasion.detail)result.occasion.detail.closing=result.lines.slice(-2).map(s=>s.text);
 return result;
}
const api={read,all,judge,compare,natal,addPeriod,rules,refs,label,counsel};
if(node)module.exports=api;else root.MingReview=api;
})(globalThis);
;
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
;
/* 只呈现引擎返回的选项、盘面与古籍条目。用户输入不拼入链接和标签。 */
(function(){
'use strict';
const V=window.MingReview,G=window.GuanMing,$=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
function stamp(v){
 if(!v||v.hour===null)return '';
 const t=G.convert(v,false);
 return t.year+'-'+pad(t.month)+'-'+pad(t.day)+'T'+pad(t.hour)+':'+pad(t.minute);
}
function clock(id,caption,v){
 return '<label class="vField">'+caption+'<input type="datetime-local" required id="'+id+'" min="1901-01-01T00:00" max="2099-12-31T23:59" value="'+stamp(v)+'"></label>';
}
function getClock(id){
 const vals=$(id).value.split(/[-T:]/).map(Number),[year,month,day,hour,minute]=vals;
 const v={year,month,day,hour,minute,lunar:false};
 G.calculate(v);return v;
}
const picker=(id,name,items,i)=>'<label class="vField">'+name+'<select id="'+id+'">'+items.map((s,k)=>'<option '+(k===i?'selected':'')+'>'+s+'</option>').join('')+'</select></label>';
function configure({joint,dialog,close,birth,q,values,v,topic,now,submit,sample,ask}){
 const time=joint||!ask;
 const separate=joint&&v.at&&(v.quest||v.independent)&&stamp(v.at)!==stamp(q);
 const setSex=picker('vSex','传统排运参数',['不排大运','女命','男命'],v.sex===0?1:v.sex===1?2:0);
 const length=picker('vLength','判词篇幅',['四句 · 短笺','八句 · 长笺'],v.size===8?1:0);
 const choose=picker('vTopic','所问之事',G.topics,G.topics.indexOf(topic));
 dialog(joint?'十门会判':'判词与行运',
 '<form id="vForm">'+
 (joint?'<div class="vLead"><p>生辰看长线，问事看当下。</p><button type="button" id="jointExample">查看会判示例</button></div>'+
 '<div class="vPair clocks">'+clock('vBirth','出生时刻',birth)+'<div>'+clock('vAsk','问事时刻',q)+'<button type="button" class="play" id="vNow">用当前时间</button></div></div>'+
 '<p class="fine">两项均填公历北京时间。交节所在分钟可在结果页选择交前或交后。</p>'+
 '<label class="followClock"><input id="vFollow" type="checkbox" '+(separate?'':'checked')+'>行运参看问事时刻</label>'+
 '<div id="vIndependent" '+(separate?'':'hidden')+'>'+clock('vAt','独立参看时刻',v.at||q)+'</div>':
 '<p class="fine">篇幅只改变叙述详略。'+(time?'四柱子平可按选定时刻查看流年、流月与十年运。':'问事盘沿用填写的时刻和卦象。')+'</p>')+
 '<div class="vPair'+(time?' withSex':'')+'">'+length+choose+(time?setSex:'')+'</div>'+
 (time?'<p class="fine">排运参数用于确定大运顺逆。不排大运时仍可看流年和流月。</p>':'')+
 (joint?'<div class="row"><b>六爻<small>从初爻到上爻</small></b><button type="button" id="tossAll">模拟掷钱</button></div><div id="jointYao">'+
 Array.from({length:6},(_,i)=>picker('jy'+i,'初二三四五上'[i]+'爻',['–','6','7','8','9'],values[i]>=6?values[i]-5:0)).join('')+
 '</div><div id="castStatus" class="fine" role="status"></div><p class="fine">周易和六爻共用一卦。也可手填，6 老阴、7 少阳、8 少阴、9 老阳。</p>':time?clock('vAt','参看时刻 · 公历北京时间',v.at||now()):'')+
 '<p id="vError" role="alert"></p><button type="submit" class="primary"><span></span>'+(joint?'生成会判':'应用设置')+'<span></span></button></form>');
 const fail=message=>{$('vError').textContent=message;$('vError').scrollIntoView({block:'nearest'})};
 if(joint){
  const follow=()=>{$('vAt').disabled=$('vIndependent').hidden=$('vFollow').checked};
  $('vFollow').onchange=follow;follow();
  $('vNow').onclick=()=>$('vAsk').value=stamp(now());
  $('jointExample').onclick=()=>{close();sample($('vTopic').value,$('vLength').selectedIndex?8:4)};
  const showCast=()=>{
   const names=Array.from({length:6},(_,i)=>['待定','老阴','少阳','少阴','老阳'][$('jy'+i).selectedIndex]);
   const count=names.filter(n=>n!=='待定').length;
   $('castStatus').innerHTML=count?names.map(n=>'<span>'+n+'</span>').join(''):'';
   $('tossAll').textContent=count===6?'重新掷钱':'模拟掷钱';
   $('vError').textContent='';
  };
  $('jointYao').onchange=showCast;
  showCast();
  $('tossAll').onclick=()=>{
   const bytes=crypto.getRandomValues(new Uint8Array(18));
   for(let i=0;i<6;i++)$('jy'+i).selectedIndex=1+(bytes[3*i]&1)+(bytes[3*i+1]&1)+(bytes[3*i+2]&1);
   showCast();
  };
 }
 $('vForm').onsubmit=e=>{
   e.preventDefault();
   try{
    const o={size:$('vLength').selectedIndex?8:4,sex:time?[null,0,1][$('vSex').selectedIndex]:v.sex??null,at:v.at||now()};
    if(joint){
      const yao=Array.from({length:6},(_,i)=>Number($('jy'+i).value));
      if(!yao.every(x=>[6,7,8,9].includes(x)))return fail('请点击模拟掷钱，或填齐六个爻值。');
      const quest=getClock('vAsk'),b=getClock('vBirth');
      if(stamp(quest)<stamp(b))return fail('问事时刻不应早于出生时刻。');
      const at=$('vFollow').checked?quest:getClock('vAt');
      Object.assign(o,b,{art:'zi',quest,yao,at,independent:stamp(at)!==stamp(quest)});
    }else if(time){
      o.at=getClock('vAt');
      o.independent=v.quest?stamp(v.quest)!==stamp(o.at):!!v.independent||stamp(v.at)!==stamp(o.at);
    }
    submit(o,$('vTopic').value);close();
   }catch(error){fail(error.message)}
 };
}
const sources=refs=>'<div class="refLinks">'+refs.map(([s,u])=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+s+'</a>').join(' ')+'</div>';
function group(g,caption,rows){
 return '<section class="vGroup"><h3>'+caption+'<span data-dir="'+g.dir+'">'+V.label[g.dir]+'</span></h3><p>'+g.text+'</p><p class="fine">'+g.shared+g.other+'</p>'+
 rows.map(r=>'<details class="vItem"><summary><strong>'+r.name+'</strong><em>'+(r.id===g.a.id?'主参':r.id===g.b.id?'互参':'旁参')+'</em><b data-dir="'+r.dir+'">'+r.dir+'</b></summary><p>'+r.brief+'</p><p>'+r.basis+'</p><p>'+r.limit+'</p><p class="fine">'+r.rule[0]+'　'+r.rule[1]+'</p>'+sources(r.refs)+'<button type="button" class="play" data-deep="'+r.id+'">单看此门排盘</button></details>').join('')+'</section>';
}
function hourChoices(p){
 if(!p.options)return '';
 const rows=p.options.rows;
 return '<details class="timeCases" '+(p.dir==='待'?'open':'')+'><summary>逐时试排 · '+rows.length+' 段</summary>'+
 '<p>'+p.options.summary+'</p><p>'+p.options.common+'</p><ol>'+rows.map(x=>'<li><time>'+x.from+' – '+x.until+'</time><b>'+x.pillar+'</b><span>'+x.level+' · '+x.dir+'</span></li>').join('')+
 '</ol><p class="fine">按北京时间从当日零点排到次日零点，起点计入，终点不计。早子、晚子分列。遇交节只展示所选一侧，不把时段数当作概率。</p></details>';
}
function periodPoems(t){
 if(!t.readings?.length)return '';
 return '<div class="periodRead" id="periodRead"><h3>行运判词</h3><p>'+t.thread+'</p><div class="periodPoems">'+t.readings.map(x=>'<section><strong>'+x.title+' · '+x.code+'　'+x.god+'</strong><p class="pVerse">'+x.verse.replace('，','，<br>')+'</p><p>'+x.reading+'</p></section>').join('')+'</div>'+
 '<p class="fine">每联按该层干支与本命日干另拟。大运从十神看长线，流年与流月结合地支时令，流月另列近期可做的事，随参看时间更新。本命正诗保留原样。</p></div>';
}
function periodSide(t){
 if(!t.turn)return '';
 const label=t.linked?'与问事同步':'行运参看';
 return '<div class="qturn periodTurn">'+label+' · '+t.turn.name+' '+t.turn.at+'　'+[0,1].map(s=>'<button type="button" data-pside="'+s+'" aria-pressed="'+(s===t.selected)+'">'+(s?'交后':'交前')+'</button>').join(' ')+'</div>';
}
function cycles(v,r){
 if(!r.period)return '';
 const t=r.period,p=t.p;
 return '<details class="paper cycles" open><summary>四柱研判与行运<small>'+p.name+' · '+p.level+'</small></summary>'+
 '<div class="natal"><section><h3>月令与格局</h3><p>'+p.report+'</p></section><section><h3>根气与强弱</h3><p>'+p.why+'</p></section><section><h3>扶抑候选</h3><p>'+p.use+'</p></section></div>'+
 '<p class="fine">月令本气生扶、有同类根、印比透干三者俱见，记为偏强。失令且缺根或缺援助，记为偏弱。其余保留两面。'+(p.unknown?'时辰不详，以三柱为底，逐时试排。':'')+'这是便于核对的简化读法，未合化裁格，也不把扶抑候选当成唯一用神。</p>'+sources(V.refs.zi)+hourChoices(p)+
 (t.date?'<div class="periodHeader"><h3>行运对照</h3><button type="button" data-action="options" class="play">调整时刻与排运</button></div><p>'+t.date+'　'+t.monthSpan+'</p>'+periodSide(t)+'<p>'+t.info+'</p>'+periodPoems(t)+
 (t.calendarOnly?'<p class="calendarCodes">历法对照　年柱 '+t.annual.code+'　月柱 '+t.monthly.code+'</p>':
 '<table><thead><tr><th>层次</th><th>干支</th><th>天干十神与五行</th><th>与本命对读</th></tr></thead><tbody>'+[t.decade,t.annual,t.monthly].filter(Boolean).map(x=>'<tr><th>'+x.title+'</th><td>'+x.code+'</td><td>'+x.meaning+'</td><td>'+x.note+'</td></tr>').join('')+'</tbody></table>')+
 (t.steps.length?'<div class="decades">'+t.steps.map(x=>'<span '+(x.current?'class="activeStep"':'')+'><b>'+x.code+'</b>'+x.stamp.slice(0,10)+' 起</span>').join('')+'</div>':'')+
 '<p class="fine">按北京时间、立春换年、十二节换月。排运采用历法库第二法，阳男阴女顺、阴男阳女逆，按出生到顺逆相邻节的分钟数折算，约三日折一年。每十年换一步运。交节所在分钟可选交前、交后。若与问事时刻相同，两个选择同步。</p>'+sources(V.refs.cycle):'')+'</details>';
}
function more(v,r){
 if(!r.main)return '';
 const j=r.joint,m=r.main;
 const groups=j?'<section class="paper council" id="meeting"><h2>十门对读</h2><p class="meetingResult">生辰取“'+j.birth.dir+'”　问事取“'+j.ask.dir+'”　合看取“'+j.dir+'”</p><p>'+j.note+'</p><p class="fine">问事 '+stamp(v.quest).replace('T',' ')+' · 自下而上 '+v.yao.join('、')+'。主参与互参随所问变化，主互一进一缓取缓。其余先依主参，若三门旁参同向且异于主参，则两方有缓取缓，否则取变。两组合看，有缓先缓，其次看变，再看守，两边都进才进。各门可能共享时间、五行或卦象，不计算胜率。</p>'+
 (j.turn?'<div class="qturn">问事时段交'+j.turn.name+' '+j.turn.at+'　<button type="button" data-qside="0" aria-pressed="'+(!v.qside)+'">交前</button> <button type="button" data-qside="1" aria-pressed="'+(!!v.qside)+'">交后</button></div>':'')+
 '<div class="sides">'+group(j.birth,'生辰 · 长期',j.rows.slice(0,5))+group(j.ask,'问事 · 当前',j.rows.slice(5))+'</div><p class="fine">点击各门查看取法、保留意见和原篇。四向标签是本系统的解读规则，古籍用于核对排法与意象。</p></section>':'';
 return groups+cycles(v,r)+'<details class="paper reviewNote"><summary>这首判词如何写成<small>'+V.label[r.dir]+' · '+r.theme+'象</small></summary>'+
 '<p>'+m.name+' · '+m.rule[0]+'　'+m.rule[1]+'</p><p>'+m.basis+m.limit+'</p>'+sources(m.refs)+window.MingInquiry.basis(r)+
 (r.dir==='待'?'<p>逐时试排有分歧，另用待时题签，保留所问与日主意象。</p>':'<p>先定行动方向，再以'+r.theme+'为通篇意象，按'+r.topic+'收句。'+(j?'会判的景物取自生辰主参，方向由生辰和问事两组合看，分歧另列。':'')+'词谱由场景、主语和述语组合，共含 5,120 种七言候选句。偶句按普通话近韵收束，不拘近体平仄。</p>')+'<p class="fine">进、守、缓、变为四种行动比喻，仅作文学取象。诗句及条件由本站编写。下方传统排盘保留原版的逐项对读。</p></details>';
}
function extraText(r){
 const j=r.joint,t=r.period;
 return [...(j?['','十门对读',j.birth.why,j.ask.why,j.note,...j.rows.map(v=>v.name+' · '+v.dir+'　'+v.basis+v.limit)]:[]),
 ...(t?['','四柱研判',t.p.report,t.p.why,t.p.use,t.date||'',t.turn?t.turn.name+' '+t.turn.at+(t.selected?' 交后':' 交前'):'',t.info||'',...(t.p.options?t.p.options.rows.map(x=>x.from+' – '+x.until+'　'+x.pillar+'　'+x.level+' · '+x.dir):[]),...[t.decade,t.annual,t.monthly].filter(Boolean).map(x=>x.title+' '+x.code+' '+x.meaning+' '+x.note)]:[]),
 ...(r.main?['','对读出处',...(j?j.rows:[r.main]).flatMap(v=>v.refs.map(x=>x.join(' ')))]:[])];
}
window.MingStudio={configure,more,extraText,stamp};
})();
