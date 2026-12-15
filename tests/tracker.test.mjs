import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {webcrypto} from 'node:crypto';
const code=readFileSync(new URL('../site/stats-client.js',import.meta.url),'utf8');
function harness({fail=false,blockedStorage=false}={}){
 const store=new Map(),calls=[];const ctx={crypto:webcrypto,fetch:async(url,opts)=>{calls.push({url,body:JSON.parse(opts.body)});if(fail)throw Error('offline');return {ok:true,status:200};},localStorage:{getItem:k=>{if(blockedStorage)throw Error();return store.get(k)||null;},setItem:(k,v)=>{if(blockedStorage)throw Error();store.set(k,v);}},addEventListener(){},setTimeout,clearTimeout,AbortController,URLSearchParams,console,location:{hostname:'esoterism-personality.pages.dev'},document:{addEventListener(){},visibilityState:'visible'}};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(code,ctx);return{ctx,calls,store};
}
const tick=()=>new Promise(r=>setTimeout(r,25));
test('completion sends once and never sends unfinished or legacy sessions',async()=>{
 const {ctx,calls}=harness();ctx.MysticsStats.report({done:true,lv:1,ans:{}});assert.equal(calls.length,0);
 const s={...ctx.MysticsStats.newAttempt(),done:false,lv:1,ans:{god0:2}};ctx.MysticsStats.report(s);assert.equal(calls.length,0);
 s.done=true;ctx.MysticsStats.report(s);ctx.MysticsStats.report(s);await tick();assert.equal(calls.length,1);assert.equal(calls[0].body.id,s.statsId);assert.equal(calls[0].body.answers.god0,2);
 ctx.MysticsStats.report(s);await tick();assert.equal(calls.length,1);
});
test('failed requests stay queued and do not throw into quiz',async()=>{const {ctx,calls,store}=harness({fail:true});ctx.MysticsStats.report({...ctx.MysticsStats.newAttempt(),done:true,lv:2,ans:{}});await tick();assert.equal(calls.length,1);assert.ok([...store.values()].some(v=>v.includes('"mode":2')));});
test('blocked storage does not break completion',async()=>{const {ctx,calls}=harness({blockedStorage:true});ctx.MysticsStats.report({...ctx.MysticsStats.newAttempt(),done:true,lv:1,ans:{}});await tick();assert.equal(calls.length,1);});
test('a completion queued during an active upload is sent without waiting for a page event',async()=>{
 const {ctx,calls}=harness();let finish;ctx.fetch=async(url,opts)=>{calls.push({url,body:JSON.parse(opts.body)});if(calls.length===1)await new Promise(r=>finish=r);return{ok:true,status:200};};
 ctx.MysticsStats.report({...ctx.MysticsStats.newAttempt(),done:true,lv:1,ans:{}});ctx.MysticsStats.report({...ctx.MysticsStats.newAttempt(),done:true,lv:2,ans:{}});finish();await tick();assert.equal(calls.length,2);
});
