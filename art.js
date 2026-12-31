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
const wrap=(defs,body,bg)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice"><defs>'+defs+'</defs><rect width="400" height="800" fill="'+bg+'"/>'+body+'</svg>';
const T={
 oltin:{n:"Oltin bog‘",bg:"#fbf6ec",ink:"#3b2f22",mut:"#7d6e5c",ac:"#b8893b",ac2:"#e7cf9b",card:"#fffdf8",dark:false,fx:"sparkle",
  svg:()=>wrap('<radialGradient id="g" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f1e4c8"/></radialGradient>',
   '<rect width="400" height="800" fill="url(#g)"/>'+corners("#b8893b","#cfae6b",[13,"#f3dcb0","#e2b86a"])+'<rect x="18" y="18" width="364" height="764" rx="6" fill="none" stroke="#c9a45c" stroke-width="1.2"/><rect x="26" y="26" width="348" height="748" rx="4" fill="none" stroke="#c9a45c" stroke-width=".6"/>',"#fbf6ec")},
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
 oq:{n:"Oq minimal",bg:"#ffffff",ink:"#26231f",mut:"#7a746b",ac:"#a88a5a",ac2:"#e9dfcf",card:"#fbfaf7",dark:false,fx:"none",
  svg:()=>wrap('','<rect width="400" height="800" fill="#fff"/><rect x="22" y="22" width="356" height="756" fill="none" stroke="#a88a5a" stroke-width=".8"/><g transform="translate(200 120)">'+branch(0,0,-15,85,"#a88a5a","#c9b48e",31)+'<g transform="scale(-1 1)">'+branch(0,0,-15,85,"#a88a5a","#c9b48e",37)+'</g></g>',"#fff")}
};
const cache={};
function url(id){if(!T[id])id="oltin";if(!cache[id])cache[id]="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(T[id].svg());return cache[id];}
return {T,url};
})();
