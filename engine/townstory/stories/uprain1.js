/* ADVENTURE: once a year the rain falls up for one hour, and anything not tied down goes with it. Biscuit the dog goes up; grandma's scarf, tied to the porch, brings us down. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,P,K,box,put,cam,light,say,sm,lp,sn,spring,extras,mat}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L;
L.add('gma',{skin:0xffdbb8,shirt:0x9a5be0,stripe:0xffc629,pants:0x5a4a7a,hair:0xeceef4,bun:1,sf:'gl'});
const GM=P.gma;
const at=(g,x,y,z,ry=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,0);g.scale.setScalar(Math.max(.01,s))};
const clock=(t,k=1)=>L.board([[t,'#ffd928'],['MIN LEFT','#ffffff']],k,110);
/* rising rain */
const rainG=L.G(),DR=[...Array(90)].map(()=>box(rainG,.05,.42,.05,0x7cc6ff,0,0,0,.02));DR.forEach(m=>m.castShadow=false);
const rain=(cx,cy,cz,w,h,U,v=7,d=5)=>{at(rainG,0,0,0);DR.forEach((m,i)=>{m.position.set(cx+((i*37.31)%w)-w/2,cy+((U*v+i*.731)%h),cz+((i*13.7)%d)-d/2)})};
/* ropes */
const UP=new T.Vector3(0,1,0),V=new T.Vector3();
const RP=[...Array(10)].map(()=>{const g=L.G();cyl(g,.035,.035,1,0xd9b77a,0,.5,0);return g});let ri=0;
const rope=(a,b,c=null)=>{if(ri>=RP.length)return;const g=RP[ri++];g.visible=true;g.position.set(...a);V.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const l=V.length();g.scale.set(1,l,1);g.quaternion.setFromUnitVectors(UP,V.normalize())};
const post=()=>{const g=L.G();box(g,.22,1.4,.22,0x9a6a44,0,.7,0,.05);return g};const posts=[post(),post(),post()];
/* dog */
const mkDog=()=>{const dog=L.G(),dgh=X.grp(dog),dgt=X.grp(dog),c=0xc98646;box(dog,.6,.5,1.0,c,0,.62,0,.18);for(const a of[-1,1])for(const b of[-1,1])box(dog,.17,.42,.17,c,a*.2,.2,b*.34,.06);dgt.position.set(0,.78,-.48);box(dgt,.12,.45,.12,c,0,.18,-.05,.05);dgh.position.set(0,.95,.48);box(dgh,.72,.64,.6,c,0,.15,.05,.17);for(const s of[-1,1]){box(dgh,.16,.42,.26,0x8a5432,s*.4,.2,0,.07);sph(dgh,.05,0x25222f,s*.16,.28,.36)}box(dgh,.36,.26,.26,0xf0d2a8,0,0,.38,.1);box(dgh,.15,.1,.1,0x25222f,0,.12,.5,.04);box(dog,.12,.34,.04,0xe8483c,0,.55,.53,.01);dog.u={dgh,dgt};return dog};
const DOG=mkDog();
const dog=(x,y,z,ry,U,s=1,o={})=>{at(DOG,x,y,z,ry,s);DOG.u.dgt.rotation.set(-.4,0,sn(U*24)*.7);DOG.u.dgh.rotation.set(o.up?-.5:0,0,o.tilt||0);if(o.run){DOG.position.y+=ab(sn(U*14))*.18}};
const ball=L.G();sph(ball,.22,0xe8483c,0,0,0);
const collar=L.G();{const t=new T.Mesh(new T.TorusGeometry(.18,.04,8,20),mat(0xe8483c));collar.add(t)}
/* bucket, chair, letters */
const bucket=L.G();cyl(bucket,.32,.25,.55,0x3487ea,0,0,0);
const mkChair=c=>{const g=L.G();box(g,.9,.14,.9,c,0,.6,0,.05);box(g,.9,1.0,.14,c,0,1.15,-.38,.05);for(const a of[-1,1])for(const b of[-1,1])box(g,.1,.6,.1,c,a*.36,.3,b*.36,.03);return g};
const chairUp=mkChair(0xe8483c);
const LT=[...Array(6)].map(()=>{const g=L.G();box(g,.55,.38,.04,0xffffff,0,0,0,.02);box(g,.2,.12,.05,0xe8483c,0,.06,.01,.01);return g});
const bag=L.G();box(bag,.6,.5,.25,0x8a5432,0,0,0,.08);
/* porch + grandma's scarf */
const SC=[0xe8483c,0xffc629,0x3487ea,0x4fc255,0xffffff];
const porch=L.G();box(porch,9,4.8,.3,0xf4dcc0,0,2.4,-2.2,.03);box(porch,1.3,2.3,.1,0x8a5432,1.8,1.15,-2.04,.03);box(porch,1.3,1.1,.1,0x9fdcff,-1.6,2.4,-2.04,.03);box(porch,9.4,.3,3.4,0xb9774a,0,.15,-.6,.03);box(porch,9.6,.3,1.2,0xd1454f,0,4.9,-1.7,.03);
const seat=mkChair(0x8a5432);
const pile=L.G();for(let i=0;i<14;i++){const m=cyl(pile,.9-i*.04,.95-i*.04,.18,SC[i%5],0,.09+i*.17,0);m.scale.set(1,1,.8)}
const yarn=L.G();for(let i=0;i<9;i++)sph(yarn,.28,SC[i%5],sn(i*2.3)*.5,.2+(i%3)*.12,Math.cos(i*1.7)*.4,1,.7,1);
const scarf=L.G();for(let i=0;i<90;i++)box(scarf,.34,.7,.12,SC[i%5],sn(i*.35)*.25,i*.7+.35,0,.03);
const knit=L.G();for(let i=0;i<4;i++)box(knit,.3,.12,.06,SC[i%5],0,i*.12,0,.02);for(const s of[-1,1]){const n=cyl(knit,.02,.02,.7,0xdfe3ea,s*.18,.3,0);n.rotation.z=s*.6}
/* sky island */
const isl=L.G();for(let i=0;i<12;i++){const a=i*2.4,r=1+i*.55;sph(isl,2.2+(i%3)*.5,0xffffff,Math.cos(a)*r,-.9-(i%2)*.4,sn(a)*r*.6-1,1.3,.42,1.1)}
const BC=[0xe8483c,0x3487ea,0xffc629,0x9a5be0,0x4fc255,0xff7fb5,0xff9a4d];
const balls=L.G();{let n=0;for(let l=0;l<6;l++){const r=2.2-l*.38;const c=Math.max(1,Math.round(r*7));for(let j=0;j<c;j++){const a=j/c*PI*2+l;sph(balls,.24,BC[n++%7],Math.cos(a)*r,.24+l*.38,sn(a)*r*.7)}}}
const BL=[...Array(9)].map((_,i)=>{const g=L.G();sph(g,.4,BC[i%7],0,1.6,0,1,1.18,1);cyl(g,.012,.012,1.4,0xffffff,0,.7,0);return g});
const KT=[...Array(4)].map((_,i)=>{const g=L.G();const m=box(g,1,1,.05,BC[(i+2)%7],0,0,0,.02);m.rotation.z=PI/4;m.scale.set(.75,1.05,1);return g});
const sock=L.G();box(sock,.28,.7,.18,0xffffff,0,.35,0,.08);box(sock,.45,.25,.18,0xffffff,.1,0,0,.08);box(sock,.3,.12,.19,0xe8483c,0,.62,0,.02);
const isle=(U,o={})=>{L.indoor();at(isl,0,0,0);at(balls,2.6,-.2,-2.6);
 [[-4.5,-3.5],[-3.2,-4.6],[4.8,-4],[5.6,-2.6],[-5.6,-1.5],[3.6,-5.5],[-1.5,-5.8],[1.0,-6.2],[6.4,-5.2]].forEach(([x,z],i)=>at(BL[i],x,-.3+sn(U*1.5+i)*.12,z,0,1));
 [[-2.6,2.6,-5],[3.8,3.6,-6],[-6,3.2,-4],[6.6,2.4,-3]].forEach(([x,y,z],i)=>{at(KT[i],x,y+sn(U+i)*.15,z);KT[i].rotation.z=sn(U*.8+i)*.15});
 at(chairUp,-3.4,-.3,-1.6,.6);at(sock,-1.2,-.3,-3.8,.4)};
