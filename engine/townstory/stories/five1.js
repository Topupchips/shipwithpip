/* LEARNING story: counting by fives. Every coin says 5. Grandpa secretly slips one of his coins into the kid's jar so the kid can buy his birthday hat. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,put,cam,light,sm,lp,sn,spring,textTex}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor,SK=P.d;
const Yl='#ffd928',Bl='#7fd4ff',Wh='#ffffff',Gr='#8dffb0',W=0xeceef4;
L.add('gpa',{skin:0xffcb9c,shirt:0x5f9a6a,pants:0x6b4a35,hair:W,sf:'gl'});{const g=grp(P.gpa.u.hd);g.position.set(0,.14,.36);box(g,.6,.18,.15,W,0,-.02,0,.07)}
const G=P.gpa;
const at=(g,x,y,z,ry=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,0);g.scale.setScalar(Math.max(.01,s))};
/* coins: gold discs facing the camera with a 5 on them */
const mkCoin=()=>{const g=L.G();const a=cyl(g,.3,.3,.08,0xffc629,0,0,0);a.rotation.x=PI/2;const b=cyl(g,.25,.25,.1,0xf2b01e,0,0,0);b.rotation.x=PI/2;X.plane(g,.34,.34,textTex('5','#f2b01e','#7a4600',160,160,150),0,0,.056);return g};
const CO=[...Array(26)].map(mkCoin);
const coin=(i,x,y,z,s=1,ry=0,rz=0)=>{const g=CO[i];if(s<.02){g.visible=false;return}g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,rz);g.scale.setScalar(s)};
const pop=(U,t)=>U<t?0:spring(U-t,15,9);
const nOf=(U,T)=>T.filter(t=>U>t).length;
const rain=U=>{for(let j=0;j<14;j++){const t=(U*.45+j*.371)%1;coin(10+j,((j*.618)%1-.5)*8,5.8-t*6.5,-1.6-(j%3)*.9,.7,U*4+j,sn(j)*.4)}};
/* sum boards: n fives so far */
const sumB=(n,fs=130)=>{if(!n)return;const a=[];for(let i=0;i<n;i++){if(i)a.push(['+',Wh]);a.push(['5',Yl])}if(n>1)a.push(['=',Wh],[String(5*n),Gr]);L.board(a,1,fs)};
/* market stall */
const shop=L.G();box(shop,3.6,1.1,.9,0xb9774a,0,.55,-.2,.05);box(shop,3.8,.12,1.0,0x8a5432,0,1.12,-.2,.03);for(const x of[-1.8,1.8])box(shop,.14,3.2,.14,0xffffff,x,1.6,-.9,.02);box(shop,4.1,.2,1.6,0xe8483c,0,3.25,-.6,.05);
{const s=L.sign('SHOP',1.8,.6,'#ffc629','#8a3a10',shop,120);s.position.set(0,3.75,-.6)}
const CT=1.18;
const TG={};for(const t of['10','15','20','100'])TG[t]=L.sign(t,.7,.45,'#ffffff','#e8483c',S,110);
const tag=(t,x,y,z=-.25)=>at(TG[t],x,y,z);
const apple=L.G();sph(apple,.28,0xe8483c,0,.28,0);box(apple,.05,.16,.05,0x6b4a35,0,.6,0);box(apple,.16,.06,.1,0x4fc255,.09,.6,0,.02);
const pie=L.G();cyl(pie,.5,.42,.22,0xe0a050,0,.11,0);cyl(pie,.44,.44,.04,0xb04a6a,0,.23,0);
const cake=L.G();cyl(cake,.7,.7,.45,0xff9fc8,0,.22,0);cyl(cake,.5,.5,.4,0xffffff,0,.65,0);cyl(cake,.32,.32,.35,0xff9fc8,0,1.02,0);for(const x of[-.15,0,.15]){cyl(cake,.03,.03,.2,0x3487ea,x,1.3,0);sph(cake,.05,0xffd34d,x,1.43,0)}
const hatD=L.G();cyl(hatD,.06,.08,.5,0xffffff,0,.25,0);{const h=L.hat(hatD,0x3487ea,0xff7fb5);h.position.y=.52}
const bar=L.G();box(bar,1.4,.5,.9,0x4fa36a,0,.75,0,.08);sph(bar,.62,0xffc629,0,1.0,0,1.05,.5,.68);{const w=cyl(bar,.28,.28,.14,0x2a2a35,.75,.28,0);w.rotation.x=PI/2}for(const z of[-.3,.3]){box(bar,1.0,.08,.08,0x8a5432,-1.1,.95,z);box(bar,.08,.5,.08,0x8a5432,-.5,.3,z)}
/* home */
const home=L.rm(0xffe3b8,0xc98a55,0xffffff);box(home,1.9,1.5,.1,0xffffff,1.6,3.0,-3.3);box(home,1.65,1.25,.14,0x9fdcff,1.6,3.0,-3.3);
const tbl=L.G();box(tbl,2.6,.12,1.2,0xb9774a,0,1.05,0,.03);for(const x of[-1.15,1.15])for(const z of[-.45,.45])box(tbl,.12,1.0,.12,0x8a5432,x,.5,z);
const stool=L.G();cyl(stool,.35,.35,.1,0x4fa3ff,0,.85,0);cyl(stool,.06,.06,.8,0x4a5068,0,.42,0);
const mkJar=(lid)=>{const g=L.G();cyl(g,.27,.27,.22,0xffc629,0,.12,0);const m=cyl(g,.32,.32,.6,0xbfe8ff,0,.3,0);m.material=new T.MeshStandardMaterial({color:0xbfe8ff,roughness:.15,transparent:true,opacity:.42});m.castShadow=false;if(lid)cyl(g,.34,.34,.08,0xe8483c,0,.64,0);return g};
const jarG=mkJar(1),jarK=mkJar(0);
const ring=L.G();shape(ring,new T.TorusGeometry(.2,.03,8,32),0x6b6b80,0,0,0);
const frame=L.G();box(frame,.2,3.2,.2,0xffffff,-.7,1.6,0,.03);box(frame,.2,3.2,.2,0xffffff,.7,1.6,0,.03);box(frame,1.6,.2,.2,0xffffff,0,3.2,0,.03);box(frame,1.2,3,.06,0x3b4a7a,0,1.5,-.08,.02);
const sit=(p,x,z,o)=>{put(p,x,z+.05,{...o,y:.22});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const night=()=>{L.night(.45,0x243070);L.lamp.position.set(0,3,1.6);L.lamp.intensity=12};
const gpaTable=(U,o={})=>{L.indoor();home.visible=true;at(tbl,0,0,0);at(stool,0,0,-1.0);sit(G,0,-1.0,{f:'happy',p:'idle',...o});G.u.RA.rotation.x=G.u.LA.rotation.x=-1.0;at(jarG,-.9,1.11,-.32)};
const kidTable=(o={})=>{L.indoor();home.visible=true;at(tbl,0,0,.2);put(K,-.1,-.75,{s:.85,...o})};
const CY=c=>1.11+.3*c;
const hatOn=()=>L.stack(G.u.hat,1,{o:1});
L.follow('f_end');
return{
f_rule(q,U,D){const k=sm(U/D);rain(U);put(K,0,0,{f:'joy',p:'plead',jump:ab(sn(U*5))*.08});coin(0,0,1.12+sn(U*3)*.04,.6,1.9);L.board([['5',Yl]],spring(U-.35,14,9),170);cam(0,2.0,lp(5.8,5.3,k),0,1.6,0);light(0,0,6)},
f_count(q,U,D){const ps=[P.a,P.b,P.c,P.e,P.x1],xs=[-2.2,-1.1,0,1.1,2.2],T=xs.map((_,j)=>.2+j*(D-1.0)/5),n=nOf(U,T);
 ps.forEach((p,j)=>{put(p,xs[j],j%2?-.5:0,{s:.72,f:j<n?'joy':'happy',p:j<n?'up':'idle'});coin(j,xs[j],2.4,j%2?-.5:0,.65*pop(U,T[j]))});
 if(n)L.board(['5','10','15','20','25'].slice(0,n).map((t,i)=>[t,i%2?Bl:Yl]),1,120);cam(0,2.2,lp(10.6,10.1,sm(U/D)),0,1.6,0);light(0,0,10)},
f_apple(q,U,D){const se=D-.76,T=[se-1.95,se-1.35],n=nOf(U,T);shop.visible=true;tag('10',.7,2.1);at(apple,.7,CT,-.25);put(SK,-.2,-1.3,{s:.95,f:n>1?'joy':'happy',p:'idle'});put(K,-2.1,-.35,{s:.85,ry:.45,f:n>1?'joy':'happy',p:'idle'});
 T.forEach((t,j)=>coin(j,-.6+j*.55,CY(.8)+.07,.15,.8*pop(U,t)));if(n)sumB(n);else L.board([['APPLE',Wh],['=',Wh],['10',Gr]],spring(U-.3,14,9),120);cam(-.85,2.3,lp(7.2,6.8,sm(U/D)),-.65,1.5,-.2);light(0,0,7)},
f_pie(q,U,D){const se=D-.86,T=[se-2.85,se-2.35,se-1.75],n=nOf(U,T);shop.visible=true;tag('15',.7,2.0);at(pie,.7,CT,-.25);put(SK,-.2,-1.3,{s:.95,f:n>2?'joy':'happy',p:'idle'});put(K,-2.1,-.35,{s:.85,ry:.45,f:n>2?'joy':'happy',p:'idle'});
 T.forEach((t,j)=>coin(j,-.95+j*.55,CY(.8)+.07,.15,.8*pop(U,t)));if(n)sumB(n);else L.board([['PIE',Wh],['=',Wh],['15',Gr]],spring(U-.3,14,9),120);cam(-.85,2.3,lp(7.2,6.8,sm(U/D)),-.65,1.5,-.2);light(0,0,7)},
f_mayor(q,U,D){const m=sm(U/(D*.55)),bx=lp(-6.2,-.9,m),z=1.0;shop.visible=true;at(cake,.2,CT,-.25);tag('100',.2,2.85);
 at(bar,bx,0,z);[[-.3,1.47,-.4],[0,1.55,.1],[.3,1.47,.5]].forEach(([dx,y,r],j)=>coin(j,bx+dx,y,z+.2,.6,0,r));
 put(Y,bx-1.8,z,{ry:m<1?PI/2:.35,walk:m<1?5:0,f:'smug',p:m<1?'idle':'hips',lean:m<1?.15:0});put(SK,1.05,-1.3,{s:.95,f:m>.97?'shock':'happy',p:m>.97?'gasp':'idle',react:D*.55});
 cam(-1.0,2.4,9.4,-.9,1.5,0);light(-1,0,9)},
f_gpa(q,U,D){night();gpaTable(U,{hy:sn(U*2)*.1});const T=[...Array(7)].map((_,j)=>.3+j*(D-1.0)/7);T.forEach((t,j)=>coin(j,-1.1+j*.36,CY(.55),.3,.55*pop(U,t)));at(frame,-1.85,0,-2.0,.35);put(K,-1.75,-1.6,{s:.85,f:'happy',ry:.4,look:1});cam(lp(-.4,-.2,sm(U/D)),2.3,lp(6.4,5.9,sm(U/D)),-.4,1.5,-.4);light(0,0,7)},
f_bday(q,U,D){shop.visible=true;at(hatD,.9,CT,-.25);tag('20',.9,2.45);put(SK,-.2,-1.3,{s:.95,f:'happy',p:'idle'});put(K,-1.1,1.4,{s:.85,ry:.55,f:'joy',p:U>.6?'point':'idle'});cam(-.2,2.2,lp(6.8,6.3,sm(U/D)),0,1.6,-.2);light(0,0,7)},
f_three(q,U,D){const se=D-.76,T=[se-1.75,se-1.25,se-.65],n=nOf(U,T);kidTable({f:n>2?'joy':'happy',p:'idle'});at(jarK,1.0,1.11,-.2);T.forEach((t,j)=>coin(j,-.9+j*.5,CY(.75),.55,.75*pop(U,t)));sumB(n);cam(0,2.2,lp(5.9,5.5,sm(U/D)),0,1.5,0);light(0,0,6)},
f_short(q,U,D){shop.visible=true;at(hatD,.7,CT,-.25);tag('20',.7,2.45);[0,1,2].forEach(j=>coin(j,-.85+j*.55,CY(.8)+.07,.15,.8));const sh=U>.9&&U<2.4;put(SK,-.2,-1.3,{s:.95,f:'worry',p:'idle',ry:sh?sn(U*9)*.3:0});put(K,-2.1,-.35,{s:.85,ry:.45,f:'worry',p:'idle',nod:U>1.4?.25:0});
 L.board([['15',Yl],['+ ?',Wh],['=',Wh],['20',Gr]],spring(U-.35,14,9));cam(-.85,2.3,lp(7.2,6.8,sm(U/D)),-.65,1.5,-.2);light(0,0,7)},
f_again(q,U,D){const se=D-.86,T=[se-2.15,se-1.65,se-1.1,se-.5],n=nOf(U,T);kidTable({f:n>3?'shock':'happy',p:n>3?'gasp':'idle',react:T[3]});at(jarK,1.05,1.11,-.3);T.forEach((t,j)=>coin(j,-1.1+j*.5,CY(.75),.55,.75*pop(U,t)));sumB(n,n>3?105:130);cam(0,2.2,lp(5.9,5.5,sm(U/D)),0,1.5,0);light(0,0,6)},
f_less(q,U,D){gpaTable(U,{f:'happy'});for(let j=0;j<6;j++)coin(j,-1.1+j*.36,CY(.55),.3,.55);at(ring,-1.1+6*.36,CY(.55),.3,0,1+.08*sn(U*6));put(K,1.45,1.3,{s:.85,ry:-.55,f:U>1.2?'ask':'flat',p:U>1.2?'point':'idle'});cam(lp(.6,.5,sm(U/D)),2.2,lp(6.8,6.4,sm(U/D)),.5,1.4,0);light(0,0,7)},
f_night(q,U,D){night();L.indoor();home.visible=true;at(tbl,0,0,.2);at(jarK,.3,1.11,.2);const m=sm(U/(D*.45)),gx=lp(3.0,1.15,m),t=Math.min(1,Math.max(0,(U-D*.5)/.45));
 put(G,gx,-.2,{ry:-PI/2,walk:m<1?4:0,f:'happy',p:'idle',lean:.12});if(t<1)coin(0,t>0?lp(.55,.3,t):gx-.6,t>0?lp(1.75,1.45,t*t):1.45,t>0?.2:-.05,.5,PI/2*(1-t));
 at(frame,-1.6,0,-1.8,.35);put(K,-1.5,-1.5,{s:.85,f:U>D*.55?'joy':'shock',ry:.45,look:1});cam(lp(.2,0,sm(U/D)),2.3,lp(7.0,6.6,sm(U/D)),0,1.5,-.2);light(0,0,7)},
f_gift(q,U,D){hatOn();put(G,.6,0,{f:'joy',p:U>.8?'up':'hips',jump:U>.8?ab(sn(U*7))*.12:0,ry:-.2});put(K,-.9,.5,{s:.85,f:'joy',p:'wave',ry:.35});cam(lp(-.2,0,sm(U/D)),2.1,lp(6.2,5.6,sm(U/D)),0,1.7,0);light(0,0,6)},
f_end(q,U,D){kidTable({f:U>D-2.3?'ask':'happy',p:'idle'});for(let j=0;j<6;j++)coin(j,-1.15+j*.44,CY(.7),.55,.7);hatOn();put(G,1.55,-1.0,{f:'joy',p:'idle',ry:-.35});
 L.board([['6',Yl],['COINS',Wh],['=',Wh],['?',Gr]],spring(U-.5,14,9),120);cam(.25,2.2,lp(7.0,6.7,sm(U/D)),.25,1.5,0);light(0,0,7)},
}}
