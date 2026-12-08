
/* ================= CILS C2 — biiwow =================
   Builds on the shared Steps shell (login, sync, interface language, sound switch, offline).
   Packs: packs/<module>.json (practice) and packs/mock-<n>.json (trial exams). */
const MODS=["ascolto","lettura","strutture","scritta","orale"];
const MOD_ICON={ascolto:"🎧",lettura:"📖",strutture:"🧩",scritta:"✍️",orale:"🗣️"};
const MOCK_MIN={ascolto:30,lettura:60,strutture:50,scritta:120,orale:15};
Object.assign(T.en,{appSub:"CILS C2",scoreIt:"Save my score",home:"Home",practice:"Practice",mocks:"Mock exams",mywords:"My words",progress:"Progress",
  m_ascolto:"Listening",m_lettura:"Reading",m_strutture:"Language structures",m_scritta:"Writing",m_orale:"Speaking",
  md_ascolto:"Radio, lectures, interviews: multiple choice, true/false/not said, information present",md_lettura:"Essays, articles, literary prose: comprehension, headings, text reconstruction",md_strutture:"Cloze, multiple-choice cloze, rephrasing, error correction, word formation",md_scritta:"Argumentative essays, formal letters, reviews, reports — with model answers",md_orale:"Monologue and interaction tasks with timer, recording and model answers",
  homeTitle:"CILS C2 — your preparation",homeIntro:"Practise each part of the exam, take full mock exams, and build your own list of difficult words.",
  done:(d,n)=>`${d} of ${n} done`,avg:"average",continueBtn:"Continue",startMock:"Start mock exam",exercises:"exercises",
  t_mc:"Multiple choice",t_tfn:"True / false / not said",t_presence:"Information in the text",t_match:"Headings",t_order:"Text reconstruction",t_cloze:"Cloze",t_cloze_mc:"Multiple-choice cloze",t_transform:"Rephrasing",t_error:"Find and correct the error",t_wordform:"Word formation",t_writing:"Writing task",t_speaking:"Speaking task",
  all:"All",check:"Check answers",retry:"Try again",next:"Next exercise",back:"Back",score:(c,n)=>`${c} / ${n} correct`,yourAnswer:"Your answer",correctAns:"Correct answer",
  listen1:"▶ Listen",listenAgain:"▶ Listen again",stop:"■ Stop",slower:"Slower",normalSpeed:"Normal speed",listenNote:"In the exam you hear the text twice. The transcript appears after you check your answers.",transcript:"Transcript",soundOff:"Sound is off — turn it on with 🔇 at the top to listen.",noVoice:"No Italian voice on this device — the transcript is shown instead.",
  V:"True",F:"False",ND:"Not said",present:"In the text",absent:"Not in the text",chooseHeading:"Choose a heading…",dragHint:"Use the arrows to put the parts in the right order.",
  typeHere:"type here",tapWrong:"Tap the wrong word(s), then type the correction.",correction:"Correction",selected:"Selected",
  words:n=>`${n} words`,wordsRange:(a,b)=>`${a}–${b} words`,draftSaved:"Draft saved",showModel:"Show model answer",hideModel:"Hide model answer",selfCheck:"Self-assessment: tick what your text does",selfCheckSpeak:"Self-assessment: tick what your answer did",estScore:n=>`Estimated score: ${n} / 20`,usefulPhrases:"Useful phrases",modelAnswer:"Model answer",
  prep:"Preparation",speak:"Speaking",startPrep:"Start preparation",startSpeak:"Start speaking",record:"● Record",stopRec:"■ Stop recording",playRec:"▶ Play my recording",recNA:"Recording isn't available in this browser — practise aloud with the timer.",examinerQs:"Examiner's follow-up questions",listenModel:"▶ Listen to the model",
  gloss:"Difficult words",save:"☆ Save",saved:"★ Saved",savedToast:"Saved to My words",removedToast:"Removed from My words",
  mwTitle:"My words",mwIntro:"Difficult words and expressions you saved. Tap any highlighted word in a text to save it.",mwEmpty:"No saved words yet. Tap a highlighted word in any text, then ☆ Save.",flash:"Flashcards",quiz:"Quiz",typeIt:"Type it",allGloss:"All difficult words",fromEx:"from",remove:"Remove",tapFlip:"Tap to flip",known:"I knew it",unknown:"Not yet",finish:"Finish",
  mockIntro:"A complete CILS C2 trial: five sections, each timed like the real exam and scored out of 20. To pass you need at least 11 in every section.",mockSection:"Section",timeLeft:"Time left",submitSection:"Submit section",nextSection:"Next section",mockResult:"Mock exam result",passed:"Passed",notPassed:"Not passed yet",total:"Total",perSection:"Score by section",selfScored:"self-assessed",timeUp:"Time is up — the section was submitted.",resume:"Resume",restart:"Restart",lastResult:"Last result",notTaken:"Not taken yet",
  progTitle:"Your progress",byModule:"By module",mockHistory:"Mock exams",accuracy:"accuracy",exDone:"exercises done",savedWords:"saved words",
  loading:"Loading…",offlineNote:"Every module is saved on this device for offline use."});
