// Richer explanations for the difficult expressions of the CILS C2 app (packs/expr.json, keyed by lemma).
//   node cils-c2/expr-tool.js list <part 1-4>     multiword expressions of that quarter still without details: key | English | context
//   node cils-c2/expr-tool.js words               single words (you may enrich figurative ones or ones with a real story)
//   node cils-c2/expr-tool.js add <file.json>     JSON array of {key, lit_en, lit_ru, equiv_en, equiv_ru, use_en, use_ru, ex, ex_en, ex_ru, origin_en?, origin_ru?}
//   node cils-c2/expr-tool.js check               coverage
const fs=require("fs"),path=require("path");const dir=path.join(__dirname,"packs");const OUT=path.join(dir,"expr.json");const LOCK=path.join(dir,".lock");
const [,,cmd,arg]=process.argv;
const nz=s=>String(s||"").toLowerCase().replace(/[’`´]/g,"'").replace(/\s+/g," ").replace(/^[\s"«»„“]+|[\s.,!?;:"«»“”]+$/g,"").trim();
function all(){const m=new Map();for(const f of fs.readdirSync(dir).filter(f=>/^(ascolto|lettura|strutture|scritta|orale|mock-\d)\.json$/.test(f)).sort()){const d=JSON.parse(fs.readFileSync(path.join(dir,f),"utf8"));const xs=Array.isArray(d)?d:Object.values(d.sections).flat();
  for(const x of xs)for(const g of x.gloss||[]){const k=nz(g.lemma||g.w);if(m.has(k))continue;const src=[x.text,x.model_it,x.task_it,...(x.paragraphs||[]),...(x.segments||[]),...((x.items||[]).map(i=>i.sentence||i.source||""))].filter(Boolean).join(" ");
    const i=src.indexOf(g.w);let ctx="";if(i>=0){const a=Math.max(src.lastIndexOf(".",i)+1,i-140),b=src.indexOf(".",i+g.w.length);ctx=src.slice(a,b<0?i+160:Math.min(b+1,i+200)).trim();}m.set(k,{key:k,w:g.w,en:g.en,ru:g.ru,ctx,src:x.id});}}return m;}
const load=()=>fs.existsSync(OUT)?JSON.parse(fs.readFileSync(OUT,"utf8")):{};
const cyr=s=>/[Ѐ-ӿ]/.test(s||"");
if(cmd==="list"||cmd==="words"){const m=all();const E=load();const multi=[...m.values()].filter(e=>cmd==="list"?e.key.split(" ").length>=2:e.key.split(" ").length===1).sort((a,b)=>a.key.localeCompare(b.key,"it"));
  let part=multi;if(cmd==="list"){const p=+arg;if(!(p>=1&&p<=4)){console.log("part 1-4");process.exit(1);}const q=Math.ceil(multi.length/4);part=multi.slice((p-1)*q,p*q);}
  for(const e of part){if(E[e.key])continue;console.log(e.key+" | "+e.en+(cmd==="list"?" | "+e.ctx:""));}
  console.log("--- "+part.filter(e=>!E[e.key]).length+" without details");}
else if(cmd==="add"){const m=all();const items=JSON.parse(fs.readFileSync(arg,"utf8"));const bad=[];const ok=[];
  for(const x of items){const err=[];const k=nz(x.key);if(!m.has(k))err.push("key not in any glossary");
    for(const f of ["lit_en","equiv_en","use_en","ex","ex_en"])if(!x[f]||typeof x[f]!=="string")err.push("missing "+f);
    for(const f of ["lit_ru","equiv_ru","use_ru","ex_ru"])if(!cyr(x[f]))err.push(f+" must be Russian");
    for(const f of ["lit_en","equiv_en","use_en","ex_en","origin_en"])if(x[f]&&(cyr(x[f])||/\brussian\b/i.test(x[f])))err.push(f+" has Cyrillic or mentions Russian");
    if(cyr(x.ex))err.push("ex must be Italian");if(!!x.origin_en!==!!x.origin_ru)err.push("origin_en and origin_ru go together");if(x.origin_ru&&!cyr(x.origin_ru))err.push("origin_ru must be Russian");
    if(err.length)bad.push((x.key||"?")+": "+err.join("; "));else ok.push([k,x]);}
  for(let i=0;i<100;i++){try{fs.mkdirSync(LOCK);break;}catch(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,200);}}
  try{const E=load();for(const[k,x] of ok){const o={};for(const f of ["lit_en","lit_ru","equiv_en","equiv_ru","use_en","use_ru","ex","ex_en","ex_ru","origin_en","origin_ru"])if(x[f])o[f]=String(x[f]).trim();E[k]=o;}fs.writeFileSync(OUT,JSON.stringify(E,null,1));}finally{fs.rmdirSync(LOCK);}
  console.log("added "+ok.length+(bad.length?"\nREJECTED:\n  "+bad.join("\n  "):""));}
if(cmd==="check"||cmd==="add"){const m=all();const E=load();const multi=[...m.keys()].filter(k=>k.split(" ").length>=2);const q=Math.ceil(multi.sort((a,b)=>a.localeCompare(b,"it")).length/4);
  console.log("expressions with details: "+multi.filter(k=>E[k]).length+"/"+multi.length+" ["+[0,1,2,3].map(p=>multi.slice(p*q,(p+1)*q).filter(k=>E[k]).length+"/"+multi.slice(p*q,(p+1)*q).length).join(", ")+"]; single words with details: "+Object.keys(E).filter(k=>k.split(" ").length===1).length+"; with history: "+Object.values(E).filter(o=>o.origin_en).length);}
