/* To‘y taklifnomasi: yaratish va ko‘rish. Muallif: Dilmurod Bek (@Dilmurodbekoke) */
"use strict";
(function(){
const $=s=>document.querySelector(s),app=$("#app"),A=window.ART;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const MAKER="Dilmurodbekoke";
const OY=["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentyabr","oktyabr","noyabr","dekabr"];
const HAFTA=["Yakshanba","Dushanba","Seshanba","Chorshanba","Payshanba","Juma","Shanba"];
const TYPES={toy:{n:"To‘y",k:"Biz turmush quramiz",h:"to‘yimizga",e:"to‘yi"},nikoh:{n:"Nikoh to‘yi",k:"Nikoh to‘yimiz",h:"nikoh to‘yimizga",e:"nikoh to‘yi"},
 fotiha:{n:"Fotiha to‘yi",k:"Fotiha to‘yimiz",h:"fotiha to‘yimizga",e:"fotiha to‘yi"},unash:{n:"Unashtiruv",k:"Unashtiruv marosimi",h:"unashtiruv marosimimizga",e:"unashtiruvi"}};
const FX={none:"Effektsiz",petals:"Gul barglari",sparkle:"Oltin uchqunlar",stars:"Yulduzlar",snow:"Qor"};
const defText=t=>"Hayotimizdagi eng quvonchli kunda siz azizlarni yonimizda ko‘rishni istaymiz. Sizni "+TYPES[t||"toy"].h+" taklif qilamiz!";
const SAMPLE={v:1,ty:"toy",k:"Sardor",m:"Madina",d:"2027-05-15",t:"18:00",ja:"Bahor to‘yxonasi",ad:"Toshkent, Chilonzor tumani",mp:"",tel:"+998 90 000 00 00",tg:"",
 tx:"",ko:"Akmal va Dilnoza",ke:"Rustam va Gulnora",pr:[["17:00","Mehmonlarni kutib olish"],["18:00","Nikoh marosimi va tabriklar"],["19:00","Bazm va raqslar"],["23:00","To‘y yakuni"]],th:"oltin",fx:"sparkle"};
let toastT;function toast(m){let el=$(".toast");if(!el){el=document.createElement("div");el.className="toast";document.body.append(el);}el.textContent=m;el.classList.remove("hide");clearTimeout(toastT);toastT=setTimeout(()=>el.classList.add("hide"),2600);}

/* ---------- ma'lumotni havolaga joylash ---------- */
const b64u=u8=>{let s="";for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");};
const unb64u=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;};
async function pipe(u8,Stream){const st=new Blob([u8]).stream().pipeThrough(new Stream("deflate-raw"));return new Uint8Array(await new Response(st).arrayBuffer());}
async function encode(d){const json=new TextEncoder().encode(JSON.stringify(d));
 if(window.CompressionStream){try{return "z"+b64u(await pipe(json,CompressionStream));}catch(e){}}return "j"+b64u(json);}
async function decode(s){const u=unb64u(s.slice(1));const raw=s[0]==="z"?await pipe(u,DecompressionStream):u;return JSON.parse(new TextDecoder().decode(raw));}
function clean(d){const S=(v,n)=>String(v==null?"":v).slice(0,n);const o={v:1};
 o.ty=TYPES[d.ty]?d.ty:"toy";o.k=S(d.k,30);o.m=S(d.m,30);o.d=/^\d{4}-\d\d-\d\d$/.test(d.d)?d.d:"";o.t=/^\d\d:\d\d$/.test(d.t)?d.t:"18:00";
 o.ja=S(d.ja,60);o.ad=S(d.ad,100);o.mp=okMap(d.mp)?S(d.mp,300):"";o.tel=S(d.tel,20).replace(/[^\d+ ]/g,"");o.tg=/^[A-Za-z0-9_]{4,32}$/.test(String(d.tg||"").replace(/^@/,""))?String(d.tg).replace(/^@/,""):"";
 o.tx=S(d.tx,400);o.ko=S(d.ko,50);o.ke=S(d.ke,50);o.pr=(Array.isArray(d.pr)?d.pr:[]).slice(0,8).map(r=>[S(r&&r[0],5),S(r&&r[1],40)]).filter(r=>r[1]);
 o.th=A.T[d.th]?d.th:"oltin";o.fx=FX[d.fx]?d.fx:"none";if(d.im&&/^[a-z0-9]{6,16}$/.test(d.im))o.im=d.im;return o;}
function okMap(u){try{const x=new URL(u);if(x.protocol!=="https:")return false;const h=x.hostname;
 return /(^|\.)yandex\.(uz|ru|com)$/.test(h)&&x.pathname.startsWith("/maps")||/(^|\.)google\.[a-z.]+$/.test(h)&&x.pathname.startsWith("/maps")||h==="maps.google.com"||h==="maps.app.goo.gl"||(h==="goo.gl"&&x.pathname.startsWith("/maps"))||/(^|\.)2gis\.(uz|ru|kz)$/.test(h);}catch(e){return false;}}
function hashParams(){const o={};location.hash.replace(/^#/,"").split("&").forEach(p=>{const i=p.indexOf("=");if(i>0)o[p.slice(0,i)]=p.slice(i+1);});return o;}

/* ---------- server bormi (qisqa havola va rasm uchun) ---------- */
let SERVER=false;
async function ping(){try{const r=await fetch("api/ping",{cache:"no-store"});if(r.ok){const j=await r.json();SERVER=!!(j&&j.ok);}}catch(e){}}
const baseUrl=()=>location.origin+location.pathname.replace(/t\/[a-z0-9]+\/?$/,"");

/* ---------- vaqt ---------- */
function when(d){if(!d.d)return null;return new Date(d.d+"T"+(d.t||"18:00")+":00+05:00");}
function dateParts(d){const T=when(d);if(!T||isNaN(T))return null;const z=new Date(T.getTime()+5*3600e3);
 return{T,day:z.getUTCDate(),mon:OY[z.getUTCMonth()],year:z.getUTCFullYear(),wd:HAFTA[z.getUTCDay()],hm:d.t||"18:00"};}

/* ---------- taklifnoma ---------- */
const ORN='<svg class="orn" viewBox="0 0 180 20" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 10h70M110 10h70"/><path d="M90 2l6 8-6 8-6-8z"/><circle cx="76" cy="10" r="2"/><circle cx="104" cy="10" r="2"/></svg>';
function invHTML(d,o){const th=A.T[d.th]||A.T.oltin,ty=TYPES[d.ty]||TYPES.toy,p=dateParts(d),photo=o.photo;
 const vars="--bg:"+th.bg+";--ink:"+th.ink+";--mut:"+th.mut+";--ac:"+th.ac+";--ac2:"+th.ac2+";--card:"+th.card;
 const heroBg="background-image:url('"+(photo||A.url(d.th))+"')";
 const k=esc(d.k||"Kuyov"),m=esc(d.m||"Kelin"),g=o.guest?esc(o.guest):"";
 let h='<div class="inv '+(th.dark?"dark ":"")+(o.preview?"pv":"full")+'" style="'+vars+'"><div class="fx"></div>'+
  '<div class="hero'+(photo?" photo":"")+'" style="'+heroBg+'"><div class="in reveal"><div class="kick">'+esc(ty.k)+'</div><div class="names">'+k+'<i>&amp;</i>'+m+'</div>'+
  (p?'<div class="date">'+p.wd+'<br><b>'+p.day+'-'+p.mon+'</b><br>'+p.year+' · '+p.hm+'</div>':'<div class="date">Sanani kiriting</div>')+'<div class="scroll">pastga suring<i></i></div></div></div>';
 h+='<section style="background-image:linear-gradient(color-mix(in srgb,var(--bg) 88%,transparent),color-mix(in srgb,var(--bg) 88%,transparent)),url(\''+A.url(d.th)+'\');background-size:cover"><div class="w reveal">'+ORN+'<h3>Aziz mehmonlar</h3><p class="lead"><span class="who">'+(g?"Hurmatli "+g+"!":"Hurmatli mehmon!")+'</span>'+esc(d.tx||defText(d.ty))+'</p>'+
  ((d.ko||d.ke)?'<div class="parents">'+(d.ko?'<div class="card"><small>Kuyovning ota-onasi</small><span>'+esc(d.ko)+'</span></div>':'')+(d.ke?'<div class="card"><small>Kelinning ota-onasi</small><span>'+esc(d.ke)+'</span></div>':'')+'</div>':'')+'</div></section>';
 if(p)h+='<section class="alt"><div class="w reveal"><h3>'+esc(ty.n)+'gacha qoldi</h3><div class="count"><div><b data-c="d">0</b><small>kun</small></div><div><b data-c="h">0</b><small>soat</small></div><div><b data-c="m">0</b><small>daqiqa</small></div><div><b data-c="s">0</b><small>soniya</small></div></div><div class="row"><button class="ibtn o" data-a="cal">📅 Kalendarga qo‘shish</button></div></div></section>';
 if(d.pr&&d.pr.length)h+='<section><div class="w reveal">'+ORN+'<h3>Dastur</h3><div class="tl">'+d.pr.map(r=>'<div><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span></div>').join("")+'</div></div></section>';
 if(d.ja||d.ad){const mp=d.mp||("https://yandex.uz/maps/?text="+encodeURIComponent((d.ja?d.ja+", ":"")+d.ad));
  h+='<section class="alt"><div class="w reveal"><h3>Manzil</h3><div class="card" style="padding:24px 16px"><div class="vname">'+esc(d.ja)+'</div><p style="color:var(--mut);margin:4px 0 14px">'+esc(d.ad)+'</p><div class="row"><a class="ibtn" href="'+esc(mp)+'" target="_blank" rel="noopener">📍 Xaritada ochish</a>'+
   (d.tel?'<a class="ibtn o" href="tel:'+esc(d.tel.replace(/[^\d+]/g,""))+'">📞 '+esc(d.tel)+'</a>':'')+'</div></div></div></section>';}
 h+='<section class="rs"><div class="w reveal"><h3>Kelasizmi?</h3><p class="lead">Javobingizni yuboring, joyingizni tayyorlab qo‘yamiz.</p><label>Ismingiz</label><input data-r="n" value="'+g+'" placeholder="Masalan: Aziz aka" autocomplete="name">'+
  '<label>Kelasizmi?</label><div class="ch"><button data-v="yes" class="on">Albatta boraman</button><button data-v="no">Kela olmayman</button></div><label>Necha kishi bo‘lasiz?</label><select data-r="c"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select>'+
  '<div class="row"><button class="ibtn" data-a="rsvp" style="width:100%;justify-content:center">Telegram orqali javob berish</button></div><p class="rn" style="font-size:13px;color:var(--mut);margin-top:8px"></p></div></section>';
 h+='<footer><div class="sig">'+k+' &amp; '+m+'</div><div>Sizni intizorlik bilan kutamiz!</div><a class="make" href="'+esc(baseUrl())+'" target="_blank" rel="noopener">✨ O‘z taklifnomangizni bepul yarating</a><div style="margin-top:14px;font-size:12px">Sayt muallifi: <a href="https://t.me/'+MAKER+'" target="_blank" rel="noopener">@'+MAKER+'</a></div></footer></div>';
 return h;}
function particles(box,fx,dark){if(!box||fx==="none")return;const n=fx==="stars"?45:fx==="snow"?40:fx==="sparkle"?28:26;let h="";
 for(let i=0;i<n;i++){const l=Math.random()*100,dur=(fx==="stars"?2+Math.random()*3:6+Math.random()*7).toFixed(1),del=(-Math.random()*10).toFixed(1),dx=(Math.random()*160-80).toFixed(0),r=(Math.random()*720-360).toFixed(0);
  if(fx==="stars")h+='<i class="pt star" style="left:'+l+'%;top:'+(Math.random()*100)+'%;animation-duration:'+dur+'s;animation-delay:'+del+'s"></i>';
  else h+='<i class="pt '+(fx==="petals"?"petal":fx==="sparkle"?"spark":"snow")+'" style="left:'+l+'%;--dx:'+dx+'px;--r:'+r+'deg;animation-duration:'+dur+'s;animation-delay:'+del+'s"></i>';}
 box.innerHTML=h;}
let cdT;
function bindInv(root,d,o){const th=A.T[d.th]||A.T.oltin;particles(root.querySelector(".fx"),d.fx,th.dark);
 const T=when(d);clearInterval(cdT);const tick=()=>{if(!T)return;let s=Math.max(0,Math.floor((T-new Date())/1000));const set=(k,v)=>{const e=root.querySelector('[data-c="'+k+'"]');if(e)e.textContent=v;};
  set("d",Math.floor(s/86400));set("h",Math.floor(s%86400/3600));set("m",Math.floor(s%3600/60));set("s",s%60);};tick();cdT=setInterval(tick,1000);
 let v="yes";root.querySelectorAll(".ch button").forEach(b=>b.onclick=()=>{root.querySelectorAll(".ch button").forEach(x=>x.classList.remove("on"));b.classList.add("on");v=b.dataset.v;});
 root.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;
  if(b.dataset.a==="cal")ics(d);
  if(b.dataset.a==="rsvp"){const n=(root.querySelector('[data-r="n"]').value||"").trim().slice(0,40),c=root.querySelector('[data-r="c"]').value,note=root.querySelector(".rn");
   if(!n){note.textContent="Iltimos, ismingizni yozing.";return;}const ev=(TYPES[d.ty]||TYPES.toy).e;
   const msg=v==="yes"?"Assalomu alaykum! Men, "+n+", "+d.k+" va "+d.m+" "+ev+"ga "+c+" kishi bo‘lib boraman. Tabriklayman!":"Assalomu alaykum! Men, "+n+", afsuski "+d.k+" va "+d.m+" "+ev+"ga kela olmayman. Baxtli bo‘linglar!";
   if(o.preview){note.textContent="Ko‘rinishda javob yuborilmaydi.";return;}
   try{navigator.clipboard&&navigator.clipboard.writeText(msg).catch(()=>{});}catch(err){}
   if(d.tg){window.open("https://t.me/"+d.tg,"_blank");note.textContent="Javob matni nusxalandi. Telegram ochilgach, joylab yuboring.";}
   else{window.open("https://t.me/share/url?url="+encodeURIComponent(location.href.split("&g=")[0])+"&text="+encodeURIComponent(msg),"_blank");note.textContent="Telegram ochildi: javobni kimga yuborishni tanlang.";}}});
 if(!o.preview){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);}}),{threshold:.12});root.querySelectorAll(".reveal").forEach(x=>io.observe(x));}}
