/* =====================================================================
   media.js : ANY video / image link  ->  our own player
   Works with: Google Drive, Dropbox, OneDrive, YouTube (custom controls), Vimeo (its own player),
   direct files on any host (Cloudflare R2, Backblaze B2, S3, Cloudinary, Firebase, GitHub, your server...),
   HLS streams (.m3u8, e.g. Bunny / Cloudflare Stream / Mux). Several sources per item (mirrors) are tried in order.
   Globals used from app.js at call time: t(), IC, reduce
   ===================================================================== */
const hostOf=u=>{try{return new URL(u,location.href).hostname.replace(/^www\./,"")}catch(e){return""}};
const b64u=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const driveId=u=>{const m=String(u||"").match(/\/d\/([\w-]+)|[?&]id=([\w-]+)/);return m?(m[1]||m[2]):""};
const ytId=u=>{const m=String(u).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/);return m?m[1]:""};
const isDrive=h=>/(^|\.)drive\.google\.com$|(^|\.)docs\.google\.com$|(^|\.)drive\.usercontent\.google\.com$/.test(h);
const isOneDrive=h=>/(^|\.)1drv\.ms$|(^|\.)onedrive\.live\.com$|(^|\.)onedrive\.com$|\.sharepoint\.com$/.test(h);

/* video link -> {kind:"file"|"hls"|"youtube"|"embed", src?, id?, embed?, poster?, provider, url} */
function resolveVideo(u){
 u=String(u||"").trim();if(!u)return null;
 const h=hostOf(u),yt=ytId(u);
 if(yt)return{kind:"youtube",id:yt,embed:`https://www.youtube-nocookie.com/embed/${yt}`,poster:`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`,provider:"youtube",url:u};
 if(isDrive(h)){const id=driveId(u);if(id)return{kind:"file",src:`https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`,embed:`https://drive.google.com/file/d/${id}/preview`,poster:`https://drive.google.com/thumbnail?id=${id}&sz=w1280`,thumb:`https://drive.google.com/thumbnail?id=${id}&sz=w640`,provider:"drive",url:u}}
 if(/(^|\.)dropbox\.com$/.test(h)){try{const x=new URL(u);x.searchParams.delete("dl");x.searchParams.set("raw","1");return{kind:"file",src:x.href,provider:"dropbox",url:u}}catch(e){}}
 if(isOneDrive(h))return{kind:"file",src:`https://api.onedrive.com/v1.0/shares/u!${b64u(u)}/root/content`,provider:"onedrive",url:u};
 const vm=u.match(/vimeo\.com\/(?:video\/)?(\d+)/);if(vm)return{kind:"embed",embed:`https://player.vimeo.com/video/${vm[1]}`,provider:"vimeo",url:u};
 if(/\.m3u8(\?|#|$)/i.test(u))return{kind:"hls",src:u,provider:"hls",url:u};
 let d=u;try{d=new URL(u,location.href).href}catch(e){}
 if(location.protocol==="https:"&&/^http:\/\//i.test(d))d=d.replace(/^http:/i,"https:");
 return{kind:"file",src:d,provider:"direct",url:u};
}
/* image link -> {src, thumb} */
function resolveImage(u){
 u=String(u||"").trim();if(!u)return null;const h=hostOf(u);
 if(isDrive(h)){const id=driveId(u);if(id)return{src:`https://drive.google.com/thumbnail?id=${id}&sz=w1600`,thumb:`https://drive.google.com/thumbnail?id=${id}&sz=w640`}}
 if(/(^|\.)dropbox\.com$/.test(h)){try{const x=new URL(u);x.searchParams.delete("dl");x.searchParams.set("raw","1");return{src:x.href,thumb:x.href}}catch(e){}}
 if(isOneDrive(h)){const s=`https://api.onedrive.com/v1.0/shares/u!${b64u(u)}/root/content`;return{src:s,thumb:s}}
 return{src:u,thumb:u};
}

/* ---------- helpers ---------- */
const fmtT=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const loadScript=src=>new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
let ytReady;const ytAPI=()=>ytReady||(ytReady=new Promise((res,rej)=>{if(window.YT&&YT.Player)return res();
 const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();res()};loadScript("https://www.youtube.com/iframe_api").catch(rej);setTimeout(()=>rej(new Error("yt timeout")),9000)}));
let mpClean=null;
function unmountPlayer(){if(mpClean){try{mpClean()}catch(e){}mpClean=null}}
const embedFrame=(host,url)=>{host.innerHTML=`<iframe class="vp-embed" src="${url}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="no-referrer"></iframe>`};
function failed(host,g){
 const e=(g.sources||[]).find(s=>s.embed);
 if(e)return embedFrame(host,e.embed);
 const u=(g.sources||[])[0]?.url||g.url||g.link||g.video||g.src||"";
 const c=g._err,why=c===4?"unsupported format: use MP4 (H.264 + AAC)":c===2?"network / link blocked or not public":c===3?"file damaged or codec not supported":!u?"empty or invalid link":"";
 const info=[why,u?hostOf(u):""].filter(Boolean).join(" · ");
 host.innerHTML=`<p class="lb-err">${t("vp_err")}${u?`<br><a href="${u}" target="_blank" rel="noopener">${t("vp_open")}</a>`:""}${info?`<br><small style="opacity:.6">${info}</small>`:""}</p>`;
}

/* ---------- the player ---------- */
function mountPlayer(host,g,idx=0){
 unmountPlayer();
 const S=g.sources||[],s=S[idx];
 if(!s)return failed(host,g);
 if(g.player==="embed"&&s.embed)return embedFrame(host,s.embed);
 if(s.kind==="embed")return embedFrame(host,s.embed);
 const next=()=>mountPlayer(host,g,idx+1);
 const yt=s.kind==="youtube";
 const poster=g.poster||s.poster||s.thumb||"";
 host.innerHTML=`<div class="vp${yt?" yt":""}" tabindex="0" role="group" aria-label="${t("vp_label")}">${yt?'<div class="vp-ytbox"><div id="vp-yt"></div></div>':`<video playsinline preload="metadata" ${poster?`poster="${poster}"`:""}></video>`}
 <div class="vp-hit"></div><button type="button" class="vp-big" aria-label="${t("vp_play")}">${IC.p_play}</button><div class="vp-spin" hidden></div>
 <div class="vp-bar"><button type="button" class="vp-pp" aria-label="${t("vp_play")}">${IC.p_play}</button><span class="vp-t">0:00</span>
 <input type="range" class="vp-seek" min="0" max="1000" value="0" step="1" aria-label="${t("vp_seek")}"><span class="vp-d">0:00</span>
 <button type="button" class="vp-mute" aria-label="${t("vp_mute")}">${IC.vol}</button><button type="button" class="vp-spd" aria-label="${t("vp_speed")}">1x</button>
 <button type="button" class="vp-fs" aria-label="${t("vp_full")}">${IC.fs}</button></div></div>`;
 const R=host.querySelector(".vp"),q=x=>R.querySelector(x),seek=q(".vp-seek"),spin=q(".vp-spin");
 let hideT,drag=false,dead=false,tick;const speeds=[1,1.25,1.5,2,.75],cleanups=[];
 /* core = one tiny interface; HTML5 <video> and the YouTube API both implement it */
 let core,ui={};
 const showUI=()=>{R.classList.add("ui");clearTimeout(hideT);if(core&&!core.paused()&&!drag)hideT=setTimeout(()=>R.classList.remove("ui"),2600)};
 const sync=()=>{const p=core&&!core.paused()&&!core.ended();R.classList.toggle("playing",!!p);
  q(".vp-pp").innerHTML=p?IC.p_pause:IC.p_play;q(".vp-pp").setAttribute("aria-label",t(p?"vp_pause":"vp_play"));showUI()};
 const upd=()=>{if(!core)return;const d=core.dur()||0,c=core.time()||0;if(!drag&&d)seek.value=c/d*1000;
  q(".vp-t").textContent=fmtT(c);q(".vp-d").textContent=fmtT(d);
  seek.style.setProperty("--p",(d?c/d*100:0)+"%");seek.style.setProperty("--b",(core.buf()*100)+"%")};
 const toggle=()=>core&&(core.paused()?core.play():core.pause());
 ui.sync=sync;ui.upd=upd;ui.spin=b=>spin.hidden=!b;ui.fail=()=>{if(!dead){dead=true;unmountPlayer();next()}};

 const full=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const fsch=()=>{const b=q(".vp-fs");if(b)b.innerHTML=full()?IC.fsx:IC.fs};
 document.addEventListener("fullscreenchange",fsch);document.addEventListener("webkitfullscreenchange",fsch);
 cleanups.push(()=>{document.removeEventListener("fullscreenchange",fsch);document.removeEventListener("webkitfullscreenchange",fsch);clearTimeout(hideT);clearInterval(tick)});

 if(yt){
  const box=q("#vp-yt");let p;
  const ytOk=ytAPI().then(()=>{if(dead)return;
   const vars={controls:0,modestbranding:1,rel:0,playsinline:1,fs:0,iv_load_policy:3,disablekb:1,autoplay:reduce?0:1};if(/^https?:$/.test(location.protocol))vars.origin=location.origin;
   p=new YT.Player(box,{videoId:s.id,playerVars:vars,events:{
    onReady:()=>{core={paused:()=>![1,3].includes(p.getPlayerState()),ended:()=>p.getPlayerState()===0,time:()=>p.getCurrentTime(),dur:()=>p.getDuration(),
      buf:()=>p.getVideoLoadedFraction(),play:()=>p.playVideo(),pause:()=>p.pauseVideo(),seekTo:x=>p.seekTo(x,true),isMuted:()=>p.isMuted(),
      mute:m=>m?p.mute():p.unMute(),rate:r=>p.setPlaybackRate(r),curRate:()=>p.getPlaybackRate(),fsEl:R};
      tick=setInterval(upd,250);upd();sync()},
    onStateChange:e=>{ui.spin(e.data===3);sync()},
    onError:()=>ui.fail()}})}).catch(()=>ui.fail());
  cleanups.push(()=>{try{p&&p.destroy()}catch(e){}});
 }else{
  const v=q("video");
  core={paused:()=>v.paused,ended:()=>v.ended,time:()=>v.currentTime,dur:()=>v.duration,buf:()=>{const d=v.duration;return v.buffered.length&&d?v.buffered.end(v.buffered.length-1)/d:0},
   play:()=>v.play().catch(()=>{}),pause:()=>v.pause(),seekTo:x=>{v.currentTime=x},isMuted:()=>v.muted,mute:m=>{v.muted=m},rate:r=>{v.playbackRate=r},curRate:()=>v.playbackRate,fsEl:R};
  ["play","pause","ended"].forEach(e=>v.addEventListener(e,sync));
  ["timeupdate","loadedmetadata","progress","durationchange"].forEach(e=>v.addEventListener(e,upd));
  v.addEventListener("waiting",()=>ui.spin(true));["playing","canplay","seeked"].forEach(e=>v.addEventListener(e,()=>ui.spin(false)));
  v.addEventListener("error",()=>{g._err=v.error?v.error.code:0;ui.fail()});
  const go=()=>{v.referrerPolicy=s.ref?"strict-origin-when-cross-origin":"no-referrer";v.src=s.src;if(!reduce)v.play().catch(()=>{})};
  if(s.kind==="hls"){
   if(v.canPlayType("application/vnd.apple.mpegurl"))go();
   else loadScript("js/vendor/hls.min.js").then(()=>{if(dead)return;if(!window.Hls||!Hls.isSupported())return ui.fail();
     const h=new Hls();h.loadSource(s.src);h.attachMedia(v);h.on(Hls.Events.ERROR,(_,d)=>{if(d.fatal)ui.fail()});
     h.on(Hls.Events.MANIFEST_PARSED,()=>{if(!reduce)v.play().catch(()=>{})});cleanups.push(()=>h.destroy())}).catch(ui.fail);
  }else go();
 }

 q(".vp-big").onclick=q(".vp-pp").onclick=e=>{e.stopPropagation();toggle()};
 q(".vp-hit").onclick=()=>{toggle();showUI()};
 seek.addEventListener("input",()=>{drag=true;if(core&&core.dur())core.seekTo(seek.value/1000*core.dur());upd();showUI()});
 seek.addEventListener("change",()=>{drag=false;showUI()});
 q(".vp-mute").onclick=()=>{if(!core)return;core.mute(!core.isMuted());q(".vp-mute").innerHTML=core.isMuted()?IC.mute:IC.vol};
 q(".vp-spd").onclick=e=>{if(!core)return;const i=(speeds.indexOf(core.curRate())+1)%speeds.length;core.rate(speeds[i]);e.currentTarget.textContent=speeds[i]+"x"};
 q(".vp-fs").onclick=()=>{const v=q("video");if(full()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
  else if(R.requestFullscreen)R.requestFullscreen().catch(()=>{});else if(R.webkitRequestFullscreen)R.webkitRequestFullscreen();else if(v&&v.webkitEnterFullscreen)v.webkitEnterFullscreen()};
 R.addEventListener("mousemove",showUI);R.addEventListener("touchstart",showUI,{passive:true});R.addEventListener("focusin",showUI);
 R.addEventListener("keydown",e=>{const k=e.key;if(e.target.tagName==="BUTTON"&&(k===" "||k==="Enter"))return;
  if(k===" "||k==="k"){e.preventDefault();toggle()}
  else if((k==="ArrowRight"||k==="ArrowLeft")&&core){e.preventDefault();e.stopPropagation();core.seekTo(Math.max(0,Math.min(core.dur()||0,core.time()+(k==="ArrowRight"?5:-5))));upd()}
  else if(k==="m")q(".vp-mute").click();else if(k==="f")q(".vp-fs").click();
  showUI()});
 R.focus({preventScroll:true});showUI();
 mpClean=()=>{dead=true;cleanups.forEach(f=>{try{f()}catch(e){}});const v=q("video");if(v){v.pause();v.removeAttribute("src");v.load()}};
}
