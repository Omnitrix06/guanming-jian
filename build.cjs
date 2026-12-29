// node build.cjs [观命笺.html]  在相同的源文件上生成低流量首屏与可选的离线版。
const fs=require('node:fs'),path=require('node:path');
const web=path.join(__dirname,'docs');
const file=f=>path.join(web,f);
const read=f=>fs.readFileSync(file(f),'utf8');
const data=(f,mime)=>'data:'+mime+';base64,'+fs.readFileSync(file(f)).toString('base64');
const write=(f,s)=>fs.writeFileSync(file(f),s.trim()+'\n');
const join=files=>files.map(f=>read(f).trim()).join('\n;\n');
const script=code=>'<script>\n'+code.replace(/<\/script/gi,'<\\/script')+'\n</script>';
const methods=require(file('arts.js')).methods.map(({id,rank,name,tip,coins,ask,optional})=>({id,rank,name,tip,coins,ask,optional}));
const {topics,branches}=require(file('engine.js'));
const config='window.MingStart='+JSON.stringify({topics,branches,methods})+';';
const license=['lunar-LICENSE.txt','font-OFL.txt','pixel-OFL.txt','astronomy-LICENSE.txt','liuren-LICENSE.txt'].map(n=>read('assets/'+n)).join('\n\n');
write('license.js','window.MingLicense = '+JSON.stringify(license)+';');
write('library.js',join(['catalog.js','evidence.js','shelf.js']));
write('kernel.js',join(['assets/lunar.js','verses.js','engine.js','gloss.js','arts.js','ink.js','yi-notes.js','insights.js','focus.js','occasion.js','reading.js','story.js','review.js','inquiry.js','studio.js']));
function page(offline){
 const scripts=offline?['library.js','assets/astronomy.js','assets/liuren.js','kernel.js','license.js']:[];
 const styles=f=>read(f).replace(/(assets\/[\w-]+\.woff2)(?:\?v=\d+)?/g,(src,font)=>
  offline||font.endsWith('mini.woff2')?data(font,'font/woff2'):src);
 return read('entry.html')
  .replace(/<link rel="stylesheet" href="([\w-]+\.css)(?:\?[^"]*)?">/g,(_,f)=>'<style>'+styles(f)+'</style>')
  .replaceAll('assets/seal.svg',data('assets/seal.svg','image/svg+xml'))
  .replace(/assets\/(\w+)\.webp/g,(f,name)=>offline||name==='dusk'?data(f,'image/webp'):f)
  .replace('<!--boot-->',()=>[script(config),...scripts.concat('pixel.js','stall.js','app.js').map(f=>script(read(f)))].join('\n'));
}
write('index.html',page(false));
if(process.argv[2])fs.writeFileSync(process.argv[2],page(true));
