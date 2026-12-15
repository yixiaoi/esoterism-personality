import D from './quiz-data.js';
import schema from './schema.js';
import {umiFit,umiMatch} from './scoring.js';
export {schema};
const ORD=['rite','god','secret','soul','group','body','source','dark','orth','spirit','will','reason','matter','time','fate','act','one','rebirth'];
const axes=Object.fromEntries(D.A.map(a=>[a.id,a]));
export function expectedKeys(mode) {
 if(mode!==1&&mode!==2)throw new Error('Invalid mode');
 const keys=[];
 for(let r=0;r<mode*2;r++)ORD.forEach((id,i)=>{const g=axes[id].s.map((s,k)=>[s,k]).filter(x=>x[0][1]===(r<2?1:2));keys.push(id+g[(r+i)%2][1]);});
 return keys;
}
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export function normalizeSubmission(p,site) {
 if(!p||!uuid.test(p.id)||!uuid.test(p.visitor)||p.version!==schema.version||!['github','cloudflare'].includes(site))throw new Error('Invalid submission');
 const keys=expectedKeys(p.mode);
 if(!p.answers||typeof p.answers!=='object'||Array.isArray(p.answers)||Object.keys(p.answers).length!==keys.length)throw new Error('Incomplete answers');
 for(const k of keys)if(!Object.hasOwn(p.answers,k)||![-2,-1,0,1,2,'u','x'].includes(p.answers[k]))throw new Error('Invalid answer');
 const answers=schema.questions.map(q=>Object.hasOwn(p.answers,q.id)?(typeof p.answers[q.id]==='number'?String(p.answers[q.id]+2):p.answers[q.id]):'-').join('');
 const best=umiMatch(D,umiFit(D,p.answers))[0];
 return {is_test:p.test===true?1:0,id:p.id.toLowerCase(),visitor:p.visitor.toLowerCase(),version:schema.version,mode:p.mode,site,answers,result:best.n?best.p.id:null,score:best.n?best.pct:null};
}
export function aggregate(rows) {
 const out={version:schema.version,completed:0,browsers:0,noResult:0,modes:{1:0,2:0},sites:{github:0,cloudflare:0},daily:{},results:Object.fromEntries(schema.people.map(p=>[p.id,0])),questions:schema.questions.map(q=>({...q,total:0,counts:{'-2':0,'-1':0,'0':0,'1':0,'2':0,u:0,x:0}}))};
 const visitors=new Set();
 for(const r of rows){out.completed++;visitors.add(r.visitor);out.modes[r.mode]++;out.sites[r.site]++;if(r.result)out.results[r.result]++;else out.noResult++;
 const day=r.day||new Date((r.created_at||Date.now()/1000)*1000).toISOString().slice(0,10);out.daily[day]=(out.daily[day]||0)+1;
 [...r.answers].forEach((v,i)=>{if(v==='-')return;const q=out.questions[i],key=/^[0-4]$/.test(v)?String(+v-2):v;q.counts[key]++;q.total++;});}
 out.browsers=visitors.size;return out;
}
