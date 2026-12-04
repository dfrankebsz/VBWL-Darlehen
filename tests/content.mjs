import assert from 'node:assert/strict';
import {modules,tasks,byId,plan,total,eff} from '../public/course.mjs';import {evaluate,starter,apply,cellsOf,stats} from '../public/engine.mjs';
assert.equal(tasks.length,62);assert.equal(new Set(tasks.map(t=>t.id)).size,tasks.length);
assert.deepEqual(modules.map(m=>m.id),['basis','sicherheit','arten','plaene','effektiv','erfolg','vergleich','test']);
assert(modules.every((m,i)=>m.title.startsWith(`${i+1}. `)));
for(let m of modules){assert(m.tasks.filter(t=>t.bonus).every(t=>t.afb>=2));assert(m.tasks.some(t=>t.afb===2));assert(m.tasks.some(t=>t.afb===3));}
assert(tasks.filter(t=>t.afb>=2).length>=.9*tasks.length);
export function right(t){if(t.type==='text')return 'Meine eigene Begründung.';if(t.type==='number')return Object.fromEntries(t.fields.map((f,i)=>[i,String(f.answer).replace('.',',')]));if(t.type==='table')return Object.fromEntries(cellsOf(t).map(f=>[f.key,String(f.answer)]));return t.correct;}
let s=starter();for(let t of tasks){assert(t.prompt&&t.solution);if(t.type==='text'){apply(s,{type:'reveal',id:t.id});apply(s,{type:'self',id:t.id,value:right(t)});}else{assert(evaluate(t,right(t)).ok,t.id);assert(!evaluate(t,null).ok,t.id);apply(s,{type:'check',id:t.id,value:right(t)});}assert(s.records[t.id].complete,t.id);if(t.type==='table'){for(let [i,r] of t.rows.entries()){assert.equal(r[1]-r[3],r[2],t.id);assert.equal(r[3]+r[4],r[5],t.id);if(i)assert.equal(t.rows[i-1][2],r[1],t.id);}assert.equal(t.rows.at(-1)[2],0,t.id);assert.equal(total(t.rows,3),t.rows[0][1],t.id);}}
assert.equal(stats(s).done,57);assert.equal(stats(s).bonus,5);assert.equal(stats(s).test,9);assert.equal(plan(192000,4,5,'A').at(-1)[2],0);assert.equal(Math.round(eff(150000,3,4,6000)*100),417);console.log(`Inhaltsprüfung: ${tasks.length} Aufgaben, Kapitelreihenfolge, AFB-Kennzeichnung und ${tasks.filter(t=>t.type==='table').length} Tilgungspläne geprüft.`);
