// Cloudflare Pages advanced-mode worker (_worker.js): the progress API on /api/progress/<name>, everything else served from the static files.
// Bind a KV namespace to the Pages project as PROGRESS. The client sends "x-profile-key": a hash of email+password.
// Storage: {"__auth": "<key or empty>", "doc": {...}}. Older values without the envelope are read as unprotected and wrapped on the next write.
const SENTRY_DSN="https://5364f36f77b9c55556dbf02ea9abfa70@o4511919825682432.ingest.de.sentry.io/4512375536549968";
function sentryReport(err,request){try{const m=/^https:\/\/([^@]+)@([^/]+)\/(\d+)$/.exec(SENTRY_DSN);if(!m)return;const [,key,host,pid]=m;const id=crypto.randomUUID().replace(/-/g,"");const now=new Date().toISOString();
  const ev={event_id:id,timestamp:now,platform:"javascript",level:"error",logger:"worker",request:{url:request.url,method:request.method},exception:{values:[{type:(err&&err.name)||"Error",value:String((err&&err.message)||err),stacktrace:err&&err.stack?{frames:[{function:err.stack.split("\n")[1]||"worker"}]}:undefined}]}};
  const body=JSON.stringify({event_id:id,sent_at:now,dsn:SENTRY_DSN})+"\n"+JSON.stringify({type:"event"})+"\n"+JSON.stringify(ev);
  return fetch("https://"+host+"/api/"+pid+"/envelope/",{method:"POST",headers:{"Content-Type":"application/x-sentry-envelope","X-Sentry-Auth":"Sentry sentry_version=7, sentry_client=biiwow-worker/1.0, sentry_key="+key},body});}catch(e){}}
const PREFIX="progress:";
const json=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
const keyOf=name=>PREFIX+decodeURIComponent(name||"").trim().toLowerCase().replace(/\s+/g," ").slice(0,80);
const readKey=request=>(request.headers.get("x-profile-key")||"").slice(0,128);
function unwrap(raw){try{const v=JSON.parse(raw);if(v&&typeof v==="object"&&"doc" in v&&"__auth" in v)return {auth:v.__auth||"",doc:v.doc};return {auth:"",doc:v};}catch(e){return null;}}
async function get(request,name,env){
  if(!env.PROGRESS)return json({error:"KV namespace PROGRESS is not bound"},503);
  const raw=await env.PROGRESS.get(keyOf(name));if(raw==null)return json(null,404);
  const v=unwrap(raw);if(!v)return json({error:"corrupt"},500);
  if(v.auth&&v.auth!==readKey(request))return json({error:"wrong key"},401);
  return new Response(JSON.stringify(v.doc),{headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
}
async function save(request,name,env){
  if(!env.PROGRESS)return json({error:"KV namespace PROGRESS is not bound"},503);
  const body=await request.text();if(body.length>20_000_000)return json({error:"too large"},413);
  let doc;try{doc=JSON.parse(body);}catch(e){return json({error:"invalid JSON"},400);}
  if(!doc||typeof doc!=="object"||Array.isArray(doc))return json({error:"expected an object"},400);
  const key=keyOf(name);const mine=readKey(request);
  const existing=await env.PROGRESS.get(key);if(existing!=null){const v=unwrap(existing);if(v&&v.auth&&v.auth!==mine)return json({error:"wrong key"},401);}
  await env.PROGRESS.put(key,JSON.stringify({__auth:mine,doc}));
  return json({ok:true,updatedAt:doc.updatedAt||null});
}
/* ---------- teacher / helper access: the learner invites someone by a secret link; that person can read the progress and leave comments ---------- */
const nameOf=name=>keyOf(name).slice(PREFIX.length);
async function isOwner(request,name,env){const raw=await env.PROGRESS.get(keyOf(name));if(raw==null)return false;const v=unwrap(raw);const k=readKey(request);return !!(v&&v.auth&&k&&v.auth===k);}
const tok=()=>{const a=new Uint8Array(18);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,"0")).join("");};
const clip=(s,n)=>String(s==null?"":s).slice(0,n);
async function listGet(env,k){try{return JSON.parse(await env.PROGRESS.get(k)||"[]");}catch(e){return [];}}
async function share(request,env,parts){
  const [,name,token]=parts;if(!env.PROGRESS)return json({error:"KV namespace PROGRESS is not bound"},503);
  if(!(await isOwner(request,name,env)))return json({error:"not your profile"},401);
  const LK="shares:"+nameOf(name);let list=await listGet(env,LK);
  if(request.method==="GET")return json(list);
  if(request.method==="POST"){let b;try{b=await request.json();}catch(e){return json({error:"invalid JSON"},400);}const email=clip(b.email,120).trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return json({error:"email"},400);
    if(list.length>=20)return json({error:"too many"},400);const t=tok();const item={token:t,email,role:clip(b.role,40),at:Date.now()};
    await env.PROGRESS.put("share:"+t,JSON.stringify({name:nameOf(name),email,learner:clip(b.learner,80),at:item.at}));list.push(item);await env.PROGRESS.put(LK,JSON.stringify(list));return json(item);}
  if(request.method==="DELETE"&&token){list=list.filter(x=>x.token!==token);await env.PROGRESS.delete("share:"+token);await env.PROGRESS.put(LK,JSON.stringify(list));return json({ok:true});}
  return json({error:"method"},405);}
