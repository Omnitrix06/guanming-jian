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
// Change only latest.txt for a new release. Unchanged assets keep their cache entries.
const version=read('latest.txt').trim();
if(!/^[1-9]\d{0,8}$/.test(version))throw new Error('Invalid release number in docs/latest.txt');
const {createHash}=require('node:crypto');
const asset=f=>f+'?v='+createHash('sha256').update(fs.readFileSync(file(f))).digest().readUIntBE(0,6);
const license=['lunar-LICENSE.txt','font-OFL.txt','astronomy-LICENSE.txt','liuren-LICENSE.txt'].map(n=>read('assets/'+n)).join('\n\n');
write('license.js','window.MingLicense = '+JSON.stringify(license)+';');
const {transformSync}=require('esbuild');
const {calendar,sixRen}=require('./scripts/compact-libs.cjs');
const compact=(code,loader='js')=>transformSync(code,{loader,target:'es2020',charset:'utf8',minify:true,legalComments:'none'}).code.trim();
const css=f=>compact(read(f),'css');
const lateStyles=[['detailsStyle','details.css'],['occasionStyle','occasion.css']].map(([id,name])=>
 'if(typeof document!=="undefined")document.getElementById("'+id+'").textContent='+JSON.stringify(css(name))+';').join('\n');
write('library.js',compact(join(['catalog.js','evidence.js','shelf.js','studio.js'])+'\n;\n'+lateStyles));
const ren='/*! liuren-ts-lib 3.1.0, Coaixy, Apache-2.0. Modified for supplied dates and required tables only. See liuren-LICENSE.txt. */\n'+compact(sixRen());
write('assets/ren.js',ren);
const lunar='/*! lunar-javascript 1.7.9, MIT, Copyright (c) 2018 6tail. Simplified Chinese subset. See assets/lunar-LICENSE.txt. */\n';
const engine=join(['verses.js','engine.js','gloss.js','arts.js','quatrains.js','yi-notes.js','insights.js','focus.js','occasion.js','review.js','inquiry.js','paper.js']);
write('calendar.js',lunar+compact(calendar()+'\n;\n'+read('dates.js')));
write('kernel.js',compact(engine));
const start=compact(join(['pixel.js','stall.js','app.js']));
function page(offline){
 const files=['library.js','calendar.js','assets/astronomy.js','assets/ren.js','kernel.js','license.js'];
 const scripts=offline?files:[];
 const urls=offline?{}:Object.fromEntries(files.map(f=>[f.slice(0,-3),asset(f)]));
 const config='window.MingStart='+JSON.stringify({topics,branches,methods,version:Number(version),urls})+';'+
   (offline?'':compact(read('upgrade.js')));
 const styles=f=>css(f).replace(/(assets\/[\w-]+\.woff2)(?:\?v=\d+)?/g,(src,font)=>
  offline||font.endsWith('inscription.woff2')?data(font,'font/woff2'):asset(font));
 return read('entry.html')
  .replace(/<link rel="stylesheet" href="([\w-]+\.css)(?:\?[^"]*)?">/g,(_,f)=>'<style>'+styles(f)+'</style>')
  .replaceAll('assets/seal.svg',data('assets/seal.svg','image/svg+xml'))
  .replace('assets/dusk.webp',data(offline?'assets/dusk.webp':'assets/dusk-view.webp','image/webp'))
  .replace(/data-src="(assets\/(\w+)\.webp)"/g,(_,f,name)=>offline?
    'data-src="'+data(f,'image/webp')+'"':'data-src="'+asset('assets/'+name+'-view.webp')+'" data-full="'+asset(f)+'"')
  .replace('<!--boot-->',()=>[script(config),...scripts.map(f=>script(read(f))),script(start)].join('\n'));
}
write('index.html',page(false));
if(process.argv[2])fs.writeFileSync(process.argv[2],page(true));
