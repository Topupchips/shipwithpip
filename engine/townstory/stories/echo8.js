/* ECHO, EPISODE 8 (original hero): Lark's last jar is locked, "for when Wren runs out". Mom and Grandma locked it; no key, only a note: OPEN IT ONLY
   TOGETHER (planted). Lark puts it in Wren's coat. That night the town choir (fifty singers) is lost on the frozen lake in a whiteout, singing to stay brave.
   Wren walks into their singing, then has no sound from home left. Payoff of the note: fifty hands lift one lid, and the jar opens. Inside: Wren's very
   first laugh, saved by Mom and Grandma. All hold hands and come out in Wren's kitchen. Cost: she can never hear herself laugh. Warm end: the choir comes
   to her door and laughs for her; she sees every laugh. Hook: a new jar on her step, labelled FROM WREN. */
import cast from './echocast.js';
export default X=>{const L=cast(X),{T,P,box,plane,textTex,put,cam,light,say,sm,lp,sn}=X,PI=Math.PI,{cyl,sph}=L;
L.add('lark',{skin:0xe8b48a,shirt:0xa77bf3,stripe:0xffffff,pants:0x4a5a8a,hair:0xb5562a,long:1});
L.add('gma',{skin:0xc98a5e,shirt:0x5fca68,stripe:0xffffff,pants:0x5a5f74,hair:0xeceef4,bun:1,sf:'gl'});
const SK=[0xffd3ad,0x7a4d32,0xe8b48a,0xc98a5e,0x8a5a3c,0xffcb9c],HR=[0xd9b25a,0x1c1818,0x9a4f22,0x2a1a14,0x5a3a22,0xb5562a,0xeceef4];
const ROBE=[0x2f4fa0,0x8a2f4a];
const CH=[...Array(50)].map((_,i)=>L.add('ch'+i,{skin:SK[(i*5)%6],shirt:ROBE[i%2],stripe:0xffd34d,pants:0x2a2e40,hair:HR[(i*3)%7],long:i%3==0?1:0}));
const W=P.wren,LK=P.lark,M=P.wmom,G=P.gma;
L.follow('x_end','FOLLOW FOR EPISODE 9',{y:560});
const GOLD=0xffd34d,SING=0xff9ad0,LAUGH=0xffe066;
const JC=[0xff6f91,0xffd34d,0x45bdf0,0xa77bf3,0x5fca68,0xff9a4d,0x12b5a6];
/* Lark's boathouse, inside (as in ep 4 and 7): shelves of glowing jars */
const bh=L.rm(0x9a7350,0x6a4a34,0xc9a070);{box(bh,1.5,2.5,.12,0x5a3a24,0,1.25,-3.26);box(bh,1.6,1.0,.1,0x1b2a4a,-2.6,3.6,-3.28)}
const shelf=L.G(),cores=[];for(let r=0;r<3;r++)for(const side of[-1,1]){box(shelf,2.6,.1,.6,0x7a4a2c,side*2.6,1.3+r*1.15,-3.0,.02);for(let i=0;i<5;i++){const x=side*2.6-1.0+i*.5,y=1.35+r*1.15,c=JC[(i+r*3+(side>0?2:0))%7];
 const gl=new T.Mesh(new T.CylinderGeometry(.18,.18,.42,18),new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.35,roughness:.1}));gl.position.set(x,y+.21,-3.0);shelf.add(gl);
 const co=new T.Mesh(new T.SphereGeometry(.11,12,10),new T.MeshBasicMaterial({color:c,fog:false}));co.position.set(x,y+.2,-3.0);shelf.add(co);cores.push(co);cyl(shelf,.19,.19,.06,0x9a6a44,x,y+.44,-3.0)}}
const inside=()=>{L.indoor();L.dim(.75);L.lamp.position.set(0,3.4,1.2);L.lamp.intensity=5;bh.visible=shelf.visible=true;cores.forEach((c,i)=>c.scale.setScalar(1+sn(X.GT*4+i)*.15))};
const stool=L.G();box(stool,.9,.9,.9,0x7a4a2c,0,.45,0,.04);
/* the locked jar, with chain and padlock */
const lockJar=L.jar(GOLD,'','lk8');plane(lockJar,.78,.34,textTex('FOR WHEN|WREN RUNS OUT','#fff6d6','#25222f',460,200,46),0,.3,.31);{const lk=L.G(lockJar);box(lk,.26,.22,.1,0xb0b6c0,0,0,0,.03);const sh=new T.Mesh(new T.TorusGeometry(.08,.025,8,20,PI),X.mat(0xb0b6c0));sh.position.y=.11;lk.add(sh);lk.position.set(0,.74,.2);
 const ch=box(lockJar,.66,.04,.04,0x8a8f9c,0,.62,.3,.01);ch.rotation.z=.5;const ch2=box(lockJar,.66,.04,.04,0x8a8f9c,0,.62,.3,.01);ch2.rotation.z=-.5}
