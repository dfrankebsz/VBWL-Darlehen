import {test} from 'node:test';import assert from 'node:assert/strict';
import {createHandler,sanitize} from '../netlify/lib/server.mjs';import {MemoryStore} from './memory-store.mjs';import {blank,questions,allQuestions,archivedQuestions,earned,stats} from '../public/course.mjs';
const config={teacherCode:'Test-only-Teacher-42'};
function make(){const store=new MemoryStore(),handler=createHandler(()=>store,config);return async(action,body,cookie='',origin='https://test.example')=>{const r=await handler(new Request('https://test.example/.netlify/functions/api?action='+action,{method:body===undefined?'GET':'POST',headers:{cookie,origin,...(body===undefined?{}:{'content-type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})}),{ip:'test-ip'});return {status:r.status,data:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0]};};}
test('Registrierung, Speicherung, zweites Gerät, Versionskonflikt, Klassenverwaltung und Reset',async()=>{const req=make();const a=await req('register',{className:'bg13a',nick:'Volt',password:'safe-password-123'});assert.equal(a.status,200);assert.equal(a.data.className,'BG13A');assert.equal((await req('register',{className:'BG13A',nick:'volt',password:'other-pass-123'})).status,409);assert.equal((await req('login',{className:'BG13A',nick:'Volt',password:'not-right'})).status,401);const state=blank();const q=questions.find(q=>q.id==='c1-3');state.answers[q.id]={value:q.answer,attempted:true,status:'correct',rewarded:true};const r=await req('save',{rev:0,state},a.cookie);assert.equal(r.status,200);assert.equal(r.data.rev,1);assert.equal(earned(r.data.state),20);const b=await req('login',{className:'BG13A',nick:'Volt',password:'safe-password-123'});assert.equal(b.data.rev,1);assert.equal(b.data.state.answers[q.id].value,q.answer);assert.equal((await req('save',{rev:0,state},a.cookie)).status,409);assert.equal((await req('roster',{},a.cookie)).status,403);const t=await req('teacherLogin',{className:'bg13a',code:config.teacherCode});const t2=await req('teacherLogin',{className:'bg13b',code:config.teacherCode});assert.equal(t.status,200);const ro=await req('roster',{},t.cookie);assert.equal(ro.data.rows.length,1);assert.equal(ro.data.rows[0].done,1);const key=ro.data.rows[0].key;assert.equal((await req('inspect',{key},t2.cookie)).status,403);assert.equal((await req('roster',{},t2.cookie)).data.rows.length,0);assert.equal((await req('inspect',{key},t.cookie)).data.state.answers[q.id].status,'correct');assert.equal((await req('resetAll',{confirm:'ZURÜCKSETZEN'},t.cookie)).data.count,1);assert.equal((await req('save',{rev:1,state},b.cookie)).status,409);assert.equal((await req('me',undefined,b.cookie)).data.rev,2);const pw=await req('resetPassword',{key},t.cookie);assert.equal(pw.status,200);assert.equal((await req('me',undefined,b.cookie)).data.role,'guest');const temp=await req('login',{className:'bg13a',nick:'Volt',password:pw.data.temporary});assert.equal(temp.data.mustChange,true);assert.equal((await req('save',{rev:2,state},temp.cookie)).status,403);const newPw=await req('password',{oldPassword:pw.data.temporary,newPassword:'new-password-123'},temp.cookie);assert.equal(newPw.data.mustChange,false);assert.equal((await req('remove',{key,confirm:'LÖSCHEN'},t.cookie)).status,200);assert.equal((await req('me',undefined,newPw.cookie)).data.role,'guest');assert.equal((await req('roster',{},t.cookie)).data.rows.length,0);});
test('Manipulierte automatische Lösung, XP und Fremd-Origin abweisen',async()=>{const req=make(),s=blank();const q=questions.find(q=>q.id==='c1-3');s.answers[q.id]={value:'falsch',attempted:true,status:'correct',rewarded:true};assert.equal(sanitize(s).answers[q.id].status,'wrong');assert.equal(earned(sanitize(s)),0);s.owned=['dragon'];assert.throws(()=>sanitize(s),/XP/);assert.equal((await req('register',{className:'A',nick:'test',password:'123456789'},'','https://foreign.example')).status,403);assert.equal((await req('teacherLogin',{className:'A',code:'wrong'})).status,401);});
test('Freitext nach Ausblenden der Musterlösung bleibt selbst bewertet',()=>{const q=questions.find(q=>q.type==='free'),s=blank();s.answers[q.id]={value:'Meine Begründung',status:'self',attempted:true,revealed:false,seen:true,rewarded:true};assert.equal(sanitize(s).answers[q.id].status,'self');});

test('Version 1.1: alter Lernstand, erneute Prüfung, XP und Gegenstände bleiben erhalten',async()=>{
 const {migrateState,done,correct}=await import('../public/course.mjs');
 const find=id=>allQuestions.find(q=>q.id===id);
 const s=blank();delete s.schemaVersion;
 for(const id of ['c1-2','c9-1','c7-7','c5-8','c9-12']){
  const q=find(id),value=q.type==='match'?q.pairs.slice(0,4).map(p=>p[1]):q.type==='free'?'Alte Begründung':'Innen- und Eigenfinanzierung';
  s.answers[id]={value,status:q.type==='free'?'self':'correct',rewarded:true,rewardValue:value,attempted:true,revealed:true,seen:true};
 }
 const unchanged=questions.find(q=>q.id==='c1-3');s.answers[unchanged.id]={value:unchanged.answer,status:'correct',attempted:true,rewarded:true,rewardValue:unchanged.answer};
 s.owned=['cat'];s.equipped={pet:'cat'};
 const migrated=migrateState(s);
 assert.equal(migrated.schemaVersion,2);
 assert.equal(earned(migrated),earned(s));
 assert.equal(migrated.answers['c7-7'].value,'Innen- und Eigenfinanzierung');
 assert.equal(migrated.answers['c1-2'].value.length,6);
 assert.equal(migrated.answers['c1-2'].value[5],'');
 assert.equal(migrated.answers['c5-8'].value,'Alte Begründung');
 assert.equal(migrated.answers['c9-12'].revealed,false);
 for(const id of ['c1-2','c9-1','c7-7','c5-8','c9-12'])assert.equal(done(migrated,find(id)),false);
 assert.equal(done(migrated,unchanged),true);
 assert.equal(migrateState(migrated),migrated);
 // Existing online state and local guest import are both accepted without losing earned XP.
 for(const previous of [s,blank()]){
  const validated=sanitize(migrated,previous);
  assert.equal(earned(validated),earned(s));
  assert.deepEqual(validated.owned,['cat']);
  assert.equal(validated.equipped.pet,'cat');
  assert.equal(validated.answers['c7-7'].status,'draft');
  assert.equal(validated.answers['c5-8'].updated,true);
 }
 const q=find('c7-7');assert.equal(correct(q,'Innen- und Eigenfinanzierung'),false);
 migrated.answers[q.id]={...migrated.answers[q.id],status:'correct',value:q.answer};delete migrated.answers[q.id].updated;
 const saved=sanitize(migrated,s);assert.equal(done(saved,q),true);assert.equal(earned(saved),earned(s));
});

test('Version 1.3: entfernte und geänderte Aufgaben bleiben mit Antworten und XP archiviert',()=>{
 const q=archivedQuestions.find(q=>q.id==='c1-1'), changed=archivedQuestions.find(q=>q.id==='c5-3'),draft=archivedQuestions.find(q=>q.id==='c1-7');
 const old=blank();for(const x of [q,changed])old.answers[x.id]={value:x.answer,status:'correct',attempted:true,rewarded:true,rewardValue:x.answer};
 old.answers[draft.id]={value:draft.options[0],status:'draft',attempted:false,rewarded:false};
 old.owned=[];old.last='c9';const saved=sanitize(old,old);
 assert.equal(earned(saved),30);assert.equal(stats(saved).done,0);assert.equal(stats(saved).test,0);assert.equal(saved.last,'c7');
 assert.deepEqual(saved.answers[q.id],old.answers[q.id]);assert.deepEqual(saved.answers[draft.id],old.answers[draft.id]);
 const updated=sanitize({...saved,answers:{}},saved);assert.equal(earned(updated),30);assert.deepEqual(updated.answers[draft.id],old.answers[draft.id]);
 const imported=sanitize(old);assert.equal(earned(imported),30);assert.equal(stats(imported).done,0);
 const active=questions.find(q=>q.id==='c5-3-v13');assert.ok(active);assert.equal(saved.answers[active.id],undefined);
});

test('1.4: neue Leasingtabellen, XP, Leasing-Selbstcheck und Lehrerübersicht bleiben geräteübergreifend erhalten',async()=>{
 const req=make(),s=blank();const a=await req('register',{className:'LK13',nick:'LeaseTest',password:'course-password-42'});assert.equal(a.status,200);
 const q=questions.find(q=>q.id==='l4-complex-13');assert.equal(q.type,'table');const values=q.answer.map(v=>v.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2}));s.answers[q.id]={value:values,status:'correct',attempted:true,rewarded:true,rewardValue:values};s.check[9]={rating:4,done:true};s.last='l4';
 const bad=structuredClone(s);bad.answers[q.id].value[0]='0';bad.answers[q.id].rewardValue[0]='0';assert.equal(sanitize(bad).answers[q.id].status,'wrong');assert.equal(earned(sanitize(bad)),0);
 const saved=await req('save',{rev:0,state:s},a.cookie);assert.equal(saved.status,200);assert.equal(saved.data.state.answers[q.id].status,'correct');assert.equal(earned(saved.data.state),20);assert.deepEqual(saved.data.state.check[9],{rating:4,done:true});
 const b=await req('login',{className:'lk13',nick:'LeaseTest',password:'course-password-42'});assert.equal(b.data.state.last,'l4');assert.deepEqual(b.data.state.answers[q.id].value,values);assert.equal(b.data.state.check[9].rating,4);
 const t=await req('teacherLogin',{className:'LK13',code:config.teacherCode});const row=(await req('roster',{},t.cookie)).data.rows[0];assert.equal(row.leasingDone,1);assert.equal(row.leasingTotal,88);assert.equal(row.leasingTest,0);
 const inspection=(await req('inspect',{key:row.key},t.cookie)).data;assert.equal(inspection.state.answers[q.id].status,'correct');assert.equal((await req('resetAll',{confirm:'ZURÜCKSETZEN'},t.cookie)).data.count,1);assert.deepEqual((await req('me',undefined,b.cookie)).data.state.check,{});
});
