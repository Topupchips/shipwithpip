/* ECHO, EPISODE 6 (original hero): Grandma said ask your mom. Mom walked into sounds too, long ago; the last sound she ever used was Wren's first cry
   (the jar Grandma kept in ep 5), then she stopped so she could hear every sound Wren made. That night at the winter fair the lights go out and the big
   wheel stops with twenty people at the top. Wren walks into the fair music (planted: it plays from the top of the wheel). Up top she needs a big sound
   from the ground: Mom gets the whole town clapping, Wren walks everyone into it. Cost: Wren can never hear clapping again.
   Warm end: Mom waves both hands up high, and now the whole town cheers for Wren that way. Hook: birds sing at her window, a sound she gave up in ep 1. */
import cast from './echocast.js';
export default X=>{const L=cast(X),{T,P,box,plane,textTex,put,cam,light,say,sm,lp,sn}=X,PI=Math.PI,{cyl,sph}=L;
const KC=[[0xffd3ad,0xe8483c,0xd9b25a],[0x7a4d32,0x4a6fd0,0x1c1818],[0xe8b48a,0xff7fb5,0x9a4f22],[0xc98a5e,0x4fc255,0x2a1a14],[0xffd3ad,0xffc629,0x5a3a22],[0x8a5a3c,0x9a5be0,0x1c1818],
 [0xffcb9c,0x12b5a6,0xd9b25a],[0xe8b48a,0xff9a4d,0x2a1a14],[0x7a4d32,0xe8483c,0x1c1818],[0xffd3ad,0x3487ea,0x9a4f22],[0xc98a5e,0xffffff,0x2a1a14],[0xffcb9c,0x46b455,0x5a3a22],
 [0x8a5a3c,0xff6f91,0xeceef4],[0xffd3ad,0x5a5f74,0x2a1a14],[0xe8b48a,0x12b5a6,0x1c1818],[0x7a4d32,0xffd34d,0x2a1a14],[0xffcb9c,0xa77bf3,0xd9b25a],[0xc98a5e,0xe8483c,0xeceef4],[0xffd3ad,0x45bdf0,0x5a3a22],[0x8a5a3c,0xff9a4d,0x1c1818]];
const KD=KC.map(([s,c,h],i)=>L.add('fk'+i,{skin:s,shirt:c,pants:[0x3d4a7a,0x434a64,0x5a4a3a][i%3],hair:h,long:i%3==0?1:0}));
const W=P.wren,M=P.wmom;
L.follow('x_end','FOLLOW FOR EPISODE 7',{y:880});
const GOLD=0xffd34d,MUS=0xff7fb5,CLAP=0x7fd6ff,BIRD=0x9fe08a;
const glowM=c=>new T.MeshBasicMaterial({color:c,fog:false});
/* kitchen, from the cast */
const kitchen=(k=.95)=>{L.indoor();L.dim(k);L.lamp.position.set(0,3.6,1.4);L.lamp.intensity=3;L.kit.visible=true};
const cryJar=L.jar(0xfff3c4,'WREN|DAY ONE','cry6');
/* the winter fair: dark field, stalls with striped roofs, string lights */
const fair=L.G();box(fair,120,1,120,0xdfe8f2,0,-.5,-10,.02);
const BULB=new T.MeshBasicMaterial({color:0xffe28a,fog:false});
const stall=(x,z,c)=>{const g=L.G();g.position.set(x,0,z);box(g,2.6,1.4,1.6,0xffffff,0,.7,0,.05);for(let i=0;i<5;i++)box(g,.54,.14,1.9,i%2?0xffffff:c,-1.08+i*.54,1.9,0,.02);for(const s of[-1,1])box(g,.1,1.9,.1,0x8a5a3c,s*1.25,.95,.75,.02);
 plane(g,2.0,.5,textTex(['HOT COCOA','RING TOSS','POPCORN','PRIZES'][Math.abs(Math.round(x))%4],'#fff6d6','#25222f',400,100,52),0,1.25,.82);return g};
const ST=[stall(-6.5,-3,0xe8483c),stall(6.5,-3,0x3487ea),stall(-8,-7,0x4fc255),stall(8,-7,0xffc629)];
const SL=L.G();for(let i=0;i<26;i++){const a=i/25;const m=new T.Mesh(new T.SphereGeometry(.1,8,6),BULB);m.position.set(-12+a*24,4.4-Math.sin(a*PI*3)*.5,-1.5);SL.add(m)}
/* the big wheel: hub at (0,7,-9), radius 5, ten cars that stay level */
const WC={x:0,y:7,z:-9,r:5};
const wheel=L.G(),rim=L.G(wheel);for(const z of[-.5,.5]){const t=new T.Mesh(new T.TorusGeometry(WC.r,.12,10,80),X.mat(0xeceef4));t.position.z=z;rim.add(t)}
for(let i=0;i<10;i++){const a=i*PI/5;for(const z of[-.5,.5]){const s=box(rim,.1,WC.r,.1,0xeceef4,Math.cos(a)*WC.r/2,Math.sin(a)*WC.r/2,z,.01);s.rotation.z=a-PI/2}
 for(let j=0;j<4;j++){const m=new T.Mesh(new T.SphereGeometry(.11,8,6),BULB);const b=a+j*PI/20;m.position.set(Math.cos(b)*WC.r,Math.sin(b)*WC.r,.62);rim.add(m)}}
cyl(wheel,.5,.5,1.3,0xff7fb5,0,0,0).rotation.x=PI/2;
for(const s of[-1,1])for(const z of[-1.2,1.2]){const l=box(wheel,.3,WC.y+.6,.3,0xb0b6c0,s*1.9,-WC.y/2,z,.04);l.rotation.z=-s*.27}
const spk=L.G(wheel);box(spk,.9,.7,.6,0x25222f,0,0,0,.08);cyl(spk,.22,.22,.1,0x8a8f9c,0,0,.32).rotation.x=PI/2;spk.position.set(0,0,1.0);
const CARS=[];const CC=[0xe8483c,0x3487ea,0xffc629,0x4fc255,0x9a5be0,0xff9a4d,0x12b5a6,0xff7fb5,0xffffff,0x45bdf0];
for(let i=0;i<10;i++){const c=L.G(wheel);box(c,.08,.7,.08,0x8a8f9c,0,.35,0,.01);box(c,1.5,.12,1.1,CC[i],0,.85,0,.04);box(c,1.4,.55,1.0,CC[i],0,-.25,0,.08);box(c,1.5,.12,1.1,CC[i],0,0,0,.03);
 const fs=[];for(const s of[-1,1]){const k=KC[(i*2+(s>0))%20];const f=box(c,.38,.36,.34,k[0],s*.36,.28,.05,.08);box(c,.42,.14,.38,k[2],s*.36,.5,.03,.04);fs.push(f)}
 const fc=plane(c,.62,.25,textTex('o o','rgba(0,0,0,0)','#2a2430',200,80,60),0,0,0);fc.visible=false;c.u={fs};CARS.push(c)}
/* wheel(rot, lit): place it, turn it, keep cars level */
const wheelAt=(rot,lit)=>{wheel.visible=true;wheel.position.set(WC.x,WC.y,WC.z);rim.rotation.z=rot;spk.position.set(0,WC.r+.55,0);
 CARS.forEach((c,i)=>{const a=rot+i*PI/5-PI/2;c.position.set(Math.cos(a)*WC.r,Math.sin(a)*WC.r-.85,0);c.rotation.z=sn(X.GT*2+i)*.04});BULB.color.setHex(lit?0xffe28a:0x3a3f55)};
/* the top car is car 5 at rot 0 (angle PI/2): a little platform in front of it for Wren */
const plat=L.G();box(plat,2.6,.16,1.3,0x8a8f9c,0,0,0,.03);for(const s of[-1,1])box(plat,.06,.6,1.3,0xb0b6c0,s*1.3,.3,0,.01);
const fairNight=(k,lit=1)=>{L.indoor();fair.visible=SL.visible=true;ST.forEach(s=>s.visible=true);L.hill.visible=true;L.night(k,lit?0x2a2c5e:0x141832)};
/* crowd standing in front of the wheel */
const CP=[...Array(20)].map((_,i)=>[(i%10-4.5)*1.15+(i>9?.55:0),i>9?1.4:.2]);
const crowd=(n,o={},z0=0)=>{for(let i=0;i<n;i++){const [x,z]=CP[i];put(KD[i],x,z+z0,{s:.72,ry:PI,f:'worry',p:'idle',...(typeof o==='function'?o(i):o)})}};
/* window with the tree outside, at night (hook) */
const win=L.G();box(win,2.4,2.2,.1,0xffffff,0,0,0,.02);box(win,2.1,1.9,.14,0x22305a,0,0,0,.02);box(win,.08,1.9,.18,0xffffff,0,0,0,.01);box(win,2.1,.08,.18,0xffffff,0,0,0,.01);box(win,2.6,.14,.4,0xffffff,0,-1.1,.12,.02);
const BR=[0xff6f91,0xffd34d,0x45bdf0].map((c,i)=>{const b=L.G(win);box(b,.3,.26,.24,c,0,0,0,.08);box(b,.11,.06,.1,0xff9a1f,0,0,.16,.02);b.position.set(-.6+i*.6,-.85,.35);return b});
const room=L.rm(0xbfd3f2,0x9a6a44,0xffffff);
return{
e6_card(q,U,D){X.extras(3);L.board([['ECHO','#ffd928'],['EPISODE 6','#ffffff']],sm(U*6+.5)*(U<D-.5?1:1-sm((U-D+.5)/.3)),100);
 L.spin(L.ring(GOLD),.3,1.3,.6,U,.9*(U<.9?1:L.gone(.9,U)));L.burst(.3,1.3,.7,.25,U,GOLD);
 put(W,.3,.8,{s:.85*L.come(.25,U),f:'smug',p:U>1.3?'hips':'idle',talk:U>.4&&U<D-.6,react:.4});
 cam(lp(.0,.3,sm(U/D)),2.0,lp(5.4,4.9,sm(U/D)),.3,1.9,.2);light(0,0,6)},
e6_ask(q,U,D){const k=sm(U/D);kitchen();
 put(M,.8,-.6,{s:.9,f:U>1.2?'happy':'flat',p:'idle',ry:-.4,react:1.2});put(W,-.9,1.1,{s:.85,f:'ask',p:'point',ry:.5,talk:U>.2&&U<D-.5});
 cam(lp(-.2,.1,k),2.1,lp(6.0,5.4,k),0,1.7,-.1);light(0,0,6)},
e6_mom(q,U,D){const k=sm(U/D);kitchen();L.spin(L.ring(GOLD),.8,1.6,-1.6,U,.6*sm(U*2));L.notes(0,4,[.8,1.6,-1.6],[.8,3.6,-1.6],U,GOLD,.4,.6,.4);
 put(M,.7,0,{s:.9,f:'smug',p:'chin',ry:-.4,talk:U>.2&&U<D-.6});put(W,-.8,.7,{s:.85,f:'shock',p:'gasp',ry:.5,react:.5});
 cam(lp(-.1,.1,k),2.0,lp(5.0,4.4,k),0,1.75,0);light(0,0,6)},
e6_cry(q,U,D){const k=sm(U/D);kitchen();cryJar.visible=true;cryJar.position.set(-.1,1.06,.65);cryJar.scale.setScalar(1.05);cryJar.u.core.scale.setScalar(1+sn(U*5)*.15);
 put(M,.8,.1,{s:.9,f:'happy',p:'plead',ry:-.5});put(W,-.9,.4,{s:.85,f:U>1.0?'ask':'flat',p:'idle',ry:.5,react:1.0});
 cam(lp(-.1,.1,k),2.3,lp(5.0,4.5,k),-.05,1.4,.4,54);light(0,0,6)},
e6_stop(q,U,D){const k=sm(U/D);kitchen();
 put(M,.35,.5,{s:.9,f:'joy',p:'plead',ry:-.3,lean:.1});put(W,-.35,.8,{s:.85,f:U>.8?'joy':'happy',p:'plead',ry:.3,react:.8});
 cam(lp(.1,-.1,k),2.0,lp(4.6,4.1,k),0,1.6,.5);light(0,0,6)},
e6_fair(q,U,D){const k=sm(U/D);fairNight(.5);wheelAt(U*.25,1);L.notes(0,6,[0,WC.y+WC.r+.6,WC.z+1],[0,WC.y+WC.r+3,WC.z+1],U,MUS,.35,1.4,1.2);
 crowd(14,i=>({f:'happy',p:i%3?'idle':'point',look:0}),3);put(M,2.2,5.2,{s:.9,ry:PI,f:'happy'});put(W,1.2,5.4,{s:.85,ry:PI,f:'happy'});
 cam(lp(-1.5,1.0,k),lp(3.0,3.6,k),lp(16,14.5,k),0,6.2,-6,58);light(0,-4,16)},
e6_dark(q,U,D){const off=U>.6;const k=sm(U/D);fairNight(off?.28:.5,!off);const r=lp(0,.25,Math.min(U,.6))+(off?.15*(1-Math.exp(-(U-.6)*3)):0);wheelAt(.15+r,!off);
 crowd(14,i=>({f:off?'shock':'happy',p:off&&i%2?'gasp':'idle',react:.6}),3);
 cam(lp(1.0,.4,k),3.4,lp(14.5,13.5,k),0,6.4,-6,58);light(0,-4,16)},
e6_top(q,U,D){const k=sm(U/D);fairNight(.3,0);wheelAt(.1,0);
 CARS.forEach((c,i)=>c.u.fs.forEach((f,j)=>f.position.y=.28+Math.abs(sn(U*3+i+j))*.04));
 cam(lp(-.5,.5,k),WC.y+2.2,WC.z+lp(16,14.5,k),0,WC.y+2.6,WC.z,50);light(0,-9,14)},
e6_step(q,U,D){const t=D-1.05,kk=sm((U-t+.9)/.9);fairNight(.3,0);wheelAt(.4,0);
 crowd(8,i=>({f:'worry',p:i%2?'plead':'idle'}),3);
 L.spin(L.ring(MUS),0,1.5,6.2,U,.95*(U<t+.4?sm(U*3):L.gone(t+.4,U)),PI);L.notes(0,5,[0,1.5,6.2],[0,3.6,6.2],U,MUS,.4,.7,.5);
 put(W,0,lp(8.6,6.4,kk),{s:.85*L.gone(t,U),ry:U>t-1.2?PI:0,f:'flat',p:'idle',walk:kk>0&&kk<1?6:0});L.burst(0,1.5,6.3,t+.05,U,MUS);
 cam(.3,2.4,lp(13.4,12.6,sm(U/D)),0,1.8,5.6,56);light(0,4,10)},
e6_up(q,U,D){const k=sm(U/D);fairNight(.32,0);wheelAt(0,0);const py=WC.y+WC.r-.9;plat.visible=true;plat.position.set(0,py-.95,WC.z+1.4);
 L.spin(L.ring(MUS),1.8,py+.4,WC.z+1.6,U,.7*(U<.4?1:L.gone(.4,U)));L.burst(1.6,py+.4,WC.z+1.7,.05,U,MUS);
 put(W,.6,WC.z+1.5,{y:py-.87,s:.8*L.come(.05,U),f:U>1.1?'worry':'flat',p:U>1.1?'chin':'idle',react:1.1,ry:-.2});
 cam(lp(1.4,.9,k),py+.6,WC.z+lp(7.6,6.8,k),0,py-.3,WC.z,54);light(0,WC.z,10)},
e6_clap(q,U,D){const k=sm(U/D);fairNight(.32,0);wheelAt(0,0);
 const c=i=>{const b=Math.floor(U*3.2+i*.0)%2;return{ry:PI*.0,f:'joy',p:b?'up':'idle',jump:Math.abs(sn(U*10))*.05}};
 crowd(16,i=>c(i),0);put(M,0,3.2,{s:.9,f:'shout',p:Math.floor(U*3.2)%2?'up':'fists',talk:U>.2&&U<D-.4});
 if(U>.5)say('CLAP! CLAP! CLAP!',0,4.6,3.2,.5,.7);L.notes(4,6,[-4,2.4,.5],[4,4.6,.5],U,CLAP,.5,.6,.8);
 cam(lp(-.6,.4,k),2.6,lp(10.6,9.8,k),0,2.0,1.2,58);light(0,1,10)},
e6_go(q,U,D){const t=D-1.05,kk=sm((U-t+1)/1);fairNight(.32,0);wheelAt(0,0);const py=WC.y+WC.r-.9;plat.visible=true;plat.position.set(0,py-.95,WC.z+1.4);
 L.spin(L.ring(CLAP),0,py+.4,WC.z+.55,U,1.0*(U<t+.4?sm(U*3):L.gone(t+.4,U)));L.notes(0,5,[0,py+.4,WC.z+.55],[0,py+2.6,WC.z+.55],U,CLAP,.4,.7,.5);
 const s=L.gone(t,U);put(W,0,WC.z+1.4,{y:py-.87,s:.8*s,f:'flat',p:'idle',ry:U>t-1.3?PI:0});
 for(let i=0;i<4;i++)put(KD[i],[-1.1,1.1,-.55,.55][i],WC.z+[1.3,1.3,1.0,1.0][i],{y:py-.87,s:.66*s,f:'worry',ry:U>t-1.3?PI:0});
 L.burst(0,py+.4,WC.z+.65,t+.05,U,CLAP);cam(.2,py+.8,WC.z+lp(7.6,7.0,sm(U/D)),0,py-.1,WC.z+1.2,54);light(0,WC.z,10)},
e6_down(q,U,D){const k=sm(U/D);fairNight(.5,1);wheelAt(0,1);
 L.spin(L.ring(CLAP),0,1.5,6.0,U,.9*(U<.5?1:L.gone(.5,U)),PI);L.burst(0,1.5,6.1,.1,U,CLAP);
 for(let i=0;i<20;i++){const [x,z]=CP[i];put(KD[i],x,z+4.2,{s:.7*L.come(.1+i*.03,U),f:'joy',p:i%2?'up':'wave',jump:U>.8?Math.abs(sn(U*6+i))*.12:0})}
 put(W,0,7.2,{s:.85*L.come(.1,U),f:'joy',p:'up'});put(M,1.6,7.0,{s:.9,f:U>.5?'joy':'shock',p:U>.5?'up':'gasp',ry:-.3,react:.5});
 cam(lp(-.3,.2,k),3.2,lp(15.0,14.2,k),0,2.2,4.0,58);light(0,4,12)},
e6_cost(q,U,D){const k=sm(U/D);fairNight(.5,1);wheelAt(U*.1,1);
 for(let i=0;i<8;i++){const [x,z]=CP[i];put(KD[i],x*.8,z+1.6,{s:.72,f:'joy',p:Math.floor(U*3.2+i)%2?'up':'idle'})}
 put(W,0,3.6,{s:.85,f:U>1.3?'flat':'happy',p:'idle',react:1.3});if(U>.4&&U<D-.2)say('CLAP CLAP!',-2.4,3.6,1.6,.4,.6);
 cam(lp(.2,0,k),2.4,lp(7.8,7.0,k),0,1.7,2.6,56);light(0,2,8)},
e6_wave(q,U,D){const k=sm(U/D);fairNight(.5,1);wheelAt(U*.1,1);
 put(M,1.4,2.4,{s:.9,f:'joy',p:'up',ry:-.4,hy:sn(U*8)*.0,tilt:sn(U*9)*.05});
 for(let i=0;i<10;i++){const [x,z]=CP[i];const on=U>.7+i*.06;put(KD[i],x*.85,z-.6,{s:.72,f:on?'joy':'happy',p:on?'up':'idle',tilt:on?sn(U*9+i)*.06:0})}
 put(W,-1.2,2.8,{s:.85,f:U>1.2?'joy':'ask',p:U>1.6?'up':'idle',ry:.3,react:1.2});
 cam(lp(-.2,.2,k),2.6,lp(9.4,8.6,k),0,1.9,1.4,56);light(0,1,10)},
x_end(q,U,D){const k=sm(U/D);L.indoor();L.night(.4,0x1c2244);room.visible=true;L.lamp.position.set(-1,3.2,2);L.lamp.intensity=2.2;
 win.visible=true;win.position.set(1.4,2.6,-3.2);BR.forEach((b,i)=>{b.visible=U>.5;b.position.y=-.85+Math.abs(sn(U*5+i))*.05});
 if(U>.6)L.notes(0,5,[1.4,2.0,-2.8],[.2,3.6,-1.8],U,BIRD,.4,.6,.4);
 put(W,-.6,.6,{s:.85,f:U>1.6?'shock':'ask',p:U>1.6?'gasp':'idle',ry:.5,react:1.6});
 cam(lp(-.1,.2,k),2.2,lp(5.6,5.0,k),.3,1.9,-.6,56);light(0,0,6)},
}}
