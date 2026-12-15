import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {webcrypto} from 'node:crypto';
import {SQLiteBinding} from './sqlite.mjs';
import {onRequest as collect} from '../functions/api/collect.js';
import {onRequest as stats} from '../functions/api/stats.js';
import {schema,expectedKeys} from '../backend/model.js';
globalThis.crypto ||= webcrypto;
const dir=mkdtempSync(join(tmpdir(),'mystics-test-'));const db=new SQLiteBinding(join(dir,'test.db'));
for(const sql of readFileSync(new URL('../backend/schema.sql',import.meta.url),'utf8').split(';').filter(s=>s.trim()))await db.prepare(sql).run();
const env={MYSTICS_DB:db,ADMIN_PASSWORD:'test-only-password-over-24-characters'};
const id='12345678-1234-4234-8234-123456789abc';
const payload={id,visitor:id,version:schema.version,mode:1,answers:Object.fromEntries(expectedKeys(1).map(k=>[k,1]))};
const req=(body=payload,origin='https://yixiaoi.github.io')=>new Request('https://esoterism-personality.pages.dev/api/collect',{method:'POST',headers:{Origin:origin,'Content-Type':'text/plain'},body:JSON.stringify(body)});
const auth={'Authorization':'Bearer '+env.ADMIN_PASSWORD};
test('collection stores once, recalculates result and allows production origins',async()=>{
 for(let i=0;i<2;i++){const r=await collect({request:req(),env});assert.equal(r.status,200);assert.equal(r.headers.get('Access-Control-Allow-Origin'),'https://yixiaoi.github.io');}
 const row=await db.prepare('SELECT * FROM submissions').first();assert.equal(row.site,'github');assert.ok(row.result);assert.equal((await db.prepare('SELECT COUNT(*) n FROM submissions').first()).n,1);
});
test('blocks unwanted origins, incomplete payload, oversized payload and wrong methods',async()=>{
 assert.equal((await collect({request:req(payload,'https://evil.example'),env})).status,403);
 assert.equal((await collect({request:req({...payload,answers:{}}),env})).status,400);
 assert.equal((await collect({request:req({junk:'x'.repeat(5000)}),env})).status,413);
 assert.equal((await collect({request:new Request('https://example/api/collect'),env})).status,405);
});
test('missing binding and database failure return retryable error without details',async()=>{
 assert.equal((await collect({request:req(),env:{}})).status,503);
 const r=await collect({request:req(),env:{MYSTICS_DB:{prepare(){throw new Error('SECRET ERROR')}}}});assert.equal(r.status,503);assert.ok(!(await r.text()).includes('SECRET'));
});
test('statistics require password and return exact per-question/people/site counts',async()=>{
 assert.equal((await stats({request:new Request('https://example/api/stats'),env})).status,401);
 const r=await stats({request:new Request('https://example/api/stats',{headers:auth}),env});assert.equal(r.status,200);assert.equal(r.headers.get('Cache-Control'),'no-store');
 const s=await r.json();assert.equal(s.completed,1);assert.equal(s.browsers,1);assert.equal(s.questions.reduce((n,q)=>n+q.total,0),36);assert.equal(s.results.reduce((n,r)=>n+r.count,0),1);
 const empty=await stats({request:new Request('https://example/api/stats?site=cloudflare',{headers:auth}),env});assert.equal((await empty.json()).completed,0);
});
test('invalid date/mode/hostile filter rejected; no SQL injection',async()=>{
 for(const query of ['mode=3','from=2026-99-99','site=x%27%20OR%201%3D1--','from=2026-12-30&to=2026-12-01'])assert.equal((await stats({request:new Request('https://example/api/stats?'+query,{headers:auth}),env})).status,400);
});
test.after(()=>rmSync(dir,{recursive:true,force:true}));
