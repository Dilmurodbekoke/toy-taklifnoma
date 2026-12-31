/* Taklifnoma yaratish va ko‘rish. Muallif: Dilmurod Bek (@Dilmurodbekoke) */
"use strict";
(function(){
const $=s=>document.querySelector(s),app=$("#app"),A=window.ART;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const MAKER="Dilmurodbekoke";
const OY=["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentyabr","oktyabr","noyabr","dekabr"];
const HAFTA=["Yakshanba","Dushanba","Seshanba","Chorshanba","Payshanba","Juma","Shanba"];
/* mode: pair = ikki ism (kuyov-kelin yoki er-xotin), child = farzand ismi, one = bir kishi (yosh bilan) */
const TYPES={
 toy:{n:"To‘y",ic:"💍",mode:"pair",k:"Biz turmush quramiz",e:"to‘yi",our:"to‘yimiz",th:"oltin",fx:"sparkle"},
 nikoh:{n:"Nikoh to‘yi",ic:"💒",mode:"pair",k:"Nikoh to‘yimiz",e:"nikoh to‘yi",our:"nikoh to‘yimiz",th:"atirgul",fx:"petals"},
 fotiha:{n:"Fotiha to‘yi",ic:"🤲",mode:"pair",k:"Fotiha to‘yimiz",e:"fotiha to‘yi",our:"fotiha to‘yimiz",th:"suzani",fx:"petals"},
 unash:{n:"Unashtiruv",ic:"💐",mode:"pair",k:"Unashtiruv marosimi",e:"unashtiruv marosimi",our:"unashtiruv marosimimiz",th:"bahor",fx:"petals"},
 sunnat:{n:"Sunnat to‘y",ic:"👑",mode:"child",k:"Sunnat to‘yi",e:"sunnat to‘yi",th:"shahzoda",fx:"sparkle",who:"o‘g‘limiz"},
 beshik:{n:"Beshik to‘y",ic:"🍼",mode:"child",k:"Beshik to‘yi",e:"beshik to‘yi",th:"bahor",fx:"stars",who:"farzandimiz"},
 tugilgan:{n:"Tug‘ilgan kun",ic:"🎂",mode:"one",k:"Tug‘ilgan kun",e:"tug‘ilgan kuni",th:"bayram",fx:"sparkle",age:true},
 yubiley:{n:"Yubiley",ic:"🎉",mode:"one",k:"Yubiley",e:"yubileyi",th:"oltin",fx:"sparkle",age:true},
 kumush:{n:"Kumush to‘y",ic:"🥈",mode:"pair",k:"25 yillik kumush to‘y",e:"kumush to‘yi",our:"kumush to‘yimiz",th:"oq",fx:"sparkle",er:true},
 oltin:{n:"Oltin to‘y",ic:"🥇",mode:"pair",k:"50 yillik oltin to‘y",e:"oltin to‘yi",our:"oltin to‘yimiz",th:"oltin",fx:"sparkle",er:true},
 boshqa:{n:"Boshqa (o‘zim yozaman)",ic:"✍️",mode:"pair",k:"Marosim",e:"marosimi",our:"marosimimiz",th:"oltin",fx:"sparkle",custom:true}};
const FX={none:"Effektsiz",petals:"Gul barglari",sparkle:"Oltin uchqunlar",stars:"Yulduzlar",snow:"Qor"};
/* tur + foydalanuvchi o‘zi yozgan nom (nm) va boshqa turdagi kishilar soni (md) */
function TY(d){const b=TYPES[d&&d.ty]||TYPES.toy;if(!d||(!d.nm&&!b.custom))return b;const t=Object.assign({},b);
 if(b.custom)t.mode=d.md==="one"?"one":"pair";
 if(b.custom&&t.mode==="one")t.age=true;
 if(d.nm){const nm=d.nm.trim();t.k=nm;t.n=nm;t.e="«"+nm+"» marosimi";t.our="«"+nm+"» marosimimiz";if(t.mode==="child")t.e="«"+nm+"» marosimi";}
 return t;}
function title(d){const t=TY(d);return t.mode==="pair"?(d.k||"…")+" va "+(d.m||"…"):(d.k||"…")+"ning";}
function evName(d){return title(d)+" "+TY(d).e;}
function defText(d){const t=TY(d),k=d.k||"";let x;
 if(t.mode==="pair")x=t.our||t.e;else if(t.mode==="child")x=t.who+" "+k+"ning "+t.e;else x=k+"ning "+(t.age&&d.ag&&d.ty==="yubiley"?d.ag+" yillik ":"")+t.e;
 return "Hayotimizdagi eng quvonchli kunda siz azizlarni yonimizda ko‘rishni istaymiz. Sizni "+x.replace(/\s+/g," ").trim()+"ga taklif qilamiz!";}
const SAMPLE={v:1,ty:"toy",k:"Sardor",m:"Madina",ag:"",d:"2027-05-15",t:"18:00",ja:"Bahor to‘yxonasi",ad:"Toshkent, Chilonzor tumani",mp:"",tel:"",tg:"",tx:"",ko:"",ke:"",
 pr:[["17:00","Mehmonlarni kutib olish"],["18:00","Marosim va tabriklar"],["19:00","Bazm va raqslar"]],th:"oltin",fx:"sparkle"};
let toastT;function toast(m){let el=$(".toast");if(!el){el=document.createElement("div");el.className="toast";document.body.append(el);}el.textContent=m;el.classList.remove("hide");clearTimeout(toastT);toastT=setTimeout(()=>el.classList.add("hide"),2600);}

/* ---------- ma'lumotni havolaga joylash ---------- */
const b64u=u8=>{let s="";for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");};
const unb64u=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;};
async function pipe(u8,Stream){const st=new Blob([u8]).stream().pipeThrough(new Stream("deflate-raw"));return new Uint8Array(await new Response(st).arrayBuffer());}
async function encode(d){const json=new TextEncoder().encode(JSON.stringify(d));if(window.CompressionStream){try{return "z"+b64u(await pipe(json,CompressionStream));}catch(e){}}return "j"+b64u(json);}
async function decode(s){const u=unb64u(s.slice(1));const raw=s[0]==="z"?await pipe(u,DecompressionStream):u;return JSON.parse(new TextDecoder().decode(raw));}
function clean(d){const S=(v,n)=>String(v==null?"":v).slice(0,n);const o={v:1};
 o.ty=TYPES[d.ty]?d.ty:"toy";o.nm=S(String(d.nm||"").trim(),40);if(TYPES[o.ty].custom)o.md=d.md==="one"?"one":"pair";o.nm=o.nm;const tt=TY(o);o.k=S(d.k,30);o.m=tt.mode==="pair"?S(d.m,30):"";o.ag=(tt.age||o.ty==="boshqa")?S(String(d.ag||"").replace(/\D/g,""),3):"";
 o.d=/^\d{4}-\d\d-\d\d$/.test(d.d)?d.d:"";o.t=/^\d\d:\d\d$/.test(d.t)?d.t:"18:00";
 o.ja=S(d.ja,60);o.ad=S(d.ad,100);o.mp=okMap(d.mp)?S(d.mp,300):"";o.tel=S(d.tel,20).replace(/[^\d+ ]/g,"");const tg=String(d.tg||"").trim().replace(/^@/,"");o.tg=/^[A-Za-z0-9_]{4,32}$/.test(tg)?tg:"";
 o.tx=S(d.tx,400);o.ko=S(d.ko,50);o.ke=tt.mode==="pair"?S(d.ke,50):"";o.pr=(Array.isArray(d.pr)?d.pr:[]).slice(0,8).map(r=>[S(r&&r[0],5),S(r&&r[1],40)]).filter(r=>r[1]);
 o.th=A.T[d.th]?d.th:"oltin";o.fx=FX[d.fx]?d.fx:"none";return o;}
function okMap(u){try{const x=new URL(u);if(x.protocol!=="https:")return false;const h=x.hostname;
 return /(^|\.)yandex\.(uz|ru|com)$/.test(h)&&x.pathname.startsWith("/maps")||/(^|\.)google\.[a-z.]+$/.test(h)&&x.pathname.startsWith("/maps")||h==="maps.google.com"||h==="maps.app.goo.gl"||(h==="goo.gl"&&x.pathname.startsWith("/maps"))||/(^|\.)2gis\.(uz|ru|kz)$/.test(h);}catch(e){return false;}}
function hashParams(){const o={};location.hash.replace(/^#/,"").split("&").forEach(p=>{const i=p.indexOf("=");if(i>0)o[p.slice(0,i)]=p.slice(i+1);});return o;}
let SERVER=false;
async function ping(){try{const r=await fetch("api/ping",{cache:"no-store"});if(r.ok){const j=await r.json();SERVER=!!(j&&j.ok);}}catch(e){}}
const baseUrl=()=>location.origin+location.pathname.replace(/t\/[a-z0-9]+\/?$/,"");
function when(d){if(!d.d)return null;return new Date(d.d+"T"+(d.t||"18:00")+":00+05:00");}
function dateParts(d){const T=when(d);if(!T||isNaN(T))return null;const z=new Date(T.getTime()+5*3600e3);return{T,day:z.getUTCDate(),mon:OY[z.getUTCMonth()],year:z.getUTCFullYear(),wd:HAFTA[z.getUTCDay()],hm:d.t||"18:00"};}

/* ---------- taklifnoma ---------- */
const ORN='<svg class="orn" viewBox="0 0 180 20" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 10h70M110 10h70"/><path d="M90 2l6 8-6 8-6-8z"/><circle cx="76" cy="10" r="2"/><circle cx="104" cy="10" r="2"/></svg>';
function namesHTML(d){const t=TY(d);if(t.mode==="pair")return esc(d.k||"Kuyov")+'<i>&amp;</i>'+esc(d.m||"Kelin");
 return esc(d.k||"Ism")+(t.age&&d.ag?'<i>'+esc(d.ag)+' yosh</i>':'');}
function invHTML(d,o){const th=A.T[d.th]||A.T.oltin,t=TY(d),p=dateParts(d),photo=o.photo,g=o.guest?esc(o.guest):"";
 const vars="--bg:"+th.bg+";--ink:"+th.ink+";--mut:"+th.mut+";--ac:"+th.ac+";--ac2:"+th.ac2+";--card:"+th.card;
 let h='<div class="inv '+(th.dark?"dark ":"")+(o.preview?"pv":"full")+'" style="'+vars+'"><div class="fx"></div>'+
  '<div class="hero'+(photo?" photo":"")+'" style="background-image:url(\''+(photo||A.url(d.th))+'\')"><div class="in reveal"><div class="kick">'+esc(t.k)+'</div><div class="names'+(t.mode==="pair"?"":" one")+'">'+namesHTML(d)+'</div>'+
  (p?'<div class="date">'+p.wd+'<br><b>'+p.day+'-'+p.mon+'</b><br>'+p.year+' · '+p.hm+'</div>':'<div class="date">Sanani tanlang</div>')+'<div class="scroll">pastga suring<i></i></div></div></div>';
 const par=t.mode==="pair"?[[t.er?"Farzandlari nomidan":"Kuyovning ota-onasi",d.ko],[t.er?"":"Kelinning ota-onasi",d.ke]]:[[t.mode==="child"?"Ota-onasi":"Mezbonlar",d.ko]];
 const pc=par.filter(x=>x[1]);
 h+='<section style="background-image:linear-gradient(color-mix(in srgb,var(--bg) 88%,transparent),color-mix(in srgb,var(--bg) 88%,transparent)),url(\''+A.url(d.th)+'\');background-size:cover"><div class="w reveal">'+ORN+'<h3>Aziz mehmonlar</h3><p class="lead"><span class="who">'+(g?"Hurmatli "+g+"!":"Hurmatli mehmon!")+'</span>'+esc(d.tx||defText(d))+'</p>'+
  (pc.length?'<div class="parents'+(pc.length===1?" one":"")+'">'+pc.map(x=>'<div class="card">'+(x[0]?'<small>'+esc(x[0])+'</small>':'')+'<span>'+esc(x[1])+'</span></div>').join("")+'</div>':'')+'</div></section>';
 if(p)h+='<section class="alt"><div class="w reveal"><h3>Bayramgacha qoldi</h3><div class="count"><div><b data-c="d">0</b><small>kun</small></div><div><b data-c="h">0</b><small>soat</small></div><div><b data-c="m">0</b><small>daqiqa</small></div><div><b data-c="s">0</b><small>soniya</small></div></div><div class="row"><button class="ibtn o" data-a="cal">📅 Kalendarga qo‘shish</button></div></div></section>';
 if(d.pr&&d.pr.length)h+='<section><div class="w reveal">'+ORN+'<h3>Dastur</h3><div class="tl">'+d.pr.map(r=>'<div><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span></div>').join("")+'</div></div></section>';
 if(d.ja||d.ad){const mp=d.mp||("https://yandex.uz/maps/?text="+encodeURIComponent((d.ja?d.ja+", ":"")+d.ad));
  h+='<section class="alt"><div class="w reveal"><h3>Manzil</h3><div class="card" style="padding:24px 16px"><div class="vname">'+esc(d.ja)+'</div><p style="color:var(--mut);margin:4px 0 14px">'+esc(d.ad)+'</p><div class="row"><a class="ibtn" href="'+esc(mp)+'" target="_blank" rel="noopener">📍 Xaritada ochish</a>'+
   (d.tel?'<a class="ibtn o" href="tel:'+esc(d.tel.replace(/[^\d+]/g,""))+'">📞 '+esc(d.tel)+'</a>':'')+'</div></div></div></section>';}
 h+='<section class="rs"><div class="w reveal"><h3>Kelasizmi?</h3><p class="lead">Javobingizni yuboring, joyingizni tayyorlab qo‘yamiz.</p><label>Ismingiz</label><input data-r="n" value="'+g+'" placeholder="Masalan: Aziz aka" autocomplete="name">'+
  '<label>Kelasizmi?</label><div class="ch"><button data-v="yes" class="on">Albatta boraman</button><button data-v="no">Kela olmayman</button></div><label>Necha kishi bo‘lasiz?</label><select data-r="c"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select>'+
  '<div class="row"><button class="ibtn" data-a="rsvp" style="width:100%;justify-content:center">Telegram orqali javob berish</button></div><p class="rn" style="font-size:13px;color:var(--mut);margin-top:8px"></p></div></section>';
 h+='<footer><div class="sig">'+(t.mode==="pair"?esc(d.k)+' &amp; '+esc(d.m):esc(d.k))+'</div><div>Sizni intizorlik bilan kutamiz!</div><a class="make" href="'+esc(baseUrl())+'" target="_blank" rel="noopener">✨ O‘z taklifnomangizni bepul yarating</a><div style="margin-top:14px;font-size:12px">Sayt muallifi: <a href="https://t.me/'+MAKER+'" target="_blank" rel="noopener">@'+MAKER+'</a></div></footer></div>';
 return h;}
function particles(box,fx){if(!box||fx==="none")return;const n=fx==="stars"?45:fx==="snow"?40:fx==="sparkle"?28:26;let h="";
 for(let i=0;i<n;i++){const l=Math.random()*100,dur=(fx==="stars"?2+Math.random()*3:6+Math.random()*7).toFixed(1),del=(-Math.random()*10).toFixed(1),dx=(Math.random()*160-80).toFixed(0),r=(Math.random()*720-360).toFixed(0);
  if(fx==="stars")h+='<i class="pt star" style="left:'+l+'%;top:'+(Math.random()*100)+'%;animation-duration:'+dur+'s;animation-delay:'+del+'s"></i>';
  else h+='<i class="pt '+(fx==="petals"?"petal":fx==="sparkle"?"spark":"snow")+'" style="left:'+l+'%;--dx:'+dx+'px;--r:'+r+'deg;animation-duration:'+dur+'s;animation-delay:'+del+'s"></i>';}
 box.innerHTML=h;}
let cdT;
function bindInv(root,d,o){particles(root.querySelector(".fx"),d.fx);const T=when(d);clearInterval(cdT);
 const tick=()=>{if(!T)return;let s=Math.max(0,Math.floor((T-new Date())/1000));const set=(k,v)=>{const e=root.querySelector('[data-c="'+k+'"]');if(e)e.textContent=v;};set("d",Math.floor(s/86400));set("h",Math.floor(s%86400/3600));set("m",Math.floor(s%3600/60));set("s",s%60);};tick();cdT=setInterval(tick,1000);
 let v="yes";root.querySelectorAll(".ch button").forEach(b=>b.onclick=()=>{root.querySelectorAll(".ch button").forEach(x=>x.classList.remove("on"));b.classList.add("on");v=b.dataset.v;});
 root.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;if(b.dataset.a==="cal")ics(d);
  if(b.dataset.a==="rsvp"){const n=(root.querySelector('[data-r="n"]').value||"").trim().slice(0,40),c=root.querySelector('[data-r="c"]').value,note=root.querySelector(".rn");
   if(!n){note.textContent="Iltimos, ismingizni yozing.";return;}if(o.preview){note.textContent="Bu ko‘rinish, javob yuborilmaydi.";return;}
   const msg=v==="yes"?"Assalomu alaykum! Men, "+n+", "+evName(d)+"ga "+c+" kishi bo‘lib boraman. Tabriklayman!":"Assalomu alaykum! Men, "+n+", afsuski "+evName(d)+"ga kela olmayman. Muborak bo‘lsin!";
   try{navigator.clipboard&&navigator.clipboard.writeText(msg).catch(()=>{});}catch(err){}
   if(d.tg){window.open("https://t.me/"+d.tg,"_blank");note.textContent="Javob matni nusxalandi. Telegram ochilgach, joylab yuboring.";}
   else{window.open("https://t.me/share/url?url="+encodeURIComponent(location.href.split("&g=")[0])+"&text="+encodeURIComponent(msg),"_blank");note.textContent="Telegram ochildi: javobni kimga yuborishni tanlang.";}}});
 if(!o.preview){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);}}),{threshold:.12});root.querySelectorAll(".reveal").forEach(x=>io.observe(x));}}
