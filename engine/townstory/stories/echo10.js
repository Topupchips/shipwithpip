/* ECHO, EPISODE 10 (original hero): little Wren wrote THERE IS ONE MORE JAR. Plant in plain sight, shot 2: quiet sounds make small doors,
   loud sounds make big doors (a sleeping cat's tiny ring, a drum's big ring). Wren finds the jar behind Grandpa's old foghorn in the closed
   lighthouse: GRANDPA'S HORN, saved the last night it ever blew. That night fog swallows the sea and the ferry is lost. Wren walks into the
   captain's voice on the radio and lands on deck: two hundred people, and you cannot walk a ferry through a door. Unless the door is big
   enough: she opens Grandpa's horn, the loudest sound she ever heard, and it makes a door as big as the ferry. The whole ferry sails through
   and out into their own harbor. Cost: she can never hear Grandpa's horn again. Warm end: Grandma's note, HE WOULD HAVE DONE THE SAME.
   Hook: on the ferry list, one more name. WREN, AGE 4. */
import cast from './echocast.js';
export default X=>{const L=cast(X),{T,P,box,plane,textTex,put,cam,light,sm,lp,sn}=X,PI=Math.PI,{cyl,sph}=L;
L.add('gma',{skin:0xc98a5e,shirt:0x5fca68,stripe:0xffffff,pants:0x5a5f74,hair:0xeceef4,bun:1,sf:'gl'});
L.add('cap',{skin:0xe8b48a,shirt:0x2a3a6a,stripe:0xffffff,pants:0x2a2e40,hair:0xeceef4});
const SK=[0xffd3ad,0x7a4d32,0xe8b48a,0xc98a5e,0x8a5a3c,0xffcb9c],HR=[0xd9b25a,0x1c1818,0x9a4f22,0x2a1a14,0x5a3a22,0xb5562a,0xeceef4];
const COAT=[0xe8483c,0x3487ea,0xffc629,0x9a5be0,0x4fc255,0xff7fb5,0xff9a4d,0x12b5a6,0x8a6a54];
const PS=[...Array(60)].map((_,i)=>L.add('fa'+i,{skin:SK[(i*5)%6],shirt:COAT[(i*7)%9],stripe:0xffffff,pants:[0x2a2e40,0x4a5a8a,0x5a4a3a][i%3],hair:HR[(i*3)%7],long:i%3==0?1:0}));
const W=P.wren,G=P.gma,C=P.cap,TB=P.tob;
L.follow('x_end','FOLLOW FOR EPISODE 11',{y:560});
const GOLD=0xffd34d,HORN=0xffa64d,VOICE=0x9fd0ff,QUIET=0xc9b8ff;
const glowM=(c,o=1)=>new T.MeshBasicMaterial({color:c,fog:false,transparent:o<1,opacity:o});
/* the jar: label on the glass, paper tag on the lid in little Wren's letters */
const jar=L.jar(HORN,'','hn10');plane(jar,.78,.34,textTex("GRANDPA'S|HORN",'#fff6d6','#25222f',460,200,54),0,.3,.31);
{const tg=L.G(jar);box(tg,.62,.36,.02,0xfff6d6,0,0,0,.01);plane(tg,.58,.32,textTex('FROM|WREN','#fff6d6','#3487ea',300,170,62),0,0,.02);tg.position.set(.36,.78,.2);tg.rotation.z=-.25}
const openJar=L.jar(HORN,'','ho10');plane(openJar,.78,.34,textTex("GRANDPA'S|HORN",'#fff6d6','#25222f',460,200,54),0,.3,.31);openJar.children.filter(m=>m.geometry&&m.geometry.type=='CylinderGeometry'&&Math.abs(m.position.y-.66)<.01).forEach(m=>m.visible=false);
const lid=L.G();cyl(lid,.3,.3,.1,0x9a6a44,0,0,0);
/* paper notes and the ferry list */
const card=(txt,w,h,fg,fs)=>{const g=L.G();box(g,w,h,.04,0xfff6d6,0,0,0,.01);plane(g,w-.1,h-.1,textTex(txt,'#fff6d6',fg,Math.round(560*w/h),560,fs),0,0,.03);return g};
const noteWhy=card('THE LAST|NIGHT|IT BLEW',1.3,1.1,'#2a6a3a',120);
const noteSame=card('HE WOULD|HAVE DONE|THE SAME',1.4,1.1,'#2a6a3a',112);
const list=L.G();box(list,1.5,2.0,.06,0x9a6a44,0,0,0,.02);box(list,1.36,1.8,.02,0xfff6d6,0,-.04,.04,.01);box(list,.5,.14,.08,0xb0b6c0,0,.96,.05,.02);
plane(list,1.3,1.1,textTex('FERRY LIST|MAYA, 31|OWEN, 8|ROSA, 66|...','#fff6d6','#25222f',520,440,58),0,.22,.06);
plane(list,1.3,.42,textTex('WREN, AGE 4','#fff6d6','#d1252f',520,170,72),0,-.6,.06);
/* a sleeping cat and a drum, for the rule shot */
const cat=L.G();box(cat,.7,.36,.4,0xff9a4d,0,.18,0,.14);box(cat,.36,.32,.34,0xff9a4d,.42,.3,0,.1);for(const s of[-1,1]){const e=new T.Mesh(new T.ConeGeometry(.07,.14,4),X.mat(0xff9a4d));e.position.set(.46,.52,s*.1);cat.add(e)}
box(cat,.04,.02,.06,0x25222f,.6,.32,.08,.01);box(cat,.04,.02,.06,0x25222f,.6,.32,-.08,.01);box(cat,.5,.1,.1,0xff9a4d,-.4,.12,.18,.04);box(cat,1.2,.08,.8,0x5b6fae,0,0,0,.03);
const drum=L.G();cyl(drum,.42,.42,.5,0xe8483c,0,.5,0);cyl(drum,.44,.44,.04,0xfff6d6,0,.76,0);cyl(drum,.44,.44,.04,0xffd34d,0,.25,0);
/* yard by day */
const yard=L.G();box(yard,160,1,160,0x86d860,0,-.5,-10,.02);box(yard,12,3.4,.3,0xffffff,0,1.7,-5.5,.02);for(let i=0;i<9;i++)box(yard,.3,3.8,.36,0xffffff,-5.6+i*1.4,1.9,-5.5,.04);
/* the sea, the rocks and Grandpa's lighthouse */
const sea=L.G();box(sea,400,1,400,0x1f4a6e,0,-.5,-40,.01);
const lh=L.G();{const rk=[[0,0],[1.6,.6],[-1.5,.4],[.6,1.5],[-.8,-1.3],[1.3,-1.1]];rk.forEach(([x,z],i)=>sph(lh,1.4+(i%3)*.4,0x6a7080,x,.2,z,1,.6,1));
 const st=[0xffffff,0xd1454f];for(let i=0;i<5;i++){const r0=1.45-i*.1,r1=1.35-i*.1;const m=cyl(lh,r1,r0,1.8,st[i%2],0,1.6+i*1.8,0)}
 cyl(lh,1.3,1.3,.2,0x2a2e40,0,10.6,0);const gl=new T.Mesh(new T.CylinderGeometry(.85,.85,1.2,24),new T.MeshStandardMaterial({color:0x5a6a80,transparent:true,opacity:.6,roughness:.1}));gl.position.y=11.3;lh.add(gl);
 const rf=new T.Mesh(new T.ConeGeometry(1.1,1.0,24),X.mat(0xd1454f));rf.position.y=12.4;rf.castShadow=true;lh.add(rf);box(lh,.8,1.6,.1,0x7a4a2c,0,1.4,1.42,.02)}
const lhLamp=new T.Mesh(new T.SphereGeometry(.5,16,12),glowM(0xffe6a8));lhLamp.position.y=11.3;lh.add(lhLamp);
/* fog puffs that drift across */
const FG=L.G();const puffs=[...Array(26)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(2.4+(i%3),16,12),new T.MeshBasicMaterial({color:0xd8e2ee,transparent:true,opacity:.22,depthWrite:false}));m.scale.y=.45;FG.add(m);return m});
const fog=(cx=0,cz=-6,w=40,d=30,h=2.2)=>{FG.visible=true;puffs.forEach((m,j)=>{m.position.set(cx+(((j*.618)+X.GT*.02*(1+j%3))%1-.5)*w,h+(j%4)*.7,cz+((j*.391)%1-.5)*d)})};
/* the ferry: bow toward local -x */
const ferry=L.G();{box(ferry,13,2.4,4,0xffffff,0,.7,0,.12);box(ferry,13.05,.5,4.05,0xd1454f,0,-.2,0,.05);box(ferry,13.1,.25,4.1,0x3487ea,0,1.5,0,.03);
 const bw=new T.Mesh(new T.ConeGeometry(2,2.6,4),X.mat(0xffffff));bw.rotation.set(0,PI/4,PI/2);bw.scale.set(1,1,.71);bw.position.set(-7.6,.7,0);ferry.add(bw);
 box(ferry,7,2,2.6,0xf4f6fb,1.2,2.9,-.4,.08);box(ferry,4,1.4,2.2,0xf4f6fb,1.6,4.6,-.4,.08);cyl(ferry,.5,.6,1.8,0xffc629,3.4,5.4,-.4);cyl(ferry,.52,.52,.3,0x25222f,3.4,6.3,-.4);
 for(let w=0;w<6;w++){const m=new T.Mesh(new T.PlaneGeometry(.8,.7),glowM(0xffe6a8));m.position.set(-1.4+w*1.05,3.0,.91);ferry.add(m)}
 for(let w=0;w<3;w++){const m=new T.Mesh(new T.PlaneGeometry(.8,.6),glowM(0xffe6a8));m.position.set(.4+w*1.1,4.7,.71);ferry.add(m)}
 for(let w=0;w<9;w++){const m=new T.Mesh(new T.CircleGeometry(.22,16),glowM(0xffe6a8));m.position.set(-5+w*1.2,.7,2.02);ferry.add(m)}
 for(let i=0;i<14;i++)box(ferry,.06,.5,.06,0xffffff,-6+i*.9,2.15,1.9,.01);box(ferry,12.6,.06,.06,0xffffff,0,2.4,1.9,.01);
 plane(ferry,3,.6,textTex('SEA LARK','#ffffff','#2a3a6a',500,100,72),-3.6,.75,2.03)}
