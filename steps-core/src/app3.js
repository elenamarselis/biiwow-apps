
/* ---------- level test: 20 questions from A1 up, recommended level + levels worth revising ---------- */
Object.assign(T.en,{ptCardTitle:"Test my level",ptCardText:"Questions from A1 upwards. You get a recommended level and a list of what to revise. Choose the length: the more questions you answer, the more precise our recommendation.",ptLen:n=>`${n} questions`,ptLenD:n=>n<=20?"~5 min · quick estimate":n<=50?"~12 min · more precise":"~25 min · most precise",ptBased:n=>`Based on ${n} questions.`,ptMorePrecise:"For a more precise recommendation, take the longer test:",ptChoose:"Choose the test length",ptStart:"Start the test",ptRetake:"Take the test again",
  ptLast:(l,d)=>`Last test: ${l} · ${d}`,ptQ:(i,n)=>`Question ${i} of ${n}`,ptWordQ:"What does this word mean?",ptGramQ:"Choose the correct answer",ptDontKnow:"I don't know",ptQuit:"Stop the test",
  ptNeedNet:"The test needs every level once. Connect to the internet and try again.",ptResultEyebrow:"Your level test",ptRec:(l,n)=>`Recommended level: ${l} · ${n}`,
  ptRecText:(l,below,rev)=>below?(rev?`Start studying at ${l}. You mostly know ${below}; revise the points below.`:`Start studying at ${l}. You already know ${below} well.`):`Start at ${l}: this is the right place to begin.`,ptTop:(l)=>`You passed every level. Keep polishing ${l}.`,
  ptPerLevel:"Result by level",ptRevise:"Worth revising",ptNoRevise:"No gaps in the levels below your recommended level.",ptReviseWords:"Words",ptReviseGrammar:"Grammar",ptOpen:"Open",
  ptGoLevel:l=>`Start studying at ${l}`,ptHome:"Back to home",ptCorrect:(c,n)=>`${c} of ${n}`,ptAbove:"You also got some higher-level questions right: a good sign for later."});
Object.assign(T.ru,{ptCardTitle:"Проверить мой уровень",ptCardText:"Вопросы от A1 и выше. Вы получите рекомендованный уровень и список того, что стоит повторить. Выберите длину теста: чем больше вопросов, тем точнее наша рекомендация.",ptLen:n=>`${n} вопросов`,ptLenD:n=>n<=20?"~5 мин · быстрая оценка":n<=50?"~12 мин · точнее":"~25 мин · самая точная",ptBased:n=>`По результатам ${n} вопросов.`,ptMorePrecise:"Для более точной рекомендации пройдите тест подлиннее:",ptChoose:"Выберите длину теста",ptStart:"Начать тест",ptRetake:"Пройти тест снова",
  ptLast:(l,d)=>`Последний тест: ${l} · ${d}`,ptQ:(i,n)=>`Вопрос ${i} из ${n}`,ptWordQ:"Что значит это слово?",ptGramQ:"Выберите правильный ответ",ptDontKnow:"Не знаю",ptQuit:"Прервать тест",
  ptNeedNet:"Для теста нужны все уровни. Подключитесь к интернету и попробуйте снова.",ptResultEyebrow:"Тест уровня",ptRec:(l,n)=>`Рекомендуемый уровень: ${l} · ${n}`,
  ptRecText:(l,below,rev)=>below?(rev?`Начните заниматься с уровня ${l}. ${below} вы в основном знаете, но повторите пункты ниже.`:`Начните заниматься с уровня ${l}. ${below} вы уже знаете хорошо.`):`Начните с уровня ${l}: это правильная отправная точка.`,ptTop:(l)=>`Вы прошли все уровни. Продолжайте совершенствовать ${l}.`,
  ptPerLevel:"Результат по уровням",ptRevise:"Стоит повторить",ptNoRevise:"В уровнях ниже рекомендованного пробелов нет.",ptReviseWords:"Слова",ptReviseGrammar:"Грамматика",ptOpen:"Открыть",
  ptGoLevel:l=>`Заниматься с уровня ${l}`,ptHome:"На главную",ptCorrect:(c,n)=>`${c} из ${n}`,ptAbove:"Вы ответили правильно и на некоторые вопросы более высоких уровней: хороший знак на будущее."});
