/* ---------- teacher / helper: invite someone by email; they see your progress and leave comments or corrections ---------- */
Object.assign(T.en,{tcMenu:"👩‍🏫 Teacher or helper",tcTitle:"Teacher or helper",tcIntro:"Invite a teacher or someone who helps you. They get a private link to see your progress and exercises and to leave comments and corrections. They don't need an account. You can remove access at any time.",
  tcEmail:"Their email",tcInvite:"Invite by email",tcNeedAccount:"Invitations need an account, so that your progress is saved online. Create one with your email and a password; your guest progress can come with you.",tcCreate:"Create an account",
  tcNone:"Nobody has access yet.",tcHave:"People with access",tcRemove:"Remove",tcRemoved:"Access removed",tcCopy:"Copy link",tcCopied:"Link copied",tcResend:"Email again",tcBadEmail:"Please enter a valid email.",tcOffline:"No connection to the server. Try again when you're online.",
  tcMailSubject:n=>`${n} invites you to follow their ${LANG.en.name} progress on biiwow`,
  tcMailBody:(n,u)=>`Hello,\n\nI'm learning with biiwow (${APPNAME()}). With this private link you can see my progress and exercises and leave me comments and corrections:\n\n${u}\n\nThank you!\n${n}`,
  tcSent:"Your email app opens with the invitation. If it doesn't, copy the link and send it yourself.",
  tcComments:"Comments from your teacher",tcNew:n=>`${n} new`,tcNoComments:"No comments yet.",tcCorrection:"Correction",tcAbout:"About",tcFrom:"From",tcDismiss:"Delete",
  tcViewTitle:n=>`${n}: progress`,tcViewIntro:n=>`You are viewing ${n}'s progress with a private link. Only you and ${n} see your comments.`,tcYourName:"Your name (shown with your comments)",tcLinkBad:"This link is not valid any more. Ask for a new invitation.",
  tcGeneral:"General comment",tcComment:"Comment",tcCorrect:"Correct / comment",tcSend:"Send",tcSentToast:"Comment sent",tcYourComments:"Comments sent",tcDelete:"Delete",tcRefresh:"Refresh",
  tcLevels:"Levels",tcWords:"words",tcChapters:"chapters passed",tcPlacement:"Level test",tcRecent:"Recent activity",tcHard:"Hardest words",tcSaved:"Saved words",tcNothing:"Nothing yet.",tcLastActive:"Last active",tcSessions:"sessions",
  tcCommentPh:"Your comment",tcCorrPh:"Corrected version (optional)",tcOpenApp:"Open the app",tcBest:"best"});
Object.assign(T.ru,{tcMenu:"👩‍🏫 Учитель или помощник",tcTitle:"Учитель или помощник",tcIntro:"Пригласите учителя или человека, который вам помогает. Он получит личную ссылку: сможет видеть ваш прогресс и упражнения и оставлять комментарии и исправления. Аккаунт ему не нужен. Доступ можно убрать в любой момент.",
  tcEmail:"Его email",tcInvite:"Пригласить по email",tcNeedAccount:"Для приглашения нужен аккаунт, чтобы прогресс сохранялся онлайн. Создайте его с email и паролем — прогресс гостя можно перенести.",tcCreate:"Создать аккаунт",
  tcNone:"Пока ни у кого нет доступа.",tcHave:"У кого есть доступ",tcRemove:"Убрать",tcRemoved:"Доступ убран",tcCopy:"Скопировать ссылку",tcCopied:"Ссылка скопирована",tcResend:"Отправить ещё раз",tcBadEmail:"Введите правильный email.",tcOffline:"Нет связи с сервером. Попробуйте, когда будете онлайн.",
  tcMailSubject:n=>`${n} приглашает вас следить за прогрессом в biiwow`,
  tcMailBody:(n,u)=>`Здравствуйте!\n\nЯ учу язык в biiwow (${APPNAME()}). По этой личной ссылке можно посмотреть мой прогресс и упражнения и оставить комментарии и исправления:\n\n${u}\n\nСпасибо!\n${n}`,
  tcSent:"Откроется почтовое приложение с приглашением. Если не открылось — скопируйте ссылку и отправьте её сами.",
  tcComments:"Комментарии учителя",tcNew:n=>`новых: ${n}`,tcNoComments:"Комментариев пока нет.",tcCorrection:"Исправление",tcAbout:"К чему",tcFrom:"От",tcDismiss:"Удалить",
  tcViewTitle:n=>`${n}: прогресс`,tcViewIntro:n=>`Вы смотрите прогресс ученика (${n}) по личной ссылке. Ваши комментарии видите только вы и ${n}.`,tcYourName:"Ваше имя (будет видно рядом с комментариями)",tcLinkBad:"Эта ссылка больше не действует. Попросите новое приглашение.",
  tcGeneral:"Общий комментарий",tcComment:"Комментарий",tcCorrect:"Исправить / прокомментировать",tcSend:"Отправить",tcSentToast:"Комментарий отправлен",tcYourComments:"Отправленные комментарии",tcDelete:"Удалить",tcRefresh:"Обновить",
  tcLevels:"Уровни",tcWords:"слов",tcChapters:"глав сдано",tcPlacement:"Тест уровня",tcRecent:"Последние занятия",tcHard:"Самые трудные слова",tcSaved:"Сохранённые слова",tcNothing:"Пока ничего.",tcLastActive:"Последняя активность",tcSessions:"занятий",
  tcCommentPh:"Ваш комментарий",tcCorrPh:"Исправленный вариант (необязательно)",tcOpenApp:"Открыть приложение",tcBest:"лучший"});
