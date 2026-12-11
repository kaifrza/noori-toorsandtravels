const IC=(()=>{const s=p=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${p}</svg>`;return{
 menu:s('<path d="M4 7h16M4 12h16M4 17h16"/>'),close:s('<path d="M6 6l12 12M18 6L6 18"/>'),
 sun:s('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>'),
 moon:s('<path d="M20 14.2A8.5 8.5 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2z"/>'),
 p_play:s('<path fill="currentColor" stroke="none" d="M8 5v14l11-7z"/>'),p_pause:s('<path d="M8 5v14M16 5v14" stroke-width="3"/>'),
 vol:s('<path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>'),
 mute:s('<path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9.5l4 5M21 9.5l-4 5"/>'),
 fs:s('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),fsx:s('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),
 up:s('<path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/>'),chev:s('<path d="M6 9l6 6 6-6"/>'),
 play:s('<path d="M8 5v14l11-7z"/>'),prev:s('<path d="M15 5l-7 7 7 7"/>'),next:s('<path d="M9 5l7 7-7 7"/>'),
 pin:s('<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
 list:s('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.2 1.2L7 4.8M3.5 12l1.2 1.2L7 10.8M3.5 18l1.2 1.2L7 16.8"/>'),
 hotel:s('<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 10h4a1 1 0 0 1 1 1v10M3 21h18M8 8h3M8 12h3M8 16h3"/>'),
 chat:s('<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="2.6"/>'),
 phone:s('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
 plane:s('<path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z"/><path d="M10 13l4-4"/>'),
 wa:s('<path d="M20 12a8 8 0 0 1-11.9 7L4 20.2l1.2-4A8 8 0 1 1 20 12z"/><path d="M9.2 8.6c.2 2.4 2.8 4.9 5.2 5.2l1.1-1.2-1.7-1-.8.6a4 4 0 0 1-1.7-1.7l.6-.8-1-1.7z"/>')}})();
let lang="en", filter="all", theme;
try{theme=localStorage.getItem("theme")}catch(e){}
if(!theme)theme=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=theme;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
try{lang=localStorage.getItem("lang")||"en"}catch(e){}
/* Extra texts added in v16. They live here (not in T) because the online content replaces T completely. */
const X={en:{hero_eye:"Hajj & Umrah · Wakad, Pune",pk_next:"Next departure",pk_today:"Departs today",pk_tmrw:"Departs tomorrow",pk_in:"In {n} days",call_us:"Call us",open_map:"Open in Google Maps",
  pt:{"index.html":"Umrah Packages from Pune","packages.html":"Umrah Packages and Departure Dates","hotels.html":"Our Hotels in Makkah and Madinah","gallery.html":"Gallery: Our Guests on Umrah","about.html":"About Us","contact.html":"Contact and Seat Request"}},
 ur:{hero_eye:"حج اور عمرہ · واکڑ، پونے",pk_next:"اگلی روانگی",pk_today:"آج روانگی",pk_tmrw:"کل روانگی",pk_in:"{n} دن میں",call_us:"کال کریں",open_map:"گوگل میپس میں کھولیں",
  pt:{"index.html":"پونے سے عمرہ پیکیجز","packages.html":"عمرہ پیکیجز اور روانگی کی تاریخیں","hotels.html":"مکہ اور مدینہ میں ہمارے ہوٹل","gallery.html":"گیلری","about.html":"ہمارے بارے میں","contact.html":"رابطہ اور سیٹ کی درخواست"}}};
const $=s=>document.querySelector(s), t=k=>{const v=T[lang][k];return v!==undefined?v:(X[lang][k]!==undefined?X[lang][k]:"")};
const wa=x=>`https://wa.me/${SITE.WHATSAPP}?text=${encodeURIComponent(x)}`;
const tel=n=>`<a href="tel:+91${n}" dir="ltr">${n}</a>`;
const PAGES=["index","packages","hotels","gallery","about","contact"];
const pageOf=u=>{const s=(new URL(u,location.href).pathname.split("/").pop()||"index").replace(/\.html$/,"");return PAGES.indexOf(s)>-1?s+".html":null};
let page=pageOf(location.href)||"index.html";
const links=[["index.html","n_home"],["packages.html","n_pk"],["hotels.html","n_ht"],["gallery.html","n_gl"],["about.html","n_ab"],["contact.html","n_ct"]];
const today=(()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())})();
const live=()=>PACKAGES.filter(p=>p.date>=today).sort((a,b)=>a.date<b.date?-1:1);
const fmt=d=>new Date(d+"T00:00:00").toLocaleDateString(lang==="ur"?"ur-IN-u-nu-latn":"en-IN",{day:"numeric",month:"long",year:"numeric"});
const inr=n=>"₹"+n.toLocaleString("en-IN")+"/-";