L.follow('x_end',"FOLLOW FOR THE NEXT ADVENTURE");
L.onreset=()=>{ri=0};
return{
r_rule(q,U,D){const k=sm(U/D);extras(1);rain(0,-.5,-1,10,8,U);at(posts[0],-1.5,0,.2);put(K,-.4,.5,{s:.85,f:'worry',p:'idle',ry:.3,look:U>1?1:0,nod:-.2});rope([-1.5,1.3,.2],[-.65,1.0,.55]);
 at(bucket,1.4,lp(.6,5.5,U/D),-.6,U*.8);bucket.rotation.z=U*.6;put(P.a,1.9,-1.6,{f:'shock',p:'gasp',ry:-.3,nod:-.4});clock('60',sm(U*3));cam(lp(.3,0,k),2.0,lp(6.4,6.0,k),.1,2.0,-.5);light(0,0,7)},
r_tie(q,U,D){const k=sm(U/D);extras(2);rain(0,-.5,-1,12,9,U);const t=1.0,c=U>t?sm((U-t)*1.2):0;at(chairUp,lp(-1.6,-1.2,c),lp(0,5,c),-1.5,c*2);chairUp.rotation.z=c*.8;
 put(P.b,1.0,0,{f:U>t?'shock':'happy',p:U>t?'up':'idle',ry:-.3,react:t});at(posts[0],2.2,0,-.3);rope([2.2,1.3,-.3],[1.3,1.0,.1]);put(P.c,-.4,-.4,{f:'shock',p:'gasp',ry:.2,nod:-.4});
 clock('59');cam(lp(-.2,.2,k),2.3,lp(7.2,6.6,k),0,2.1,-.8);light(0,0,8)},
r_mail(q,U,D){const k=sm(U/D);extras(1);rain(0,-.5,-1,10,8,U);put(P.mail,0,0,{f:'joy',p:'hips',ry:.2,walk:0});at(bag,.45,1.0,.3,.2);
 LT.forEach((g,i)=>{const t=.8+i*.3,s=U>t?Math.min(1,spring(U-t,14,8)):0,x=-1.2+i*.55,y=2.9+sn(U*2+i)*.2+(i%2)*.4;at(g,x,y,.3,sn(U*3+i)*.3,s);if(s>.05)rope([.45,1.2,.3],[x,y-.2,.3])});
 cam(0,2.3,lp(6.4,5.8,k),0,2.2,0);light(0,0,6)},
r_mayor(q,U,D){const k=sm(U/D),t=D-1.6;put(P.mayor,-.3,0,{f:U>t?'grump':'smug',p:U>t?'cross':'hips',ry:.25,talk:U<1.4,nod:U>t?-.45:0});at(chairUp,1.2,lp(7.5,8.2,k),-6,.4,.9);chairUp.rotation.z=sn(U)*.2;
 cam(lp(.3,.6,k),2.2,lp(6.6,6.0,k),lp(.1,.6,sm((U-t)*2)),lp(2.0,4.4,sm((U-t+.6)*1.6)),-1);light(0,0,8)},
r_gma(q,U,D){const k=sm(U/D);L.indoor();at(porch,0,0,0);L.lawn.visible=true;at(seat,-.9,.3,-.4);put(GM,-.9,-.35,{s:.85,y:.5,f:'happy',p:'idle',ry:.2,nod:.15});GM.u.LL.rotation.x=GM.u.RL.rotation.x=-1.4;
 at(knit,-.75,1.55,.25,0,1);knit.rotation.z=sn(U*9)*.1;at(pile,.9,.3,-.2,0,1);cam(lp(.4,.1,k),2.0,lp(6.0,5.3,k),0,1.5,-.4);light(0,0,6)},
r_dog(q,U,D){const k=sm(U/D),t=1.6,x=U<t?-.6:lp(-.6,2.2,sm((U-t)/1.2));extras(1);rain(0,-.5,-1,10,8,U);at(posts[0],-2.0,0,.1);
 if(U<t)rope([-2,1.3,.1],[x,.75,.5]);else{rope([-2,1.3,.1],[-1.1,.4,.5]);at(collar,-1.1,.4,.5,PI/2)}
 dog(x,0,.5,PI/2,U,1,{run:U>t,up:U<t});at(ball,lp(2.4,3.4,sm((U-t)/1.2)),.22,.4);put(K,-2.8,-.7,{s:.85,f:U>t?'shock':'happy',p:U>t?'gasp':'idle',ry:.5,react:t+.2});
 cam(lp(-.6,0,k),2.0,lp(7.4,6.8,k),-.3,1.3,0);light(0,0,7)},
r_gone(q,U,D){const k=sm(U/D),y=lp(0,4.2,sm(U/D));extras(1);rain(1,-.5,-1,10,10,U,8);dog(1.4,y,.2,PI/2+U*.6,U,1,{tilt:sn(U*6)*.3});at(posts[0],-1.4,0,.1);put(K,-.4,.5,{s:.85,f:'shock',p:'up',ry:.35,look:1});rope([-1.4,1.3,.1],[-.7,1.0,.55]);
 clock('40');cam(-.2,2.3,lp(7.0,7.6,k),.4,lp(1.8,3.0,k),0);light(0,0,8)},
r_untie(q,U,D){const k=sm(U/D),t=1.0,y=U>t?lp(0,2.6,sm((U-t)/(D-t))):0;extras(1);rain(0,-.5,-1,10,10,U,8);at(posts[0],-1.2,0,.1);
 if(U<t)rope([-1.2,1.3,.1],[-.15,1.0+y,.55]);else rope([-1.2,1.3,.1],[-.6,.2,.6]);put(K,0,.5,{s:.85,y,f:U>t?'joy':'flat',p:U>t?'up':'idle',ry:-.1,react:t,nod:U<t?.3:-.2});
 cam(0,2.0+y*.6,lp(5.6,5.0,k),0,1.7+y*.8,0);light(0,0,7)},
r_rise(q,U,D){const p=U/D,y=lp(3,46,p*p*(1.6-.6*p));L.cloudsUp.visible=true;rain(0,y-6,0,9,14,U,9,6);put(K,0,1,{s:.85,y,f:'shock',p:'up',ry:0,tilt:sn(U*2)*.1});
 clock('30');cam(sn(U*.7)*1.4,y+1.4,6.4,0,y+1.6,0,58);light(0,0,12);const s=L.lights()[0];s.target.position.y=y;s.position.y+=y},
r_island(q,U,D){const k=sm(U/D);isle(U);put(K,-.3,2.8,{s:.85,f:'shock',p:'gasp',ry:.15});cam(lp(1.5,0,k),lp(2.0,3.4,k),lp(9,13.5,k),0,lp(1.6,1.0,k),-2.5,58);light(0,-2,14)},
r_find(q,U,D){const k=sm(U/D);isle(U);dog(2.6,2.15,-2.4,.2,U,1.1,{up:1,tilt:sn(U*4)*.15});put(K,.9,.6,{s:.85,f:'joy',p:'up',ry:.6,react:1.3});cam(lp(1.6,1.9,k),2.4,lp(5.6,4.9,k),1.6,1.9,-1.2);light(1,-1,8)},
r_stuck(q,U,D){const k=sm(U/D);isle(U);dog(.7,0,.8,-.7,U,1);put(K,-.6,.7,{s:.85,f:'worry',p:'idle',ry:.5,nod:.2,look:U>1.5?1:0});clock('1',1);cam(lp(.2,0,k),1.9,lp(5.0,4.4,k),.1,1.3,.3);light(0,0,6)},
r_scarf(q,U,D){const k=sm(U/D),t=1.0,h=U>t?sm((U-t)/1.6):0;isle(U);at(scarf,1.6,lp(-64,-2.4,h),.8);put(K,-.2,.7,{s:.85,f:U>D-1.4?'joy':'shock',p:U>t?'gasp':'idle',ry:.4,react:t});dog(-1.5,0,-.3,.5,U,1,{up:U>t});
 clock('1');cam(lp(.4,.6,k),2.3,lp(7.4,6.8,k),.6,lp(1.9,2.8,k),.2);light(0,0,7)},
r_climb(q,U,D){const p=U/D,y=lp(30,3,sm(p));rain(0,y-6,0,9,14,U,9,4);L.cloudsUp.visible=y>10;at(scarf,0,0,0);put(K,.36,.25,{s:.85,y:y-1.4,f:'joy',p:'up',ry:-.2,tilt:sn(U*3)*.05});dog(.4,y-1.2,.75,0,U,.85,{tilt:.3});
 clock('0',1);cam(lp(2.4,1.6,p),y+.4,6.2,.3,y-.2,0,56);light(0,0,10);const s=L.lights()[0];s.target.position.y=y;s.position.y+=y},
r_land(q,U,D){const k=sm(U/D),t=1.4,y=U<t?lp(2.2,0,sm(U/t)):0;L.indoor();at(porch,0,0,0);L.lawn.visible=true;put(K,.3,.6,{s:.85,y:y+.3,f:'joy',p:U>t?'up':'idle',react:t});dog(1.0,.3+y,.9,-.4,U,.9,{up:1});
 put(GM,-1.3,.2,{s:.85,y:.3,f:U>t?'joy':'worry',p:U>t?'up':'plead',ry:.5});at(yarn,-2.4,.3,-.4);if(U<t)rope([-2.4,.5,-.4],[.4,3.5,.6]);cam(lp(-.2,0,k),2.1,lp(6.4,5.8,k),-.3,1.6,0);light(0,0,7)},
r_cost(q,U,D){const k=sm(U/D);L.indoor();at(porch,0,0,0);L.lawn.visible=true;at(yarn,.2,.3,-.9,0,.7);put(GM,-.6,.1,{s:.85,y:.3,f:'happy',p:'shrug',ry:.3,nod:-.1});put(K,.9,.4,{s:.85,y:.3,f:'worry',p:'idle',ry:-.5,look:1});dog(1.6,.3,1.0,-.6,U,.85);
 cam(lp(0,.2,k),1.9,lp(5.4,4.8,k),.1,1.5,.2);light(0,0,6)},
x_end(q,U,D){const k=sm(U/D),c=sm((U-.6)/(D-1));L.indoor();at(porch,0,0,0);L.lawn.visible=true;at(seat,-.9,.3,-.4);put(GM,-.9,-.35,{s:.85,y:.5,f:'joy',p:'idle',ry:.3});GM.u.LL.rotation.x=GM.u.RL.rotation.x=-1.4;at(knit,-.75,1.55,.25);knit.rotation.z=sn(U*9)*.1;
 put(K,.7,.0,{s:.85,y:.3,f:'happy',p:'idle',ry:-.3});dog(1.6,.3,.6,-.5,U,.85);isle(U);L.indoor();at(porch,0,0,0);L.lawn.visible=true;at(isl,4,31,-60,0,1.6);[balls,...BL,...KT,chairUp,sock].forEach(g=>g.visible=false);at(balls,4,31.4,-60.5,0,1.6);
 cam(0,lp(2.0,1.6,c),lp(6.4,7.2,c),.2,lp(1.8,3.4,c),-.4,60);light(0,0,8)},
}}
