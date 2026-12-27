/* ECHO, EPISODE 7 (original hero): birds sing at Wren's window and she HEARS them, though she gave birds up in ep 1. Lark opened her BIRDS jar and gave
   them back; the cost is Lark's: she can never hear birds again. That evening a snowstorm, thirty kids lost on the sled hill. Wren walks into their sled
   bells (planted: bells on every sled), then needs a sound from home: the birds at her window (planted in shot 2), Lark's gift. All hold hands and come
   out in Wren's bedroom. Cost: the gift is spent. Warm end: Lark says gifts are for giving; next day thirty kids paint thirty birds on Lark's door.
   Hook: Lark's last jar is locked, "for when Wren runs out". */
import cast from './echocast.js';
export default X=>{const L=cast(X),{T,P,box,plane,textTex,put,cam,light,say,sm,lp,sn}=X,PI=Math.PI,{cyl,sph}=L;
L.add('lark',{skin:0xe8b48a,shirt:0xa77bf3,stripe:0xffffff,pants:0x4a5a8a,hair:0xb5562a,long:1});
const SK=[0xffd3ad,0x7a4d32,0xe8b48a,0xc98a5e,0x8a5a3c,0xffcb9c],SH=[0xe8483c,0x4a6fd0,0xff7fb5,0x4fc255,0xffc629,0x9a5be0,0x12b5a6,0xff9a4d,0x3487ea,0xffffff,0x46b455,0xff6f91,0x45bdf0,0xa77bf3],
 HR=[0xd9b25a,0x1c1818,0x9a4f22,0x2a1a14,0x5a3a22,0xb5562a];
const KD=[...Array(30)].map((_,i)=>L.add('sk'+i,{skin:SK[i%6],shirt:SH[(i*5)%14],pants:[0x3d4a7a,0x434a64,0x5a4a3a][i%3],hair:HR[(i*7)%6],long:i%3==0?1:0}));
const W=P.wren,LK=P.lark;
L.follow('x_end','FOLLOW FOR EPISODE 8',{y:560});
const GOLD=0xffd34d,BELL=0xffe08a,BIRD=0x9fe08a;
const JC=[0xff6f91,0xffd34d,0x45bdf0,0xa77bf3,0x5fca68,0xff9a4d,0x12b5a6];
/* Wren's bedroom: window with birds on the sill, a bed */
const room=L.rm(0xbfd3f2,0x9a6a44,0xffffff);{box(room,2.2,.6,3.4,0xffffff,-3.0,.3,-1.4,.06);box(room,2.1,.25,3.3,0x12b5a6,-3.0,.7,-1.4,.08);box(room,1.2,.25,.8,0xffffff,-3.0,.9,-2.6,.1);
 plane(room,1.3,.8,textTex('WREN','#fff6d6','#12b5a6',400,240,90),-2.0,3.6,-3.28)}
const win=L.G();box(win,2.4,2.2,.1,0xffffff,0,0,0,.02);box(win,2.1,1.9,.14,0x22305a,0,0,0,.02);box(win,.08,1.9,.18,0xffffff,0,0,0,.01);box(win,2.1,.08,.18,0xffffff,0,0,0,.01);box(win,2.6,.14,.4,0xffffff,0,-1.1,.12,.02);
const BR=[0xff6f91,0xffd34d,0x45bdf0].map((c,i)=>{const b=L.G(win);box(b,.3,.26,.24,c,0,0,0,.08);box(b,.11,.06,.1,0xff9a1f,0,0,.16,.02);b.position.set(-.6+i*.6,-.85,.35);return b});
const WS=[...Array(16)].map(()=>box(win,.05,.05,.05,0xffffff,0,0,.09,.01));
const bedroom=(k=.45,snowy=0,birds=1)=>{L.indoor();L.night(k,0x1c2244);room.visible=true;L.lamp.position.set(-1,3.2,2);L.lamp.intensity=2.4;
 win.visible=true;win.position.set(1.4,2.6,-3.2);BR.forEach((b,i)=>{b.visible=!!birds;b.position.y=-.85+Math.abs(sn(X.GT*5+i))*.05});
 WS.forEach((m,i)=>{m.visible=!!snowy;m.position.set(sn(i*3.7)*.95,.85-((X.GT*.5+i*.11)%1.7),.09)})};
/* Lark's boathouse, inside (as in ep 4): shelves of glowing jars */
const bh=L.rm(0x9a7350,0x6a4a34,0xc9a070);{box(bh,1.5,2.5,.12,0x5a3a24,0,1.25,-3.26);box(bh,1.6,1.0,.1,0x1b2a4a,-2.6,3.6,-3.28)}
const shelf=L.G(),cores=[];for(let r=0;r<3;r++)for(const side of[-1,1]){box(shelf,2.6,.1,.6,0x7a4a2c,side*2.6,1.3+r*1.15,-3.0,.02);for(let i=0;i<5;i++){const x=side*2.6-1.0+i*.5,y=1.35+r*1.15,c=JC[(i+r*3+(side>0?2:0))%7];
 const gl=new T.Mesh(new T.CylinderGeometry(.18,.18,.42,18),new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.35,roughness:.1}));gl.position.set(x,y+.21,-3.0);shelf.add(gl);
 const co=new T.Mesh(new T.SphereGeometry(.11,12,10),new T.MeshBasicMaterial({color:c,fog:false}));co.position.set(x,y+.2,-3.0);shelf.add(co);cores.push(co);cyl(shelf,.19,.19,.06,0x9a6a44,x,y+.44,-3.0)}}
