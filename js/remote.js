/* Live content: the site reads its content from the secure online database (read-only, public key).
   Fallbacks, in order: online copy -> copy saved in this browser -> the defaults inside js/content.js. Then js/app.js starts. */
(function(){
"use strict";
var CFG={url:"https://kivtknsecelojjpcdhew.supabase.co",key:"sb_publishable_wxy8RRxTOqnAPwrZ1mRagQ_mXMFXc7C"},CK="noori_content_v1",WAIT=1500,FIRST=700;
window.SITE={WHATSAPP:WHATSAPP,VERSION:VERSION,GALLERY_API:GALLERY_API,CFG:CFG};

var URLK={url:1,poster:1,img:1,imgLocal:1,src:1,thumb:1,mirrors:1,mirror:1,link:1,video:1,href:1,file:1};
/* Links must be https (or a local media/ images/ file). Any https host is allowed, because videos can live on any cloud
   (Cloudflare R2, Backblaze, S3, Cloudinary, GitHub, Supabase, your own server...). No credentials in the link, no javascript:, no quotes/brackets. */
function fixUrl(v){
 v=String(v).replace(/^[\s\u200b\u200e\u200f\ufeff]+|[\s\u200b\u200e\u200f\ufeff]+$/g,"");
 if(/^\/\//.test(v))v="https:"+v;else if(/^www\./i.test(v))v="https://"+v;
 if(/^https?:\/\//i.test(v))v=v.replace(/^http:/i,"https:").replace(/ /g,"%20").replace(/\n|\r|\t/g,"").replace(/"/g,"%22").replace(/'/g,"%27").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/`/g,"%60").replace(/\\/g,"%5C");
 return v}
function urlOk(v){
 if(/^(?:media|images)\/[\w.\/-]+$/.test(v))return true;
 try{var u=new URL(v);return u.protocol==="https:"&&!u.username&&!u.password&&u.hostname.indexOf(".")>0}catch(e){return false}}
function clean(v,k){
 if(typeof v==="string"){if(URLK[k]){v=fixUrl(v);return urlOk(v)?v:""}if(k==="drive")return/^[\w-]*$/.test(v)?v:"";return v.replace(/[<>]/g,"").replace(/"/g,"”")}
 if(Array.isArray(v))return v.map(function(x){return clean(x,k)});
 if(v&&typeof v==="object"){var o={};Object.keys(v).forEach(function(n){o[n]=clean(v[n],n)});return o}
 return v}
function valid(d){return d&&typeof d==="object"&&Array.isArray(d.PACKAGES)&&d.HOTELS&&typeof d.HOTELS==="object"&&d.T&&d.T.en&&d.T.ur&&Array.isArray(d.GALLERY)&&d.CONTACT&&Array.isArray(d.CONTACT.phones)}
function apply(raw){
 var d=clean(raw);if(!valid(d))return false;
 if(!/^\d{8,15}$/.test(String(d.WHATSAPP||"")))return false;
 SITE.WHATSAPP=String(d.WHATSAPP);SITE.VERSION=String(d.VERSION||VERSION);SITE.GALLERY_API=/^https?:\/\//.test(d.GALLERY_API||"")?d.GALLERY_API:"";
 CONTACT.phones=d.CONTACT.phones.map(String);CONTACT.address=String(d.CONTACT.address||"");
 GALLERY.splice(0,GALLERY.length,...d.GALLERY);PACKAGES.splice(0,PACKAGES.length,...d.PACKAGES);
 Object.keys(HOTELS).forEach(function(k){delete HOTELS[k]});Object.assign(HOTELS,d.HOTELS);
 ["en","ur"].forEach(function(l){Object.keys(T[l]).forEach(function(k){delete T[l][k]});Object.assign(T[l],d.T[l])});
 return true}

function fetchLive(ms){
 var ctl=window.AbortController?new AbortController():null,to=setTimeout(function(){if(ctl)ctl.abort()},ms);
 return fetch(CFG.url+"/rest/v1/site_content?select=data,version&id=eq.1",{headers:{apikey:CFG.key,Authorization:"Bearer "+CFG.key},cache:"no-store",signal:ctl?ctl.signal:undefined})
  .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){clearTimeout(to);return j&&j[0]&&j[0].data}).catch(function(){clearTimeout(to);return null})}

var started=false;
function start(){if(started)return;started=true;var s=document.createElement("script");s.src="js/app.js";document.body.appendChild(s)}
function saved(){try{return JSON.parse(localStorage.getItem(CK)||"null")}catch(e){return null}}
function keep(d){try{localStorage.setItem(CK,JSON.stringify(d))}catch(e){}}
function copy(x){return JSON.parse(JSON.stringify(x))}
var snap={WHATSAPP:WHATSAPP,CONTACT:copy(CONTACT),VERSION:VERSION,GALLERY_API:GALLERY_API,GALLERY:copy(GALLERY),HOTELS:copy(HOTELS),PACKAGES:copy(PACKAGES),T:copy(T)};

/* The page never waits for the network when this browser already has a copy: it shows that copy at once,
   and swaps in newer online content afterwards only if it really changed. */
var c=saved(),shown="";
if(c&&valid(c)){try{if(apply(c))shown=JSON.stringify(c)}catch(e){try{apply(snap)}catch(x){}}}
var wait=shown?0:FIRST;
var live=fetchLive(WAIT);
function done(d){
 if(d&&valid(d)){var s=JSON.stringify(d);
  if(s===shown)return;
  var ok=false;try{ok=apply(d)}catch(e){}
  if(ok){keep(d);shown=s;if(started&&window.__refresh)window.__refresh()}}}
if(wait){var t=new Promise(function(r){setTimeout(r,wait)});
 Promise.race([live,t.then(function(){return"late"})]).then(function(d){if(d!=="late")done(d);start();if(d==="late")live.then(function(x){done(x)})})}
else{start();live.then(done)}
})();
