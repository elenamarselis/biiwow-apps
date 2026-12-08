// CILS C2 content tool.  node cils-c2/tool.js add <module> <file.json>   (module: ascolto|lettura|strutture|scritta|orale)
//                       node cils-c2/tool.js addmock <n> <section> <file.json>   (n: 1-4, section: module name)
//                       node cils-c2/tool.js check   → validates everything and prints counts; OK when complete
const fs=require("fs"),path=require("path");const D=path.join(__dirname,"packs");const [,,cmd,a1,a2,a3]=process.argv;
const MODS=["ascolto","lettura","strutture","scritta","orale"];const cyr=s=>/[Ѐ-ӿ]/.test(String(s||""));
const TYPES={ascolto:["mc","tfn","presence"],lettura:["mc","tfn","presence","match","order"],strutture:["cloze","cloze_mc","transform","error","wordform"],scritta:["writing"],orale:["speaking"]};
const load=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f,"utf8")):null;
const words=s=>String(s||"").split(/\s+/).filter(Boolean).length;
function exp(i,p,e){if(!i.explain_en||cyr(i.explain_en))e.push(p+": explain_en missing or has Cyrillic");if(!i.explain_ru||!cyr(i.explain_ru))e.push(p+": explain_ru missing or not Russian");}
function problems(x,mod){const e=[];const t=x.type;if(!TYPES[mod].includes(t))e.push("type "+t+" not allowed in "+mod);
  for(const k of["title_it","title_en","title_ru","instr_it","instr_en","instr_ru"])if(!x[k])e.push("missing "+k);
  if(x.title_en&&cyr(x.title_en)||x.instr_en&&cyr(x.instr_en))e.push("English field has Cyrillic");if(x.title_ru&&!cyr(x.title_ru)||x.instr_ru&&!cyr(x.instr_ru))e.push("Russian field not Russian");
  const g=x.gloss||[];const needG=["mc","tfn","presence","match","order","cloze","cloze_mc"].includes(t)?8:3;if(g.length<needG)e.push(`gloss: need at least ${needG} complex words`);
  g.forEach((w,j)=>{if(!w.w||!w.en||!w.ru||cyr(w.en)||!cyr(w.ru))e.push("gloss "+j+" needs w, en (English), ru (Russian)");});
  const textT=["mc","tfn","presence","cloze","cloze_mc"];if(textT.includes(t)&&mod!=="strutture"&&words(x.text)<(mod==="ascolto"?220:350))e.push("text too short for C2 ("+words(x.text)+" words)");
  for(const w of g)if(x.text&&!String(x.text).includes(w.w)&&!(x.paragraphs||x.segments||[]).join(" ").includes(w.w)&&!JSON.stringify(x.items||[]).includes(w.w)&&!String(x.model_it||"").includes(w.w))e.push("gloss word not found in the exercise: "+w.w);
  const it=x.items||[];
  if(t==="mc"){if(it.length<5)e.push("mc: need ≥5 items");it.forEach((i,j)=>{if(!i.q||!Array.isArray(i.options)||i.options.length!==4||!(i.answer>=0&&i.answer<4))e.push("item "+j+": q, 4 options, answer 0-3");exp(i,"item "+j,e);});}
  if(t==="tfn"){if(it.length<6)e.push("tfn: need ≥6 items");if(!it.some(i=>i.answer==="ND"))e.push("tfn: include at least one ND");it.forEach((i,j)=>{if(!i.s||!["V","F","ND"].includes(i.answer))e.push("item "+j+": s and answer V|F|ND");exp(i,"item "+j,e);});}
  if(t==="presence"){if(it.length<8)e.push("presence: need ≥8 statements");const p=it.filter(i=>i.present).length;if(p<3||p>it.length-3)e.push("presence: mix present/absent (≥3 each)");it.forEach((i,j)=>{if(!i.s||typeof i.present!=="boolean")e.push("item "+j+": s and present true/false");exp(i,"item "+j,e);});}
  if(t==="match"){const P=x.paragraphs||[],H=x.headings||[];if(P.length<5||H.length<P.length+1)e.push("match: ≥5 paragraphs and ≥1 extra heading");if(words(P.join(" "))<350)e.push("match: paragraphs too short");if(it.length!==P.length)e.push("match: one item per paragraph");it.forEach((i,j)=>{if(!(i.p>=0&&i.p<P.length&&i.answer>=0&&i.answer<H.length))e.push("item "+j+": p and answer indexes");exp(i,"item "+j,e);});if(new Set(it.map(i=>i.answer)).size!==it.length)e.push("match: headings must be distinct");}
  if(t==="order"){const S=x.segments||[];if(S.length<6)e.push("order: ≥6 segments in the correct order");if(words(S.join(" "))<300)e.push("order: text too short");exp(x,"exercise",e);}
  if(t==="cloze"||t==="cloze_mc"){const n=(String(x.text).match(/\{\d+\}/g)||[]).length;if(n<8)e.push("cloze: need ≥8 gaps {1}…");if(it.length!==n)e.push("cloze: one item per gap");it.forEach((i,j)=>{if(i.n!==j+1)e.push("item "+j+": n must be "+(j+1));if(t==="cloze"&&(!Array.isArray(i.answers)||!i.answers.length))e.push("item "+j+": answers[]");if(t==="cloze_mc"&&(!Array.isArray(i.options)||i.options.length!==4||!(i.answer>=0&&i.answer<4)))e.push("item "+j+": 4 options + answer");exp(i,"item "+j,e);});}
  if(t==="transform"){if(it.length<6)e.push("transform: need ≥6 items");it.forEach((i,j)=>{if(!i.source||!i.task||!Array.isArray(i.answers)||!i.answers.length)e.push("item "+j+": source, task, answers[]");exp(i,"item "+j,e);});}
  if(t==="error"){if(it.length<6)e.push("error: need ≥6 items");it.forEach((i,j)=>{if(!i.sentence||!i.wrong||!String(i.sentence).includes(i.wrong)||!Array.isArray(i.correct)||!i.correct.length)e.push("item "+j+": sentence, wrong (exact substring), correct[]");exp(i,"item "+j,e);});}
  if(t==="wordform"){if(it.length<8)e.push("wordform: need ≥8 items");it.forEach((i,j)=>{if(!i.sentence||!String(i.sentence).includes("___")||!i.base||!Array.isArray(i.answers)||!i.answers.length)e.push("item "+j+": sentence with ___, base, answers[]");exp(i,"item "+j,e);});}
  if(t==="writing"){for(const k of["task_it","task_en","task_ru","genre","model_it"])if(!x[k])e.push("missing "+k);if(!(x.min_words>=120&&x.max_words>x.min_words))e.push("min_words/max_words");if(words(x.model_it)<x.min_words)e.push("model answer shorter than min_words");if(!(x.checklist_en||[]).length||!(x.checklist_ru||[]).length)e.push("checklist_en/ru");if((x.phrases||[]).length<6)e.push("≥6 phrases {it,en,ru}");}
  if(t==="speaking"){for(const k of["task_it","task_en","task_ru","kind","model_it"])if(!x[k])e.push("missing "+k);if(!(x.prep_sec>0&&x.speak_sec>0))e.push("prep_sec, speak_sec");if((x.prompts_it||[]).length<3)e.push("≥3 prompts_it");if((x.phrases||[]).length<6)e.push("≥6 phrases {it,en,ru}");}
  return e;}
