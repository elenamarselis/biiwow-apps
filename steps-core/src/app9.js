
/* ---------- learning upgrades: Today session (spaced review + mixed practice), dictation, shadowing ---------- */
Object.assign(T.en,{todayTitle:"Today",todayDue:n=>n?`${n} words are due for review`:"A short mixed session",todayStart:"Start today's session",todayGo:"Continue",todayOpen:"Open",
  todayIntro:"One mixed session of 10 to 15 minutes: the words that are due, a few gap sentences, some grammar from chapters you have passed, then new words.",
  tdWords:"Words due for review",tdWordsD:(n,k)=>`${n} words`+(k?`, ${k} of them typed`:""),tdGap:"Fill the gap",tdGapD:n=>`${n} sentences`,tdGram:"Grammar from passed chapters",tdGramD:n=>`${n} mixed questions`,tdNew:"New words",tdNewD:n=>`${n} words to meet`,
  tdDone:"done",tdScore:(c,n)=>`${c} of ${n}`,tdEmpty:"Nothing is planned yet. Learn a first topic and come back.",tdAllDone:"Today's session is done. The words you practised come back when they are about to fade.",tdMix:"Mixed review",tdBack:"Home",tdRestart:"Plan another session",
  qGap:"Fill the gap",qGapD:"sentences, typed",qDict:"Dictation",qDictD:"hear a sentence, type it",
  gDict:"Dictation",gDictD:"Hear a sentence and type what you hear. Three speeds.",dictHear:"Listen and type the sentence",dictAgain:"Play",dictWords:(c,n)=>`${c} of ${n} words right`,dictNoVoice:"Dictation needs a voice for this language on the device.",dictPh:"type what you hear",
  gShadow:"Shadowing",gShadowD:"Listen, record yourself, compare. No score.",shListen:"Listen",shRecord:"Record",shStop:"Stop",shMine:"My recording",shBoth:"Model, then mine",shNA:"Recording is not available in this browser.",
  shHow:"Listen to the sentence, say it with the voice or right after it, then compare the two.",shNote:"Your recording stays on this device and is gone when you move on. Nothing is uploaded and nothing is scored: you are the judge.",
  coMild:"mild exclamation",
  ptAd:"Smart test",ptAdD:"~5–8 min · adapts to your answers",ptQA:i=>`Question ${i}`,ptFillQ:"Type the missing word",
  srsTitle:"“Mastered” now means remembered",srsNote:"A word now counts as mastered when you still recall it after a break of a week or more and can type it yourself. Choosing from options or flipping a card takes a word part of the way; Type it, Fill the gap and the Today session take it the rest. Words you practised recently are in review until then, so the number can be lower than before. Nothing you did is lost.",srsOk:"Got it"});