$("#hdr").innerHTML=`<header><div class="wrap"><a class="logo" href="index.html"><img src="images/logo.svg" alt="Noori Tours and Travels" width="150" height="42"></a>
<nav id="nav">${links.map(([h,k])=>`<a href="${h}" data-i18n="${k}" ${h===page?'class="on" aria-current="page"':''}></a>`).join("")}</nav>
<div class="hctl"><button class="lang" id="langBtn"></button><button class="ib" id="thBtn" aria-label="Theme"></button>
<button class="ib burger" id="burger" aria-label="Menu" aria-expanded="false"></button></div></div></header>`;
const ftrContact=()=>`<ul class="f-phones">${CONTACT.phones.map(n=>`<li><a href="tel:+91${n}" dir="ltr">${IC.phone}<span>${n}</span></a></li>`).join("")}</ul>
 <p class="f-addr" dir="ltr">${IC.pin}<span>${CONTACT.address}</span></p>
 <a class="f-map" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}"><span data-i18n="open_map"></span></a>`;
$("#ftr").innerHTML=`<footer><div class="wrap f-in">
 <div class="f-brand"><p class="f-name" data-i18n="brand"></p><p class="f-tag" data-i18n="tag"></p></div>
 <div class="f-contact" id="ftrContact">${ftrContact()}</div></div>
 <div class="f-bar"><div class="wrap"><small>© <span id="fYear">${new Date().getFullYear()}</span> <span data-i18n="brand"></span>. <span data-i18n="rights"></span></small></div></div></footer>
<a class="wa" id="waFloat" target="_blank" rel="noopener">${IC.wa}<span data-i18n="wa"></span></a>
<button class="top" id="toTop" type="button" aria-label="Back to top"><svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/></svg>${IC.up}</button>`;
const setMenu=o=>{if(o&&window.__hdrShow)window.__hdrShow();$("#nav").classList.toggle("open",o);$("#burger").setAttribute("aria-expanded",o);$("#burger").innerHTML=o?IC.close:IC.menu};
setMenu(false);
$("#burger").onclick=()=>setMenu(!$("#nav").classList.contains("open"));
$("#nav").addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
document.addEventListener("click",e=>{if(e.target.isConnected&&!e.target.closest("header"))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});

const L2={en:{left:n=>`${n} seats left`,full:"Seats full: ask for the waiting list",req:"Request a seat",ok:"Request received. We will call you soon.",wa:"Also message us on WhatsApp",bad:"Please enter a valid 10-digit mobile number."},
 ur:{left:n=>`${n} سیٹیں باقی`,full:"سیٹیں پوری ہیں، ویٹنگ لسٹ کے لیے پوچھیں",req:"سیٹ کی درخواست",ok:"درخواست مل گئی۔ ہم جلد کال کریں گے۔",wa:"واٹس ایپ پر بھی پیغام بھیجیں",bad:"براہ کرم درست 10 ہندسوں کا موبائل نمبر لکھیں۔"}};
const seatLine=p=>{const n=+p.seats;if(!(n>0))return"";const left=Math.max(0,n-(+p.booked||0));
 return `<p class="seat${left===0?" full":left<=5?" low":""}"><b>${left===0?L2[lang].full:L2[lang].left(left)}</b></p>`};
const daysTo=d=>Math.round((new Date(d+"T00:00:00")-new Date(today+"T00:00:00"))/864e5);
function pkBadge(p){const f=live()[0];
 if(f===p)return `<span class="pk-badge nx">${t("pk_next")}</span>`;
 const n=daysTo(p.date);
 return `<span class="pk-badge">${n<=0?t("pk_today"):n===1?t("pk_tmrw"):t("pk_in").replace("{n}",n)}</span>`}
