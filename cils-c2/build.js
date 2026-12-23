// Builds the Italian C2 exam preparation app (folder name cils-c2 kept: deploy target): node cils-c2/build.js
// Reuses the shared Steps shell (steps-core/src head, body, app1, app2) and adds src/cils.js before app2's boot.
const fs=require("fs"),path=require("path");
const app=__dirname,core=path.join(app,"..","steps-core");
const cfg=JSON.parse(fs.readFileSync(path.join(app,"config.json"),"utf8"));const VERSION=String(Date.now());
const read=f=>fs.readFileSync(path.join(core,"src",f),"utf8");
const css=`<style>
.cils-text p{margin:0 0 .8em;line-height:1.65}.cils-text p:last-child{margin-bottom:0}
.gl{border-bottom:2px dotted var(--accent);cursor:pointer;border-radius:3px}.gl:hover,.gl:focus{background:var(--accent-soft);outline:none}
.game .t[lang=it]{font-size:1.02rem}
select{max-width:100%;padding:8px 10px;border-radius:10px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink,inherit);font:inherit}
textarea{background:var(--surface);color:inherit}
details>summary{list-style:none}details>summary::before{content:"▸ ";}details[open]>summary::before{content:"▾ ";}
</style>\n`;
const head=read("head.html").replace("<title>biiwow English Steps</title>","<title>biiwow "+cfg.appName+"</title>")+css;
const body=read("body.html").replace("__APPNAME__",cfg.appName);
const sentryTag=cfg.sentryDsn?'<script src="https://js.sentry-cdn.com/'+cfg.sentryDsn.split('//')[1].split('@')[0]+'.min.js" crossorigin="anonymous"></script>\n<script>window.sentryOnLoad=function(){Sentry.init({release:"'+cfg.slug+'@'+VERSION+'",environment:"production",sendDefaultPii:false});};</script>\n':'';
const conf='<script>window.STEPS='+JSON.stringify({code:cfg.code,bcp:cfg.bcp,store:cfg.store,appName:cfg.appName,levels:cfg.levels,en:cfg.en,ru:cfg.ru,hideSubtitle:!!cfg.hideSubtitle})+';</script>\n';
const cils=fs.readFileSync(path.join(app,"src","cils.js"),"utf8");
const js=conf+read("app1.js")+(a2=>{const k=a2.lastIndexOf("(async()=>{");return a2.slice(0,k)+cils+"\n"+fs.readFileSync(path.join(core,"src","app7.js"),"utf8")+"\n"+fs.readFileSync(path.join(core,"src","app8.js"),"utf8")+"\n"+a2.slice(k);})(read("app2.js"));
const inner=head+body+js;
fs.writeFileSync(path.join(app,"preview.html"),inner);
const site=path.join(app,"site");fs.rmSync(path.join(site,"packs"),{recursive:true,force:true});fs.mkdirSync(path.join(site,"packs"),{recursive:true});fs.mkdirSync(path.join(site,"icons"),{recursive:true});
const full='<!doctype html>\n<html lang="it">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="color-scheme" content="light dark">\n<meta name="theme-color" content="#fa712d" media="(prefers-color-scheme: light)">\n<meta name="theme-color" content="#1a1a1e" media="(prefers-color-scheme: dark)">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="'+cfg.appName+'">\n<meta name="description" content="'+cfg.description+'">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n<link rel="icon" href="icons/icon-192.png">\n<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}img{max-width:100%}</style>\n'+sentryTag+head+'</head>\n<body>\n'+body+js+'\n<script>'+fs.readFileSync(path.join(core,"install-guide.js"),"utf8")+'</script>\n<script>'+fs.readFileSync(path.join(core,"sound.js"),"utf8")+'</script>\n<script>if("serviceWorker" in navigator){const had=!!navigator.serviceWorker.controller;let rl=false;const busy=()=>{try{return typeof S!=="undefined"&&S&&/^(play|ex|mock|gtest|ptest|gapplay|gap|mwpractice)$/.test(S.view||"");}catch(e){return false;}};const reload=()=>{if(rl)return;if(busy()){setTimeout(reload,3000);return;}rl=true;location.reload();};navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had)reload();});addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(r=>{const up=()=>r.update().catch(()=>{});document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")up();});setInterval(up,20*60*1000);}).catch(()=>{}));}</script>\n</body>\n</html>\n';
fs.writeFileSync(path.join(site,"index.html"),full);
fs.writeFileSync(path.join(site,"manifest.webmanifest"),JSON.stringify({name:"biiwow "+cfg.appName,short_name:"Italian C2",description:cfg.description,start_url:"./index.html",scope:"./",display:"standalone",orientation:"portrait",background_color:"#fdfaf5",theme_color:"#fa712d",lang:"it",icons:[{src:"icons/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"icons/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"icons/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}]},null,1));
fs.writeFileSync(path.join(site,"sw.js"),`const V="cils-c2-${VERSION}";const SHELL=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.includes("/api/"))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match("index.html"))));});`);
fs.writeFileSync(path.join(site,"_worker.js"),fs.readFileSync(path.join(core,"worker.js"),"utf8").replace("__SENTRY_DSN__",cfg.sentryDsn||""));
for(const f of fs.readdirSync(path.join(core,"icons")))fs.copyFileSync(path.join(core,"icons",f),path.join(site,"icons",f));
let n=0;const packs=path.join(app,"packs");for(const f of fs.readdirSync(packs))if(/^(ascolto|lettura|strutture|scritta|orale|expr|mock-[1-4])\.json$/.test(f)){fs.copyFileSync(path.join(packs,f),path.join(site,"packs",f));n++;}
console.log(cfg.appName+": preview.html "+(inner.length/1024).toFixed(0)+" KB; site/index.html "+(full.length/1024).toFixed(0)+" KB; packs copied: "+n);