function ics(d){const T=when(d);if(!T)return;const f=x=>x.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,""),es=s=>String(s).replace(/[\\,;]/g,m=>"\\"+m);
 const ev=(TYPES[d.ty]||TYPES.toy).e,body=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//taklifnoma//UZ","BEGIN:VEVENT","UID:"+T.getTime()+"@taklifnoma","DTSTAMP:"+f(new Date()),"DTSTART:"+f(T),"DTEND:"+f(new Date(T.getTime()+5*3600e3)),
  "SUMMARY:"+es(d.k+" va "+d.m+" "+ev),"LOCATION:"+es([d.ja,d.ad].filter(Boolean).join(", ")),"BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:Ertaga "+es(ev),"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([body],{type:"text/calendar"}));a.download="taklifnoma.ics";document.body.append(a);a.click();a.remove();}

/* ---------- mehmon ko'radigan sahifa ---------- */
async function showInvite(d,photo,guest){d=clean(d);const th=A.T[d.th],ty=TYPES[d.ty];
 document.title=d.k+" va "+d.m+" · "+ty.n+" taklifnomasi";document.querySelector('meta[name="theme-color"]').content=th.bg;
 app.innerHTML=invHTML(d,{photo,guest})+'<div class="cover" style="background-image:url(\''+(photo||A.url(d.th))+'\')"><div class="env"><div class="b"></div><div class="fl"></div><div class="seal">'+esc((d.k||"K")[0]+(d.m||"M")[0])+'</div></div>'+
  '<div class="to">'+esc(ty.n)+' taklifnomasi</div><h1>'+esc(d.k)+' &amp; '+esc(d.m)+'</h1>'+(guest?'<div class="to">Hurmatli mehmon</div><div class="guest">'+esc(guest)+'</div>':'')+'<button class="btn" id="open">✉ Taklifnomani ochish</button></div>';
 document.body.style.overflow="hidden";bindInv(app.querySelector(".inv"),d,{});
 $("#open").onclick=()=>{const c=$(".cover");c.classList.add("open");setTimeout(()=>{c.classList.add("gone");document.body.style.overflow="";},650);};}