/* on deck, close: a floor, the rail and the cabin wall with lit windows */
const deck=L.G();{box(deck,30,.3,12,0xc9a06a,0,-.15,0,.02);box(deck,30,4,.3,0xf4f6fb,0,2,-3.4,.02);for(let w=0;w<10;w++){const m=new T.Mesh(new T.PlaneGeometry(1.4,1.2),glowM(0xffe6a8));m.position.set(-11+w*2.4,2.3,-3.24);deck.add(m)}
 box(deck,30,.1,.1,0xffffff,0,1.2,4.6,.01);for(let i=0;i<30;i++)box(deck,.08,1.2,.08,0xffffff,-14.5+i,.6,4.6,.01);box(deck,400,1,400,0x1f4a6e,0,-1.6,0,.01)}
/* Grandpa's horn in the lamp room */
const room=L.rm(0xdfe6ee,0x8a6a54,0xffffff,0);
const horn=L.G();{const c=new T.Mesh(new T.CylinderGeometry(.12,.9,2.2,32,1,true),X.mat(0xd9a84a));c.material.side=T.DoubleSide;c.rotation.z=-PI/2;c.position.set(0,0,0);c.castShadow=true;horn.add(c);
 cyl(horn,.3,.3,.7,0xb5873a,-1.3,0,0).rotation.z=PI/2;box(horn,.2,1.4,.2,0x5a5f74,-1.1,-.7,0,.02);box(horn,1.4,.12,.8,0x5a5f74,-1.1,-1.4,0,.02)}
