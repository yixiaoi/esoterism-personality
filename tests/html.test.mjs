import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {execFileSync} from 'node:child_process';
test('dashboard HTML exposes all production site, mode, and QA filter options',()=>{
 const out=JSON.parse(execFileSync('python3',['-c',`from html.parser import HTMLParser
import sys,json
class Parser(HTMLParser):
 def __init__(self): super().__init__();self.current=None;self.options={}
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='select': self.current=a.get('name');self.options[self.current]=[]
  if tag=='option' and self.current:self.options[self.current].append(a.get('value'))
 def handle_endtag(self,tag):
  if tag=='select':self.current=None
p=Parser();p.feed(sys.stdin.read());print(json.dumps(p.options))`],{input:readFileSync(new URL('../site/admin.html',import.meta.url)),encoding:'utf8'}));
 assert.deepEqual(out.site,['','github','cloudflare']);assert.deepEqual(out.mode,['','1','2']);assert.deepEqual(out.test,['0','1']);
});
