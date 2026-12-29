/* Run only when the source WebP assets change. Always export cards with
   the original painting, and embed the originals in the offline file. */
const sharp=require('sharp'),path=require('node:path');
const dir=path.join(__dirname,'../docs/assets');
async function main(){
 for(const [name,width,q] of [['dusk',320,48],['qinglv',800,47],['songhe',800,48]]){
   const image=sharp(path.join(dir,name+'.webp'));
   const result=await image.resize({width,withoutEnlargement:true})
    .webp({effort:6,quality:q}).toFile(path.join(dir,name+'-view.webp'));
   console.log(name,result.width,result.height,result.size);
 }
}
main().catch(err=>{console.error(err);process.exitCode=1});