/* ================= YARATISH ================= */
let D=load(),PHOTO=null,tab=0,lastLink="",lastKey="";
function load(){try{const x=JSON.parse(localStorage.getItem("tk_draft"));if(x&&x.v)return x;}catch(e){}return JSON.parse(JSON.stringify(SAMPLE));}
function save(){try{localStorage.setItem("tk_draft",JSON.stringify(D));}catch(e){}}
try{PHOTO=localStorage.getItem("tk_photo")||null;}catch(e){}
function builder(){document.title="To‘y taklifnomasi yaratish · bepul, 2 daqiqada";
 const fan=["oltin","tun","atirgul"].map((t,i)=>'<div class="ph" style="background-image:url(\''+A.url(t)+'\');left:'+(i*26)+'%;top:'+(i===1?0:40)+'px;transform:rotate('+((i-1)*7)+'deg);z-index:'+(i===1?3:1)+';color:'+A.T[t].ac+'"><div><b>Sardor<br>&amp;<br>Madina</b><small style="color:'+A.T[t].ink+'">15-may, 2027</small></div></div>').join("");
 app.innerHTML='<div class="land"><div class="top"><b>Taklifnoma</b><a href="https://t.me/'+MAKER+'" target="_blank" rel="noopener">Muallif: @'+MAKER+'</a></div>'+
  '<div class="hero"><div><h1>To‘y taklifnomangizni <em>o‘zingiz</em> yarating</h1><p class="lead">Ismlar, sana va manzilni yozing, chiroyli fon tanlang yoki o‘z rasmingizni qo‘ying. Tayyor havolani Telegram\'da mehmonlarga yuboring. Bepul.</p>'+
  '<div class="steps"><span><i>1</i>Ma’lumot</span><span><i>2</i>Dizayn</span><span><i>3</i>Ulashish</span></div><div class="cta"><a class="btn gold" href="#yarat">Yaratishni boshlash</a></div></div><div class="fan">'+fan+'</div></div></div>'+
  '<div class="builder" id="yarat"><div class="panel"><div class="ptabs" id="tabs"></div><div id="sec"></div></div><div class="prev"><div class="phone"><div class="scr" id="pv"></div></div><div class="act"><button class="btn ghost sm" id="full">To‘liq ko‘rish</button><button class="btn sm" id="go5">Tayyor, ulashish →</button></div></div></div>'+
  '<div class="feat"><div><b>6 ta tayyor dizayn</b><p>Oltin bog‘, tungi osmon, atirgul, zumrad naqsh, Samarqand va oq minimal.</p></div><div><b>Har mehmonga ismi bilan</b><p>Mehmonlar ro‘yxatini yozasiz, har biriga o‘z ismi bilan ochiladigan havola chiqadi.</p></div><div><b>Javob Telegram\'da</b><p>Mehmon keladimi-yo‘qmi va necha kishi ekanini Telegram orqali yuboradi.</p></div><div><b>Rasm va QR kod</b><p>Taklifnoma rasmini QR kod bilan yuklab olib, guruhlarga tashlaysiz.</p></div></div>'+
  '<div class="foot">Maxsus dizayn, musiqa yoki bot kerakmi? <a href="https://t.me/'+MAKER+'" target="_blank" rel="noopener">@'+MAKER+'</a> ga yozing.</div>';
 $("#full").onclick=openFull;$("#go5").onclick=()=>{tab=4;sec();$("#yarat").scrollIntoView({behavior:"smooth"});};
 sec();preview();}
