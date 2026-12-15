import test from 'node:test';import assert from 'node:assert/strict';
import {csvCell,rawCSV} from '../site/admin-utils.js';
test('CSV escapes quotes/newlines and spreadsheet formula cells',()=>{assert.equal(csvCell('a,"b'), '"a,""b"');assert.equal(csvCell('=SUM(1)'), '"\'=SUM(1)"');assert.equal(csvCell('\t=1'),'"\'\t=1"');});
test('raw export aligns question IDs and leaves unasked questions empty',()=>{const text=rawCSV([{id:'one',visitor:'browser',created_at:0,version:'v',mode:1,site:'github',answers:'[0,null,"x"]',result:null,score:null}],[{id:'a'},{id:'b'},{id:'c'}]);assert.ok(text.includes('"a","b","c"'));assert.ok(text.includes('"-2","","不认同前提"'));});