const PT_SIZES=[20,50,100],hasCyr=s=>/[Ѐ-ӿ]/.test(String(s||""));
const ptOpt=w=>UI==="en"&&LANG.code==="en"?(w.def||TR(w)):String(TR(w));
function ptPlan(N){const n=LEVELS.length,base=Math.floor(N/n);const c=LEVELS.map(()=>base);let r=N-base*n;const mid=[...LEVELS.keys()].sort((a,b)=>Math.abs(a-(n-1)/2)-Math.abs(b-(n-1)/2));for(const i of mid){if(!r)break;c[i]++;r--;}return c;}
function ptWordQ(level,v,used){const pool=shuffle(v.filter(w=>w.pos!=="phrase"&&!used.has(w.id)&&ptOpt(w)));const w=pool[0];if(!w)return null;used.add(w.id);
  const key=x=>norm(ptOpt(x));let d=shuffle(v.filter(x=>x.id!==w.id&&x.pos===w.pos&&key(x)!==key(w)));if(d.length<3)d=d.concat(shuffle(v.filter(x=>x.id!==w.id&&x.pos!==w.pos&&key(x)!==key(w))));
  const opts=[w];for(const x of d){if(opts.length>=4)break;if(!opts.some(o=>key(o)===key(x)))opts.push(x);}const sh=shuffle(opts);
  return {level,kind:"w",item:w,options:sh.map(ptOpt),answer:sh.indexOf(w)};}
function ptGramQ(level,g,used){const all=[];for(const s of g.sections)for(const e0 of s.exercises){const e=EXO(e0);if(e.type==="mc"&&Array.isArray(e.options)&&e.options.length>=3&&(UI==="ru"||(!hasCyr(e.q)&&!e.options.some(hasCyr)))&&!used.has(e0))all.push({s,e,e0});}
  const fresh=all.filter(c=>!used.has(c.s.id));const pick=shuffle(fresh.length?fresh:all)[0];if(!pick)return null;used.add(pick.s.id);used.add(pick.e0);return {level,kind:"g",sec:pick.s,ex:pick.e,q:pick.e.q,options:pick.e.options.map(String),answer:pick.e.answer};}
async function ptBuild(N){const [vs,gs]=await Promise.all([Promise.all(LEVELS.map(vocabFor)),Promise.all(LEVELS.map(grammarFor))]);if(vs.some(x=>!x)||gs.some(x=>!x))return null;
  const plan=ptPlan(N),qs=[];LEVELS.forEach((L,i)=>{const k=plan[i],ng=Math.floor(k/2),nw=k-ng,uw=new Set(),ug=new Set();const lv=[];
    for(let j=0;j<ng;j++){const q=ptGramQ(L,gs[i],ug);if(q)lv.push(q);}while(lv.length<k){const q=ptWordQ(L,vs[i],uw);if(!q)break;lv.push(q);}
    qs.push(...shuffle(lv));});return qs;}
// adaptive: start in the middle, six questions per level (two typed gap sentences, two grammar, two words), move up or down, stop at the first level under 60%
async function ptAdaptBlock(A,li){const L=LEVELS[li];const[v,g]=await Promise.all([vocabFor(L),grammarFor(L)]);if(!v||!g)return [];const gp=typeof gapFor==="function"?await gapFor(L):null;const out=[];A.ug[L]=A.ug[L]||new Set();A.uw[L]=A.uw[L]||new Set();
  if(gp){const nw=gp.filter(x=>x.kind!=="word"&&String(x.text).includes("___"));for(const x of shuffle(nw.length>=2?nw:gp.filter(x=>String(x.text).includes("___"))).slice(0,2))out.push({level:L,kind:"f",gap:x});}
  for(let j=0;j<2;j++){const q=ptGramQ(L,g,A.ug[L]);if(q)out.push(q);}while(out.length<6){const q=ptWordQ(L,v,A.uw[L]);if(!q)break;out.push(q);}return shuffle(out);}
async function ptAdaptNext(P){const A=P.adapt,li=A.cur,L=LEVELS[li];const blk=P.answers.filter(a=>a.level===L);const ok=blk.length&&blk.filter(a=>a.ok).length/blk.length>=0.6;
  if(ok){A.pass[li]=1;if(li===LEVELS.length-1){A.top=true;A.rec=L;return;}if(A.fail[li+1]){A.rec=LEVELS[li+1];return;}A.cur=li+1;}else{A.fail[li]=1;if(li===0||A.pass[li-1]){A.rec=L;return;}A.cur=li-1;}
  const more=await ptAdaptBlock(A,A.cur);if(!more.length){A.rec=LEVELS[A.cur];return;}P.qs.push(...more);}
