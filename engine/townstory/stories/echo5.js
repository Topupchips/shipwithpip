/* ECHO, EPISODE 5 (original hero): Lark said Grandma gave her the first jar. Grandma could walk into sounds too; she used them all on rescues and kept one jar, Wren's first cry.
   A storm drops the bridge and the school bus is stuck across the river with twelve kids. Wren walks into the bus honk (planted in shot 2), then needs a sound from home:
   Grandma's "dinner, sweet pea" (planted in shot 3). All hold hands and come out in Grandma's kitchen. Cost: Wren can never hear Grandma's voice again.
   Warm end: Grandma writes SWEET PEA on her napkin every Sunday. Hook: "I was not the first. Ask your mom." */
import cast from './echocast.js';
export default X=>{const L=cast(X),{T,P,box,plane,textTex,put,cam,light,say,sm,lp,sn}=X,PI=Math.PI,{cyl,sph}=L;
L.add('gma',{skin:0xc98a5e,shirt:0x5fca68,stripe:0xffffff,pants:0x5a5f74,hair:0xeceef4,bun:1,sf:'gl'});
const KC=[[0xffd3ad,0xe8483c,0xd9b25a],[0x7a4d32,0x4a6fd0,0x1c1818],[0xe8b48a,0xff7fb5,0x9a4f22],[0xc98a5e,0x4fc255,0x2a1a14],[0xffd3ad,0xffc629,0x5a3a22],[0x8a5a3c,0x9a5be0,0x1c1818],
 [0xffcb9c,0x12b5a6,0xd9b25a],[0xe8b48a,0xff9a4d,0x2a1a14],[0x7a4d32,0xe8483c,0x1c1818],[0xffd3ad,0x3487ea,0x9a4f22],[0xc98a5e,0xffffff,0x2a1a14],[0xffcb9c,0x46b455,0x5a3a22]];
const KD=KC.map(([s,c,h],i)=>L.add('ek'+i,{skin:s,shirt:c,pants:[0x3d4a7a,0x434a64,0x5a4a3a][i%3],hair:h,long:i%3==0?1:0}));
const W=P.wren,G=P.gma;
L.follow('x_end','FOLLOW FOR EPISODE 6',{y:880});
const GOLD=0xffd34d,BUSY=0xffc629,VOICE=0x8fe3a0;
const glowM=c=>new T.MeshBasicMaterial({color:c,fog:false});
/* Grandma's kitchen: green walls, a window, a table with a napkin, a tall cabinet with a drawer */
const room=L.rm(0xcfe9c4,0xc98646,0xffffff,0xb7d6a8);
{box(room,1.9,1.5,.1,0xffffff,-2.2,3.2,-3.25);box(room,1.65,1.25,.14,0x9fdcff,-2.2,3.2,-3.25);plane(room,1.6,.8,textTex("GRANDMA'S|KITCHEN",'#fff6d6','#3a7a4a',420,210,60),1.6,3.6,-3.28);
 box(room,2.6,.12,1.4,0xd9974f,0,1.0,.6);for(const a of[-1,1])for(const b of[-1,1])box(room,.12,1,.12,0xb0753b,a*1.1,.5,.6+b*.5)}
const cab=L.G();box(cab,1.8,2.4,.9,0x8a5a3c,0,1.2,0,.04);box(cab,1.9,.12,1.0,0x6a3e26,0,2.45,0,.02);
const drw=L.G(cab);box(drw,1.6,.55,.9,0xa06a46,0,0,0,.03);box(drw,.4,.1,.1,GOLD,0,0,.48,.02);
const EJ=[];for(let r=0;r<3;r++)for(let i=0;i<6;i++){const gl=new T.Mesh(new T.CylinderGeometry(.09,.09,.22,12),new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.45,roughness:.1}));gl.position.set(-.62+i*.25,.36,-.28+r*.25);drw.add(gl);EJ.push(gl)}
const kitchen=()=>{L.indoor();L.dim(.95);L.lamp.position.set(0,3.6,1.4);L.lamp.intensity=3;room.visible=true};
const cabAt=(x,z,open)=>{cab.visible=true;cab.position.set(x,0,z);cab.rotation.y=-.35;drw.position.set(0,1.0,lp(0,.75,open))};
const cryJar=L.jar(0xfff3c4,'WREN|DAY ONE','cry5');
const nap=L.G();box(nap,.9,.03,.7,0xffffff,0,0,0,.01);plane(nap,.8,.5,textTex('SWEET|PEA','#ffffff','#d1454f',320,200,70),0,.025,0).rotation.x=-PI/2;
/* outside Grandma's house: a little house, a fence, the road behind */
const house=L.G();box(house,5,3.2,3.4,0xf2d7a8,0,1.6,0,.05);{const r=new T.Mesh(new T.ConeGeometry(3.9,1.8,4),X.mat(0xb5562a));r.rotation.y=PI/4;r.position.y=4.1;r.scale.set(1,1,.8);r.castShadow=true;house.add(r)}
box(house,1.0,1.9,.1,0x5fca68,0,.95,1.72,.03);box(house,.9,.8,.1,0x9fdcff,-1.6,1.9,1.72,.02);box(house,.9,.8,.1,0x9fdcff,1.6,1.9,1.72,.02);for(let i=0;i<9;i++)box(house,.14,.8,.14,0xffffff,-4.4+i*1.1,.4,3.4,.02);box(house,10,.1,.1,0xffffff,0,.65,3.4,.01);
const road=L.G();box(road,80,.06,3.2,0x55596a,0,.03,0,.01);for(let i=0;i<20;i++)box(road,1.2,.07,.14,0xffffff,-38+i*4,.04,0,.01);
/* the yellow school bus, with little faces in the windows */
const bus=L.G();box(bus,6.2,2.0,2.3,BUSY,0,1.45,0,.12);box(bus,6.25,.18,2.35,0x25222f,0,1.0,0,.02);box(bus,1.2,1.1,2.1,BUSY,3.5,.95,0,.1);box(bus,.08,.5,1.6,0x9fdcff,4.12,1.2,0,.02);
const FACES=[];for(let i=0;i<5;i++){box(bus,.85,.7,.06,0x2a3a5a,-2.3+i*1.05,1.9,1.16,.02);const f=sph(bus,.2,KC[i][0],-2.3+i*1.05,1.85,1.12);const h=box(bus,.36,.12,.3,KC[i][2],-2.3+i*1.05,2.06,1.1,.04);FACES.push(f)}
for(const x of[-2,2.6])for(const z of[-1.15,1.15]){const w=cyl(bus,.45,.45,.3,0x25222f,x,.45,z);w.rotation.x=PI/2}
plane(bus,2.6,.4,textTex('SCHOOL BUS','#25222f','#ffc629',520,80,56),-.4,2.25,1.17);
/* the river, the broken bridge, the far bank */
const river=L.G();box(river,80,.2,7,0x3a7fb2,0,-.25,-3.5,0);const RP=[...Array(12)].map((_,i)=>box(river,1.2+i%3*.5,.04,.1,0x8fc4e8,0,-.14,-1-i*.5,.02));
const near=L.G();box(near,80,.6,10,0x5a8a4e,0,-.3,5,.02);const far=L.G();box(far,80,.6,12,0x5a8a4e,0,-.3,-13,.02);
const bridge=L.G();const bA=box(bridge,2.4,.3,2.6,0x9a7350,0,0,0,.03),bB=box(bridge,2.4,.3,2.6,0x9a7350,0,0,0,.03);
const bridgeAt=f=>{bridge.visible=true;bA.position.set(0,.1,lp(-1.6,-1.2,f));bA.rotation.x=lp(0,.5,f);bB.position.set(0,lp(.1,-.5,f),lp(-5.4,-5.8,f));bB.rotation.x=lp(0,-.6,f)};
/* rain */
const RM=new T.MeshBasicMaterial({color:0xcfe0f5,transparent:true,opacity:.6});const RD=[...Array(40)].map(()=>{const g=L.G();const m=new T.Mesh(new T.BoxGeometry(.03,.5,.03),RM);g.add(m);return g});
const rain=(U,cx=0,cz=0)=>RD.forEach((g,i)=>{g.visible=true;const t=(U*1.4+i*.137)%1;g.position.set(cx+((i*.618)%1-.5)*12,6-t*7,cz+((i*.371)%1-.5)*8-1);g.rotation.z=.15});
const storm=(U,k=.42,town=1)=>{if(!town)L.indoor();L.night(k,0x2a3550);L.lawn.visible=false;rain(U)};
/* inside the bus: yellow walls, seats */
const inb=L.rm(0xf2e2a0,0x55596a,0xffc629);{for(const s of[-1,1])for(let r=0;r<3;r++)box(inb,1.6,1.0,.4,0x2f6fb5,s*2.2,.7,-2.4+r*1.6,.06);for(const x of[-2.6,0,2.6])box(inb,1.6,1.0,.1,0x2a3a5a,x,3.0,-3.28,.02)}
const inside=()=>{L.indoor();L.dim(.6);L.lamp.position.set(0,3.4,1.4);L.lamp.intensity=4;inb.visible=true};
const kids=(n,pos,o={})=>{for(let i=0;i<n;i++){const [x,z,ry=0]=pos[i];put(KD[i],x,z,{s:.68,ry,f:'worry',p:'idle',...(typeof o==='function'?o(i):o)})}};
return{
e5_card(q,U,D){X.extras(3);L.board([['ECHO','#ffd928'],['EPISODE 5','#ffffff']],sm(U*6+.5)*(U<D-.5?1:1-sm((U-D+.5)/.3)),100);
 L.spin(L.ring(GOLD),.3,1.3,.6,U,.9*(U<.9?1:L.gone(.9,U)));L.burst(.3,1.3,.7,.25,U,GOLD);
 put(W,.3,.8,{s:.85*L.come(.25,U),f:'smug',p:U>1.3?'hips':'idle',talk:U>.4&&U<D-.6,react:.4});
 cam(lp(.0,.3,sm(U/D)),2.0,lp(5.4,4.9,sm(U/D)),.3,1.9,.2);light(0,0,6)},
e5_honk(q,U,D){const k=sm(U/D);house.visible=true;house.position.set(0,0,-3.5);road.visible=true;road.position.set(0,0,-8.6);bus.visible=true;bus.position.set(lp(-16,14,U/D),0,-8.6);
 put(G,.9,.9,{s:.85,f:'happy',p:'wave',ry:-.3});put(W,-.9,1.2,{s:.85,f:'ask',p:'idle',ry:.4,talk:U<D-.5});
 if(U>.5&&U<D-.3)say('HONK HONK!',lp(-16,14,U/D)+2,3.9,-8.6,.5,.7);
 cam(lp(-.2,.2,k),2.3,lp(6.4,5.8,k),0,1.8,-1,56);light(0,-2,10)},
e5_call(q,U,D){const k=sm(U/D);kitchen();
 put(G,.7,-.4,{s:.85,f:'joy',p:'wave',ry:-.3,talk:U>.3&&U<D-.5});put(W,-.9,1.4,{s:.85,f:'happy',p:'idle',ry:.4});
 if(U>.7)say('DINNER, SWEET PEA!',.7,3.0,-.4,.7,.6);L.notes(0,4,[.7,2.4,-.4],[-.9,2.2,1.4],U,VOICE,.45,.7,.3);
 cam(lp(-.1,.1,k),2.0,lp(5.6,5.1,k),0,1.75,.2);light(0,0,6)},
e5_drawer(q,U,D){const k=sm(U/D);kitchen();cabAt(.9,-1.6,sm(U/.8));
 put(G,-.3,-.6,{s:.85,f:'flat',p:'point',ry:.5,react:.3});put(W,-1.3,.8,{s:.85,f:U>1.0?'shock':'ask',p:U>1.0?'gasp':'idle',ry:.3,react:1.0});
 cam(lp(.6,.3,k),lp(2.8,2.6,k),lp(4.6,4.1,k),.6,1.2,-1.2,54);light(0,0,6)},
e5_secret(q,U,D){const k=sm(U/D);kitchen();cabAt(1.9,-1.8,1);L.spin(L.ring(GOLD),.7,1.5,-1.3,U,.5*sm(U*2));
 put(G,.6,.3,{s:.85,f:'smug',p:'chin',ry:-.5,talk:U>.2&&U<D-.6});put(W,-.7,.6,{s:.85,f:'shock',p:'gasp',ry:.5,react:.4});
 cam(lp(-.1,.1,k),1.95,lp(4.8,4.3,k),0,1.75,.2);light(0,0,6)},
e5_kept(q,U,D){const k=sm(U/D);kitchen();
 put(G,.6,.4,{s:.85,f:'happy',p:'plead',ry:-.5});cryJar.visible=true;cryJar.position.set(0,1.06,1.1);cryJar.scale.setScalar(.95);cryJar.u.core.scale.setScalar(1+sn(U*5)*.15);
 put(W,-.6,.6,{s:.85,f:U>1.3?'happy':'ask',p:U>1.3?'plead':'idle',ry:.5,react:1.3});
 cam(lp(-.1,.1,k),1.9,lp(4.4,3.9,k),0,1.6,.3);light(0,0,6)},
e5_storm(q,U,D){const k=sm(U/D),f=sm((U-1.2)/.8);storm(U,.42,0);river.visible=near.visible=far.visible=true;RP.forEach((r,i)=>r.position.x=((i*3.1+U*2.2)%16)-8);bridgeAt(f);
 cam(lp(-2.6,-2.0,k),2.6,lp(4.0,3.4,k),0,.2,-3.4,58);light(0,-3,10)},
e5_stuck(q,U,D){const k=sm(U/D);storm(U,.45,0);river.visible=near.visible=far.visible=true;RP.forEach((r,i)=>r.position.x=((i*3.1+U*2.2)%16)-8);bridgeAt(1);
 bus.visible=true;bus.position.set(.6,0,-9.6);FACES.forEach((f,i)=>f.position.y=1.85+Math.abs(sn(U*3+i))*.05);
 cam(lp(-.4,.2,k),2.4,lp(3.2,2.4,k),.4,1.6,-9.6,48);light(0,-6,12)},
e5_step(q,U,D){const t=D-1.05,kk=sm((U-t+.9)/.9);house.visible=true;house.position.set(0,0,-4.6);storm(U,.42);
 L.spin(L.ring(BUSY),0,1.5,1.2,U,.95*(U<t+.4?sm(U*3):L.gone(t+.4,U)));L.notes(0,5,[0,1.5,1.2],[0,3.6,1.2],U,BUSY,.4,.7,.5);
 put(W,0,lp(3.0,1.2,kk),{s:.85*L.gone(t,U),ry:U>t-1.2?PI:0,f:'flat',p:'idle',walk:kk>0&&kk<1?6:0});L.burst(0,1.5,1.3,t+.05,U,BUSY);
 cam(.3,2.2,lp(7.0,6.4,sm(U/D)),0,1.5,1.0);light(0,0,8)},
e5_inbus(q,U,D){const k=sm(U/D);inside();
 kids(6,[[-2.6,-.6,.3],[-1.6,-1.2,.2],[-.6,-1.8,0],[.6,-1.8,0],[1.6,-1.2,-.2],[2.6,-.6,-.3]],i=>({f:U>.6?'worry':'shock',p:i%2?'plead':'idle'}));
 L.spin(L.ring(BUSY),0,1.4,1.2,U,.8*(U<.4?1:L.gone(.4,U)));L.burst(0,1.4,1.3,.05,U,BUSY);put(W,0,1.2,{s:.85*L.come(.05,U),f:'worry',p:'idle',react:.5});
 cam(lp(0,.2,k),2.2,lp(6.0,5.5,k),0,1.4,-.6,56);light(0,0,6)},
e5_think(q,U,D){const k=sm(U/D);inside();L.dim(.4);L.lamp.position.set(.4,3.0,1.6);
 L.notes(0,4,[-1.4,3.2,-.4],[1.4,3.4,-.4],U,VOICE,.3,.7,.3);
 put(W,0,.6,{s:.85,f:'flat',p:'chin',ry:.1,hy:sn(U*1.5)*.15});cam(lp(.2,0,k),2.0,lp(3.9,3.4,k),0,1.9,.4);light(0,0,5)},
e5_chain(q,U,D){const t=D-1.05,kk=sm((U-t+1.0)/1.0);inside();
 L.spin(L.ring(VOICE),0,1.5,-1.8,U,1.05*(U<t+.4?sm(U*3):L.gone(t+.4,U)));L.notes(0,5,[0,1.5,-1.8],[0,3.8,-1.8],U,VOICE,.4,.7,.5);
 const z=lp(.9,-1.6,kk),s=L.gone(t,U),wk=kk>0&&kk<1?6:0;
 put(W,0,z,{s:.85*s,ry:U>t-1.3?PI:0,f:'flat',p:'idle',walk:wk});
 kids(8,[[-.6,z+.25],[.6,z+.25],[-1.2,z+.5],[1.2,z+.5],[-1.8,z+.75],[1.8,z+.75],[-2.4,z+1.0],[2.4,z+1.0]],i=>({s:.68*s,ry:U>t-1.3?PI:0,f:'worry',walk:wk}));
 L.burst(0,1.5,-1.7,t+.05,U,VOICE);cam(.2,2.6,lp(6.6,6.0,sm(U/D)),0,1.4,-.6,56);light(0,0,6)},
e5_home(q,U,D){const k=sm(U/D);kitchen();
 L.spin(L.ring(VOICE),-.4,1.5,.4,U,.9*(U<.5?1:L.gone(.5,U)));L.burst(-.4,1.5,.5,.1,U,VOICE);
 kids(12,[[-2.6,-1.2],[-1.8,-1.6],[-1,-1.9],[1,-1.9],[1.8,-1.6],[2.6,-1.2],[-3.0,.1],[-2.2,-.3],[2.2,-.3],[3.0,.1],[-1.5,.6],[1.5,.6]],i=>({s:.68*L.come(.1+i*.04,U),f:'joy',p:i%2?'up':'wave',jump:U>.8?Math.abs(sn(U*6+i))*.12:0}));
 put(W,-.4,1.4,{s:.85*L.come(.1,U),f:'joy',p:'up'});put(G,.6,1.1,{s:.85,f:U>.5?'joy':'shock',p:U>.5?'up':'gasp',ry:-.3,react:.5});
 cam(lp(-.2,.1,k),2.6,lp(7.6,7.0,k),0,1.4,-.2,58);light(0,0,8)},
e5_cost(q,U,D){const k=sm(U/D);kitchen();
 put(G,.7,.6,{s:.85,f:'joy',p:'plead',ry:-.5,talk:U>.3&&U<D-.6});put(W,-.7,.8,{s:.85,f:U>1.4?'flat':'happy',p:'idle',ry:.5,react:1.4});
 if(U>.4)say('SWEET PEA!',.7,3.0,.6,.4,.7);cam(lp(.1,0,k),1.95,lp(4.8,4.3,k),0,1.75,.5);light(0,0,6)},
e5_note(q,U,D){const k=sm(U/D);kitchen();nap.visible=true;nap.position.set(0,1.08,.9);
 put(G,.9,.2,{s:.85,f:'happy',p:'point',ry:-.4});put(W,-.9,.5,{s:.85,f:U>1.0?'joy':'ask',p:U>1.0?'plead':'idle',ry:.4,react:1.0});
 cam(lp(-.1,.1,k),lp(3.2,3.0,k),lp(4.4,4.0,k),0,1.1,.6,54);light(0,0,6)},
x_end(q,U,D){const k=sm(U/D);kitchen();nap.visible=true;nap.position.set(0,1.08,.9);
 put(G,.7,.4,{s:.85,f:'flat',p:'chin',ry:-.4,talk:U>.2&&U<D-1.9});put(W,-.7,.6,{s:.85,f:U>1.6?'shock':'ask',p:U>1.6?'gasp':'idle',ry:.4,react:1.6});
 cam(lp(-.1,.1,k),lp(2.3,2.1,k),lp(5.6,5.0,k),0,1.6,.3,56);light(0,0,6)},
}}