function card(p){
 const d=p[lang];
 return `<article class="card pk"><div class="pk-top"><div class="pk-row"><span class="dep">${t("dep")}</span>${pkBadge(p)}</div><h3 class="pk-date">${fmt(p.date)}</h3><p class="pk-sub">${d.name} · ${p.days} ${t("days")}</p></div>
 <div class="pk-price"><strong dir="ltr"><bdi>${inr(p.price).replace("/-","")}</bdi></strong></div>
 <div class="pk-body">${seatLine(p)}
 <p class="pk-flight">${IC.plane}<span><span class="sr">${t("fl")}: </span><bdi>${p.flight[lang]}</bdi></span></p>
 <div><p class="pk-lbl">${t("hotels")}</p><ul class="stay">${p.hotels.map(x=>{const h=HOTELS[x.id];if(!h)return"";return `<li><img src="${h.img}" alt="${h.name}" width="92" height="70" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${h.imgLocal}'"><span class="hi"><span class="sc">${t(h.city)} · ${x.nights} ${t("nights")}</span><span class="sn">${h.name}</span>${x.group?`<span class="gp">${x.group}</span>`:""}<small>${h.dist[lang]}</small></span></li>`}).join("")}</ul></div>
 <div><p class="pk-lbl">${t("inc_h")}</p><ul class="chips">${p.inc.map(k=>{const x=t(k);return `<li${x.length>30?' class="wide"':""}>${x}</li>`}).join("")}</ul></div>
 <div class="pk-cta"><a class="btn gold" href="contact.html?trip=${encodeURIComponent(p.date)}">${L2[lang].req}</a><a class="btn wl" target="_blank" rel="noopener" href="${wa(t("wa_msg")+" "+d.name+" ("+fmt(p.date)+")")}">${IC.wa}<span>${t("inq")}</span></a></div></div></article>`;
}
function hotelCard(h){
 return `<article class="card hcard"><img src="${h.img}" alt="${h.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${h.imgLocal}'"><div class="ci">${t(h.city)}</div><h3>${h.name}</h3><p class="meta pin">${IC.pin}<span>${h.dist[lang]}</span></p></article>`;
}
/* ---------- gallery ---------- */
function norm(g){
 const type=g.type==="video"?"video":"image";
 const first=g.url||g.link||g.video||g.href||g.file||(g.drive?`https://drive.google.com/file/d/${g.drive}/view`:"")||g.src;
 const mir=[].concat(g.mirrors||g.mirror||[]);
 const urls=[first,...mir].map(x=>String(x||"").trim()).filter(Boolean);
 const o={...g,type};
 if(type==="video"){
  o.sources=[];urls.map(resolveVideo).filter(Boolean).forEach(s=>{o.sources.push(s);if(s.provider==="direct")o.sources.push({...s,ref:true})});
  const s0=o.sources[0]||{};
  o.thumb=g.poster||s0.thumb||s0.poster||"";o.vsrc=s0.kind==="file"?s0.src:"";
 }else{
  const r=resolveImage(urls[0]);o.thumb=g.poster||(r&&r.thumb)||"";o.full=(r&&r.src)||"";
 }
 return o;
}
let GAL=GALLERY.map(norm);
if(SITE.GALLERY_API){
 const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),7000);
 fetch(SITE.GALLERY_API,{cache:"no-store",signal:ctl.signal}).then(r=>r.json()).then(j=>{GAL=(Array.isArray(j)?j:j.items||[]).map(norm);render()}).catch(()=>{}).finally(()=>clearTimeout(to));
}
const capOf=g=>(g.cap&&g.cap[lang])||"";
function tile(g,i){
 const cap=capOf(g),media=g.thumb
  ?`<img src="${g.thumb}" alt="${cap}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.classList.add('bad')">`
  :(g.vsrc?`<video src="${g.vsrc}#t=0.6" muted playsinline preload="metadata"></video>`:`<span class="ph"></span>`);
 return `<button class="tile" data-i="${i}" aria-label="${cap||(g.type==="video"?t("gl_play"):"")}">${media}${g.type==="video"?`<span class="play">${IC.play}</span>`:""}${cap?`<span class="cap">${cap}</span>`:""}</button>`;
}
let galList=[];
function renderGallery(el,list){
 galList=list;
 el.innerHTML=list.length?list.map(tile).join(""):`<p class="sub gempty">${t("gl_empty")}</p>`;
 el.querySelectorAll(".tile").forEach(b=>b.onclick=()=>openLB(list,+b.dataset.i));
}
let lb,lbList=[],lbI=0,lbFocus;
function buildLB(){
 lb=document.createElement("div");lb.className="lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.dir="ltr";
 lb.innerHTML=`<div class="lb-top"><span class="lb-n"></span><button class="ib" data-a="close" aria-label="${t("gl_close")}">${IC.close}</button></div>
 <div class="lb-stage"><button class="ib lbn l" data-a="prev" aria-label="${t("gl_prev")}">${IC.prev}</button><div class="lb-m"></div><button class="ib lbn r" data-a="next" aria-label="${t("gl_next")}">${IC.next}</button></div>
 <div class="lb-cap"></div>`;
 document.body.appendChild(lb);
 lb.addEventListener("click",e=>{const b=e.target.closest("[data-a]");
  if(b){({close:closeLB,prev:()=>stepLB(-1),next:()=>stepLB(1)})[b.dataset.a]();return}
  if(e.target===lb||e.target.classList.contains("lb-stage"))closeLB()});
 let x0=null;
 lb.addEventListener("touchstart",e=>{x0=e.target.closest(".vp")?null:e.touches[0].clientX},{passive:true});
 lb.addEventListener("touchend",e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)stepLB(dx<0?1:-1)},{passive:true});
 document.addEventListener("keydown",e=>{if(!lb.classList.contains("open"))return;
  if(e.key==="Escape")closeLB();else if(e.key==="ArrowLeft")stepLB(-1);else if(e.key==="ArrowRight")stepLB(1)});
}
function showLB(){
 unmountPlayer();
 const g=lbList[lbI],m=lb.querySelector(".lb-m");
 m.innerHTML=g.type==="video"
  ?"":`<img src="${g.full}" alt="${capOf(g)}" referrerpolicy="no-referrer">`;
 if(g.type==="video")mountPlayer(m,g);
 lb.querySelector(".lb-cap").textContent=capOf(g);
 lb.querySelector(".lb-n").textContent=`${lbI+1} / ${lbList.length}`;
 lb.querySelectorAll(".lbn").forEach(b=>b.style.display=lbList.length>1?"":"none");
}
function stepLB(d){lbI=(lbI+d+lbList.length)%lbList.length;showLB()}
function openLB(list,i){
 if(!lb)buildLB();lbList=list;lbI=i;lbFocus=document.activeElement;showLB();
 lb.classList.add("open");document.documentElement.style.overflow="hidden";lb.querySelector('[data-a="close"]').focus();
}
function closeLB(){
 unmountPlayer();
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 lb.classList.remove("open");document.documentElement.style.overflow="";
 const v=lb.querySelector("video");if(v)v.pause();lb.querySelector(".lb-m").innerHTML="";
 if(lbFocus&&lbFocus.focus)lbFocus.focus();
}