const TABS=["Asosiy","Manzil","Matn","Dizayn","Ulashish"];
function sec(){$("#tabs").innerHTML=TABS.map((t,i)=>'<button data-t="'+i+'" class="'+(i===tab?"on":"")+'">'+(i+1)+'. '+t+'</button>').join("");
 $("#tabs").onclick=e=>{const b=e.target.closest("button");if(b){tab=+b.dataset.t;sec();}};
 const f=(k,l,ph,type,mx)=>'<label class="f" for="i_'+k+'">'+l+'</label><input class="inp" id="i_'+k+'" data-k="'+k+'" type="'+(type||"text")+'" value="'+esc(D[k]||"")+'" placeholder="'+esc(ph||"")+'"'+(mx?' maxlength="'+mx+'"':'')+'>';
 const nav=(a,b)=>'<div class="nav2">'+(a!=null?'<button class="btn ghost" data-go="'+a+'">← Orqaga</button>':'<span></span>')+(b!=null?'<button class="btn" data-go="'+b+'">Keyingi →</button>':'')+'</div>';
 let h="";
 if(tab===0)h='<div class="sec"><h3>Asosiy ma’lumot</h3><p class="hint">Yozganingiz o‘ngdagi ko‘rinishda darhol chiqadi.</p><label class="f">Marosim turi</label><div class="types" id="ty">'+Object.keys(TYPES).map(k=>'<button data-ty="'+k+'" class="'+(D.ty===k?"on":"")+'">'+TYPES[k].n+'</button>').join("")+'</div>'+
  '<div class="two">'+f("k","Kuyovning ismi","Sardor","text",30)+f("m","Kelinning ismi","Madina","text",30)+'</div><div class="two">'+f("d","Sana","","date")+f("t","Boshlanish vaqti","","time")+'</div>'+nav(null,1)+'</div>';
 if(tab===1)h='<div class="sec"><h3>Manzil va aloqa</h3>'+f("ja","To‘yxona yoki joy nomi","Bahor to‘yxonasi","text",60)+f("ad","Manzil","Toshkent, Chilonzor tumani","text",100)+
  f("mp","Xarita havolasi (ixtiyoriy)","Yandex yoki Google xaritadan nusxalang","url",300)+'<div class="err" id="mperr"></div><p class="hint" style="margin-top:6px">Bo‘sh qoldirsangiz, manzil bo‘yicha Yandex xarita ochiladi.</p>'+
  '<div class="two">'+f("tel","Telefon (ixtiyoriy)","+998 90 123 45 67","tel",20)+f("tg","Javob keladigan Telegram (ixtiyoriy)","username, @ belgisisiz","text",33)+'</div><p class="hint">Telegram yozilsa, mehmonlar javobini shu akkauntga yuboradi.</p>'+nav(0,2)+'</div>';
 if(tab===2)h='<div class="sec"><h3>Taklif matni va dastur</h3><label class="f" for="i_tx">Taklif matni</label><textarea class="inp" id="i_tx" data-k="tx" maxlength="400" placeholder="'+esc(defText(D.ty))+'">'+esc(D.tx||"")+'</textarea>'+
  '<div class="two">'+f("ko","Kuyovning ota-onasi (ixtiyoriy)","Akmal va Dilnoza","text",50)+f("ke","Kelinning ota-onasi (ixtiyoriy)","Rustam va Gulnora","text",50)+'</div>'+
  '<label class="f">To‘y dasturi</label><div id="prs">'+(D.pr||[]).map((r,i)=>'<div class="prow"><input class="inp" data-pr="'+i+'" data-c="0" value="'+esc(r[0])+'" placeholder="18:00" maxlength="5"><input class="inp" data-pr="'+i+'" data-c="1" value="'+esc(r[1])+'" placeholder="Nima bo‘ladi" maxlength="40"><button class="x" data-del="'+i+'" aria-label="O‘chirish">×</button></div>').join("")+'</div>'+
  ((D.pr||[]).length<8?'<button class="btn ghost sm" id="addpr">+ Qator qo‘shish</button>':'')+nav(1,3)+'</div>';
 if(tab===3)h='<div class="sec"><h3>Dizayn</h3><p class="hint">Tayyor fonni tanlang yoki o‘zingiz va turmush o‘rtog‘ingiz rasmini galereyadan qo‘ying.</p><div class="themes" id="ths">'+
  Object.keys(A.T).map(k=>'<button data-th="'+k+'" class="'+(D.th===k?"on":"")+'" style="background-image:url(\''+A.url(k)+'\')"><span>'+A.T[k].n+'</span></button>').join("")+
  (PHOTO?'<button class="on" style="background-image:url(\''+PHOTO+'\')" data-ph="1"><span>Sizning rasmingiz ✓</span></button>':'')+
  '<label class="up"><big>＋</big>Galereyadan rasm<input type="file" id="file" accept="image/*" hidden></label></div>'+
  (PHOTO?'<div class="note">Rasm faqat bosh sahifa foniga qo‘yiladi, qolgan joylar tanlangan dizayn rangida bo‘ladi. '+(SERVER?'':'Bu saytda rasm havolaga sig‘maydi, shuning uchun mehmonlar havolada tanlangan tayyor fonni ko‘radi. Rasmingiz esa "Ulashish" bo‘limidagi taklifnoma rasmiga (QR kod bilan) qo‘shiladi.')+' <button class="btn ghost sm" id="rmph" style="margin-top:8px">Rasmni olib tashlash</button></div>':'')+
  (PHOTO?'<p class="hint" style="margin-top:8px">Rasm turganda tayyor dizaynni bossangiz, faqat ranglar va pastki bo‘limlar o‘zgaradi.</p>':'')+
  '<label class="f">Harakatli effekt</label><div class="fxs" id="fxs">'+Object.keys(FX).map(k=>'<button data-fx="'+k+'" class="'+(D.fx===k?"on":"")+'">'+FX[k]+'</button>').join("")+'</div>'+nav(2,4)+'</div>';
 if(tab===4)h='<div class="sec share"><h3>Tayyor! Endi ulashing</h3><div id="shr"><p class="hint">Havola tayyorlanmoqda...</p></div>'+nav(3,null)+'</div>';
 $("#sec").innerHTML=h;bindSec();if(tab===4)makeShare();}
