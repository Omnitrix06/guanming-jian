/* 每门按推荐阅读序排列。同书异名、不同册次与版本说明放在原记录中。 */
(function(root){
  'use strict';
  const wiki='https://zh.wikisource.org/zh-hans/';
  const wm='https://commons.wikimedia.org/wiki/File:';
  const si='_(四庫全書本)';
  const urls={
    yue:'https://www.suanzhun.net/book/916.html',
    zhen:'https://changxianyi.com/guji/ziping/wz-20260914/chapter-009/',
    yin:'https://www.diancangwang.cn/xuanxuewushu/03cf53eede8a/d737dc4cd85a.html',
    jing:'https://www.shidianguji.com/zh/book/NGJ8922621209348/chapter/1lnvyuxgcxwrn',
    di:'https://taoly.app/library/bazi/di-tian-sui-chan-wei/009/'
  };
  const schools=[];
  function group(id,name,scope,intro,rows){
    const school={id,name,scope,intro,rank:schools.length+1};
    school.books=rows.map(([code,title,credit,note,type,path,extra=[]],i)=>({
      code,title,credit,note,rank:i+1,school:id,
      sources:[[type,path],...extra].map(([label,url])=>[label,url.startsWith('https://')?url:wiki+url])
    }));
    schools.push(school);
  }
  group('zi','四柱子平','生辰命理','以日干为主，月令为纲。先辨四柱关系，再分别读格局、旺衰、调候和病药。',[
    ['yuan','渊海子平','旧题徐大升编','先读〈论日为主〉与〈论月令〉，再查藏干歌和各类十神。入门时可把篇里的旧称与今天的排盘术语对照。','论日为主','淵海子平#论日为主',[['论月令','淵海子平#论月令'],['藏干歌','淵海子平#又地支藏遁歌']]],
    ['san','三命通会','明 · 万民英','卷一查纳音，卷二读干支合冲、遁月时，卷四按季节读五行。适合在排盘时分题检索。','卷二','三命通會/卷二',[['卷一','三命通會/卷一'],['卷四','三命通會/卷四']]],
    ['zhen','子平真诠','清 · 沈孝瞻','格局读法的首选。从日干与月令的配合读起，留意原著谈用神的语境，也分清后人的评注。','论用神',urls.zhen,[['论阴阳生克',urls.yin]]],
    ['di','滴天髓阐微','清 · 任铁樵增注','以《滴天髓》原文、原注和任氏按语对读。留意十干刚柔与全局气势，勿将甲木、丁火等比喻当成固定性格。','天干篇',urls.di,[['旧本影印',wm+'SSID-11335994_滴天髓闡微.pdf']]],
    ['qiong','穷通宝鉴','清 · 通行本题余春台辑','调候读法的首选。按日干、季节和月份分读，比较同一日干从初春到暮春的寒暖燥湿变化。','分月原文','穷通宝鉴'],
    ['yue','命理约言','清 · 陈素庵','用〈看命总法〉核对看盘的先后次序，特别是月支本气有无透出天干。适合对照扶抑与取格。','看命总法',urls.yue],
    ['shen','神峰通考','明 · 张楠','病药读法的首选。病、药是命局偏向和制衡的比喻。比较同一五行在不同组合里的作用。','原文','神峰通考',[['病药说类','https://taoly.app/library/bazi/shen-feng-tong-kao/008/']]],
    ['tan','命理探原','近代 · 袁树珊','从近代整理本回查起例与术语，适合对照早期命书的编排。此处为《增订命理探原》影印。','增订本影印',wm+'NLC416-07jh004823-80665_增訂命理探原.pdf'],
    ['qian','千里命稿','民国 · 韦千里','通过讲义与实际命例观察作者怎样把四柱、取用与行运串在一起。案例反映作者的解释方式。','讲义与命例','https://libokang.com/zh-hans/classics/bazi/qianli-s-manuscript-on-destiny/'],
    ['hui','星平会海','增补本未署撰者','《增补星平会海命学全书》保留星命与子平并列的编排，可比较同一个术语在两套方法里的用法。','第一册影印',wm+'CADAL02055515_增補星平會海命學全書（一）.djvu',[['第二册',wm+'CADAL02055516_增補星平會海命學全書（二）.djvu']]]
  ]);
  group('lu','古法禄命','生辰命理','从六十甲子、纳音和早期赋注入手，比较禄命文献与日主法的不同。',[
    ['jing','五行精纪','宋 · 廖中','先从卷一查六十甲子和纳音，再看各家引文。辨认同一纳音在不同版本中的异体字与异名。','卷一',urls.jing,[['卷二','https://www.shidianguji.com/book/NGJ8922621209348/chapter/1lnvyuz1s97vn']]],
    ['li','李虚中命书','旧题鬼谷子撰、李虚中注','卷上逐组解说甲子、乙丑等干支的取象。现存本有辑佚及题署问题，不宜直接视为唐代原貌。','四库本卷上','李虛中命書'+si+'/卷上'],
    ['luo','珞琭子三命消息赋注','原赋作者未详，旧题徐子平注','短赋下附长注，适合分辨原赋与注家的不同层次，追索干支、节令及刑冲的早期解释。','赋注原文','珞琭子三命消息賦注'],
    ['yu','玉照定真经','旧题郭璞撰、张颙注','将简短断语与举例并读，观察干支组合如何入句。《四库提要》对作者题署有疑。','四库本','玉照定真經'+si],
    ['lan','兰台妙选','《古今图书集成》收录本','适合看纳音和格名怎样写成赋体，辨别命名、比喻与条件。《艺术典》分卷收录。','中下篇','欽定古今圖書集成/博物彙編/藝術典/第592卷',[['星命部目录','欽定古今圖書集成/博物彙編/藝術典/星命部']]]
  ]);
  group('wei','紫微斗数','生辰命理','从宫、星及安星次序入门。先认清各版本的体系，再比较星曜赋文。',[
    ['ziwei','紫微斗数全书','旧题陈希夷','从〈太微赋〉和〈诸星问答论〉入手。可旁参《紫微斗数全集》，两书有内容重合，版本对照另附，不重复计名次。','卷一原文','紫微斗數全書',[['版本考辨','https://chinese.ncku.edu.tw/var/file/142/1142/img/4253/7502.pdf#page=28'],['全集书介','https://www.chinyuan.com.tw/all_book/more?id=913']]],
    ['dao','紫微斗数','明《续道藏》三卷本，撰者未详','从定时刻、安星、立命读到运限。书名相近，星法与《全书》有别，所链录文有缺字。','三卷录文','https://zh.wikisource.org/zh/紫微斗數',[['版本说明','https://zh.daoinfo.org/wiki/紫微斗數']]],
    ['fei','飞星紫微斗数原旨','题陈希夷，刊年待考','全题《华山陈希夷先生飞星紫微斗数原旨》。按旧本原页核对飞星传本术语，避免把现代流派名直接套回旧书。','馆藏影印',wm+'NLC416-12jh004539-48693_華山陳希夷先生飛星紫微斗數原旨.pdf']
  ]);
  group('star','七政四余','生辰命理','以日月、五星及四余等传统星曜和宫度为中心，和斗数的安星方法分开阅读。',[
    ['guo','果老星宗','又名《张果星宗》，旧题张果','先查入门起例与星宫，再读日月运行。馆藏本题明陆位辑校，可用来辨识异名。','馆藏书目','https://ci.nii.ac.jp/ncid/BD05337528',[['原文转录','https://www.nkg.best/knowledge/classics/guo-lao-xing-zong']]],
    ['da','星学大成','明 · 万民英','汇集星曜图例、十二宫、限例和诸家星说。与同一作者的《三命通会》对读，可见星命、子平两条路径。','四库本目录','星學大成'+si],
    ['su','星命溯源','编者未详','五卷兼收旧说、问答和观星要诀。提要专门辨析托名与《果老星宗》的关系。','四库本全览','星命溯源'+si+'/全覽']
  ]);
  group('base','五行与节令','历法基础','核对干支五行、月建、节气及季节物候。这里的书用来读历法和概念。',[
    ['wu','五行大义','隋 · 萧吉','卷二并列相生、相克、配支干与合冲等条目。先看五行之间的关系，再回到十神的阴阳区分。','卷二','五行大義/2',[['论相克','五行大義/2#第十論相剋']]],
    ['huai','淮南子','西汉 · 刘安及其门人','〈天文训〉可核对干支与五行的配属，〈时则训〉把月份、物候与方位并列。','天文训','淮南子/天文訓',[['时则训','淮南子/時則訓']]],
    ['hou','月令七十二候集解','元 · 吴澄','从立春开始查节气和三候，区分节与中气。用于解释月令中的时节用语，交节时刻另用历法库。','节气原文','月令七十二候集解'],
    ['liji','礼记','汉代编定，旧题戴圣编','〈月令〉按孟、仲、季排列四时物候、礼制与农事，适合理解古人按月观察自然的方式。','月令篇','禮記/月令']
  ]);
  group('yi','周易与易占','易占与象数','由卦辞、爻辞读到经传注疏和林辞，适合追溯古典判断语言的不同形式。',[
    ['zhou','周易','先秦经传，分层成书','从乾卦入手，分别看卦辞、爻辞与彖、象的关系。读判词时，留意同一意象如何随爻位改变。','乾卦','周易/乾',[['全书目录','周易']]],
    ['ben','周易本义','宋 · 朱熹','所链为十二卷本的〈筮仪〉。可查揲蓍的次序，以及草数和卦爻之间的关系。','筮仪','原本周易本義'+si+'/卷末下'],
    ['zheng','周易正义','唐 · 孔颖达等疏','又见《周易注疏》。从乾卦分清经文、王弼注与唐人疏，适合对照不同时期的解经方法。','卷一','周易正義'+si+'/卷01'],
    ['jiao','焦氏易林','旧题汉 · 焦赣','按本卦与之卦的组合配林辞。同一卦变向不同卦时，叙事随之改变，尤其适合比较判词文体。','四库本卷一','易林'+si+'/卷1']
  ]);
  group('liuyao','六爻纳甲','易占与象数','区分问事取用、世应、六亲、动变与月日条件。这里的用神与子平格局的用神含义不同。',[
    ['zeng','增删卜易','题野鹤老人著，李文辉增删','从占例看用神、月破、旬空和动变，逐项比较相似的卦为什么有不同解法。','原文目录','增刪卜易'],
    ['boshi','卜筮正宗','清 · 王洪绪','武子龄校本有分卷目录。建议把《黄金策》原句与书中解说对读，附篇不另计名次。','分卷目录','https://zh.wikisource.org/zh-hant/卜筮正宗',[['附读黄金策','黄金策']]],
    ['huo','火珠林','旧题麻衣道者','先读〈六亲根源〉，看卦宫、飞伏和本宫六亲的关系，比较早期纳甲体系。','原文','火珠林'],
    ['jingyi','京氏易传','旧题汉 · 京房，吴 · 陆绩注','从乾卦追溯八宫、世应、飞伏与干支的组合，再与后起的六爻书对照。','四库本卷上','京氏易傳'+si+'/卷上'],
    ['yiyin','易隐','明 · 曹九锡辑','以身命、家宅、婚姻、行人等题目为线索，适合比较同一方法在不同问题下的处理。','古籍目录','https://www.shidianguji.com/book/NA06413/chapter/1m44ye59zpuzq']
  ]);
  group('mei','梅花与象数','易占与象数','先读取数起卦的例子，再看时间系统和卦画演变。后两种用于补充象数背景。',[
    ['meihua','梅花易数','旧题宋 · 邵雍','卷一将年月日时、物数等不同起卦条件并列，可核对上卦、下卦与动爻分别取何数。','卷一','梅花易數/卷一'],
    ['huang','皇极经世书','宋 · 邵雍','从〈观物篇〉了解如何用元、会、运、世组织长时段，和梅花起卦分开读。','四库本卷一上','皇極經世書'+si+'/卷01上'],
    ['qi','易学启蒙','宋 · 朱熹，明 · 余懋衡编本','《重锓朱子易学启蒙》卷二用卦画说明由二而四、由四而八的次序，适合作为象数基础。','卷二','https://www.shidianguji.com/book/NA00531/chapter/1m2tgak1l3diq']
  ]);
  group('dun','奇门遁甲','三式','从九宫盘面开始，分辨三奇、六仪、八门、九星及阴阳遁的不同层次。',[
    ['yan','遁甲演义','明 · 程道生','适合先读九宫与三奇、八门、九星怎样配合，再回查起局条件。','原文','遁甲演義'],
    ['tong','奇门遁甲统宗','撰者未定，另附秦慎安校本','从源流、歌赋读到格局。卷一的图诀可以配合〈烟波钓叟歌〉阅读，歌诀不单独计数。','录文','奇門遁甲統宗',[['校本影印',wm+'NLC416-12jh003951-48665_奇門遁甲統宗.pdf'],['烟波钓叟歌','煙波釣叟歌']]],
    ['mi','奇门遁甲秘笈大全','旧题明 · 刘基','三十卷本。先从馆藏首册辨识卷次与旧题，再对照《统宗》里同名术语的编排。','第一册影印',wm+'NLC892-GBZX0301014061-266147_奇門遁甲秘笈大全_三十卷_第1冊.pdf']
  ]);
  group('ren','大六壬','三式','先分清四课与三传，再查各类课体和实例。可将口诀与完整案例对照。',[
    ['daquan','六壬大全','编者不详，明 · 郭载騋校','查四课、三传和课体。附读卷十一所收《毕法赋》，比较百条口诀如何归类课象。','四库本卷一','六壬大全'+si+'/卷01',[['毕法赋','六壬大全/11']]],
    ['zhinan','六壬指南','陈公献等，卷首另题程起鸾','从〈大六壬心印赋〉读到课法与占例。卷首题署和序文宜合看。','卷一','六壬指南/1',[['序与目录','六壬指南']]],
    ['rtan','大六壬探原','民国 · 袁树珊','上卷推演四课三传，下卷讲论断，附七百二十课三传及名称，适合查表核对。','馆藏影印',wm+'NLC416-12jh005312-44906_大六壬探原.pdf']
  ]);
  group('tai','太乙','三式','通过积年、局次和主客等概念了解太乙术。传统上包含对长时段与公共事务的占测。',[
    ['jin','太乙金镜式经','唐 · 王希明奉敕编，今本有后增','卷一从积年与主客推算开始，适合辨认太乙文献的计时单位和术语。','四库本卷一','太乙金鏡式經'+si+'/卷01'],
    ['bao','太乙统宗宝鉴','旧题元 · 晓山老人','对照太乙周期与卦序的关系。所链为第一册影印，可核原书编排。','第一册影印',wm+'CADAL02055529_太乙統宗寶鑑（一）.djvu'],
    ['tao','太乙淘金歌','《古今图书集成》所收歌诀','从歌诀辨认入局、天目与计神。所链《艺术典》第六百八十七卷保留序文，适合与散文说明对读。','集成所收篇章','欽定古今圖書集成/博物彙編/藝術典/第687卷']
  ]);
  group('feng','风水堪舆','宅地与择日','分辨山水形势、理气、阴宅与阳宅等不同议题，比较图式与文字如何描述空间。',[
    ['zang','葬书','又名《葬经》，旧题晋 · 郭璞','由山水形势和乘生气的说法入门，配合四库提要辨识传本问题。','提要及正文','葬書'+si],
    ['qing','青囊经','传本题署有异','把河图洛书、八卦和有形之象联系起来，适合与形势类文字对照阅读。','原文','青囊經'],
    ['han','撼龙经','旧题唐 · 杨筠松','以九星名称区分山脉形态。先比较不同山形的描述，再读其命名。','四库本','撼龍經'+si],
    ['zhai','宅经','又称《黄帝宅经》，托名黄帝','从卷上辨认住宅阴阳和二十四路。重点是古人用来表达方位的术语。','四库本卷上','宅經'+si+'/卷上'],
    ['yang','阳宅十书','《古今图书集成》收录本','从宅外形势读到放水等分题论述，适合比较阳宅汇编与《宅经》的不同编排。','集成首篇','欽定古今圖書集成/博物彙編/藝術典/第675卷',[['放水篇','欽定古今圖書集成/博物彙編/藝術典/第677卷']]]
  ]);
  group('date','择日与历注','宅地与择日','从官修考辨到民间日用汇编，辨明历注术语和择日习俗的不同来源。',[
    ['xie','钦定协纪辨方书','清 · 乾隆朝官修','先读序和凡例，留意编者如何对择日异说归类、考辨，再按年月日时查条目。','凡例与目录','欽定協紀辨方書'+si,[['卷一','欽定協紀辨方書'+si+'/卷01']]],
    ['xing','御定星历考原','清 · 李光地等奉敕考定','从干支和年神等概念入手，追查传统历书所列日时宜忌的来历。','四库本卷一','御定星厯考原'+si+'/卷1'],
    ['xia','玉匣记','民间汇编，传本繁多','按婚嫁、出行等日用事项编排。可将民间习俗与官修历注的分类作比较。','通行本','玉匣記']
  ]);
  group('face','传统相法','相术文献','比较图式、术语与传本。图文只作历史阅读，系统不采集面相、掌纹或照片。',[
    ['xiang','神相全编','旧题陈希夷，馆录另见袁忠彻','先看卷首和序，再查十二卷的编次。用作相法总集，可与单篇图诀互相核对。','馆藏影印',wm+'NCL-06582_神相全編.pdf'],
    ['ma','麻衣相法','明刻本，撰者未署','所链为《新刊图相麻衣相法》第一册。将版画与双行小注分开看，留意同名传本的差别。','第一册影印',wm+'NLC892-411999031499-74518_新刊圖相麻衣相法_第1冊.pdf'],
    ['liu','柳庄相法','秦慎安校勘，文明书局本','目录可查十三部位图、十二宫图、五官说和掌图。适合比较不同相书的部位名称。','馆藏影印',wm+'NLC416-13jh001257-42702_柳莊相法.pdf']
  ]);
  group('lot','签诗与判词','民俗文学','对比诗、典故、断语和分题解释。列入此处供文体赏读，四柱系统不抽签。',[
    ['gong','关圣帝君灵签','又称《关帝灵签》，民间传本','从首签比较典故、签诗与“圣意”等解说层次。另附哈佛藏本影印。','第一签','關聖帝君靈籤/1',[['百签目录','關帝靈籤'],['馆藏影印',wm+'Harvard_drs_53239458_關帝靈籤.pdf']]],
    ['guanyin','观音灵签','百签本，亦称《观音一百签》','观察四句签诗如何用典故、花木、风雨等景象寄意。不同庙宇所传签序、字句可能有别。','百签目录','https://www.pdways.com/qian/guanyin/',[['首签对读','https://god.novice.tw/stick/guanyin100/1']]],
    ['mazu','天上圣母六十甲子签','妈祖信仰相关签诗传本','比较干支签名、四句签诗与卦头故事。此处的干支用于标记签次，不等同于出生八字。','签诗与典故','天上聖母六十甲子籤']
  ]);
  const used={
    yuan:'日主、月令与藏干',san:'遁月时、合冲与四时',di:'十干气质',
    zhen:'日干与月令、阴阳生克',qiong:'按日干与四时定位原篇',yue:'月支本气与透干',
    jing:'六十甲子纳音对照',wu:'五行生克',huai:'干支五行配属',hou:'按交节名称定位物候'
  };
  const routes=[
    ['格局','从日干与月令的关系入手',['zhen','yuan','san']],
    ['调候','比较四时的寒暖燥湿',['qiong','san','di']],
    ['旺衰扶抑','看气势、强弱与扶抑',['di','yue','qian']],
    ['病药','读偏向与制衡的论法',['shen','yue','di']],
    ['干支取象','看物象怎样化成判词',['san','di','yuan']],
    ['禄命纳音','比较甲子纳音与格名',['jing','li','lan']]
  ];
  const books=schools.flatMap(s=>s.books);
  const byId=Object.fromEntries(books.map(b=>[b.code,b]));
  const sources=[['《四库全书总目提要》卷一〇八',wiki+'四庫全書總目提要/卷108'],['卷一〇九',wiki+'四庫全書總目提要/卷109'],['《四库全书》子部目录',wiki+'四庫全書/子部']];
  const library={schools,books,byId,used,routes,urls,sources};
  if(typeof module==='object')module.exports=library;
  else root.MingCatalog=library;
})(globalThis);
;
/* 逐书记录取舍。书目排序、来源形式和是否参与计算分别处理。 */
(function(root){
'use strict';
const node=typeof module==='object';
const C=node?require('./catalog.js'):root.MingCatalog;
const wiki='https://zh.wikisource.org/zh-hans/';
const passages={
 san:[['卷六 · 同八字异际遇',wiki+'三命通會_(四庫全書本)/卷06#十干十二年生大貴人例'],['卷七 · 论小儿',wiki+'三命通會/卷七#论小儿']],
 tan:[['论富贵命 · 录文','https://hexa.gavin.pub/mingli/tanyuan/106']],
 meihua:[['卷二 · 遗论',wiki+'梅花易數/卷二#遺論']],
 ziwei:[['卷一 · 太微赋',wiki+'紫微斗數全書/卷一'],['卷二 · 安身命例',wiki+'紫微斗數全書/卷二#安身命例']],
 zeng:[['用神章第八',wiki+'增刪卜易#用神章第八']],
};
// 首列为本项目采用范围。各条均为编者概述，不作古籍引文。
const policy={
 yuan:['取法','日干为主，逐柱对照月支、藏干。出生时辰空缺时只列三柱。'],
 san:['取法','卷二核对交运，卷六列同生异遇，卷七另论双生。保留同盘，家庭和经历由本人选填，不按长幼断贵贱。'],
 zhen:['取法','以日干与月令的关系寻找格局线索，和强弱扶抑分开显示。'],
 di:['辨义','天干篇辨析以固定物象套人的局限。诗里的木火等只作比喻。'],
 qiong:['对读','按日干与月份查调候。寒暖燥湿和扶抑分读，不合并打分。'],
 yue:['取法','月支本气和余气是否透出分别检查。未透时只列本气线索。'],
 shen:['辨义','病药形容局中偏处与制衡，不能拿来判断健康。'],
 tan:['辨义','《论富贵命》记录同八字而际遇各异的例外。身世、收入与寿数不从盘中补写。'],
 qian:['对读','讲义目录分列月建与流年。行运单列参看日期，不倒改本命。'],
 hui:['版本','只核影印本题名与分册，不将星命、子平两套术语混用。'],
 jing:['取法','核对六十甲子纳音。年、日两柱各列音名，再对读五行。'],
 li:['对读','对照卷上逐干支取象。单个干支不直接定个人际遇。'],
 luo:['对读','将赋句与注文分读。干、支、支中所藏各有层次。'],
 yu:['对读','旧时断语有各自的组合条件，系统不抽取一句套给所有同年者。'],
 lan:['辨义','格名和赋体可作文学对照，不把格名转成社会身份。'],
 ziwei:['取法','以安命身和十二宫为基础。列出所问宫、对宫及借星关系，说明未纳入的辅星、限运。'],
 dao:['对读','另一套星法，单独列传本，不拿同名星曜补入十四主星盘。'],
 fei:['版本','仅核馆藏题名。未据此编造飞星四化。'],
 guo:['版本','馆藏书目信息可核。未按这部书复原星盘，本站天体位置另有计算来源。'],
 da:['对读','星宫和限例可供查目，月相的四向比喻由本站拟定。'],
 su:['辨义','参照提要辨别传本关系。同源说法不算独立证据。'],
 wu:['取法','生克讲次序，分别列谁生谁、谁克谁，不按五行个数判强弱。'],
 huai:['取法','干支与五行配属供查表。时令方位不转成个人吉凶。'],
 hou:['取法','核对节气与三候名。分候按节气时长近似等分，未推测当地物候。'],
 liji:['对读','用孟仲季理解月令次序。古代农时不当作当事人的生活经历。'],
 zhou:['取法','本卦、变爻位置及之卦分别展示。六爻皆静时不另造转折。'],
 ben:['对读','筮仪与本站三枚钱法分列。两种方法的起卦过程不同。'],
 zheng:['辨义','分清经、注和疏。本站卦意为今人概述，逐句解读为拟写。'],
 jiao:['对读','参照本卦与之卦的组合方式，本站不冒用林辞。'],
 zeng:['取法','按来意分看世应、官鬼、妻财等。列本卦明爻、动静及与月建日辰的冲合。二十种分题与提示为现代类比，未查伏神，不推成败或应期。'],
 boshi:['对读','分卷与《黄金策》对照阅读。单独一条歌诀不作结论。'],
 huo:['取法','按卦宫五行看六亲。未列伏神时，不把本卦不现解释为事情不存在。'],
 jingyi:['取法','对照八宫、世应与纳支。变后关系仍说明原来观察的爻位。'],
 yiyin:['对读','目录按所占事项分题，启发细分来意。现代选项由本站设计。'],
 meihua:['取法','卷一依年月日时起卦。卷二提醒同卦不可照抄旧事。具体情境由当事人说明，不虚构外应。'],
 huang:['辨义','元会运世为另一时间尺度，不加入个人起卦数。'],
 qi:['对读','卦画与八卦次序供核对，卦序不代表好坏次序。'],
 yan:['取法','值使落宫与门宫生克同列，单一门名不定事情成败。'],
 tong:['对读','将八门与九星等图诀分读。本站固定用拆补转盘，不混用异法。'],
 mi:['版本','仅核第一册影印题名，不将其余卷的内容当成本盘依据。'],
 daquan:['取法','课、传分列，初中末三传保留原次序，不将单传当作结局。'],
 zhinan:['取法','参看月将与占时起例。课传给出观察顺序，不为现实事件定日期。'],
 rtan:['版本','列影印本供核对，取传采用程序库。异传不拼接，未逐课校勘。'],
 jin:['旁参','太乙积年与主客另有体系，不移入个人四柱。'],
 bao:['版本','只作太乙传本检索，不据第一册题名推算吉凶。'],
 tao:['旁参','歌诀供辨太乙名目，不加入奇门或六壬票数。'],
 zang:['旁参','所论山水形势无法从生辰获知，不推祖居与家世。'],
 qing:['旁参','方位象数作历史阅读，不以地址修正命盘。'],
 han:['旁参','山形的星名和紫微星名分开处理。'],
 zhai:['旁参','宅向需要独立的空间资料，本站不采集住宅地址。'],
 yang:['旁参','宅外形势和放水各有对象，不折成个人运势。'],
 xie:['旁参','历注的择事和四柱的交节分开处理。不按日历宜忌给人定性。'],
 xing:['旁参','干支可作历法对照，年神不参与个人判断。'],
 xia:['旁参','民俗择日和事件吉凶不作自动绑定。'],
 xiang:['版本','仅核馆藏，系统不按长相推定人格。'],
 ma:['版本','仅核首册题名，不索取照片或分析五官。'],
 liu:['版本','列影印供版本研究，不根据容貌或掌纹推演。'],
 gong:['文体','签诗与释义分读。案头小签独立随机抽取，不改变生辰命笺。'],
 guanyin:['文体','参看四句签和典故的形式，各本签序不混排。'],
 mazu:['文体','甲子用于标识签次，不拿出生干支指定抽签结果。']
};
function book(code){
 const b=C.byId[code], [role,decision]=policy[code];
 const extra=passages[code]||[];
 return {role,decision,links:[...extra,...b.sources].filter((p,i,a)=>a.findIndex(v=>v[1]===p[1])===i)};
}
const artBooks={zi:['yuan','zhen','yue','san','di','tan'],lu:['jing','li','luo'],wei:['ziwei','dao'],star:['guo','da','su'],base:['wu','hou','liji','huai'],yi:['zhou','zheng','jiao'],liuyao:['zeng','huo','jingyi','yiyin'],mei:['meihua','qi'],dun:['yan','tong'],ren:['daquan','zhinan','rtan']};
const api={book,policy,passages,artBooks};
if(node)module.exports=api;else root.MingEvidence=api;
})(globalThis);
;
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
