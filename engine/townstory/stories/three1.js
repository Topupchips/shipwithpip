/* LEARNING story: times three. Everything is sold in threes. Old Gus eats one apple a day but buys three, and leaves one at my door and one at the girl next door. 1 + 1 + 1 = 3, 4 x 3 = 12. Ends on 3 x 7 = ? */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,SK=P.d;
const Yl='#ffd928',Bl='#7fd4ff',Wh='#ffffff',Gr='#8dffb0',Rd='#ff8a7a',W=0xeceef4;
L.add('gus',{skin:0xe0a77c,shirt:0x8a5fb0,pants:0x5a4a3a,hair:W,sf:'gl'});{const g=X.grp(P.gus.u.hd);g.position.set(0,.14,.36);box(g,.6,.18,.15,W,0,-.02,0,.07)}
L.add('dad',{skin:0xffcb9c,shirt:0x3a9a8a,pants:0x3b4a7a,hair:0x5a3a22});
L.add('nina',{skin:0x9a6543,shirt:0xffb02e,pants:0x6a3fa0,hair:0x2a1f1c,long:1});
const G=P.gus,DAD=P.dad,NI=P.nina;
const at=(g,x,y,z,ry=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,0);g.scale.setScalar(Math.max(.01,s))};
const pop=(U,t)=>U<t?0:spring(U-t,15,9);
/* apples and bags */
const AP=[...Array(24)].map(()=>{const g=L.G();sph(g,.2,0xe8483c,0,.2,0);box(g,.04,.12,.04,0x6b4a35,0,.43,0);box(g,.12,.05,.08,0x4fc255,.07,.43,0,.02);return g});
const ap=(i,x,y,z,s=1)=>{if(s<.03)return;at(AP[i],x,y,z,0,s)};
const BG=[...Array(7)].map(()=>{const g=L.G();box(g,.72,.55,.45,0xd9a868,0,.28,0,.04);box(g,.74,.06,.47,0xa8753e,0,.56,0);return g});
/* bag b at x, with three apples on top, apples start at index a */
const bag3=(b,a,x,y,z,s=1,k=1)=>{if(k<.03)return;at(BG[b],x,y,z,0,s*k);[-.22,0,.22].forEach((d,j)=>ap(a+j,x+d*s*k,y+.58*s*k,z,.95*s*k))};
/* market stall */
const shop=L.G();box(shop,3.6,1.1,.9,0xb9774a,0,.55,-.2,.05);box(shop,3.8,.12,1.0,0x8a5432,0,1.12,-.2,.03);for(const x of[-1.8,1.8])box(shop,.14,3.2,.14,0xffffff,x,1.6,-.9,.02);box(shop,4.1,.2,1.6,0xe8483c,0,3.25,-.6,.05);
const sg=L.sign('ONLY IN 3s',2.4,.6,'#ffc629','#8a3a10',shop,110);sg.position.set(0,3.75,-.6);const shopB=()=>{shop.visible=true;sg.visible=false};const shopS=()=>{shop.visible=true;sg.visible=true};
const CT=1.18;
/* shoes */
const SH=[...Array(3)].map(()=>{const g=L.G();box(g,.32,.2,.55,0xe8483c,0,.12,0,.06);box(g,.34,.06,.58,0xffffff,0,.03,0);box(g,.22,.06,.2,0xffffff,0,.24,-.05);return g});
/* homes */
const home=L.rm(0xffe3b8,0xc98a55,0xffffff);box(home,1.9,1.5,.1,0xffffff,1.6,3.0,-3.3);box(home,1.65,1.25,.14,0x9fdcff,1.6,3.0,-3.3);
const tbl=L.G();box(tbl,2.6,.12,1.2,0xb9774a,0,1.05,0,.03);for(const x of[-1.15,1.15])for(const z of[-.45,.45])box(tbl,.12,1.0,.12,0x8a5432,x,.5,z);
const stool=L.G();cyl(stool,.35,.35,.1,0x4fa3ff,0,.85,0);cyl(stool,.06,.06,.8,0x4a5068,0,.42,0);
const plate=L.G();cyl(plate,.32,.28,.05,0xffffff,0,.03,0);
const sit=(p,x,z,o)=>{put(p,x,z+.05,{...o,y:.22});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const gusTable=(o={})=>{L.indoor();home.visible=true;at(tbl,0,0,0);at(stool,0,0,-1.0);sit(G,0,-1.0,{f:'flat',p:'idle',...o});G.u.RA.rotation.x=G.u.LA.rotation.x=-1.0;at(plate,0,1.11,.15)};
/* two front doors on my street */
const front=L.G();box(front,8,4.2,.4,0xf2d4a8,0,2.1,-1.9);box(front,8.3,.35,.7,0xc0504a,0,4.3,-1.7,.05);
for(const x of[-1.4,1.6]){box(front,1.35,2.4,.08,0xffffff,x,1.2,-1.68);box(front,1.1,2.2,.1,0x3a2a30,x,1.1,-1.64);box(front,1.5,.15,.7,0xb0b0bc,x,.075,-1.35)}
for(const x of[-3.3,.1,3.3])box(front,.9,.8,.12,0x9fdcff,x,2.7,-1.66);
const DX=[-1.4,1.6];
const street=(k=.75)=>{L.indoor();L.lawn.visible=true;front.visible=true;L.dim(k)};
const night=()=>{L.night(.45,0x243070);L.lamp.position.set(0,3,1.6);L.lamp.intensity=12};
const shopCam=(U,D,x=-.85,lx=-.65)=>{cam(x,2.3,lp(7.2,6.8,sm(U/D)),lx,1.5,-.2);light(0,0,7)};
L.follow('t_end');
return{
t_rule(q,U,D){const se=D-.76,tt=[se-.6,se-.35,se-.1],n=tt.filter(t=>U>t).length;shopS();put(SK,-.2,-1.3,{s:.95,f:n?'smug':'happy',p:'idle'});put(K,-2.1,-.35,{s:.85,ry:.45,f:n>2?'shock':'happy',p:n>2?'gasp':'plead',react:tt[2]});
 tt.forEach((t,j)=>ap(j,.3+j*.5,CT,-.2,1.2*pop(U,t)));say('ONE, PLEASE!',-1.9,2.55,0,.2,.8,tt[0]);shopCam(U,D)},
t_dad(q,U,D){const se=D-.86,tt=[se-.5,se-.25,se],n=tt.filter(t=>U>t).length;L.indoor();home.visible=true;put(DAD,0,-.3,{f:n>2?'flat':'happy',p:n>2?'shrug':'idle',react:tt[2]});
 tt.forEach((t,j)=>{const k=pop(U,t);if(k>.03)at(SH[j],-.7+j*.7,0,.9,.2*(j-1),1.3*k)});cam(0,2.1,lp(6.0,5.4,sm(U/D)),0,1.35,0);light(0,0,6)},
t_one(q,U,D){shopB();put(SK,-.5,-1.3,{s:.95,f:'happy',p:'idle'});bag3(0,0,.85,CT,-.2,1.2,spring(U-.15,14,9));L.board([['1',Yl],['BAG',Wh],['=',Wh],['3',Gr]],spring(U-.4,14,9));put(K,-2.1,-.35,{s:.85,ry:.45,f:'joy',p:'idle'});shopCam(U,D)},
t_two(q,U,D){const t2=.6,tE=D-.76;shopB();put(SK,-1.05,-1.3,{s:.95,f:'happy',p:'idle'});bag3(0,0,.15,CT,-.2,1.1);bag3(1,3,1.2,CT,-.2,1.1,pop(U,t2));
 L.board(U<tE?[['3',Yl],['+',Wh],['3',Bl]]:[['3',Yl],['+',Wh],['3',Bl],['=',Wh],['6',Gr]],1);put(K,-2.1,-.35,{s:.85,ry:.45,f:U>tE?'joy':'happy',p:'idle'});shopCam(U,D,-.6,-.4)},
t_four(q,U,D){const tt=[0,0,.4,.6],tE=D-.86;shopB();
 [-1.25,-.42,.42,1.25].forEach((x,b)=>bag3(b,b*3,x,CT,-.15,.95,tt[b]?pop(U,tt[b]):1));
 L.board(U<tE?[['4',Yl],['×',Wh],['3',Bl]]:[['4',Yl],['×',Wh],['3',Bl],['=',Wh],['12',Gr]],1);cam(0,2.3,lp(7.4,7.0,sm(U/D)),0,1.5,-.2);light(0,0,7)},
t_bo(q,U,D){gusTable({f:'flat',nod:.1});cam(lp(.4,0,sm(U/D)),2.0,lp(5.6,4.9,sm(U/D)),0,1.6,-.4);light(0,0,6)},
t_need(q,U,D){gusTable({f:'happy',nod:.15});ap(0,0,1.15,.15,1.1);L.board([['1',Yl],['APPLE',Wh]],spring(U-.3,14,9));cam(0,2.1,lp(5.2,4.7,sm(U/D)),0,1.5,-.3);light(0,0,6)},
t_buys(q,U,D){const se=D-.66,tt=[se-.4,se-.2,se];shopS();put(SK,-.2,-1.3,{s:.95,f:'joy',p:'idle'});put(G,-2.0,-.35,{s:.95,ry:.45,f:'happy',p:'idle'});
 at(BG[0],.6,CT,-.2,0,1.2);tt.forEach((t,j)=>ap(j,.6+(j-1)*.26,CT+.7,-.2,1.15*pop(U,t)));shopCam(U,D)},
t_where(q,U,D){street(.85);put(K,0,.6,{s:.9,f:'ask',p:'chin',look:sn(U*2.2)>0?1:-1,tilt:sn(U*2.2)*.08});say('?',.9,3.0,.6,.3,1.1);cam(0,2.1,lp(6.0,5.6,sm(U/D)),0,1.75,0);light(0,0,6)},
t_early(q,U,D){night();L.indoor();home.visible=true;const s=U>.4&&U<1.9;put(K,1.0,-1.6,{s:.85,ry:PI-.15,f:'flat',p:s?'up':'idle'});cam(lp(-.3,0,sm(U/D)),2.2,lp(5.6,5.0,sm(U/D)),.6,2.2,-2);light(0,-1,6)},
t_door(q,U,D){street(.62);const m=sm(U/(D*.45)),gx=lp(2.8,.05,m),bend=U>D*.5&&U<D-.4,sh=U>D*.6;put(G,gx,-.55,{ry:m<1?-PI/2:-.6,walk:m<1?5:0,f:'happy',p:'idle',nod:bend?.45:0,lean:bend?.3:0});
 ap(0,DX[0]+.35,.15,-1.05,1.1*pop(U,D-1.25));put(K,DX[0],-1.45,{s:.82,y:.15,f:sh?'shock':'flat',p:sh?'gasp':'idle',react:D*.6});cam(lp(-.9,-1.0,sm(U/D)),2.0,lp(6.2,5.6,sm(U/D)),-.5,1.4,-.8);light(0,-1,7)},
t_next(q,U,D){street(.7);const m=sm(U/(D*.45)),gx=lp(.05,.35,m),bend=U>D*.5&&U<D-.4;put(G,gx,-.55,{ry:m<1?PI/2:.6,walk:m<1?5:0,f:'happy',p:'idle',nod:bend?.45:0,lean:bend?.3:0});
 ap(0,DX[0]+.35,.15,-1.05,1.1);ap(1,DX[1]-.35,.15,-1.05,1.1*pop(U,D-1.25));put(K,DX[0],-1.45,{s:.82,y:.15,f:'shock',p:'idle'});put(NI,DX[1],-1.45,{s:.82,y:.15,f:U>D-1?'shock':'flat',p:'idle'});
 if(U>D-1.4)L.board([['1',Yl],['+',Wh],['1',Bl],['+',Wh],['1',Rd],['=',Wh],['3',Gr]],spring(U-D+1.4,14,9),120);cam(.1,2.2,lp(7.6,7.2,sm(U/D)),.1,1.5,-.8);light(0,-1,8)},
t_never(q,U,D){street(.85);const m=sm(U/D);put(G,lp(.1,.4,m),.4,{ry:.15,f:'joy',p:'idle',walk:0});put(K,DX[0],-1.45,{s:.82,y:.15,f:'joy',p:'wave'});put(NI,DX[1],-1.45,{s:.82,y:.15,f:'joy',p:'wave'});
 ap(0,DX[0]+.35,.15,-1.05,1.1);ap(1,DX[1]-.35,.15,-1.05,1.1);cam(.1,2.2,lp(7.4,6.8,sm(U/D)),.1,1.6,-.6);light(0,-1,8)},
t_end(q,U,D){shopB();put(G,0,-1.4,{s:1.2,y:.4,f:U>D-2.3?'ask':'joy',p:'idle'});const xs=[-1.5,-1.0,-.5,0,.5,1.0,1.5];xs.forEach((x,b)=>bag3(b,b*3,x,CT,-.1,.62,pop(U,.15+b*.12)));
 L.board([['3',Yl],['×',Wh],['7',Bl],['=',Wh],['?',Gr]],spring(U-.5,14,9));cam(0,2.3,lp(7.2,6.9,sm(U/D)),0,1.6,-.2);light(0,0,7)},
}}
