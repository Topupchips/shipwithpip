/* ECHO, EPISODE 4 (original hero): Wren follows the small footprints into the fog and finds Lark, a girl who catches and keeps every sound Wren gives up.
   The tide floods Lark's boathouse. Tobin promised to shout Wren's name every minute (planted in shot 3), so Wren spends her own name to bring Lark and every jar home.
   Warm end: Lark gives her a jar marked WREN. Hook: "your grandma gave me my first jar". */
import cast from './echocast.js';
export default X=>{const L=cast(X),{T,P,box,plane,textTex,put,cam,light,say,sm,lp,sn}=X,PI=Math.PI,{cyl,sph}=L;
L.add('lark',{skin:0xe8b48a,shirt:0xa77bf3,stripe:0xffffff,pants:0x4a5a8a,hair:0xb5562a,long:1});
const W=P.wren,TB=P.tob,LK=P.lark;
L.follow('x_end','FOLLOW FOR EPISODE 5',{y:880});
const GOLD=0xffd34d,HUM=0xffa6d2,GREY=0xc9d2e6,FOG=0x6f7b93;
const JC=[0xff6f91,0xffd34d,0x45bdf0,0xa77bf3,0x5fca68,0xff9a4d,0x12b5a6];
/* the old boathouse, inside: wood walls, shelves of glowing jars, a door at the back */
const room=L.rm(0x9a7350,0x6a4a34,0xc9a070);{box(room,1.5,2.5,.12,0x5a3a24,0,1.25,-3.26);box(room,.14,.14,.1,GOLD,.5,1.2,-3.18);box(room,1.6,1.0,.1,0x1b2a4a,-2.6,3.6,-3.28);box(room,1.4,.8,.14,0xb9c6da,-2.6,3.6,-3.28)}
const shelf=L.G(),cores=[];for(let r=0;r<3;r++)for(const side of[-1,1]){box(shelf,2.6,.1,.6,0x7a4a2c,side*2.6,1.3+r*1.15,-3.0,.02);for(let i=0;i<5;i++){const x=side*2.6-1.0+i*.5,y=1.35+r*1.15,c=JC[(i+r*3+(side>0?2:0))%7];
 const gl=new T.Mesh(new T.CylinderGeometry(.18,.18,.42,18),new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.35,roughness:.1}));gl.position.set(x,y+.21,-3.0);shelf.add(gl);
 const co=new T.Mesh(new T.SphereGeometry(.11,12,10),new T.MeshBasicMaterial({color:c,fog:false}));co.position.set(x,y+.2,-3.0);shelf.add(co);cores.push(co);cyl(shelf,.19,.19,.06,0x9a6a44,x,y+.44,-3.0)}}
