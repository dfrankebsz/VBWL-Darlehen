import {randomBytes,createHash,timingSafeEqual,scrypt as scryptCb} from 'node:crypto';
import {promisify} from 'node:util';
import {starter,apply,stats} from '../public/engine.mjs';
import {modules} from '../public/course.mjs';
const scrypt=promisify(scryptCb),hash=v=>createHash('sha256').update(v).digest('hex'),rand=()=>randomBytes(32).toString('hex');
const eq=(a,b)=>timingSafeEqual(Buffer.from(hash(String(a))),Buffer.from(hash(String(b))));
const TTL=30*24*60*60*1000;
class Fail extends Error{constructor(message,status=400){super(message);this.status=status;}}
const fail=(s,c)=>{throw new Fail(s,c)};
const klass=v=>{let s=String(v??'').trim().toUpperCase();if(!/^[A-Z0-9_-]{2,24}$/.test(s))fail('Klasse: 2–24 Zeichen (A–Z, 0–9, Bindestrich, Unterstrich).');return s;};
const nick=v=>{let s=String(v??'').trim().normalize('NFKC');if(!/^[\p{L}\p{N}_-]{3,24}$/u.test(s))fail('Nickname: 3–24 Buchstaben, Zahlen, Bindestrich oder Unterstrich.');return s;};
const role=v=>v==='teacher'?'teacher':'student';
const key=(c,r,n)=>`users/${c}/${r}/${hash(n.toLocaleLowerCase('de-DE'))}`;
const validKey=/^users\/[A-Z0-9_-]{2,24}\/(student|teacher)\/[a-f0-9]{64}$/;
const password=v=>{if(typeof v!=='string'||v.length<8||v.length>128)fail('Passwort: mindestens 8, höchstens 128 Zeichen.');return v;};
async function makePass(v){let salt=randomBytes(16).toString('hex');return {salt,digest:(await scrypt(password(v),salt,64)).toString('hex')};}
async function verify(v,p){if(typeof v!=='string'||v.length>128||!p)return false;const result=(await scrypt(v,p.salt,64)).toString('hex');return eq(result,p.digest);}
const profile=u=>({nickname:u.nickname,className:u.className,role:u.role,mustChange:!!u.mustChange});
function tokenFrom(req){const raw=req.headers.get('cookie')?.split(';').map(x=>x.trim()).find(x=>x.startsWith('campus_session='))?.slice(15);if(!raw)return null;let [k,t]=raw.split('~');try{k=decodeURIComponent(k)}catch{return null;}return validKey.test(k)&&/^[a-f0-9]{64}$/.test(t||'')?{k,t}:null;}
function cookie(req,k,t){return `campus_session=${encodeURIComponent(k)}~${t}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${TTL/1000}${new URL(req.url).protocol==='https:'?'; Secure':''}`;}
const clearCookie=req=>`campus_session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${new URL(req.url).protocol==='https:'?'; Secure':''}`;
function session(u,t){return !!u.sessions?.some(s=>s.hash===hash(t)&&s.exp>Date.now());}
function addSession(u,t){u.sessions=(u.sessions||[]).filter(s=>s.exp>Date.now()).slice(-7);u.sessions.push({hash:hash(t),exp:Date.now()+TTL});}
const output=(data,status=200,sessionCookie)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...(sessionCookie?{'Set-Cookie':sessionCookie}:{})}});
export function handlerFor(store,env={}){
const read=async k=>await store.getWithMetadata(k,{type:'json'});
async function mutate(k,fn){for(let i=0;i<6;i++){let entry=await read(k);if(!entry)fail('Konto nicht gefunden.',404);let u=entry.data;let result=await fn(u);let set=await store.setJSON(k,u,{onlyIfMatch:entry.etag});if(set.modified)return result;}fail('Gleichzeitige Änderung. Bitte erneut versuchen.',409);}
async function throttle(k,limit){let now=Date.now();for(let i=0;i<5;i++){let e=await read(k);let r=e?.data;if(!r||r.end<=now)r={count:0,end:now+10*60*1000};if(r.count>=limit)fail('Zu viele Anmeldeversuche. Bitte später erneut versuchen.',429);r.count++;let s=await store.setJSON(k,r,e?{onlyIfMatch:e.etag}:{onlyIfNew:true});if(s.modified)return;}fail('Bitte erneut versuchen.',429);}
function teacherCode(c){if(env.TEACHER_CODES){try{let codes=JSON.parse(env.TEACHER_CODES);return Object.hasOwn(codes,c)?codes[c]:null}catch{return null;}}return env.TEACHER_CODE||null;}
async function auth(req){let tok=tokenFrom(req);if(!tok)fail('Bitte melden Sie sich an.',401);let e=await read(tok.k);if(!e||!session(e.data,tok.t))fail('Sitzung abgelaufen. Bitte erneut anmelden.',401);return {tok,u:e.data};}
function allowed(u){if(u.mustChange)fail('Bitte ändern Sie zuerst das zurückgesetzte Passwort.',403);}
function teacher(u){allowed(u);if(u.role!=='teacher')fail('Kein Lehrerzugang.',403);}
function target(u,k){if(typeof k!=='string'||!validKey.test(k)||!k.startsWith(`users/${u.className}/student/`))fail('Kein Zugriff auf diese Klasse.',403);return k;}
async function roster(u){let {blobs}=await store.list({prefix:`users/${u.className}/student/`});let result=[];for(let i=0;i<blobs.length;i+=12){let chunk=await Promise.all(blobs.slice(i,i+12).map(async b=>{let e=await read(b.key);if(!e)return null;let x=e.data;return {id:b.key,nickname:x.nickname,stats:stats(x.state),updated:x.updated,modules:modules.map(m=>({id:m.id,done:m.tasks.filter(t=>!t.bonus&&x.state.records[t.id]?.complete).length,total:m.tasks.filter(t=>!t.bonus).length})),mustChange:!!x.mustChange};}));result.push(...chunk.filter(Boolean));}return result.sort((a,b)=>a.nickname.localeCompare(b.nickname,'de'));}
return async function(req,context={}){try{
if(req.method!=='POST')return output({error:'Nur POST erlaubt.'},405);
let origin=req.headers.get('origin');if((origin&&origin!==new URL(req.url).origin)||req.headers.get('sec-fetch-site')==='cross-site')fail('Unzulässige Anfrage.',403);
if(!req.headers.get('content-type')?.includes('application/json'))fail('JSON erforderlich.',415);
let raw=await req.text();if(raw.length>150000)fail('Anfrage zu groß.',413);let b;try{b=JSON.parse(raw)}catch{fail('Ungültige Anfrage.')}if(!b||typeof b!=='object')fail('Ungültige Anfrage.');let action=b.action;
if(action==='register'||action==='login'){
let c=klass(b.className),n=nick(b.nickname),r=role(b.role),k=key(c,r,n);await throttle(`limits/ip/${hash(context.ip||'local')}`,300);await throttle(`limits/account/${hash(k)}`,12);
if(action==='register'){
if(r==='teacher'){let expected=teacherCode(c);if(typeof expected!=='string'||expected.length<8||!eq(expected,b.code||''))fail('Lehrercode ungültig oder nicht eingerichtet.',403);}
let token=rand(),u={nickname:n,className:c,role:r,pass:await makePass(b.password),sessions:[],state:starter(),updated:Date.now()};addSession(u,token);let result=await store.setJSON(k,u,{onlyIfNew:true});if(!result.modified)fail('Dieser Nickname ist in der Klasse bereits vergeben.',409);return output({profile:profile(u),state:u.state},200,cookie(req,k,token));
}
let e=await read(k);if(!e||!await verify(b.password,e.data.pass))fail('Klasse, Rolle, Nickname oder Passwort stimmt nicht.',401);
let token=rand(),data=await mutate(k,async u=>{if(!await verify(b.password,u.pass))fail('Anmeldung fehlgeschlagen.',401);addSession(u,token);return {profile:profile(u),state:u.state};});return output(data,200,cookie(req,k,token));
}
if(action==='me'){try{let {u}=await auth(req);return output({profile:profile(u),state:u.state});}catch(e){if(e.status===401)return output({profile:null},200,clearCookie(req));throw e;}}
if(action==='logout'){let t=tokenFrom(req);if(t){try{await mutate(t.k,u=>{u.sessions=(u.sessions||[]).filter(s=>s.hash!==hash(t.t));});}catch(e){if(e.status!==404)throw e;}}return output({ok:true},200,clearCookie(req));}
let {u,tok}=await auth(req);
if(action==='password'){let next=await makePass(b.newPassword);let t=rand();let data=await mutate(tok.k,async x=>{if(!session(x,tok.t)||!await verify(b.oldPassword,x.pass))fail('Aktuelles Passwort stimmt nicht.',403);x.pass=next;x.mustChange=false;x.sessions=[];addSession(x,t);return {profile:profile(x),state:x.state};});return output(data,200,cookie(req,tok.k,t));}
allowed(u);
if(action==='event'){if(!b.event||typeof b.event!=='object')fail('Aktion fehlt.');let data=await mutate(tok.k,x=>{if(!session(x,tok.t)||x.mustChange)fail('Sitzung ungültig.',401);if(b.event.type!=='navigate'&&Number.isInteger(b.rev)&&b.rev!==x.state.rev)fail('Fortschritt wurde auf einem anderen Gerät geändert. Bitte neu laden.',409);try{apply(x.state,b.event)}catch(e){fail(e.message);}x.updated=Date.now();return {state:x.state};});return output(data);}
if(action==='roster'){teacher(u);return output({students:await roster(u)});}
if(action==='student'){teacher(u);let e=await read(target(u,b.id));if(!e)fail('Konto nicht gefunden.',404);return output({profile:profile(e.data),state:e.data.state});}
if(action==='resetStudent'||action==='resetPassword'||action==='deleteStudent'){teacher(u);let k=target(u,b.id);if(action==='deleteStudent'){await store.delete(k);return output({ok:true});}let temp=action==='resetPassword'?randomBytes(9).toString('base64url'):null;let pass=temp?await makePass(temp):null;await mutate(k,x=>{if(pass){x.pass=pass;x.mustChange=true;x.sessions=[];}else{x.state={...starter(),rev:(x.state.rev||0)+1};}x.updated=Date.now();});return output({ok:true,...(temp?{temporaryPassword:temp}:{})});}
if(action==='resetClass'){teacher(u);if(b.confirm!==u.className)fail('Klassenbestätigung fehlt.');let {blobs}=await store.list({prefix:`users/${u.className}/student/`});let reset=0,failed=[];for(let i=0;i<blobs.length;i+=10){await Promise.all(blobs.slice(i,i+10).map(async ({key:k})=>{try{await mutate(k,x=>{x.state={...starter(),rev:(x.state.rev||0)+1};x.updated=Date.now();});reset++;}catch{failed.push(k);}}));}return output({reset,failed:failed.length});}
fail('Unbekannte Aktion.',404);
}catch(e){if(!e.status)console.error('Campus API:',e.name,e.message);return output({error:e.status?e.message:'Server nicht erreichbar. Bitte erneut versuchen.'},e.status||500);}};
}
