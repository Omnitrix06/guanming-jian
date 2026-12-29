const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{gzipSync}=require('node:zlib');
const read=name=>fs.readFileSync(path.join(__dirname,'../docs',name));
const gz=name=>gzipSync(read(name)).length;
test('首页、单门和会判的压缩体积控制在预算内',()=>{
 // Estimates for one painting and one title font. Run check-traffic.cjs for transfer measurements.
 const home=gz('index.html');
 const title=Math.max(...[0,1,2,3,4].map(k=>read('assets/title'+k+'.woff2').length));
 const view=Math.max(...['songhe','qinglv'].map(k=>read('assets/'+k+'-view.webp').length));
 const single=home+gz('library.js')+gz('kernel.js')+gz('calendar.js')+title+view;
 const joint=single+gz('assets/astronomy.js')+gz('assets/ren.js');
 assert(home<62000,'home '+home);
 assert(single<250000,'single '+single);
 assert(joint<306000,'joint '+joint);
});
test('预览图和存图原件分离，精简库不会带入整套旧历法',()=>{
 const html=read('index.html').toString();
 for(const name of ['songhe','qinglv']){
  const src='assets/'+name;
  assert(html.replace(/\?v=\d+/g,'').includes('data-src="'+src+'-view.webp" data-full="'+src+'.webp"'));
  assert(read(src+'-view.webp').length<read(src+'.webp').length/3);
 }
 assert(html.includes(read('assets/dusk-view.webp').toString('base64')));
 assert(!html.includes(read('assets/dusk.webp').toString('base64')));
 assert(gz('calendar.js')<35000);
 assert(gz('assets/ren.js')<6500);
 assert.doesNotMatch(html,/assets\/(?:lunar|liuren)\b/);
});