function ics(d){const T=when(d);if(!T)return;const f=x=>x.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,""),es=s=>String(s).replace(/[\\,;]/g,m=>"\\"+m);
 const body=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//taklifnoma//UZ","BEGIN:VEVENT","UID:"+T.getTime()+"@taklifnoma","DTSTAMP:"+f(new Date()),"DTSTART:"+f(T),"DTEND:"+f(new Date(T.getTime()+5*3600e3)),
  "SUMMARY:"+es(evName(d)),"LOCATION:"+es([d.ja,d.ad].filter(Boolean).join(", ")),"BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:Ertaga "+es(TY(d).e),"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([body],{type:"text/calendar"}));a.download="taklifnoma.ics";document.body.append(a);a.click();a.remove();}
function seal(d){const t=TY(d);return t.mode==="pair"?(d.k||"K")[0]+(d.m||"M")[0]:(d.k||"T")[0];}
async function showInvite(d,photo,guest){d=clean(d);const th=A.T[d.th],t=TY(d);
 document.title=(t.mode==="pair"?d.k+" va "+d.m:d.k)+" · "+t.n+" taklifnomasi";document.querySelector('meta[name="theme-color"]').content=th.bg;
 app.innerHTML=invHTML(d,{photo,guest})+'<div class="cover" style="background-image:url(\''+(photo||A.url(d.th))+'\')"><div class="env"><div class="b"></div><div class="fl"></div><div class="seal">'+esc(seal(d))+'</div></div>'+
  '<div class="to">'+esc(t.n)+' taklifnomasi</div><h1>'+(t.mode==="pair"?esc(d.k)+' &amp; '+esc(d.m):esc(d.k))+'</h1>'+(guest?'<div class="to">Hurmatli mehmon</div><div class="guest">'+esc(guest)+'</div>':'')+'<button class="btn" id="open">✉ Taklifnomani ochish</button></div>';
 document.body.style.overflow="hidden";bindInv(app.querySelector(".inv"),d,{});
 $("#open").onclick=()=>{const c=$(".cover");c.classList.add("open");setTimeout(()=>{c.classList.add("gone");document.body.style.overflow="";},650);};}