Object.assign(T.ru,{appSub:"CILS C2",scoreIt:"Сохранить оценку",home:"Главная",practice:"Практика",mocks:"Пробные экзамены",mywords:"Мои слова",progress:"Прогресс",
  m_ascolto:"Аудирование",m_lettura:"Чтение",m_strutture:"Языковые структуры",m_scritta:"Письмо",m_orale:"Говорение",
  md_ascolto:"Радио, лекции, интервью: выбор ответа, верно/неверно/не сказано, информация в тексте",md_lettura:"Эссе, статьи, художественная проза: понимание, заголовки, восстановление текста",md_strutture:"Тексты с пропусками, выбор слова, перефразирование, исправление ошибок, словообразование",md_scritta:"Аргументативные эссе, официальные письма, рецензии, отчёты — с образцами ответов",md_orale:"Монолог и диалог с таймером, записью и образцом ответа",
  homeTitle:"CILS C2 — ваша подготовка",homeIntro:"Тренируйте каждую часть экзамена, проходите полные пробные экзамены и собирайте свой список трудных слов.",
  done:(d,n)=>`выполнено ${d} из ${n}`,avg:"в среднем",continueBtn:"Продолжить",startMock:"Начать пробный экзамен",exercises:"упражнений",
  t_mc:"Выбор ответа",t_tfn:"Верно / неверно / не сказано",t_presence:"Информация в тексте",t_match:"Заголовки",t_order:"Восстановление текста",t_cloze:"Текст с пропусками",t_cloze_mc:"Пропуски с выбором",t_transform:"Перефразирование",t_error:"Найдите и исправьте ошибку",t_wordform:"Словообразование",t_writing:"Письменное задание",t_speaking:"Устное задание",
  all:"Все",check:"Проверить",retry:"Ещё раз",next:"Следующее упражнение",back:"Назад",score:(c,n)=>`верно ${c} из ${n}`,yourAnswer:"Ваш ответ",correctAns:"Правильный ответ",
  listen1:"▶ Слушать",listenAgain:"▶ Слушать ещё раз",stop:"■ Стоп",slower:"Медленнее",normalSpeed:"Обычная скорость",listenNote:"На экзамене текст звучит дважды. Расшифровка появится после проверки ответов.",transcript:"Расшифровка",soundOff:"Звук выключен — включите его кнопкой 🔇 вверху, чтобы слушать.",noVoice:"На устройстве нет итальянского голоса — вместо аудио показан текст.",
  V:"Верно",F:"Неверно",ND:"Не сказано",present:"Есть в тексте",absent:"Нет в тексте",chooseHeading:"Выберите заголовок…",dragHint:"Стрелками расставьте части в правильном порядке.",
  typeHere:"впишите",tapWrong:"Нажмите на неверное слово(а), затем впишите исправление.",correction:"Исправление",selected:"Выбрано",
  words:n=>`${n} слов`,wordsRange:(a,b)=>`${a}–${b} слов`,draftSaved:"Черновик сохранён",showModel:"Показать образец",hideModel:"Скрыть образец",selfCheck:"Самопроверка: отметьте, что есть в вашем тексте",selfCheckSpeak:"Самопроверка: отметьте, что получилось в вашем ответе",estScore:n=>`Примерная оценка: ${n} / 20`,usefulPhrases:"Полезные фразы",modelAnswer:"Образец ответа",
  prep:"Подготовка",speak:"Ответ",startPrep:"Начать подготовку",startSpeak:"Начать говорить",record:"● Записать",stopRec:"■ Остановить запись",playRec:"▶ Прослушать запись",recNA:"В этом браузере запись недоступна — тренируйтесь вслух с таймером.",examinerQs:"Дополнительные вопросы экзаменатора",listenModel:"▶ Прослушать образец",
  gloss:"Трудные слова",save:"☆ Сохранить",saved:"★ Сохранено",savedToast:"Сохранено в «Мои слова»",removedToast:"Удалено из «Мои слова»",
  mwTitle:"Мои слова",mwIntro:"Сохранённые трудные слова и выражения. Нажмите на любое выделенное слово в тексте, чтобы сохранить его.",mwEmpty:"Пока ничего не сохранено. Нажмите на выделенное слово в любом тексте, затем ☆ Сохранить.",flash:"Карточки",quiz:"Тест",typeIt:"Написать",allGloss:"Все трудные слова",fromEx:"из",remove:"Удалить",tapFlip:"Нажмите, чтобы перевернуть",known:"Знал(а)",unknown:"Пока нет",finish:"Закончить",
  mockIntro:"Полный пробный экзамен CILS C2: пять частей, каждая с таймером, как на настоящем экзамене, и оценкой из 20. Для сдачи нужно не меньше 11 в каждой части.",mockSection:"Часть",timeLeft:"Осталось",submitSection:"Сдать часть",nextSection:"Следующая часть",mockResult:"Результат пробного экзамена",passed:"Сдано",notPassed:"Пока не сдано",total:"Итого",perSection:"Баллы по частям",selfScored:"самооценка",timeUp:"Время вышло — часть сдана.",resume:"Продолжить",restart:"Начать заново",lastResult:"Последний результат",notTaken:"Ещё не пройден",
  progTitle:"Ваш прогресс",byModule:"По модулям",mockHistory:"Пробные экзамены",accuracy:"точность",exDone:"упражнений выполнено",savedWords:"сохранённых слов",
  loading:"Загрузка…",offlineNote:"Все модули сохраняются на устройстве для работы без интернета."});