Object.assign(T.ru,{todayTitle:"Сегодня",todayDue:n=>n?`Пора повторить слов: ${n}`:"Короткое смешанное занятие",todayStart:"Начать занятие",todayGo:"Продолжить",todayOpen:"Открыть",
  todayIntro:"Одно смешанное занятие на 10–15 минут: слова, которые пора повторить, несколько предложений с пропуском, немного грамматики из пройденных глав, затем новые слова.",
  tdWords:"Слова на повторение",tdWordsD:(n,k)=>`слов: ${n}`+(k?`, из них вписать: ${k}`:""),tdGap:"Заполни пропуск",tdGapD:n=>`предложений: ${n}`,tdGram:"Грамматика из пройденных глав",tdGramD:n=>`вопросов вперемешку: ${n}`,tdNew:"Новые слова",tdNewD:n=>`новых слов: ${n}`,
  tdDone:"готово",tdScore:(c,n)=>`${c} из ${n}`,tdEmpty:"Пока нечего планировать. Выучите первую тему и возвращайтесь.",tdAllDone:"Занятие на сегодня выполнено. Слова вернутся, когда начнут забываться.",tdMix:"Смешанное повторение",tdBack:"На главную",tdRestart:"Составить ещё одно занятие",
  qGap:"Заполни пропуск",qGapD:"предложения, ответ вписать",qDict:"Диктант",qDictD:"послушать и записать",
  gDict:"Диктант",gDictD:"Послушайте предложение и запишите его. Три скорости.",dictHear:"Послушайте и запишите предложение",dictAgain:"Слушать",dictWords:(c,n)=>`Верных слов: ${c} из ${n}`,dictNoVoice:"Для диктанта на устройстве нужен голос этого языка.",dictPh:"запишите, что слышите",
  gShadow:"Повтор за диктором",gShadowD:"Слушайте, записывайте себя, сравнивайте. Без оценки.",shListen:"Слушать",shRecord:"Записать",shStop:"Стоп",shMine:"Моя запись",shBoth:"Образец, затем я",shNA:"Запись в этом браузере недоступна.",
  shHow:"Послушайте предложение, произнесите его вместе с голосом или сразу после, затем сравните.",shNote:"Запись остаётся на этом устройстве и исчезает при переходе дальше. Ничего не отправляется и не оценивается: судья — вы сами.",
  coMild:"мягкое восклицание",
  ptAd:"Умный тест",ptAdD:"~5–8 мин · подстраивается под ответы",ptQA:i=>`Вопрос ${i}`,ptFillQ:"Впишите пропущенное слово",
  srsTitle:"«Выучено» теперь значит «помню»",srsNote:"Слово считается выученным, если вы вспомнили его после перерыва в неделю или больше и смогли вписать сами. Выбор из вариантов и карточки продвигают слово только часть пути; дальше его ведут «Напиши слово», «Заполни пропуск» и занятие «Сегодня». Недавно пройденные слова пока на повторении, поэтому число может быть меньше прежнего. Ничего из сделанного не потеряно.",srsOk:"Понятно"});

/* ----- dictation: listen before you see ----- */
GAMES.dictation={k:"gDict",d:"gDictD",icon:"✍",base:20};
function playDictation(area){const item=cur();const sent=String(item.example||item.en);let rate=(S.round.dictRate)||1.0;let done=false;const t0=Date.now();
  if(!("speechSynthesis" in window)||(Voice.voices.length&&!Voice.pick())){area.append(el("div",{class:"card"},t("dictNoVoice")),el("div",{class:"row",style:"justify-content:center"},el("button",{class:"btn primary",onclick:()=>{S.round.results.push({id:item.id,ok:true,ms:0,nostat:true,redo:true});next();}},t("next"))));return;}
  const say=()=>Voice.speak(sent,rate);const chips=el("div",{class:"chips",style:"justify-content:center"});
  const drawChips=()=>{chips.innerHTML="";for(const r of[0.9,1.0,1.1])chips.append(el("button",{class:"chip","aria-pressed":rate===r?"true":"false",onclick:()=>{rate=r;S.round.dictRate=r;drawChips();say();}},r.toFixed(1)+"×"));};drawChips();
  area.append(el("div",{class:"prompt"},el("button",{class:"spk lg",style:"width:72px;height:72px",html:ICONS.speaker,title:t("dictAgain"),onclick:say}),el("div",{class:"muted small"},t("dictHear")),chips));
  const inp=el("textarea",{rows:"2",autocomplete:"off",autocapitalize:"off",spellcheck:"false",lang:LANG.code,placeholder:t("dictPh"),style:"width:100%;font:inherit;font-size:1.1rem;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);color:inherit;resize:vertical"});
  const fb=el("div",{class:"stack"});const btn=el("button",{class:"btn primary"},t("check"));const N=strictAcc()?normA:norm;const toks=s=>String(s).split(/\s+/).map(N).filter(Boolean);
  const finish=skip=>{if(done)return;done=true;inp.disabled=true;const want=String(sent).split(/\s+/).filter(x=>N(x));const got=toks(inp.value);const bag=new Map();for(const g of got)bag.set(g,(bag.get(g)||0)+1);
    let hit=0;const marks=want.map(wd=>{const k=N(wd);const n=bag.get(k)||0;if(n>0){bag.set(k,n-1);hit++;return [wd,true];}return [wd,false];});const ok=!skip&&hit===want.length&&got.length===want.length&&toks(sent).join(" ")===got.join(" ");
    record(item,ok,Date.now()-t0);$("#rpts").textContent=S.round.points;
    fb.append(el("div",{class:"feedback "+(ok?"ok":"no")},el("b",{},ok?t("right"):t("dictWords",hit,want.length))),
      el("div",{class:"card flat stack",style:"gap:6px"},el("div",{class:"row",style:"gap:8px;align-items:center"},el("span",{lang:LANG.code,style:"font-weight:600;line-height:1.7"},...marks.flatMap(([wd,g],i)=>[i?" ":"",g?wd:el("span",{style:"color:var(--bad);text-decoration:underline"},wd)])),spkBtn(sent,"sm")),TRX(item)?el("div",{class:"muted small"},TRX(item)):null,el("div",{class:"small"},el("b",{lang:LANG.code},item.en)," · "+TR(item))));
    btn.textContent=t("next");btn.onclick=next;btn.focus();};
  btn.onclick=()=>finish(false);inp.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();done?next():finish(false);}};
  area.append(inp,el("div",{class:"row",style:"gap:8px"},btn,el("button",{class:"btn ghost sm",onclick:()=>finish(true)},t("showAnswer"))),fb);setTimeout(()=>{say();inp.focus();},250);}