/* ================= YARATISH (qadamma-qadam) ================= */
let D=load(),PHOTO=null,step=+(sessionStorage.getItem("tk_step")||0),lastLink="",lastKey="";
function load(){try{const x=JSON.parse(localStorage.getItem("tk_draft2"));if(x&&x.v)return x;}catch(e){}return JSON.parse(JSON.stringify(SAMPLE));}
function save(){try{localStorage.setItem("tk_draft2",JSON.stringify(D));}catch(e){}}
try{PHOTO=localStorage.getItem("tk_photo")||null;}catch(e){}
const STEPS=[{n:"Marosim",h:"Qanday bayram?"},{n:"Ism va sana",h:"Kim va qachon?"},{n:"Manzil",h:"Qayerda?"},{n:"Dizayn",h:"Fon va effekt"},{n:"Matn",h:"Matn va dastur"},{n:"Tayyor",h:"Ulashish"}];
function builder(){document.title="Taklifnoma yaratish · to‘y, sunnat to‘y, tug‘ilgan kun";
 app.innerHTML='<div class="bld"><header class="btop"><div class="brand"><span class="bl">✉</span><div><b>Taklifnoma</b><small>2 daqiqada, bepul</small></div></div><button class="btn ghost sm" id="pvBtn">👁 Ko‘rish</button></header>'+
  '<div class="bbody"><div class="bform"><div class="prog" id="prog"></div><div class="stepcard"><div class="sh"><small id="sNo"></small><h2 id="sTitle"></h2></div><div class="scont" id="sc"></div></div>'+
  '<div class="bnav"><button class="btn ghost" id="back">← Orqaga</button><button class="btn" id="next">Keyingi →</button></div></div>'+
  '<aside class="bprev"><div class="phone"><div class="scr" id="pv"></div></div><p class="pvh">Mehmonlar shunday ko‘radi</p></aside></div>'+
  '<div class="pvfull hide" id="pvf"><div class="pvbar"><b>Ko‘rinish</b><button class="btn sm" id="pvClose">Yopish</button></div><div class="pvin" id="pv2"></div></div>'+
  '<footer class="bfoot">Maxsus dizayn, musiqa yoki bot kerakmi? <a href="https://t.me/'+MAKER+'" target="_blank" rel="noopener">@'+MAKER+'</a></footer></div>';
 $("#back").onclick=()=>go(step-1);$("#next").onclick=()=>go(step+1);
 $("#pvBtn").onclick=()=>{if(matchMedia("(min-width:960px)").matches){openFull();return;}$("#pvf").classList.remove("hide");document.body.style.overflow="hidden";const d=clean(D);$("#pv2").innerHTML=invHTML(d,{preview:true,photo:PHOTO});bindInv($("#pv2").querySelector(".inv"),d,{preview:true});};
 $("#pvClose").onclick=()=>{$("#pvf").classList.add("hide");document.body.style.overflow="";};
 render();preview();}
