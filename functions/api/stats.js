import {schema} from '../../backend/model.js';
import {json,authorized,filters} from '../../backend/http.js';
export async function onRequest({request,env}){
 if(request.method!=='GET')return json({error:'Method not allowed'},405);
 if(!await authorized(request,env))return json({error:'Authentication required'},401);
 let f;try{f=filters(request.url);}catch{return json({error:'Invalid filters'},400);}
 if(!env.MYSTICS_DB)return json({error:'Database unavailable'},503);
 try{
 const db=env.MYSTICS_DB,query=sql=>db.prepare(sql).bind(...f.args),w=f.where;
 const batches=await db.batch([
 query(`SELECT COUNT(*) completed, COUNT(DISTINCT visitor) browsers, SUM(result IS NULL) noResult FROM submissions WHERE ${w}`),
 query(`SELECT result,COUNT(*) count FROM submissions WHERE ${w} AND result IS NOT NULL GROUP BY result`),
 query(`SELECT mode,site,COUNT(*) count FROM submissions WHERE ${w} GROUP BY mode,site`),
 query(`SELECT date(created_at,'unixepoch') day,COUNT(*) count FROM submissions WHERE ${w} GROUP BY day ORDER BY day`),
 query(`SELECT CAST(j.key AS INTEGER) q,j.value option,COUNT(*) count FROM submissions s,json_each(s.answers) j WHERE ${w} AND j.value IS NOT NULL GROUP BY j.key,j.value`)
 ]);
 const [totals,results,groups,daily,answers]=batches.map(r=>r.results);
 const questions=schema.questions.map(q=>({...q,total:0,counts:{'-2':0,'-1':0,'0':0,'1':0,'2':0,u:0,x:0}}));
 for(const r of answers){const q=questions[r.q];if(!q)continue;const key=typeof r.option==='number'?String(r.option-2):r.option;q.counts[key]=r.count;q.total+=r.count;}
 return json({...totals[0],noResult:totals[0].noResult||0,version:schema.version,groups,daily,questions,results:schema.people.map(p=>({...p,count:results.find(r=>r.result===p.id)?.count||0})),asOf:new Date().toISOString(),timezone:'UTC'});
 }catch{return json({error:'Statistics temporarily unavailable'},503);}
}
