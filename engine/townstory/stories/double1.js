/* LEARN (doubling). In this town, everything doubles at midnight. 1 cookie becomes 2, 2+2=4, 4+4=8. Nobody leaves socks on the floor.
   Grandpa lives alone, nobody writes to him. I leave one note: YOU ARE GREAT. 2, 4, 8 notes; he leaves them all out; after seven nights 128 (2x2x2x2x2x2x2).
   He gives one to every house on the street. The last one comes to my door in his writing: YOU ARE GREAT TOO.
   Open question (never answered): one cookie, ten nights, how many? (1024, not said anywhere) */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,{sph,cyl}=L;
const Yl='#ffd928',Wh='#ffffff',Gr='#7be08a',Bl='#8fd0ff';
L.add('gpa',{skin:0xffcb9c,shirt:0x5f9a6a,stripe:0xe8d9a8,pants:0x6b4a35,hair:0xeceef4,sf:'gl'});const GP=P.gpa;
L.follow('x_end');
/* kitchen */
const kit=L.rm(0xfff0c8,0xd9a066,0xffffff,0xe8b780);box(kit,1.6,1.4,.1,0x18204a,2.4,4.4,-3.28,.02);sph(kit,.25,0xfff6d6,2.7,4.7,-3.2);
const tab=L.G();cyl(tab,1.3,1.3,.12,0xb9774a,0,1.15,0);box(tab,.2,1.1,.2,0x8a5432,0,.55,0);cyl(tab,.95,.9,.05,0xffffff,0,1.24,0);
const clock=L.sign('12:00',1.4,.6,'#25222f','#ffd928',S,120);
/* cookies */
const CK=[...Array(10)].map(()=>{const g=L.G();cyl(g,.22,.22,.07,0xd08a3c,0,0,0);for(let i=0;i<4;i++)box(g,.06,.03,.06,0x4a2f22,sn(i*2.1)*.11,.04,Math.cos(i*2.1)*.11,.01);return g});
const cookies=(n,k=1,born=0)=>{for(let i=0;i<n;i++){const r=Math.floor(i/4),c=i%4,m=Math.min(n,4),x=(c-(m-1)/2)*.5,z=(r-(Math.ceil(n/4)-1)/2)*.5;const g=CK[i];g.visible=true;g.position.set(x,1.3,z);g.rotation.set(0,i,0);g.scale.setScalar(i>=born?Math.max(.02,k):1)}};
/* socks */
const SKS=[...Array(16)].map((_,i)=>{const g=L.G(),c=[0xe8483c,0x3487ea,0xffc629,0x4fc255][i%4];box(g,.22,.08,.6,c,0,0,0,.04);box(g,.22,.08,.28,c,0,0,.38,.04).position.x=.1;return g});
/* house with a step */
const home=L.G();box(home,4,3,3,0x8fc0e8,0,1.5,-1.6,.06);box(home,4.4,.3,3.4,0x8a5432,0,3.1,-1.6,.05);box(home,.9,1.7,.1,0x8a5432,0,1.15,-.08,.03);box(home,1.6,.3,.8,0xd9cfc0,0,.15,.3,.02);box(home,.8,.7,.1,0xfff3a0,1.3,1.9,-.08,.02);
/* notes */
const NT=[...Array(130)].map(()=>{const g=L.G();box(g,.26,.02,.18,0xffffff,0,0,0,.004);box(g,.14,.022,.02,0xff7fb5,0,0,0,.002);return g});
const notes=(n,x0,y0,z0,k=1,born=0,w=8)=>{for(let i=0;i<n;i++){const L_=Math.floor(i/(w*4)),j=i%(w*4),r=Math.floor(j/w),c=j%w,g=NT[i];g.visible=true;g.position.set(x0+(c-(Math.min(n,w)-1)/2)*.3,y0+L_*.03,z0+r*.22);g.rotation.set(0,sn(i*3.1)*.2,0);g.scale.setScalar(i>=born?Math.max(.02,k):1)}};
const note1=L.sign('YOU ARE|GREAT',1.2,.9,'#ffffff','#e8483c',S,110),note2=L.sign('YOU ARE|GREAT TOO|LOVE, GRANDPA',2.0,1.3,'#ffffff','#3487ea',S,70);
const at=(g,x,y,z,s=1,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.set(0,ry,0);return g};
const kitchen=(n=1)=>{L.indoor();kit.visible=true;at(tab,0,0,0);L.dim(n)};
return{
m_rule(q,U,D){kitchen(.55);L.lamp.position.set(0,3.2,2);L.lamp.intensity=10;const t=D-.9,k=U>t?spring(U-t,15,9):0;
 at(clock,0,2.9,-3.2,1.1);cookies(U>t?2:1,k,1);
 const c=sm(U/D);cam(0,lp(2.6,2.4,c),lp(4.6,3.9,c),0,1.7,0,54);light(0,0,5)},
m_one(q,U,D){kitchen();const t=D-1.0,k=U>t?spring(U-t,15,9):0;cookies(U>t?2:1,k,1);put(K,-1.25,.7,{s:.85,ry:.5,f:U>t?'joy':'happy',p:U>t?'up':'point'});
 L.board([['1',Yl],['+',Wh],['1',Yl],['=',Wh],['2',Gr]],spring(U-.4,14,9));
 const c=sm(U/D);cam(lp(-.5,-.3,c),2.8,lp(5.4,4.9,c),-.4,1.2,0,54);light(0,0,6)},
m_four(q,U,D){kitchen();const t=D-1.2,k=U>t?spring(U-t,15,9):0;cookies(U>t?4:2,k,2);put(K,-1.25,.7,{s:.85,ry:.5,f:'happy',p:'point'});
 L.board([['2',Yl],['+',Wh],['2',Yl],['=',Wh],['4',Gr]],spring(U-.4,14,9));
 const c=sm(U/D);cam(lp(-.5,-.3,c),2.8,lp(5.4,4.9,c),-.4,1.2,0,54);light(0,0,6)},
m_eight(q,U,D){kitchen();const t=D-1.2,k=U>t?spring(U-t,15,9):0;cookies(U>t?8:4,k,4);put(K,-1.25,.7,{s:.85,ry:.5,f:U>t?'shock':'happy',p:U>t?'gasp':'point',react:t});
 L.board([['4',Yl],['+',Wh],['4',Yl],['=',Wh],['8',Gr]],spring(U-.4,14,9));
 const c=sm(U/D);cam(lp(-.5,-.3,c),2.8,lp(5.4,4.9,c),-.4,1.2,0,54);light(0,0,6)},
m_sock(q,U,D){L.indoor();kit.visible=true;const n=16;SKS.forEach((g,i)=>{g.visible=true;const a=i*2.4,r=.3+i*.1;g.position.set(Math.cos(a)*r+.6,.05+(i%3)*.08+Math.max(0,(i-6))*.04,sn(a)*r*.6-.3);g.rotation.set(0,a,0)});
 put(P.mail,-1.0,0,{ry:.4,f:'shock',p:'gasp',react:.4});say('NOT AGAIN!',-1.0,3.0,.2,.8,.85);
 const c=sm(U/D);cam(lp(.3,0,c),2.6,lp(6.2,5.6,c),0,1.2,-.3);light(0,0,7)},
m_pa(q,U,D){extras(0);at(home,0,0,-1.4);put(GP,0,-.9,{f:'flat',p:'idle',nod:.15});
 const c=sm(U/D);cam(lp(.3,-.1,c),2.2,lp(6.6,5.8,c),0,1.6,-1);light(0,-1,7)},
m_note(q,U,D){extras(0);at(home,0,0,-1.4);const t=1.0;put(K,lp(-2.4,-.5,sm(U/t)),.6,{s:.85,ry:U<t?PI/2:0,walk:U<t?7:0,f:'happy',p:U>t?'point':'idle'});
 notes(U>t?1:0,0,.33,-1.1,1,0);at(note1,.8,2.4,-.6,Math.max(.02,spring(U-D+1.6,14,9))*.8,-.2);
 const c=sm(U/D);cam(lp(-.3,.1,c),2.1,lp(5.6,5.0,c),0,1.2,-.8);light(0,-1,6)},
m_two(q,U,D){extras(0);at(home,0,0,-1.4);const T3=[D-2.0,D-1.3,D-.6],n=U>T3[2]?8:U>T3[1]?4:U>T3[0]?2:1,b=n/2|0,k=spring(U-(U>T3[2]?T3[2]:U>T3[1]?T3[1]:T3[0]),15,9);
 notes(n,0,.33,-.95,U>T3[0]?k:1,U>T3[0]?b:99,4);put(GP,1.0,-.7,{ry:-.4,f:n>2?'shock':'ask',p:n>4?'gasp':'chin'});
 L.board([['1',n>=1?Yl:Wh],[',',Wh],['2',n>=2?Yl:'#556'],[',',Wh],['4',n>=4?Yl:'#556'],[',',Wh],['8',n>=8?Yl:'#556']],spring(U-.2,14,9));
 const c=sm(U/D);cam(.2,2.3,lp(5.0,4.5,c),.2,.9,-.8,56);light(0,-1,6)},
m_keep(q,U,D){extras(0);at(home,0,0,-1.4);L.night(.4);L.lamp.position.set(1.3,2.2,.4);L.lamp.intensity=8;notes(16,0,.33,-1.0,1,99,8);put(GP,1.15,-.6,{ry:-.5,f:'happy',p:'idle'});
 const c=sm(U/D);cam(lp(-.2,.2,c),2.4,lp(5.4,4.8,c),0,1.0,-.8);light(0,-1,6)},
m_128(q,U,D){extras(0);at(home,0,0,-1.4);notes(128,0,.33,-1.2,1,99,8);put(GP,1.3,.0,{ry:-.5,f:'joy',p:'up'});put(K,-1.3,.4,{s:.85,ry:.5,f:'shock',p:'gasp'});
 L.board([['128',Yl]],spring(U-D+1.8,14,9),170);
 const c=sm(U/D);cam(0,2.8,lp(6.2,5.6,c),0,.9,-.6,56);light(0,-1,6)},
m_share(q,U,D){extras(0);const ppl=[P.a,P.b,P.c,P.d,P.e,P.teacher];ppl.forEach((p,i)=>{const x=(i-2.5)*1.1,z=-1.2+(i%2)*.6,got=U>.5+i*.3;put(p,x,z,{f:got?'joy':'happy',p:got?'up':'idle'});if(got){const g=NT[i];g.visible=true;g.position.set(x,2.9,z+.1);g.rotation.set(1.3,0,0);g.scale.setScalar(2)}});
 put(GP,lp(-3.2,2.8,sm(U/D)),1.0,{ry:PI/2,walk:7,f:'joy',p:'wave'});
 const c=sm(U/D);cam(lp(-.3,.3,c),2.4,lp(7.6,7.0,c),0,1.6,-.6);light(0,-1,8)},
m_back(q,U,D){extras(0);at(home,0,0,-1.4);put(K,0,.2,{s:.85,f:U>D-1.6?'joy':'ask',p:'up'});at(note2,0,2.5,.4,Math.max(.02,spring(U-.6,14,9))*.85);
 const c=sm(U/D);cam(0,2.1,lp(5.2,4.6,c),0,1.8,0);light(0,0,6)},
x_end(q,U,D){kitchen();cookies(1,1,9);put(K,-1.25,.7,{s:.85,ry:.5,f:'ask',p:'shrug'});
 L.board([['10',Bl],['NIGHTS',Wh],['= ?',Gr]],spring(U-.3,14,9),110);
 const c=sm(U/D);cam(lp(-.5,-.3,c),2.8,lp(5.4,4.9,c),-.4,1.2,0,54);light(0,0,6)},
}}