function bindSec(){const s=$("#sec");
 s.oninput=e=>{const t=e.target;if(t.dataset.k){D[t.dataset.k]=t.value;if(t.dataset.k==="mp"){const er=$("#mperr");er.textContent=t.value&&!okMap(t.value)?"Bu xarita havolasi emas. Yandex, Google yoki 2GIS xarita havolasini qo‘ying.":"";}}
  if(t.dataset.pr){D.pr[+t.dataset.pr][+t.dataset.c]=t.value;}save();preview();};
 s.onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.go!=null){tab=+b.dataset.go;sec();$("#yarat").scrollIntoView({behavior:"smooth"});return;}
  if(b.dataset.ty){D.ty=b.dataset.ty;save();sec();preview();}
  if(b.dataset.th){D.th=b.dataset.th;save();sec();preview();}
  if(b.dataset.fx){D.fx=b.dataset.fx;save();sec();preview();}
  if(b.dataset.del!=null){D.pr.splice(+b.dataset.del,1);save();sec();preview();}
  if(b.id==="addpr"){(D.pr=D.pr||[]).push(["",""]);save();sec();}
  if(b.id==="rmph"){setPhoto(null);sec();preview();}};
 const file=$("#file");if(file)file.onchange=async()=>{const fl=file.files[0];if(!fl)return;if(!/^image\//.test(fl.type)){toast("Rasm faylini tanlang");return;}
  try{const url=await shrink(fl,SERVER?1600:1080,.82);setPhoto(url);D.th=D.th||"oltin";save();sec();preview();toast("Rasm qo‘yildi");}catch(e){toast("Rasmni ochib bo‘lmadi");}};}