function go(n){if(n<0||n>=STEPS.length)return;if(n>step){const er=validate(step,true);if(er){toast(er);return;}}step=n;try{sessionStorage.setItem("tk_step",step);}catch(e){}render();window.scrollTo({top:0,behavior:"smooth"});}
function validate(s,ask){const t=TY(D);if(s===1){if(TYPES[D.ty].custom&&!String(D.nm||"").trim())return "Marosim nomini yozing";if(!String(D.k||"").trim())return t.mode==="pair"?(t.er?"Erning ismini yozing":"Kuyovning ismini yozing"):"Ismni yozing";if(t.mode==="pair"&&!String(D.m||"").trim())return t.er?"Ayolning ismini yozing":"Kelinning ismini yozing";if(!D.d)return "Sanani tanlang";if(ask&&when(D)<new Date(Date.now()-864e5)&&!confirm("Bu sana o‘tib ketgan. Shunday qoldirilsinmi?"))return "Sanani tekshiring";}
 if(s===2&&D.mp&&!okMap(D.mp))return "Xarita havolasi noto‘g‘ri. Yandex, Google yoki 2GIS havolasini qo‘ying yoki bo‘sh qoldiring";return "";}
const F=(k,l,ph,type,mx,extra)=>'<div class="fld"><label class="f" for="i_'+k+'">'+l+'</label><input class="inp" id="i_'+k+'" data-k="'+k+'" type="'+(type||"text")+'" value="'+esc(D[k]||"")+'" placeholder="'+esc(ph||"")+'"'+(mx?' maxlength="'+mx+'"':'')+(extra||"")+'></div>';
function render(){const t=TY(D);
 $("#prog").innerHTML=STEPS.map((s,i)=>'<button data-s="'+i+'" class="'+(i<step?"ok":i===step?"on":"")+'" aria-label="'+s.n+'"><i>'+(i<step?"✓":i+1)+'</i><span>'+s.n+'</span></button>').join("");
 $("#prog").onclick=e=>{const b=e.target.closest("[data-s]");if(!b)return;const n=+b.dataset.s;if(n<=step)go(n);else{for(let i=step;i<n;i++){const er=validate(i);if(er){toast(er);return;}}go(n);}};
 $("#sNo").textContent=(step+1)+"-qadam / "+STEPS.length;$("#sTitle").textContent=STEPS[step].h;
 $("#back").style.visibility=step?"visible":"hidden";$("#next").classList.toggle("hide",step===STEPS.length-1);
 $("#next").textContent=step===STEPS.length-2?"Tayyor ✓":"Keyingi →";
 let h="";
 if(step===0)h='<div class="tiles">'+Object.keys(TYPES).map(k=>'<button data-ty="'+k+'" class="'+(D.ty===k?"on":"")+'"><b>'+TYPES[k].ic+'</b><span>'+TYPES[k].n+'</span></button>').join("")+'</div><p class="hint">Turni tanlasangiz, unga mos dizayn ham o‘zi tanlanadi. Keyin o‘zgartirsa bo‘ladi.</p>';
 if(step===1){const B=TYPES[D.ty];h='<label class="f" for="i_nm">Marosim nomi'+(B.custom?'':' (xohlasangiz o‘zgartiring)')+'</label><input class="inp" id="i_nm" data-k="nm" value="'+esc(D.nm||"")+'" placeholder="'+esc(B.custom?"Masalan: Kelin salom, Muchal to‘y, Ziyofat":B.k)+'" maxlength="40">'+
  (B.custom?'<div class="chips" id="mds"><button data-md="pair" class="'+(D.md!=="one"?"on":"")+'">👫 Ikki kishi</button><button data-md="one" class="'+(D.md==="one"?"on":"")+'">🙂 Bir kishi</button></div>':'');
  const P=TYPES[D.ty].custom?["Birinchi ism","Ikkinchi ism"]:t.er?["Erning ismi","Ayolning ismi"]:["Kuyovning ismi","Kelinning ismi"];
  if(t.mode==="pair")h+='<div class="two">'+F("k",P[0],"Sardor","text",30)+F("m",P[1],"Madina","text",30)+'</div>';
  else if(t.mode==="child")h+=F("k",(t.who==="o‘g‘limiz"?"O‘g‘lingizning":"Farzandingizning")+" ismi","Muhammadali","text",30)+F("ko","Ota-onasi (ixtiyoriy)","Akmal va Dilnoza","text",50);
  else h+='<div class="two">'+F("k","Kimning bayrami","Dilnoza opa","text",30)+F("ag","Necha yosh (ixtiyoriy)","50","number",3,' inputmode="numeric"')+'</div>';
  h+='<div class="two">'+F("d","Sana","","date")+F("t","Boshlanish vaqti","","time")+'</div>';
  if(t.mode==="pair")h+='<details class="more"><summary>Ota-onalar ismi (ixtiyoriy)</summary><div class="two">'+F("ko",t.er?"Farzandlari nomidan":"Kuyovning ota-onasi","Akmal va Dilnoza","text",50)+(t.er?'':F("ke","Kelinning ota-onasi","Rustam va Gulnora","text",50))+'</div></details>';}
 if(step===2)h=F("ja","To‘yxona yoki joy nomi","Bahor to‘yxonasi","text",60)+F("ad","Manzil","Toshkent, Chilonzor tumani","text",100)+
  '<details class="more"'+(D.mp||D.tel||D.tg?" open":"")+'><summary>Xarita, telefon va Telegram (ixtiyoriy)</summary>'+F("mp","Xarita havolasi","Yandex yoki Google xaritadan nusxalang","url",300)+'<div class="err" id="mperr"></div>'+
  '<div class="two">'+F("tel","Telefon","+998 90 123 45 67","tel",20)+F("tg","Javob keladigan Telegram","username","text",33)+'</div><p class="hint">Xarita bo‘sh qolsa, manzil bo‘yicha Yandex xarita ochiladi. Telegram yozilsa, mehmonlar javobni shu akkauntga yuboradi.</p></details>';
 if(step===3)h='<div class="themes" id="ths">'+(PHOTO?'<button class="photo on" data-ph="1" style="background-image:url(\''+PHOTO+'\')"><span>Sizning rasmingiz</span></button>':'')+
  '<label class="up"><big>＋</big><span>'+(PHOTO?"Boshqa rasm":"Galereyadan rasm")+'</span><input type="file" id="file" accept="image/*" hidden></label>'+
  Object.keys(A.T).map(k=>'<button data-th="'+k+'" class="'+(D.th===k?"sel":"")+'" style="background-image:url(\''+A.url(k)+'\')"><span>'+A.T[k].n+'</span></button>').join("")+'</div>'+
  (PHOTO?'<div class="note">Rasmingiz bosh sahifa foniga qo‘yildi, tanlangan dizayn (sariq ramka) qolgan bo‘limlar rangini beradi. '+(SERVER?'':'Bu saytda rasm havolaga sig‘maydi: havolani ochgan mehmon tanlangan dizaynni ko‘radi, rasmingiz esa QR kodli taklifnoma rasmiga qo‘shiladi.')+' <button class="lnk" id="rmph">Rasmni olib tashlash</button></div>':'')+
  '<label class="f">Harakatli effekt</label><div class="chips" id="fxs">'+Object.keys(FX).map(k=>'<button data-fx="'+k+'" class="'+(D.fx===k?"on":"")+'">'+FX[k]+'</button>').join("")+'</div>';
 if(step===4)h='<label class="f" for="i_tx">Taklif matni</label><textarea class="inp" id="i_tx" data-k="tx" maxlength="400" rows="4" placeholder="'+esc(defText(D))+'">'+esc(D.tx||"")+'</textarea><p class="hint">Bo‘sh qoldirsangiz, kulrang matn qo‘yiladi.</p>'+
  '<label class="f">Dastur</label><div id="prs">'+(D.pr||[]).map((r,i)=>'<div class="prow"><input class="inp" data-pr="'+i+'" data-c="0" value="'+esc(r[0])+'" placeholder="18:00" maxlength="5" inputmode="numeric"><input class="inp" data-pr="'+i+'" data-c="1" value="'+esc(r[1])+'" placeholder="Nima bo‘ladi" maxlength="40"><button class="x" data-del="'+i+'" aria-label="O‘chirish">×</button></div>').join("")+'</div>'+
  ((D.pr||[]).length<8?'<button class="btn ghost sm" id="addpr">+ Qator</button>':'')+(!(D.pr||[]).length?'<p class="hint">Dastur bo‘lmasa, bu bo‘lim taklifnomada ko‘rinmaydi.</p>':'');
 if(step===5)h='<div id="shr"><p class="hint">Havola tayyorlanmoqda...</p></div><button class="lnk" id="newinv" style="margin-top:16px">+ Yangi taklifnoma boshlash</button>';
 $("#sc").innerHTML=h;bind();if(step===5)makeShare();}
