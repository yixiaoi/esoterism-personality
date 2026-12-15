import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSubmission, aggregate, schema, expectedKeys } from '../backend/model.js';
const uuid = '12345678-1234-4234-8234-123456789abc';
const payload = (mode=1,value=1) => ({id:uuid,visitor:uuid,version:schema.version,mode,answers:Object.fromEntries(expectedKeys(mode).map(k=>[k,value]))});
test('valid short/full answer sets become stable compact strings and server scores',()=>{
 for(const mode of [1,2]) {const r=normalizeSubmission(payload(mode),'github');assert.equal(r.answers.length,72);assert.equal(r.answers.replace(/-/g,'').length,mode*36);assert.ok(schema.people.some(p=>p.id===r.result));assert.ok(r.score>=1&&r.score<=99);assert.equal(r.site,'github');}
});
test('rejects incomplete, extra, unsupported answers, modes, versions and invalid IDs',()=>{
 const bad=[{...payload(),mode:3},{...payload(),version:'old'},{...payload(),id:'bad'}];
 const missing=payload();delete missing.answers[expectedKeys(1)[0]];bad.push(missing);
 bad.push({...payload(),answers:{...payload().answers,extra:1}});
 const out=payload();out.answers[expectedKeys(1)[0]]=3;bad.push(out);
 for(const p of bad)assert.throws(()=>normalizeSubmission(p,'cloudflare'));
});
test('skipped answers count as completed, with no fabricated match',()=>{
 const r=normalizeSubmission(payload(2,'u'),'cloudflare');assert.equal(r.result,null);assert.equal(r.score,null);assert.equal(r.answers,'u'.repeat(72));
});
test('distributions count skips and distinguish short question omissions',()=>{
 const a=normalizeSubmission(payload(1,-2),'github'),b=normalizeSubmission(payload(2,'x'),'cloudflare');
 const s=aggregate([a,b]);assert.equal(s.completed,2);assert.equal(s.browsers,1);assert.equal(s.noResult,1);
 const first=s.questions.find(q=>q.id===expectedKeys(1)[0]);assert.equal(first.counts['-2'],1);assert.equal(first.counts.x,1);
 assert.equal(s.questions.reduce((n,q)=>n+q.total,0),108);
});
