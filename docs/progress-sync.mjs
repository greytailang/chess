import {mergeProgress} from './progress-data.mjs';

const change='training-progress-change';
const syncedKey='first-move-progress-acknowledged';

export function saveProgressValue(key,value){
 try{localStorage.setItem(key,JSON.stringify(value))}catch{}
 document.dispatchEvent(new Event(change));
}

export function startProgressSync({read,apply,status}){
 let running=false, timer, needsRead=true, acknowledged;
 try{acknowledged=localStorage.getItem(syncedKey)}catch{}

 function needsUpload(snapshot,payload=JSON.stringify(snapshot)){
  return payload!==acknowledged&&Boolean(
   snapshot.openings.length||snapshot.studies.length||snapshot.recent.length||snapshot.rating?.games
  );
 }
 async function sync(){
  clearTimeout(timer);
  if(running)return;
  const snapshot=read();
  const payload=JSON.stringify(snapshot);
  const upload=needsUpload(snapshot,payload);
  if(!upload&&!needsRead)return;
  if(!navigator.onLine){if(upload)status('离线 · 联网后同步');return}
  running=true;
  let received=false;
  try{
   const response=await fetch('/api/progress',{
    method:upload?'POST':'GET',
    headers:upload?{'Content-Type':'application/json'}:{},
    body:upload?payload:undefined,
    cache:'no-store',
    keepalive:upload&&payload.length<15000,
    signal:AbortSignal.timeout(15000)
   });
   if(!response.ok)throw Error('同步失败');
   const remote=await response.json();
   const current=read();
   const merged=mergeProgress(remote,current);
   if(JSON.stringify(current)!==JSON.stringify(merged))apply(merged);
   acknowledged=JSON.stringify(mergeProgress(remote,snapshot));
   try{localStorage.setItem(syncedKey,acknowledged)}catch{}
   needsRead=false;
   received=true;
   status('');
  }catch{
   status('暂未同步 · 点击重试');
  }finally{
   running=false;
   if(received&&needsUpload(read()))schedule();
  }
 }
 function schedule(){
  clearTimeout(timer);
  timer=setTimeout(sync,900);
 }
 document.addEventListener(change,schedule);
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&needsUpload(read()))void sync();
 });
 window.addEventListener('online',sync);
 window.addEventListener('pagehide',()=>{if(needsUpload(read()))void sync()});
 void sync();
 return sync;
}