function setPhoto(u){PHOTO=u;try{u?localStorage.setItem("tk_photo",u):localStorage.removeItem("tk_photo");}catch(e){toast("Rasm juda katta, faqat shu oynada saqlanadi");}lastLink="";}
function shrink(file,max,q){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const sc=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement("canvas");
 c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL("image/jpeg",q));};img.onerror=rej;img.src=u;});}
let pvT;function preview(){clearTimeout(pvT);pvT=setTimeout(()=>{const pv=$("#pv");if(!pv)return;const st=pv.scrollTop;const d=clean(D);pv.innerHTML=invHTML(d,{preview:true,photo:PHOTO});pv.scrollTop=st;bindInv(pv.querySelector(".inv"),d,{preview:true});lastLink="";},120);}
function check(){const d=clean(D);if(!d.k||!d.m){tab=0;sec();toast("Kuyov va kelin ismini yozing");return null;}if(!d.d){tab=0;sec();toast("To‘y sanasini tanlang");return null;}return d;}
async function getLink(){const d=check();if(!d)return null;if(lastLink)return lastLink;
 if(SERVER){try{const r=await fetch("api/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data:d,photo:PHOTO||"",key:lastKey||undefined})});const j=await r.json();
  if(j.ok){lastKey=j.key;lastLink=baseUrl()+"t/"+j.id;return lastLink;}toast(j.error||"Saqlab bo‘lmadi");return null;}catch(e){toast("Server bilan aloqa yo‘q");return null;}}
 lastLink=baseUrl()+"#t="+await encode(d);return lastLink;}
async function openFull(){const l=await getLink();if(l)window.open(l,"_blank");}
async function makeShare(){const l=await getLink(),box=$("#shr");if(!box)return;if(!l){box.innerHTML='<p class="hint">Avval ismlar va sanani kiriting.</p>';return;}const d=clean(D);
 const msg=d.k+" va "+d.m+" "+TYPES[d.ty].e+"ga taklif qilamiz! 💍";let q="";try{const qr=qrcode(0,"M");qr.addData(l);qr.make();q=qr.createSvgTag({cellSize:4,margin:2,scalable:true});}catch(e){}
 box.innerHTML='<label class="f">Taklifnoma havolasi</label><div class="linkbox"><input class="inp" id="lnk" readonly value="'+esc(l)+'"><button class="btn sm" id="cp">Nusxalash</button></div>'+
  '<div class="sharebtns"><a class="btn" href="https://t.me/share/url?url='+encodeURIComponent(l)+'&text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">Telegram</a><a class="btn ghost" href="https://wa.me/?text='+encodeURIComponent(msg+" "+l)+'" target="_blank" rel="noopener">WhatsApp</a>'+
  (navigator.share?'<button class="btn ghost" id="nsh">Boshqa ilova</button>':'')+'<button class="btn gold" id="card">🖼 Rasm (QR bilan)</button></div>'+
  '<div class="qrbox">'+q+'<div><b>QR kod</b><p class="hint" style="margin:0">Taklifnoma rasmida ham shu QR kod bo‘ladi: mehmon skanerlasa, taklifnoma ochiladi.</p></div></div>'+
  (PHOTO&&!SERVER?'<div class="note">Rasmingiz havolaga kirmaydi: havolani ochgan mehmon "'+esc(A.T[d.th].n)+'" fonini ko‘radi. Rasmingiz bilan chiqishi uchun "Rasm (QR bilan)" tugmasidagi rasmni yuboring.</div>':'')+
  '<div class="guests"><label class="f">Har bir mehmonga ismi bilan havola (ixtiyoriy)</label><textarea class="inp" id="gl" placeholder="Har qatorga bitta ism: Aziz aka, Malika opa..." rows="3"></textarea><div id="gout"></div></div>'+
  '<div class="note">Havolani o‘zgartirsangiz, yangi havola chiqadi. Avval yuborilgan havola eski ma’lumot bilan qoladi.</div>';
 $("#cp").onclick=()=>copy(l);if($("#nsh"))$("#nsh").onclick=()=>navigator.share({title:msg,text:msg,url:l}).catch(()=>{});$("#card").onclick=()=>card(d,l);
 $("#gl").oninput=()=>{const names=$("#gl").value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,200);
  $("#gout").innerHTML=names.map(n=>{const gl=l+(l.includes("#")?"&":"#")+"g="+encodeURIComponent(n.slice(0,40));return '<div class="g"><span>'+esc(n)+'</span><button class="btn ghost sm" data-cp="'+esc(gl)+'">Nusxalash</button><a class="btn sm" href="https://t.me/share/url?url='+encodeURIComponent(gl)+'&text='+encodeURIComponent("Hurmatli "+n+"! "+msg)+'" target="_blank" rel="noopener">Telegram</a></div>';}).join("");};
 $("#gout").onclick=e=>{const b=e.target.closest("[data-cp]");if(b)copy(b.dataset.cp);};}