/* ---------- custom select (matches the site; the native <select> stays hidden for the form data) ---------- */
function enhanceSelect(sel){
 const old=sel.parentNode.querySelector(".cs");if(old)old.remove();
 sel.classList.add("cs-native");sel.tabIndex=-1;sel.setAttribute("aria-hidden","true");
 const w=document.createElement("div");w.className="cs";
 w.innerHTML=`<button type="button" class="cs-btn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="${sel.getAttribute("aria-labelledby")||""}"><span class="cs-v"></span>${IC.chev}</button><ul class="cs-list" role="listbox" tabindex="-1"></ul>`;
 sel.after(w);
 const btn=w.querySelector(".cs-btn"),list=w.querySelector(".cs-list"),val=w.querySelector(".cs-v");let act=sel.selectedIndex;
 list.innerHTML=[...sel.options].map((o,i)=>`<li role="option" id="${sel.id}-o${i}" data-i="${i}" aria-selected="${i===sel.selectedIndex}">${o.text}</li>`).join("");
 const items=[...list.children],paint=()=>{val.textContent=sel.options[sel.selectedIndex]?.text||"";items.forEach((li,i)=>{li.setAttribute("aria-selected",i===sel.selectedIndex);li.classList.toggle("act",i===act)});
  btn.setAttribute("aria-activedescendant",items[act]?items[act].id:"")};
 const open=o=>{w.classList.toggle("open",o);btn.setAttribute("aria-expanded",o);
  if(o){const r=btn.getBoundingClientRect();w.classList.toggle("up",innerHeight-r.bottom<list.scrollHeight+24&&r.top>innerHeight-r.bottom);act=sel.selectedIndex;paint();items[act]?.scrollIntoView({block:"nearest"})}};
 const pick=i=>{sel.selectedIndex=i;sel.dispatchEvent(new Event("change",{bubbles:true}));act=i;paint();open(false);btn.focus()};
 btn.onclick=()=>open(!w.classList.contains("open"));
 list.onclick=e=>{const li=e.target.closest("li");if(li)pick(+li.dataset.i)};
 btn.onkeydown=e=>{const o=w.classList.contains("open"),k=e.key;
  if(k==="Escape"&&o){open(false);e.preventDefault()}
  else if(k==="ArrowDown"||k==="ArrowUp"){e.preventDefault();if(!o){open(true);return}act=Math.max(0,Math.min(items.length-1,act+(k==="ArrowDown"?1:-1)));paint();items[act].scrollIntoView({block:"nearest"})}
  else if(k==="Home"||k==="End"){if(o){e.preventDefault();act=k==="Home"?0:items.length-1;paint();items[act].scrollIntoView({block:"nearest"})}}
  else if(k==="Enter"||k===" "){e.preventDefault();o?pick(act):open(true)}
  else if(k==="Tab"&&o)open(false)};
 document.addEventListener("click",e=>{if(!w.contains(e.target)&&w.isConnected)open(false)});
 paint();
}

