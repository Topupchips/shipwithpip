/* In this town, nobody is allowed to whisper. Secrets by megaphone, loud bedtime stories, and nobody has ever had a surprise party.
   Except the librarian, silent for thirty years ("just grumpy"). A note comes to every house: LIBRARY AT SIX. SHHH.
   The town holds it in, comes at six, lights on: the first surprise party ever, for everybody. She went quiet so she could never spill it.
   Warm end: she whispers her first word (thank you) and nobody says a thing. Payoff: I keep secrets now, I just write them very big. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,{sph,cyl}=L;
L.add('lib',{skin:0xffd3ad,shirt:0x9a5be0,stripe:0xffffff,pants:0x4a5a8a,hair:0xeceef4,long:1,sf:'gl'});const LB=P.lib;
const SK=[0xffd3ad,0x7a4d32,0xe8b48a,0xc98a5e,0x8a5a3c,0xffcb9c],HR=[0xd9b25a,0x1c1818,0x9a4f22,0x2a1a14,0x5a3a22,0xb5562a,0xeceef4];
const SH=[0xe8483c,0x3487ea,0xffc629,0x9a5be0,0x4fc255,0xff7fb5,0xff9a4d,0x12b5a6,0x8a6a54];
const EX=[...Array(14)].map((_,i)=>L.add('wx'+i,{skin:SK[(i*5)%6],shirt:SH[(i*7)%9],stripe:0xffffff,pants:[0x2a2e40,0x4a5a8a,0x5a4a3a][i%3],hair:HR[(i*3)%7],long:i%3==0?1:0}));
L.follow('x_end');
/* street sign */
const nw=L.G();box(nw,.14,3.2,.14,0xb0b6c0,0,1.6,0);{const s=L.sign('NO|WHISPERING',1.6,1.0,'#e8483c','#ffffff',nw,92);s.position.set(0,3.2,.05)}
/* megaphone */
const meg=L.G();cyl(meg,.34,.09,.7,0xffc629,0,0,0);cyl(meg,.1,.1,.2,0x25222f,0,-.42,0);
/* bedroom */
const bed=L.rm(0xbfe0ff,0xd9a066,0xffffff);box(bed,2.0,.5,3.0,0x8a5432,0,.25,-1.6,.05);box(bed,1.9,.25,2.9,0xffffff,0,.62,-1.6,.05);box(bed,1.92,.28,1.9,0x3487ea,0,.66,-1.1,.05);box(bed,2.0,1.4,.16,0x8a5432,0,.7,-3.1,.04);box(bed,1.2,.25,.6,0xffffff,0,.85,-2.6,.08);
for(let i=0;i<5;i++)box(bed,.4,.4,.05,0xffe680,-3+i*1.5,6.0-(i%2),-3.28,.02);
/* party room (sad) */
const room=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);{const s=L.sign('SURPRISE!',2.6,.7,'#ff7fb5','#ffffff',room,90);s.position.set(0,4.3,-3.2)}
/* library */
const lib_=L.rm(0x6fae8a,0x9a6a44,0xfff3df,0x8a5a3a);
for(const x of[-2.8,2.8])for(let r=0;r<4;r++){box(lib_,2.2,.12,.7,0x8a5432,x,.9+r*1.1,-3.0,.02);for(let b=0;b<8;b++)box(lib_,.2,.75,.5,SH[(b*3+r*5+(x>0?2:0))%9],x-.85+b*.245,1.35+r*1.1,-3.0,.02)}
const desk=L.G();box(desk,2.4,1.1,.9,0x8a5432,0,.55,0,.05);box(desk,2.5,.1,1.0,0xb9774a,0,1.15,0,.02);for(let b=0;b<3;b++)box(desk,.6,.15,.45,SH[b*2],-.7,1.27+b*.15,0,.02);
const ban=L.sign('SURPRISE,|EVERYBODY!',3.2,1.2,'#ffc629','#e8483c',S,92);
const cake=L.G();box(cake,1.4,.1,1.0,0xffffff,0,1.2,0,.02);box(cake,1.2,.5,.8,0xff7fb5,0,1.5,0,.05);box(cake,1.25,.08,.85,0xffffff,0,1.76,0,.02);for(let i=0;i<5;i++)box(cake,.06,.25,.06,0xffd34d,-.4+i*.2,1.92,0,.01);
const shh=L.sign('SHHH',.9,.45,'#25222f','#ffd928',S,110);
/* notes */
const note=L.sign('LIBRARY|AT SIX|SHHH',1.3,1.3,'#fff6d6','#25222f',S,86);
const big=L.sign('MY SECRET:|I SING IN|THE BATH',2.6,2.0,'#fff6d6','#e8483c',S,96);
const at=(g,x,y,z,s=1,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.set(0,ry,0);return g};
const seat=(p,x,y,z,o={})=>{put(p,x,z,{...o,y});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const library=(k=1)=>{L.indoor();lib_.visible=true;L.dim(k)};
const crowd=(n,f,o={})=>{for(let i=0;i<n;i++){const r=Math.floor(i/5),c=i%5,x=(c-2)*1.05+(r%2)*.5,z=(o.z||-1.2)-r*1.1;put(EX[i],x,z,{s:.92,f:typeof f=='function'?f(i):f,p:o.p||'idle',ry:o.ry||0,jump:o.jump?Math.abs(sn(X.GT*8+i))*o.jump:0,nod:o.nod||0})}};
return{
w_rule(q,U,D){extras(2);at(nw,1.7,0,-1.8,.9,-.2);const b=Math.abs(sn(U*9))*.06;
 put(P.a,-.62,0,{ry:.9,f:'shout',p:'fists',talk:1,lean:.12+b});put(P.b,.62,0,{ry:-.9,f:'shout',p:'hips',talk:1,lean:.12+b});
 say('HI!!',-.6,3.0,.3,.05,.9,1.2);say('HELLO!!',.7,3.0,.3,1.0,.9);
 const c=sm(U/D);cam(lp(-.3,.2,c),2.1,lp(6.4,5.6,c),.3,1.8,-.4);light(0,-1,7)},
w_sec(q,U,D){extras(3);const t=.9;at(meg,-.05,2.05,.15,1,0).rotation.set(0,0,-PI/2);
 put(P.c,-.95,0,{ry:.8,f:'smug',p:'point',talk:U>t});put(P.d,.95,0,{ry:-.6,f:U>t?'shock':'happy',p:U>t?'gasp':'idle',react:t});
 [P.e,P.teacher,P.mail].forEach((p,i)=>put(p,-2+i*2,-3.2,{f:U>t+.3?'shock':'flat',ry:.0,react:t+.3}));
 say('I LIKE YOUR HAT!',.9,3.0,.3,t,.8);
 const c=sm(U/D);cam(lp(.3,-.1,c),2.3,lp(7.0,6.3,c),0,1.8,-1);light(0,-1,8)},
w_bed(q,U,D){L.indoor();bed.visible=true;L.dim(.75);
 seat(K,0,.55,-2.0,{s:.85,f:U>1.2?'shock':'flat',p:'idle',react:1.2});
 put(P.mail,1.6,-.4,{ry:-.6,f:'shout',p:'fists',talk:1,lean:.15,jump:Math.abs(sn(U*7))*.06});
 say('THE END!!',1.4,3.05,-.3,D-1.4,.95);
 const c=sm(U/D);cam(lp(-.4,.1,c),2.4,lp(5.8,5.2,c),.3,1.4,-1.4);light(0,-1,6)},
w_party(q,U,D){L.indoor();room.visible=true;const t=.7;
 crowd(8,i=>U>1.8?'worry':'joy',{p:U>1.8?'idle':'up',z:-1.4,jump:U<1.8?.1:0});
 put(P.e,lp(4.5,1.9,sm(U/t)),1.0,{f:'flat',p:U>1.5?'cross':'idle',ry:U<t?-PI/2:-.5,walk:U<t?6:0});
 say('I KNOW.',1.9,3.0,1.0,1.4,.9);
 const c=sm(U/D);cam(lp(.6,.9,c),2.4,lp(7.4,6.9,c),.6,1.6,-.8);light(0,0,8)},
w_lib1(q,U,D){library();at(desk,0,0,-.6);put(LB,0,-1.5,{f:'flat',p:'idle',nod:.1});
 [P.a,P.b].forEach((p,i)=>put(p,i?2.1:-2.1,.8,{ry:i?-.6:.6,f:'shout',p:'fists',talk:1,lean:.1}));
 say('...',0,3.1,-1.4,.6,1.0);
 const c=sm(U/D);cam(lp(.0,.2,c),2.2,lp(7.4,6.7,c),0,1.7,-.8);light(0,-1,8)},
w_lib2(q,U,D){library();at(desk,0,0,.2);put(LB,0,-.6,{f:'grump',p:'cross',nod:.15});
 put(P.c,-1.9,1.2,{ry:.4,f:'ask',p:'shrug'});put(P.d,1.9,1.2,{ry:-.4,f:'worry',p:'chin'});
 const c=sm(U/D);cam(0,2.0,lp(5.6,5.0,c),0,1.8,-.2);light(0,0,6)},
w_note(q,U,D){extras(2);const k=spring(U-.5,14,9);
 put(K,-.9,.3,{s:.85,ry:.35,f:U>.9?'ask':'flat',p:'up'});at(note,.25,2.4,.5,Math.max(.02,k),-.2);
 put(P.b,1.8,-1.4,{ry:-.4,f:'ask',p:'up'});
 const c=sm(U/D);cam(lp(-.2,.2,c),2.1,lp(5.6,5.0,c),0,1.8,0);light(0,0,6)},
w_hold(q,U,D){extras(0);const ppl=[P.a,P.b,P.c,P.d,P.e];
 ppl.forEach((p,i)=>{const x=(i-2)*1.15,z=-.6+(i%2)*.7;put(p,x,z,{f:i%2?'shock':'worry',p:i%2?'gasp':'fists',ry:-(i-2)*.2,jump:Math.abs(sn(U*6+i*1.3))*.12,sq:Math.abs(sn(U*6+i))*.05})});
 put(K,0,1.4,{s:.85,f:'worry',p:'gasp',jump:Math.abs(sn(U*7))*.14});
 const c=sm(U/D);cam(lp(.4,-.2,c),2.3,lp(7.2,6.5,c),0,1.5,-.2);light(0,0,8)},
w_dark(q,U,D){library(.12);L.night(.15,0x101428);L.lamp.position.set(0,3,5);L.lamp.intensity=6;L.lamp.color.setHex(0x9fb0ff);
 crowd(10,'worry',{z:.6,ry:PI});put(K,-.4,2.0,{s:.85,ry:PI-.2,f:'worry'});
 const c=sm(U/D);cam(lp(-.3,.2,c),2.8,lp(7.8,7.2,c),0,1.5,-1.5);light(0,-1,8)},
w_lights(q,U,D){const t=.45,on=U>t;library(on?1:.12);if(!on){L.night(.15,0x101428)}
 at(ban,0,4.2,-3.15,on?Math.max(.02,spring(U-t,14,9)):1);at(desk,-1.5,0,-1.9);at(cake,-1.5,0,-1.9,1);at(shh,2.4,3.0,-3.1,.9);
 put(LB,.9,-1.4,{f:on?'joy':'flat',p:on?'up':'idle'});
 crowd(10,on&&U>t+.4?'joy':'shock',{z:2.6,ry:PI,p:on?'up':'idle'});put(K,-.4,3.4,{s:.85,ry:PI-.2,f:on?'shock':'worry',p:on?'gasp':'idle'});
 const c=sm(U/D);cam(lp(.2,-.2,c),4.4,lp(9.6,9.0,c),.2,1.6,-1.2);light(0,0,10)},
w_first(q,U,D){library();at(ban,0,4.2,-3.15);at(cake,1.4,0,-1.8,.9);at(desk,1.4,0,-1.8);
 crowd(10,'joy',{z:-.2,p:'up',jump:.18});put(K,0,1.7,{s:.85,f:'joy',p:'up',jump:Math.abs(sn(U*8))*.2});
 X.conf.forEach((m,i)=>{m.visible=true;const v=U*1.5+i*.41;m.position.set(sn(i*7.1)*3.4,5-(v%5),-1+Math.cos(i*3.3)*2.2);m.rotation.set(U*5+i,U*3,i)});
 const c=sm(U/D);cam(lp(-.3,.3,c),2.4,lp(7.6,7.0,c),0,1.8,-.8);light(0,0,8)},
w_ada(q,U,D){library(.8);at(ban,0,4.2,-3.15);L.lamp.position.set(0,3,2);L.lamp.intensity=5;
 put(LB,0,0,{f:'happy',p:'idle',nod:-.05});
 const c=sm(U/D);cam(0,lp(2.0,1.9,c),lp(4.6,3.8,c),0,1.9,0);light(0,0,5)},
w_word(q,U,D){library();at(ban,0,4.2,-3.15);const t=1.0;
 put(LB,0,-.4,{f:'joy',p:'idle',talk:U>t&&U<t+.8,lean:.08});
 [-2.4,-1.5,1.5,2.4].forEach((x,i)=>put(EX[i],x,1.4+(i%2)*.6,{s:.92,ry:PI+(x>0?.5:-.5),f:U>t+.5?'happy':'ask',nod:.15}));
 say('thank you',0,3.0,-.3,t,.55,D);
 const c=sm(U/D);cam(lp(.2,0,c),2.4,lp(6.6,5.8,c),0,1.9,-.4);light(0,0,7)},
x_end(q,U,D){extras(2);const k=spring(U-.6,14,9);
 put(K,-.3,.4,{s:.85,f:'smug',p:'up'});at(big,-.3,3.35,.35,Math.max(.02,k)*.75);
 put(P.a,2.1,-.8,{ry:-.5,f:U>1.4?'joy':'ask',p:U>1.4?'up':'idle',react:1.4});
 const c=sm(U/D);cam(lp(-.2,.3,c),2.2,lp(6.6,6.1,c),0,2.1,0);light(0,0,7)},
}}