const inside=()=>{L.indoor();L.dim(.75);L.lamp.position.set(0,3.4,1.2);L.lamp.intensity=5;bh.visible=shelf.visible=true;cores.forEach((c,i)=>c.scale.setScalar(1+sn(X.GT*4+i)*.15))};
const stool=L.G();box(stool,.9,.9,.9,0x7a4a2c,0,.45,0,.04);
const birdJar=L.jar(JC[2],'BIRDS','b7');const lid=L.G();cyl(lid,.3,.3,.1,0x9a6a44,0,0,0);
const lockJar=L.jar(GOLD,'','lk7');plane(lockJar,.78,.34,textTex('FOR WHEN|WREN RUNS OUT','#fff6d6','#25222f',460,200,46),0,.3,.31);{const lk=L.G(lockJar);box(lk,.26,.22,.1,0xb0b6c0,0,0,0,.03);const sh=new T.Mesh(new T.TorusGeometry(.08,.025,8,20,PI),X.mat(0xb0b6c0));sh.position.y=.11;lk.add(sh);lk.position.set(0,.74,.2);
 const ch=box(lockJar,.66,.04,.04,0x8a8f9c,0,.62,.3,.01);ch.rotation.z=.5;const ch2=box(lockJar,.66,.04,.04,0x8a8f9c,0,.62,.3,.01);ch2.rotation.z=-.5}
/* the sled hill in a snowstorm */
const hill=L.G();box(hill,140,1,140,0xeef3fb,0,-.5,-10,.02);for(let i=0;i<5;i++){const m=new T.Mesh(new T.SphereGeometry(10+i%2*4,24,16),X.mat(0xf4f8ff));m.scale.y=.4;m.position.set(-24+i*12,-2,-18-(i%2)*5);hill.add(m)}
for(let i=0;i<14;i++){const a=i*2.3,x=Math.cos(a)*(9+i%3*3),z=-6+sn(a)*5-4;if(Math.abs(x)<5)continue;const g=L.G(hill);box(g,.3,.8,.3,0x7a4a2c,0,.4,0,.04);
 for(let j=0;j<3;j++){const c=new T.Mesh(new T.ConeGeometry(1.3-j*.35,1.3,8),X.mat(j%2?0x3f8a5a:0x2f7a4e));c.position.y=1.2+j*.7;c.castShadow=true;g.add(c)}g.position.set(x,0,z)}
const SN=L.G();const fl=[...Array(110)].map(()=>box(SN,.1,.1,.1,0xffffff,0,0,0,.03));
const snow=(cx=0,cz=0,w=18,h=9)=>{SN.visible=true;fl.forEach((m,j)=>{const t=(X.GT*.42+j*.371)%1;m.position.set(cx+((j*.618)%1-.5)*w+sn(X.GT*1.8+j)*.4+t*1.5,h-t*h,cz+((j*.391)%1-.5)*9)})};
const sled=()=>{const g=L.G();box(g,1.4,.12,.6,0xe8483c,0,.25,0,.04);for(const s of[-1,1])box(g,1.5,.06,.06,0x8a8f9c,0,.08,s*.26,.02);box(g,.08,.3,.6,0xe8483c,.7,.38,0,.02);
 const b=sph(g,.11,BELL,.78,.56,0);g.u={b};return g};
