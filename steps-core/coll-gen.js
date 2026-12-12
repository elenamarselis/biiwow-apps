// Builds the "Colloquial" level (code COLL) from <app>/packs/colloquial.json:
// vocab-COLL.json (words by topic), grammar-COLL.json (a test per topic + a mixed test) and gap-COLL.json (fill the gap).
// Used by build.js; deterministic, so rebuilding gives the same packs.
const DEFAULT_ORDER=["short","texting","people","fillers","verbs","phrases","bar","social","gestures","habits","regional"];
function rng(seed){let h=1779033703^seed.length;for(let i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19;}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296;};}
const shuf=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const first=s=>{s=String(s||"");const m=s.match(/^.*?[.!?](?=\s|$)/);return (m?m[0]:s).trim();};
const shortM=s=>String(s||"").split(/[;(]/)[0].trim().replace(/[,:]$/,"");
const parts=s=>new Set(String(s||"").toLowerCase().replace(/\([^)]*\)/g,"").split(/[\/,;]|\.\.\.|…/).map(x=>x.replace(/[!?.«»“”"']/g,"").trim()).filter(x=>x.length>1));
const meet=(a,b)=>{for(const x of a)if(b.has(x))return true;return false;};
const clash=(x,y)=>x.it===y.it||meet(parts(x.en),parts(y.en))||meet(parts(x.ru),parts(y.ru))||variants(x.it).some(v=>variants(y.it).some(w=>v.toLowerCase()===w.toLowerCase()));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const ARTS={it:"il|lo|la|i|gli|le|un|uno|una|l'|un'",fr:"le|la|les|l'|un|une|des",es:"el|la|los|las|un|una|unos|unas",de:"der|die|das|den|dem|ein|eine|einen",nl:"de|het|een|'n"};let ART=/^(il|lo|la|i|gli|le|un|uno|una|l'|un')\s*/i;
function variants(it){const out=new Set();for(let p of String(it).split(/\s*\/\s*/)){p=p.replace(/[!?…]+$/,"").replace(/\.\.\.$/,"").trim();if(!p)continue;out.add(p);const na=p.replace(ART,"");if(na&&na!==p)out.add(na);}return [...out].filter(v=>v.length>=2).sort((a,b)=>b.length-a.length);}
function findIn(ex,it){for(const v of variants(it)){const re=new RegExp("(^|[^\\p{L}'])("+esc(v)+")(?![\\p{L}])","iu");const m=ex.match(re);if(m){const at=m.index+m[1].length;return {at,len:m[2].length,txt:ex.substr(at,m[2].length)};}}return null;}
module.exports=function gen(C,CATS,LN){LN=LN||{en:"Italian",adv:"по-итальянски",code:"it"};ART=new RegExp("^("+(ARTS[LN.code]||ARTS.it)+")(?:(?<=['’])|(?=\\s))\\s*","i");
  const vocab=C.map(c=>({en:c.it,forms:c.it,ru:c.ru,gloss_en:c.en,example:c.ex,example_en:c.ex_en,example_ru:c.ex_ru,note_en:c.use_en,note_ru:c.use_ru,pos:"phrase",topic:CATS[c.cat].en,topic_ru:CATS[c.cat].ru,ipa:"",c}));
  // fill the gap
  const gap=[];C.forEach((c,i)=>{const f=c.ex&&findIn(c.ex,c.it);if(!f)return;gap.push({kind:"word",text:c.ex.slice(0,f.at)+"___"+c.ex.slice(f.at+f.len),answer:[f.txt],ref:c.it,clue_en:c.en,clue_ru:c.ru,tr_en:c.ex_en,tr_ru:c.ex_ru,explain_en:first(c.use_en),explain_ru:first(c.use_ru),id:"c"+String(i+1).padStart(3,"0")});});
  // tests
  const sections=[];const allEx=[];
  const ORDER=Object.keys(CATS);for(const cat of ORDER){const K=CATS[cat];const E=C.filter(c=>c.cat===cat);if(E.length<5)continue;const r=rng("coll:"+cat);const ex=[];let n=0;const id=()=>"e"+String(++n).padStart(2,"0");
    const others=(x,k)=>shuf(E.filter(y=>y!==x&&!clash(x,y)&&!/\+/.test(y.it)),r).slice(0,k);
    const pick=shuf(E,r);let p=0;const next=()=>pick[(p++)%pick.length];
    for(let i=0;i<5;i++){const x=next();const ds=others(x,3);if(ds.length<3)continue;const opts=shuf([x,...ds],r);
      ex.push({id:id(),type:"mc",q:`What does «${x.it}» mean?`,options:opts.map(o=>shortM(o.en)),answer:opts.indexOf(x),explain_en:`«${x.it}» = ${x.en}. ${first(x.use_en)}`,explain_ru:`«${x.it}» — ${x.ru}. ${first(x.use_ru)}`,ui:{ru:{q:`Что значит «${x.it}»?`,options:opts.map(o=>shortM(o.ru))}}});}
    for(let i=0;i<3;i++){const x=next();const ds=others(x,3);if(ds.length<3)continue;const opts=shuf([x,...ds],r);
      ex.push({id:id(),type:"mc",q:`How do you say “${shortM(x.en)}” in colloquial ${LN.en}?`,options:opts.map(o=>o.it),answer:opts.indexOf(x),explain_en:`${x.it} = ${x.en}.`,explain_ru:`${x.it} — ${x.ru}.`,ui:{ru:{q:`Как сказать «${shortM(x.ru)}» ${LN.adv} разговорно?`}}});}
    let cz=0;for(const x of pick){if(cz>=3)break;const f=x.ex&&findIn(x.ex,x.it);if(!f)continue;const ds=others(x,3);if(ds.length<3)continue;
      const up=/^\p{Lu}/u.test(f.txt);const art=ART.test(f.txt);const dv=ds.map(d=>{const v=variants(d.it)[0];return v&&(art?v:v.replace(ART,""));}).filter(Boolean).map(v=>up?cap(v):v.charAt(0).toLowerCase()+v.slice(1));const opts=shuf([f.txt,...dv.slice(0,3)],r);if(new Set(opts.map(o=>o.toLowerCase())).size<4)continue;const blank=x.ex.slice(0,f.at)+"___"+x.ex.slice(f.at+f.len);
      ex.push({id:id(),type:"mc",q:`${blank}  (“${shortM(x.en)}”)`,options:opts,answer:opts.indexOf(f.txt),explain_en:`${x.ex} — ${x.ex_en}`,explain_ru:`${x.ex} — ${x.ex_ru}`,ui:{ru:{q:`${blank}  («${shortM(x.ru)}»)`}}});cz++;}
    for(let i=0;i<2;i++){const x=next();const truth=i===0||r()<0.5;const y=truth?x:others(x,1)[0];if(!y)continue;
      ex.push({id:id(),type:"tf",q:`«${x.it}» means “${shortM(y.en)}”.`,answer:truth,explain_en:`«${x.it}» = ${x.en}.`,explain_ru:`«${x.it}» — ${x.ru}.`,ui:{ru:{q:`«${x.it}» значит «${shortM(y.ru)}».`}}});}
    {const xs=[];for(const x of shuf(E,r)){if(xs.length>=5)break;if(xs.some(y=>shortM(y.en)===shortM(x.en)||shortM(y.ru)===shortM(x.ru)||y.it===x.it))continue;if(shortM(x.en).length>40||x.it.length>32)continue;xs.push(x);}
      if(xs.length>=4)ex.push({id:id(),type:"match",pairs:xs.map(x=>[x.it,shortM(x.en)]),ui:{ru:{pairs:xs.map(x=>[x.it,shortM(x.ru)])}}});}
    {const x=shuf(E,r).find(x=>{const w=String(x.ex||"").split(/\s+/);return w.length>=4&&w.length<=9&&x.ex_ru&&x.ex_en;});if(x){const w=x.ex.split(/\s+/);let s=shuf(w,r);if(s.join(" ")===x.ex)s=s.slice(1).concat(s[0]);ex.push({id:id(),type:"order",words:s,answer:x.ex,ru:x.ex_ru,tr_en:x.ex_en});}}
    const ex3=shuf(E.filter(x=>x.ex&&x.ex_ru&&x.ex_en),r);const exs=k=>ex3.slice(k*3,k*3+3).map(x=>({en:x.ex,ru:x.ex_ru,tr_en:x.ex_en}));
    const key=shuf(E,r).slice(0,10);
    sections.push({id:"coll-"+cat,title_en:K.en,title_ru:K.ru,summary_en:K.sum_en,summary_ru:K.sum_ru,
      rules:[{title_en:K.rt_en,title_ru:K.rt_ru,body_en:K.rb_en,body_ru:K.rb_ru,examples:exs(0)},
        {title_en:"Key words and expressions",title_ru:"Главные слова и выражения",body_en:key.map(x=>x.it+" — "+shortM(x.en)).join("; ")+".",body_ru:key.map(x=>x.it+" — "+shortM(x.ru)).join("; ")+".",examples:exs(1)}],exercises:ex});
    allEx.push(...ex.map(e=>Object.assign({},e,{id:cat+"-"+e.id})));}
  const r=rng("coll:mixed");const mixed=shuf(allEx,r).slice(0,40).map((e,i)=>Object.assign({},e,{id:"m"+String(i+1).padStart(2,"0")}));
  sections.push({id:"coll-mixed",title_en:"Mixed test: everything",title_ru:"Итоговый тест: всё вместе",summary_en:"Questions from every topic of the colloquial level, mixed together.",summary_ru:"Вопросы из всех тем разговорного уровня вперемешку.",
    rules:[{title_en:"Before you start",title_ru:"Перед началом",body_en:"This test mixes all topics: shortened words, chats, family, fillers, verbs, expressions, the bar, greetings, gestures, habits and regional words. Aim for 80% to pass.",body_ru:"В этом тесте смешаны все темы: сокращения, чаты, семья, слова-паразиты, глаголы, выражения, бар, приветствия, жесты, привычки и региональные слова. Для зачёта нужно 80%.",examples:[]}],exercises:mixed});
  return {vocab,grammar:{level:"COLL",sections},gap};};