function ptFillQ(area,q,finish){const x=q.gap;const[a,b]=String(x.text).split("___");const inp=el("input",{type:"text",autocomplete:"off",autocapitalize:"off",spellcheck:"false",lang:LANG.code,style:"display:inline-block;width:"+Math.max(6,Math.min(18,(x.answer[0]||"").length+3))+"ch;font:inherit;padding:2px 8px;margin:2px 4px;border:0;border-bottom:2px solid var(--accent);background:var(--accent-soft);border-radius:6px;text-align:center"});
  area.append(el("div",{class:"eyebrow"},t("ptFillQ")),el("div",{class:"prompt",style:"text-align:left"},el("div",{style:"font-size:1.2rem;line-height:2.1",lang:LANG.code},a,inp,b,x.kind==="form"&&x.lemma?el("span",{class:"muted",style:"margin-left:6px"},"("+x.lemma+")"):null),x.kind==="word"?el("div",{class:"small"},UI==="ru"?x.clue_ru:x.clue_en):null));
  const fb=el("div",{style:"min-height:1.5em;text-align:center;font-weight:700"});const none={children:[]};const settle=ok=>{if(inp.disabled)return;inp.disabled=true;fb.textContent=(ok?"✓ ":"✗ ")+x.answer[0];fb.style.color=ok?"var(--good)":"var(--bad)";finish(ok,null,none);};
  const chk=()=>{const strict=!["A1","A2"].includes(q.level);const v=gapN(inp.value);settle(!!v&&x.answer.some(s=>gapN(s)===v||(!strict&&gapLoose(s)===gapLoose(inp.value))));};inp.onkeydown=e=>{if(e.key==="Enter")chk();};
  area.append(el("div",{class:"row",style:"gap:8px;justify-content:center"},el("button",{class:"btn primary",onclick:chk},t("check")),el("button",{class:"btn ghost",onclick:()=>settle(false)},t("ptDontKnow"))),fb);setTimeout(()=>inp.focus(),50);}
async function ptStart(N){const AD=N==="adapt";N=PT_SIZES.includes(N)?N:20;if(S.view==="play"||S.view==="gtest")return;const tok={loading:true};S.pt=tok;go("ptest");const A=AD?{cur:Math.min(2,LEVELS.length-1),pass:{},fail:{},ug:{},uw:{},rec:null,top:false}:null;const qs=AD?await ptAdaptBlock(A,A.cur):await ptBuild(N);if(S.pt!==tok||S.view!=="ptest")return;if(!qs||!qs.length){S.pt=null;toast(t("ptNeedNet"),4000);go("home");return;}S.pt={qs,i:0,answers:[],adapt:A};render();}
function viewPTest(w){const P=S.pt;if(!P){go("home");return;}if(P.loading){w.append(el("p",{class:"muted"},t("loading")));return;}
  const q=P.qs[P.i],n=P.qs.length;
  w.append(el("div",{class:"row between",style:"align-items:center"},el("span",{class:"small",style:"font-weight:700"},P.adapt?t("ptQA",P.i+1):t("ptQ",P.i+1,n)),el("button",{class:"btn ghost",style:"padding:6px 10px",onclick:()=>{S.pt=null;go("home");}},t("ptQuit"))));
  w.append(el("div",{style:"height:6px;border-radius:99px;background:var(--line,#e8e0d6);overflow:hidden;margin:6px 0 14px"},el("div",{style:"height:100%;width:"+(P.adapt?Math.min(95,Math.round(P.i/(LEVELS.length*4)*100)):Math.round(P.i/n*100))+"%;background:var(--accent)"})));
  const area=el("div",{class:"stack"});w.append(area);let done=false;
  const finish=(ok,btn,grid)=>{if(done)return;done=true;P.answers.push({...q,ok});if(btn)btn.classList.add(ok?"right":"wrong");[...grid.children].forEach((b,j)=>{if(j===q.answer)b.classList.add("right");else if(b!==btn)b.classList.add("dim");});
    if(q.kind==="w")Voice.speak(q.item.en);setTimeout(async()=>{if(S.pt!==P)return;P.i++;if(P.i>=P.qs.length&&P.adapt){await ptAdaptNext(P);if(S.pt!==P)return;}if(P.i>=P.qs.length)ptFinish();else render();},ok?700:1500);};
  if(q.kind==="f"){ptFillQ(area,q,finish);return;}
  if(q.kind==="w"){area.append(el("div",{class:"eyebrow"},t("ptWordQ")),el("div",{class:"prompt"},el("div",{class:"row",style:"justify-content:center;gap:12px"},enEl(q.item,"target xl"),spkBtn(q.item.en)),q.item.ipa?el("div",{class:"ipa"},"/"+q.item.ipa+"/"):null));}
  else area.append(el("div",{class:"eyebrow"},t("ptGramQ")),el("div",{class:"prompt"},el("div",{style:"font-size:1.15rem",lang:LANG.code},q.q)));
  const grid=el("div",{class:"answers"});q.options.forEach((o,j)=>grid.append(el("button",{class:"ans",lang:q.kind==="g"?LANG.code:null,onclick:e=>finish(j===q.answer,e.currentTarget,grid)},o)));area.append(grid);
  area.append(el("button",{class:"btn ghost",style:"align-self:center",onclick:()=>finish(false,null,grid)},t("ptDontKnow")));}
