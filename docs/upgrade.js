/* Online builds only. A link's v is a cache key, never a request for a historical build. */
window.MingStart.ready=(async()=>{
 const here=new URL(location.href);
 if(!/^https?:$/.test(here.protocol))return true;
 const current=window.MingStart.version;
 const requested=here.searchParams.get('v');
 if(requested!==String(current)||here.searchParams.getAll('v').length>1){
   here.searchParams.set('v',current);
   history.replaceState(history.state,'',here);
 }
 // Wait for the navigation timing entry before deciding whether there was a network transfer.
 if(document.readyState==='loading')await new Promise(done=>addEventListener('DOMContentLoaded',done,{once:true}));
 const nav=performance.getEntriesByType('navigation')[0];
 if(nav?.transferSize>0&&nav.deliveryType!=='cache')return true;
 // A cached document may predate a release. Never interrupt an edit or follow a remote URL.
 const controller=new AbortController();
 const cancel=()=>controller.abort();
 const events=['input','pointerdown','keydown','hashchange','pagehide'];
 for(const name of events)addEventListener(name,cancel,true);
 const timer=setTimeout(cancel,2500);
 try{
   const response=await fetch('latest.txt',{cache:'no-store',redirect:'error',credentials:'omit',
    referrerPolicy:'no-referrer',signal:controller.signal});
   if(!response.ok)return true;
   const next=(await response.text()).trim();
   if(controller.signal.aborted||!/^[1-9]\d{0,8}$/.test(next)||Number(next)<=current||next===requested)return true;
   const target=new URL(location.href);
   target.searchParams.set('v',next);
   location.replace(target.href);
   return false;
 }finally{
   clearTimeout(timer);
   for(const name of events)removeEventListener(name,cancel,true);
 }
})().catch(()=>true);
