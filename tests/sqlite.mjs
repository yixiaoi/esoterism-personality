import {execFileSync} from 'node:child_process';
export class SQLiteBinding {
 constructor(path){this.path=path;}
 execute(statements){return JSON.parse(execFileSync('python3',['-c',`import sqlite3,json,sys
c=sqlite3.connect(sys.argv[1]); c.row_factory=sqlite3.Row
out=[]
with c:
 for s in json.load(sys.stdin):
  cur=c.execute(s['sql'],s.get('args',[]));out.append({'success':True,'results':[dict(x) for x in cur.fetchall()],'meta':{'changes':c.execute('SELECT changes()').fetchone()[0]}})
print(json.dumps(out))`,this.path],{input:JSON.stringify(statements),encoding:'utf8'}));}
 prepare(sql){const db=this;return {sql,args:[],bind(...args){this.args=args;return this;},async run(){return db.execute([this])[0]},async all(){return db.execute([this])[0]},async first(){return (await this.all()).results[0]||null}};}
 async batch(stmts){return this.execute(stmts);}
}
