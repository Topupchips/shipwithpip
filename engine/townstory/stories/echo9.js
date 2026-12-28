/* ECHO, EPISODE 9 (original hero): the jar on Wren's step says FROM WREN in wobbly letters. It is her own writing from when she was four; Grandma
   kept it all these years (Wren cannot hear Grandma's voice any more, so Grandma only smiles). The jar's label, in plain sight: RAIN ON OUR ROOF.
   That night snow shuts the mountain tunnel with the night train inside: a hundred people ringing the train bell. Wren walks into the bell (heard on
   the radio). Too many hands to hold, so she opens the jar: rain falls everywhere, so all one hundred can hear it and follow it home. Cost: she can
   never hear rain again. Warm end: Grandma holds Wren's hand out in the rain and she feels every drop. Hook: under the lid, little Wren wrote
   THERE IS ONE MORE JAR. */
import cast from './echocast.js';
export default X=>{const L=cast(X),{T,P,box,plane,textTex,put,cam,light,say,sm,lp,sn}=X,PI=Math.PI,{cyl,sph}=L;
L.add('gma',{skin:0xc98a5e,shirt:0x5fca68,stripe:0xffffff,pants:0x5a5f74,hair:0xeceef4,bun:1,sf:'gl'});
L.add('cond',{skin:0x8a5a3c,shirt:0x2a3a6a,stripe:0xffd34d,pants:0x2a2e40,hair:0x1c1818});
const SK=[0xffd3ad,0x7a4d32,0xe8b48a,0xc98a5e,0x8a5a3c,0xffcb9c],HR=[0xd9b25a,0x1c1818,0x9a4f22,0x2a1a14,0x5a3a22,0xb5562a,0xeceef4];
const COAT=[0xe8483c,0x3487ea,0xffc629,0x9a5be0,0x4fc255,0xff7fb5,0xff9a4d,0x12b5a6,0x8a6a54];
const PS=[...Array(100)].map((_,i)=>L.add('pa'+i,{skin:SK[(i*5)%6],shirt:COAT[(i*7)%9],stripe:0xffffff,pants:[0x2a2e40,0x4a5a8a,0x5a4a3a][i%3],hair:HR[(i*3)%7],long:i%3==0?1:0}));
const W=P.wren,M=P.wmom,G=P.gma,C=P.cond;
L.follow('x_end','FOLLOW FOR EPISODE 10',{y:560});
const GOLD=0xffd34d,BELL=0xffb84d,RAIN=0x7fe0ff;
/* the jar from little Wren: wobbly label on the glass, paper tag on the lid */
const jar=L.jar(RAIN,'','rn9');plane(jar,.78,.34,textTex('RAIN ON|OUR ROOF','#fff6d6','#25222f',460,200,50),0,.3,.31);
{const tg=L.G(jar);box(tg,.62,.36,.02,0xfff6d6,0,0,0,.01);plane(tg,.58,.32,textTex('FROM|WREN','#fff6d6','#3487ea',300,170,62),0,0,.02);tg.position.set(.36,.78,.2);tg.rotation.z=-.25}
const openJar=L.jar(RAIN,'','ro9');plane(openJar,.78,.34,textTex('RAIN ON|OUR ROOF','#fff6d6','#25222f',460,200,50),0,.3,.31);openJar.children.filter(m=>m.geometry&&m.geometry.type=='CylinderGeometry'&&Math.abs(m.position.y-.66)<.01).forEach(m=>m.visible=false);
const lid=L.G();cyl(lid,.3,.3,.1,0x9a6a44,0,0,0);
/* the underside of the lid, close up, for the last shot */
const under=L.G();cyl(under,1.3,1.3,.2,0x9a6a44,0,0,0);under.children[0].rotation.x=PI/2;plane(under,1.9,1.1,textTex('THERE IS|ONE MORE JAR','#c9925e','#3487ea',560,320,70),0,0,.12);
/* an old drawing by little Wren, same wobbly letters */
const draw=L.G();box(draw,1.7,1.2,.04,0xfff6d6,0,0,0,.01);plane(draw,1.6,1.1,textTex('WREN|AGE 4','#fff6d6','#3487ea',520,360,96),0,0,.03);
/* radio on the kitchen counter */
const radio=L.G();box(radio,.9,.55,.4,0x8a3a2c,0,0,0,.08);cyl(radio,.17,.17,.06,0x2a2e40,-.2,0,.2).rotation.x=PI/2;box(radio,.3,.2,.04,0xffe6a8,.22,.05,.21,.02);box(radio,.03,.6,.03,0xb0b6c0,.35,.55,0);
/* the mountain with the tunnel shut by snow */
const mtn=L.G();{const m=new T.Mesh(new T.ConeGeometry(16,14,7),X.mat(0x5a6478));m.position.set(0,6,-12);m.castShadow=true;mtn.add(m);const cap=new T.Mesh(new T.ConeGeometry(6.5,5.6,7),X.mat(0xf4f8ff));cap.position.set(0,10.3,-12);mtn.add(cap);
 box(mtn,160,1,160,0xeef3fb,0,-.5,-10,.02);m.position.z=-16;cap.position.z=-16;box(mtn,30,9,2,0x6a7488,0,4.5,-4,.05);box(mtn,30,.6,2.4,0xf4f8ff,0,9.2,-4,.05);const mouth=new T.Mesh(new T.CircleGeometry(2.6,32,0,PI),new T.MeshBasicMaterial({color:0x0e1020}));mouth.position.set(0,0,-2.94);mtn.add(mouth);
 for(let i=0;i<9;i++)sph(mtn,.9+(i%3)*.3,0xffffff,-2.4+i*.6,.3+(i%2)*.4,-2.6+(i%3)*.15);for(let i=0;i<6;i++){const g=L.G(mtn);box(g,.4,1,.4,0x5a3a24,0,.5,0,.04);for(let j=0;j<3;j++){const c=new T.Mesh(new T.ConeGeometry(1.4-j*.35,1.4,8),X.mat(0x3a6a5a));c.position.y=1.3+j*.7;g.add(c)}g.position.set((i<3?-1:1)*(5+(i%3)*3),0,-3-(i%3)*1.5)}
 for(let i=0;i<2;i++){box(mtn,.12,.12,30,0x8a8f9c,(i?.7:-.7),.06,8,.01)}}
/* inside the tunnel: dark arch, the train with lit windows */
const tun=L.G();{const a=new T.Mesh(new T.CylinderGeometry(18,18,80,48,1,true,0,PI),new T.MeshStandardMaterial({color:0x3a3a48,side:T.DoubleSide,roughness:1}));a.rotation.z=PI/2;a.position.set(0,0,-2);tun.add(a);for(let i=0;i<8;i++){const m=new T.Mesh(new T.SphereGeometry(.18,10,8),new T.MeshBasicMaterial({color:0xffd98a,fog:false}));m.position.set(-21+i*6,7.5,-13);tun.add(m)}
 box(tun,60,.2,14,0x2a2a34,0,-.1,0,.02);for(let i=0;i<2;i++)box(tun,60,.1,.12,0x8a8f9c,0,.05,-2.6+i*1.2,.01)}
const train=L.G(tun);for(let c=0;c<4;c++){const x=-15+c*10.2;box(train,9.6,3.0,2.8,0x2f6f9a,x,1.9,-3.4,.12);box(train,9.6,.3,2.9,0xffc629,x,.9,-3.4,.04);box(train,9.8,.25,3.0,0x1f4f6a,x,3.5,-3.4,.06);
 for(let w=0;w<5;w++){const m=new T.Mesh(new T.PlaneGeometry(1.2,1.0),new T.MeshBasicMaterial({color:0xffe6a8,fog:false}));m.position.set(x-3.6+w*1.8,2.3,-1.99);train.add(m)}}
const tbell=L.G();{const b=new T.Mesh(new T.CylinderGeometry(.12,.3,.4,24,1,true),X.mat(0xffc629));b.material.side=T.DoubleSide;tbell.add(b);sph(tbell,.07,0x7a4a2c,0,-.22,0)}
const inTun=(k=.35)=>{L.indoor();tun.visible=true;L.night(k,0x10121e);L.lamp.position.set(0,4.5,2.5);L.lamp.intensity=6};
/* a hundred people beside the train: 4 rows of 25 */
const HP=[...Array(100)].map((_,i)=>{const r=Math.floor(i/25),c=i%25;return[(c-12)*.82+(r%2)*.4,-1.2+r*.85]});
const crowd=(o,n=100)=>{for(let i=0;i<n;i++){const [x,z]=HP[i];put(PS[i],x,z,{s:.58,f:'worry',p:i%4?'idle':'cross',ry:sn(i*2.1)*.3,...(typeof o==='function'?o(i):o)})}};
/* rain, as falling blue streaks */
const RN=L.G();const dr=[...Array(160)].map(()=>box(RN,.04,.4,.04,RAIN,0,0,0,.01));
const rain=(cx=0,cz=0,w=20,h=8,dz=8,c=RAIN)=>{RN.visible=true;dr.forEach((m,j)=>{const t=(X.GT*1.6+j*.371)%1;m.material.color.setHex(c);m.position.set(cx+((j*.618)%1-.5)*w,h-t*h,cz+((j*.391)%1-.5)*dz)})};
/* kitchen, and the front of Wren's house */
const kitchen=(k=.95)=>{L.indoor();L.dim(k);L.lamp.position.set(0,3.6,1.4);L.lamp.intensity=3;L.kit.visible=true};
const house=L.G();box(house,9,4.4,3,0xe8b780,0,2.2,-2.0,.05);box(house,9.6,.3,3.6,0x7a3a2c,0,4.5,-2.0,.04);
{const r=new T.Mesh(new T.ConeGeometry(6.4,2.4,4),X.mat(0x8a3a2c));r.rotation.y=PI/4;r.scale.z=.45;r.position.set(0,5.8,-2.0);r.castShadow=true;house.add(r)}
box(house,1.5,2.6,.1,0x9a5a34,0,1.3,-.46,.02);{const d=new T.Mesh(new T.PlaneGeometry(1.3,2.4),new T.MeshBasicMaterial({color:0xffd98a,fog:false}));d.position.set(0,1.25,-.4);house.add(d)}
for(const s of[-1,1]){box(house,1.7,1.4,.1,0xffffff,s*2.8,2.4,-.46,.02);const w=new T.Mesh(new T.PlaneGeometry(1.5,1.2),new T.MeshBasicMaterial({color:0xffe6a8,fog:false}));w.position.set(s*2.8,2.4,-.4);house.add(w)}
box(house,2.4,.3,1.2,0xb0a090,0,.15,.3,.02);const porch=L.G(house);box(porch,4.6,.15,2.2,0x7a3a2c,0,3.0,.6,.03);for(const s of[-1,1])box(porch,.15,3.0,.15,0xffffff,s*2.2,1.5,1.6,.02);
const yard=L.G();box(yard,160,1,160,0xeef3fb,0,-.5,-10,.02);
const front=(k=.4)=>{L.indoor();L.night(k,0x1c2244);house.visible=yard.visible=true;L.lamp.position.set(0,2.6,1.6);L.lamp.intensity=4};
const grey=()=>{L.indoor();L.night(.85,0x7a8aa0);house.visible=yard.visible=true;porch.visible=true;L.lamp.position.set(0,2.4,2.2);L.lamp.intensity=2.5};
return{
e9_card(q,U,D){X.extras(3);L.board([['ECHO','#ffd928'],['EPISODE 9','#ffffff']],sm(U*6+.5)*(U<D-.5?1:1-sm((U-D+.5)/.3)),100);
 L.spin(L.ring(GOLD),.3,1.3,.6,U,.9*(U<.9?1:L.gone(.9,U)));L.burst(.3,1.3,.7,.25,U,GOLD);
 put(W,.3,.8,{s:.85*L.come(.25,U),f:'smug',p:U>1.3?'hips':'idle',talk:U>.4&&U<D-.6,react:.4});
 cam(lp(.0,.3,sm(U/D)),2.0,lp(5.4,4.9,sm(U/D)),.3,1.9,.2);light(0,0,6)},
e9_jar(q,U,D){const k=sm(U/D),t=1.4;front(.36);jar.visible=true;jar.u.core.scale.setScalar(1+sn(U*3)*.2);
 if(U<t){jar.position.set(.35,.32,.7);jar.scale.setScalar(1.6)}else{const u=sm((U-t)/.5);jar.position.set(lp(.35,.45,u),lp(.32,.9,u),lp(.7,1.6,u));jar.scale.setScalar(lp(1.6,1.1,u))}
 put(W,-.55,1.2,{s:.85,f:U>t?'ask':'flat',p:U>t?'plead':'idle',ry:.4,react:t});
 cam(lp(-.1,.1,k),1.7,lp(5.3,4.8,k),0,1.2,.8,56);light(0,1,6)},
e9_old(q,U,D){const k=sm(U/D),t=1.3;kitchen(.95);jar.visible=true;jar.position.set(-.35,1.06,.4);jar.scale.setScalar(1.4);
 draw.visible=true;draw.position.set(.75,lp(.6,1.7,sm((U-t)/.5)),.55);draw.scale.setScalar(.75*L.come(t,U));draw.rotation.z=sn(U*1.3)*.05;
 put(M,1.4,-.3,{s:.85,f:'happy',p:U>t?'point':'idle',ry:-.5});put(W,-1.05,.6,{s:.85,f:U>t+.6?'shock':'ask',p:U>t+.6?'gasp':'chin',ry:.5,react:t+.6});
 cam(lp(-.1,.1,k),2.0,lp(5.6,5.1,k),0,1.55,.3,56);light(0,0,6)},
e9_gma(q,U,D){const k=sm(U/D),t=1.6;kitchen(.95);jar.visible=true;jar.position.set(.05,1.06,.4);jar.scale.setScalar(1.3);
 put(G,.9,.5,{s:.85,f:'joy',p:U<t?'point':'plead',ry:-.5});put(W,-.9,.7,{s:.85,f:U>t?'joy':'worry',p:U>t?'plead':'idle',ry:.5,react:t});
 cam(lp(.1,-.1,k),2.0,lp(5.4,4.9,k),0,1.65,.4,56);light(0,0,6)},
e9_tunnel(q,U,D){const k=sm(U/D);L.indoor();L.night(.5,0x1c2244);mtn.visible=true;rain(0,-2,24,10,10,0xffffff);
 cam(lp(-1.5,1.0,k),lp(3.2,2.8,k),lp(13,11.5,k),0,2.6,-3,58);light(0,-4,16)},
e9_train(q,U,D){const k=sm(U/D);inTun(.4);crowd(i=>({f:'worry',p:i%5?'idle':'cross',ry:0}));
 put(C,8.6,1.6,{s:.62,f:'worry',p:'up',ry:-.3});tbell.visible=true;tbell.position.set(8.75,2.35+Math.abs(sn(U*7))*.05,1.85);tbell.rotation.z=sn(U*9)*.5;
 L.notes(0,5,[8.8,2.4,1.9],[6.5,4.6,1.0],U,BELL,.5,.7,.5);
 cam(lp(2.0,3.4,k),lp(3.4,3.0,k),lp(12.5,11.0,k),2.2,1.6,-.6,58);light(0,0,16)},
e9_step(q,U,D){const t=D-1.05,kk=sm((U-t+.9)/.9);kitchen(.7);radio.visible=true;radio.position.set(-1.4,1.5,-2.85);
 L.notes(0,6,[-1.4,1.7,-2.6],[0,2.2,.6],U,BELL,.45,.7,.3);
 L.spin(L.ring(BELL),.3,1.6,-1.8,U,.95*(U<t+.4?sm(U*2):L.gone(t+.4,U)));
 put(W,.3,lp(1.4,-1.6,kk),{s:.85*L.gone(t,U),ry:U>t-1.2?PI:0,f:U<1?'ask':'flat',p:U<1?'ear':'idle',walk:kk>0&&kk<1?6:0});
 L.burst(.3,1.6,-1.7,t+.05,U,BELL);cam(.3,2.3,lp(5.6,5.0,sm(U/D)),0,1.6,-1.0);light(0,0,6)},
e9_found(q,U,D){const k=sm(U/D);inTun(.4);crowd(i=>({f:U>.6+i*.008?'shock':'worry',p:U>.6&&i%3==0?'gasp':'idle',ry:0,react:.6}));
 L.spin(L.ring(BELL),0,1.4,3.0,U,.8*(U<.5?1:L.gone(.5,U)));L.burst(0,1.4,3.1,.1,U,BELL);
 put(W,0,2.8,{s:.85*L.come(.1,U),f:U>1.6?'worry':'flat',p:U>1.6?'plead':'idle',react:1.6});
 cam(lp(.6,0,k),3.0,lp(11.0,10.0,k),0,1.4,.2,58);light(0,1,12)},
e9_open(q,U,D){const k=sm(U/D),t=D-1.6,op=U>t;inTun(.45);crowd(i=>({f:op?'shock':'worry',p:op&&i%3==0?'gasp':'idle',ry:0,react:t}),40);
 put(W,0,2.4,{s:.85,f:op?'joy':'flat',p:'up'});
 jar.visible=!op;jar.position.set(0,2.35,2.6);jar.scale.setScalar(1.15);jar.u.core.scale.setScalar(1+sn(U*3)*.2);
 openJar.visible=op;openJar.position.set(0,2.35,2.6);openJar.scale.setScalar(1.15);openJar.u.core.scale.setScalar(1.2+sn(U*5)*.25);
 lid.visible=true;lid.position.set(op?sn((U-t)*2)*.6:0,op?3.1+(U-t)*2.2:3.1,2.6);lid.rotation.z=op?(U-t)*4:0;
 L.burst(0,2.7,2.7,t,U,RAIN);if(op)rain(0,1,lp(2,16,sm((U-t)/1.2)),7,6);
 cam(lp(-.2,.2,k),2.4,lp(7.2,6.6,k),0,2.0,1.6,56);light(0,1,10)},
e9_hear(q,U,D){const k=sm(U/D);inTun(.5);rain(0,0,26,7,8);crowd(i=>({f:U>.5+i*.01?'joy':'shock',p:i%3==0?'ear':i%3==1?'up':'idle',ry:0,react:.5+i*.01}));
 put(W,0,2.6,{s:.85,f:'joy',p:'plead'});
 cam(lp(-1.0,1.0,k),lp(4.2,3.8,k),lp(13.5,12.5,k),0,1.4,-.2,58);light(0,0,16)},
e9_go(q,U,D){const t=D-1.05,kk=sm((U-t+1)/1);inTun(.5);rain(0,0,26,7,8);const s=L.gone(t,U);
 L.spin(L.ring(RAIN),0,1.6,-1.6,U,1.6*(U<t+.4?sm(U*3):L.gone(t+.4,U)));
 crowd(i=>({s:.58*s,f:'happy',p:'idle',ry:U>t-1.4?PI:0}));
 put(W,0,lp(2.6,-1.2,kk),{s:.85*s,f:'flat',p:'idle',ry:U>t-1.4?PI:0,walk:kk>0&&kk<1?6:0});
 L.burst(0,1.6,-1.4,t+.05,U,RAIN);cam(.2,4.0,lp(13,12,sm(U/D)),0,1.4,-.6,58);light(0,0,14)},
e9_home(q,U,D){const k=sm(U/D);front(.45);
 L.spin(L.ring(RAIN),0,1.8,6.2,U,.9*(U<.5?1:L.gone(.5,U)));L.burst(0,1.8,6.3,.1,U,RAIN);
 for(let i=0;i<100;i++){const r=Math.floor(i/20),c=i%20;put(PS[i],(c-9.5)*.8+(r%2)*.3,.6+r*.8,{s:.55*L.come(.1+i*.01,U),f:'joy',p:i%2?'up':'wave',jump:U>1.4?Math.abs(sn(U*6+i))*.1:0})}
 put(W,0,5.6,{s:.8*L.come(.1,U),f:U>1.6?'smug':'joy',p:U>1.6?'hips':'up'});
 cam(lp(-.4,.4,k),lp(5.2,4.6,k),lp(15,13.6,k),0,1.4,2.2,60);light(0,2,14)},
e9_cost(q,U,D){const k=sm(U/D);grey();rain(0,2.7,14,7,1.2);
 put(W,0,.7,{s:.85,f:U<1.2?'happy':'worry',p:U<1.2?'up':'ear',react:1.2});
 cam(lp(.1,-.1,k),1.9,lp(7.2,6.6,k),0,1.6,.8,56);light(0,1,6)},
e9_feel(q,U,D){const k=sm(U/D),t=1.8;grey();rain(0,2.7,12,7,1.2);
 put(G,.75,.6,{s:.85,f:'joy',p:'point',ry:-.3});put(W,-.6,.8,{s:.85,f:U>t?'joy':'worry',p:U>t?'point':'idle',ry:.3,react:t,jump:U>t+.3?Math.abs(sn(U*6))*.04:0});
 cam(lp(-.1,.1,k),1.9,lp(7.0,6.4,k),0,1.6,.9,56);light(0,1,6)},
x_end(q,U,D){const k=sm(U/D),t=1.4;kitchen(.85);openJar.visible=true;openJar.position.set(-1.3,1.06,.3);openJar.scale.setScalar(1.2);
 under.visible=true;under.position.set(.55,lp(1.3,2.9,sm((U-t)/.6)),.9);under.scale.setScalar(.7*L.come(t,U));under.rotation.z=sn(U*1.2)*.04;
 put(W,-.4,1.7,{s:.85,f:U>t+.8?'shock':'ask',p:U>t+.8?'gasp':'chin',ry:.3,react:t+.8});
 cam(lp(-.1,.1,k),1.9,lp(5.6,5.1,k),0,1.9,.7,56);light(0,1,6)},
}}
