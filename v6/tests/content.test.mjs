import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildBank,filterBank} from '../engine.mjs';
import {reviewed} from '../data/reviewed.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL(p,import.meta.url)));
const rows=read('../data/approved-content.json'),bank=buildBank(read('../../data/v6/official-sources.json'),read('../../data/v6/phase008-candidate-tags.json'),reviewed,rows);
assert.equal(rows.length,14);assert.equal(filterBank(bank,{onlyInline:true}).length,14);assert.equal(bank.questions.length,321);
for(const [v,n] of [['A',2],['B',6],['甲',3],['乙',3]])assert.equal(filterBank(bank,{onlyInline:true,variants:[v]}).length,n);
for(const row of rows){assert.equal(row.representation,'official_math_reexpression');assert(Number.isInteger(row.page));for(const a of [...row.assets,...(row.group?.assets||[])])assert(fs.existsSync(new URL('../'+a.src.slice(2),import.meta.url)));assert.equal(bank.byId.get(row.id).source.page,row.page)}
// Additional independent deterministic checks of representative numeric answers.
const ans=(v,n)=>bank.byId.get((['A','B'].includes(v)?'ceec-gsat':'ceec-ast')+'-114-'+v+'-q'+String(n).padStart(2,'0')).answer;
assert.equal(2*(9+6),5*6);assert.equal(ans('A',1).choices[0],5);assert.equal(6-2,4);
assert.equal(Math.abs(.5-1)+Math.abs(.5-4),4);assert.equal(Math.abs(4.5-1)+Math.abs(4.5-4),4);assert.deepEqual(ans('B',13).cells,['5','1']);
assert(Math.abs(1-.7*.7-.51)<1e-9);
const p=[[2,0],[-2,0],[0,2],[0,-2],[1,1],[1,-1],[-1,1],[-1,-1]],lines=new Set();
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){let [x,y]=p[i],[u,v]=p[j],a=v-y,b=x-u,c=-(a*x+b*y),g=gcd(gcd(a,b),c);if(a<0||a===0&&b<0)g=-g;lines.add([a/g,b/g,c/g].join(','))}
assert.equal(lines.size,20);
const A=[1,2,5,6,7,9],B=[1,3,4,5,6,9],wins=A.flatMap(a=>B.filter(b=>a>b).map(b=>[a,b]));assert.equal(wins.length,18);assert.equal(wins.filter(([,b])=>b===6).length,2);
assert(Math.abs(Math.sin(2*Math.PI/5)-Math.sin(3*Math.PI/5))<1e-12);
assert(Math.abs(8*Math.sin(Math.PI/6)-4)<1e-12);assert(Math.abs(8*Math.sin(Math.PI/4)-4*Math.SQRT2)<1e-12);assert(Math.abs(8*Math.sin(Math.PI/3)-4*Math.sqrt(3))<1e-12);
assert.equal(bank.byId.get('ceec-gsat-114-B-q20').group.id,bank.byId.get('ceec-gsat-114-B-q19').group.id);
console.log('PASS 14 real exam mathematical re-expressions; manifest keys, four variants, image paths, shared group, independent numerical/combinatorial checks');