function bind(){const s=$("#sc");
 s.oninput=e=>{const t=e.target;if(t.dataset.k){D[t.dataset.k]=t.value;if(t.dataset.k==="mp"){$("#mperr").textContent=t.value&&!okMap(t.value)?"Bu xarita havolasi emas. Yandex, Google yoki 2GIS havolasini qo‘ying.":"";}}
  if(t.dataset.pr){D.pr[+t.dataset.pr][+t.dataset.c]=t.value;}save();preview();};
 s.onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.ty){const prev=D.ty;D.ty=b.dataset.ty;if(prev!==D.ty){const T=TYPES[D.ty];D.th=T.th;D.fx=T.fx;D.nm="";if(T.mode!=="pair"&&TYPES[prev].mode==="pair"){D.k="";D.m="";}if(T.mode==="pair"&&TYPES[prev].mode!=="pair"){D.k="";}}save();render();preview();setTimeout(()=>go(1),180);}
  if(b.dataset.th){D.th=b.dataset.th;save();render();preview();}
  if(b.dataset.md){D.md=b.dataset.md;if(D.md==="one")D.m="";save();render();preview();}
  if(b.dataset.fx){D.fx=b.dataset.fx;save();render();preview();}
  if(b.dataset.del!=null){D.pr.splice(+b.dataset.del,1);save();render();preview();}
  if(b.id==="addpr"){(D.pr=D.pr||[]).push(["",""]);save();render();}
  if(b.id==="rmph"){setPhoto(null);render();preview();}
  if(b.id==="newinv"){if(!confirm("Yangi taklifnoma boshlansinmi? Hozirgi ma’lumotlar o‘chadi."))return;D=JSON.parse(JSON.stringify(SAMPLE));D.k="";D.m="";D.d="";D.ja="";D.ad="";save();setPhoto(null);go(0);preview();}};
 const file=$("#file");if(file)file.onchange=async()=>{const fl=file.files[0];if(!fl)return;if(!/^image\//.test(fl.type)){toast("Rasm faylini tanlang");return;}
  try{setPhoto(await shrink(fl,SERVER?1600:1080,.82));render();preview();toast("Rasm qo‘yildi");}catch(e){toast("Rasmni ochib bo‘lmadi");}};}
