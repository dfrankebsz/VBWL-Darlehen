import {test} from 'node:test';import assert from 'node:assert/strict';import {questions,chapters,correct,blank,earned,shop,spent,stats} from '../public/course.mjs';
const find=id=>questions.find(q=>q.id===id);
test('Leasing: vollständige unabhängige Kontrollsummen für Ratentilgung und Kaufoption',()=>{
 const a=find('l3-standard-11');assert.deepEqual(a.answer.slice(-4),[224000,224000,216800,216800]);assert.equal(190000/.95,200000);assert.equal(40000*5+(.04*(200000+160000+120000+80000+40000)),224000);assert.equal(190000*.02*36+80000,216800);
 const b=find('l4-complex-13');assert.deepEqual(b.answer.slice(-4),[109443.78,109443.78,115000,115000]);assert.deepEqual(b.answer.slice(12,16),[69169.45,86882.85,75000,75000]);
 assert.equal(40000/2,20000);assert.equal(2000*36+3000+40000,115000);const plan=find('l4-complex-11').answer;assert.equal(Math.round([2,6,10,14].reduce((s,i)=>s+plan[i],0)*100),8000000);assert.equal(Math.round([3,7,11,15].reduce((s,i)=>s+plan[i],0)*100)+1920000,10944378);
 const t=find('ltest-final-8');assert.deepEqual(t.answer.slice(-4),[90000,90000,87000,87000]);assert.equal(2000*24+1000+38000,87000);
});
test('Leasing: falsche Werte, nicht ausgefüllte Tabelle und Dezimalkomma',()=>{for(const q of questions.filter(q=>q.type==='table')){const a=q.answer.map(v=>v.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2}));assert.ok(correct(q,a));a[a.length-1]='';assert.ok(!correct(q,a));a[a.length-1]=String(q.answer.at(-1)+1);assert.ok(!correct(q,a));assert.ok(!correct(q,a.slice(1)));} });
