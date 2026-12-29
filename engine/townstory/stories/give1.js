/* In this town, you must give something away before you buy anything.
   Sister gives away the narrator for a bike, Mom buys him back for one sock, everybody hoards old stuff just in case.
   Except old Mister Moss: empty house, never buys, people say he is poor. Yet every morning a gift is on every doorstep.
   At night the narrator sees Moss leaving his last thing: he gave everything away so everyone could always buy bread.
   The town lines up at his door; his house is full again. Payoff: I gave him my kite, Mom says I am worth two socks now. */
import lib from './lib.js';
export default X=>{const L=lib(X),{S,P,K,box,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,ab=Math.abs,{cyl,sph}=L;
L.add('moss',{skin:0xf0c4a0,shirt:0x8a8f9a,pants:0x5a5f74,hair:0xf2f2f6,stripe:0xb9bec8});{const u=P.moss.u;box(u.hd,.7,.22,.16,0xffffff,0,.02,.36,.07);box(u.hd,.44,.16,.14,0xffffff,0,-.12,.36,.06);for(const s of[-1,1])box(u.hd,.24,.09,.08,0xffffff,s*.2,.62,.38,.03)}
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
L.add('baker',{skin:0xc98a5e,shirt:0xffffff,sleeve:0xffffff,pants:0x4a5a8a,hair:0x1c1818,stripe:0xffc629});
const MS=P.moss,MO=P.mom,BK=P.baker;
const SK=[0xffd3ad,0x7a4d32,0xe8b48a,0xc98a5e,0x8a5a3c,0xffcb9c],HR=[0xd9b25a,0x1c1818,0x9a4f22,0x2a1a14,0x5a3a22,0xb5562a];
const SH=[0xe8483c,0x3487ea,0xffc629,0x9a5be0,0x4fc255,0xff7fb5,0xff9a4d,0x12b5a6,0x8a6a54];
const EX=[...Array(10)].map((_,i)=>L.add('gx'+i,{skin:SK[(i*5)%6],shirt:SH[(i*7)%9],stripe:0xffffff,pants:[0x2a2e40,0x4a5a8a,0x5a4a3a][i%3],hair:HR[(i*3)%6],long:i%3==0?1:0}));
L.follow('x_end');
const at=(g,x,y,z,s=1,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(Math.max(.02,s));g.rotation.set(0,ry,0);return g};
/* gift boxes */
const GC=[[0xe8483c,0xffd928],[0x3487ea,0xffffff],[0x4fc255,0xff7fb5],[0x9a5be0,0xffd928],[0xffc629,0xe8483c],[0xff7fb5,0x3487ea]];
const mkGift=(i)=>{const g=L.G(),[a,b]=GC[i%6];box(g,.6,.5,.6,a,0,.25,0,.04);box(g,.64,.1,.64,b,0,.53,0,.02);box(g,.12,.52,.64,b,0,.26,0,.01);box(g,.64,.52,.12,b,0,.26,0,.01);sph(g,.12,b,-.1,.62,0);sph(g,.12,b,.1,.62,0);return g};
const GF=[...Array(24)].map((_,i)=>mkGift(i));
/* bread loaf */
const mkLoaf=()=>{const g=L.G();sph(g,.3,0xd99a4e,0,0,0,1.6,.8,1);box(g,.06,.06,.4,0xf2d29a,-.15,.22,0,.02);box(g,.06,.06,.4,0xf2d29a,.15,.22,0,.02);return g};
const BR=[mkLoaf(),mkLoaf()];
/* socks */
const mkSock=c=>{const g=L.G();box(g,.22,.55,.2,c,0,.27,0,.06);box(g,.22,.2,.4,c,0,0,.1,.06);box(g,.24,.1,.22,0xffffff,0,.55,0,.03);return g};
const SO=[mkSock(0xe8483c),mkSock(0x3487ea)];
/* kite */
const kite=L.G();{const m=box(kite,.9,.9,.06,0xffc629,0,0,0,.02);m.rotation.z=PI/4;const n=box(kite,.06,1.2,.07,0xe8483c,0,0,.02,.01);const o=box(kite,1.2,.06,.07,0xe8483c,0,0,.02,.01);for(let i=0;i<3;i++)box(kite,.18,.12,.04,0x3487ea,0,-.8-i*.3,0,.02)}
/* shop */
const shop=L.rm(0xffe2b8,0xc9925a,0xffffff,0xb57f4a);
const counter=L.G();box(counter,3.4,1.1,.9,0xb9774a,0,.55,0,.05);box(counter,3.5,.12,1.0,0x8a5432,0,1.12,0,.03);
for(let r=0;r<2;r++)for(let i=0;i<5;i++){const g=mkLoaf();g.visible=true;shop.add(g);g.position.set(-2.2+i*1.1,1.6+r*1.2,-3.0)}
for(let r=0;r<2;r++)box(shop,6,.1,.6,0x8a5432,0,1.25+r*1.2,-3.0,.02);
const rule=L.sign('GIVE ONE|THEN BUY',2.4,1.1,'#e8483c','#ffffff',S,100);
/* lawn sign and box */
const free=L.sign('FREE|BROTHER',1.3,.9,'#ffffff','#e8483c',S,110);
const crate=L.G();box(crate,1.4,.8,1.1,0xc9925a,0,.4,0,.03);box(crate,1.45,.08,1.15,0x9a6a44,0,.8,0,.01);
const fence=L.G();for(let i=0;i<12;i++)box(fence,.18,1.0,.1,0xffffff,-6+i*1.1,.5,0,.02);box(fence,13,.12,.08,0xffffff,0,.7,.02,.01);
/* junk */
const junk=L.G();{const c=[0xb9774a,0xc9925a,0x9a6a44,0xd9a066];for(let i=0;i<9;i++){const w=.9-(i%3)*.15;box(junk,w,.5,.7,c[i%4],((i*.37)%.3)-.15,.25+i*.5,0,.03).rotation.y=sn(i*3)*.3}}
const lamp_=L.G();cyl(lamp_,.06,.06,1.4,0x25222f,0,.7,0);cyl(lamp_,.2,.4,.4,0xffc629,0,1.5,0);
/* empty room */
const room=L.rm(0xd8dce4,0xb9a58a,0xffffff);const stool=L.G();cyl(stool,.4,.4,.12,0x8a5432,0,.9,0);for(const[a,b]of[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])box(stool,.08,.9,.08,0x8a5432,a,.45,b,.01);
const win=L.G(room);box(win,1.6,1.5,.08,0xffffff,1.8,2.8,-3.28,.02);box(win,1.4,1.3,.1,0x9fdcff,1.8,2.8,-3.26,.02);
/* house front */
const house=L.G();box(house,6,4.4,.3,0x8fc7e8,0,2.2,-.15,.02);box(house,1.3,2.3,.12,0x8a5432,0,1.15,.02,.03);sph(house,.07,0xffd928,.42,1.15,.1);box(house,2.2,.25,1.0,0xb0b6c0,0,.12,.45,.03);box(house,1.3,1.1,.1,0x9fdcff,-2,2.4,.02,.02);box(house,1.3,1.1,.1,0x9fdcff,2,2.4,.02,.02);
const door=L.G();box(door,1.3,2.3,.12,0x8a5432,.65,1.15,0,.03);
const mossSign=L.sign('MOSS',1.1,.45,'#ffffff','#25222f',house,110);mossSign.position.set(0,2.75,.05);
/* night window glow for the hidden kid */
const night=(k=.25)=>{L.night(k);L.lamp.position.set(0,2.6,2.2);L.lamp.intensity=7+sn(X.GT*12)*.4;L.lamp.color.setHex(0xffd9a0)};
const gifts=(n,x0,z0,cols=6,sp=.75,y0=0,k=1)=>{for(let i=0;i<n;i++){const r=Math.floor(i/cols),c=i%cols;at(GF[i],x0+(c-(cols-1)/2)*sp,y0+r*.62,z0-r*.08,k)}};
const shopSet=()=>{L.indoor();shop.visible=true;at(counter,0,0,-.4);at(rule,-1.5,3.6,-3.2)};
return{
g_rule(q,U,D){shopSet();const t=1.6,h=sm((U-t)*3);
 put(BK,.3,-1.5,{f:U>t?'joy':'flat',p:'point',talk:U>t+.2&&U<t+1});put(P.a,-1.3,1.1,{ry:PI-.7,p:'plead'});
 at(GF[0],lp(-1.0,-.2,h),1.18+(1-h)*.2,lp(.6,-.3,h),.9);at(BR[0],lp(.6,-.9,sm((U-t-.9)*3)),1.35,lp(-.6,.5,sm((U-t-.9)*3)),.9);
 const c=sm(U/D);cam(lp(.9,.6,c),2.6,lp(7.4,6.8,c),-.3,2.1,-1);light(0,-1,7)},
g_pup(q,U,D){extras(2);at(fence,0,0,-2.6);const t=1.3,k=spring(U-t,14,9);
 at(crate,0,0,.2);put(K,0,.2,{s:.82,y:.35,f:U>t?'grump':'flat',p:'cross'});
 at(free,0,1.0,.85,Math.max(.02,k)*.9);
 put(P.c,1.7,-.4,{s:.9,ry:-.45,f:'joy',p:'wave'});
 const c=sm(U/D);cam(lp(.4,.1,c),2.0,lp(6.0,5.3,c),.2,1.5,0);light(0,0,6)},
g_sock(q,U,D){extras(2);at(fence,0,0,-2.6);const t=1.0,h=sm((U-t)*2.5);
 put(MO,-1.3,0,{ry:.5,f:U>t+.5?'smug':'happy',p:'plead'});at(SO[0],lp(-.9,.2,h),1.15,lp(.55,.35,h),.9);
 put(P.e,1.3,-.1,{ry:-.5,f:'happy',p:'idle'});
 put(K,lp(.6,-.4,sm((U-t-.6)*2)),.9,{s:.82,f:'flat',p:'idle',ry:-.2,walk:U>t+.6&&U<t+1.1?5:0});
 const c=sm(U/D);cam(0,2.1,lp(6.2,5.5,c),0,1.6,0);light(0,0,6)},
g_junk(q,U,D){extras(3);const b=X.spring(U-.2,6,3);
 put(P.mail,0,0,{f:'worry',p:'up',walk:3,nod:.2});at(junk,0,2.45,.1,.9).rotation.z=sn(U*3)*.05;
 at(lamp_,-1.9,0,-.8,1.3);put(P.b,1.9,-.6,{ry:-.4,f:'smug',p:'hips'});at(GF[1],2.3,0,.2,1.2);at(GF[2],2.9,0,-.4,1);at(GF[3],2.5,.62,.1,.9);
 const c=sm(U/D);cam(lp(.3,0,c),2.8,lp(8.0,7.3,c),0,2.7,0);light(0,0,8)},
g_moss(q,U,D){L.indoor();room.visible=true;at(stool,-.9,0,-.8);L.dim(.8);
 put(MS,.4,-.3,{f:'happy',p:'idle',ry:-.15,nod:.05});
 const c=sm(U/D);cam(lp(-.4,.2,c),2.3,lp(7.2,6.2,c),0,1.8,-.8);light(0,-1,7)},
g_poor(q,U,D){extras(2);at(house,0,0,-3.2);mossSign.visible=true;
 put(MS,0,-1.8,{s:1,f:'happy',p:'wave'});
 put(P.a,-1.6,1.0,{ry:PI-.4,f:'worry',p:'chin'});put(P.d,1.6,1.0,{ry:PI+.4,f:'ask',p:'shrug'});
 say('POOR MAN.',1.5,3.0,1.0,1.2,.85);
 const c=sm(U/D);cam(lp(.2,-.2,c),2.3,lp(7.0,6.3,c),0,1.8,-.8);light(0,-1,8)},
g_gift(q,U,D){extras(0);const t=.6,o=sm((U-t)*2.5);
 at(house,0,0,-.8);mossSign.visible=false;at(door,-.65,0,-.62).rotation.y=-o*1.6;
 put(K,0,lp(-1.4,-.6,o),{s:.82,f:U>t+.8?'shock':'flat',p:U>t+.8?'gasp':'idle',react:t+.8});
 at(GF[4],0,.25,.05,1);
 const c=sm(U/D);cam(lp(.5,.1,c),1.8,lp(5.0,4.4,c),0,1.2,-.4);light(0,0,6)},
g_night(q,U,D){extras(0);night(.22);at(house,0,0,-.8);mossSign.visible=false;
 put(K,-3.35,.1,{s:.82,ry:.5,f:'worry',p:'idle',lean:.15,nod:.1,look:sn(U*2)});
 const c=sm(U/D);cam(lp(-1.2,-1.6,c),2.2,lp(6.6,5.8,c),-2.0,1.7,-.6);light(0,-1,7)},
g_him(q,U,D){extras(0);night(.22);at(house,0,0,-1.8);mossSign.visible=false;const t=.4,b=sm((U-t)*1.6);
 put(MS,.9,-.6,{ry:-PI/2-.5,f:'happy',nod:lp(.1,.55,b),lean:.25*b,p:'plead'});at(GF[5],lp(.45,.25,b),lp(1.15,.25,b),lp(-.4,-1.15,b),1);
 put(K,-2.1,-.9,{s:.82,ry:.5,f:'shock',p:'gasp',lean:.15,react:1.2});
 const c=sm(U/D);cam(lp(.4,0,c),2.1,lp(6.6,6.0,c),-.7,1.5,-1.4);light(0,-1,7)},
g_why(q,U,D){shopSet();const t=1.6,h=sm((U-t)*3);
 put(BK,-.3,-1.5,{f:'joy',p:'idle'});put(P.e,1.2,1.0,{s:.8,ry:PI+.7,p:'plead',f:'joy'});
 at(GF[6],lp(.9,.2,h),1.18,lp(.6,-.3,h),.8);at(BR[1],lp(-.3,.9,sm((U-t-.8)*3)),1.35,lp(-.6,.45,sm((U-t-.8)*3)),.9);
 const c=sm(U/D);cam(lp(-.8,-.5,c),2.4,lp(6.8,6.2,c),.1,1.9,-.6);light(0,-1,7)},
g_town(q,U,D){extras(0);at(house,0,0,-3.4);mossSign.visible=true;at(door,-.65,0,-3.22).rotation.y=-1.4;
 put(MS,1.35,-2.3,{ry:.8,f:U>1?'shock':'ask',p:U>1?'gasp':'idle',react:1});
 EX.forEach((p,i)=>{const z=-.9+i*.9,x=sn(i*1.7)*.25;put(p,x+(i%2?.55:-.55),z,{s:.92,ry:PI,p:'plead',jump:ab(sn(X.GT*6+i))*.06});at(GF[7+i],x+(i%2?.55:-.55),1.15,z-.55,.75)});
 const c=sm(U/D);cam(lp(4.5,3.8,c),3.2,lp(4.2,3.4,c),.4,1.6,-1.4,56);light(0,-1,10)},
g_full(q,U,D){L.indoor();room.visible=true;at(stool,-.9,0,-.8);
 gifts(18,0,-1.9,6,.75,0,spring(U-.2,12,8));
 put(MS,0,.6,{f:'joy',p:'up',jump:ab(sn(U*8))*.1});
 const c=sm(U/D);cam(lp(.3,-.1,c),2.4,lp(6.8,6.2,c),0,1.8,-.8);light(0,-1,7)},
x_end(q,U,D){extras(2);at(fence,0,0,-2.6);const t=1.6;
 put(MS,-1.5,-.4,{ry:.4,f:'joy',p:'up'});at(kite,-1.5,3.7+sn(U*2)*.1,-.2,.9).rotation.z=sn(U*1.5)*.15;
 put(K,0,.4,{s:.82,f:'smug',p:'hips'});
 put(MO,1.25,0,{ry:-.4,f:U>t?'joy':'happy',p:'up'});
 if(U>t){const k=spring(U-t,14,9);at(SO[0],.75,3.3,.1,k*.9);at(SO[1],1.55,3.3,.1,k*.9)}
 const c=sm(U/D);cam(lp(-.2,0,c),2.3,lp(6.8,6.2,c),0,2.1,0);light(0,0,7)},
}}