/* ----- shadowing: hear, record, compare; nothing is scored or uploaded ----- */
GAMES.shadow={k:"gShadow",d:"gShadowD",icon:"🎙",base:0};
const Shadow={rec:null,url:null,stop(){try{if(Shadow.rec&&Shadow.rec.state==="recording")Shadow.rec.stop();}catch(e){}Shadow.rec=null;if(Shadow.url){try{URL.revokeObjectURL(Shadow.url);}catch(e){}Shadow.url=null;}}};
function playShadow(area){const item=cur();const sent=String(item.example||item.en);Shadow.stop();let chunks=[];
  const rb=el("button",{class:"btn primary"},"● "+t("shRecord"));const mine=el("button",{class:"btn",hidden:true},"▶ "+t("shMine"));const both=el("button",{class:"btn",hidden:true},t("shBoth"));
  const playMine=()=>{if(Shadow.url)new Audio(Shadow.url).play().catch(()=>{});};
  rb.onclick=async()=>{if(Shadow.rec&&Shadow.rec.state==="recording"){Shadow.rec.stop();return;}if(!navigator.mediaDevices||!window.MediaRecorder){toast(t("shNA"),4000);return;}
    try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const rec=new MediaRecorder(st);Shadow.rec=rec;chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
      rec.onstop=()=>{st.getTracks().forEach(tr=>tr.stop());if(Shadow.url)try{URL.revokeObjectURL(Shadow.url);}catch(e){}Shadow.url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||"audio/webm"}));mine.hidden=false;both.hidden=false;rb.textContent="● "+t("shRecord");};
      rec.start();rb.textContent="■ "+t("shStop");}catch(e){toast(t("shNA"),4000);}};
  mine.onclick=playMine;both.onclick=()=>{Voice.speak(sent);const wait=setInterval(()=>{if(!speechSynthesis.speaking&&!speechSynthesis.pending){clearInterval(wait);playMine();}},200);setTimeout(()=>clearInterval(wait),20000);};
  area.append(el("div",{class:"prompt"},el("div",{lang:LANG.code,style:"font-size:1.25rem;font-weight:600;line-height:1.6"},sent),TRX(item)?el("div",{class:"muted small"},TRX(item)):null,el("div",{class:"small"},el("b",{lang:LANG.code},item.en),item.ipa?el("span",{class:"ipa"}," /"+item.ipa+"/"):null)),
    el("p",{class:"muted small",style:"text-align:center"},t("shHow")),
    el("div",{class:"row",style:"gap:8px;flex-wrap:wrap;justify-content:center"},el("button",{class:"btn",onclick:()=>Voice.speak(sent)},"🔊 "+t("shListen")),rb,mine,both),
    el("div",{class:"row",style:"justify-content:center;margin-top:10px"},el("button",{class:"btn primary big",onclick:()=>{Shadow.stop();S.round.results.push({id:item.id,ok:true,ms:0,nostat:true});next();}},t("next"))),
    el("p",{class:"muted small",style:"text-align:center"},t("shNote")));setTimeout(()=>Voice.speak(sent),250);}