function setPhoto(u){PHOTO=u;try{u?localStorage.setItem("tk_photo",u):localStorage.removeItem("tk_photo");}catch(e){toast("Rasm juda katta, faqat shu oynada saqlanadi");}lastLink="";}
function shrink(file,max,q){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const sc=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement("canvas");
 c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL("image/jpeg",q));};img.onerror=rej;img.src=u;});}
let pvT;function preview(){lastLink="";clearTimeout(pvT);pvT=setTimeout(()=>{const pv=$("#pv");if(!pv||!pv.offsetParent)return;const st=pv.scrollTop,d=clean(D);pv.innerHTML=invHTML(d,{preview:true,photo:PHOTO});pv.scrollTop=st;bindInv(pv.querySelector(".inv"),d,{preview:true});},150);}
window.addEventListener("resize",()=>preview());
async function getLink(){const d=clean(D);for(let i=0;i<3;i++){const er=validate(i);if(er){toast(er);return null;}}if(lastLink)return lastLink;
 if(SERVER){try{const r=await fetch("api/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data:d,photo:PHOTO||"",key:lastKey||undefined})});const j=await r.json();
  if(j.ok){lastKey=j.key;lastLink=baseUrl()+"t/"+j.id;return lastLink;}toast(j.error||"Saqlab bo‘lmadi");return null;}catch(e){toast("Server bilan aloqa yo‘q");return null;}}
 lastLink=baseUrl()+"#t="+await encode(d);return lastLink;}
async function openFull(){const l=await getLink();if(l)window.open(l,"_blank");}
async function makeShare(){const l=await getLink(),box=$("#shr");if(!box)return;if(!l){box.innerHTML='<p class="hint">Avval ism va sanani kiriting.</p>';return;}const d=clean(D),t=TY(d);
 const msg=evName(d).charAt(0).toUpperCase()+evName(d).slice(1)+"ga taklif qilamiz! "+t.ic;let q="";try{const qr=qrcode(0,"M");qr.addData(l);qr.make();q=qr.createSvgTag({cellSize:4,margin:2,scalable:true});}catch(e){}
 box.innerHTML='<div class="donebox"><b>🎉 Taklifnoma tayyor!</b><span>Endi havolani mehmonlarga yuboring.</span></div>'+
  '<div class="sharebig"><a class="btn tg" href="https://t.me/share/url?url='+encodeURIComponent(l)+'&text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">Telegram\'da yuborish</a><a class="btn ghost" href="https://wa.me/?text='+encodeURIComponent(msg+" "+l)+'" target="_blank" rel="noopener">WhatsApp</a>'+
  '<button class="btn ghost" id="cp">Havolani nusxalash</button><button class="btn gold" id="card">🖼 Rasm (QR bilan)</button>'+(navigator.share?'<button class="btn ghost" id="nsh">Boshqa ilova</button>':'')+'<button class="btn ghost" id="open2">👁 Ochib ko‘rish</button></div>'+
  (PHOTO&&!SERVER?'<div class="note">Havolani ochgan mehmon "'+esc(A.T[d.th].n)+'" dizaynini ko‘radi. Rasmingiz bilan chiqishi uchun "Rasm (QR bilan)" ni yuboring.</div>':'')+
  '<details class="more"><summary>Har mehmonga ismi bilan havola</summary><textarea class="inp" id="gl" placeholder="Har qatorga bitta ism: Aziz aka, Malika opa..." rows="3"></textarea><div class="guests" id="gout"></div></details>'+
  '<details class="more" id="ppr"><summary>🖨 Qog‘oz taklifnoma (chop etish)</summary><p class="hint" style="margin-top:0">Bosmaxonaga yoki printerga beriladigan sifatli varaq. Chop etish oynasida "PDF sifatida saqlash"ni tanlasangiz, PDF fayl bo‘ladi.</p>'+
   '<label class="chk"><input type="checkbox" id="pqr" checked> QR kod qo‘yilsin (skanerlansa sayt ochiladi)</label><div class="sharebig"><button class="btn ghost" data-pp="a5">A5 varaq (1 ta)</button><button class="btn ghost" data-pp="a4">A4 varaqqa 4 ta</button><button class="btn ghost" data-pp="img">Rasm, 300 dpi</button></div></details>'+
  '<details class="more"><summary>QR kod</summary><div class="qrbox">'+q+'<p class="hint" style="margin:0">Chop etib qo‘yish mumkin. Skanerlansa taklifnoma ochiladi.</p></div></details>'+
  '<p class="hint" style="margin-top:10px">Biror narsani o‘zgartirsangiz, yangi havola chiqadi, oldin yuborilgani eskicha qoladi.</p>';
 $("#cp").onclick=()=>copy(l);if($("#nsh"))$("#nsh").onclick=()=>navigator.share({title:msg,text:msg,url:l}).catch(()=>{});$("#card").onclick=()=>card(d,l);$("#open2").onclick=()=>window.open(l,"_blank");
 $("#gl").oninput=()=>{const names=$("#gl").value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,200);
  $("#gout").innerHTML=names.map(n=>{const gl=l+(l.includes("#")?"&":"#")+"g="+encodeURIComponent(n.slice(0,40));return '<div class="g"><span>'+esc(n)+'</span><button class="btn ghost sm" data-cp="'+esc(gl)+'">Nusxa</button><a class="btn sm tg" href="https://t.me/share/url?url='+encodeURIComponent(gl)+'&text='+encodeURIComponent("Hurmatli "+n+"! "+msg)+'" target="_blank" rel="noopener">Telegram</a></div>';}).join("");};
 $("#ppr").onclick=e=>{const b=e.target.closest("[data-pp]");if(b)paper(d,l,b.dataset.pp,$("#pqr").checked);};
 $("#gout").onclick=e=>{const b=e.target.closest("[data-cp]");if(b)copy(b.dataset.cp);};}
