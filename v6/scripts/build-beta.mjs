// Deliberately fails closed until representative audited authentic questions are present.
// Outputs only V6 runtime + data; never includes V5, Supabase, tests, or research drafts.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildBank} from '../engine.mjs';
import {reviewed} from '../data/reviewed.mjs';
const root=fileURLToPath(new URL('../../',import.meta.url));
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const approved=read('v6/data/approved-content.json');
const bank=buildBank(read('data/v6/official-sources.json'),read('data/v6/phase008-candidate-tags.json'),reviewed,approved);
const inline=bank.questions.filter(q=>q.contentMode==='inline_verified');
const missing=[];
if(inline.length<8)missing.push('至少8道權利、內容及分類皆核對的真實原題數學題面');
for(const variant of ['A','B','甲','乙'])if(!inline.some(q=>q.variant===variant))missing.push('數學'+variant+'完整數學題面');
for(const type of ['single','multiple'])if(!inline.some(q=>q.choiceMode===type))missing.push(type+'選擇題');
for(const kind of ['cells','manual'])if(!inline.some(q=>q.answer.kind===kind))missing.push(kind+'題型');
if(!inline.some(q=>q.assets?.length||q.group?.assets?.length))missing.push('具已授權圖資的題目');
if(!inline.some(q=>q.group))missing.push('已審核題組');
if(missing.length){console.error('BETA BLOCKED: '+inline.length+' complete approved questions; missing: '+missing.join('；'));process.exit(1)}
const out=path.join(root,'v6-dist');
// Keep output generation safe; only remove previously generated V6 staging directory.
fs.rmSync(out,{recursive:true,force:true});
const copy=p=>{const dst=path.join(out,p);fs.mkdirSync(path.dirname(dst),{recursive:true});fs.copyFileSync(path.join(root,p),dst)};
for(const file of ['index.html','style.css','app.mjs','engine.mjs','sw.js','manifest.webmanifest','icon.svg','version.json','data/reviewed.mjs','data/approved-content.json'])copy('v6/'+file);
for(const file of ['official-sources.json','phase008-candidate-tags.json'])copy('data/v6/'+file);
for(const q of inline)for(const a of [...q.assets,...(q.group?.assets||[])])copy('v6/'+a.src.slice(2));
fs.writeFileSync(path.join(out,'index.html'),'<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0; url=/v6/"><title>高中學習研習院 Beta</title><a href="/v6/">進入 Beta</a></html>');
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nDisallow: /\n');
fs.writeFileSync(path.join(out,'_headers'),'/*\n  X-Robots-Tag: noindex, nofollow\n');
console.log('V6 isolated artifact ready; browser acceptance and manual publishing decision still required:',out);
