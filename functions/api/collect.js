import {normalizeSubmission} from '../../backend/model.js';
import {ORIGINS,json,limitedJSON} from '../../backend/http.js';
export async function onRequest({request,env}){
 const origin=request.headers.get('Origin'),site=ORIGINS[origin];
 if(request.method!=='POST')return json({error:'Method not allowed'},405);
 if(!site)return json({error:'Origin not allowed'},403);
 const cors={'Access-Control-Allow-Origin':origin,'Vary':'Origin'};
 let record;
 try{record=normalizeSubmission(await limitedJSON(request),site);}catch(e){return json({error:e instanceof RangeError?'Body too large':'Invalid submission'},e instanceof RangeError?413:400,cors);}
 if(!env.MYSTICS_DB)return json({error:'Statistics temporarily unavailable'},503,cors);
 try{
 const r=record,answers=JSON.stringify([...r.answers].map(v=>v==='-'?null:/^[0-4]$/.test(v)?+v:v));
 await env.MYSTICS_DB.prepare('INSERT OR IGNORE INTO submissions (id,visitor,version,mode,site,answers,result,score,is_test) VALUES (?,?,?,?,?,?,?,?,?)').bind(r.id,r.visitor,r.version,r.mode,r.site,answers,r.result,r.score,r.is_test).run();
 return json({accepted:true},200,cors);
 }catch{return json({error:'Statistics temporarily unavailable'},503,cors);}
}
