// Extra content for a Steps app: the Colloquial module (packs/colloquial.json) and the "Say it better" chapters (packs/upgrade-C1.json, upgrade-C2.json).
//   node steps-core/xtra-tool.js add cats <appdir> <file.json>         topics of the Colloquial level: {key:{en,ru,sum_en,sum_ru,rt_en,rt_ru,rb_en,rb_ru}} (first!)
//   node steps-core/xtra-tool.js add colloquial <appdir> <file.json>   JSON array of colloquial entries
//   node steps-core/xtra-tool.js add upgrade-C1 <appdir> <file.json>   JSON array of upgrade entries (or upgrade-C2)
//   node steps-core/xtra-tool.js list <appdir>                        what is already there (to avoid repeats)
//   node steps-core/xtra-tool.js check <appdir>
const fs=require("fs"),path=require("path");const [,,cmd,kind,app,file]=process.argv;
const APPD=cmd==="check"||cmd==="list"?kind:app;let CODE="it";try{CODE=JSON.parse(fs.readFileSync(path.join(APPD,"config.json"),"utf8")).code;}catch(e){}
const CATF=path.join(APPD||".","packs","colloquial-cats.json");const DEFCATS=["short","texting","people","fillers","verbs","phrases","bar","social","gestures","habits","regional"];
const CATS=fs.existsSync(CATF)?Object.keys(JSON.parse(fs.readFileSync(CATF,"utf8"))):DEFCATS;
const TYPES=["shortening","texting","word","expression","filler","verb","greeting","habit","gesture","regional"];
const REG=["neutral","informal","very informal"];
const cyr=s=>/[Ѐ-ӿ]/.test(s||"");const en=s=>typeof s==="string"&&s.trim()&&!cyr(s)&&!/\brussian\b/i.test(s);const ru=s=>typeof s==="string"&&cyr(s);
const it=s=>typeof s==="string"&&s.trim()&&!cyr(s);
const nz=s=>String(s||"").toLowerCase().replace(/[’]/g,"'").replace(/[!?.…]+$/,"").replace(/\s+/g," ").trim();
const SW={it:/\b(cazz|minchi|fott|stronz|coglion|vaffancul|merd|puttan|troi|figa\b|fica\b|figata|incazz|porco dio|culo|palle\b|sticazzi|cagare|cacare|scopare|zoccol|bastard|testa di)/i,
 fr:/((?<!\p{L})merd|putain|(?<!\p{L})putes?(?!\p{L})|connard|connasse|salop|encul|(?<!\p{L})niqu|chier|(?<!\p{L})fout|bordel|couill|(?<!\p{L})bite(?!\p{L})|chatte|ta gueule|branl|emmerd|(?<!\p{L})con(?!\p{L})|(?<!\p{L})conne(?!\p{L})|b[aâ]tard|(?<!\p{L})cul(?!\p{L})|bander)/iu,
 es:/(joder|jodid|(?<!\p{L})co[ñn]o(?!\p{L})|coj[oó]n|cabr[oó]n|hostia|(?<!\p{L})put[ao]s?(?!\p{L})|gilipoll|mierda|carajo|pendej|(?<!\p{L})ching|(?<!\p{L})verga|polla(?!\p{L})|follar|(?<!\p{L})culo|cagar|me cago|hijo de puta|maric|(?<!\p{L})concha(?!\p{L})|capullo|co[ñn]azo)/iu,
 de:/(schei[ßs]|\barsch|fick|fotze|wichs|\bhure|schlampe|kacke|pisse|schwanz|titten|leck mich|scheiß)/i,
 nl:/(\bkut|klote|godver|verdomme|(?<!\p{L})tering|kanker|tyfus|\blul|shit|eikel|\bhoer|kloot|\bpik\b|fuck|neuk|sodemieter|kolere)/iu};
// mild everyday exclamations: allowed, but only when the item is marked "mild": true (the app then shows the tag "mild exclamation")
const MILD={it:/\b(madonna)\b/i,de:/\b(mist|verdammt|verflucht)\b/i,nl:/\b(jezus|gadver|gatver)\b/i}[CODE]||null;
const SWEAR=SW[CODE]||SW.it;
function vColl(x){const e=[];if(!it(x.it))e.push("it");if(!CATS.includes(x.cat))e.push("cat must be one of "+CATS.join("/"));if(!TYPES.includes(x.type))e.push("type must be one of "+TYPES.join("/"));if(!REG.includes(x.register))e.push("register must be "+REG.join("/"));
  if(!en(x.en))e.push("en");if(!ru(x.ru))e.push("ru");if(!en(x.use_en))e.push("use_en");if(!ru(x.use_ru))e.push("use_ru");if(!it(x.ex))e.push("ex (target language)");if(!en(x.ex_en))e.push("ex_en");if(!ru(x.ex_ru))e.push("ex_ru");
  if(x.full!==undefined&&!it(x.full))e.push("full");if((x.lit_en||x.lit_ru)&&!(en(x.lit_en)&&ru(x.lit_ru)))e.push("lit_en+lit_ru together");if((x.origin_en||x.origin_ru)&&!(en(x.origin_en)&&ru(x.origin_ru)))e.push("origin_en+origin_ru together");
  if(x.region!==undefined&&!it(x.region))e.push("region");if(SWEAR.test([x.it,x.full,x.ex].join(" ")))e.push("no swearing or vulgar words");if(MILD&&MILD.test([x.it,x.full,x.ex].join(" "))&&x.mild!==true)e.push('mild exclamation: add "mild": true');if(x.mild!==undefined&&x.mild!==true)e.push("mild must be true or absent");return e;}
