import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=JSON.parse(fs.readFileSync(path.join(root,'data/v6/official-sources.json'),'utf8'));
const variantId={A:'matha',B:'mathb','甲':'math-jia','乙':'math-yi'};
const cleanCell=x=>String(x).replace(/[－−]/g,'-');
const rows=[];
const samples=JSON.parse(fs.readFileSync(path.join(root,'data/v6/phase008-candidate-tags.json'),'utf8'));

for(const exam of source){
 const {year,variant,answers,question_count}=exam;
 let bank=null;
 if(variant==='A'){
  const context={window:{}};
  vm.runInNewContext(fs.readFileSync(path.join(root,`gsat-${year}-unified-bank.js`),'utf8'),context);
  bank=context.window[`GSAT_UNIFIED_BANK_${year}_MATHA`].questions;
 }
 for(let n=1;n<=question_count;n++){
  const key=answers[n];
  if(!key)throw Error('missing official key '+year+variant+n);
  const old=bank?.find(q=>q.question_number===n);
  const sample=samples.find(q=>q.year===year&&q.variant===variant&&q.question_number===n);
  let answer_status='official_key_recorded';
  if(key.kind==='manual')answer_status='manual_rubric_pending';
  else if(old||sample){
   const actual=(old||sample).answer;
   if(key.kind==='cells')answer_status=JSON.stringify(actual?.cells?.map(cleanCell))===JSON.stringify(key.cells.map(cleanCell))?(old?'matched':'sample_matched'):'mismatch';
   else {
    const indices=actual?.indices??[actual?.index];
    answer_status=JSON.stringify([...indices].sort((a,b)=>a-b))===JSON.stringify(key.choices.map(x=>x-1))?(old?'matched':'sample_matched'):'mismatch';
   }
  }
  rows.push({id:old?.id??`ceec-${variant==='A'||variant==='B'?'':'ast-'}${year}-${variantId[variant]}-${String(n).padStart(2,'0')}`,
   exam_id:exam.id,question_number:n,existing_v5:!!old,answer_status,
   question_type: key.kind==='manual'?'manual':key.kind==='cells'?'fill_blank':old?.questionType??null,
   source_page:old?.source_page??null,
   stem_review:'pending',options_review:'pending',formula_review:'pending',visual_review:'pending',rubric_review:key.kind==='manual'?'pending':'not_applicable',
   explanation_review:'pending',classification_review:'pending',
   primary_unit_candidate:old?.primary_unit??sample?.primary_unit_candidate??null,subunit_candidates:old?.secondary_concepts??sample?.subunit_candidates??[],skill_candidates:old?.skill_tags??sample?.skill_candidates??[],book:null,book_candidate:sample?.book_candidate??null,chapter:null,cross_unit_tags:[],
   official_stats:{value:null,definition:null,source:null,status:'not_verified'},
   rights_status:'pending_review',publishable:false});
 }
}
if(rows.length!==321||new Set(rows.map(r=>r.id)).size!==321)throw Error('register count or ID collision');
const counts={};for(const r of rows)counts[r.answer_status]=(counts[r.answer_status]??0)+1;
fs.writeFileSync(path.join(root,'data/v6/question-register.json'),'{\n  "schema": "v6-register-v1",\n  "counts": '+JSON.stringify(counts)+',\n  "rows": [\n'+rows.map(r=>'    '+JSON.stringify(r)).join(',\n')+'\n  ]\n}\n');
console.log(counts,rows.filter(r=>r.answer_status==='mismatch').map(r=>r.id));