function ptScore(answers){const by={};for(const L of LEVELS)by[L]={c:0,n:0};for(const a of answers){by[a.level].n++;if(a.ok)by[a.level].c++;}
  const pass=L=>by[L].n&&by[L].c/by[L].n>=0.66;let rec=LEVELS.find(L=>!pass(L))||null;return {by,rec,top:!rec};}
function ptFinish(){const P=S.pt;const sc=ptScore(P.answers);if(P.adapt){sc.top=!!P.adapt.top;sc.rec=sc.top?null:P.adapt.rec;}const rec=sc.rec||LEVELS[LEVELS.length-1];
  S.doc.placement={app:LANG.code,at:Date.now(),n:P.qs.length,level:rec,top:sc.top,by:sc.by,adaptive:!!P.adapt,miss:P.answers.filter(a=>!a.ok&&a.kind!=="f").map(a=>a.kind==="w"?{level:a.level,kind:"w",id:a.item.id,en:a.item.en,tr:ptOpt(a.item)}:{level:a.level,kind:"g",sid:a.sec.id,title_en:a.sec.title_en,title_ru:a.sec.title_ru})};
  touch();S.pt=null;go("ptresult");}
function viewPTResult(w){const R=S.doc.placement;if(!R){go("home");return;}const rec=R.level,ri=LEVELS.indexOf(rec);
  const below=LEVELS.slice(0,R.top?LEVELS.length:ri);const belowTxt=below.length?(below.length>1?below[0]+"–"+below[below.length-1]:below[0]):"";
  w.append(el("div",{},el("p",{class:"eyebrow"},t("ptResultEyebrow")),el("h1",{},t("ptRec",rec,t("level"+rec))),el("p",{class:"muted"},R.top?t("ptTop",rec):t("ptRecText",rec,belowTxt,(R.miss||[]).some(m=>LEVELS.indexOf(m.level)<ri)))));
  const rows=el("div",{class:"stack"});for(const L of LEVELS){const s=R.by[L]||{c:0,n:0};const r=s.n?s.c/s.n:0;const cls=r>=0.66?"good":r>=0.34?"gold":"bad";
    rows.append(el("div",{class:"row",style:"gap:10px;align-items:center"},el("span",{class:"tag",style:"min-width:2.6em;text-align:center"+(L===rec?";background:var(--accent);color:#fff":"")},L),
      el("div",{style:"flex:1;height:10px;border-radius:99px;background:var(--line,#e8e0d6);overflow:hidden"},el("div",{style:"height:100%;width:"+Math.round(r*100)+"%;background:var(--"+(cls==="good"?"good":cls==="gold"?"gold":"bad")+",var(--accent))"})),
      s.n?el("span",{class:"tag "+cls},t("ptCorrect",s.c,s.n)):el("span",{class:"tag"},"–")));}
  w.append(section(t("ptPerLevel"),el("div",{class:"card"},rows)));
  const rev=el("div",{class:"stack"});const lowMiss=(R.miss||[]).filter(m=>R.top||LEVELS.indexOf(m.level)<ri);
  if(!lowMiss.length)rev.append(el("div",{class:"card flat"},el("span",{class:"small"},t("ptNoRevise"))));
  for(const L of LEVELS){const ms=lowMiss.filter(m=>m.level===L);if(!ms.length)continue;const ws=ms.filter(m=>m.kind==="w"),gs=ms.filter(m=>m.kind==="g");const card=el("div",{class:"card stack"},el("div",{class:"row between"},el("h3",{},L+" · "+t("level"+L)),el("span",{class:"tag bad"},t("ptCorrect",R.by[L].c,R.by[L].n))));
    if(ws.length)card.append(el("div",{},el("p",{class:"eyebrow"},t("ptReviseWords")),...ws.map(m=>el("div",{class:"small"},el("b",{lang:LANG.code},m.en)," — "+m.tr)),el("button",{class:"btn ghost",style:"margin-top:6px",onclick:()=>{S.level=L;touch();go("words");}},t("ptOpen")+" · "+t("words")+" "+L)));
    if(gs.length)card.append(el("div",{},el("p",{class:"eyebrow"},t("ptReviseGrammar")),...gs.map(m=>el("div",{class:"row between",style:"gap:8px"},el("span",{class:"small"},UI==="ru"?m.title_ru:m.title_en),el("button",{class:"btn ghost",onclick:()=>{S.level=L;touch();go("gsection",{sid:m.sid});}},t("ptOpen"))))));
    rev.append(card);}
  w.append(section(t("ptRevise"),rev));
  w.append(section(t("ptRetake"),el("div",{class:"stack",style:"gap:6px"},el("p",{class:"muted small"},(R.n?t("ptBased",R.n)+" ":"")+((R.n||20)<100?t("ptMorePrecise"):"")),ptSizeButtons(false))));
  const above=LEVELS.slice(ri+1).some(L=>R.by[L]&&R.by[L].c>0);if(!R.top&&above)w.append(el("p",{class:"muted small"},t("ptAbove")));
  w.append(el("div",{class:"row",style:"gap:8px;flex-wrap:wrap;margin-top:8px"},el("button",{class:"btn primary",onclick:()=>{S.level=rec;touch();go("home");}},t("ptGoLevel",rec)),el("button",{class:"btn ghost",onclick:()=>go("home")},t("ptHome"))));}