async function teach(request,env,parts){
  const [,token,what]=parts;if(!env.PROGRESS)return json({error:"KV namespace PROGRESS is not bound"},503);
  let sh;try{sh=JSON.parse(await env.PROGRESS.get("share:"+token)||"null");}catch(e){sh=null;}if(!sh)return json({error:"link not valid"},404);
  const CK="comments:"+sh.name;
  if(request.method==="GET"&&!what){const raw=await env.PROGRESS.get(PREFIX+sh.name);const v=raw==null?null:unwrap(raw);return json({learner:sh.learner,email:sh.email,doc:v?v.doc:null,comments:await listGet(env,CK)});}
  if(request.method==="POST"&&what==="comment"){let b;try{b=await request.json();}catch(e){return json({error:"invalid JSON"},400);}const text=clip(b.text,4000).trim(),corr=clip(b.correction,20000);if(!text&&!corr)return json({error:"empty"},400);
    const list=await listGet(env,CK);const c={id:tok().slice(0,12),at:Date.now(),by:clip(b.author,60)||sh.email,email:sh.email,target:clip(b.target,120),label:clip(b.label,200),text,correction:corr};list.push(c);while(list.length>300)list.shift();await env.PROGRESS.put(CK,JSON.stringify(list));return json(c);}
  if(request.method==="DELETE"&&what==="comment"){const id=new URL(request.url).searchParams.get("id");const list=(await listGet(env,CK)).filter(c=>!(c.id===id&&c.email===sh.email));await env.PROGRESS.put(CK,JSON.stringify(list));return json({ok:true});}
  return json({error:"method"},405);}
async function comments(request,env,parts){
  const [,name,id]=parts;if(!env.PROGRESS)return json({error:"KV namespace PROGRESS is not bound"},503);
  if(!(await isOwner(request,name,env)))return json({error:"not your profile"},401);const CK="comments:"+nameOf(name);
  if(request.method==="GET")return json(await listGet(env,CK));
  if(request.method==="DELETE"&&id){await env.PROGRESS.put(CK,JSON.stringify((await listGet(env,CK)).filter(c=>c.id!==id)));return json({ok:true});}
  return json({error:"method"},405);}
/* ---------- practice partners: an opt-in directory per app; a request must be accepted before either side sees the other's contact ----------
   pp:<app>:prof:<name>  own profile (with the private contact)   pp:<app>:pid:<pid>  public id -> name
   pp:<app>:dir:<pid>    listed only while visible; public fields are in the key's metadata   pp:<app>:box:<name>  {in,out,blocked} */
