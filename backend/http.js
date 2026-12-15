import {schema} from './model.js';
export const ORIGINS={'https://yixiaoi.github.io':'github','https://esoterism-personality.pages.dev':'cloudflare'};
export const json=(body,status=200,headers={})=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}});
export async function authorized(request,env){
 const secret=env.ADMIN_PASSWORD;
 if(typeof secret!=='string'||secret.length<24)return false;
 const token=request.headers.get('Authorization')||'';
 const digest=async text=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)));
 const [a,b]=await Promise.all([digest(token),digest('Bearer '+secret)]);
 let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];return diff===0;
}
export function filters(url){
 const u=new URL(url),p=u.searchParams,where=['version = ?','is_test = ?'],args=[schema.version,p.get('test')==='1'?1:0];
 if(p.has('test')&&!['0','1'].includes(p.get('test')))throw new Error('Invalid test filter');
 if(p.has('version')&&p.get('version')!==schema.version)throw new Error('Invalid version');
 for(const name of ['from','to'])if(p.get(name)){
  const value=p.get(name);if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(Date.parse(value))||new Date(value).toISOString().slice(0,10)!==value)throw new Error('Invalid date');
  where.push(`created_at ${name==='from'?'>=':'<'} ?`);args.push(Date.parse(value)/1000+(name==='to'?86400:0));
 }
 if(p.get('from')&&p.get('to')&&p.get('from')>p.get('to'))throw new Error('Invalid range');
 if(p.get('site')){if(!['github','cloudflare'].includes(p.get('site')))throw new Error('Invalid site');where.push('site = ?');args.push(p.get('site'));}
 if(p.get('mode')){if(!['1','2'].includes(p.get('mode')))throw new Error('Invalid mode');where.push('mode = ?');args.push(+p.get('mode'));}
 return {where:where.join(' AND '),args};
}
export async function limitedJSON(request,limit=4096){
 const reader=request.body?.getReader();if(!reader)throw new Error('Invalid body');
 const chunks=[];let size=0;
 for(;;){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>limit){await reader.cancel();throw new RangeError('Body too large');}chunks.push(value);}
 const bytes=new Uint8Array(size);let at=0;for(const c of chunks){bytes.set(c,at);at+=c.length;}
 return JSON.parse(new TextDecoder().decode(bytes));
}
