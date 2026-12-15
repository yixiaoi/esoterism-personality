import {json,authorized,filters} from '../../backend/http.js';
export async function onRequest({request,env}){
 if(request.method!=='GET')return json({error:'Method not allowed'},405);
 if(!await authorized(request,env))return json({error:'Authentication required'},401);
 let f,cursor,snapshot;
 try{f=filters(request.url);cursor=new URL(request.url).searchParams.get('cursor');if(cursor&&!/^[0-9a-f-]{36}$/.test(cursor))throw Error();const value=new URL(request.url).searchParams.get('snapshot');if(value!==null){snapshot=Number(value);if(!/^\d+$/.test(value)||!Number.isSafeInteger(snapshot))throw Error();}}catch{return json({error:'Invalid filters'},400);}
 if(!env.MYSTICS_DB)return json({error:'Database unavailable'},503);
 try{
 if(snapshot===undefined)snapshot=(await env.MYSTICS_DB.prepare(`SELECT COALESCE(MAX(rowid),0) n FROM submissions WHERE ${f.where}`).bind(...f.args).first()).n;
 const rows=(await env.MYSTICS_DB.prepare(`SELECT id,visitor,created_at,version,mode,site,answers,result,score FROM submissions WHERE ${f.where} AND rowid <= ?${cursor?' AND id > ?':''} ORDER BY id LIMIT 1000`).bind(...f.args,snapshot,...(cursor?[cursor]:[])).all()).results;
 return json({rows,snapshot,next:rows.length===1000?rows.at(-1).id:null});
 }catch{return json({error:'Export temporarily unavailable'},503);}
}