const SL=[...Array(8)].map(sled);
const SP=[[-3.6,1.2],[3.4,1.0],[-2.4,2.4],[2.6,2.4],[-4.2,-1.4],[4.0,-1.6],[-1.0,2.8],[1.0,-3.4]];
const storm=(U,k=.42)=>{L.indoor();hill.visible=true;L.night(k,0x3a4a6e);snow(0,2);SL.forEach((s,i)=>{s.visible=true;s.position.set(SP[i][0],0,SP[i][1]);s.rotation.y=i*.9})};
/* thirty kids huddled on the hill */
const HP=[...Array(30)].map((_,i)=>{const r=Math.floor(i/6),c=i%6;return[(c-2.5)*1.05+(r%2)*.4,-r*.95+.6]});
const huddle=o=>{for(let i=0;i<30;i++){const [x,z]=HP[i];put(KD[i],x,z,{s:.68,f:'worry',p:i%4?'idle':'cross',ry:sn(i*2.1)*.3,...(typeof o==='function'?o(i):o)})}};
/* outside the boathouse in daylight, with the birds the kids painted */
const shed=L.G();box(shed,9,.2,4,0xc98646,0,.1,0,.03);box(shed,8,3.6,3,0x9a7350,0,2.0,-1.0,.06);box(shed,8.6,.25,3.6,0x7a3a2c,0,3.9,-1.0,.04);box(shed,1.3,2.2,.1,0x5a3a24,0,1.3,.52,.03);
const PB=[...Array(30)].map((_,i)=>{const g=L.G(shed);const c=JC[i%7];box(g,.36,.26,.04,c,0,0,0,.06);box(g,.22,.12,.04,c,-.2,.12,0,.04);box(g,.1,.06,.05,0xff9a1f,.22,.03,0,.01);g.scale.setScalar(1.5);
 const r=Math.floor(i/10),cc=i%10;g.position.set(-3.5+cc*.78+(r%2)*.3,1.5+r*.85,.56);return g});
