/* Tayyor fonlar: hammasi SVG bilan chizilgan (rasm fayli kerak emas) */
"use strict";
window.ART=(function(){
const r=(a,b,s)=>{s.v=(s.v*16807)%2147483647;return a+(b-a)*((s.v-1)/2147483646);};
function branch(x,y,ang,len,col,leaf,seed,flower){const s={v:seed};let out="";const rad=ang*Math.PI/180;
 const ex=x+Math.cos(rad)*len,ey=y+Math.sin(rad)*len,cx=x+Math.cos(rad+0.5)*len*.55,cy=y+Math.sin(rad+0.5)*len*.55;
 out+='<path d="M'+x.toFixed(1)+' '+y.toFixed(1)+'Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1)+'" stroke="'+col+'" stroke-width="1.6" fill="none"/>';
 for(let i=1;i<=7;i++){const t=i/8,px=(1-t)*(1-t)*x+2*(1-t)*t*cx+t*t*ex,py=(1-t)*(1-t)*y+2*(1-t)*t*cy+t*t*ey;
  for(const side of [-1,1]){const a=ang+side*(50+r(-10,10,s))+t*20,l=r(9,15,s)*(1-t*.4);
   out+='<ellipse cx="'+(px+Math.cos(a*Math.PI/180)*l*.6).toFixed(1)+'" cy="'+(py+Math.sin(a*Math.PI/180)*l*.6).toFixed(1)+'" rx="'+l.toFixed(1)+'" ry="'+(l*.38).toFixed(1)+'" transform="rotate('+a.toFixed(0)+' '+(px+Math.cos(a*Math.PI/180)*l*.6).toFixed(1)+' '+(py+Math.sin(a*Math.PI/180)*l*.6).toFixed(1)+')" fill="'+leaf+'"/>';}}
 if(flower){out+=rose(ex,ey,flower[0],flower[1],flower[2]);}
 return out;}
function rose(x,y,s,c1,c2){let o='<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')">';for(let i=0;i<8;i++){const a=i*45;o+='<ellipse cx="0" cy="'+(-s*.55).toFixed(1)+'" rx="'+(s*.42).toFixed(1)+'" ry="'+(s*.62).toFixed(1)+'" fill="'+c1+'" transform="rotate('+a+')" opacity=".9"/>';}
 for(let i=0;i<6;i++){const a=i*60+20;o+='<ellipse cx="0" cy="'+(-s*.3).toFixed(1)+'" rx="'+(s*.3).toFixed(1)+'" ry="'+(s*.42).toFixed(1)+'" fill="'+c2+'" transform="rotate('+a+')"/>';}
 return o+'<circle r="'+(s*.2).toFixed(1)+'" fill="'+c1+'"/></g>';}
function corner(col,leaf,fl,sd){return branch(-5,-5,38,175,col,leaf,sd,fl)+branch(-5,-5,62,150,col,leaf,sd+2,fl&&[fl[0]*.8,fl[1],fl[2]])+branch(-5,-5,82,120,col,leaf,sd+4)+branch(-5,-5,14,140,col,leaf,sd+6,fl&&[fl[0]*.7,fl[1],fl[2]])+branch(40,30,50,90,col,leaf,sd+8)+(fl?rose(70,60,fl[0]*1.25,fl[1],fl[2]):"");}
function corners(col,leaf,fl){return '<g transform="scale(1.35)">'+corner(col,leaf,fl,7)+'</g><g transform="translate(400 800) rotate(180) scale(1.35)">'+corner(col,leaf,fl,17)+'</g>';}
function stars(n,seed,col){const s={v:seed};let o="";for(let i=0;i<n;i++){const x=r(0,400,s),y=r(0,560,s),rr=r(.4,1.8,s);o+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+rr.toFixed(2)+'" fill="'+col+'" opacity="'+r(.35,1,s).toFixed(2)+'"/>';}return o;}
function lantern(x,len,sc,col){return '<g transform="translate('+x+' 0)"><line x1="0" y1="0" x2="0" y2="'+len+'" stroke="'+col+'" stroke-width="1"/><g transform="translate(0 '+len+') scale('+sc+')">'+
 '<circle cy="24" r="34" fill="url(#glow)"/><path d="M-10 0h20l4 6h-28z" fill="'+col+'"/><path d="M-14 6h28c4 14 4 26 0 38h-28c-4-12-4-24 0-38z" fill="#f6c76b" stroke="'+col+'" stroke-width="2"/>'+
 '<path d="M0 6v38M-8 7c-3 12-3 24 0 36M8 7c3 12 3 24 0 36" stroke="'+col+'" stroke-width="1.4" fill="none"/><path d="M-10 44h20l-4 6h-12z" fill="'+col+'"/><line x1="0" y1="50" x2="0" y2="60" stroke="'+col+'" stroke-width="2"/></g></g>';}
function star8(cx,cy,R,col,w){const a=R,b=R*.707;return '<g fill="none" stroke="'+col+'" stroke-width="'+w+'"><rect x="'+(cx-b)+'" y="'+(cy-b)+'" width="'+(2*b)+'" height="'+(2*b)+'"/><rect x="'+(cx-b)+'" y="'+(cy-b)+'" width="'+(2*b)+'" height="'+(2*b)+'" transform="rotate(45 '+cx+' '+cy+')"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(a*.32)+'"/></g>';}
const GRAIN='<filter id="gr"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .07 0"/></filter>';
const grain='<rect width="400" height="800" filter="url(#gr)"/>';
function medallion(cx,cy,R,c1,c2,c3){let o='<g transform="translate('+cx+' '+cy+')">';
 for(let i=0;i<16;i++)o+='<ellipse cx="0" cy="'+(-R*.78)+'" rx="'+(R*.16)+'" ry="'+(R*.3)+'" fill="'+c2+'" transform="rotate('+(i*22.5)+')"/>';
 o+='<circle r="'+(R*.62)+'" fill="'+c1+'"/>';for(let i=0;i<8;i++)o+='<ellipse cx="0" cy="'+(-R*.38)+'" rx="'+(R*.13)+'" ry="'+(R*.22)+'" fill="'+c3+'" transform="rotate('+(i*45+22.5)+')"/>';
 o+='<circle r="'+(R*.26)+'" fill="'+c2+'"/><circle r="'+(R*.12)+'" fill="'+c3+'"/>';for(let i=0;i<16;i++)o+='<circle cx="0" cy="'+(-R*.98)+'" r="'+(R*.04)+'" fill="'+c1+'" transform="rotate('+(i*22.5+11)+')"/>';return o+'</g>';}
function blossom(x,y,s,c){let o='<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')">';for(let i=0;i<5;i++)o+='<ellipse cx="0" cy="'+(-s*.55)+'" rx="'+(s*.42)+'" ry="'+(s*.55)+'" fill="'+c+'" transform="rotate('+(i*72)+')"/>';return o+'<circle r="'+(s*.22)+'" fill="#f7d36b"/></g>';}
function sakura(x,y,ang,len,seed){const s={v:seed};let o="";const rad=ang*Math.PI/180,ex=x+Math.cos(rad)*len,ey=y+Math.sin(rad)*len,cx=x+Math.cos(rad-.35)*len*.5,cy=y+Math.sin(rad-.35)*len*.5;
 o+='<path d="M'+x+' '+y+'Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1)+'" stroke="#6b4a3a" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
 for(let i=0;i<24;i++){const t=r(.1,1,s),px=(1-t)*(1-t)*x+2*(1-t)*t*cx+t*t*ex+r(-20,20,s),py=(1-t)*(1-t)*y+2*(1-t)*t*cy+t*t*ey+r(-20,20,s);o+=blossom(px,py,r(8,15,s),i%3?"#f4b3c4":"#fbd6e0");}return o;}
function cloud(x,y,s,c){return '<g transform="translate('+x+' '+y+') scale('+s+')" fill="'+c+'"><ellipse cx="0" cy="0" rx="40" ry="18"/><circle cx="-18" cy="-10" r="16"/><circle cx="10" cy="-16" r="20"/><circle cx="30" cy="-4" r="13"/></g>';}
function balloon(x,y,s,c){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 34c-2 14 4 24-2 40" stroke="#8a7f75" stroke-width="1" fill="none"/><ellipse cx="0" cy="0" rx="20" ry="25" fill="'+c+'"/><ellipse cx="-7" cy="-9" rx="5" ry="8" fill="#fff" opacity=".35"/><path d="M-4 24l4 6 4-6z" fill="'+c+'"/></g>';}
function confetti(n,seed){const s={v:seed},cs=["#f2b84b","#e8677d","#5bb6c9","#8bc47a","#a78bd9"];let o="";for(let i=0;i<n;i++){const x=r(0,400,s),y=r(0,800,s),c=cs[Math.floor(r(0,5,s))];
 o+=(i%3?'<rect x="'+x.toFixed(0)+'" y="'+y.toFixed(0)+'" width="7" height="3" fill="'+c+'" transform="rotate('+r(0,180,s).toFixed(0)+' '+x.toFixed(0)+' '+y.toFixed(0)+')"/>':'<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="2.5" fill="'+c+'"/>');}return o;}
const wrap=(defs,body,bg)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice"><defs>'+defs+'</defs><rect width="400" height="800" fill="'+bg+'"/>'+body+'</svg>';
const T={
 oltin:{n:"Oltin bog‘",bg:"#fbf6ec",ink:"#3b2f22",mut:"#7d6e5c",ac:"#b8893b",ac2:"#e7cf9b",card:"#fffdf8",dark:false,fx:"sparkle",
  svg:()=>wrap('<radialGradient id="g" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f1e4c8"/></radialGradient>'+GRAIN,
   '<rect width="400" height="800" fill="url(#g)"/>'+corners("#b8893b","#cfae6b",[13,"#f3dcb0","#e2b86a"])+'<rect x="18" y="18" width="364" height="764" rx="6" fill="none" stroke="#c9a45c" stroke-width="1.2"/><rect x="26" y="26" width="348" height="748" rx="4" fill="none" stroke="#c9a45c" stroke-width=".6"/>'+grain,"#fbf6ec")},
 tun:{n:"Tungi osmon",bg:"#0e1a33",ink:"#f4ead6",mut:"#c9bfa9",ac:"#e3c27a",ac2:"#8a6d2f",card:"rgba(255,255,255,.06)",dark:true,fx:"stars",
  svg:()=>wrap('<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060d22"/><stop offset=".6" stop-color="#13244a"/><stop offset="1" stop-color="#2a2348"/></linearGradient><radialGradient id="glow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>',
   '<rect width="400" height="800" fill="url(#g)"/>'+stars(140,5,"#fff")+'<circle cx="325" cy="118" r="34" fill="#f3d98c"/><circle cx="341" cy="106" r="30" fill="#08112a"/>'+lantern(60,90,1,"#c9a24d")+lantern(120,150,.8,"#c9a24d")+lantern(285,120,.9,"#c9a24d")+lantern(350,60,.7,"#c9a24d")+
   '<path d="M0 800V700c40-10 70-60 110-60s60 40 90 40 50-50 90-50 70 50 110 60v110z" fill="#0a1328"/><path d="M180 640c0-30 20-50 20-50s20 20 20 50z M195 590v-14" stroke="#0a1328" stroke-width="3" fill="#0a1328"/>',"#0e1a33")},
 atirgul:{n:"Atirgul",bg:"#fbeeee",ink:"#4a2b33",mut:"#8b6870",ac:"#c46a7c",ac2:"#efc3cb",card:"#fffafa",dark:false,fx:"petals",
  svg:()=>wrap('<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff5f3"/><stop offset="1" stop-color="#f6dde0"/></linearGradient>',
   '<rect width="400" height="800" fill="url(#g)"/><g filter="url(#b)" opacity=".7"><circle cx="40" cy="60" r="90" fill="#f2b8c2"/><circle cx="380" cy="160" r="80" fill="#f7d3c4"/><circle cx="360" cy="760" r="110" fill="#efb0bd"/><circle cx="20" cy="700" r="70" fill="#f7d9cf"/></g>'+
   corners("#9a6a4a","#a9bf9a",[15,"#e899a8","#d9748a"]),"#fbeeee")},
 zumrad:{n:"Zumrad naqsh",bg:"#0f3b33",ink:"#f6efe1",mut:"#cfc4ad",ac:"#d9b56a",ac2:"#6a5320",card:"rgba(255,255,255,.07)",dark:true,fx:"sparkle",
  svg:()=>wrap('<pattern id="p" width="80" height="80" patternUnits="userSpaceOnUse">'+star8(40,40,26,"#d9b56a",1.1)+star8(0,0,26,"#d9b56a",1.1)+star8(80,0,26,"#d9b56a",1.1)+star8(0,80,26,"#d9b56a",1.1)+star8(80,80,26,"#d9b56a",1.1)+'</pattern><radialGradient id="v" cx="50%" cy="45%" r="65%"><stop offset="0" stop-color="#0f3b33" stop-opacity=".92"/><stop offset=".55" stop-color="#0f3b33" stop-opacity=".55"/><stop offset="1" stop-color="#0f3b33" stop-opacity="0"/></radialGradient>',
   '<rect width="400" height="800" fill="#0f3b33"/><rect width="400" height="800" fill="url(#p)" opacity=".45"/><rect width="400" height="800" fill="url(#v)"/><rect x="16" y="16" width="368" height="768" rx="8" fill="none" stroke="#d9b56a" stroke-width="1.3"/>',"#0f3b33")},
 samarqand:{n:"Samarqand",bg:"#12396b",ink:"#f3f0e8",mut:"#c8d3e6",ac:"#f0c869",ac2:"#2aa6b8",card:"rgba(255,255,255,.08)",dark:true,fx:"sparkle",
  svg:()=>wrap('<pattern id="p" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#12396b"/><path d="M30 4l8 18 18 8-18 8-8 18-8-18-18-8 18-8z" fill="#2aa6b8" opacity=".55"/><circle cx="30" cy="30" r="5" fill="#f0c869"/><path d="M0 0l10 10M60 0l-10 10M0 60l10-10M60 60l-10-10" stroke="#f0c869" stroke-width="1.2" opacity=".7"/></pattern><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12396b" stop-opacity=".2"/><stop offset=".35" stop-color="#12396b" stop-opacity=".9"/><stop offset=".7" stop-color="#12396b" stop-opacity=".9"/><stop offset="1" stop-color="#12396b" stop-opacity=".3"/></linearGradient>',
   '<rect width="400" height="800" fill="url(#p)"/><rect width="400" height="800" fill="url(#f)"/><path d="M110 800V560a90 90 0 0 1 180 0v240" fill="none" stroke="#f0c869" stroke-width="2"/><path d="M130 800V566a70 70 0 0 1 140 0v234" fill="none" stroke="#2aa6b8" stroke-width="1.2"/>',"#12396b")},
 suzani:{n:"Suzani",bg:"#f7efe2",ink:"#3d1f1a",mut:"#7c5a4e",ac:"#a8323a",ac2:"#e3b65c",card:"#fffaf2",dark:false,fx:"petals",
  svg:()=>wrap(GRAIN,'<rect width="400" height="800" fill="#f7efe2"/>'+medallion(45,45,105,"#a8323a","#e3b65c","#2f5d50")+medallion(355,755,115,"#a8323a","#e3b65c","#2f5d50")+medallion(345,70,44,"#2f5d50","#e3b65c","#a8323a")+medallion(55,730,48,"#2f5d50","#e3b65c","#a8323a")+medallion(170,40,26,"#e3b65c","#a8323a","#2f5d50")+medallion(230,760,28,"#e3b65c","#a8323a","#2f5d50")+
   '<rect x="20" y="20" width="360" height="760" rx="10" fill="none" stroke="#a8323a" stroke-width="1.4" stroke-dasharray="2 5"/>'+grain,"#f7efe2")},
 bahor:{n:"Bahor",bg:"#eef6fb",ink:"#2d3a46",mut:"#6b7a86",ac:"#c75b7a",ac2:"#f6c1cf",card:"#ffffff",dark:false,fx:"petals",
  svg:()=>wrap('<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff0fb"/><stop offset="1" stop-color="#fbeef3"/></linearGradient>'+GRAIN,'<rect width="400" height="800" fill="url(#g)"/>'+sakura(-10,30,28,300,41)+sakura(-10,90,8,170,53)+sakura(410,740,205,280,43)+sakura(410,640,185,150,59)+sakura(410,120,165,130,47)+grain,"#eef6fb")},
 shahzoda:{n:"Shahzoda",bg:"#eaf4ff",ink:"#1f3557",mut:"#5d7393",ac:"#2f6db5",ac2:"#f3c74f",card:"#ffffff",dark:false,fx:"sparkle",
  svg:()=>wrap('<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0ff"/><stop offset=".6" stop-color="#eaf4ff"/><stop offset="1" stop-color="#fff8e6"/></linearGradient>'+GRAIN,
   '<rect width="400" height="800" fill="url(#g)"/>'+cloud(70,120,1.2,"#fff")+cloud(320,70,.9,"#fff")+cloud(340,700,1.3,"#fff")+cloud(60,740,1,"#fff")+balloon(60,230,1,"#2f6db5")+balloon(340,240,1.1,"#f3c74f")+balloon(300,180,.8,"#5bb6c9")+
   '<g fill="#f3c74f">'+[[40,60],[200,40],[370,140],[30,420],[380,460],[200,760]].map(a=>'<path transform="translate('+a[0]+' '+a[1]+') scale(.8)" d="M0-10l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>').join("")+'</g>'+
   '<g transform="translate(200 185) scale(1.15)"><path d="M-34 0l-8-30 22 14 20-26 20 26 22-14-8 30z" fill="#f3c74f" stroke="#c9952a" stroke-width="2"/><rect x="-36" y="0" width="72" height="9" rx="2" fill="#c9952a"/><circle cy="-36" r="4" fill="#e8677d"/></g>'+grain,"#eaf4ff")},
 bayram:{n:"Bayram",bg:"#fff6ec",ink:"#3a2a22",mut:"#7e6a5e",ac:"#e0662f",ac2:"#f2b84b",card:"#ffffff",dark:false,fx:"sparkle",
  svg:()=>wrap(GRAIN,'<rect width="400" height="800" fill="#fff6ec"/>'+confetti(120,9)+balloon(50,110,1.2,"#e8677d")+balloon(95,80,1,"#f2b84b")+balloon(350,120,1.25,"#5bb6c9")+balloon(310,90,.9,"#a78bd9")+
   '<path d="M0 30Q100 70 200 30T400 30" stroke="#e0662f" stroke-width="1.5" fill="none"/>'+[20,60,100,140,180,220,260,300,340,380].map((x,i)=>'<path d="M'+x+' '+(38+Math.sin(i)*6).toFixed(0)+'l10 0-5 16z" fill="'+["#e8677d","#f2b84b","#5bb6c9","#8bc47a"][i%4]+'"/>').join("")+grain,"#fff6ec")},
 oq:{n:"Oq minimal",bg:"#ffffff",ink:"#26231f",mut:"#7a746b",ac:"#a88a5a",ac2:"#e9dfcf",card:"#fbfaf7",dark:false,fx:"none",
  svg:()=>wrap('','<rect width="400" height="800" fill="#fff"/><rect x="22" y="22" width="356" height="756" fill="none" stroke="#a88a5a" stroke-width=".8"/><g transform="translate(200 120)">'+branch(0,0,-15,85,"#a88a5a","#c9b48e",31)+'<g transform="scale(-1 1)">'+branch(0,0,-15,85,"#a88a5a","#c9b48e",37)+'</g></g>',"#fff")}
};
const cache={};
function url(id){if(!T[id])id="oltin";if(!cache[id])cache[id]="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(T[id].svg());return cache[id];}
return {T,url};
})();
