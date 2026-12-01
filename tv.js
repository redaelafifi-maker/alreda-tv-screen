const content=document.getElementById("content"),status=document.getElementById("status"),tvTitle=document.getElementById("tvTitle"),ticker=document.getElementById("ticker"),bgimg=document.getElementById("bgimg");
let playlist=[],index=0,timer=null,watch=null,frameTimer=null;
const DEFAULT_ITEM={type:"video",url:"https://alreda-screen.web.app/ads/ad8-shop.mp4",title:"فيديو المحل",duration:60};
const SVC_ITEM={type:"svc",title:"خدماتنا",duration:16};
function cycleList(){return [SVC_ITEM].concat(playlist.length?playlist:[DEFAULT_ITEM])}
function attachAudio(src){const a=document.createElement("audio");a.src=src;a.preload="auto";a.autoplay=true;a.onended=next;a.onerror=function(){showStatus("الصوت متوقف")};content.append(a);const p=a.play();if(p&&p.catch)p.catch(function(){setTimeout(function(){if(a.isConnected&&!(a.currentTime>0.15))showStatus("الصوت متوقف · اضغط OK في الريموت لتشغيله")},1800)})}
function pricesBubbleHtml(){return '<div class="pb-slide"><div class="pb-title">أسعار الكاش والتحويلات</div><div class="pb-cards">'
+'<div class="pb-card"><div class="pb-cardh">فودافون كاش</div><div class="pb-row"><span>تحويل</span><b>5 جنيه</b></div><div class="pb-row"><span>سحب</span><b>10 جنيه</b></div><div class="pb-cap">على كل ألف جنيه · بأقل سعر تحويل</div></div>'
+'<div class="pb-card"><div class="pb-cardh">إنستا باي</div><div class="pb-row"><span>تحويل</span><b>10 جنيه</b></div><div class="pb-row"><span>سحب</span><b>5 جنيه</b></div><div class="pb-cap">على كل ألف جنيه · إيداع واستلام فوري في ثواني</div></div>'
+'<div class="pb-card"><div class="pb-cardh">سحب الفيزا وقبض المرتب</div><div class="pb-row"><span>سحب الفيزا</span><b>10 جنيه</b></div><div class="pb-row"><span>قبض المرتب</span><b>10 جنيه</b></div><div class="pb-cap">على كل ألف جنيه · بكل سهولة وأمان</div></div>'
+'</div><div class="pb-foot">وجميع المحافظ الإلكترونية · فواتير كهرباء وغاز ومياه · مصاريف جامعة طنطا وجميع المصالح الحكومية · شواحن وكابلات وسماعات بأعلى جودة وأحسن سعر · وقريبًا الطباعة والتصوير</div></div>'}
function mobBubbleHtml(){return '<div class="mb-slide"><div class="mb-top"><div class="mb-title">مبادرة أهلنا</div><div class="mb-disc">خصم 50% على عمولة التحويل</div></div>'
+'<div class="mb-who"><div>مجند<br>في الجيش</div><div>طالب مغترب<br>في جامعة أو معهد</div><div>مريض<br>في المستشفى</div></div>'
+'<div class="mb-conds"><div>لقرايبك من الدرجة الأولى بس<br>وورّي الكاشير الإثبات على موبايلك</div><div>مرة واحدة في الأسبوع<br>لكل رقم</div><div>لأعضاء برنامج<br>هدايا الرضا بس</div></div>'
+'<div class="mb-charity">وأي تبرع لجمعية خيرية من غير أي عمولة · بشرط تكون المحفظة باسم الجمعية نفسها والكاشير بيتأكد من الاسم</div>'
+'<div class="mb-cta">سجل في برنامج هدايا الرضا وخد <b>خصم 5 جنيه</b> على أول تحويلة</div></div>'}
function playPricesBubble(it){content.innerHTML=pricesBubbleHtml();setBg("");attachAudio(AUDIO)}
function playMobBubble(it){const base=(it.url||"").replace(/[?#].*$/,"").replace(/\.mp4$/i,"");content.innerHTML=mobBubbleHtml();setBg("");attachAudio(base+".m4a")}
function svcHtml(){var p='<div class="svc-pill"><span class="txt">',m='</span><span class="svc-chk"><svg viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>';return '<div class="svc-slide"><div class="svc-pills">'+p+'فودافون كاش'+m+p+'إنستا باي'+m+p+'أورنج كاش وفوري'+m+p+'شحن رصيد ودفع فواتير'+m+'</div><div class="svc-left"><img class="svc-phone" src="ads/bb/prev-phone-wallet.png" alt=""><div class="svc-feerow"><img src="ads/bb/prev-megaphone.png" alt=""><div class="svc-rbub"><span>عمولة تبدأ من <b>5 جنيه</b> لكل ألف</span></div></div><div class="svc-ybub"><span class="l1">سحب وإيداع</span><span class="l2">في الحال</span></div></div></div>'}
const LS_PL="alredaPlaylist_v1",LS_CFG="alredaConfig_v1";
function saveList(a){try{localStorage.setItem(LS_PL,JSON.stringify(a||[]))}catch(e){}}
function savedList(){try{var a=JSON.parse(localStorage.getItem(LS_PL)||"null");return (a&&a.length)?a:null}catch(e){return null}}
function saveCfg(x){try{localStorage.setItem(LS_CFG,JSON.stringify(x||{}))}catch(e){}}
function savedCfg(){try{return JSON.parse(localStorage.getItem(LS_CFG)||"null")}catch(e){return null}}
const BG="ads/bg/",SHARP="ads/sharp/",BG_POSTER="ads/ad8-bg-poster.jpg",SHARP_VIDEO="ads/ad8-sharp.mp4",AUDIO="ads/ad8-audio9.m4a",FRAME_COUNT=117,FRAME_FPS=2;
function showStatus(s){status.textContent=s}
function pad3(n){return ("00"+n).slice(-3)}
function clearTimers(){if(watch){clearInterval(watch);watch=null}if(frameTimer){clearInterval(frameTimer);frameTimer=null}}
function mode(){
  try{const m=localStorage.getItem("tvMode");if(m==="video"||m==="safe")return m}catch(e){}
  return (location.search.indexOf("video=1")>=0)?"video":"safe";
}
function setBg(src){if(bgimg&&bgimg.getAttribute("src")!==src)bgimg.src=src}
function render(){
  const list=cycleList();
  const it=list[index%list.length];
  content.innerHTML="";clearTimers();
  if(!playlist.length)showStatus("لا توجد إعلانات · عرض الإعلان الافتراضي");
  if(it.type==="svc"){content.innerHTML=svcHtml();setBg("")}else if(it.type==="image"){const img=document.createElement("img");img.src=it.url;img.alt=it.title||"إعلان";img.className="land";img.style.objectFit="contain";content.append(img);setBg("")}
  else if(it.type==="video"){if(mode()==="video")playVideo(it);else if(/ad8-shop|alreda-ad/i.test(String(it.url||"")))playPricesBubble(it);else if(/mobadarat/i.test(String(it.url||"")))playMobBubble(it);else playMediaSlides(it)}
  else{const h=document.createElement("h1");h.textContent=it.title||"";const p=document.createElement("p");p.textContent=it.text||"";content.append(h,p);setBg("")}
  content.classList.remove("fi");void content.offsetWidth;content.classList.add("fi");
  if(timer)clearTimeout(timer);
  const safeDur=(it.type==="video"&&mode()!=="video"&&/ad8-shop|alreda-ad/i.test(String(it.url||"")))?64:null;timer=setTimeout(next,Math.max(5,Math.min(300,safeDur||Number(it.duration)||12))*1000)
}
/* وضع آمن: صورة متحركة من إطارات ثابتة فوق خلفية مموّهة + الصوت — يعمل على أي متصفح تلفزيون */
const LAND="ads/land6/",TL=[[0,"s1_0"],[5.285,"s2_0"],[16.221,"s3_0"],[21.510,"s4_0"],[29.677,"s5_0"],[34.907,"s6_0"],[41.775,"s7_0"],[50.813,"s8_0"],[57.750,"s9_0"]];
function landAt(t){let n=TL[0][1];for(let i=0;i<TL.length;i++){if(t>=TL[i][0])n=TL[i][1]}return LAND+n+".jpg"}

/* وضع آمن للفيديوهات الخارجية: صورة ثابتة + صوت الإعلان (نفس اسم الفيديو .png/.m4a) */
function playMediaSlides(it){
  const base=(it.url||"").replace(/[?#].*$/,"").replace(/\.mp4$/i,"");
  const img=document.createElement("img");
  img.className="land";img.alt=it.title||"إعلان";img.src=base+".png";
  img.style.objectFit="contain";
  img.onerror=function(){if(!img.isConnected)return;clearTimers();content.innerHTML="";playSlides(it)};
  content.append(img);setBg("");
  const a=document.createElement("audio");
  a.src=base+".m4a";a.preload="auto";a.autoplay=true;a.onended=next;
  a.onerror=function(){showStatus("الصوت متوقف")};
  content.append(a);
  const p=a.play();
  if(p&&p.catch)p.catch(function(){setTimeout(function(){if(a.isConnected&&!(a.currentTime>0.15))showStatus("الصوت متوقف · اضغط OK في الريموت لتشغيله")},1800)});
}
function playSlides(it){
  const img=document.createElement("img");
  img.className="frames land";img.alt="إعلان";img.src=landAt(0);
  content.append(img);
  setBg("");
  const a=document.createElement("audio");
  a.src=AUDIO;a.preload="auto";a.autoplay=true;a.onended=next;
  a.onerror=function(){showStatus("تعذر تشغيل الصوت")};
  content.append(a);
  const p=a.play();
  if(p&&p.catch)p.catch(function(){setTimeout(function(){if(a.isConnected&&!(a.currentTime>0.15))showStatus("الصوت متوقف · اضغط OK في الريموت لتشغيله")},1800)});
  const t0=(window.performance&&performance.now)?performance.now():Date.now();
  frameTimer=setInterval(function(){
    if(!a.isConnected){clearTimers();return}
    const wall=(((window.performance&&performance.now)?performance.now():Date.now())-t0)/1000;
    const t=(a.currentTime>0.1)?a.currentTime:Math.min(wall,62.04);
    const n=landAt(t);
    if(img.getAttribute("src")!==n)img.src=n;
  },200);
}
function playVideo(it){
  setBg(BG_POSTER);
  const v=document.createElement("video");
  const base=it.url||"";
  const src=(base.indexOf("ad8-shop")>=0)?SHARP_VIDEO:base;
  v.src=src+(src.indexOf("?")>=0?"&":"?")+"tv=7";
  v.autoplay=true;v.muted=false;v.controls=false;v.loop=false;v.preload="auto";
  v.setAttribute("playsinline","");v.setAttribute("webkit-playsinline","");
  v.onended=next;
  v.onerror=function(){if(!v.isConnected)return;clearTimers();content.innerHTML="";playSlides(it)};
  content.append(v);
  const pr=v.play();
  if(pr&&pr.catch)pr.catch(function(){v.muted=true;const p2=v.play();if(p2&&p2.catch)p2.catch(function(){});showStatus("الصوت متوقف · اضغط OK في الريموت لتشغيله")});
  watch=setInterval(function(){
    if(!v.isConnected){clearTimers();return}
    let frames=-1;
    try{if(v.getVideoPlaybackQuality)frames=v.getVideoPlaybackQuality().totalVideoFrames}catch(e){}
    const noPicture=v.currentTime>4&&(v.videoWidth===0||frames===0);
    if(noPicture){clearTimers();content.innerHTML="";playSlides(it)}
  },2000);
}
function next(){const n=cycleList().length;index=(index+1)%n;render()}
/* إقلاع من النسخة المحفوظة على التلفزيون — الشاشة تشتغل بدون نت */
function applyCfg(x){if(!x)return;tvTitle.textContent=(x.title&&x.title.indexOf("مركز خدمات")<0)?x.title:"محل الرضا";setTicker(x.ticker||"أهلاً وسهلاً بكم في محل الرضا")}
(function boot(){
  const cfg=savedCfg();if(cfg)applyCfg(cfg);
  const saved=savedList();
  if(saved){playlist=saved;index=0;showStatus("أوفلاين · "+saved.length+" إعلان (نسخة محفوظة)");render()}
})();
if(typeof db!=="undefined"&&db){
  db.collection("alredaScreenConfig").doc("main").onSnapshot(d=>{if(d.exists){const x=d.data();applyCfg(x);saveCfg(x)}},e=>{if(!playlist.length)showStatus("أوفلاين · لا توجد نسخة محفوظة")});
  db.collection("alredaScreenItems").onSnapshot({includeMetadataChanges:true},s=>{const docs=s.docs.map(d=>(Object.assign({id:d.id},d.data()))).sort((a,b)=>(a.order||0)-(b.order||0));const cached=!!(s.metadata&&s.metadata.fromCache);if(!docs.length&&cached){if(playlist.length)showStatus("أوفلاين · "+playlist.length+" إعلان (نسخة محفوظة)");return}playlist=docs;index=0;saveList(playlist);showStatus((cached?"أوفلاين · ":"متصل · ")+playlist.length+" إعلان");render()},e=>{if(playlist.length){showStatus("أوفلاين · "+playlist.length+" إعلان (نسخة محفوظة)")}else{showStatus("تعذر الاتصال: "+e.message)}});
}else{
  showStatus("أوفلاين · نسخة محفوظة");
}
/* تسجيل عامل الخدمة لتخزين الصفحة والأصوات والفيديو على التلفزيون */
try{if("serviceWorker" in navigator){navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).catch(function(){})}}catch(e){}
document.addEventListener("keydown",e=>{if(e.key==="Enter"){const a=document.querySelector("audio"),v=document.querySelector("video");if(a){a.muted=false;a.play().catch(()=>{})}if(v){v.muted=false;v.play().catch(()=>{})}showStatus("متصل · "+playlist.length+" إعلان")}if(e.key==="ArrowRight"||e.key==="ArrowLeft")next()});
function fixName(t){return String(t||"").replace(/(\u0627\u0644)?(\u0625|\u0627)\u0646\u0633\u062a\u0627\s?\u0628\u0627\u064a/g,function(m,a){return (m.indexOf("\u0627\u0644")===0?"\u0627\u0644":"")+"\u0625\u0646\u0633\u062a\u0627 \u0628\u0627\u064a"})}
function setTicker(t){t=fixName(t);ticker.innerHTML="";const s=document.createElement("span");s.className="tk";s.textContent=t;ticker.append(s);const len=Math.max(20,t.length);s.style.setProperty("--tkdur",Math.round(len*0.28+14)+"s")}
(function(){for(let i=0;i<TL.length;i++){const a=new Image();a.src=LAND+TL[i][1]+".jpg"}})();
(function(){
function stopAll(){document.querySelectorAll("audio,video").forEach(function(m){try{m.pause()}catch(e){}})}
function resumeAll(){document.querySelectorAll("audio,video").forEach(function(m){try{const p=m.play();if(p&&p.catch)p.catch(function(){})}catch(e){}})}
document.addEventListener("visibilitychange",function(){if(document.hidden)stopAll();else resumeAll()});
window.addEventListener("pagehide",stopAll);
window.addEventListener("pageshow",function(){if(!document.hidden)resumeAll()});
window.addEventListener("blur",stopAll);
window.addEventListener("focus",function(){if(!document.hidden)resumeAll()});
window.addEventListener("beforeunload",stopAll);
})();