const EXTRA_GAMES={dictation:playDictation,shadow:playShadow};

/* ----- Today: one mixed session ----- */
const tdAdv=()=>["B2","C1","C2"].includes(S.level);
async function todayBuild(){const L=S.level;const[v,g]=await Promise.all([vocabFor(L),grammarFor(L)]);const P=typeof gapFor==="function"?await gapFor(L):null;const now=Date.now();const steps=[];
  const due=(v||[]).filter(x=>{const s=wstat(x);return s&&wdue(s)<=now;}).sort((a,b)=>wdue(wstat(a))-wdue(wstat(b))).slice(0,20);
  if(due.length){const typed=due.filter(x=>tdAdv()||wbox(wstat(x))>=2).map(x=>x.id);steps.push({k:"words",ids:due.map(x=>x.id),typed,n:due.length});}
  if(P&&P.length)steps.push({k:"gap",n:Math.min(5,P.length)});
  const passed=(g?g.sections:[]).filter(s=>{const st=gstat(L,s.id);return st&&st.best>=0.8;});
  if(passed.length){const pool=[];for(const s of passed){const st=gstat(L,s.id);for(const e of s.exercises){const r=st.ex&&st.ex[e.id];let wt=!r?2:r.no>r.ok?4:1;if(tdAdv()&&(e.type==="fill"||e.type==="order"))wt+=2;pool.push({e,s,wt:wt*Math.random()});}}
    const q=pool.sort((a,b)=>b.wt-a.wt).slice(0,5).map(({e,s})=>Object.assign({},e,{id:s.id+"/"+e.id,_sid:s.id,_eid:e.id}));steps.push({k:"gram",queue:shuffle(q),n:q.length});}
  const fresh=(v||[]).filter(x=>!wstat(x));if(fresh.length&&due.length<15){const tp=fresh[0].topic;const ids=fresh.filter(x=>x.topic===tp).slice(0,8).map(x=>x.id);steps.push({k:"new",ids,n:ids.length});}
  return {day:dayKey(),L,steps,running:null};}
function todayRun(i){const td=S.today;const st=td&&td.steps[i];if(!st)return;td.running=i;const L=S.level;
  if(st.k==="words")startRound({game:"quiz",dir:"e2t",pick:"manual",ids:st.ids,size:st.ids.length,gameFor:Object.fromEntries(st.typed.map(id=>[id,"type"]))});
  else if(st.k==="new")startRound({game:"flash",dir:"t2e",pick:"manual",ids:st.ids,size:st.ids.length});
  else if(st.k==="gap")gapFor(L).then(P=>{if(P)gapStart(L,P,{kind:"all",size:st.n});});
  else if(st.k==="gram"){S.test={level:L,sid:"_mix",section:{id:"_mix",title_en:T.en.tdMix,title_ru:T.ru.tdMix,exercises:st.queue},queue:st.queue.slice(),i:0,results:[],points:0,streak:0,t0:Date.now(),mix:true,quitTo:"today"};go("gtest");}}
