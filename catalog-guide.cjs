const fs=require('node:fs'),path=require('node:path');
const {schools,books,used,byId,routes,sources}=require('./docs/catalog.js');
const E=require('./docs/evidence.js');
const pad=n=>String(n).padStart(2,'0');
const link=([caption,url])=>'['+caption+'](<'+url+'>)';
const primary=b=>link([b.title,b.sources[0][1]]);
const out=[
 '# 观命笺 · 典籍排行与原文索引','',
 '共 '+schools.length+' 门、'+books.length+' 种书与篇章。门类按研读四柱判词的需要编排。门内先列能说明基本方法、便于查原文的代表作，再列专题与版本对读。名次是本项目的推荐阅读顺序，不代表学界共识、市场热度或预测准确率。','',
 '点击书名可访问原文、影印或书目。旧题表示沿用传本署名，实际作者存疑。参考目录包括 '+sources.map(link).join('、')+'。','',
 '## 各门前三','',
 '| 次序 | 门类 | 首读 | 第二种 | 第三种 | 收录 |','| --- | --- | --- | --- | --- | --- |',
 ...schools.map(s=>'| '+[pad(s.rank),s.name,...s.books.slice(0,3).map(primary),s.books.length+' 种'].join(' | ')+' |'),'',
 '## 六条研读路线','',
 '| 读法 | 看什么 | 首读 | 第二种 | 第三种 |','| --- | --- | --- | --- | --- |',
 ...routes.map(([name,note,ids])=>'| '+[name,note,...ids.map(id=>primary(byId[id]))].join(' | ')+' |'),'',
 '## 十门推演与四柱取象','',
 '前十个门类可以从系统首页选择。各门前三种可供对读，具体排法与简化见每份命笺下方。以下 '+Object.keys(used).length+' 种用于四柱取象、解释或原篇对读。诗句和总批均为系统拟作。','',
 ...books.filter(b=>used[b.code]).map(b=>'- '+primary(b)+'　'+used[b.code]),'',
 '## 六十种典籍的采用范围','',
 '“取法”指与计算或取象相联系的部分。“辨义”说明解读边界。“对读”“版本”“旁参”“文体”均不单独决定结论。下列说明是本站编者的取舍，不是原文引句。影印、目录及题署只按实际核对范围使用，未逐卷校勘。',''
];
for(const s of schools){
  out.push('### '+pad(s.rank)+'　'+s.name,'',s.intro,'');
  for(const b of s.books){
    const e=E.book(b.code);
    out.push('**'+pad(b.rank)+'　《'+b.title+'》**　'+b.credit,'',b.note,'',
      '**'+e.role+'**　'+e.decision,'',
      (used[b.code]?'四柱所据 · '+used[b.code]:s.rank<=10&&b.rank<=3?'本门书目':'延伸阅读')+'　'+e.links.map(link).join('　'),'');
  }
}
fs.writeFileSync(path.join(__dirname,'典籍排行.md'),out.join('\n'));
