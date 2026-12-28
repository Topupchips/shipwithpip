/* In this town, nobody sits down until everybody has a chair. Grandpa has stood at every party for forty years ("his legs like it").
   Discovery: one chair short at my party, and grandpa quietly slides his chair to a kid nobody knew. He was always the one without.
   Warm end: everybody brings two chairs to his birthday, and he sits for the first time in forty years. Payoff: I carry a spare chair everywhere. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,plane,textTex,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,{sph,cyl}=L;
const W=0xeceef4;
L.add('gpa',{skin:0xffcb9c,shirt:0x5f9a6a,stripe:0xe8d9a8,pants:0x6b4a35,hair:W,sf:'gl'});const GP=P.gpa;
L.add('nk',{skin:0x8a5a3c,shirt:0xffc629,pants:0x3487ea,hair:0x1c1818});
const SK=[0xffd3ad,0x7a4d32,0xe8b48a,0xc98a5e,0x8a5a3c,0xffcb9c],HR=[0xd9b25a,0x1c1818,0x9a4f22,0x2a1a14,0x5a3a22,0xb5562a,W];
const SH=[0xe8483c,0x3487ea,0xffc629,0x9a5be0,0x4fc255,0xff7fb5,0xff9a4d,0x12b5a6,0x8a6a54];
const EX=[...Array(24)].map((_,i)=>L.add('ex'+i,{skin:SK[(i*5)%6],shirt:SH[(i*7)%9],stripe:0xffffff,pants:[0x2a2e40,0x4a5a8a,0x5a4a3a][i%3],hair:HR[(i*3)%7],long:i%3==0?1:0}));
L.follow('x_end');
/* a pool of chairs */
const mk=(c=0x8a5432)=>{const g=L.G();box(g,1.0,.14,.85,c,0,.62,0,.05);box(g,1.0,1.2,.13,c,0,1.2,-.42,.05);for(const s of[-1,1])for(const z of[-.33,.33])box(g,.11,.62,.11,0x6b4020,s*.42,.31,z);return g};
const CC=[0x8a5432,0xd1454f,0x3487ea,0x4fc255,0xffc629,0x9a5be0];
const CH=[...Array(40)].map((_,i)=>mk(CC[i%6]));let ci=0;
const chair=(x,z,o={})=>{const g=CH[ci++];if(!g)return;g.visible=true;g.position.set(x,o.y||0,z);g.rotation.set(o.rx||0,o.ry||0,o.rz||0);g.scale.setScalar(o.s||1);return g};
const seat=(p,x,z,o={})=>{const s=o.s||1;chair(x,z,{ry:o.ry||0,s});put(p,x+sn(o.ry||0)*.05,z+Math.cos(o.ry||0)*.05,{...o,y:.02*s});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
/* sets */
const room=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);
const tab=L.G();box(tab,5.2,.16,1.5,0xb9774a,0,1.1,0,.04);box(tab,5.3,.04,1.6,0xffffff,0,1.19,0,.01);for(const s of[-1,1])for(const z of[-.6,.6])box(tab,.14,1.1,.14,0x8a5432,s*2.4,.55,z);
const party=L.G();for(let i=0;i<7;i++){const b=sph(party,.32,SH[i],-3+i,3.6+(i%2)*.4,-3.1,1,1.2,1);}const ban=L.sign('HAPPY BIRTHDAY',2.6,.6,'#ff7fb5','#ffffff',party,58);ban.position.set(0,4.6,-3.2);
const gban=L.sign('HAPPY BIRTHDAY|GRANDPA',2.6,1.0,'#4fc255','#ffffff',S,62);
const cake=L.G();box(cake,.9,.1,.9,0xb9774a,0,1.15,0,.02);box(cake,.1,1.1,.1,0x8a5432,0,.55,0);cyl(cake,.45,.45,.4,0xffffff,0,1.4,0);cyl(cake,.47,.47,.08,0xff7fb5,0,1.56,0);for(let i=0;i<5;i++)box(cake,.05,.22,.05,0xffd34d,-.24+i*.12,1.72,0,.01);
/* bus inside */
const bus=L.G();box(bus,6,.2,16,0x5a5f74,0,-.1,-3,.02);for(const s of[-1,1]){box(bus,.2,4,16,0xffc629,s*3,2,-3,.02);for(let i=0;i<5;i++)box(bus,.22,1.1,1.8,0x9fdcff,s*3,2.4,-9+i*3,.02)}box(bus,6,.2,16,0xfff3df,0,4,-3,.02);box(bus,6,4,.2,0xffc629,0,2,-11,.02);
for(const s of[-1,1])box(bus,.06,.06,14,0xb0b6c0,s*.8,3.5,-3,.01);
const BS=[];for(let r=0;r<4;r++)for(const x of[-2.2,-1.3,1.3,2.2])BS.push([x,-7+r*1.9]);
/* cinema: screen behind camera lights the faces blue */
const cin=L.G();box(cin,14,.2,16,0x3a2a4a,0,-.1,-3,.02);box(cin,14,9,.2,0x2a1f3a,0,4.4,-10,.02);for(let r=0;r<4;r++)box(cin,14,.3*r,1.9,0x3a2a4a,0,.15*r,-1.2-r*1.9,.02);
const CS=[];for(let r=0;r<4;r++)for(let c=0;c<6;c++)CS.push([(c-2.5)*1.15,-1.2-r*1.9,.3*r]);
const clockS=L.sign('3 HOURS LATER',2.6,.6,'#25222f','#ffd928',S,80);
const pop=L.G();box(pop,.3,.4,.3,0xe8483c,0,0,0,.03);sph(pop,.16,0xfff6d6,0,.25,0,1.2,.6,1.2);
/* street outside */
const yard=()=>{extras(2)};
const home=(k=1)=>{L.indoor();room.visible=true;L.dim(k);L.lamp.color.setHex(0xffdca6)};
return{
c_rule(q,U,D){ci=0;home();const ppl=[P.a,P.b,P.c,P.d];
 ppl.forEach((p,i)=>{const x=-1.65+i*.9;chair(x,.55,{s:.9});put(p,x,-.45,{f:'grump',p:i%2?'cross':'hips',ry:.15,look:1})});
 put(P.e,1.95,.7,{f:U>1.2?'worry':'ask',p:U>1.2?'plead':'shrug',ry:-.5,react:1.2});
 const c=sm(U/D);cam(lp(.0,.2,c),2.2,lp(7.8,7.2,c),.15,1.4,-.1,56);light(0,0,8)},
c_bus1(q,U,D){ci=0;L.indoor();bus.visible=true;L.dim(.95);BS.forEach(([x,z],i)=>seat(EX[i],x,z,{s:.85,f:'happy',p:'idle',hy:sn(U*3+i)*.05}));
 put(K,0,-.2,{s:.85,f:U>1?'worry':'flat',p:'up',react:1});X.shake=.02*Math.abs(sn(U*7));
 const c=sm(U/D);cam(lp(-.2,.2,c),2.4,lp(4.6,4.1,c),0,1.6,-3,60);light(0,-3,8)},
c_bus2(q,U,D){ci=0;L.indoor();bus.visible=true;L.dim(.95);BS.forEach(([x,z],i)=>{chair(x,z,{s:.85});put(EX[i],x,z-.6,{s:.85,f:i%3?'flat':'grump',p:'up',hy:sn(U*7+i)*.08,lean:sn(U*7)*.06})});
 put(K,0,-.2,{s:.85,f:'smug',p:'up',hy:sn(U*7)*.08});X.shake=.06*Math.abs(sn(U*7));
 const c=sm(U/D);cam(lp(.3,-.2,c),2.6,lp(4.6,4.0,c),0,1.7,-3,60);light(0,-3,8)},
c_cin1(q,U,D){ci=0;L.indoor();L.night(.6,0x1a1430);cin.visible=true;L.lamp.position.set(0,3,5);L.lamp.intensity=7;L.lamp.color.setHex(0x9fd0ff);
 CS.forEach(([x,z,y],i)=>{chair(x,z,{y,s:.8});const p=EX[i];put(p,x,z+.04,{s:.8,y:y+.02*.8,f:U>1.1?'shock':'happy',p:'idle',react:1.1});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3});
 put(P.mail,lp(5.5,1.9,sm(U/1.0)),1.6,{s:.8,f:'worry',p:U>1?'plead':'idle',ry:-PI/2*(U<1?1:0)-.5*(U>1?1:0),walk:U<1?7:0});
 const c=sm(U/D);cam(lp(.6,.9,c),2.8,lp(7.2,6.6,c),.6,1.2,-3,58);light(0,-2,10)},
c_cin2(q,U,D){ci=0;L.indoor();L.night(.6,0x1a1430);cin.visible=true;L.lamp.position.set(0,3,5);L.lamp.intensity=7;L.lamp.color.setHex(0x9fd0ff);
 CS.forEach(([x,z,y],i)=>{chair(x,z,{y,s:.8});put(EX[i],x,z-.5,{s:.8,y,f:i%2?'flat':'grump',p:i%4==0?'cross':'idle',tilt:sn(U*2+i)*.08,nod:.2})});
 put(P.mail,1.9,1.6,{s:.8,f:'worry',p:'shrug',ry:-.4});clockS.visible=true;clockS.position.set(0,4.0,-6);clockS.scale.setScalar(1.9*spring(U-.2,14,9));
 const c=sm(U/D);cam(lp(.9,.4,c),3.0,lp(7.6,7.0,c),.4,1.6,-3,60);light(0,-2,10)},
c_gpa1(q,U,D){ci=0;home();party.visible=true;const pp=[P.a,P.b,P.c,P.d];
 pp.forEach((p,i)=>seat(p,-2.2+i*1.05,-.6+(i%2)*.3,{f:'joy',p:'idle',talk:sn(U*3+i)>.3}));
 put(GP,2.1,.6,{f:'happy',p:'idle',ry:-.4});
 const c=sm(U/D);cam(lp(-.2,.2,c),2.3,lp(7.4,6.8,c),0,1.5,-.2,58);light(0,0,8)},
c_gpa2(q,U,D){ci=0;home();party.visible=true;const t=1.0;
 put(GP,0,.4,{f:U>t?'smug':'happy',p:U>t?'hips':'idle',jump:U>t&&U<t+.6?Math.abs(sn((U-t)*10))*.12:0,talk:U<t+.2});
 say('MY LEGS LOVE IT!',0,2.65,.4,.2,.75,D-.2);
 const c=sm(U/D);cam(lp(.1,-.1,c),2.0,lp(5.4,4.9,c),0,1.75,0);light(0,0,6)},
c_see1(q,U,D){ci=0;home();party.visible=true;const kids=[P.a,P.c,P.e,EX[2],EX[5],EX[8]];
 for(let i=0;i<5;i++)chair(-2.4+i*1.2,-1.4);kids.forEach((p,i)=>put(p,-3.0+i*1.2,-.4,{s:.85,f:'happy',p:'idle'}));
 const n=Math.min(6,Math.floor(U*3));put(K,lp(-2.5,1.5,sm(U/(D-.6))),1.3,{s:.85,f:U>D-1?'worry':'ask',p:'point',ry:PI-.2});
 say('ONE SHORT',1.4,2.4,1.3,D-1.2,.8);
 const c=sm(U/D);cam(lp(-.3,.3,c),2.6,lp(7.4,6.8,c),0,1.3,-.6,58);light(0,0,8)},
c_see2(q,U,D){ci=0;home();party.visible=true;const t=1.2,k=sm((U-t)/.8);
 chair(lp(1.0,-.3,k),-.6,{ry:-.2});put(GP,lp(1.3,1.7,k),-1.0,{f:'happy',p:k>.1&&k<.95?'point':'idle',ry:-.5,walk:k>0&&k<1?5:0});
 put(P.nk,-.6,-.4,{s:.85,f:k>.9?'joy':'worry',p:k>.9?'up':'idle',ry:.3,react:t+.8});
 put(K,-1.9,1.6,{s:.85,f:U>t+.5?'shock':'flat',p:U>t+.5?'gasp':'idle',ry:.5,react:t+.5});
 const c=sm(U/D);cam(lp(-.6,-.2,c),2.3,lp(6.4,5.8,c),0,1.4,-.4,58);light(0,0,8)},
c_see3(q,U,D){ci=0;home(.6);L.lamp.position.set(2.6,3.2,.6);L.lamp.intensity=9;tab.visible=true;tab.position.set(-.8,0,-.6);
 const pp=[P.a,P.b,P.c,P.d,P.e];pp.forEach((p,i)=>seat(p,-2.8+i*1.0,-1.6,{f:'joy',p:'idle',talk:sn(U*3+i)>.2}));
 put(GP,2.6,-.4,{f:'happy',p:'idle',ry:-.3,nod:-.05});
 const c=sm(U/D);cam(lp(1.4,.2,c),lp(2.2,2.8,c),lp(4.6,8.4,c),lp(2.2,.4,c),1.6,-.8,56);light(0,0,8)},
c_bday1(q,U,D){ci=0;extras(0);for(let i=0;i<9;i++){const p=[P.a,P.b,P.c,P.d,P.e,P.teacher,P.mail,EX[1],EX[4]][i],x=(i-4)*1.05,z=lp(-6,-1,sm(U/D))-(i%2)*1.1;
  put(p,x,z,{s:.9,f:'joy',p:'up',walk:7});chair(x,z,{y:2.1,s:.55});chair(x+.45,z+.25,{y:.5,s:.6})}
 const c=sm(U/D);cam(lp(-.4,.4,c),2.6,lp(7.5,7.0,c),0,2.0,-2,58);light(0,-2,10)},
c_bday2(q,U,D){ci=0;home();gban.visible=true;gban.position.set(0,4.4,-3.2);const t=1.6,s=U>t+.4;
 const pp=[P.a,P.b,P.c,K,P.nk,P.d,P.e,P.teacher];pp.forEach((p,i)=>{const sd=i<4?-1:1,j=i%4,x=sd*(1.5+j*.85),z=-1.0+j*.55,sc=p==K||p==P.nk?.85:1,ry=-sd*.35;if(s)seat(p,x,z,{s:sc,f:'joy',p:'up',ry});else{chair(x,z,{ry});put(p,x,z+.55,{s:sc,f:'happy',p:'idle',ry})}});
 cake.visible=true;cake.position.set(.8,0,-1.1);cake.scale.setScalar(.8);
 if(U>t)seat(GP,0,-1.5,{f:'joy',p:U>t+.3?'up':'idle'});else{chair(0,-1.5);put(GP,lp(-1.0,0,sm(U/t)),-.9,{f:'happy',p:'idle',walk:U<t?4:0})}
 X.conf.forEach((m,i)=>{m.visible=U>t;const v=(U-t)*1.5+i*.41;m.position.set(sn(i*7.1)*3.2,5-(v%5),-1+Math.cos(i*3.3)*2.2);m.rotation.set(U*5+i,U*3,i)});
 const c=sm(U/D);cam(lp(.4,-.3,c),2.6,lp(7.6,6.9,c),0,1.5,-.8,58);light(0,0,8)},
x_end(q,U,D){ci=0;extras(2);put(K,0,lp(.8,.2,sm(U/D)),{s:.85,f:'smug',p:'hips',walk:U<D-1.6?6:0});
 const g=chair(0,lp(.8,.2,sm(U/D)),{y:2.0+(U<D-1.6?Math.abs(sn(U*12))*.04:0),s:.55});
 const c=sm(U/D);cam(lp(-.6,.6,c),1.9,lp(5.4,4.8,c),0,1.4,0,56);light(0,0,6)},
}}