const win=L.G();{box(win,2.2,1.8,.1,0xffffff,0,0,0,.02);box(win,2.0,1.6,.12,0x9fb8d8,0,0,0,.02)}
/* radio for the kitchen */
const radio=L.G();box(radio,.9,.55,.4,0x8a3a2c,0,0,0,.08);cyl(radio,.17,.17,.06,0x2a2e40,-.2,0,.2).rotation.x=PI/2;box(radio,.3,.2,.04,0xffe6a8,.22,.05,.21,.02);box(radio,.03,.6,.03,0xb0b6c0,.35,.55,0);
/* the harbor dock */
const dock=L.G();box(dock,30,.4,4,0x9a6a44,0,.1,2,.02);for(let i=0;i<16;i++)cyl(dock,.18,.18,1.6,0x7a4a2c,-14+i*1.9,-.4,3.9);
const kitchen=(k=.95)=>{L.indoor();L.dim(k);L.lamp.position.set(0,3.6,1.4);L.lamp.intensity=3;L.kit.visible=true};
const seaNight=(k=.42,c=0x2a3448)=>{L.indoor();L.night(k,c);sea.visible=true};
const deckNight=()=>{L.indoor();L.night(.55,0x2a3448);deck.visible=true;L.lamp.position.set(0,3.2,2.4);L.lamp.intensity=5};
const lampRoom=()=>{L.indoor();room.visible=true;L.dim(.8);L.lamp.position.set(0,3.4,1.6);L.lamp.intensity=3;horn.visible=true;horn.position.set(-1.0,1.9,-1.6);win.visible=true;win.position.set(2.2,2.6,-3.26)};
/* deck crowd: 3 rows of 20 */
const crowd=(o)=>{for(let i=0;i<60;i++){const r=Math.floor(i/20),c=i%20;put(PS[i],(c-9.5)*.78+(r%2)*.35,-2.4+r*.8,{s:.6,ry:sn(i*2.1)*.25,...o(i)})}};
return{
e10_card(q,U,D){X.extras(3);L.board([['ECHO','#ffd928'],['EPISODE 10','#ffffff']],sm(U*6+.5)*(U<D-.5?1:1-sm((U-D+.5)/.3)),100);
 L.spin(L.ring(GOLD),.3,1.3,.6,U,.9*(U<.9?1:L.gone(.9,U)));L.burst(.3,1.3,.7,.25,U,GOLD);
 put(W,.3,.8,{s:.85*L.come(.25,U),f:'smug',p:U>1.3?'hips':'idle',talk:U>.4&&U<D-.6,react:.4});
 cam(lp(.0,.3,sm(U/D)),2.0,lp(5.4,4.9,sm(U/D)),.3,1.9,.2);light(0,0,6)},
e10_rule(q,U,D){const k=sm(U/D),t1=.5,t2=D*.55;L.indoor();yard.visible=true;
 cat.visible=true;cat.position.set(-1.25,0,1.3);cat.scale.setScalar(1.1);
 L.spin(L.ring(QUIET,'sm'),-1.2,1.05,1.4,U,.3*(U<t1?.01:sm((U-t1)/.4)));
 drum.visible=true;drum.position.set(1.1,0,-.5);put(TB,1.7,-1.1,{s:.8,f:U>t2?'joy':'happy',p:U>t2?'up':'idle',ry:-.4,jump:U>t2?Math.abs(sn(U*9))*.08:0});
 L.spin(L.ring(GOLD,'bg'),1.0,2.2,-.9,U,1.0*(U<t2?.01:X.spring(U-t2,12,8)));
 put(W,-.2,1.9,{s:.85,f:U>t2+.2?'shock':'happy',p:U<t2?'point':'gasp',ry:U<t2?-.4:.4,react:t2+.2});
 cam(0,2.4,lp(9.2,8.6,k),0,1.5,0,58);light(0,0,8)},
e10_light(q,U,D){const k=sm(U/D);seaNight(.62,0x6a5a8e);lh.visible=true;lh.position.set(-3.5,0,-7);lhLamp.visible=false;
 put(G,.6,1.4,{s:.85,f:'happy',p:'idle',ry:-.3,walk:4});put(W,1.8,1.6,{s:.8,f:'ask',p:'idle',ry:-.4,walk:4});
 cam(lp(3.2,2.4,k),lp(2.8,3.4,k),lp(9.5,9.0,k),-1.2,lp(3.2,4.6,k),-3,58);light(0,-2,12)},
e10_find(q,U,D){const k=sm(U/D),t=.9;lampRoom();
 jar.visible=true;jar.u.core.scale.setScalar(1+sn(U*3)*.2);const u=sm((U-t)/.6);jar.position.set(lp(-1.8,-.2,u),lp(1.15,1.5,u),lp(-1.9,.6,u));jar.scale.setScalar(lp(1.0,1.5,u));
 put(W,.9,.9,{s:.85,f:U>t+.4?'shock':'ask',p:U>t+.4?'gasp':'chin',ry:-.4,react:t+.4});
 cam(lp(.2,0,k),2.0,lp(5.8,5.2,k),-.2,1.6,-.2,56);light(0,0,6)},
e10_why(q,U,D){const k=sm(U/D),t=.8;lampRoom();jar.visible=true;jar.position.set(.25,.75,1.2);jar.scale.setScalar(1.15);jar.u.core.scale.setScalar(1+sn(U*3)*.2);
 noteWhy.visible=true;noteWhy.position.set(.55,lp(1.0,3.2,sm((U-t)/.5)),.7);noteWhy.scale.setScalar(.75*L.come(t,U));noteWhy.rotation.z=sn(U*1.3)*.04;
 put(G,1.5,.2,{s:.85,f:'joy',p:'up',ry:-.4});put(W,-.9,.6,{s:.85,f:U>t+.8?'joy':'worry',p:U>t+.8?'plead':'idle',ry:.4,react:t+.8});
 cam(lp(-.1,.1,k),2.2,lp(6.6,6.1,k),.2,1.9,.3,56);light(0,0,6)},
e10_fog(q,U,D){const k=sm(U/D);seaNight(.4,0x3a4458);ferry.visible=true;ferry.position.set(lp(-1,1,k),0,-8);ferry.rotation.set(0,0,sn(U*1.3)*.03);fog(0,-6,40,20,1.6);
 cam(lp(-4,-2,k),3.2,lp(10,8.5,k),0,2.4,-8,58);light(0,-6,16)},
e10_radio(q,U,D){const t=D-1.05,kk=sm((U-t+.9)/.9);kitchen(.7);radio.visible=true;radio.position.set(-1.4,1.5,-2.85);
 L.notes(0,6,[-1.4,1.7,-2.6],[0,2.2,.6],U,VOICE,.45,.7,.3);
 L.spin(L.ring(VOICE),.3,1.6,-1.8,U,.95*(U<t+.4?sm(U*2):L.gone(t+.4,U)));
 put(W,.3,lp(1.4,-1.6,kk),{s:.85*L.gone(t,U),ry:U>t-1.2?PI:0,f:U<1?'ask':'flat',p:U<1?'ear':'idle',walk:kk>0&&kk<1?6:0});
 L.burst(.3,1.6,-1.7,t+.05,U,VOICE);cam(.3,2.3,lp(5.6,5.0,sm(U/D)),0,1.6,-1.0);light(0,0,6)},
e10_deck(q,U,D){const k=sm(U/D);deckNight();fog(0,0,30,10,3.2);crowd(i=>({f:U>.6+i*.008?'shock':'worry',p:U>.6&&i%3==0?'gasp':'idle',react:.6}));
 put(C,-3.2,2.6,{s:.85,f:U>1.2?'worry':'shock',p:U>1.2?'shrug':'gasp',ry:.4,react:1.2});
 L.spin(L.ring(VOICE),.4,1.4,3.6,U,.8*(U<.5?1:L.gone(.5,U)));L.burst(.4,1.4,3.7,.1,U,VOICE);
 put(W,.4,3.0,{s:.85*L.come(.1,U),f:U>1.8?'worry':'flat',p:U>1.8?'plead':'idle',react:1.8});
 cam(lp(.6,0,k),2.9,lp(10.5,9.6,k),0,1.4,.6,58);light(0,1,12)},
e10_open(q,U,D){const k=sm(U/D),t=D-1.4,op=U>t;deckNight();fog(0,0,30,10,3.2);crowd(i=>({f:op?'shock':'worry',p:op&&i%3==0?'gasp':'idle',react:t}));
 put(W,0,2.6,{s:.85,f:op?'joy':'flat',p:'up'});
 jar.visible=!op;jar.position.set(0,2.55,2.8);jar.scale.setScalar(1.15);jar.u.core.scale.setScalar(1+sn(U*3)*.2);
 openJar.visible=op;openJar.position.set(0,2.55,2.8);openJar.scale.setScalar(1.15);openJar.u.core.scale.setScalar(1.2+sn(U*5)*.25);
 lid.visible=true;lid.position.set(op?sn((U-t)*2)*.6:0,op?3.3+(U-t)*2.2:3.3,2.8);lid.rotation.z=op?(U-t)*4:0;
 L.burst(0,2.9,2.9,t,U,HORN);if(op)L.notes(0,10,[0,2.9,2.9],[0,6,-4],U,HORN,.6,1,1.4);
 cam(lp(-.2,.2,k),2.5,lp(7.4,6.8,k),0,2.1,1.6,56);light(0,1,10)},
e10_ring(q,U,D){const k=sm(U/D);seaNight(.42,0x3a4458);fog(0,-10,40,24,1.8);
 ferry.visible=true;ferry.position.set(0,0,6);ferry.rotation.set(0,-PI/2,sn(U*1.3)*.02);
 L.spin(L.ring(HORN,'big'),0,3.0,-12,U,5.4*X.spring(U-.3,6,7));L.notes(0,12,[0,4,3],[0,5,-12],U,HORN,.5,1.4,4);
 cam(lp(3.0,2.0,k),lp(9,10,k),lp(28,26,k),0,3.0,-6,60);light(0,-2,24)},
e10_go(q,U,D){const k=sm(U/D),t=D-1.0;seaNight(.42,0x3a4458);fog(0,-10,40,24,1.8);
 const z=lp(6,-11.6,sm(Math.min(1,U/t)));ferry.visible=true;ferry.position.set(0,0,z);ferry.rotation.set(0,-PI/2,0);ferry.scale.setScalar(L.gone(t,U));
 L.spin(L.ring(HORN,'big'),0,3.0,-12,U,5.4*(U<t+.4?1:L.gone(t+.4,U)));L.burst(0,3,-11,t,U,HORN);
 cam(lp(2.5,1.5,k),lp(7.5,8.5,k),lp(18,14,k),0,3.0,-8,60);light(0,-2,24)},
e10_home(q,U,D){const k=sm(U/D),fc=L.come(.2,U);seaNight(.62,0x4a3c6e);dock.visible=true;lh.visible=true;lh.position.set(-11,0,-12);lhLamp.visible=false;
 L.spin(L.ring(HORN,'big'),0,3.0,-5.5,U,4.6*(U<.5?1:L.gone(.5,U)));L.burst(0,3,-5,.2,U,HORN);
 ferry.visible=true;ferry.position.set(0,0,-4.5);ferry.rotation.set(0,0,0);ferry.scale.setScalar(fc);
 for(let i=0;i<24;i++)put(PS[i],(-6+i*.52)*fc,-4.5+1.4*fc,{s:.42*fc,y:1.9*fc,f:'joy',p:i%2?'up':'wave',ry:0,jump:U>1.2?Math.abs(sn(U*6+i))*.06:0});
 for(let i=24;i<44;i++)put(PS[i],-7+(i-24)*.75,1.6,{s:.6*L.come(.6+(i-24)*.03,U),f:'joy',p:i%2?'up':'wave',jump:U>1.4?Math.abs(sn(U*6+i))*.08:0});
 put(W,.6,3.0,{s:.8,f:U>1.6?'smug':'joy',p:U>1.6?'hips':'up'});put(G,-.8,3.1,{s:.8,f:'joy',p:'up',ry:.2});
 cam(lp(-.4,.4,k),lp(4.4,4.0,k),lp(13.5,12.5,k),0,2.0,-1,60);light(0,-1,16)},
e10_gma(q,U,D){const k=sm(U/D),t=.8;seaNight(.62,0x4a3c6e);dock.visible=true;
 noteSame.visible=true;noteSame.position.set(.5,lp(1.4,2.85,sm((U-t)/.5)),2.9);noteSame.scale.setScalar(.75*L.come(t,U));noteSame.rotation.z=sn(U*1.2)*.04;
 put(G,1.0,2.4,{s:.85,f:'joy',p:'up',ry:-.3});put(W,-.7,2.6,{s:.85,f:U>t+1.2?'joy':'worry',p:U>t+1.2?'plead':'idle',ry:.3,react:t+1.2});
 cam(lp(-.1,.1,k),2.1,lp(8.2,7.6,k),0,1.9,2.4,56);light(0,2,8)},
x_end(q,U,D){const k=sm(U/D),t=1.2;seaNight(.62,0x4a3c6e);dock.visible=true;
 list.visible=true;list.position.set(.4,lp(1.3,2.35,sm((U-t)/.6)),3.3);list.scale.setScalar(.7*L.come(t,U));list.rotation.z=sn(U*1.1)*.03;
 put(W,-.65,2.4,{s:.85,f:U>t+2.2?'shock':'ask',p:U>t+2.2?'gasp':'chin',ry:.3,react:t+2.2});
 cam(lp(-.1,.1,k),2.1,lp(7.0,6.6,k),0,1.95,2.4,56);light(0,2,8)},
}}