/* the note */
const note=L.G();box(note,1.5,1.0,.04,0xfff6d6,0,0,0,.01);plane(note,1.4,.9,textTex('OPEN IT|ONLY TOGETHER','#fff6d6','#25222f',560,360,64),0,0,.03);
/* the open jar: lid off, label shows what was inside */
const openJar=L.jar(LAUGH,'','op8');plane(openJar,.78,.34,textTex('WREN|FIRST LAUGH','#fff6d6','#25222f',460,200,52),0,.3,.31);openJar.children.filter(m=>m.geometry&&m.geometry.type=='CylinderGeometry'&&Math.abs(m.position.y-.66)<.01).forEach(m=>m.visible=false);
const lid=L.G();cyl(lid,.3,.3,.1,0x9a6a44,0,0,0);
/* frozen lake in a whiteout */
const lake=L.G();box(lake,160,1,160,0xd8ecf8,0,-.5,-10,.02);for(let i=0;i<22;i++){const a=i*1.7,x=(i-11)*2.6+sn(a)*.8,z=-1.5+(i%5)*2.2;box(lake,1.6+(i%3)*.8,.02,.06,0xffffff,x,.01,z,.01).rotation.y=a}
for(let i=0;i<10;i++){const g=L.G(lake);const x=-30+i*6.5,z=-26-(i%2)*3;box(g,.4,1,.4,0x5a3a24,0,.5,0,.04);for(let j=0;j<3;j++){const c=new T.Mesh(new T.ConeGeometry(1.6-j*.4,1.6,8),X.mat(0x3a6a5a));c.position.y=1.4+j*.8;g.add(c)}g.position.set(x,0,z)}
const SN=L.G();const fl=[...Array(140)].map(()=>box(SN,.1,.1,.1,0xffffff,0,0,0,.03));
const snow=(cx=0,cz=0,w=22,h=10)=>{SN.visible=true;fl.forEach((m,j)=>{const t=(X.GT*.5+j*.371)%1;m.position.set(cx+((j*.618)%1-.5)*w+sn(X.GT*1.8+j)*.4+t*3,h-t*h,cz+((j*.391)%1-.5)*12)})};
const ice=(k=.5)=>{L.indoor();lake.visible=true;L.night(k,0x7d8eb0);snow(0,1)};
/* fifty singers huddled on the ice */
const HP=[...Array(50)].map((_,i)=>{const r=Math.floor(i/10),c=i%10;return[(c-4.5)*.95+(r%2)*.35,-r*.9+1.0]});
const huddle=o=>{for(let i=0;i<50;i++){const [x,z]=HP[i];put(CH[i],x,z,{s:.62,f:'worry',p:i%4?'idle':'cross',ry:sn(i*2.1)*.3,...(typeof o==='function'?o(i):o)})}};
/* a ring of singers around Wren and the jar */
const RP=[...Array(50)].map((_,i)=>{const ring=i<18?0:i<34?1:2,n=[18,16,16][ring],j=i-[0,18,34][ring],a=(j/n)*PI*2+ring*.2,r=1.7+ring*1.0;return[Math.cos(a)*r,Math.sin(a)*r*.8-.6]});
/* kitchen and the front of Wren's house at night */
const kitchen=(k=.95)=>{L.indoor();L.dim(k);L.lamp.position.set(0,3.6,1.4);L.lamp.intensity=3;L.kit.visible=true};
const house=L.G();box(house,9,4.4,3,0xe8b780,0,2.2,-2.0,.05);box(house,9.6,.3,3.6,0x7a3a2c,0,4.5,-2.0,.04);
{const r=new T.Mesh(new T.ConeGeometry(6.4,2.4,4),X.mat(0x8a3a2c));r.rotation.y=PI/4;r.scale.z=.45;r.position.set(0,5.8,-2.0);r.castShadow=true;house.add(r)}
box(house,1.5,2.6,.1,0x9a5a34,0,1.3,-.46,.02);{const d=new T.Mesh(new T.PlaneGeometry(1.3,2.4),new T.MeshBasicMaterial({color:0xffd98a,fog:false}));d.position.set(0,1.25,-.4);house.add(d)}
for(const s of[-1,1]){box(house,1.7,1.4,.1,0xffffff,s*2.8,2.4,-.46,.02);const w=new T.Mesh(new T.PlaneGeometry(1.5,1.2),new T.MeshBasicMaterial({color:0xffe6a8,fog:false}));w.position.set(s*2.8,2.4,-.4);house.add(w)}
box(house,2.4,.3,1.2,0xb0a090,0,.15,.3,.02);
const yard=L.G();box(yard,160,1,160,0xeef3fb,0,-.5,-10,.02);
const front=(k=.4)=>{L.indoor();L.night(k,0x1c2244);house.visible=yard.visible=true;L.lamp.position.set(0,2.6,1.6);L.lamp.intensity=4};
return{
e8_card(q,U,D){X.extras(3);L.board([['ECHO','#ffd928'],['EPISODE 8','#ffffff']],sm(U*6+.5)*(U<D-.5?1:1-sm((U-D+.5)/.3)),100);
 L.spin(L.ring(GOLD),.3,1.3,.6,U,.9*(U<.9?1:L.gone(.9,U)));L.burst(.3,1.3,.7,.25,U,GOLD);
 put(W,.3,.8,{s:.85*L.come(.25,U),f:'smug',p:U>1.3?'hips':'idle',talk:U>.4&&U<D-.6,react:.4});
 cam(lp(.0,.3,sm(U/D)),2.0,lp(5.4,4.9,sm(U/D)),.3,1.9,.2);light(0,0,6)},
e8_jar(q,U,D){const k=sm(U/D);inside();L.dim(.6);stool.visible=true;stool.position.set(0,0,.4);lockJar.visible=true;lockJar.position.set(0,.9,.4);lockJar.scale.setScalar(1.7);lockJar.u.core.scale.setScalar(1+sn(U*3)*.2);
 put(LK,1.15,-.3,{s:.85,f:'flat',p:'idle',ry:-.4});put(W,-1.05,.4,{s:.85,f:U>1.4?'ask':'flat',p:U>1.4?'chin':'idle',ry:.5,react:1.4});
 cam(lp(.1,-.1,k),2.0,lp(5.4,4.9,k),0,1.6,0,56);light(0,0,6)},
e8_who(q,U,D){const k=sm(U/D);inside();stool.visible=true;stool.position.set(0,0,.2);lockJar.visible=true;lockJar.position.set(0,.9,.2);lockJar.scale.setScalar(1.4);
 put(M,-2.1,-1.2,{s:.8,f:'happy',p:'idle',ry:.3});put(G,-1.1,-1.5,{s:.8,f:'happy',p:'hips',ry:.2});
 put(LK,1.2,.3,{s:.85,f:'happy',p:'point',ry:-.6,talk:U>.3&&U<D-.7});put(W,.2,1.3,{s:.85,f:U>1.5?'shock':'ask',p:U>1.5?'gasp':'idle',ry:-.2,react:1.5});
 cam(lp(-.3,.1,k),2.3,lp(6.6,6.0,k),-.3,1.5,-.2,56);light(0,0,7)},
e8_note(q,U,D){const k=sm(U/D);inside();L.dim(.65);note.visible=true;note.position.set(0,2.1+sn(U*2)*.03,.6);note.rotation.set(0,0,sn(U*1.3)*.04);note.scale.setScalar(L.come(.15,U));
 const t=1.9;put(LK,1.1,.3,{s:.85,f:'happy',p:U>t?'plead':'idle',ry:-.5});
 put(W,-1.0,.5,{s:.85,f:U>t?'joy':'flat',p:U>t?'plead':'idle',ry:.4,react:t});
 lockJar.visible=U>t;lockJar.position.set(-.6,1.2,.9);lockJar.scale.setScalar(.8*L.come(t,U));
 cam(lp(.1,-.1,k),2.1,lp(4.8,4.3,k),0,1.9,.3,56);light(0,0,6)},
e8_lake(q,U,D){const k=sm(U/D);ice(lp(.7,.45,k));for(let i=0;i<50;i++){const [x,z]=HP[i];put(CH[i],x+lp(-3,0,k),z,{s:.62,f:U>1.6?'worry':'happy',p:'idle',ry:-PI/2*(1-k),walk:k<1?5:0,talk:U<1.4})}
 cam(lp(-1.0,.6,k),lp(7.0,6.0,k),lp(17,15,k),0,1.1,-1.0,56);light(0,-1,16)},
e8_lost(q,U,D){const k=sm(U/D);ice(.45);huddle(i=>({f:'worry',p:i%5?'idle':'cross',talk:true,hy:Math.abs(sn(U*9+i))*.02}));
 L.notes(0,6,[-2,2.2,0],[2,5.0,-2],U,SING,.4,.9,.8);
 cam(lp(.6,-.2,k),lp(3.6,3.2,k),lp(9.5,8.6,k),0,1.4,0,54);light(0,0,12)},
e8_step(q,U,D){const t=D-1.05,kk=sm((U-t+.9)/.9);kitchen(.7);
 L.notes(0,6,[-1.6,3.1,-3.0],[0,2.2,.6],U,SING,.45,.7,.3);
 L.spin(L.ring(SING),-.2,1.6,-1.8,U,.95*(U<t+.4?sm(U*2):L.gone(t+.4,U)));
 put(W,0,lp(1.4,-1.6,kk),{s:.85*L.gone(t,U),ry:U>t-1.2?PI:0,f:U<1?'ask':'flat',p:U<1?'ear':'idle',walk:kk>0&&kk<1?6:0});
 L.burst(-.2,1.6,-1.7,t+.05,U,SING);cam(.3,2.3,lp(5.6,5.0,sm(U/D)),0,1.6,-1.0);light(0,0,6)},
e8_found(q,U,D){const k=sm(U/D);ice(.45);huddle(i=>({f:U>.6+i*.015?'shock':'worry',p:U>.6&&i%3==0?'gasp':'idle',ry:0,react:.6}));
 L.spin(L.ring(SING),0,1.4,3.4,U,.8*(U<.5?1:L.gone(.5,U)));L.burst(0,1.4,3.5,.1,U,SING);
 put(W,0,3.2,{s:.85*L.come(.1,U),f:U>1.6?'worry':'flat',p:U>1.6?'plead':'idle',react:1.6});
 cam(lp(.6,0,k),3.4,lp(11.5,10.5,k),0,1.4,.6,58);light(0,1,12)},
e8_hands(q,U,D){const k=sm(U/D),t=D-1.0,op=U>t;ice(.5);
 for(let i=0;i<50;i++){const [x,z]=RP[i];put(CH[i],x,z,{s:.62,f:op?'joy':'flat',p:U>.5+i*.02?'up':'idle',ry:0,react:.5+i*.02,jump:op?Math.abs(sn(U*7+i))*.1:0})}
 put(W,0,-.6,{s:.8,f:op?'joy':'flat',p:'up'});
 lockJar.visible=!op;lockJar.position.set(0,2.3,-.4);lockJar.scale.setScalar(1.1);
 openJar.visible=op;openJar.position.set(0,2.3,-.4);openJar.scale.setScalar(1.1);
 lid.visible=true;lid.position.set(op?sn((U-t)*2)*.6:0,op?3.0+(U-t)*2.2:3.03,-.4);lid.rotation.z=op?(U-t)*4:0;
 L.burst(0,2.6,-.3,t,U,LAUGH);cam(lp(-.4,.3,k),lp(6.2,5.6,k),lp(9.0,8.2,k),0,1.6,-.4,56);light(0,0,10)},
e8_laugh(q,U,D){const k=sm(U/D);ice(.5);huddle(i=>({s:.62,f:U>1.4?'joy':'shock',p:i%3?'idle':'gasp',react:1.4}));
 openJar.visible=true;openJar.position.set(.45,1.25,3.6);openJar.scale.setScalar(1.25);openJar.u.core.scale.setScalar(1.2+sn(U*5)*.25);
 L.notes(0,7,[.45,1.6,3.6],[.2,4.6,2.6],U,LAUGH,.5,.9,.7);
 put(W,-.3,3.4,{s:.85,f:U>.8?'joy':'shock',p:U>.8?'plead':'gasp',react:.8});
 cam(lp(-.1,.1,k),2.1,lp(7.8,7.1,k),0,1.7,3.0,54);light(0,3,8)},
e8_go(q,U,D){const t=D-1.05,kk=sm((U-t+1)/1);ice(.5);const s=L.gone(t,U);
 L.spin(L.ring(LAUGH),0,1.5,-4.0,U,1.4*(U<t+.4?sm(U*3):L.gone(t+.4,U)));L.notes(0,5,[0,1.5,-4.0],[0,4.2,-4.0],U,LAUGH,.4,.8,.8);
 huddle(i=>({s:.62*s,f:'happy',p:'idle',ry:U>t-1.4?PI:0}));
 put(W,0,lp(3.0,-2.8,kk),{s:.85*s,f:'flat',p:'idle',ry:U>t-1.4?PI:0,walk:kk>0&&kk<1?6:0});
 L.burst(0,1.5,-3.8,t+.05,U,LAUGH);cam(.2,4.2,lp(12.5,11.8,sm(U/D)),0,1.4,-.8,58);light(0,0,12)},
e8_home(q,U,D){const k=sm(U/D);kitchen(.95);
 L.spin(L.ring(LAUGH),0,2.0,-2.4,U,.8*(U<.5?1:L.gone(.5,U)));L.burst(0,2.0,-2.3,.1,U,LAUGH);
 for(let i=0;i<50;i++){const r=Math.floor(i/10),c=i%10;put(CH[i],(c-4.5)*.78+(r%2)*.25,-2.3+r*.9,{s:.5*L.come(.1+i*.018,U),f:'joy',p:i%2?'up':'wave',jump:U>1.2?Math.abs(sn(U*6+i))*.1:0})}
 put(W,0,2.9,{s:.8*L.come(.1,U),f:U>1.4?'smug':'joy',p:U>1.4?'hips':'up'});
 cam(lp(-.3,.2,k),lp(5.2,4.6,k),lp(10.5,9.6,k),0,1.2,.3,60);light(0,0,10)},
e8_cost(q,U,D){const k=sm(U/D);kitchen(.95);
 put(W,-.6,.7,{s:.85,f:U<1.6?'joy':'worry',p:U<1.6?'up':'plead',ry:.45,talk:U<1.6,react:1.6,jump:U<1.6?Math.abs(sn(U*8))*.06:0});
 put(M,.7,.4,{s:.9,f:U<1.6?'joy':'worry',p:U<1.6?'point':'plead',ry:-.5,talk:U>.2&&U<1.5});
 cam(lp(.1,-.1,k),1.95,lp(4.8,4.3,k),0,1.75,.3);light(0,0,6)},
e8_sing(q,U,D){const k=sm(U/D);front(.42);
 for(let i=0;i<50;i++){const r=Math.floor(i/10),c=i%10;put(CH[i],(c-4.5)*.95+(r%2)*.3,5.6+r*.85,{s:.6,f:'joy',p:i%3==0?'up':i%3==1?'wave':'idle',ry:PI,talk:true,jump:Math.abs(sn(U*6+i))*.08})}
 put(W,0,.9,{s:.8,f:U>1.2?'joy':'ask',p:U>1.2?'plead':'idle',react:1.2});
 cam(lp(-1.5,-.8,k),lp(6.0,5.2,k),lp(17,15.5,k),0,1.2,1.5,56);light(0,3,14)},
e8_see(q,U,D){const k=sm(U/D);front(.45);
 for(let i=0;i<14;i++){put(CH[i],-3.9+i*.6,4.2+(i%2)*.5,{s:.6,f:'joy',p:i%2?'up':'wave',ry:PI,talk:true,jump:Math.abs(sn(U*6+i))*.08})}
 put(W,0,1.0,{s:.85,f:U>1.6?'joy':'happy',p:U>1.6?'plead':'idle',react:1.6});put(M,-1.2,.5,{s:.85,f:'joy',p:'idle',ry:.4});
 cam(lp(.1,-.1,k),2.0,lp(5.4,4.9,k),0,1.7,1.0,56);light(0,1,6)},
x_end(q,U,D){const k=sm(U/D);front(.32);L.lamp.intensity=3;
 const nj=L.jar(0x7fe0ff,'FROM|WREN','nj8');nj.visible=true;nj.position.set(.35,.32,.7);nj.scale.setScalar(1.6);nj.u.core.scale.setScalar(1+sn(U*3)*.2);
 put(W,-.75,1.2,{s:.85,f:U>1.6?'shock':'ask',p:U>1.6?'gasp':'idle',ry:.4,react:1.6});
 cam(lp(-.1,.1,k),1.6,lp(4.6,4.1,k),0,1.1,.6,56);light(0,1,6)},
}}
