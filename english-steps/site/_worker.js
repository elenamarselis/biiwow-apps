// Cloudflare Pages advanced-mode worker (_worker.js): the progress API on /api/progress/<name>, everything else served from the static files.
// Bind a KV namespace to the Pages project as PROGRESS. The client sends "x-profile-key": a hash of email+password.
// Storage: {"__auth": "<key or empty>", "doc": {...}}. Older values without the envelope are read as unprotected and wrapped on the next write.
const SENTRY_DSN="https://835e9ccc2ba373339738d349c725c85b@o4511919825682432.ingest.de.sentry.io/4512318289870928";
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
export default {
  async fetch(request,env,ctx){
    const url=new URL(request.url);const m=url.pathname.match(/^\/api\/progress\/([^\/]+)\/?$/);
    if(m){const name=m[1];try{if(request.method==="GET")return await get(request,name,env);if(request.method==="PUT"||request.method==="POST")return await save(request,name,env);return json({error:"method"},405);}
      catch(err){const p=sentryReport(err,request);if(p&&ctx)ctx.waitUntil(p);return json({error:"server error"},500);}}
    const routes=[[/^\/api\/share\/([^\/]+)(?:\/([0-9a-f]{36}))?\/?$/,share],[/^\/api\/teach\/([0-9a-f]{36})(?:\/(comment))?\/?$/,teach],[/^\/api\/comments\/([^\/]+)(?:\/([0-9a-f]{12}))?\/?$/,comments]];
    for(const [re,fn] of routes){const mm=url.pathname.match(re);if(mm){try{return await fn(request,env,mm);}catch(err){const p=sentryReport(err,request);if(p&&ctx)ctx.waitUntil(p);return json({error:"server error"},500);}}}
    return env.ASSETS.fetch(request);
  }
};