function render(){
 const g=$("#pkgGrid");
 if(g){const lim=(page==="index.html"||page==="")?3:99;
  const l=live().filter(p=>filter==="all"||p.type===filter).slice(0,lim);
  g.innerHTML=l.length?l.map(card).join(""):`<p class="sub">${t("no_trips")}</p>`}
 const gg=$("#galGrid");
 if(gg){const l=GAL.filter(x=>filter==="all"||x.type===filter);renderGallery(gg,l);
  const sh=$("#galShare");if(sh)sh.hidden=false}
 const gp=$("#galPreview");
 if(gp){const sec=$("#galSec");sec.hidden=!GAL.length;renderGallery(gp,GAL.slice(0,6))}
 const hg=$("#hotelGrid"); if(hg)hg.innerHTML=Object.values(HOTELS).map(hotelCard).join("");
 const s=$("#pkgSelect");
 if(s){const keep=s.selectedIndex;s.innerHTML=live().map(p=>`<option>${p[lang].name} – ${fmt(p.date)}</option>`).join("")+`<option>${t("other")}</option>`;
  if(keep>0&&keep<s.options.length)s.selectedIndex=keep;
  const tp=new URLSearchParams(location.search).get("trip");if(tp&&!s.dataset.pre){s.dataset.pre=1;const i=live().findIndex(p=>p.date===tp);if(i>=0)s.selectedIndex=i}
  enhanceSelect(s)}
 const ph=$("#phones"); if(ph)ph.innerHTML=CONTACT.phones.map(n=>`<a class="crow" href="tel:+91${n}" dir="ltr">${IC.phone}<span>${n}</span></a>`).join("");
 const cb=$("#callBtn"); if(cb){cb.href="tel:+91"+(CONTACT.phones[0]||"");cb.innerHTML=IC.phone+`<span>${t("call_us")}</span>`}
 const wb=$("#waBtn"); if(wb){wb.href=wa(t("wa_msg"));wb.innerHTML=IC.wa+`<span>${t("wa")}</span>`}
 const at=$("#addrText"); if(at)at.textContent=CONTACT.address;
 const mb=$("#mapBtn"); if(mb){mb.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CONTACT.address);mb.innerHTML=IC.pin+`<span>${t("open_map")}</span>`}
}
function apply(){
 const h=document.documentElement;h.lang=lang;h.dir=lang==="ur"?"rtl":"ltr";
 const nx=live()[0], nxt=nx?fmt(nx.date):t("tba"), frm=nx?inr(Math.min(...live().map(p=>p.price))).replace("/-",""):"—";
 document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n).replace("{next}",nxt).replace("{from}","\u2066"+frm+"\u2069"));
 $("#langBtn").textContent=lang==="en"?"اردو":"English";
 $("#waFloat").href=wa(t("wa_msg"));$("#toTop").setAttribute("aria-label",t("top"));
 const gw=$("#galWa");if(gw)gw.href=wa(t("gl_share"));
 document.querySelectorAll("[data-ic]").forEach(e=>{if(!e.firstChild)e.innerHTML=IC[e.dataset.ic]||""});
 document.title=(X[lang].pt[page]?X[lang].pt[page]+" | ":"")+t("brand");h.dataset.version=SITE.VERSION;
 render();
}
const paintTheme=()=>{$("#thBtn").innerHTML=theme==="dark"?IC.sun:IC.moon};
paintTheme();
$("#thBtn").onclick=()=>{theme=theme==="dark"?"light":"dark";const r=document.documentElement;r.dataset.theme=theme;r.classList.add("tt");setTimeout(()=>r.classList.remove("tt"),450);
 try{localStorage.setItem("theme",theme)}catch(e){}paintTheme();const b=$("#thBtn");b.classList.remove("spin");void b.offsetWidth;b.classList.add("spin")};