const APPNAME=()=>"biiwow "+LANG.appName;
const tcFmt=ts=>{try{return new Date(ts).toLocaleString(UI==="ru"?"ru-RU":"en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});}catch(e){return "";}};
const tcBase=()=>location.origin+location.pathname.replace(/index\.html$/,"");
const tcApi=async(path,opt={})=>{try{const r=await fetch(path,Object.assign({cache:"no-store"},opt,{headers:Object.assign({"Content-Type":"application/json","x-profile-key":S.secret||""},opt.headers||{})}));if(!r.ok)return {err:r.status};return await r.json();}catch(e){return {err:0};}};
/* ----- learner side ----- */
S.tcC=null;
async function tcFetch(){if(!S.doc||S.guest||!S.name||TEACH)return;const r=await tcApi("api/comments/"+encodeURIComponent(S.name));if(Array.isArray(r)){S.tcC=r;renderShell();}}
const tcUnseen=()=>(S.tcC||[]).filter(c=>c.at>(S.doc&&S.doc.tcSeen||0)).length;
function tcMail(email,token){const u=tcBase()+"?teach="+token;const n=(S.doc&&S.doc.name)||S.name;location.href="mailto:"+encodeURIComponent(email)+"?subject="+encodeURIComponent(t("tcMailSubject",n))+"&body="+encodeURIComponent(t("tcMailBody",n,u));}
async function tcCopy(token){const u=tcBase()+"?teach="+token;try{await navigator.clipboard.writeText(u);toast(t("tcCopied"));}catch(e){prompt(t("tcCopy"),u);}}
async function openTeachers(){if(S.guest||!S.name){const close=modal(t("tcTitle"),el("div",{class:"stack"},el("p",{},t("tcNeedAccount")),el("button",{class:"btn primary",onclick:()=>{close();logout();}},t("tcCreate"))));return;}
  const list=el("div",{class:"stack",style:"gap:8px"},el("span",{class:"muted small"},t("loading")));const inp=el("input",{type:"email",placeholder:t("tcEmail"),autocomplete:"off",style:"width:100%"});const note=el("p",{class:"muted small",style:"margin:0"});
  const draw=async()=>{const r=await tcApi("api/share/"+encodeURIComponent(S.name));list.innerHTML="";if(!Array.isArray(r)){list.append(el("p",{class:"muted small"},t("tcOffline")));return;}
    if(!r.length){list.append(el("p",{class:"muted small",style:"margin:0"},t("tcNone")));return;}list.append(el("b",{},t("tcHave")));
    for(const s of r)list.append(el("div",{class:"card flat stack",style:"gap:6px;padding:10px"},el("div",{class:"row between"},el("b",{},s.email),el("span",{class:"muted small"},tcFmt(s.at))),
      el("div",{class:"row",style:"gap:6px;flex-wrap:wrap"},el("button",{class:"btn sm",onclick:()=>tcMail(s.email,s.token)},"✉ "+t("tcResend")),el("button",{class:"btn sm",onclick:()=>tcCopy(s.token)},"🔗 "+t("tcCopy")),
        el("button",{class:"btn sm ghost",style:"color:var(--bad)",onclick:async()=>{const x=await tcApi("api/share/"+encodeURIComponent(S.name)+"/"+s.token,{method:"DELETE"});if(x&&x.ok){toast(t("tcRemoved"));draw();}else toast(t("tcOffline"));}},t("tcRemove")))));};
  const btn=el("button",{class:"btn primary",onclick:async()=>{const email=inp.value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast(t("tcBadEmail"));return;}btn.disabled=true;
    const r=await tcApi("api/share/"+encodeURIComponent(S.name),{method:"POST",body:JSON.stringify({email,learner:(S.doc&&S.doc.name)||S.name})});btn.disabled=false;if(!r||!r.token){toast(t("tcOffline"),4000);return;}
    inp.value="";note.textContent=t("tcSent");draw();tcMail(r.email,r.token);}},"✉ "+t("tcInvite"));
  modal(t("tcTitle"),el("div",{class:"stack"},el("p",{class:"muted"},t("tcIntro")),inp,btn,note,list));draw();}
function tcCommentCard(c,onDel){return el("div",{class:"card stack",style:"gap:6px"},el("div",{class:"row between",style:"gap:8px;flex-wrap:wrap"},el("b",{},"👩‍🏫 "+(c.by||c.email)),el("span",{class:"muted small"},tcFmt(c.at))),
  c.label?el("div",{class:"small muted"},t("tcAbout")+": "+c.label):null,c.text?el("p",{style:"margin:0;white-space:pre-wrap"},c.text):null,
  c.correction?el("div",{class:"stack",style:"gap:4px"},el("span",{class:"eyebrow"},"✎ "+t("tcCorrection")),el("div",{lang:LANG.code,style:"white-space:pre-wrap;padding:10px 12px;border-radius:12px;background:var(--accent-soft)"},c.correction)):null,
  onDel?el("div",{class:"row"},el("button",{class:"btn sm ghost",onclick:onDel},t("tcDismiss"))):null);}
function viewTComments(w){w.append(el("div",{},el("h1",{},"👩‍🏫 "+t("tcComments"))));const box=el("div",{class:"stack"},el("span",{class:"muted small"},t("loading")));w.append(box,el("button",{class:"btn",style:"align-self:flex-start",onclick:openTeachers},t("tcMenu")));
  const draw=()=>{box.innerHTML="";const cs=(S.tcC||[]).slice().sort((a,b)=>b.at-a.at);if(!cs.length){box.append(el("p",{class:"muted"},t("tcNoComments")));return;}
    for(const c of cs)box.append(tcCommentCard(c,async()=>{const r=await tcApi("api/comments/"+encodeURIComponent(S.name)+"/"+c.id,{method:"DELETE"});if(r&&r.ok){S.tcC=S.tcC.filter(x=>x.id!==c.id);draw();}else toast(t("tcOffline"));}));
    if(S.doc){S.doc.tcSeen=Math.max(...cs.map(c=>c.at));touch();setTimeout(renderShell,0);}};
  tcFetch().then(()=>{if(S.view==="tcomments")draw();});if(S.tcC)draw();}
EXTRA_VIEWS.tcomments=viewTComments;
const tcFor=target=>(S.tcC||[]).filter(c=>c.target===target).sort((a,b)=>b.at-a.at);
{const _os=openSettings;openSettings=function(){_os();const body=document.querySelector("#modal-root .modal .stack");if(!body)return;
  body.append(el("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},el("button",{class:"btn",onclick:()=>{document.querySelector("#modal-root").innerHTML="";openTeachers();}},t("tcMenu")),
    S.guest?null:el("button",{class:"btn ghost",onclick:()=>{document.querySelector("#modal-root").innerHTML="";go("tcomments");}},"💬 "+t("tcComments")+(tcUnseen()?" · "+t("tcNew",tcUnseen()):""))));};}
{const _act=activate;activate=function(doc,key,opts){const r=_act(doc,key,opts);S.tcC=null;setTimeout(tcFetch,300);return r;};}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")tcFetch();});
/* ----- teacher side: ?teach=<token> ----- */
const TEACH=(()=>{try{const m=location.search.match(/[?&]teach=([0-9a-f]{36})/);return m?{token:m[1],data:null}:null;}catch(e){return null;}})();
{const _rs=renderShell;renderShell=function(){_rs();const hr=document.querySelector(".hdr-right");if(!hr)return;let chip=document.querySelector("#tc-chip");
  if(TEACH){["#levels","#tabs","#who"].forEach(s=>{const e=document.querySelector(s);if(e)e.hidden=true;});document.querySelectorAll(".hdr-right .pill:not(#who)").forEach(e=>{if(!e.classList.contains("btn-like"))e.hidden=true;});return;}
  const n=S.doc&&!S.guest?tcUnseen():0;if(!n){if(chip)chip.remove();return;}if(!chip){chip=el("button",{class:"pill btn-like",id:"tc-chip",title:t("tcComments"),style:"background:var(--accent);color:#fff",onclick:()=>go("tcomments")});hr.insertBefore(chip,document.querySelector("#who"));}chip.textContent="👩‍🏫 "+n;};}
if(TEACH){const _render=render;render=function(){renderShell();const main=$("#main");main.innerHTML="";const w=el("div",{class:"wrap"});main.append(w);viewTeach(w);};}
const tcName=()=>{try{return localStorage.getItem("biiwow.teacher.name")||"";}catch(e){return "";}};
function tcSendBox(target,label,opts={}){const ta=el("textarea",{rows:3,placeholder:t("tcCommentPh"),style:"width:100%;font:inherit;padding:10px;border-radius:12px;border:1.5px solid var(--line)"});
  const cor=opts.correction!=null?el("textarea",{rows:Math.min(16,Math.max(5,String(opts.correction).split("\n").length+2)),lang:LANG.code,placeholder:t("tcCorrPh"),style:"width:100%;font:inherit;padding:10px;border-radius:12px;border:1.5px solid var(--line)"}):null;if(cor)cor.value=opts.correction;
  const btn=el("button",{class:"btn primary",onclick:async()=>{const text=ta.value.trim();const correction=cor&&cor.value!==opts.correction?cor.value:"";if(!text&&!correction)return;btn.disabled=true;
    const r=await tcApi("api/teach/"+TEACH.token+"/comment",{method:"POST",body:JSON.stringify({target,label,text,correction,author:tcName()})});btn.disabled=false;if(!r||!r.id){toast(t("tcOffline"),4000);return;}
    TEACH.data.comments.push(r);toast(t("tcSentToast"));opts.onSent&&opts.onSent();render();}},t("tcSend"));
  return el("div",{class:"stack",style:"gap:8px"},cor?el("span",{class:"eyebrow"},"✎ "+t("tcCorrection")):null,cor,ta,btn);}
function tcBtn(target,label,opts={}){const n=TEACH&&TEACH.data?TEACH.data.comments.filter(c=>c.target===target).length:0;return el("button",{class:"btn sm"+(opts.correction!=null?" primary":""),onclick:()=>{const close=modal(label,el("div",{class:"stack"},...(TEACH.data.comments.filter(c=>c.target===target).map(c=>tcCommentCard(c))),tcSendBox(target,label,Object.assign({},opts,{onSent:()=>close()}))));}},(opts.correction!=null?"✎ "+t("tcCorrect"):"💬 "+t("tcComment"))+(n?" · "+n:""));}
async function viewTeach(w){if(!TEACH.data){w.append(el("p",{class:"muted"},t("loading")));const r=await tcApi("api/teach/"+TEACH.token);if(!r||r.err!==undefined||!r.doc){w.innerHTML="";w.append(el("div",{class:"card"},t("tcLinkBad")));return;}TEACH.data=r;w.innerHTML="";}
  const D=TEACH.data,doc=D.doc,n=D.learner||doc.name||"";
  const nm=el("input",{type:"text",value:tcName(),placeholder:t("tcYourName"),style:"max-width:320px",oninput:e=>{try{localStorage.setItem("biiwow.teacher.name",e.target.value.trim());}catch(x){}}});
  const ss=(doc.sessions||[]).filter(s=>!s.app||s.app===LANG.code);const last=Math.max(0,...ss.map(s=>s.at||0),doc.updatedAt||0);
  w.append(el("div",{},el("p",{class:"eyebrow"},"👩‍🏫 "+APPNAME()),el("h1",{},t("tcViewTitle",n)),el("p",{class:"muted"},t("tcViewIntro",n))),
    el("label",{class:"stack",style:"gap:4px"},el("span",{class:"small muted"},t("tcYourName")),nm),
    el("div",{class:"tiles"},tile(doc.points||0,t("points")),tile(doc.streakDays||0,t("dayStreak")),tile(ss.length,t("tcSessions")),tile(last?tcFmt(last):"–",t("tcLastActive"))),
    section("💬 "+t("tcGeneral"),el("div",{class:"card stack"},tcSendBox("general",t("tcGeneral")))));
  const box=el("div",{class:"stack"});w.append(box);
  try{await (typeof TEACH_SECTIONS==="function"?TEACH_SECTIONS:tcStepsSections)(doc,box);}catch(e){box.append(el("p",{class:"muted"},String(e&&e.message||e)));}
  const mine=D.comments.slice().sort((a,b)=>b.at-a.at);if(mine.length){const cl=el("div",{class:"stack"});for(const c of mine)cl.append(tcCommentCard(c,async()=>{const r=await tcApi("api/teach/"+TEACH.token+"/comment?id="+c.id,{method:"DELETE"});if(r&&r.ok){D.comments=D.comments.filter(x=>x.id!==c.id);render();}}));w.append(section(t("tcYourComments"),cl));}
  w.append(el("div",{class:"row",style:"gap:8px"},el("button",{class:"btn",onclick:()=>{TEACH.data=null;render();}},"↻ "+t("tcRefresh")),el("a",{class:"btn ghost",href:tcBase()},t("tcOpenApp"))));}
async function tcStepsSections(doc,box){const S0=S.doc;const lvls=(typeof ALLLV!=="undefined"?ALLLV:LEVELS);
  // word and grammar stats read from the learner's doc
  const ws=id=>(doc.words||{})[id];const mast=x=>{const s=ws(x.id);return !!s&&(s.correct||0)>=2&&(s.correct||0)/((s.correct||0)+(s.wrong||0))>=0.7;};
  const lv=el("div",{class:"stack"});box.append(section(t("tcLevels"),lv));
  for(const L of lvls){const v=await vocabFor(L);if(!v)continue;const g=await grammarFor(L);const m=v.filter(mast).length;const touched=v.filter(x=>ws(x.id)).length;
    const gs=g?g.sections.map(s=>({s,st:(doc.grammar||{})[L+":"+s.id]})).filter(x=>x.st):[];if(!touched&&!gs.length)continue;
    const card=el("div",{class:"card stack",style:"gap:8px"},el("div",{class:"row between"},el("b",{},(L==="COLL"?"💬 "+t("levelCOLL"):L+" · "+t("level"+L))),el("span",{class:"muted small"},m+" / "+v.length+" "+t("tcWords")+(g?" · "+gs.filter(x=>x.st.best>=0.8).length+" / "+g.sections.length+" "+t("tcChapters"):""))));
    for(const {s,st} of gs)card.append(el("div",{class:"row between",style:"gap:8px;flex-wrap:wrap"},el("span",{},(UI==="ru"?s.title_ru:s.title_en)+" · "+t("tcBest")+" "+pct(st.best||0)),tcBtn("g:"+L+":"+s.id,L+" · "+(UI==="ru"?s.title_ru:s.title_en))));
    lv.append(card);}
  if(doc.placement&&doc.placement.level)box.append(section(t("tcPlacement"),el("div",{class:"card row between"},el("b",{},doc.placement.level),el("span",{class:"muted small"},doc.placement.at?tcFmt(doc.placement.at):""))));
  const ss=(doc.sessions||[]).filter(s=>!s.app||s.app===LANG.code).slice(0,25);const rec=el("div",{class:"stack",style:"gap:6px"});
  for(const s of ss){const G=GAMES[s.game];const name=G?t(G.k):s.game;rec.append(el("div",{class:"card flat row between",style:"gap:8px;flex-wrap:wrap;padding:10px"},el("span",{},el("b",{},name),el("span",{class:"muted small"}," · "+(s.level==="COLL"?"💬":s.level||"")+" · "+(s.total!=null?s.correct+"/"+s.total:"")+" · "+tcFmt(s.at))),tcBtn("s:"+s.at,name+" · "+(s.level||"")+" · "+tcFmt(s.at))));}
  box.append(section(t("tcRecent"),ss.length?rec:el("p",{class:"muted"},t("tcNothing"))));
  const all=[];for(const L in S.vocab)for(const x of S.vocab[L]||[])all.push(x);const byId=new Map(all.map(x=>[x.id,x]));
  const hard=Object.entries(doc.words||{}).filter(([id,s])=>(s.correct||0)+(s.wrong||0)>=2&&byId.has(id)).map(([id,s])=>({x:byId.get(id),s,a:(s.correct||0)/((s.correct||0)+(s.wrong||0))})).sort((a,b)=>a.a-b.a).slice(0,15);
  const hl=el("div",{class:"wlist"});for(const h of hard)hl.append(el("div",{class:"witem"},el("div",{},el("b",{lang:LANG.code},h.x.en),el("div",{class:"muted small"},TR(h.x))),el("span",{class:"tag"},h.x.level==="COLL"?"💬":h.x.level),el("span",{class:"muted small"},"✓"+(h.s.correct||0)+" ✗"+(h.s.wrong||0))));
  box.append(section(t("tcHard"),hard.length?hl:el("p",{class:"muted"},t("tcNothing"))));
  const sv=Object.keys(doc.saved||{});if(sv.length){const sl=el("div",{class:"wlist"});for(const id of sv.slice(0,40)){const x=byId.get(id);sl.append(el("div",{class:"witem"},el("div",{},el("b",{lang:LANG.code},x?x.en:id.split(":").slice(1).join(":")),x?el("div",{class:"muted small"},TR(x)):null)));}box.append(section("★ "+t("tcSaved")+" · "+sv.length,sl));}}