function copy(t){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Nusxalandi")).catch(()=>{const i=document.createElement("textarea");i.value=t;document.body.append(i);i.select();try{document.execCommand("copy");toast("Nusxalandi");}catch(e){}i.remove();});}
/* ---------- taklifnoma rasmi: ulashish (1080x1350) va qog‘oz uchun (A5/A6, 300 dpi) ---------- */
function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src;});}
async function drawCard(d,link,W,H,qrOn){const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),th=A.T[d.th],p=dateParts(d),t=TY(d),s=W/1080,v=H/1350,F=n=>Math.round(n*s);
 try{await document.fonts.load('120px "Great Vibes"');await document.fonts.load('600 50px "Cormorant Garamond"');await document.fonts.load('600 30px Montserrat');}catch(e){}
 const bg=await loadImg(PHOTO||A.url(d.th)),sc=Math.max(W/bg.width,H/bg.height);x.drawImage(bg,(W-bg.width*sc)/2,(H-bg.height*sc)/2,bg.width*sc,bg.height*sc);
 const light=!PHOTO&&!th.dark,ink=light?th.ink:"#fff",ac=light?th.ac:"#f1d9a0";
 if(PHOTO){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(0,0,0,.25)");g.addColorStop(.55,"rgba(0,0,0,.5)");g.addColorStop(1,"rgba(0,0,0,.78)");x.fillStyle=g;x.fillRect(0,0,W,H);}
 else{x.fillStyle=light?"rgba(255,255,255,.6)":"rgba(0,0,0,.28)";roundRect(x,120*s,150*v,840*s,1050*v+(qrOn?0:0),40*s);x.fill();x.strokeStyle=ac;x.globalAlpha=.55;x.lineWidth=2*s;roundRect(x,140*s,170*v,800*s,1010*v,30*s);x.stroke();x.globalAlpha=1;}
 const fit=(txt,font,size,max)=>{let z=size;do{x.font=font.replace("#",F(z)+"px");z-=4;}while(x.measureText(txt).width>max*s&&z>20);};
 x.textAlign="center";x.textBaseline="alphabetic";x.fillStyle=ink;fit(t.k.toUpperCase(),'600 # Montserrat, sans-serif',30,760);try{x.letterSpacing=F(6)+"px";}catch(e){}x.fillText(t.k.toUpperCase(),W/2,(qrOn?250:290)*v);try{x.letterSpacing="0px";}catch(e){}
 const top=qrOn?0:60;x.fillStyle=ac;
 if(t.mode==="pair"){fit(d.k,'# "Great Vibes", cursive',140,760);x.fillText(d.k,W/2,(420+top)*v);x.font=F(76)+'px "Great Vibes", cursive';x.fillText("&",W/2,(510+top)*v);fit(d.m,'# "Great Vibes", cursive',140,760);x.fillText(d.m,W/2,(640+top)*v);}
 else{fit(d.k,'# "Great Vibes", cursive',150,760);x.fillText(d.k,W/2,(500+top)*v);if(t.age&&d.ag){x.font='600 '+F(66)+'px "Cormorant Garamond", serif';x.fillText(d.ag+" yosh",W/2,(600+top)*v);}}
 x.fillStyle=ink;const y0=(qrOn?760:860);if(p){x.font='600 '+F(52)+'px "Cormorant Garamond", serif';x.fillText(p.wd+", "+p.day+"-"+p.mon+" "+p.year,W/2,y0*v);x.fillText("soat "+p.hm,W/2,(y0+66)*v);}
 x.font='500 '+F(40)+'px "Cormorant Garamond", serif';if(d.ja){fit(d.ja,'600 # "Cormorant Garamond", serif',42,760);x.fillText(d.ja,W/2,(y0+140)*v);}
 if(d.ad){fit(d.ad,'500 # "Cormorant Garamond", serif',34,760);x.fillText(d.ad,W/2,(y0+190)*v);}
 if(qrOn){const qr=qrcode(0,"M");qr.addData(link);qr.make();const n=qr.getModuleCount(),qs=200*s,cs=qs/n,qx=W/2-qs/2,qy=1000*v;
  x.fillStyle="#fff";roundRect(x,qx-16*s,qy-16*s,qs+32*s,qs+32*s,18*s);x.fill();x.fillStyle="#111";for(let r=0;r<n;r++)for(let cc=0;cc<n;cc++)if(qr.isDark(r,cc))x.fillRect(qx+cc*cs,qy+r*cs,Math.ceil(cs),Math.ceil(cs));
  x.fillStyle=ink;x.font='500 '+F(24)+'px Montserrat, sans-serif';x.fillText("Batafsil: skanerlang",W/2,qy+qs+50*s);}
 else{x.font='italic 500 '+F(40)+'px "Cormorant Garamond", serif';x.fillText("Sizni intizorlik bilan kutamiz!",W/2,1130*v);}
 return c;}