const PP_LV=/^(A1|A2|B1|B2|C1|C2)$/;const PP_TERMS="2026-12";
async function jget(env,k,d){try{const v=await env.PROGRESS.get(k);return v==null?d:JSON.parse(v);}catch(e){return d;}}
const jput=(env,k,v)=>env.PROGRESS.put(k,JSON.stringify(v));
const oneLine=(s,n)=>clip(s,n).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g,"").trim();
async function partners(request,env,parts){
  const [,app,name,what,id]=parts;if(!env.PROGRESS)return json({error:"KV namespace PROGRESS is not bound"},503);
  if(!(await isOwner(request,name,env)))return json({error:"not your profile"},401);
  const K=k=>"pp:"+app+":"+k;const me=nameOf(name);const PK=K("prof:"+me);
  const boxOf=async n=>Object.assign({in:[],out:[],blocked:[]},await jget(env,K("box:"+n),{}));
  const putBox=(n,b)=>{for(const k of ["in","out"])b[k]=b[k].slice(-100);return jput(env,K("box:"+n),b);};
  const nameByPid=async pid=>/^[0-9a-f]{16}$/.test(pid||"")?await env.PROGRESS.get(K("pid:"+pid)):null;
  let prof=await jget(env,PK,null);let body={};if(request.method==="POST"||request.method==="PUT"){try{body=await request.json()||{};}catch(e){return json({error:"invalid JSON"},400);}}
  if(what==="me"){
    if(request.method==="GET"){const b=await boxOf(me);const contacts={};
      for(const x of b.in.concat(b.out))if(x.status==="accepted"&&!(x.pid in contacts)){const n=await nameByPid(x.pid);const p=n&&await jget(env,K("prof:"+n),null);contacts[x.pid]=p?p.contact:"";}
      return json({profile:prof,box:b,contacts,terms:PP_TERMS});}
    if(request.method==="PUT"){
      const nick=oneLine(body.nick,30),level=String(body.level||""),want=[...new Set((Array.isArray(body.want)?body.want:[]).map(String))].filter(l=>PP_LV.test(l)).slice(0,6);
      const about=clip(body.about,160).trim(),contact=clip(body.contact,200).trim(),visible=!!body.visible;
      if(nick.length<2||!PP_LV.test(level)||!want.length||!contact)return json({error:"incomplete"},400);
      if(!(prof&&prof.agreedAt)&&!(body.agree===true&&body.adult===true))return json({error:"terms"},400);
      const pid=prof?prof.pid:tok().slice(0,16);if(!prof)await env.PROGRESS.put(K("pid:"+pid),me);
      prof={pid,nick,level,want,about,contact,visible,agreedAt:(prof&&prof.agreedAt)||Date.now(),terms:(prof&&prof.terms)||PP_TERMS,at:Date.now()};await jput(env,PK,prof);
      if(visible)await env.PROGRESS.put(K("dir:"+pid),"1",{metadata:{n:nick,l:level,w:want,a:about,t:prof.at}});else await env.PROGRESS.delete(K("dir:"+pid));
      return json({profile:prof});}
    if(request.method==="DELETE"){if(prof){const b=await boxOf(me);
        for(const x of b.in.concat(b.out)){if(x.status!=="pending"&&x.status!=="accepted")continue;const n=await nameByPid(x.pid);if(!n)continue;const ob=await boxOf(n);for(const k of ["in","out"])for(const y of ob[k])if(y.id===x.id)y.status="ended";await putBox(n,ob);}
        await env.PROGRESS.delete(K("dir:"+prof.pid));await env.PROGRESS.delete(K("pid:"+prof.pid));}
      await env.PROGRESS.delete(PK);await env.PROGRESS.delete(K("box:"+me));return json({ok:true});}
    return json({error:"method"},405);}
  if(!prof)return json({error:"no profile"},400);
  if(what==="list"&&request.method==="GET"){const lv=new URL(request.url).searchParams.get("level")||"";const b=await boxOf(me);const out=[];let cursor;
    for(let i=0;i<5;i++){const r=await env.PROGRESS.list({prefix:K("dir:"),cursor,limit:1000});for(const k of r.keys){const pid=k.name.slice(K("dir:").length),m=k.metadata||{};
        if(pid===prof.pid||b.blocked.includes(pid)||(lv&&m.l!==lv))continue;const rel=b.in.concat(b.out).filter(x=>x.pid===pid).sort((a,c)=>c.at-a.at)[0];
        out.push({pid,nick:m.n,level:m.l,want:m.w||[],about:m.a||"",at:m.t||0,wantsMe:(m.w||[]).includes(prof.level),rel:rel?rel.status:null});}
      if(r.list_complete)break;cursor=r.cursor;}
    out.sort((a,c)=>(c.wantsMe-a.wantsMe)||(c.at-a.at));return json(out.slice(0,200));}
  if(what==="req"&&request.method==="POST"&&!id){const to=String(body.to||"");const n=await nameByPid(to);const them=n&&await jget(env,K("prof:"+n),null);
    if(!them||!them.visible||n===me)return json({error:"not available"},404);const b=await boxOf(me),tb=await boxOf(n);
    if(b.blocked.includes(to)||tb.blocked.includes(prof.pid))return json({error:"not available"},404);
    if(b.in.concat(b.out).some(x=>x.pid===to&&(x.status==="pending"||x.status==="accepted")))return json({error:"exists"},409);
    if(b.out.filter(x=>x.status==="pending").length>=10)return json({error:"too many"},429);if(tb.in.filter(x=>x.status==="pending").length>=30)return json({error:"busy"},423);
    const rid=tok().slice(0,12),at=Date.now(),msg=clip(body.msg,300).trim();
    b.out.push({id:rid,pid:to,nick:them.nick,level:them.level,want:them.want,about:them.about,msg,at,status:"pending"});tb.in.push({id:rid,pid:prof.pid,nick:prof.nick,level:prof.level,want:prof.want,about:prof.about,msg,at,status:"pending"});
    await putBox(me,b);await putBox(n,tb);return json({ok:true,id:rid});}
  if(what==="req"&&request.method==="POST"&&id){const act=String(body.action||"");const b=await boxOf(me);const mine=b.in.find(x=>x.id===id)||b.out.find(x=>x.id===id);if(!mine)return json({error:"not found"},404);
    const incoming=b.in.includes(mine);const n=await nameByPid(mine.pid);const ob=n?await boxOf(n):null;const theirs=ob?(ob.in.find(x=>x.id===id)||ob.out.find(x=>x.id===id)):null;
    const set=(a,o)=>{mine.status=a;if(theirs)theirs.status=o;mine.at2=theirs?(theirs.at2=Date.now()):Date.now();};
    if(act==="accept"&&incoming&&mine.status==="pending")set("accepted","accepted");
    else if(act==="decline"&&incoming&&mine.status==="pending")set("declined","declined");
    else if(act==="cancel"&&!incoming&&mine.status==="pending"){b.out=b.out.filter(x=>x!==mine);if(ob)ob.in=ob.in.filter(x=>x.id!==id);}
    else if(act==="remove"&&mine.status==="accepted")set("ended","ended");
    else if(act==="hide"&&mine.status!=="pending"&&mine.status!=="accepted"){b.in=b.in.filter(x=>x!==mine);b.out=b.out.filter(x=>x!==mine);}
    else if(act==="block"){if(!b.blocked.includes(mine.pid))b.blocked.push(mine.pid);b.blocked=b.blocked.slice(-500);b.in=b.in.filter(x=>x.pid!==mine.pid);b.out=b.out.filter(x=>x.pid!==mine.pid);
      if(ob)for(const k of ["in","out"])for(const y of ob[k])if(y.pid===prof.pid&&(y.status==="pending"||y.status==="accepted"))y.status="ended";}
    else return json({error:"action"},400);
    await putBox(me,b);if(ob&&n)await putBox(n,ob);return json({ok:true});}
  return json({error:"method"},405);}
