import test from 'node:test';
import assert from 'node:assert/strict';
import {annualEffects,ownershipState,drawEffects,drawOwnership,securityOverview,effectsVisual} from '../public/extensions.mjs';
import {byId,tasks,allTasks,modules,archivedModules} from '../public/course.mjs';
import {evaluate,apply,starter,stats} from '../public/engine.mjs';
test('Besitz und Eigentum in allen Phasen',()=>{
 for(const mode of ['S','P','B','N'])for(let phase=0;phase<=3;phase++){
  const s=ownershipState(mode,phase),running=[1,3].includes(phase);
  assert.equal(s.owner,running&&mode==='S'?'Bank':'ReLoop');
  assert.equal(s.holder,running&&mode==='P'?'Bank':'ReLoop');
  assert(s.detail);assert(drawOwnership(mode,phase).includes('Unmittelbarer Besitzer'));
 }
});
test('Liquidität und Erfolg: Jahreswerte und vollständige Verteilung',()=>{
 const result=annualEffects(120000,5,3,5,8,2);
 assert.deepEqual(result.map(r=>[r.liquid,r.expense]),[[6000,22250],[44000,20250],[44065,20347]]);
 assert.deepEqual(result.map(r=>r.financeTotal),[24000,18000,18195]);
 for(let k=40000;k<=200000;k+=20000)for(let p=1;p<=8;p++)for(let n=2;n<=6;n++)for(let d=0;d<=8;d++){
  const all=Array.from({length:8},(_,i)=>annualEffects(k,p,n,d,8,i+1));
  for(let j=0;j<3;j++){
   const rows=all.map(a=>a[j]),sum=key=>rows.reduce((s,r)=>s+r[key],0);
   assert.equal(sum('t'),k);assert.equal(sum('dis'),k*d/100);assert.equal(sum('afa'),k*(100-d)/100);
   assert.equal(sum('liquid'),rows[0].cashTotal);assert.equal(sum('finance'),rows[0].financeTotal);
   for(let i=0;i<8;i++){const r=rows[i];assert.equal(r.liquid,r.z+r.t);assert.equal(r.expense,r.z+r.dis+r.afa);assert(r.dis>=0&&r.afa>=0);if(i>=n){assert.equal(r.liquid,0);assert.equal(r.finance,0);}}
  }
 }
 assert(drawEffects(100000,4,4,4,5).includes('Nach Ende der Kreditlaufzeit'));
});
test('Verknüpfungen, neue Aufgaben und alter Fortschritt',()=>{
 for(const h of [securityOverview(),effectsVisual()])for(const m of h.matchAll(/data-task="([^"]+)"/g))assert(tasks.some(t=>t.id===m[1]),m[1]);
 const s=starter();apply(s,{type:'check',id:'sicherheit-1',value:0});let prev=stats(s).earned;
 const t=byId['sicherheit-29'];assert.equal(t.type,'match');assert(!evaluate(t,[0,0,0,0,0,0]).ok);apply(s,{type:'check',id:t.id,value:[4,3,1,5,2,0]});assert.equal(stats(s).earned,prev+20);assert(s.records['sicherheit-1'].complete);assert.equal(tasks.length,62);assert.equal(allTasks.length,126);assert(archivedModules.some(m=>m.tasks.some(t=>t.id==='sicherheit-1')));assert.equal(stats(s).done,1);
});