const fname=(d,ext)=>"taklifnoma-"+String(d.k+(d.m?"-"+d.m:"")).replace(/[^A-Za-z0-9]+/g,"-").toLowerCase()+ext;
async function card(d,link){const c=await drawCard(d,link,1080,1350,true);const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.92)),fn=fname(d,".jpg"),fileObj=new File([blob],fn,{type:"image/jpeg"});
 if(navigator.canShare&&navigator.canShare({files:[fileObj]})){try{await navigator.share({files:[fileObj],text:evName(d)+"ga taklif: "+link});return;}catch(e){if(e.name==="AbortError")return;}}
 dl(blob,fn);toast("Rasm yuklab olindi");}
function dl(blob,fn){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();a.remove();}
/* qog‘oz taklifnoma: A5 (148x210 mm) yoki A4 ga 4 ta A6. 300 dpi */
async function paper(d,link,kind,qrOn){toast("Tayyorlanmoqda...");const c=await drawCard(d,link,1748,2480,qrOn);
 if(kind==="img"){const blob=await new Promise(r=>c.toBlob(r,"image/png"));dl(blob,fname(d,"-A5-300dpi.png"));toast("Chop etish uchun rasm yuklab olindi");return;}
 const url=c.toDataURL("image/jpeg",.95);let box=$("#printArea");if(!box){box=document.createElement("div");box.id="printArea";document.body.append(box);}
 let st=$("#printPage");if(!st){st=document.createElement("style");st.id="printPage";document.head.append(st);}
 if(kind==="a5"){st.textContent="@page{size:A5 portrait;margin:0}";box.className="pa5";box.innerHTML='<img src="'+url+'" alt="">';}
 else{st.textContent="@page{size:A4 portrait;margin:0}";box.className="pa4";box.innerHTML=[0,1,2,3].map(()=>'<div><img src="'+url+'" alt=""></div>').join("");}
 await Promise.all([...box.querySelectorAll("img")].map(i=>i.decode?i.decode().catch(()=>{}):0));
 document.body.classList.add("printing");const done=()=>{document.body.classList.remove("printing");window.removeEventListener("afterprint",done);};window.addEventListener("afterprint",done);
 setTimeout(()=>{try{window.print();}catch(e){toast("Bu brauzerda chop etib bo‘lmadi. Rasmni yuklab oling.");done();}},120);}
function roundRect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}

/* ---------- boshlash ---------- */
async function start(){const hp=hashParams(),guest=hp.g?decodeURIComponent(hp.g).slice(0,40):"";
 const m=location.pathname.match(/\/t\/([a-z0-9]{6,16})\/?$/);
 if(m){try{const r=await fetch(baseUrl()+"api/get?id="+m[1]);const j=await r.json();if(!j.ok)throw 0;return showInvite(j.data,j.photo||null,guest);}catch(e){app.innerHTML='<div class="nf">Taklifnoma topilmadi.<br><br><a class="btn" href="'+esc(baseUrl())+'">Yangi yaratish</a></div>';return;}}
 if(hp.t){try{return showInvite(await decode(hp.t),null,guest);}catch(e){app.innerHTML='<div class="nf">Havola buzilgan. To‘liq nusxalanganini tekshiring.<br><br><a class="btn" href="'+esc(baseUrl())+'">Yangi taklifnoma yaratish</a></div>';return;}}
 await ping();builder();}
window.addEventListener("hashchange",()=>{if(/^#t=/.test(location.hash)||(!location.hash&&document.querySelector(".inv.full")))location.reload();});
start();
})();