function ptSizeButtons(primary){const bs="flex-direction:column;align-items:flex-start;text-align:left;padding:10px 14px;height:auto";return el("div",{class:"grid2",style:"gap:8px"},el("button",{class:"btn"+(primary?" primary":""),style:bs,onclick:()=>ptStart("adapt")},el("b",{},t("ptAd")),el("span",{class:"small",style:"opacity:.8;font-weight:600"},t("ptAdD"))),...PT_SIZES.map(n=>el("button",{class:"btn",style:"flex-direction:column;align-items:flex-start;text-align:left;padding:10px 14px;height:auto",onclick:()=>ptStart(n)},el("b",{},t("ptLen",n)),el("span",{class:"small",style:"opacity:.8;font-weight:600"},t("ptLenD",n)))));}
function ptHomeCard(){const R=S.doc&&S.doc.placement;const d=R?new Date(R.at).toLocaleDateString(UI==="ru"?"ru-RU":"en-GB"):"";
  return el("div",{class:"card stack",style:R?"":"border:2px solid var(--accent)"},el("div",{class:"row between"},el("h3",{},t("ptCardTitle")),R?el("span",{class:"tag"},t("ptLast",R.level,d)):null),el("p",{class:"muted small"},t("ptCardText")),
    ptSizeButtons(!R),R?el("button",{class:"btn ghost",style:"align-self:flex-start",onclick:()=>go("ptresult")},t("ptRec",R.level,t("level"+R.level))):null);}
const EXTRA_VIEWS={ptest:viewPTest,ptresult:viewPTResult};
{const _go=go;go=function(v,e){if(v!=="ptest")S.pt=null;if(v!=="gtest"&&v!=="gresults"&&S.test&&!S.test.summary)S.test=null;_go(v,e);};}
{const _home=viewHome;viewHome=function(w){const r=_home(w);const R=S.doc&&S.doc.placement;const c=ptHomeCard();const qs=w.querySelector(".quick");const sec=qs&&qs.closest("section");if(sec){if(R)sec.after(c);else sec.before(c);}else w.append(c);return r;};}