$("#langBtn").onclick=()=>{const m=$("main");m.classList.add("fade");
 setTimeout(()=>{lang=lang==="en"?"ur":"en";try{localStorage.setItem("lang",lang)}catch(e){}apply();reveal();m.classList.remove("fade")},reduce?0:180)};
function bindPage(){
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{filter=b.dataset.f;
 document.querySelectorAll(".tabs button").forEach(x=>x.setAttribute("aria-pressed",x===b));render()});
const f=$("#inq");
if(f)f.onsubmit=async e=>{e.preventDefault();const st=$("#status"),L=L2[lang],submit=f.querySelector('[type="submit"]');st.className="";
 const done=()=>{st.className="ok";st.textContent=L.ok};
 if(f.botcheck&&f.botcheck.checked){done();return}
 let ph=String(f.phone.value).replace(/\D/g,"");if(ph.length===12&&ph.startsWith("91"))ph=ph.slice(2);if(ph.length===11&&ph[0]==="0")ph=ph.slice(1);
 const people=Math.round(+f.people.value),name=f.name.value.trim();
 if(!/^[6-9]\d{9}$/.test(ph)){st.className="err";st.textContent=L.bad;f.phone.focus();return}
 if(name.length<2||!(people>=1&&people<=50)){st.className="err";st.textContent=t("s_err");return}
 if(!f.consent||!f.consent.checked){st.className="err";st.textContent=t("f_consent");f.consent&&f.consent.focus();return}
 submit.disabled=true;submit.setAttribute("aria-busy","true");st.textContent=t("s_wait");
 const opt=f.package&&f.package.selectedOptions[0],trip=opt?opt.text:"";
 try{const c=SITE.CFG,r=await fetch(c.url+"/rest/v1/rpc/submit_seat_request",{method:"POST",headers:{apikey:c.key,Authorization:"Bearer "+c.key,"Content-Type":"application/json"},
   body:JSON.stringify({p_name:name,p_phone:ph,p_people:people,p_trip:trip,p_note:f.message.value.trim()})});
  if(!r.ok)throw 0;
  st.className="ok";st.textContent=L.ok+" ";
  const w=document.createElement("a");w.className="btn ghost wabtn";w.target="_blank";w.rel="noopener";w.textContent=L.wa;
  w.href=wa(`${t("wa_msg")} ${name}, ${trip}, ${people}`);st.appendChild(document.createElement("br"));st.appendChild(w);f.reset();const ps=$("#pkgSelect");if(ps)enhanceSelect(ps)}
 catch(_){st.className="err";st.textContent=t("s_err")}
 finally{submit.disabled=false;submit.removeAttribute("aria-busy")}};
}
bindPage();

// photos and videos only: no drag-save and no long-press menu on media. Text stays selectable and copyable.
["contextmenu","dragstart"].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.closest&&e.target.closest("img,video,.tile"))e.preventDefault()}));
/* scroll reveal (IntersectionObserver); skipped for reduced-motion users */
const io=("IntersectionObserver" in window&&!reduce)?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
 e.target.classList.add("in");setTimeout(()=>e.target.classList.add("done"),1100);io.unobserve(e.target)}),{threshold:.12,rootMargin:"0px 0px -6% 0px"}):null;
function reveal(){if(!io)return;
 document.querySelectorAll("main section h2,main .sub,main .card,main .cols>div,main .info,main #inq,main .trust .wrap>span,main .band .btn").forEach(el=>{
  if(el.classList.contains("rv"))return;const sib=[...el.parentElement.children].indexOf(el);
  el.style.setProperty("--d",(sib%4)*90+"ms");el.classList.add("rv");io.observe(el)})}