export default {
  async fetch(request,env,ctx){
    const url=new URL(request.url);const m=url.pathname.match(/^\/api\/progress\/([^\/]+)\/?$/);
    if(m){const name=m[1];try{if(request.method==="GET")return await get(request,name,env);if(request.method==="PUT"||request.method==="POST")return await save(request,name,env);return json({error:"method"},405);}
      catch(err){const p=sentryReport(err,request);if(p&&ctx)ctx.waitUntil(p);return json({error:"server error"},500);}}
    const routes=[[/^\/api\/share\/([^\/]+)(?:\/([0-9a-f]{36}))?\/?$/,share],[/^\/api\/teach\/([0-9a-f]{36})(?:\/(comment))?\/?$/,teach],[/^\/api\/comments\/([^\/]+)(?:\/([0-9a-f]{12}))?\/?$/,comments],[/^\/api\/partners\/([a-z0-9-]{2,20})\/([^\/]+)\/(me|list|req)(?:\/([0-9a-f]{12}))?\/?$/,partners]];
    for(const [re,fn] of routes){const mm=url.pathname.match(re);if(mm){try{return await fn(request,env,mm);}catch(err){const p=sentryReport(err,request);if(p&&ctx)ctx.waitUntil(p);return json({error:"server error"},500);}}}
    return env.ASSETS.fetch(request);
  }
};