function copy(t){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Nusxalandi")).catch(()=>{const i=document.createElement("textarea");i.value=t;document.body.append(i);i.select();try{document.execCommand("copy");toast("Nusxalandi");}catch(e){}i.remove();});}
/* ---------- taklifnoma rasmi (1080x1350, QR bilan) ---------- */
function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src;});}
async function card(d,link){const c=$("#cv"),x=c.getContext("2d"),W=1080,H=1350,th=A.T[d.th],p=dateParts(d),ty=TYPES[d.ty];
 try{await document.fonts.load('120px "Great Vibes"');await document.fonts.load('600 50px "Cormorant Garamond"');}catch(e){}
 const bg=await loadImg(PHOTO||A.url(d.th));const sc=Math.max(W/bg.width,H/bg.height);x.drawImage(bg,(W-bg.width*sc)/2,(H-bg.height*sc)/2,bg.width*sc,bg.height*sc);
 const light=!PHOTO&&!th.dark,ink=light?th.ink:"#fff",ac=light?th.ac:"#f1d9a0";
 if(PHOTO){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(0,0,0,.25)");g.addColorStop(.55,"rgba(0,0,0,.5)");g.addColorStop(1,"rgba(0,0,0,.78)");x.fillStyle=g;x.fillRect(0,0,W,H);}
 x.textAlign="center";x.fillStyle=ink;x.font='600 34px Montserrat, sans-serif';x.letterSpacing="10px";x.fillText(ty.k.toUpperCase(),W/2,250);x.letterSpacing="0px";
 x.fillStyle=ac;x.font='150px "Great Vibes", cursive';x.fillText(d.k,W/2,430);x.font='80px "Great Vibes", cursive';x.fillText("&",W/2,525);x.font='150px "Great Vibes", cursive';x.fillText(d.m,W/2,660);
 x.fillStyle=ink;x.font='600 56px "Cormorant Garamond", serif';if(p){x.fillText(p.wd+", "+p.day+"-"+p.mon+" "+p.year,W/2,780);x.fillText("soat "+p.hm,W/2,850);}
 x.font='500 40px "Cormorant Garamond", serif';if(d.ja)x.fillText(d.ja,W/2,930);
 const qr=qrcode(0,"M");qr.addData(link);qr.make();const n=qr.getModuleCount(),qs=250,cs=qs/n,qx=W/2-qs/2,qy=1010;
 x.fillStyle="#fff";roundRect(x,qx-22,qy-22,qs+44,qs+44,24);x.fill();x.fillStyle="#111";for(let r=0;r<n;r++)for(let cc=0;cc<n;cc++)if(qr.isDark(r,cc))x.fillRect(qx+cc*cs,qy+r*cs,Math.ceil(cs),Math.ceil(cs));
 x.fillStyle=ink;x.font='500 28px Montserrat, sans-serif';x.fillText("Taklifnomani ochish uchun skanerlang",W/2,qy+qs+70);
 const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.92)),fn="taklifnoma-"+(d.k+"-"+d.m).replace(/[^A-Za-z0-9]+/g,"-").toLowerCase()+".jpg";
 const fileObj=new File([blob],fn,{type:"image/jpeg"});
 if(navigator.canShare&&navigator.canShare({files:[fileObj]})){try{await navigator.share({files:[fileObj],text:d.k+" va "+d.m+" "+ty.e+"ga taklif: "+link});return;}catch(e){if(e.name==="AbortError")return;}}
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();a.remove();toast("Rasm yuklab olindi");}
function roundRect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}

/* ---------- boshlash ---------- */
async function start(){const hp=hashParams(),guest=hp.g?decodeURIComponent(hp.g).slice(0,40):"";
 const m=location.pathname.match(/\/t\/([a-z0-9]{6,16})\/?$/);
 if(m){try{const r=await fetch(baseUrl()+"api/get?id="+m[1]);const j=await r.json();if(!j.ok)throw 0;return showInvite(j.data,j.photo||null,guest);}catch(e){app.innerHTML='<div style="padding:60px 20px;text-align:center">Taklifnoma topilmadi. <a href="'+esc(baseUrl())+'">Yangi yaratish</a></div>';return;}}
 if(hp.t){try{return showInvite(await decode(hp.t),null,guest);}catch(e){app.innerHTML='<div style="padding:60px 20px;text-align:center">Havola buzilgan. To‘liq nusxalanganini tekshiring.<br><br><a class="btn" href="'+esc(baseUrl())+'">Yangi taklifnoma yaratish</a></div>';return;}}
 await ping();builder();}
window.addEventListener("hashchange",()=>{if(/^#t=/.test(location.hash)||(!location.hash&&document.querySelector(".inv.full")))location.reload();});
start();
})();
