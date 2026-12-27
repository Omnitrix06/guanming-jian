// node build.cjs [standalone-output.html] — no npm dependencies
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'docs',f),'utf8');
const data=(f,mime)=>'data:'+mime+';base64,'+fs.readFileSync(path.join(__dirname,'docs',f)).toString('base64');
const license=['lunar-LICENSE.txt','font-OFL.txt','astronomy-LICENSE.txt','liuren-LICENSE.txt'].map(n=>read('assets/'+n)).join('\n\n');
fs.writeFileSync(path.join(__dirname,'docs','license.js'),'window.MingLicense = '+JSON.stringify(license)+';\n');
if(process.argv[2]){
 const html=read('index.html')
 .replace(/<link rel="stylesheet" href="([\w-]+\.css)(?:\?[^"]*)?">/g,(_,f)=>
    '<style>'+read(f).replace(/assets\/brush\.woff2(?:\?v=\d+)?/g,()=>data('assets/brush.woff2','font/woff2'))+'</style>')
 .replaceAll('assets/seal.svg',data('assets/seal.svg','image/svg+xml'))
 .replace('assets/stall.png',data('assets/stall.png','image/png'))
 .replace('assets/qinglv.png',data('assets/qinglv.png','image/png'))
 .replace('assets/songhe.png',data('assets/songhe.png','image/png'))
 .replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>\n'+read(f.split("?")[0]).replace(/<\/script/gi,'<\\/script')+'\n</script>');
 fs.writeFileSync(process.argv[2],html);
}
