import assert from 'node:assert/strict';
import fs from 'node:fs';
const source=JSON.parse(fs.readFileSync(new URL('../data/v6/official-sources.json',import.meta.url)));
const {rows,counts}=JSON.parse(fs.readFileSync(new URL('../data/v6/question-register.json',import.meta.url)));
assert.equal(source.length,17);
assert.equal(rows.length,321);
assert.equal(new Set(rows.map(r=>r.id)).size,321);
for(const e of source){
 assert.equal(Object.keys(e.answers).length,e.question_count);
 for(const field of ['paper_url','answer_url','rubric_url'])assert.equal(new URL(e[field]).hostname,'www.ceec.edu.tw');
 assert.equal(rows.filter(r=>r.exam_id===e.id).length,e.question_count);
}
assert.equal(rows.filter(r=>r.existing_v5).length,100);
assert.equal(counts.matched,90);
assert.equal(counts.sample_matched,9);
assert.equal(counts.manual_rubric_pending,53);
assert(!rows.some(r=>r.publishable||r.classification_review==='verified'));
assert(!rows.some(r=>r.official_stats.value!==null));
assert.equal(rows.filter(r=>r.book_candidate).length,10);
assert(!rows.some(r=>r.answer_status==='mismatch'));
console.log('V6 register PASS: 17 exams, 321 IDs, 90 existing + 9 sample objective matches, 53 manual pending');
