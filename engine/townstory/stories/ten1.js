/* LEARNING story: addition by making ten. The boat is a ten frame (2 rows of 5), yellow ? tiles show how many are missing. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,textTex,put,cam,light,say,sm,lp,sn,spring,duck,dh,town,school}=X,PI=Math.PI,abs=Math.abs,{sph,cyl}=L;
const W=0xeceef4,Yl='#ffd928',Bl='#7fd4ff',Wh='#ffffff',Gr='#8dffb0';
L.add('otto',{skin:0xffcb9c,shirt:0xea3a30,pants:0x6b4a35,hair:W,sf:'gl'});{const g=grp(P.otto.u.hd);g.position.set(0,.14,.36);box(g,.66,.2,.16,W,0,-.02,0,.07);box(g,.54,.4,.15,W,0,-.24,.01,.07)}
L.add('sis',{skin:0xffcb9c,shirt:0xea3a30,pants:0x6a5a8c,hair:W,bun:1,sf:'gl'});
L.add('n1',{skin:0xe5aa7c,shirt:0x2fb58a,pants:0x5b3f80,hair:0xc9552f});L.add('n2',{skin:0x9a6543,shirt:0xffd34d,pants:0x3b5ba8,hair:0x2a1f1c,long:1});
const A=['a','b','kid','d','e','x1','mail','x3','teacher','x2'],B=['teacher','x2','c','n1','n2'];
/* world: water, dock, boat */
const land=L.G();box(land,240,1,60,0x86d860,0,-.5,32,0);
const sea=L.G();box(sea,240,.2,90,0x3fa4f2,0,-.35,-43,0);const rip=[...Array(16)].map((_,i)=>box(sea,1.1+i%3*.5,.04,.1,0x9fdcff,sn(i*2.3)*6,-.24,-1-i*1.6,.02));
const dock=L.G();for(let i=0;i<14;i++)box(dock,.62,.2,2.6,i%2?0xc98646:0xd9974f,-4.2+i*.65,.0,1.5,.03);for(const x of[-2.6,2.6])cyl(dock,.16,.16,1.0,0x8a5432,x,.2,.35);
const boat=L.G();box(boat,5.0,.8,2.5,0xea3a30,0,0,0,.18);box(boat,5.2,.18,2.7,0xffffff,0,.42,0,.06);box(boat,4.8,.75,1.1,0xfff3df,0,.75,-.62,.04);for(const s of[-1,1])box(boat,.5,.5,1.6,0xea3a30,s*2.65,.12,0,.2);
const SX=i=>(i%5-2)*.93,SY=i=>i<5?.5:1.12,SZ=i=>i<5?.5:-.6;
const st=[...Array(10)].map((_,i)=>{const g=grp(boat);g.position.set(SX(i),SY(i),SZ(i));cyl(g,.3,.3,.1,0xffc629,0,.05,0);box(g,.66,.66,.1,0xffc629,0,1.25,0,.08);X.plane(g,.54,.54,textTex('?','#ffc629','#ffffff',200,200,170),0,1.25,.056);return g});
const capH=grp(dh);cyl(capH,.2,.18,.12,0x24408a,0,.36,0);cyl(capH,.23,.2,.08,0xffffff,0,.44,0);box(capH,.26,.04,.14,0x1a1a2e,0,.31,.18,.02);capH.visible=false;
const isl=L.G();cyl(isl,3.6,4.2,.7,0xf2dca0,0,-.1,0);cyl(isl,3.0,3.3,.3,0x86d860,0,.36,-.2);box(isl,2.2,1.9,1.8,0xffdd75,.9,1.4,-1.3,.06);{const r=shape(isl,new T.ConeGeometry(1.9,1.2,4,1),0xc4554a,.9,2.95,-1.3);r.rotation.y=PI/4}box(isl,.6,1.2,.1,0x8a5432,.9,1.1,-.38,.03);
const world=()=>{town.visible=school.visible=false;land.visible=sea.visible=dock.visible=true;capH.visible=false;rip.forEach((m,i)=>m.position.x=sn(i*2.3)*6+sn(X.GT*.9+i)*.3)};
const boatAt=(n,bx=0,bz=-2.0,o={})=>{boat.visible=true;const by=sn(X.GT*2)*.05;boat.position.set(bx,by,bz);const list=o.list||A;st.forEach((g,i)=>{g.visible=i>=n;g.scale.setScalar(i>=n?1+.06*sn(X.GT*6):1)});for(let i=0;i<n;i++)put(P[list[i]],bx+SX(i),bz+SZ(i),{s:.62,y:by+SY(i),f:o.f||'happy',p:o.p||'idle',hy:o.hy||0,look:o.look||0,jump:o.j?abs(sn(X.GT*8+i))*.12:0})};
const cap=(x=2.55,z=-1.4,y=.75,ry=-.35,s=1)=>{duck.visible=true;capH.visible=true;duck.position.set(x,y+sn(X.GT*2)*.05,z);duck.rotation.y=ry;duck.scale.setScalar(s);dh.rotation.set(0,0,0)};
const hop=(k,u,x0,z0,seat,bx=0,bz=-2)=>{const h=sm(u/.5),by=sn(X.GT*2)*.05;put(P[k],lp(x0,bx+SX(seat),h),lp(z0,bz+SZ(seat),h),{s:.62,y:lp(.1,by+SY(seat),h)+sn(PI*h)*1.2,f:'joy',p:h>0&&h<1?'fly':'up'});if(u>.35)st[seat].visible=false};
const line=(ks,xs,o={})=>ks.forEach((k,i)=>put(P[k],xs[i],1.5,{s:.62,y:.1,f:'happy',p:i%2?'wave':'idle',...o}));
const view=(U,D,z0=10.4,z1=9.8,x=0)=>{cam(lp(x-.3,x+.1,sm(U/D)),4.3,lp(z0,z1,sm(U/D)),0,1.0,-1.2);light(0,-1,8)};
const XS=[-1.75,-.9,0,.9,1.75],or=L.onreset;L.onreset=()=>{or&&or();capH.visible=false};
L.follow('n_end');
return{
n_rule(q,U,D){world();boatAt(10,0,-2,{p:'up',f:'joy',j:1});cap();L.board([['10',Yl]],1,170);view(U,D,9.6,10.4)},
n_duck(q,U,D){world();boatAt(8,-1.2,-3.4);cap(.35,.9,.1,-.2+sn(U*2)*.1,2.3);dh.rotation.y=sn(U*2.4)*.35;cam(lp(-.4,.1,sm(U/D)),2.0,lp(6.2,5.2,sm(U/D)),.1,1.25,0);light(0,0,6)},
n_eight(q,U,D){world();boatAt(8,0,-2,{f:U>D*.6?'flat':'happy',look:U>D*.75?1:0});cap();L.board([['8',Yl]],spring(U-.3,14,9),170);view(U,D)},
n_five(q,U,D){world();boatAt(8,0,-2,{f:'joy'});cap();const k=sm(U/.9);line(B,XS.map(x=>x+(1-k)*5),{walk:U<.9?10:0,ry:U<.9?-PI/2:0});L.board([['8',Yl],['+',Wh],['5',Bl],['= ?',Wh]],spring(U-.5,14,9));view(U,D)},
n_two(q,U,D){world();boatAt(8,0,-2,{f:U>q?'joy':'happy',p:U>q+.7?'up':'idle'});cap();line(B.slice(2),XS.slice(2));const a=U-q,b=U-q-.3;hop('teacher',a,XS[0],1.5,8);hop('x2',b,XS[1],1.5,9);if(a<0)P.teacher.position.y=.1;if(U>q+.5)L.board([['8',Yl],['+',Wh],['2',Bl],['=',Wh],['10',Gr]],spring(U-q-.5,14,9));else L.board([['8',Yl],['+',Wh],['5',Bl],['= ?',Wh]]);view(U,D,10.2,9.8)},
n_three(q,U,D){world();const m=sm((U-.2)/(D*.8));boatAt(10,m*.6,-2-m*3.4,{f:'joy',p:'wave'});cap(2.55+m*.6,-1.4-m*3.4);line(B.slice(2),[-.95,0,.95],{f:'flat'});if(U<D*.62)L.board([['10',Gr],['+',Wh],['3',Bl],['=',Wh],['13',Yl]],spring(U-.7,14,9));else L.board([['8',Yl],['+',Wh],['5',Bl],['=',Wh],['13',Gr]],1+.15*Math.exp(-(U-D*.62)*6));view(U,D)},
n_nine(q,U,D){world();boatAt(9,0,-2,{f:'happy'});cap();const k=sm((U-1.0)/.8);line(['x2','c','n1','n2'],[-1.4,-.47,.47,1.4].map(x=>x+(1-k)*5),{walk:U<1.8?10:0,ry:U<1.8?-PI/2:0});L.board([['9',Yl],['+',Wh],['4',Bl],['= ?',Wh]],spring(U-1.4,14,9));view(U,D)},
n_one(q,U,D){world();boatAt(9,0,-2,{f:U>q?'joy':'happy',p:U>q+.6?'up':'idle'});cap();line(['c','n1','n2'],[-.47,.47,1.4],{f:'flat'});hop('x2',U-q,-1.4,1.5,9);if(U<q+.2)L.board([['9',Yl],['+',Wh],['4',Bl],['= ?',Wh]]);else if(U<D-1.5)L.board([['9',Yl],['+',Wh],['1',Bl],['=',Wh],['10',Gr]],spring(U-q-.2,14,9));else L.board([['10',Gr],['+',Wh],['3',Bl],['=',Wh],['13',Yl]],1+.15*Math.exp(-(U-D+1.5)*6));view(U,D,10.2,9.8)},
n_otto(q,U,D){world();boatAt(10,.8,-7.5,{p:'wave',f:'joy'});put(P.otto,0,1.3,{s:.9,y:.1,f:U>1.8?'happy':'flat',p:U>2?'wave':'idle',ry:U>2?.5:.1,hy:.15});cam(lp(.6,.1,sm(U/D)),2.1,lp(7.4,6.2,sm(U/D)),0,1.4,0);light(0,0,8)},
n_sis(q,U,D){world();isl.visible=true;isl.position.set(0,0,-9);put(P.sis,-.7,-7.4,{y:.5,s:1.1,f:'joy',p:'wave',jump:abs(sn(U*5))*.1});put(P.otto,.55,1.4,{s:.9,y:.1,ry:PI,p:'wave'});cam(lp(.2,-.1,sm(U/D)),2.7,lp(8.2,6.6,sm(U/D)),0,1.5,-3);light(0,-4,12)},
n_night(q,U,D){world();L.night(.5);L.lamp.position.set(0,4.2,1.5);L.lamp.intensity=34;boatAt(9,0,-2,{f:'worry'});cap();L.board([['9',Yl],['+ ?',Wh],['=',Wh],['10',Gr]],spring(U-.8,14,9));view(U,D)},
n_look(q,U,D){world();L.night(.5);L.lamp.position.set(.4,4.2,1.8);L.lamp.intensity=34;const a=U>D*.5;boatAt(9,0,-2,{f:a?'ask':'worry',p:a?'plead':'idle'});cap();put(P.otto,0,1.5,{s:.72,y:.1,f:a?'shock':'flat',p:a?'gasp':'idle',look:a?(U>D-.7?-1:1):0});L.board([['9',Yl],['+ ?',Wh],['=',Wh],['10',Gr]]);view(U,D,10.2,8.8)},
n_he(q,U,D){world();L.night(.5);L.lamp.position.set(.4,4.2,1.8);L.lamp.intensity=34;boatAt(9,0,-2,{f:U>q+.4?'joy':'ask',p:U>q+.4?'up':'plead',j:U>q+.5});cap();hop('otto',U-q,0,1.5,9);if(U<q){P.otto.position.y=.1;}if(U>q+.3)L.board([['9',Yl],['+',Wh],['1',Bl],['=',Wh],['10',Gr]],spring(U-q-.3,14,9));else L.board([['9',Yl],['+ ?',Wh],['=',Wh],['10',Gr]]);view(U,D,9.8,9.4)},
n_hug(q,U,D){world();dock.visible=false;isl.visible=true;land.visible=false;isl.position.set(0,0,-.6);const h=sm(U/.9);put(P.otto,lp(-1.6,-.42,h),1.2,{y:.5,s:.95,ry:.75,f:'joy',p:'plead',walk:U<.9?10:0});put(P.sis,lp(1.6,.42,h),1.2,{y:.5,s:.92,ry:-.75,f:'joy',p:'plead',walk:U<.9?10:0});boatAt(9,-.4,-6.5,{f:'joy',p:'up',j:1});cam(lp(-.4,.1,sm(U/D)),2.3,lp(8.0,6.9,sm(U/D)),0,1.75,0);light(0,0,8)},
n_end(q,U,D){world();boatAt(7,0,-2,{f:U>D-1.8?'ask':'happy',look:0});cap(.0,1.5,.1,sn(U*1.6)*.12,1.25);put(P.otto,-1.6,1.5,{s:.62,y:.1,f:'joy',p:'wave'});put(P.sis,1.6,1.5,{s:.62,y:.1,f:'joy',p:'wave'});L.board([['7',Yl],['+ ?',Wh],['=',Wh],['10',Gr]],spring(U-.8,14,9));view(U,D)},
}}
