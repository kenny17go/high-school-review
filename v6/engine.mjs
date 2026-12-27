const letters={A:'學測數學A',B:'學測數學B','甲':'分科數學甲','乙':'分科數學乙'};
export const variants=Object.keys(letters);
export const nameOf=v=>letters[v]||v;
const canon=v=>String(v).normalize('NFKC').replace(/[−－–]/g,'-').replace(/[＋]/g,'+').trim();
export const storageKey='high-school-review:v6:progress:1';
export const uid=(exam,n)=>exam.id+'-q'+String(n).padStart(2,'0');
const validURL=url=>{try{let u=new URL(url);return u.protocol==='https:'&&u.hostname==='www.ceec.edu.tw'}catch{return false}};
export function matches(key,attempt){
 if(key.kind==='manual')return null;
 if(key.kind==='choices'){
  if(!Array.isArray(attempt)||attempt.some(x=>!Number.isInteger(x)||x<1||x>5)||new Set(attempt).size!==attempt.length)return false;
  return JSON.stringify([...attempt].sort((a,b)=>a-b))===JSON.stringify([...key.choices].sort((a,b)=>a-b));
 }
 return Array.isArray(attempt)&&attempt.length===key.cells.length&&key.cells.every((v,i)=>Object.hasOwn(attempt,i)&&canon(v)===canon(attempt[i]));
}
const evidence=x=>typeof x==='string'&&x.trim().length>0;
const rights=x=>['owned','explicit_permission','public_domain','licensed'].includes(x?.status)&&evidence(x?.evidence);
const verified=x=>x?.status==='verified'&&evidence(x?.reviewer)&&evidence(x?.evidence);
const safeAsset=x=>typeof x?.src==='string'&&/^\.\/assets\/[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp|svg)$/.test(x.src)&&evidence(x.alt)&&rights(x.rights);
export function validateApprovedContent(q,item){
 if(!item||!rights(item.rights)||!verified(item.audit)||!evidence(item.prompt)||!verified(item.classification)||!evidence(item.classification.book)||!evidence(item.classification.chapter)||!Array.isArray(item.classification.units)||!item.classification.units.length||!item.classification.units.every(evidence))throw Error('Content rights or review incomplete: '+q.id);
 if(q.answer.kind==='manual'){if(item.answer?.kind!=='manual'||!verified(item.rubricReview))throw Error('Manual rubric unverified: '+q.id)}
 else if(item.answer?.kind!==q.answer.kind||!matches(q.answer,item.answer.choices??item.answer.cells))throw Error('Official key mismatch: '+q.id);
 if(q.answer.kind==='choices'&&(!Array.isArray(item.options)||item.options.length!==5||!item.options.every(evidence)||!['single','multiple'].includes(item.choiceMode)||item.choiceMode==='single'&&q.answer.choices.length!==1))throw Error('Invalid options: '+q.id);
 if(!Array.isArray(item.assets)||!item.assets.every(safeAsset))throw Error('Invalid asset: '+q.id);
 if(item.group&&(!evidence(item.group.id)||!evidence(item.group.prompt)||!rights(item.group.rights)||!verified(item.group.audit)||!Array.isArray(item.group.assets)||!item.group.assets.every(safeAsset)))throw Error('Group review incomplete: '+q.id);
 const e=item.explanation;
 if(!e||!rights(e.rights)||!verified(e.audit)||!evidence(e.concept)||!evidence(e.hint)||!Array.isArray(e.steps)||!e.steps.length||!e.steps.every(evidence)||!evidence(e.mistake))throw Error('Explanation review incomplete: '+q.id);
 return {...q,contentMode:'inline_verified',representation:item.representation??'unmarked',source:{...q.source,page:item.page??q.source.page},rights:item.rights,prompt:item.prompt,options:item.options??null,choiceMode:item.choiceMode??null,assets:item.assets,group:item.group??null,tags:{...item.classification,status:'verified'},explanation:{...e,status:'verified'}};
}
export function buildBank(exams,candidates=[],reviewed=[],approved=[]){
 const all=[],lookup=new Map(),seen=new Set(),approvedMap=new Map();
 for(const item of approved){if(approvedMap.has(item.id))throw Error('Duplicate approved content');approvedMap.set(item.id,item)}
 for(const e of exams){
  if(seen.has(e.id)||!variants.includes(e.variant)||!Number.isInteger(e.year)||!['paper_url','answer_url','rubric_url'].every(k=>validURL(e[k])))throw Error('Invalid exam '+e.id);
  seen.add(e.id);
  if(Object.keys(e.answers).length!==e.question_count)throw Error('Incomplete key');
  for(let n=1;n<=e.question_count;n++){
   const key=e.answers[n];
   if(!key||!['choices','cells','manual'].includes(key.kind))throw Error('Invalid answer');
   if(key.kind==='choices'&&(!Array.isArray(key.choices)||!key.choices.length||!matches(key,key.choices)))throw Error('Invalid choices');
   if(key.kind==='cells'&&(!Array.isArray(key.cells)||!key.cells.length||key.cells.some(c=>!canon(c))))throw Error('Invalid cells');
   const c=candidates.find(x=>x.year===e.year&&x.variant===e.variant&&x.question_number===n);
   const r=reviewed.find(x=>x.year===e.year&&x.variant===e.variant&&x.number===n);
   if(r&&(!matches(key,r.expected)||r.explanation?.origin!=='independent_calculation'))throw Error('Solution mismatch: '+e.id+' '+n);
   let q={id:uid(e,n),examId:e.id,year:e.year,variant:e.variant,number:n,source:{paper:e.paper_url,answer:e.answer_url,rubric:e.rubric_url,page:r?.page??null},answer:key,contentMode:'official_link',rights:'reference_only',
    tags:r?{book:r.book,chapter:r.chapter,units:r.units,status:'candidate'}:c?{book:c.book_candidate,chapter:c.primary_unit_candidate,units:c.subunit_candidates,status:'candidate'}:null,
    explanation:r?.explanation??null,difficulty:null,officialStats:null};
   if(approvedMap.has(q.id)){q=validateApprovedContent(q,approvedMap.get(q.id));approvedMap.delete(q.id)}
   q=Object.freeze(q);all.push(q);lookup.set(q.id,q);
  }
 }
 if(approvedMap.size)throw Error('Unknown approved ID');
 if(all.length!==lookup.size)throw Error('Duplicate ids');
 return Object.freeze({questions:Object.freeze(all),byId:lookup,exams});
}
export function filterBank(bank,{variants:vs=[],year='',books=[],chapters=[],units=[],onlyTagged=false,onlyInline=false,onlyExplained=false,onlyWrong=false,onlyDue=false,onlyStarred=false}={},progress={},now=Date.now()){
 return bank.questions.filter(q=>(!vs.length||vs.includes(q.variant))&&(!year||q.year===Number(year))&&(!books.length||books.includes(q.tags?.book))&&(!chapters.length||chapters.includes(q.tags?.chapter))&&(!units.length||q.tags?.units?.some(x=>units.includes(x)))&&(!onlyTagged||q.tags)&&(!onlyInline||q.contentMode==='inline_verified')&&(!onlyExplained||q.explanation)&&(!onlyWrong||progress[q.id]?.last==='wrong')&&(!onlyDue||(progress[q.id]?.due!=null&&progress[q.id].due<=now))&&(!onlyStarred||progress[q.id]?.starred));
}
export function makeQuiz(questions,n,random=Math.random){
 const list=[...new Map(questions.map(q=>[q.id,q])).values()];
 for(let i=list.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 return list.slice(0,Math.max(0,Math.min(list.length,Math.floor(Number(n)||0))));
}
export function record(progress,id,result,now=Date.now()){
 if(!['correct','wrong','manual'].includes(result))throw Error('Invalid result');
 const prev=progress[id]||{},streak=result==='correct'?(prev.streak||0)+1:0;
 const days=result==='correct'?[1,3,7,14,30][Math.min(streak-1,4)]:result==='wrong'?1:null;
 return {...progress,[id]:{...prev,last:result,attempts:(prev.attempts||0)+1,correct:(prev.correct||0)+(result==='correct'?1:0),wrong:(prev.wrong||0)+(result==='wrong'?1:0),streak,due:days==null?null:now+days*86400000,updated:now}};
}
export function stats(bank,progress,now=Date.now()){
 let done=0,correct=0,wrong=0,manual=0,due=0;const groups=new Map();
 for(const q of bank.questions){let p=progress[q.id];if(!p?.last)continue;done++;if(p.last==='correct')correct++;if(p.last==='wrong')wrong++;if(p.last==='manual')manual++;if(p.due!=null&&p.due<=now)due++;
  if(q.tags&&p.last!=='manual'){let k=q.tags.chapter,v=groups.get(k)||{chapter:k,correct:0,wrong:0};v[p.last]++;groups.set(k,v)}
 }
 return {done,correct,wrong,manual,due,weakness:[...groups.values()].sort((a,b)=>b.wrong-a.wrong)};
}
export function loadProgress(storage){try{const r=JSON.parse(storage.getItem(storageKey)||'{}');return r&&typeof r==='object'&&!Array.isArray(r)?r:{}}catch{return {}}}
export function saveProgress(storage,progress){try{storage.setItem(storageKey,JSON.stringify(progress));return true}catch{return false}}
