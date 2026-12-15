export function csvCell(value){let text=value==null?'':String(value);if(/^[=+\-@\t\r]/.test(text)&&!/^-[0-9]+$/.test(text))text="'"+text;return '"'+text.replace(/"/g,'""')+'"';}
export function rawCSV(rows,questions){
 const header=['答卷ID','匿名浏览器ID','接收时间UTC','版本','模式','站点','匹配学者ID','契合度',...questions.map(q=>q.id)];
 return '\uFEFF'+[header,...rows.map(r=>[r.id,r.visitor,new Date(r.created_at*1000).toISOString(),r.version,r.mode===1?'简版':'完整版',r.site,r.result,r.score,...JSON.parse(r.answers).map(v=>v===null?'':v==='u'?'不了解':v==='x'?'不认同前提':v-2)])].map(row=>row.map(csvCell).join(',')).join('\r\n');
}