function vOpt(o,w){const e=[];if(!it(o.it))e.push(w+".it");if(!en(o.en))e.push(w+".en");if(!ru(o.ru))e.push(w+".ru");if(!en(o.note_en))e.push(w+".note_en");if(!ru(o.note_ru))e.push(w+".note_ru");if(!it(o.ex))e.push(w+".ex");if(!en(o.ex_en))e.push(w+".ex_en");if(!ru(o.ex_ru))e.push(w+".ex_ru");return e;}
function vUp(x){const e=[];if(!it(x.base))e.push("base");if(!["A2","B1","B2"].includes(x.base_level))e.push("base_level A2/B1/B2");if(!["verb","adjective","noun","adverb","connector","phrase"].includes(x.pos))e.push("pos");
  if(!en(x.topic))e.push("topic (English)");if(!ru(x.topic_ru))e.push("topic_ru");if(!en(x.en))e.push("en");if(!ru(x.ru))e.push("ru");if(!it(x.base_ex))e.push("base_ex");if(!en(x.base_ex_en))e.push("base_ex_en");if(!ru(x.base_ex_ru))e.push("base_ex_ru");
  for(const k of ["colloquial","elegant"]){const a=x[k];if(!Array.isArray(a)||a.length<2||a.length>4){e.push(k+": 2-4 options");continue;}a.forEach((o,i)=>e.push(...vOpt(o,k+"["+i+"]")));}
  if(SWEAR.test(JSON.stringify(x)))e.push("no swearing or vulgar words");return e;}
const fp=k=>path.join(app,"packs",k+".json");const load=k=>fs.existsSync(fp(k))?JSON.parse(fs.readFileSync(fp(k),"utf8")):[];
const LOCK=()=>path.join(app,"packs",".xlock");
if(cmd==="add"&&kind==="cats"){const o=JSON.parse(fs.readFileSync(file,"utf8"));const bad=[];const F=["en","sum_en","rt_en","rb_en"];for(const[k,v]of Object.entries(o)){if(!/^[a-z]+$/.test(k))bad.push(k+": key a-z");for(const f of F){if(!en(v[f]))bad.push(k+"."+f);if(!ru(v[f.replace("_en","_ru").replace(/^en$/,"ru")]))bad.push(k+"."+f.replace("_en","_ru").replace(/^en$/,"ru"));}}
  if(Object.keys(o).length<6)bad.push("at least 6 categories");if(bad.length){console.log("REJECTED: "+bad.join("; "));process.exit(1);}fs.writeFileSync(path.join(app,"packs","colloquial-cats.json"),JSON.stringify(o,null,1));console.log("cats saved: "+Object.keys(o).join(", "));process.exit(0);}
if(cmd==="add"){if(!(kind==="colloquial"||/^upgrade-C[12]$/.test(kind))){console.log("kind: cats | colloquial | upgrade-C1 | upgrade-C2");process.exit(1);}
  const items=JSON.parse(fs.readFileSync(file,"utf8"));for(let i=0;i<100;i++){try{fs.mkdirSync(LOCK());break;}catch(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,200);}}
  try{const cur=load(kind);const bad=[];let n=0;
    const seen=kind==="colloquial"?new Set(cur.map(x=>nz(x.it))):new Set([...load("upgrade-C1"),...load("upgrade-C2")].map(x=>nz(x.base)));
    for(const x of items){const e=kind==="colloquial"?vColl(x):vUp(x);const key=nz(kind==="colloquial"?x.it:x.base);if(seen.has(key))e.push("already there: "+key);if(e.length){bad.push((x.it||x.base||"?")+": "+e.join("; "));continue;}seen.add(key);cur.push(x);n++;}
    fs.writeFileSync(fp(kind),JSON.stringify(cur,null,1));console.log("added "+n+(bad.length?"\nREJECTED:\n  "+bad.join("\n  "):""));}finally{fs.rmdirSync(LOCK());}}
if(cmd==="list"){const a=kind;const appd=a||app;const L=k=>fs.existsSync(path.join(appd,"packs",k+".json"))?JSON.parse(fs.readFileSync(path.join(appd,"packs",k+".json"),"utf8")):[];
  console.log("colloquial: "+L("colloquial").map(x=>x.cat+":"+x.it).join(", "));console.log("upgrade-C1: "+L("upgrade-C1").map(x=>x.base).join(", "));console.log("upgrade-C2: "+L("upgrade-C2").map(x=>x.base).join(", "));}
if(cmd==="check"||cmd==="add"){const appd=cmd==="check"?kind:app;const L=k=>fs.existsSync(path.join(appd,"packs",k+".json"))?JSON.parse(fs.readFileSync(path.join(appd,"packs",k+".json"),"utf8")):[];
  const c=L("colloquial");const by={};for(const x of c)by[x.cat]=(by[x.cat]||0)+1;console.log("colloquial "+c.length+" "+JSON.stringify(by)+" | upgrade-C1 "+L("upgrade-C1").length+" | upgrade-C2 "+L("upgrade-C2").length);}