const E=(o,k)=>UI==="ru"?(o[k+"_ru"]||o[k+"_en"]):(o[k+"_en"]||o[k+"_ru"]);
const CP={};async function cilsPack(name){if(CP[name]!==undefined)return CP[name];try{const r=await fetch("packs/"+name+".json");CP[name]=r.ok?await r.json():null;}catch(e){CP[name]=null;}return CP[name];}
function cdoc(){const d=S.doc;d.cils=d.cils||{};const c=d.cils;c.ex=c.ex||{};c.mocks=c.mocks||{};c.saved=c.saved||{};c.drafts=c.drafts||{};return c;}
const nz=s=>String(s||"").toLowerCase().replace(/[’`´]/g,"'").replace(/\s+/g," ").replace(/^[\s"«»„“]+|[\s.,!?;:"«»“”]+$/g,"").trim();
const nzLoose=s=>nz(s).normalize("NFD").replace(/[̀-ͯ]/g,"");

/* ---------- shell: tabs, no level bar ---------- */
ICONS.practice='<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>';
ICONS.mocks='<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>';
ICONS.mywords='<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3.1-5.4 3.1 1.2-6-4.5-4.2 6.1-.7z"/></svg>';
TABS.length=0;TABS.push(["home","home"],["practice","practice"],["mocks","mocks"],["mywords","mywords"],["progress","progress"]);
{const _rs=renderShell;renderShell=function(){_rs();const lv=$("#levels");if(lv)lv.hidden=true;const tabs=$("#tabs");if(tabs&&S.doc){const map={module:"practice",ex:"practice",mock:"mocks",mockres:"mocks",mwpractice:"mywords"};[...tabs.children].forEach((b,i)=>{const k=TABS[i]&&TABS[i][0];if(k&&map[S.view]===k)b.setAttribute("aria-current","page");});}};}
const EXTRA_VIEWS={};

/* ---------- home ---------- */
async function cilsHome(w){const c=cdoc();w.append(el("div",{},el("p",{class:"eyebrow"},"CILS · Università per Stranieri di Siena"),el("h1",{},t("homeTitle")),el("p",{class:"muted"},t("homeIntro"))));
  const grid=el("div",{class:"games"});w.append(grid);
  for(const m of MODS){const P=await cilsPack(m);if(S.view!=="home")return;const n=P?P.length:0;const ds=P?P.filter(x=>c.ex[x.id]):[];const sc=ds.filter(x=>c.ex[x.id].total);const avg=sc.length?sc.reduce((a,x)=>a+c.ex[x.id].score/c.ex[x.id].total,0)/sc.length:null;
    grid.append(el("button",{class:"game",onclick:()=>go("module",{mod:m})},el("span",{class:"ic"},MOD_ICON[m]),el("span",{class:"t"},t("m_"+m)),el("span",{class:"d"},t("md_"+m)),el("span",{class:"small",style:"font-weight:700;color:var(--accent-deep)"},t("done",ds.length,n)+(avg!=null?" · "+pct(avg)+" "+t("avg"):""))));}
  const mk=el("div",{class:"card stack"},el("h3",{},"🎓 "+t("mocks")),el("p",{class:"muted small"},t("mockIntro")),el("button",{class:"btn primary",style:"align-self:flex-start",onclick:()=>go("mocks")},t("startMock")));
  const saved=Object.keys(c.saved).length;const mw=el("div",{class:"card stack"},el("h3",{},"★ "+t("mywords")+" · "+saved),el("p",{class:"muted small"},t("mwIntro")),el("button",{class:"btn",style:"align-self:flex-start",onclick:()=>go("mywords")},t("mywords")));
  w.append(el("div",{class:"grid2"},mk,mw),el("p",{class:"muted small"},t("offlineNote")));
  setTimeout(()=>{for(const m of MODS)cilsPack(m);for(let i=1;i<=4;i++)cilsPack("mock-"+i);},1500);}
async function cilsPractice(w){w.append(el("h1",{},t("practice")));const grid=el("div",{class:"games"});w.append(grid);for(const m of MODS)grid.append(el("button",{class:"game",onclick:()=>go("module",{mod:m})},el("span",{class:"ic"},MOD_ICON[m]),el("span",{class:"t"},t("m_"+m)),el("span",{class:"d"},t("md_"+m))));}

/* ---------- module list ---------- */
async function cilsModule(w){const m=S.setup&&S.setup.mod;if(!m){go("practice");return;}const c=cdoc();
  w.append(el("div",{},el("button",{class:"btn ghost sm",onclick:()=>go("practice")},"← "+t("practice")),el("h1",{},MOD_ICON[m]+" "+t("m_"+m)),el("p",{class:"muted"},t("md_"+m))));
  const box=el("div",{class:"stack"},el("span",{class:"muted small"},t("loading")));w.append(box);const P=await cilsPack(m);if(S.view!=="module")return;box.innerHTML="";if(!P)return box.append(el("div",{class:"card"},"—"));
  const types=[...new Set(P.map(x=>x.type))];S.cf=S.cf||{};const chips=el("div",{class:"row",style:"gap:6px;flex-wrap:wrap"});const list=el("div",{class:"stack",style:"gap:8px"});
  const draw=()=>{chips.innerHTML="";for(const tp of ["",...types])chips.append(el("button",{class:"btn sm"+((S.cf[m]||"")===tp?" primary":""),onclick:()=>{S.cf[m]=tp;draw();}},tp?t("t_"+tp)+" · "+P.filter(x=>x.type===tp).length:t("all")+" · "+P.length));
    list.innerHTML="";P.filter(x=>!S.cf[m]||x.type===S.cf[m]).forEach((x,i)=>{const r=c.ex[x.id];list.append(el("button",{class:"game",style:"text-align:left",onclick:()=>go("ex",{mod:m,id:x.id})},el("div",{class:"row between"},el("span",{class:"tag"},t("t_"+x.type)),r?el("span",{class:"tag "+(r.total?(r.score/r.total>=0.8?"good":r.score/r.total>=0.55?"gold":"bad"):"good")},r.total?t("score",r.score,r.total):"✓"):null),el("span",{class:"t",lang:"it"},x.title_it),el("span",{class:"d"},E(x,"title"))));});};
  draw();box.append(chips,list);}

/* ---------- glossary-aware text ---------- */
function glossText(text,gloss,opts={}){const box=el("div",{class:"cils-text",lang:"it"});const g=(gloss||[]).filter(x=>x.w).sort((a,b)=>b.w.length-a.w.length);
  const paras=String(text||"").split(/\n+/);for(const p of paras){const pe=el("p",{});let rest=p;
    const re=g.length?new RegExp("("+g.map(x=>x.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")","g"):null;
    if(!re){pe.textContent=p;}else{let last=0;let m;while((m=re.exec(p))){if(m.index>last)pe.append(document.createTextNode(p.slice(last,m.index)));const it=g.find(x=>x.w===m[0]);pe.append(el("span",{class:"gl",tabindex:"0",onclick:e=>{e.stopPropagation();glossPop(it,opts.src);}},m[0]));last=m.index+m[0].length;}if(last<p.length)pe.append(document.createTextNode(p.slice(last)));}
    if(opts.gapRender)opts.gapRender(pe);box.append(pe);}return box;}
function glossKey(g){return nz(g.lemma||g.w);}
function toggleSave(g,src){const c=cdoc();const k=glossKey(g);if(c.saved[k]){delete c.saved[k];toast(t("removedToast"));}else{c.saved[k]={w:g.lemma||g.w,form:g.w,en:g.en,ru:g.ru,src:src||"",at:Date.now(),ok:0,no:0};toast(t("savedToast"));}touch();}
function glossPop(g,src){const c=cdoc();const k=glossKey(g);const btn=el("button",{class:"btn "+(c.saved[k]?"":"primary")},c.saved[k]?t("saved"):t("save"));btn.onclick=()=>{toggleSave(g,src);btn.textContent=cdoc().saved[k]?t("saved"):t("save");btn.className="btn "+(cdoc().saved[k]?"":"primary");};
  modal(g.lemma||g.w,el("div",{class:"stack"},el("div",{class:"row",style:"gap:10px;align-items:center"},el("b",{lang:"it",style:"font-size:1.3rem"},g.w),spkBtn(g.lemma||g.w)),g.lemma&&g.lemma!==g.w?el("div",{class:"muted small",lang:"it"},g.lemma):null,el("div",{style:"font-size:1.15rem"},UI==="ru"?g.ru:g.en),btn));}
function glossList(x){const g=x.gloss||[];if(!g.length)return null;const c=cdoc();const box=el("div",{class:"stack",style:"gap:4px"});for(const w of g){const k=glossKey(w);const b=el("button",{class:"btn sm ghost",style:"padding:2px 8px"},c.saved[k]?"★":"☆");b.onclick=()=>{toggleSave(w,x.title_it);b.textContent=cdoc().saved[k]?"★":"☆";};box.append(el("div",{class:"row",style:"gap:8px;align-items:center"},b,el("b",{lang:"it"},w.lemma||w.w),el("span",{class:"muted small"},"— "+(UI==="ru"?w.ru:w.en))));}
  const d=el("details",{class:"card"},el("summary",{style:"cursor:pointer;font-weight:800"},"★ "+t("gloss")+" · "+g.length),box);return d;}

/* ---------- listening player (sentence by sentence, Italian voice) ---------- */
const Player={on:false,rate:0.95,stop(){Player.on=false;try{speechSynthesis.cancel();}catch(e){}},
  muted(){try{return localStorage.getItem("biiwow.sound."+LANG.code)==="off";}catch(e){return false;}},
  play(text,onEnd){Player.stop();if(Player.muted()){toast(t("soundOff"),3500);return false;}if(!("speechSynthesis" in window)){toast(t("noVoice"),3500);return false;}
    const parts=String(text).replace(/\n+/g," ").split(/(?<=[.!?;:…])\s+/).filter(s=>s.trim());Player.on=true;let i=0;const v=Voice.pick();
    const nextPart=()=>{if(!Player.on)return;if(i>=parts.length){Player.on=false;onEnd&&onEnd();return;}const u=new SpeechSynthesisUtterance(parts[i++].replace(/^[A-ZÀ-Ü][\wà-ü ]{1,20}:\s*/,"").replace(/^—\s*/,""));u.lang="it-IT";if(v)u.voice=v;u.rate=Player.rate;u.onend=nextPart;u.onerror=nextPart;speechSynthesis.speak(u);};nextPart();return true;}};

/* ---------- exercise runner ---------- */
function exHeader(w,x,backTo){w.append(el("div",{},el("button",{class:"btn ghost sm",onclick:()=>{Player.stop();backTo();}},"← "+t("back")),el("p",{class:"eyebrow"},MOD_ICON[x.skill]+" "+t("m_"+x.skill)+" · "+t("t_"+x.type)),el("h2",{lang:"it"},x.title_it),el("p",{class:"muted small"},E(x,"title"))));
  w.append(el("div",{class:"card flat stack",style:"gap:4px"},el("b",{lang:"it"},x.instr_it),el("span",{class:"muted small"},E(x,"instr"))));}
async function cilsEx(w){const {mod,id}=S.setup||{};const P=await cilsPack(mod);if(S.view!=="ex")return;const x=P&&P.find(e=>e.id===id);if(!x){go("module",{mod});return;}
  exHeader(w,x,()=>go("module",{mod}));const area=el("div",{class:"stack"});w.append(area);
  renderExercise(area,x,{mode:"practice",onDone:(score,total)=>{const c=cdoc();const first=!c.ex[x.id];c.ex[x.id]={score,total,at:Date.now()};if(total){const pts=Math.round(score/total*50)+(first?10:0);const bonus=bumpDay();S.doc.points=(S.doc.points||0)+pts+bonus;S.doc.sessions.unshift({app:LANG.code,at:Date.now(),game:"cils-"+x.skill,level:"C2",size:total,correct:score,total,points:pts+bonus});}touch();renderShell();},
    nextBtn:()=>{const i=P.findIndex(e=>e.id===id);const nx=P[i+1];return nx?el("button",{class:"btn primary",onclick:()=>go("ex",{mod,id:nx.id})},t("next")+" →"):null;}});
  const gl=glossList(x);if(gl)w.append(gl);}

/* renderExercise: draws any exercise; in "mock" mode it hides explanations and reports answers through opts.collect */
function renderExercise(area,x,opts){const R={check:null};const mock=opts.mode==="mock";const items=x.items||[];
  const fb=el("div",{class:"stack"});const btnRow=el("div",{class:"row",style:"gap:8px;flex-wrap:wrap"});
  const explainEl=i=>el("div",{class:"small muted",style:"margin-top:4px"},E(i,"explain"));
  const mark=(node,ok)=>{node.style.borderColor=ok?"var(--good)":"var(--bad)";node.style.background=ok?"var(--good-soft)":"var(--bad-soft)";};
  // listening: text is spoken, shown only after checking
  let textBox=null;
  if(x.skill==="ascolto"){const tr=el("div",{class:"card",hidden:true},el("p",{class:"eyebrow"},t("transcript")),glossText(x.text,x.gloss,{src:x.title_it}));let plays=0;
    const pb=el("button",{class:"btn primary"},t("listen1"));const sb=el("button",{class:"btn ghost"},t("stop"));const sp=el("button",{class:"btn ghost sm"},t("slower"));
    pb.onclick=()=>{const ok=Player.play(x.text,()=>{pb.disabled=false;});if(!ok){tr.hidden=false;return;}plays++;pb.textContent=t("listenAgain");};sb.onclick=()=>Player.stop();sp.onclick=()=>{Player.rate=Player.rate<0.9?0.95:0.8;sp.textContent=Player.rate<0.9?t("normalSpeed"):t("slower");};
    area.append(el("div",{class:"card stack"},el("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},pb,sb,sp),el("p",{class:"muted small"},t("listenNote"))),tr);R.reveal=()=>{tr.hidden=false;};}
  else if(x.text&&!["cloze","cloze_mc"].includes(x.type)){textBox=glossText(x.text,x.gloss,{src:x.title_it});area.append(el("div",{class:"card"},textBox));}
  const T_=x.type;const answers={};
  if(T_==="mc"){items.forEach((it,i)=>{const box=el("div",{class:"card stack",style:"gap:6px"},el("b",{lang:"it"},(i+1)+". "+it.q));const opts_=el("div",{class:"answers"});it.options.forEach((o,j)=>opts_.append(el("button",{class:"ans",lang:"it",onclick:e=>{if(R.locked)return;answers[i]=j;[...opts_.children].forEach(b=>b.classList.remove("sel"));e.currentTarget.classList.add("sel");}},String.fromCharCode(65+j)+") "+o)));box.append(opts_);it._box=box;it._opts=opts_;area.append(box);});
    R.check=()=>{let c=0;items.forEach((it,i)=>{const ok=answers[i]===it.answer;if(ok)c++;[...it._opts.children].forEach((b,j)=>{if(j===it.answer)b.classList.add("right");else if(j===answers[i])b.classList.add("wrong");});if(!mock)it._box.append(explainEl(it));});return [c,items.length];};}
  if(T_==="tfn"){items.forEach((it,i)=>{const row=el("div",{class:"row",style:"gap:6px;flex-wrap:wrap"});["V","F","ND"].forEach(v=>row.append(el("button",{class:"btn sm",onclick:e=>{if(R.locked)return;answers[i]=v;[...row.children].forEach(b=>b.classList.remove("primary"));e.currentTarget.classList.add("primary");}},v+" · "+t(v))));const box=el("div",{class:"card stack",style:"gap:6px"},el("span",{lang:"it"},(i+1)+". "+it.s),row);it._box=box;area.append(box);});
    R.check=()=>{let c=0;items.forEach((it,i)=>{const ok=answers[i]===it.answer;if(ok)c++;mark(it._box,ok);if(!ok)it._box.append(el("div",{class:"small"},t("correctAns")+": "+it.answer+" · "+t(it.answer)));if(!mock)it._box.append(explainEl(it));});return [c,items.length];};}
  if(T_==="presence"){items.forEach((it,i)=>{answers[i]=false;const cb=el("input",{type:"checkbox",style:"flex:none;margin-top:3px;width:18px;height:18px",onchange:e=>{if(R.locked){e.target.checked=!e.target.checked;return;}answers[i]=e.target.checked;}});const box=el("label",{class:"card",style:"display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start;cursor:pointer"},cb,el("span",{lang:"it",style:"flex:1"},it.s));it._box=box;area.append(box);});
    R.check=()=>{let c=0;items.forEach((it,i)=>{const ok=answers[i]===it.present;if(ok)c++;mark(it._box,ok);it._box.append(el("div",{class:"small",style:"flex-basis:100%"},(it.present?t("present"):t("absent"))+(mock?"":" — "+E(it,"explain"))));});return [c,items.length];};}
  if(T_==="match"){const H=x.headings;items.forEach((it,i)=>{const sel=el("select",{onchange:e=>{answers[i]=e.target.value===""?null:+e.target.value;}},el("option",{value:""},t("chooseHeading")),...H.map((h,j)=>el("option",{value:j,lang:"it"},String.fromCharCode(65+j)+") "+h)));const box=el("div",{class:"card stack",style:"gap:8px"},glossText(x.paragraphs[it.p],x.gloss,{src:x.title_it}),sel);it._box=box;it._sel=sel;area.append(box);});
    R.check=()=>{let c=0;items.forEach((it,i)=>{const ok=answers[i]===it.answer;if(ok)c++;mark(it._box,ok);it._sel.disabled=true;if(!ok)it._box.append(el("div",{class:"small",lang:"it"},t("correctAns")+": "+String.fromCharCode(65+it.answer)+") "+H[it.answer]));if(!mock)it._box.append(explainEl(it));});return [c,items.length];};}
  if(T_==="order"){const segs=x.segments.map((s,i)=>({s,i}));let cur=shuffle(segs);if(cur.every((s,i)=>s.i===i))cur=cur.reverse();const list=el("div",{class:"stack",style:"gap:6px"});area.append(el("p",{class:"muted small"},t("dragHint")),list);
    const draw=()=>{list.innerHTML="";cur.forEach((s,k)=>{const row=el("div",{class:"card row",style:"gap:8px;align-items:flex-start"},el("div",{class:"stack",style:"gap:2px"},el("button",{class:"btn sm ghost",disabled:k===0||R.locked||null,onclick:()=>{[cur[k-1],cur[k]]=[cur[k],cur[k-1]];draw();}},"▲"),el("button",{class:"btn sm ghost",disabled:k===cur.length-1||R.locked||null,onclick:()=>{[cur[k+1],cur[k]]=[cur[k],cur[k+1]];draw();}},"▼")),el("div",{style:"flex:1"},glossText(s.s,x.gloss,{src:x.title_it})));s._row=row;list.append(row);});};draw();
    R.check=()=>{R.locked=true;draw();let c=0;cur.forEach((s,k)=>{const ok=s.i===k;if(ok)c++;mark(s._row,ok);if(!ok)s._row.append(el("span",{class:"tag"},"→ "+(s.i+1)));});if(!mock)area.append(el("div",{class:"card small"},E(x,"explain")));return [c,cur.length];};}
  if(T_==="cloze"||T_==="cloze_mc"){const parts=String(x.text).split(/(\{\d+\})/);const p=el("div",{class:"card cils-text",lang:"it",style:"line-height:2.1"});
    for(const part of parts){const m=/^\{(\d+)\}$/.exec(part);if(!m){p.append(glossInline(part,x.gloss,x.title_it));continue;}const n=+m[1];const it=items[n-1];if(!it)continue;
      if(T_==="cloze"){const inp=el("input",{type:"text",autocomplete:"off",autocapitalize:"off",spellcheck:"false",placeholder:n,style:"width:9ch;font:inherit;padding:1px 6px;margin:0 3px;border:0;border-bottom:2px solid var(--accent);background:var(--accent-soft);border-radius:6px;text-align:center",oninput:e=>{answers[n]=e.target.value;}});it._in=inp;p.append(inp);}
      else{const sel=el("select",{style:"font:inherit;margin:0 3px",onchange:e=>{answers[n]=e.target.value===""?null:+e.target.value;}},el("option",{value:""},"("+n+")"),...it.options.map((o,j)=>el("option",{value:j},o)));it._in=sel;p.append(sel);}}
    area.append(p);const exp=el("div",{class:"stack",style:"gap:4px"});area.append(exp);
    R.check=()=>{let c=0;items.forEach(it=>{const a=answers[it.n];let ok;if(T_==="cloze"){ok=it.answers.some(s=>nz(s)===nz(a));if(!ok&&a&&it.answers.some(s=>nzLoose(s)===nzLoose(a)))ok=false;}else ok=a===it.answer;if(ok)c++;mark(it._in,ok);it._in.disabled=true;
      const right=T_==="cloze"?it.answers.join(" / "):it.options[it.answer];exp.append(el("div",{class:"small"},el("b",{},"("+it.n+") "),ok?"✓ ":"✗ "+(a!=null&&a!==""?(T_==="cloze"?a:it.options[a])+" → ":""),el("b",{lang:"it"},right),mock?null:el("span",{class:"muted"}," — "+E(it,"explain"))));});return [c,items.length];};}
  if(T_==="transform"||T_==="wordform"){items.forEach((it,i)=>{const inp=el("input",{type:"text",autocomplete:"off",autocapitalize:"off",spellcheck:"false",placeholder:t("typeHere"),lang:"it",style:"width:100%",oninput:e=>{answers[i]=e.target.value;}});
      const head=T_==="transform"?[el("div",{lang:"it"},(i+1)+". "+it.source),el("div",{class:"small",style:"color:var(--accent-deep);font-weight:700",lang:"it"},it.task),it.start?el("div",{class:"small muted",lang:"it"},"→ "+it.start+" …"):null]:[el("div",{lang:"it"},(i+1)+". "+it.sentence),el("div",{class:"small muted",lang:"it"},"("+it.base+")")];
      const box=el("div",{class:"card stack",style:"gap:6px"},...head,inp);it._box=box;it._in=inp;area.append(box);});
    R.check=()=>{let c=0;items.forEach((it,i)=>{const a=answers[i]||"";const st=it.start||"";const nzT=v=>nz(v).replace(/[,;:]/g,"").replace(/\s+/g," ").trim();const ok=it.answers.some(ans=>[ans,st?st+" "+ans:ans].some(x=>[a,st?st+" "+a:a].some(y=>nzT(y)===nzT(x))));if(ok)c++;mark(it._box,ok);it._in.disabled=true;if(!ok)it._box.append(el("div",{class:"small",lang:"it"},t("correctAns")+": ",el("b",{},it.answers[0])));if(!mock)it._box.append(explainEl(it));});return [c,items.length];};}
  if(T_==="error"){area.append(el("p",{class:"muted small"},t("tapWrong")));items.forEach((it,i)=>{const toks=String(it.sentence).match(/\s+|[^\s'’]+['’]?|['’]/g)||[];const sel=new Set();const line=el("div",{lang:"it",style:"line-height:2"});
      toks.forEach((tk,k)=>{if(/^\s+$/.test(tk)){line.append(document.createTextNode(tk));return;}const sp=el("span",{style:"cursor:pointer;padding:1px 2px;border-radius:5px",onclick:()=>{if(R.locked)return;sel.has(k)?sel.delete(k):sel.add(k);sp.style.background=sel.has(k)?"var(--accent-soft)":"";sp.style.textDecoration=sel.has(k)?"underline wavy var(--bad)":"";}},tk);line.append(sp);});
      const inp=el("input",{type:"text",autocomplete:"off",autocapitalize:"off",spellcheck:"false",placeholder:t("correction"),lang:"it",style:"width:100%",oninput:e=>{answers[i]=e.target.value;}});const box=el("div",{class:"card stack",style:"gap:6px"},el("b",{},(i+1)+"."),line,inp);it._box=box;it._sel=sel;it._toks=toks;it._in=inp;area.append(box);});
    R.check=()=>{let c=0;items.forEach((it,i)=>{const picked=[...it._sel].sort((a,b)=>a-b).map(k=>it._toks[k]).join(" ");const wtok=v=>(nz(v).match(/[^\s']+'?/g)||[]).map(w=>w.replace(/^[«"(“„]+|[»")”.,;:!?]+$/g,"")).filter(Boolean);const wrongW=wtok(it.wrong);const pw=wtok(picked).filter(Boolean);const found=pw.length>0&&pw.every(w=>wrongW.includes(w))&&wrongW.some(w=>pw.includes(w));
      const fixed=it.correct.some(s=>{const A=nz(answers[i]||"").replace(/\s*'\s*/g,"'"),B=nz(s).replace(/\s*'\s*/g,"'");return A===B||A.replace(/^[a-zà-ù]+'/,"")===B.replace(/^[a-zà-ù]+'/,"");});const ok=found&&fixed;if(ok)c++;mark(it._box,ok);it._in.disabled=true;it._box.append(el("div",{class:"small",lang:"it"},"✗ ",el("s",{},it.wrong)," → ",el("b",{},it.correct[0])));if(!mock)it._box.append(explainEl(it));});return [c,items.length];};}
  if(T_==="writing")return renderWriting(area,x,opts);
  if(T_==="speaking")return renderSpeaking(area,x,opts);
  // check button (practice) — in mock mode the section submit calls R.check
  if(mock){opts.collect&&opts.collect(()=>{R.locked=true;R.reveal&&R.reveal();return R.check();});return;}
  const cb=el("button",{class:"btn primary"},t("check"));cb.onclick=()=>{if(R.locked)return;Player.stop();R.locked=true;R.reveal&&R.reveal();const [c,n]=R.check();cb.remove();fb.append(el("div",{class:"feedback "+(c/n>=0.6?"ok":"no")},el("b",{},t("score",c,n))));opts.onDone&&opts.onDone(c,n);
    btnRow.append(el("button",{class:"btn",onclick:()=>render()},t("retry")));const nx=opts.nextBtn&&opts.nextBtn();if(nx)btnRow.append(nx);fb.scrollIntoView({behavior:"smooth",block:"center"});};
  btnRow.append(cb);area.append(fb,btnRow);}
function glossInline(text,gloss,src){const span=el("span",{});const g=(gloss||[]).filter(x=>x.w).sort((a,b)=>b.w.length-a.w.length);if(!g.length){span.textContent=text;return span;}
  const re=new RegExp("("+g.map(x=>x.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")","g");let last=0,m;while((m=re.exec(text))){if(m.index>last)span.append(document.createTextNode(text.slice(last,m.index)));const it=g.find(x=>x.w===m[0]);span.append(el("span",{class:"gl",onclick:e=>{e.stopPropagation();glossPop(it,src);}},m[0]));last=m.index+m[0].length;}if(last<text.length)span.append(document.createTextNode(text.slice(last)));return span;}

/* ---------- writing ---------- */
const wcount=s=>String(s||"").trim().split(/\s+/).filter(Boolean).length;
function renderWriting(area,x,opts){const c=cdoc();const mock=opts.mode==="mock";const key=(mock?"mock:":"")+x.id;
  area.append(el("div",{class:"card stack"},el("span",{class:"tag",style:"align-self:flex-start"},x.genre),glossText(x.task_it,x.gloss,{src:x.title_it}),el("p",{class:"muted small"},E(x,"task")),el("p",{class:"small",style:"font-weight:700"},t("wordsRange",x.min_words,x.max_words))));
  const ta=el("textarea",{rows:14,lang:"it",spellcheck:"false",style:"width:100%;font:inherit;padding:12px;border-radius:12px;border:1.5px solid var(--line)"});ta.value=c.drafts[key]||"";const cnt=el("span",{class:"small"});
  const upd=()=>{const n=wcount(ta.value);cnt.textContent=t("words",n);cnt.style.color=n<x.min_words||n>x.max_words?"var(--bad)":"var(--good)";};let st;ta.oninput=()=>{upd();clearTimeout(st);st=setTimeout(()=>{cdoc().drafts[key]=ta.value;touch();},800);};upd();area.append(ta,cnt);
  const ph=el("details",{class:"card"},el("summary",{style:"cursor:pointer;font-weight:800"},t("usefulPhrases")),...(x.phrases||[]).map(p=>el("div",{class:"small",style:"margin:4px 0"},el("b",{lang:"it"},p.it)," — ",UI==="ru"?p.ru:p.en)));
  const checks=(UI==="ru"?x.checklist_ru:x.checklist_en)||[];const ticks=checks.map(()=>false);const est=el("b",{});
  const sc=()=>{const n=ticks.filter(Boolean).length;const wc=wcount(ta.value);const len=wc>=x.min_words*0.9&&wc<=x.max_words*1.15?1:0.6;return Math.round(Math.min(20,(n/Math.max(1,checks.length))*20*len));};
  const chk=el("div",{class:"card stack"},el("b",{},t("selfCheck")),...checks.map((k,i)=>el("label",{class:"small",style:"display:flex;flex-wrap:nowrap;gap:10px;align-items:flex-start;cursor:pointer"},el("input",{type:"checkbox",style:"flex:none;margin-top:3px;width:18px;height:18px",onchange:e=>{ticks[i]=e.target.checked;est.textContent=t("estScore",sc());}}),k)),est);est.textContent=t("estScore",0);
  const model=el("div",{class:"card",hidden:true},el("p",{class:"eyebrow"},t("modelAnswer")),glossText(x.model_it,x.gloss,{src:x.title_it}));
  if(mock){area.append(ph,chk);opts.collect&&opts.collect(()=>{cdoc().drafts[key]=ta.value;touch();return [sc(),20,true];});return;}
  const mb=el("button",{class:"btn"},t("showModel"));mb.onclick=()=>{model.hidden=!model.hidden;mb.textContent=model.hidden?t("showModel"):t("hideModel");};
  const done=el("button",{class:"btn primary"},t("scoreIt"));done.onclick=()=>{const s=sc();opts.onDone&&opts.onDone(s,20);toast(t("estScore",s));model.hidden=false;mb.textContent=t("hideModel");};
  area.append(ph,chk,el("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},done,mb),model);const nx=opts.nextBtn&&opts.nextBtn();if(nx)area.append(nx);}

/* ---------- speaking ---------- */
function renderSpeaking(area,x,opts){const mock=opts.mode==="mock";
  area.append(el("div",{class:"card stack"},el("span",{class:"tag",style:"align-self:flex-start"},x.kind),glossText(x.task_it,x.gloss,{src:x.title_it}),el("p",{class:"muted small"},E(x,"task"))));
  const clock=el("div",{style:"font-size:2rem;font-weight:800;text-align:center"},"0:00");const label=el("div",{class:"eyebrow",style:"text-align:center"},"");let tm=null;
  const run=(sec,lab,then)=>{clearInterval(tm);let left=sec;label.textContent=lab;const draw=()=>{clock.textContent=fmtMs(left*1000);};draw();tm=setInterval(()=>{left--;draw();if(left<=0){clearInterval(tm);then&&then();}},1000);};
  const pb=el("button",{class:"btn"},t("startPrep")+" · "+fmtMs(x.prep_sec*1000));const sb=el("button",{class:"btn primary"},t("startSpeak")+" · "+fmtMs(x.speak_sec*1000));pb.onclick=()=>run(x.prep_sec,t("prep"),()=>toast(t("startSpeak")));sb.onclick=()=>run(x.speak_sec,t("speak"));
  let rec=null,chunks=[],url=null;const rb=el("button",{class:"btn"},t("record"));const play=el("button",{class:"btn ghost",hidden:true},t("playRec"));
  rb.onclick=async()=>{if(rec&&rec.state==="recording"){rec.stop();return;}if(!navigator.mediaDevices||!window.MediaRecorder){toast(t("recNA"),4000);return;}try{const st=await navigator.mediaDevices.getUserMedia({audio:true});rec=new MediaRecorder(st);chunks=[];rec.ondataavailable=e=>chunks.push(e.data);rec.onstop=()=>{st.getTracks().forEach(tr=>tr.stop());url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||"audio/webm"}));play.hidden=false;rb.textContent=t("record");};rec.start();rb.textContent=t("stopRec");}catch(e){toast(t("recNA"),4000);}};
  play.onclick=()=>{if(url)new Audio(url).play();};
  area.append(el("div",{class:"card stack"},label,clock,el("div",{class:"row",style:"gap:8px;flex-wrap:wrap;justify-content:center"},pb,sb,rb,play)));
  area.append(el("details",{class:"card"},el("summary",{style:"cursor:pointer;font-weight:800"},t("examinerQs")),...(x.prompts_it||[]).map(q=>el("div",{lang:"it",style:"margin:4px 0"},"• "+q))));
  area.append(el("details",{class:"card"},el("summary",{style:"cursor:pointer;font-weight:800"},t("usefulPhrases")),...(x.phrases||[]).map(p=>el("div",{class:"small",style:"margin:4px 0"},el("b",{lang:"it"},p.it)," — ",UI==="ru"?p.ru:p.en))));
  const checks=[UI==="ru"?"Выполнено задание полностью, мысль развита":"Task fully addressed, ideas developed",UI==="ru"?"Связная речь, логические связки":"Coherent speech with clear connectives",UI==="ru"?"Богатая лексика уровня C2, идиомы":"Wide C2 vocabulary and idioms",UI==="ru"?"Грамматическая точность (конъюнктив, согласование времён)":"Grammatical accuracy (subjunctive, sequence of tenses)",UI==="ru"?"Беглость и уместный регистр":"Fluency and appropriate register"];
  const ticks=checks.map(()=>false);const est=el("b",{},t("estScore",0));const sc=()=>Math.round(ticks.filter(Boolean).length/checks.length*20);
  area.append(el("div",{class:"card stack"},el("b",{},t("selfCheckSpeak")),...checks.map((k,i)=>el("label",{class:"small",style:"display:flex;flex-wrap:nowrap;gap:10px;align-items:flex-start;cursor:pointer"},el("input",{type:"checkbox",style:"flex:none;margin-top:3px;width:18px;height:18px",onchange:e=>{ticks[i]=e.target.checked;est.textContent=t("estScore",sc());}}),k)),est));
  if(mock){opts.collect&&opts.collect(()=>{clearInterval(tm);return [sc(),20,true];});return;}
  const model=el("div",{class:"card",hidden:true},el("p",{class:"eyebrow"},t("modelAnswer")),glossText(x.model_it,x.gloss,{src:x.title_it}),el("button",{class:"btn ghost sm",onclick:()=>Player.play(x.model_it)},t("listenModel")));
  const mb=el("button",{class:"btn"},t("showModel"));mb.onclick=()=>{model.hidden=!model.hidden;mb.textContent=model.hidden?t("showModel"):t("hideModel");};
  const done=el("button",{class:"btn primary"},t("scoreIt"));done.onclick=()=>{clearInterval(tm);opts.onDone&&opts.onDone(sc(),20);toast(t("estScore",sc()));model.hidden=false;mb.textContent=t("hideModel");};
  area.append(el("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},done,mb),model);const nx=opts.nextBtn&&opts.nextBtn();if(nx)area.append(nx);}

/* ---------- mock exams ---------- */
async function cilsMocks(w){const c=cdoc();w.append(el("h1",{},"🎓 "+t("mocks")),el("p",{class:"muted"},t("mockIntro")));const box=el("div",{class:"stack"});w.append(box);
  for(let n=1;n<=4;n++){const r=c.mocks[n];const prog=S.mock&&S.mock.n===n;box.append(el("div",{class:"card stack",style:"gap:6px"},el("div",{class:"row between"},el("h3",{},"Prova "+n),r&&r.done?el("span",{class:"tag "+(r.pass?"good":"bad")},(r.pass?t("passed"):t("notPassed"))+" · "+r.total+"/100"):el("span",{class:"tag"},t("notTaken"))),
    el("div",{class:"small muted"},MODS.map(m=>MOD_ICON[m]+" "+MOCK_MIN[m]+"′").join(" · ")),
    el("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},prog?el("button",{class:"btn primary",onclick:()=>go("mock")},t("resume")):null,el("button",{class:"btn"+(prog?"":" primary"),onclick:()=>startMock(n)},prog?t("restart"):t("startMock")),r&&r.done?el("button",{class:"btn ghost",onclick:()=>go("mockres",{n})},t("lastResult")):null)));}}
async function startMock(n){const M=await cilsPack("mock-"+n);if(!M)return toast("—");S.mock={n,sec:0,scores:{},started:Date.now(),deadline:Date.now()+MOCK_MIN[MODS[0]]*60000};go("mock");}
async function cilsMock(w){const st=S.mock;if(!st){go("mocks");return;}const M=await cilsPack("mock-"+st.n);if(S.view!=="mock")return;const m=MODS[st.sec];const list=(M.sections&&M.sections[m])||[];
  const timer=el("span",{class:"tag gold",style:"font-size:1rem"});w.append(el("div",{class:"row between",style:"position:sticky;top:0;z-index:5;background:var(--bg);padding:6px 0"},el("b",{},"Prova "+st.n+" · "+t("mockSection")+" "+(st.sec+1)+"/5 · "+MOD_ICON[m]+" "+t("m_"+m)),timer));
  const collectors=[];for(const x of list){exHeader(w,x,()=>go("mocks"));const area=el("div",{class:"stack"});w.append(area);renderExercise(area,x,{mode:"mock",collect:f=>collectors.push(f)});}
  let submitted=false;const submit=(auto)=>{if(submitted)return;submitted=true;clearInterval(S.mockTick);Player.stop();let c=0,n=0,self=false;for(const f of collectors){const r=f();c+=r[0];n+=r[1];if(r[2])self=true;}
    const pts=n?Math.round(c/n*20*10)/10:0;st.scores[m]={c,n,pts,self};if(auto)toast(t("timeUp"),4000);
    sb.remove();const nb=el("button",{class:"btn primary"},st.sec<4?t("nextSection")+" →":t("mockResult"));nb.onclick=()=>{if(st.sec<4){st.sec++;st.deadline=Date.now()+MOCK_MIN[MODS[st.sec]]*60000;go("mock");}else finishMock();};
    w.append(el("div",{class:"feedback "+(pts>=11?"ok":"no")},el("b",{},t("m_"+m)+": "+pts+" / 20"+(self?" ("+t("selfScored")+")":""))),nb);nb.scrollIntoView({behavior:"smooth"});};
  const sb=el("button",{class:"btn primary big"},t("submitSection"));sb.onclick=()=>submit(false);w.append(sb);
  clearInterval(S.mockTick);const tick=()=>{const left=Math.max(0,st.deadline-Date.now());timer.textContent="⏱ "+t("timeLeft")+" "+fmtMs(left);if(left<=0&&!submitted)submit(true);};tick();S.mockTick=setInterval(tick,1000);}
function finishMock(){const st=S.mock;const c=cdoc();const sc=MODS.map(m=>(st.scores[m]||{pts:0}).pts);const total=Math.round(sc.reduce((a,b)=>a+b,0));const pass=sc.every(p=>p>=11);
  c.mocks[st.n]={done:true,at:Date.now(),total,pass,scores:Object.fromEntries(MODS.map((m,i)=>[m,sc[i]]))};const bonus=bumpDay();const pts=total*2;S.doc.points=(S.doc.points||0)+pts+bonus;S.doc.sessions.unshift({app:LANG.code,at:Date.now(),game:"cils-mock",level:"C2",size:5,correct:total,total:100,points:pts+bonus});
  S.mock=null;touch();renderShell();go("mockres",{n:st.n});}
function cilsMockRes(w){const n=S.setup&&S.setup.n;const r=n&&cdoc().mocks[n];if(!r){go("mocks");return;}
  w.append(el("div",{class:"results card",style:"text-align:center;display:grid;gap:6px;justify-items:center"},el("p",{class:"eyebrow"},t("mockResult")+" · Prova "+n),el("div",{class:"score"},r.total+"/100"),el("span",{class:"tag "+(r.pass?"good":"bad")},r.pass?t("passed"):t("notPassed"))));
  const rows=el("div",{class:"stack"});for(const m of MODS){const p=r.scores[m]||0;rows.append(el("div",{class:"row",style:"gap:10px;align-items:center"},el("span",{style:"min-width:9em"},MOD_ICON[m]+" "+t("m_"+m)),el("div",{style:"flex:1;height:10px;border-radius:99px;background:var(--line);overflow:hidden"},el("i",{style:"display:block;height:100%;width:"+(p/20*100)+"%;background:var(--"+(p>=11?"good":"bad")+")"})),el("b",{},p+"/20")));}
  w.append(section(t("perSection"),el("div",{class:"card"},rows)),el("button",{class:"btn primary",onclick:()=>go("mocks")},t("mocks")));}

/* ---------- my words ---------- */
async function cilsMyWords(w){const c=cdoc();const saved=Object.entries(c.saved).sort((a,b)=>b[1].at-a[1].at);w.append(el("h1",{},"★ "+t("mwTitle")),el("p",{class:"muted"},t("mwIntro")));
  if(saved.length)w.append(el("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},el("button",{class:"btn primary",onclick:()=>go("mwpractice",{kind:"flash"})},t("flash")),el("button",{class:"btn",onclick:()=>go("mwpractice",{kind:"quiz"})},t("quiz")),el("button",{class:"btn",onclick:()=>go("mwpractice",{kind:"type"})},t("typeIt"))));
  const list=el("div",{class:"stack",style:"gap:6px"});w.append(list);if(!saved.length)list.append(el("div",{class:"card flat"},t("mwEmpty")));
  for(const[k,v]of saved)list.append(el("div",{class:"row between",style:"gap:10px;padding:8px 12px;border:1px solid var(--line);border-radius:12px"},el("div",{},el("b",{lang:"it",class:"say",onclick:()=>Voice.speak(v.w)},v.w),el("div",{class:"small muted"},UI==="ru"?v.ru:v.en),v.src?el("div",{class:"small muted",lang:"it"},t("fromEx")+" «"+v.src+"»"):null),el("div",{class:"row",style:"gap:6px;align-items:center"},el("span",{class:"tag"},"✓ "+(v.ok||0)+" · ✗ "+(v.no||0)),el("button",{class:"btn ghost sm",onclick:()=>{delete cdoc().saved[k];touch();render();}},t("remove")))));
  const all=el("details",{class:"card"},el("summary",{style:"cursor:pointer;font-weight:800"},t("allGloss")),el("div",{class:"muted small"},t("loading")));w.append(all);
  all.addEventListener("toggle",async()=>{if(!all.open||all.dataset.done)return;all.dataset.done=1;const box=el("div",{class:"stack",style:"gap:4px"});const seen=new Set();for(const m of MODS){const P=await cilsPack(m)||[];for(const x of P)for(const g of x.gloss||[]){const k=glossKey(g);if(seen.has(k))continue;seen.add(k);const b=el("button",{class:"btn sm ghost",style:"padding:2px 8px"},cdoc().saved[k]?"★":"☆");b.onclick=()=>{toggleSave(g,x.title_it);b.textContent=cdoc().saved[k]?"★":"☆";};box.append(el("div",{class:"row",style:"gap:8px;align-items:center"},b,el("b",{lang:"it"},g.lemma||g.w),el("span",{class:"muted small"},"— "+(UI==="ru"?g.ru:g.en))));}}all.lastChild.replaceWith(box);});}
function cilsMwPractice(w){const kind=S.setup&&S.setup.kind;const c=cdoc();const all=Object.entries(c.saved);if(!all.length){go("mywords");return;}
  const deck=shuffle(all).sort((a,b)=>((b[1].no||0)-(b[1].ok||0))-((a[1].no||0)-(a[1].ok||0))).slice(0,20);let i=0,right=0;const area=el("div",{class:"stack"});
  w.append(el("div",{class:"row between"},el("b",{},"★ "+t(kind==="flash"?"flash":kind==="quiz"?"quiz":"typeIt")),el("button",{class:"btn ghost sm",onclick:()=>go("mywords")},t("finish"))),area);
  const tr=v=>UI==="ru"?v.ru:v.en;const rec=(k,ok)=>{const v=cdoc().saved[k];if(v){ok?v.ok=(v.ok||0)+1:v.no=(v.no||0)+1;}if(ok)right++;touch();};
  const step=()=>{area.innerHTML="";if(i>=deck.length){area.append(el("div",{class:"results card",style:"text-align:center"},el("div",{class:"score"},right+"/"+deck.length)),el("button",{class:"btn primary",onclick:()=>go("mywords")},t("mywords")));return;}
    const [k,v]=deck[i];area.append(el("div",{class:"muted small"},(i+1)+" / "+deck.length));
    if(kind==="flash"){let flipped=false;const card=el("div",{class:"prompt",style:"cursor:pointer;min-height:140px",onclick:()=>{flipped=!flipped;face();}});const face=()=>{card.innerHTML="";card.append(flipped?el("div",{style:"font-size:1.3rem"},tr(v)):el("div",{lang:"it",style:"font-size:1.6rem;font-weight:800"},v.w),el("div",{class:"muted small"},t("tapFlip")));};face();Voice.speak(v.w);
      area.append(card,el("div",{class:"row",style:"gap:8px"},el("button",{class:"btn",onclick:()=>{rec(k,false);i++;step();}},t("unknown")),el("button",{class:"btn primary",onclick:()=>{rec(k,true);i++;step();}},t("known"))));}
    if(kind==="quiz"){const others=shuffle(all.filter(([kk])=>kk!==k)).slice(0,3);const opts=shuffle([[k,v],...others]);const grid=el("div",{class:"answers"});area.append(el("div",{class:"prompt"},el("div",{lang:"it",style:"font-size:1.5rem;font-weight:800"},v.w)),grid);let done=false;
      for(const[kk,vv]of opts)grid.append(el("button",{class:"ans",onclick:e=>{if(done)return;done=true;const ok=kk===k;e.currentTarget.classList.add(ok?"right":"wrong");[...grid.children].forEach((b,j)=>{if(opts[j][0]===k)b.classList.add("right");});rec(k,ok);setTimeout(()=>{i++;step();},ok?700:1500);}},tr(vv)));}
    if(kind==="type"){const inp=el("input",{type:"text",lang:"it",autocomplete:"off",autocapitalize:"off",spellcheck:"false",placeholder:t("typeHere"),style:"width:100%"});const fbx=el("div");let done=false;const go_=()=>{if(done){i++;step();return;}done=true;const ok=nz(inp.value)===nz(v.w)||nz(inp.value)===nz(v.form);rec(k,ok);fbx.append(el("div",{class:"feedback "+(ok?"ok":"no")},el("b",{lang:"it"},v.w)));btn.textContent="→";};
      const btn=el("button",{class:"btn primary"},t("check"));btn.onclick=go_;inp.onkeydown=e=>{if(e.key==="Enter")go_();};area.append(el("div",{class:"prompt"},el("div",{style:"font-size:1.3rem"},tr(v))),inp,btn,fbx);setTimeout(()=>inp.focus(),50);}};
  step();}

/* ---------- progress ---------- */
async function cilsProgress(w){const c=cdoc();w.append(el("h1",{},t("progTitle")));const done=Object.keys(c.ex).length;const sc=Object.values(c.ex).filter(r=>r.total);const acc=sc.length?sc.reduce((a,r)=>a+r.score/r.total,0)/sc.length:null;
  w.append(el("div",{class:"stat-tiles"},tile(S.doc.points||0,t("points")),tile(done,t("exDone")),tile(acc==null?"–":pct(acc),t("accuracy")),tile(Object.keys(c.saved).length,t("savedWords"))));
  const rows=el("div",{class:"stack"});for(const m of MODS){const P=await cilsPack(m)||[];const d=P.filter(x=>c.ex[x.id]);const s=d.filter(x=>c.ex[x.id].total);const a=s.length?s.reduce((acc_,x)=>acc_+c.ex[x.id].score/c.ex[x.id].total,0)/s.length:null;
    rows.append(el("div",{class:"row",style:"gap:10px;align-items:center"},el("span",{style:"min-width:10em"},MOD_ICON[m]+" "+t("m_"+m)),el("div",{style:"flex:1;height:10px;border-radius:99px;background:var(--line);overflow:hidden"},el("i",{style:"display:block;height:100%;width:"+(P.length?d.length/P.length*100:0)+"%;background:var(--accent)"})),el("span",{class:"small"},d.length+"/"+P.length+(a!=null?" · "+pct(a):""))));}
  w.append(section(t("byModule"),el("div",{class:"card"},rows)));
  const mk=el("div",{class:"stack"});for(let n=1;n<=4;n++){const r=c.mocks[n];mk.append(el("div",{class:"row between"},el("span",{},"Prova "+n),r?el("span",{class:"tag "+(r.pass?"good":"bad")},r.total+"/100"):el("span",{class:"tag"},t("notTaken"))));}
  w.append(section(t("mockHistory"),el("div",{class:"card"},mk)),el("div",{class:"row"},el("button",{class:"btn",onclick:()=>openSettings()},"⚙")));}

Object.assign(EXTRA_VIEWS,{practice:cilsPractice,module:cilsModule,ex:cilsEx,mocks:cilsMocks,mock:cilsMock,mockres:cilsMockRes,mywords:cilsMyWords,mwpractice:cilsMwPractice});
viewHome=cilsHome;viewProgress=cilsProgress;
{const _go=go;go=function(v,e){if(v!=="mock")clearInterval(S.mockTick);if(v!=="ex"&&v!=="mock")Player.stop();_go(v,e);};}
