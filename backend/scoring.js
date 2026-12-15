// Original scoring © umi; extracted unchanged from the supplied public website.
const CW={h:1,m:.7,l:.4};
function umiFit(D,ans){const out={};for(const a of D.A){const obs=[];a.s.forEach((s,k)=>{const v=ans[a.id+k];if(typeof v==='number')obs.push([s[0],v])});
 const skip=a.s.filter((s,k)=>ans[a.id+k]==='x').length;if(!obs.length){out[a.id]={x:null,n:0,skip};continue}
 let bx=50,be=1e9;for(let x=0;x<=100;x++){let e=.3*((x-50)/25)**2;for(const[t,v]of obs)e+=(v-(2-Math.abs(x-t)/25))**2;if(e<be-1e-9){be=e;bx=x}}
 out[a.id]={x:bx,n:obs.length,skip}}return out}
/* 有人爱选“完全”，有人爱选“比较”。匹配前先把这种习惯拉平一部分，只影响匹配，不改显示的位置。 */
function umiMatch(D,pos){let t=0,c=0;for(const k in pos)if(pos[k].x!=null){t+=Math.abs(pos[k].x-50);c++}const st=c>3?Math.max(.55,Math.min(1.8,(26/Math.max(6,t/c))**.5)):1;return D.P.map(p=>{let s=0,v=0,n=0;const ax=[];for(const k in p.po){const u=pos[k];if(!u||u.x===null)continue;const[q,c,ce]=p.po[k],w=CW[c]*(ce?2:1),d=Math.abs(u.x-q),e=Math.abs(Math.max(0,Math.min(100,50+(u.x-50)*st))-q),m=(q*q+(100-q)**2)/200,m2=(q**3+(100-q)**3)/300;s+=w*(m-e);v+=w*w*(m2-m*m+60);n++;ax.push([k,d,w])}
 const f=Math.min(1,n/6),z=(v?s/Math.sqrt(v):0)+(p.b||0);return{p,z:z*f,n,pct:Math.max(1,Math.min(99,Math.round(50+14*z*f))),ax}}).sort((a,b)=>b.z-a.z)}


export {umiFit,umiMatch};