const sea=L.G();box(sea,240,.2,120,0x3f8fc4,0,-.3,-40,0);
const day=()=>{L.indoor();L.lawn.visible=true;shed.visible=true;shed.position.set(0,0,-1.5);sea.visible=true;sea.position.set(0,0,-6)};
const brush=L.G();{box(brush,.06,.6,.06,0x8a5432,0,0,0,.01);box(brush,.12,.14,.08,0xff6f91,0,.34,0,.02)}
return{
e7_card(q,U,D){X.extras(3);L.board([['ECHO','#ffd928'],['EPISODE 7','#ffffff']],sm(U*6+.5)*(U<D-.5?1:1-sm((U-D+.5)/.3)),100);
 L.spin(L.ring(GOLD),.3,1.3,.6,U,.9*(U<.9?1:L.gone(.9,U)));L.burst(.3,1.3,.7,.25,U,GOLD);
 put(W,.3,.8,{s:.85*L.come(.25,U),f:'smug',p:U>1.3?'hips':'idle',talk:U>.4&&U<D-.6,react:.4});
 cam(lp(.0,.3,sm(U/D)),2.0,lp(5.4,4.9,sm(U/D)),.3,1.9,.2);light(0,0,6)},
e7_birds(q,U,D){const k=sm(U/D);bedroom(.45);L.notes(0,6,[1.4,2.0,-2.8],[-.2,3.6,-1.2],U,BIRD,.4,.7,.4);
 put(W,-.6,.6,{s:.85,f:U>1.4?'joy':'shock',p:U>1.4?'up':'gasp',ry:.5,react:1.4,jump:U>1.6?Math.abs(sn(U*7))*.12:0});
 cam(lp(-.1,.2,k),2.2,lp(5.6,5.0,k),.3,1.9,-.6,56);light(0,0,6)},
e7_gave(q,U,D){const k=sm(U/D);bedroom(.4);L.notes(0,4,[1.4,2.0,-2.8],[.4,3.4,-1.6],U,BIRD,.35,.6,.4);
 put(W,-.2,.9,{s:.85,f:U>1.6?'ask':'worry',p:U>1.6?'shrug':'chin',ry:.2,react:1.6});
 cam(lp(.2,0,k),2.0,lp(4.4,3.9,k),0,1.9,.2);light(0,0,6)},
e7_lark(q,U,D){const k=sm(U/D);inside();stool.visible=true;stool.position.set(0,0,.5);birdJar.visible=true;birdJar.position.set(0,.9,.5);birdJar.scale.setScalar(1.5);birdJar.u.core.visible=false;
 lid.visible=true;lid.position.set(.55,.95,.7);lid.rotation.set(0,0,.3);
 put(LK,.8,.0,{s:.85,f:'happy',p:'idle',ry:-.5});put(W,-.8,.6,{s:.85,f:U>1.2?'shock':'ask',p:U>1.2?'gasp':'idle',ry:.5,react:1.2,walk:U<.7?6:0});
 cam(lp(-.2,.1,k),2.0,lp(6.2,5.7,k),0,1.5,0);light(0,0,6)},
e7_cost(q,U,D){const k=sm(U/D);inside();
 put(LK,.6,.4,{s:.85,f:'happy',p:'plead',ry:-.5,talk:U>.4&&U<D-.6});put(W,-.6,.6,{s:.85,f:U>1.8?'worry':'shock',p:U>1.8?'plead':'gasp',ry:.5,react:1.8});
 cam(lp(.1,-.1,k),1.95,lp(4.6,4.1,k),0,1.75,.3);light(0,0,6)},
e7_snow(q,U,D){const k=sm(U/D);storm(U);huddle(i=>({p:i%5?'idle':'cross',hy:Math.abs(sn(U*9+i))*.02}));
 SL.forEach((s,i)=>s.u.b.scale.setScalar(1+Math.abs(sn(U*8+i))*.3));
 cam(lp(-1.0,.6,k),lp(7.5,6.0,k),lp(17,14,k),0,1.2,-1.0,56);light(0,-1,16)},
e7_bells(q,U,D){const k=sm(U/D);bedroom(.4,1);L.notes(0,6,[1.4,2.4,-3.0],[-.4,2.6,.4],U,BELL,.45,.7,.3);
 put(W,-.4,.5,{s:.85,f:U>1.0?'shock':'ask',p:'ear',ry:.4,react:1.0});
 cam(lp(-.3,0,k),2.2,lp(5.4,4.9,k),.3,2.0,-.8,56);light(0,0,6)},
e7_step(q,U,D){const t=D-1.05,kk=sm((U-t+.9)/.9);bedroom(.4,1);
 L.spin(L.ring(BELL),0,1.6,-1.6,U,.95*(U<t+.4?sm(U*3):L.gone(t+.4,U)));L.notes(0,5,[0,1.6,-1.6],[0,3.8,-1.6],U,BELL,.4,.7,.5);
 put(W,0,lp(1.2,-1.4,kk),{s:.85*L.gone(t,U),ry:U>t-1.2?PI:0,f:'flat',p:'idle',walk:kk>0&&kk<1?6:0});
 L.burst(0,1.6,-1.5,t+.05,U,BELL);cam(.3,2.3,lp(5.6,5.0,sm(U/D)),0,1.6,-1.0);light(0,0,6)},
e7_found(q,U,D){const k=sm(U/D);storm(U);huddle(i=>({f:U>.6+i*.02?'shock':'worry',p:U>.6&&i%3==0?'gasp':'idle',ry:0,react:.6}));
 L.spin(L.ring(BELL),0,1.4,3.6,U,.8*(U<.5?1:L.gone(.5,U)));L.burst(0,1.4,3.7,.1,U,BELL);
 put(W,0,3.4,{s:.85*L.come(.1,U),f:U>1.6?'worry':'flat',p:'idle',ry:PI*.0,react:1.6});
 cam(lp(.6,0,k),3.6,lp(11.5,10.5,k),0,1.4,.6,58);light(0,1,12)},
e7_need(q,U,D){const k=sm(U/D);storm(U);huddle({});
 if(U>1.1)L.notes(0,6,[3,3.6,-14],[0,2.6,3.2],U,BIRD,.35,.8,.6);
 put(W,0,3.4,{s:.85,f:U>1.3?'joy':'flat',p:U>1.3?'ear':'chin',ry:0,react:1.3});
 cam(lp(-.3,.1,k),2.2,lp(8.0,7.3,k),0,1.8,2.6,54);light(0,2,8)},
e7_go(q,U,D){const t=D-1.05,kk=sm((U-t+1)/1);storm(U);const s=L.gone(t,U);
 L.spin(L.ring(BIRD),0,1.5,-3.8,U,1.3*(U<t+.4?sm(U*3):L.gone(t+.4,U)));L.notes(0,5,[0,1.5,-3.8],[0,4.0,-3.8],U,BIRD,.4,.8,.8);
 huddle(i=>({s:.68*s,f:'happy',p:'idle',ry:U>t-1.4?PI:0}));
 put(W,0,lp(3.0,-2.6,kk),{s:.85*s,f:'flat',p:'idle',ry:U>t-1.4?PI:0,walk:kk>0&&kk<1?6:0});
 L.burst(0,1.5,-3.6,t+.05,U,BIRD);cam(.2,4.2,lp(12.5,11.8,sm(U/D)),0,1.4,-.8,58);light(0,0,12)},
e7_home(q,U,D){const k=sm(U/D);bedroom(.55,0,0);
 L.spin(L.ring(BIRD),1.4,2.0,-2.6,U,.8*(U<.5?1:L.gone(.5,U)));L.burst(1.4,2.0,-2.5,.1,U,BIRD);
 for(let i=0;i<30;i++){const r=Math.floor(i/6),c=i%6;put(KD[i],(c-2.5)*1.25+(r%2)*.3,-2.4+r*.95,{s:.6*L.come(.1+i*.025,U),f:'joy',p:i%2?'up':'wave',jump:U>1.2?Math.abs(sn(U*6+i))*.12:0})}
 put(W,0,3.0,{s:.8*L.come(.1,U),f:U>1.4?'smug':'joy',p:U>1.4?'hips':'up'});
 cam(lp(-.3,.2,k),lp(5.2,4.6,k),lp(10.5,9.6,k),0,1.2,.4,60);light(0,0,10)},
e7_sorry(q,U,D){const k=sm(U/D);inside();
 put(W,-.6,.6,{s:.85,f:'worry',p:'plead',ry:.5,talk:U>.2&&U<D-.6});put(LK,.6,.4,{s:.85,f:'ask',p:'idle',ry:-.5});
 cam(lp(-.1,.1,k),1.95,lp(4.6,4.1,k),0,1.75,.3);light(0,0,6)},
e7_said(q,U,D){const k=sm(U/D);inside();
 put(LK,.4,.5,{s:.85,f:'joy',p:'plead',ry:-.3,lean:.1,talk:U>.3&&U<1.8});put(W,-.4,.7,{s:.85,f:U>1.6?'joy':'ask',p:U>1.6?'plead':'idle',ry:.3,react:1.6});
 cam(lp(.1,-.1,k),2.0,lp(4.4,3.9,k),0,1.6,.5);light(0,0,6)},
e7_paint(q,U,D){const k=sm(U/D);day();const n=Math.min(30,Math.floor(4+U*9));PB.forEach((b,i)=>{b.visible=i<n;b.scale.setScalar(i==n-1?Math.max(.02,X.spring(U*9%1,15,9)):1)});
 for(let i=0;i<12;i++){put(KD[i],-4.0+i*.73,2.6+(i%2)*.6,{s:.5,f:'joy',p:i%3==0?'point':i%3==1?'up':'idle',ry:PI*.0})}
 put(LK,1.7,4.0,{s:.75,f:U>1.2?'joy':'shock',p:U>1.2?'plead':'gasp',ry:-.2,react:1.2});put(W,-1.4,4.1,{s:.75,f:'joy',p:'up',ry:.2});
 cam(lp(-.4,.2,k),2.4,lp(11.0,10.2,k),0,2.2,0,58);light(0,0,10)},
x_end(q,U,D){const k=sm(U/D);inside();L.dim(.55);stool.visible=true;stool.position.set(.2,0,.3);lockJar.visible=true;lockJar.position.set(.2,.9,.3);lockJar.scale.setScalar(1.7);
 lockJar.u.core.scale.setScalar(1+sn(U*3)*.2);
 put(LK,1.15,-.4,{s:.85,f:'flat',p:'idle',ry:-.4});put(W,-.95,.4,{s:.85,f:U>1.6?'shock':'ask',p:U>1.6?'gasp':'idle',ry:.5,react:1.6});
 cam(lp(-.1,.1,k),2.0,lp(5.6,5.1,k),0,1.6,0,56);light(0,0,6)},
}}