async function viewToday(w){const today=dayKey();if(!S.today||S.today.day!==today||S.today.L!==S.level){w.append(el("span",{class:"muted small"},t("loading")));S.today=await todayBuild();if(S.view!=="today")return;w.innerHTML="";}
  const td=S.today;const left=td.steps.findIndex(s=>!s.done);const all=td.steps.length&&left<0;
  w.append(el("div",{},el("p",{class:"eyebrow"},lvTag(S.level)),el("h1",{},t("todayTitle")),el("p",{class:"muted"},all?t("tdAllDone"):t("todayIntro"))));
  if(!td.steps.length){w.append(el("div",{class:"card"},t("tdEmpty")),el("button",{class:"btn primary",style:"align-self:flex-start",onclick:()=>go("words")},t("allTopics")));return;}
  const lab={words:["tdWords",s=>t("tdWordsD",s.n,s.typed.length)],gap:["tdGap",s=>t("tdGapD",s.n)],gram:["tdGram",s=>t("tdGramD",s.n)],new:["tdNew",s=>t("tdNewD",s.n)]};
  const list=el("div",{class:"stack"});td.steps.forEach((s,i)=>{list.append(el("div",{class:"card row between",style:"align-items:center;gap:10px"+(i===left?";border-color:var(--accent)":"")},
    el("span",{class:"stack",style:"gap:2px"},el("b",{},(i+1)+". "+t(lab[s.k][0])),el("span",{class:"muted small"},lab[s.k][1](s))),
    s.done?el("span",{class:"tag good"},"✓ "+(s.score?t("tdScore",s.score[0],s.score[1]):t("tdDone"))):i===left?el("button",{class:"btn primary",onclick:()=>todayRun(i)},i===0?t("todayStart"):t("todayGo")):el("span",{class:"tag"},"…")));});
  w.append(list);
  if(all){if(S.doc.todayDone!==today){S.doc.todayDone=today;touch();}w.append(el("div",{class:"row",style:"gap:8px"},el("button",{class:"btn primary",onclick:()=>go("home")},t("tdBack")),el("button",{class:"btn ghost",onclick:()=>{S.today=null;go("today");}},t("tdRestart"))));}}
Object.assign(EXTRA_VIEWS,{today:viewToday});
{const _go9=go;go=function(v,e){const td=S.today;if(v!=="play")Shadow.stop();if(v==="gsection"&&e&&e.sid==="_mix"){v="today";e=undefined;}
  if(td&&td.running!=null){if(v==="results"||v==="gapres"||v==="gresults"){const st=td.steps[td.running];
      if(st){st.done=true;if(v==="results"&&S.round&&S.round.summary)st.score=[S.round.summary.correct,S.round.summary.total];else if(v==="gapres"&&S.gapLast)st.score=[S.gapLast.res.filter(r=>r.ok).length,S.gapLast.res.length];else if(v==="gresults"&&S.test&&S.test.summary)st.score=[S.test.summary.correct,S.test.summary.total];if(st.k==="new")st.score=null;}
      td.running=null;if(v==="results")S.round=null;if(v==="gresults")S.test=null;return _go9("today");}
    if(!["play","gapplay","gtest","today"].includes(v))td.running=null;}
  _go9(v,e);};}
{const _h9=viewHome;viewHome=async function(w){const r=await _h9(w);if(S.view!=="home"||!S.doc||w.querySelector(".today-card"))return r;const v=S.vocab[S.level]||[];const now=Date.now();const due=v.filter(x=>{const s=wstat(x);return s&&wdue(s)<=now;}).length;const done=S.doc.todayDone===dayKey();
  const card=el("button",{class:"card today-card",style:"text-align:left;display:flex;gap:14px;align-items:center;width:100%;cursor:pointer;border-color:var(--accent);box-shadow:0 0 0 2px var(--accent-soft)",onclick:()=>go("today")},el("span",{style:"font-size:1.8rem"},done?"✓":"▶"),
    el("span",{class:"stack",style:"gap:2px;flex:1"},el("b",{style:"font-size:1.1rem"},t("todayTitle")+(due?" · "+due:"")),el("span",{class:"muted small"},done?t("tdAllDone"):t("todayDue",due))),el("span",{class:"btn primary",style:"pointer-events:none"},done?t("todayOpen"):t("todayStart")));
  const tiles=w.querySelector(".stat-tiles");if(tiles)tiles.before(card);else w.prepend(card);
  if(!S.doc.srsNoteSeen&&Object.keys(S.doc.words||{}).length){const note=el("div",{class:"card flat stack",style:"gap:6px"},el("b",{},t("srsTitle")),el("span",{class:"small"},t("srsNote")),el("button",{class:"btn sm",style:"align-self:flex-start",onclick:()=>{S.doc.srsNoteSeen=1;touch();note.remove();}},t("srsOk")));card.after(note);}else if(!S.doc.srsNoteSeen&&S.doc){S.doc.srsNoteSeen=1;}
  return r;};}