const file=m=>path.join(D,m+".json"),mfile=n=>path.join(D,"mock-"+n+".json");
// simple lock so parallel writers do not overwrite each other
const LOCK=path.join(D,".lock");function lock(){const t0=Date.now();for(;;){try{fs.mkdirSync(LOCK);return;}catch(e){if(Date.now()-t0>60000){try{fs.rmdirSync(LOCK);}catch(_){}}const w=Date.now()+150;while(Date.now()<w);}}}
function unlock(){try{fs.rmdirSync(LOCK);}catch(e){}}
if(cmd==="add"||cmd==="addmock")lock();process.on("exit",unlock);
function add(list,items,mod,label){const ok=[],bad=[];for(const x of items){x.skill=mod;const p=problems(x,mod);if(p.length)bad.push((x.title_it||"?")+"\n     → "+p.slice(0,6).join("; "));else ok.push(x);}
  list.push(...ok);console.log(label+": added "+ok.length+(bad.length?", REJECTED "+bad.length+":\n  - "+bad.join("\n  - "):""));return list;}
if(cmd==="add"){if(!MODS.includes(a1))throw "module?";const L=load(file(a1))||[];add(L,JSON.parse(fs.readFileSync(a2,"utf8")),a1,a1);L.forEach((x,i)=>x.id=a1.slice(0,3)+String(i+1).padStart(3,"0"));fs.writeFileSync(file(a1),JSON.stringify(L,null,1));}
if(cmd==="addmock"){const n=+a1;if(!(n>=1&&n<=4)||!MODS.includes(a2))throw "addmock <1-4> <module> <file>";const M=load(mfile(n))||{id:"mock"+n,sections:{}};M.sections[a2]=M.sections[a2]||[];add(M.sections[a2],JSON.parse(fs.readFileSync(a3,"utf8")),a2,"mock "+n+" "+a2);M.sections[a2].forEach((x,i)=>x.id="m"+n+a2.slice(0,3)+(i+1));fs.writeFileSync(mfile(n),JSON.stringify(M,null,1));}
// totals
const NEED={ascolto:30,lettura:40,strutture:100,scritta:20,orale:20},MNEED={ascolto:3,lettura:3,strutture:4,scritta:2,orale:2};let all=true,tot=0;const rows=[];
for(const m of MODS){const L=load(file(m))||[];tot+=L.length;const errs=L.flatMap(x=>problems(x,m).map(p=>x.id+": "+p));const by={};L.forEach(x=>by[x.type]=(by[x.type]||0)+1);rows.push(`${m.padEnd(10)} ${String(L.length).padStart(3)}/${NEED[m]} ${JSON.stringify(by)}`+(errs.length?" ERRORS: "+errs.slice(0,3).join(" | "):""));if(L.length<NEED[m]||errs.length)all=false;}
for(let n=1;n<=4;n++){const M=load(mfile(n));const c=MODS.map(m=>((M&&M.sections[m])||[]).length);tot+=c.reduce((a,b)=>a+b,0);rows.push(`mock ${n}     `+MODS.map((m,i)=>m.slice(0,3)+" "+c[i]+"/"+MNEED[m]).join(", "));if(MODS.some((m,i)=>c[i]<MNEED[m]))all=false;}
const glos=new Set();for(const m of MODS)for(const x of load(file(m))||[])for(const w of x.gloss||[])glos.add((w.lemma||w.w).toLowerCase());
if(cmd==="check"||cmd==="add"||cmd==="addmock"){console.log(rows.join("\n"));console.log("total exercises "+tot+", glossary entries "+glos.size+(all?"\nOK":""));}