apply();reveal();

/* Header (Instagram style): scrolling down it moves away WITH the page; the moment you scroll up it slides back in at the top.
   Floating WhatsApp: hides on scroll down, shows on scroll up. */
(()=>{const w=$("#waFloat"),hd=$("header"),tt=$("#toTop"),ring=tt.querySelector(".ring circle"),CIRC=2*Math.PI*21;ring.style.strokeDasharray=CIRC;
 tt.onclick=()=>scrollTo({top:0,behavior:reduce?"auto":"smooth"});let last=scrollY,wl=last,up=0,o=0,H=hd.offsetHeight||64,tick=false;
 const put=(v,snap)=>{o=v;hd.classList.toggle("snap",!!snap);hd.style.transform=o?`translateY(${o}px)`:""};
 window.__hdrShow=()=>{if(o)put(0,true)};
 addEventListener("resize",()=>{H=hd.offsetHeight||64});
 addEventListener("scroll",()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{
  const y=Math.max(0,scrollY),d=y-last,menu=$("#nav").classList.contains("open");
  if(menu||y<=0){up=0;if(o)put(0,true)}
  else if(d>0){up=0;put(Math.max(-H,o-d),false)}
  else if(d<0){up-=d;if(up>4&&o<0)put(0,true)}
  last=y;
  const wd=y-wl;
  if(y<80||wd<-6||menu){w.classList.remove("hide")}else if(wd>6){w.classList.add("hide")}
  if(Math.abs(wd)>6)wl=y;
  const hid=w.classList.contains("hide");document.documentElement.classList.toggle("wa-off",hid);
  const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  tt.classList.toggle("show",y>500);ring.style.strokeDashoffset=CIRC*(1-Math.min(1,y/max));
  tick=false})},{passive:true})})();

/* cache cross-origin images (hotel photos, Drive thumbnails, hero) so they do not reload every visit; needs https hosting */
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});

/* called by remote.js when newer online content arrives after the page is already showing */
window.__refresh=()=>{GAL=GALLERY.map(norm);const d=$("#ftrContact");if(d)d.innerHTML=ftrContact();const v=$("#ftr .ver");if(v)v.textContent=SITE.VERSION;apply()};

/* ---------- v19: page changes without reload (SPA-style). Header, footer, language and theme stay; only <main> is swapped.
   Pages are prefetched, the address bar shows clean URLs (no .html). Any failure falls back to a normal page load. ---------- */
history.scrollRestoration="manual";
let CLEAN=false;const ckey="noori_clean:"+location.pathname.replace(/[^\/]*$/,"");
try{CLEAN=localStorage.getItem(ckey)==="1"}catch(e){}
/* Clean URLs (/about) are used only when this host can serve them on refresh (directly, or through 404.html). Otherwise the .html name stays, so a refresh never gives a 404. */
const cleanOf=(file,search,hash)=>(file==="index.html"?"./":CLEAN?file.replace(/\.html$/,""):file)+(search||"")+(hash||"");
const PC=new Map();
const getPage=file=>{if(!PC.has(file))PC.set(file,fetch(file).then(r=>{if(!r.ok)throw 0;return r.text()}).catch(e=>{PC.delete(file);throw e}));return PC.get(file)};
const internal=a=>{if(!a||!a.href||a.target==="_blank"||a.hasAttribute("download"))return null;
 const u=new URL(a.href,location.href);if(u.origin!==location.origin)return null;const file=pageOf(u.href);return file?{file,u}:null};
