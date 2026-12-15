/* Anonymous completion statistics. No names, IP addresses or fingerprints are collected. */
(()=>{
 const endpoint='https://esoterism-personality.pages.dev/api/collect',version='2026-12-15',queueKey='umi_stats_queue_v1',visitorKey='umi_stats_visitor_v1',ackKey='umi_stats_ack_v1';
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
 const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));}catch{}};
 let visitor=read(visitorKey,null),pending=read(queueKey,[]),acks=read(ackKey,[]),busy=false;
 if(!Array.isArray(pending))pending=[];if(!Array.isArray(acks))acks=[];
 try{if(typeof visitor!=='string'){visitor=crypto.randomUUID();write(visitorKey,visitor);}}catch{}
 async function flush(){
  if(busy||!pending.length)return;busy=true;
  try{while(pending.length){
   const item=pending[0];
   const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),8000);let response;
   try{response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(item),credentials:'omit',keepalive:true,signal:abort.signal});}catch{break;}finally{clearTimeout(timer);}
   if(response.ok||response.status===400||response.status===413){pending=pending.filter(p=>p.id!==item.id);acks=[...acks.slice(-99),item.id];write(queueKey,pending);write(ackKey,acks);}else break;
  }}catch{}finally{busy=false;}
 }
 window.MysticsStats={
  newAttempt(){try{return {statsId:crypto.randomUUID(),statsVisitor:visitor,statsTest:new URLSearchParams(location.search||'').get('qa')==='1'};}catch{return {}; }},
  report(state){try{
   if(!state?.done||!state.statsId||!state.statsVisitor||acks.includes(state.statsId)||pending.some(p=>p.id===state.statsId))return;
   pending=[...pending.slice(-9),{id:state.statsId,visitor:state.statsVisitor,version,mode:state.lv,answers:state.ans,test:!!state.statsTest}];write(queueKey,pending);void flush();
  }catch{}}
 };
 addEventListener('online',()=>void flush());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')void flush();});void flush();
})();