/* rising sea water inside the boathouse */
const water=L.G();{const m=new T.Mesh(new T.BoxGeometry(8.2,1,9),new T.MeshStandardMaterial({color:0x3f8fc4,transparent:true,opacity:.62,roughness:.2}));m.position.set(0,0,.6);water.add(m);water.u={m}}
const flood=h=>{if(h<=.01)return;water.visible=true;water.u.m.scale.y=h;water.u.m.position.y=h/2+sn(X.GT*2)*.02};
const inside=(h=0)=>{L.indoor();L.dim(.75);L.lamp.position.set(0,3.4,1.2);L.lamp.intensity=5;room.visible=shelf.visible=true;cores.forEach((c,i)=>c.scale.setScalar(1+sn(X.GT*4+i)*.15));flood(h)};
/* Lark's net */
const net=L.G();{const s=box(net,.06,1.6,.06,0x8a5432,0,-.8,0,.01);const r=new T.Mesh(new T.TorusGeometry(.32,.04,8,24),X.mat(0xffffff));r.position.y=.05;net.add(r);const d=new T.Mesh(new T.CircleGeometry(.3,20),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,side:T.DoubleSide}));d.position.y=.05;net.add(d)}
const netAt=(x,y,z,rz=0)=>{net.visible=true;net.position.set(x,y,z);net.rotation.set(0,0,rz)};
const hornJar=L.jar(GREY,'FOGHORN','h4');
const birdJar=L.jar(JC[2],'BIRDS','b4');
const humJar=L.jar(HUM,"MOM'S|HUM",'end');
const nameJar=L.jar(GOLD,'WREN','n4');
const stool=L.G();box(stool,.9,.9,.9,0x7a4a2c,0,.45,0,.04);
/* the sea, the dock, the post, the footprints */
const sea=L.G();box(sea,240,.2,120,0x2f6f9e,0,-.35,-40,0);const rip=[...Array(16)].map((_,i)=>box(sea,1.1+i%3*.5,.04,.1,0x8fc4e8,sn(i*2.3)*6,-.24,2-i*1.8,.02));
const dock=L.G();for(let i=0;i<16;i++)box(dock,.62,.2,3.0,i%2?0xc98646:0xd9974f,-4.9+i*.65,.0,1.2,.03);for(const x of[-3.4,3.4])cyl(dock,.16,.16,1.1,0x8a5432,x,.25,-.25);
const post=L.G();box(post,.3,1.3,.3,0x8a5432,0,.65,0,.04);box(post,.5,.1,.5,0x7a4a2c,0,1.33,0,.02);
const prints=L.G();for(let i=0;i<7;i++){const s=i%2?1:-1;box(prints,.18,.03,.3,0x3a2414,s*.16,.13,1.4-i*.55,.02).castShadow=false}
/* the path of rocks and the boathouse on stilts, outside */
const rocks=L.G();for(let i=0;i<9;i++)box(rocks,1.3+i%3*.4,.5,1.2,i%2?0x7c8598:0x8f98aa,sn(i*1.7)*.6,-.05,2-i*1.5,.25);
const prints2=L.G();for(let i=0;i<10;i++){const s=i%2?1:-1;box(prints2,.18,.03,.3,0x3a2414,s*.16+sn(i*1.7)*.6,.22,2-i*1.2,.02).castShadow=false}
const shed=L.G();for(const a of[-1,1])for(const b of[-1,1])box(shed,.25,1.4,.25,0x6a4a34,a*1.9,.4,b*1.4,.04);box(shed,4.2,2.6,3.2,0x9a7350,0,2.3,0,.06);
{const r=box(shed,4.6,.2,3.6,0x7a3a2c,0,3.8,0,.04);box(shed,1.0,1.6,.1,0x5a3a24,0,1.9,1.62,.03);box(shed,.8,.6,.1,0xffd88a,-1.3,2.6,1.62,.02);box(shed,.8,.6,.1,0xffd88a,1.3,2.6,1.62,.02)}
/* fog banks drifting across */
const fogM=new T.MeshBasicMaterial({color:0xdfe5ee,transparent:true,opacity:.34,depthWrite:false});
const FB=[...Array(9)].map(()=>{const g=L.G();const m=new T.Mesh(new T.PlaneGeometry(1,1),fogM);g.add(m);return g});
const fog=(U,z0=-3,cx=0,cy=1.5,n=9)=>{L.night(.55,FOG);L.lawn.visible=false;FB.forEach((g,i)=>{if(i>=n)return;g.visible=true;const z=z0-i*2.2;g.position.set(cx+((i*3.7+U*(.4+i%3*.15))%14)-7,cy+(i%3)*.7,z);g.scale.set(9+i%3*3,2.2+i%2,1)})};
const seaOut=(U,z0)=>{L.indoor();sea.visible=true;rip.forEach((r,i)=>r.position.x=sn(i*2.3)*6+sn(U*.8+i)*.4);fog(U,z0)};
/* every jar, piled on the dock after the rescue */
const PJ=[...Array(12)].map((_,i)=>L.jar(JC[i%7],'','p'+i));
const pile=(x,z)=>PJ.forEach((j,i)=>{j.visible=true;const r=Math.floor(i/5),c=i%5;j.position.set(x-1.0+c*.5+(r%2)*.25,.1+r*.68,z-r*.15);j.scale.setScalar(.8);j.u.core.scale.setScalar(1+sn(X.GT*4+i)*.15)});
return{
e4_card(q,U,D){X.extras(3);L.board([['ECHO','#ffd928'],['EPISODE 4','#ffffff']],sm(U*6+.5)*(U<D-.5?1:1-sm((U-D+.5)/.3)),100);
 L.spin(L.ring(GOLD),.3,1.3,.6,U,.9*(U<.9?1:L.gone(.9,U)));L.burst(.3,1.3,.7,.25,U,GOLD);
 put(W,.3,.8,{s:.85*L.come(.25,U),f:'smug',p:U>1.3?'hips':'idle',talk:U>.4&&U<D-.6,react:.4});
 cam(lp(.0,.3,sm(U/D)),2.0,lp(5.4,4.9,sm(U/D)),.3,1.9,.2);light(0,0,6)},
e4_jar(q,U,D){const k=sm(U/D);seaOut(U,-2.5);dock.visible=true;dock.position.set(0,0,1.2);post.visible=true;post.position.set(.6,0,.6);prints.visible=true;prints.position.set(1.1,0,0);prints.scale.set(1.3,1,1.3);
 humJar.visible=true;humJar.position.set(.6,1.38,.6);humJar.scale.setScalar(1.3);humJar.u.core.scale.setScalar(1+sn(U*5)*.15);
 put(W,-.75,1.7,{s:.85,f:'ask',p:U>1.4?'point':'idle',ry:.4,react:1.4});
 cam(lp(-.1,.1,k),lp(3.0,2.8,k),lp(6.0,5.4,k),.2,1.1,.4,56);light(0,0,6)},
e4_tob(q,U,D){const k=sm(U/D);seaOut(U,-2);dock.visible=true;dock.position.set(0,0,1.2);
 put(TB,.75,.9,{s:.85,f:'smug',p:U>1.2?'point':'idle',ry:-.45,talk:U>.3&&U<D-.4,react:1.2});put(W,-.75,1.1,{s:.85,f:'happy',p:'idle',ry:.45,nod:U>D-1?.1:0});
 if(U>1.3)say('EVERY MINUTE!',.75,3.0,.9,1.3,.62);cam(lp(-.1,.1,k),2.0,lp(5.6,5.1,k),0,1.75,.6);light(0,0,6)},
e4_fog(q,U,D){const k=sm(U/D);seaOut(U,-6);rocks.visible=true;rocks.position.set(0,0,0);prints2.visible=true;shed.visible=true;shed.position.set(.4,0,-12);
 put(W,lp(0,.3,k),lp(1.2,-2.2,k),{s:.85,ry:PI,f:'flat',p:'idle',walk:6});
 cam(lp(-.6,-.2,k),2.6,lp(5.8,3.4,k),.2,1.6,-8,54);light(0,-4,12)},
e4_lark(q,U,D){const k=sm(U/D);inside();
 put(LK,.6,-.3,{s:.85,f:'joy',p:'up',ry:-.2,jump:U>1.5&&U<2?.15:0});netAt(1.05,3.15,-.3,-.35);L.notes(0,4,[-3.2,3.6,-2.8],[1.05,3.2,-.3],U,JC[2],.45,.8,.4);
 put(W,-1.6,1.0,{s:.85,f:'shock',p:'gasp',ry:.6,react:.4});
 cam(lp(-.3,.0,k),2.1,lp(6.0,5.4,k),0,1.9,-.6,54);light(0,0,6)},
e4_name(q,U,D){const k=sm(U/D);inside();
 put(LK,.6,.4,{s:.85,f:'happy',p:U<1.4?'wave':'idle',ry:-.5,talk:U>.2&&U<D-.4});put(W,-.6,.6,{s:.85,f:'ask',p:'idle',ry:.5});
 cam(lp(.1,-.1,k),1.95,lp(4.8,4.3,k),0,1.75,.2);light(0,0,6)},
e4_why(q,U,D){const k=sm(U/D);inside();
 put(LK,.6,.4,{s:.85,f:'happy',p:'plead',ry:-.5,talk:U<D-.5});birdJar.visible=true;birdJar.position.set(.15,1.0,.95);birdJar.scale.setScalar(1.1);birdJar.u.core.scale.setScalar(1+sn(U*5)*.15);
 put(W,-.6,.6,{s:.85,f:U>1.5?'happy':'ask',p:U>1.5?'plead':'idle',ry:.5,react:1.5});
 cam(lp(-.1,.1,k),1.9,lp(4.4,3.9,k),0,1.6,.3);light(0,0,6)},
e4_horn(q,U,D){const k=sm(U/D);inside();stool.visible=true;stool.position.set(0,0,.2);hornJar.visible=true;hornJar.position.set(0,.9,.2);hornJar.scale.setScalar(1.6);hornJar.u.core.scale.setScalar(1+sn(U*5)*.15);
 put(LK,1.1,-.1,{s:.85,f:'smug',p:'hips',ry:-.5});put(W,-1.1,.1,{s:.85,f:'joy',p:'point',ry:.5,react:.6});
 cam(lp(-.2,.1,k),2.0,lp(5.4,4.9,k),0,1.6,-.1);light(0,0,6)},
e4_tide(q,U,D){const k=sm(U/D),h=lp(.02,.35,sm(U/D));inside(h);
 put(LK,.8,.2,{s:.85,f:'shock',p:'gasp',ry:-.3,react:.3});put(W,-.8,.4,{s:.85,f:'shock',p:'gasp',ry:.3,react:.2});
 cam(lp(.2,0,k),2.4,lp(6.2,5.6,k),0,1.4,-1.2,54);light(0,0,6)},
e4_door(q,U,D){const k=sm(U/D),h=lp(.4,.9,k);inside(h);
 put(LK,.7,.4,{s:.85,f:'worry',p:'plead',ry:-.4});put(W,-.7,.6,{s:.85,f:'worry',p:U>1.6?'chin':'idle',ry:.4});
 cam(lp(0,.2,k),2.3,lp(5.8,5.2,k),0,1.5,-1.4,54);light(0,0,6)},
e4_far(q,U,D){const k=sm(U/D);inside(.9);L.notes(0,5,[-2.6,3.6,-3.1],[-.6,2.6,.6],U,GOLD,.5,.8,.3);
 put(W,-.2,.6,{s:.85,f:U>1.0?'shock':'worry',p:'ear',ry:-.3,react:1.0});put(LK,1.2,.2,{s:.85,f:'ask',p:'idle',ry:-.5});
 if(U>.9)say('WREN! WREN!',-2.3,4.5,-2.9,.9,.7);cam(lp(-.3,-.5,k),2.3,lp(5.6,5.1,k),-.6,2.2,-.8,56);light(0,0,6)},
e4_think(q,U,D){const k=sm(U/D);inside(.9);L.dim(.5);L.lamp.position.set(.4,3.0,1.6);
 put(W,0,.6,{s:.85,f:'flat',p:'chin',ry:.1,hy:sn(U*1.5)*.15});cam(lp(.2,0,k),2.0,lp(3.9,3.4,k),0,1.9,.4);light(0,0,5)},
e4_step(q,U,D){const t=D-1.05,kk=sm((U-t+.9)/.9);inside(.9);
 L.spin(L.ring(GOLD),0,1.6,-1.6,U,.95*(U<t+.4?sm(U*3):L.gone(t+.4,U)));L.notes(0,5,[0,1.6,-1.6],[0,3.8,-1.6],U,GOLD,.4,.7,.5);
 const z=lp(1.0,-1.4,kk),s=.85*L.gone(t,U);put(W,-.45,z,{s,ry:U>t-1.2?PI:0,f:'flat',p:'idle',walk:kk>0&&kk<1?6:0});put(LK,.45,z,{s,ry:U>t-1.2?PI:0,f:'worry',p:'idle',walk:kk>0&&kk<1?6:0});
 L.burst(0,1.6,-1.5,t+.05,U,GOLD);cam(.3,2.3,lp(5.6,5.0,sm(U/D)),0,1.6,-1.0);light(0,0,6)},
e4_dock(q,U,D){const k=sm(U/D);seaOut(U,-4);dock.visible=true;dock.position.set(0,0,1.2);pile(2.6,.4);
 L.spin(L.ring(GOLD),-.6,1.4,1.0,U,.8*(U<.5?1:L.gone(.5,U)));L.burst(-.6,1.4,1.1,.1,U,GOLD);
 put(W,-1.0,1.2,{s:.85*L.come(.1,U),f:'joy',p:'up',ry:.2});put(LK,-.1,1.1,{s:.85*L.come(.15,U),f:'joy',p:'wave',ry:.1});put(TB,-2.6,.6,{s:.85,f:U>.6?'joy':'shock',p:U>.6?'up':'gasp',ry:.5,react:.6,jump:U>.8?Math.abs(sn(U*7))*.15:0});
 cam(lp(-.3,-.1,k),2.3,lp(7.0,6.4,k),-.1,1.6,.4,54);light(0,0,8)},
e4_cost(q,U,D){const k=sm(U/D);seaOut(U,-3);dock.visible=true;dock.position.set(0,0,1.2);
 put(TB,.7,.6,{s:.85,f:'shout',p:'fists',ry:-.5,talk:U>.3&&U<D-.6});put(W,-.7,.8,{s:.85,f:U>1.4?'flat':'happy',p:'idle',ry:.5,react:1.4});
 if(U>.4)say('WREN!',.7,3.0,.6,.4,.75);cam(lp(.1,0,k),1.95,lp(4.8,4.3,k),0,1.75,.5);light(0,0,6)},
e4_kept(q,U,D){const k=sm(U/D);seaOut(U,-3);dock.visible=true;dock.position.set(0,0,1.2);
 put(LK,.6,.5,{s:.85,f:'happy',p:'plead',ry:-.5});nameJar.visible=true;nameJar.position.set(.15,1.05,1.05);nameJar.scale.setScalar(1.15);nameJar.u.core.scale.setScalar(1+sn(U*5)*.15);
 put(W,-.6,.7,{s:.85,f:U>1.2?'joy':'ask',p:U>1.2?'plead':'idle',ry:.5,react:1.2});
 cam(lp(.1,-.1,k),1.9,lp(4.4,3.9,k),0,1.6,.4);light(0,0,6)},
x_end(q,U,D){const k=sm(U/D);seaOut(U,-3);dock.visible=true;dock.position.set(0,0,1.2);pile(2.8,-.4);
 put(LK,.7,.8,{s:.85,f:'smug',p:'idle',ry:-.4,talk:U>.2&&U<D-1.9});put(W,-.7,1.0,{s:.85,f:U>1.5?'shock':'happy',p:U>1.5?'gasp':'idle',ry:.4,react:1.5});
 cam(lp(-.1,.1,k),lp(2.5,2.3,k),lp(6.2,5.6,k),0,1.5,.5,56);light(0,0,6)},
}}