const setNav=()=>document.querySelectorAll("#nav a").forEach(a=>{const on=pageOf(a.href)===page;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
let navId=0,shownSearch=location.search;
const tidy=()=>{if(CLEAN&&/\.html$/.test(location.pathname)){history.replaceState(null,"",cleanOf(page,location.search,location.hash));shownSearch=location.search}};
const probe=()=>fetch("hotels",{cache:"no-store"}).then(r=>r.text().then(h=>r.ok?h.indexOf('id="hotelGrid"')>-1:h.indexOf('name="noori-404"')>-1)).then(ok=>{CLEAN=ok;try{localStorage.setItem(ckey,ok?"1":"0")}catch(e){}tidy()}).catch(()=>{});
/* loading skeleton shown if a page takes longer than 160 ms to arrive (slow network) */
const SK='<div class="hero inner sk-hero" aria-hidden="true"><div class="wrap"><i class="sk sk-h"></i><i class="sk sk-p"></i></div></div><section aria-hidden="true"><div class="wrap"><div class="grid">'+'<div class="card sk-card"><i class="sk sk-img"></i><i class="sk sk-l w60"></i><i class="sk sk-l"></i><i class="sk sk-l w80"></i><i class="sk sk-btn"></i></div>'.repeat(3)+'</div></div></section>';
document.addEventListener("load",e=>{if(e.target&&e.target.tagName==="IMG")e.target.classList.add("ld")},true);
async function go(u,push){
 const file=pageOf(u.href),id=++navId;let html;
 const skT=setTimeout(()=>{const m=$("main");if(id===navId&&m){m.classList.remove("enter");m.innerHTML=SK;scrollTo(0,0)}},160);
 try{html=await getPage(file)}catch(e){clearTimeout(skT);location.href=u.href;return}
 clearTimeout(skT);
 if(id!==navId)return;
 const doc=new DOMParser().parseFromString(html,"text/html"),nm=doc.querySelector("main");
 if(!nm){location.href=u.href;return}
 const vt=document.startViewTransition&&!reduce;
 const swap=()=>{
  if(lb&&lb.classList.contains("open"))closeLB();
  const m=$("main");m.innerHTML=nm.innerHTML;m.classList.remove("fade","enter");
  page=file;filter="all";
  if(push)history.pushState(null,"",cleanOf(file,u.search,u.hash));
  shownSearch=location.search;
  const md=doc.querySelector('meta[name="description"]'),cd=document.querySelector('meta[name="description"]');if(md&&cd)cd.content=md.content;
  const mc=doc.querySelector('link[rel="canonical"]'),cc=document.querySelector('link[rel="canonical"]');
  if(mc&&cc)cc.href=mc.href;
  const mo=doc.querySelector('meta[property="og:url"]'),co=document.querySelector('meta[property="og:url"]');
  if(mo&&co)co.content=mo.content;
  const mt=doc.querySelector('meta[property="og:title"]'),ct=document.querySelector('meta[property="og:title"]');if(mt&&ct)ct.content=mt.content;
  const mog=doc.querySelector('meta[property="og:description"]'),cog=document.querySelector('meta[property="og:description"]');if(mog&&cog)cog.content=mog.content;
  const jd=doc.querySelector('script[type="application/ld+json"]'),cj=document.querySelector('script[type="application/ld+json"]');
  if(jd&&cj)cj.textContent=jd.textContent;
  setNav();bindPage();apply();reveal();
  scrollTo(0,0);if(window.__hdrShow)window.__hdrShow();
  if(!vt){void m.offsetWidth;m.classList.add("enter")}};
 if(vt)document.startViewTransition(swap);else swap();
}
document.addEventListener("click",e=>{
 if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const r=internal(e.target.closest&&e.target.closest("a[href]"));if(!r)return;
 const same=r.file===page&&r.u.search===location.search;
 if(same&&r.u.hash)return;
 e.preventDefault();
 if(same){scrollTo({top:0,behavior:reduce?"auto":"smooth"});return}
 go(r.u,true)});
addEventListener("popstate",()=>{const f=pageOf(location.href);if(!f){location.reload();return}
 if(f===page&&location.search===shownSearch)return;go(new URL(location.href),false)});
{const pre=a=>{const r=internal(a);if(r&&r.file!==page)getPage(r.file).catch(()=>{})};
 ["pointerover","touchstart","focusin"].forEach(ev=>document.addEventListener(ev,e=>pre(e.target.closest&&e.target.closest("a[href]")),{passive:true}));
 const sd=navigator.connection&&navigator.connection.saveData;
 (window.requestIdleCallback?cb=>requestIdleCallback(cb,{timeout:3000}):cb=>setTimeout(cb,1500))(()=>{probe();if(!sd)PAGES.forEach(p=>{const f=p+".html";if(f!==page)getPage(f).catch(()=>{})})});
 tidy()}
{const show=()=>document.documentElement.classList.remove("boot");
 if(document.fonts&&document.fonts.ready)requestAnimationFrame(()=>requestAnimationFrame(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,400))]).then(show,show)));else show()}
