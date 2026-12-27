/* ECHO, EPISODE 3 (original hero): someone has jarred every sound Wren ever used. Fog hides Mom's ferry and the foghorn's jar is gone.
   Wren spends her secret sound (Mom's scared hum) to reach the ferry; Tobin rings the dock bell so the ferry can steer home. Hook: a new jar and small footprints. */
import cast from './echocast.js';
export default X=>{const L=cast(X),{T,P,box,plane,textTex,put,cam,light,say,sm,lp,sn,out}=X,PI=Math.PI,{cyl,sph}=L;
const W=P.wren,M=P.wmom,TB=P.tob,CAP=P.x1;
L.follow('x_end','FOLLOW FOR EPISODE 4',{y:880});
const GOLD=0xffd34d,WHITE=0xf4f7ff,PINK=0xff7fb5,HUM=0xffa6d2,GREY=0x9aa4bb,FOG=0x6f7b93;
const JC=[0xff6f91,0xffd34d,0x45bdf0,0xa77bf3,0x5fca68,0xff9a4d,0x12b5a6];
/* lighthouse room (same as episode 2) */
const room=L.rm(0x8fa0b8,0x9a6a44,0xd9dfe8);{box(room,1.6,2.2,.1,0x1b2a4a,0,4.2,-3.28);box(room,1.4,2.0,.14,0x9fdcff,0,4.2,-3.28)}
const shelf=L.G(),cores=[];for(let r=0;r<4;r++)for(const side of[-1,1]){box(shelf,3.1,.1,.6,0x7a4a2c,side*2.4,.9+r*1.15,-3.0,.02);for(let i=0;i<6;i++){const x=side*2.4-1.25+i*.5,y=.95+r*1.15,c=JC[(i+r*3+(side>0?2:0))%7];
 const gl=new T.Mesh(new T.CylinderGeometry(.18,.18,.42,18),new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.35,roughness:.1}));gl.position.set(x,y+.21,-3.0);shelf.add(gl);
 const co=new T.Mesh(new T.SphereGeometry(.11,12,10),new T.MeshBasicMaterial({color:c,fog:false}));co.position.set(x,y+.2,-3.0);shelf.add(co);cores.push(co);cyl(shelf,.19,.19,.06,0x9a6a44,x,y+.44,-3.0)}}
const inside=()=>{L.indoor();room.visible=shelf.visible=true;cores.forEach((c,i)=>c.scale.setScalar(1+sn(X.GT*4+i)*.15))};
/* a table of labelled jars: the sounds Wren has used */
const table=L.G();box(table,3.6,.12,1.1,0x9a6a44,0,1.0,0,.03);for(const a of[-1,1])for(const b of[-1,1])box(table,.12,1,.12,0x7a4a2c,a*1.6,.5,b*.4,.02);
const LJ=[['BELLS',JC[1]],['BIRDS',JC[2]],['BARKING',JC[5]],['HELLO',JC[3]]].map(([t,c],i)=>L.jar(c,t,'t'+i));
const tableJars=(x,z,s=1)=>{table.visible=true;table.position.set(x,0,z);LJ.forEach((j,i)=>{j.visible=true;j.position.set(x-1.2+i*.8,1.06,z+.1);j.scale.setScalar(s);j.u.core.scale.setScalar(1+sn(X.GT*4+i)*.15)})};
const stool=L.G();box(stool,.9,.9,.9,0x7a4a2c,0,.45,0,.04);
const pinkJar=L.jar(PINK,"MOM'S|LAUGH","x3");
const hornJar=L.jar(GREY,'FOGHORN','h');hornJar.u.core.visible=false;
const humJar=L.jar(HUM,"MOM'S|HUM",'end');
/* the sea, the dock and the ferry */
const sea=L.G();box(sea,240,.2,120,0x2f6f9e,0,-.35,-40,0);const rip=[...Array(16)].map((_,i)=>box(sea,1.1+i%3*.5,.04,.1,0x8fc4e8,sn(i*2.3)*6,-.24,2-i*1.8,.02));
const dock=L.G();for(let i=0;i<16;i++)box(dock,.62,.2,3.0,i%2?0xc98646:0xd9974f,-4.9+i*.65,.0,1.2,.03);for(const x of[-3.4,3.4])cyl(dock,.16,.16,1.1,0x8a5432,x,.25,-.25);
const post=L.G();box(post,.3,1.3,.3,0x8a5432,0,.65,0,.04);box(post,.5,.1,.5,0x7a4a2c,0,1.33,0,.02);
const prints=L.G();for(let i=0;i<7;i++){const s=i%2?1:-1;box(prints,.18,.03,.3,0x3a2414,s*.16,.13,1.4-i*.55,.02).castShadow=false}
const ferry=L.G();box(ferry,7.2,1.0,3.0,0x2f5fa8,0,0,0,.2);box(ferry,7.4,.16,3.2,0xffffff,0,.52,0,.06);box(ferry,2.8,1.6,1.8,0xfff3df,-1.6,1.4,-.4,.08);
for(let i=0;i<3;i++)box(ferry,.55,.5,.06,0x9fdcff,-2.5+i*.9,1.6,.52,.02);box(ferry,3.0,.14,2.0,0xe8483c,-1.6,2.25,-.4,.04);cyl(ferry,.22,.26,1.0,0xe8483c,-.9,2.8,-.6);
for(let i=0;i<7;i++)box(ferry,.06,.6,.06,0xffffff,-3.4+i*1.1,.9,1.5,.01);box(ferry,7.0,.06,.06,0xffffff,0,1.2,1.5,.01);
const wheel=L.G(ferry);wheel.position.set(-1.6,1.55,.55);{const r=new T.Mesh(new T.TorusGeometry(.32,.05,8,24),X.mat(0x8a5432));wheel.add(r);for(let i=0;i<4;i++){const s=box(wheel,.04,.7,.04,0x8a5432,0,0,0,.01);s.rotation.z=i*PI/4}}
const ferryAt=(x,z,ry=0)=>{ferry.visible=true;const by=sn(X.GT*1.8)*.08;ferry.position.set(x,by,z);ferry.rotation.set(sn(X.GT*1.3)*.02,ry,0);wheel.rotation.z=sn(X.GT)*.6;return by};
/* fog banks drifting across */
const fogM=new T.MeshBasicMaterial({color:0xdfe5ee,transparent:true,opacity:.34,depthWrite:false});
const FB=[...Array(9)].map(()=>{const g=L.G();const m=new T.Mesh(new T.PlaneGeometry(1,1),fogM);g.add(m);return g});
const fog=(U,z0=-3,cx=0,cy=1.5,n=9)=>{L.night(.55,FOG);L.lawn.visible=false;FB.forEach((g,i)=>{if(i>=n)return;g.visible=true;const z=z0-i*2.2;g.position.set(cx+((i*3.7+U*(.4+i%3*.15))%14)-7,cy+(i%3)*.7,z);g.scale.set(9+i%3*3,2.2+i%2,1)})};
const seaOut=(U,z0)=>{L.indoor();sea.visible=true;rip.forEach((r,i)=>r.position.x=sn(i*2.3)*6+sn(U*.8+i)*.4);fog(U,z0)};
const tobArm=(U)=>Math.abs(sn(U*5))>.5?'up':'idle';
return{
e3_card(q,U,D){X.extras(3);L.board([['ECHO','#ffd928'],['EPISODE 3','#ffffff']],sm(U*6+.5)*(U<D-.5?1:1-sm((U-D+.5)/.3)),100);
 L.spin(L.ring(GOLD),.3,1.3,.6,U,.9*(U<.9?1:L.gone(.9,U)));L.burst(.3,1.3,.7,.25,U,GOLD);
 put(W,.3,.8,{s:.85*L.come(.25,U),f:'smug',p:U>1.3?'hips':'idle',talk:U>.4&&U<D-.6,react:.4});
 cam(lp(.0,.3,sm(U/D)),2.0,lp(5.4,4.9,sm(U/D)),.3,1.9,.2);light(0,0,6)},
e3_jar(q,U,D){const k=sm(U/D);inside();pinkJar.visible=true;stool.visible=true;stool.position.set(.05,0,.2);pinkJar.position.set(.05,.9,.2);pinkJar.scale.setScalar(1.6);pinkJar.u.core.scale.setScalar(1+sn(U*5)*.15);
 put(W,-1.0,.5,{s:.85,f:'worry',p:'point',ry:.5});put(TB,1.15,-.2,{s:.85,f:U>1.6?'flat':'ask',p:U>1.6?'shrug':'idle',ry:-.5,talk:U>1.6&&U<D-.4,react:1.6});
 if(U>1.7)say('NOT MINE.',1.15,2.9,-.2,1.7,.7);cam(lp(-.2,.1,k),2.0,lp(5.4,4.9,k),0,1.75,-.1);light(0,0,6)},
e3_shelf(q,U,D){const k=sm(U/D);inside();tableJars(.5,-.8);put(W,-.85,1.3,{s:.85,f:'ask',p:'idle',ry:.7,nod:.1});
 cam(lp(.1,-.1,k),2.2,lp(5.0,4.5,k),-.1,1.6,-.6,54);light(0,0,6)},
e3_who(q,U,D){const k=sm(U/D);inside();L.dim(.55);L.lamp.position.set(0,2.4,1.4);L.lamp.intensity=4;tableJars(0,-1.6,.9);
 put(W,0,.5,{s:.85,f:'shock',p:'gasp',react:.2});cam(0,1.95,lp(4.6,3.4,k),0,1.85,0);light(0,0,5)},
e3_fog(q,U,D){const k=sm(U/D);seaOut(U,-1);dock.visible=true;dock.position.set(0,0,1.2);
 put(W,-.7,2.0,{s:.85,f:'worry',p:'idle',ry:.3});put(TB,.8,1.9,{s:.85,f:'worry',p:'chin',ry:-.3});
 cam(lp(-.2,.2,k),2.3,lp(7.2,6.6,k),0,1.8,-2,54);light(0,0,8)},
e3_ferry(q,U,D){const k=sm(U/D);seaOut(U,1.5);const by=ferryAt(0,-1.5,-.15);
 put(M,.9,-.2,{s:.85,y:by+.6,f:'worry',p:'chin',ry:-.15});put(CAP,-1.6,-1.6,{s:.85,y:by+.6,f:'worry',p:'idle',ry:.1});put(P.a,2.3,-.6,{s:.8,y:by+.6,f:'worry',p:'shrug',ry:-.3});
 cam(lp(.3,.6,k),2.6,lp(7.6,6.8,k),.3,1.8,-1.5,54);light(0,-1,9)},
e3_horn(q,U,D){const k=sm(U/D);inside();tableJars(.3,-1.2);hornJar.visible=true;hornJar.position.set(.5,1.06,-.5);hornJar.scale.setScalar(1.5);
 put(W,-.7,1.1,{s:.85,f:U>1.6?'shock':'worry',p:'point',ry:.6,react:1.6});cam(lp(-.2,0,k),2.0,lp(5.0,4.5,k),-.1,1.7,-.3);light(0,0,6)},
e3_secret(q,U,D){const k=sm(U/D);inside();L.dim(.6);L.lamp.position.set(.5,2.5,1.5);L.lamp.intensity=4;
 put(W,0,.4,{s:.85,f:'flat',p:'chin',ry:.15,hy:sn(U*1.5)*.15});cam(lp(.2,0,k),1.9,lp(3.9,3.4,k),0,1.85,0);light(0,0,5)},
e3_hum(q,U,D){const k=sm(U/D);L.nite(.38);L.indoor();L.kit.visible=true;L.lamp.position.set(-1,2.6,1.4);L.lamp.intensity=6;
 put(M,-.8,-1.2,{s:.9,f:'worry',p:'chin',ry:.2,hy:sn(U*1.2)*.2});L.notes(0,6,[-.6,2.4,-1.1],[.6,4.0,-1.1],U,HUM,.35,.8,.3);
 put(W,1.0,.6,{s:.8,f:'happy',p:'idle',ry:-.6,lean:.15});cam(lp(.2,.1,k),2.0,lp(5.8,5.3,k),.1,1.8,-.4);light(0,0,6)},
e3_plan(q,U,D){const k=sm(U/D);seaOut(U,-2);dock.visible=true;dock.position.set(0,0,1.2);post.visible=true;post.position.set(1.7,0,.4);
 L.bell.visible=true;L.bell.position.set(1.7,1.35,.4);L.bell.scale.setScalar(.55);L.bell.u.bb.rotation.z=U>D-1?sn(U*6)*.5:0;
 put(W,-.6,1.4,{s:.85,f:'shout',p:U>.4?'point':'idle',talk:U<D-.5,ry:.5});put(TB,.6,1.0,{s:.85,f:U>1.5?'smug':'ask',p:U>D-1?'fists':'idle',ry:-.3,react:1.5});
 cam(lp(-.1,0,k),2.1,lp(6.0,5.5,k),.1,1.7,.6);light(0,0,7)},
e3_step(q,U,D){const t=D-1.05,kk=sm((U-t+.9)/.9);seaOut(U,-2);dock.visible=true;dock.position.set(0,0,1.2);
 L.spin(L.ring(HUM),0,1.3,-.4,U,.9*(U<t+.4?sm(U*3):L.gone(t+.4,U)));L.notes(0,5,[0,1.3,-.4],[0,3.6,-.4],U,HUM,.4,.7,.5);
 put(W,0,lp(2.2,-.2,kk),{s:.85*L.gone(t,U),ry:U>t-1?PI:0,f:'flat',p:'idle',walk:kk>0&&kk<1?6:0});L.burst(0,1.3,-.3,t+.05,U,HUM);
 cam(.4,2.2,lp(5.8,5.2,sm(U/D)),0,1.5,-.4);light(0,0,6)},
e3_boat(q,U,D){const k=sm(U/D);seaOut(U,1.5);const by=ferryAt(0,-1.2,-.1);
 L.spin(L.ring(HUM),.0,by+1.9,.2,U,.75*(U<.6?1:L.gone(.6,U)));L.burst(0,by+1.9,.3,.15,U,HUM);
 put(W,-.1,.1,{s:.85*L.come(.15,U),y:by+.6,f:'smug',p:'idle',ry:.3});put(M,1.1,-.1,{s:.85,y:by+.6,f:U>.9?'shock':'worry',p:U>.9?'gasp':'chin',ry:-.4,react:.9});
 cam(lp(.3,.5,k),2.5,lp(6.4,5.8,k),.4,2.0,-1,52);light(0,-1,8)},
e3_bell(q,U,D){const k=sm(U/D);seaOut(U,1);const by=ferryAt(0,-2.4,lp(-.1,.35,sm((U-1.6)/1.5)));
 put(W,1.0,-.9,{s:.85,y:by+.6,f:'shout',p:U>1.6?'point':'ear',ry:.7,talk:U>1.6&&U<D-.3});put(CAP,-1.6,-2.9,{s:.85,y:by+.6,f:U>2?'happy':'worry',p:'idle',ry:.4});put(M,2.2,-1.1,{s:.85,y:by+.6,f:'ask',p:'idle',ry:.5});
 L.notes(0,6,[9,3,-7],[3,2.6,-2.4],U,GOLD,.45,1.0,.3);
 cam(lp(-1.2,-.6,k),2.8,lp(7.4,6.8,k),.8,1.9,-2,56);light(0,-1,9)},
e3_dock(q,U,D){const k=sm(U/D);seaOut(U,-6);dock.visible=true;dock.position.set(0,0,1.8);const by=ferryAt(-.3,-1.6,0);
 post.visible=true;post.position.set(3.2,0,1.2);L.bell.visible=true;L.bell.position.set(3.2,1.35,1.2);L.bell.scale.setScalar(.55);L.bell.u.bb.rotation.z=sn(U*6)*.5;
 put(TB,2.4,1.7,{s:.85,f:'joy',p:tobArm(U),ry:-.3});put(W,-.2,1.9,{s:.85,f:'joy',p:'up',jump:Math.abs(sn(U*7))*.2});
 [['a',-2.6],['b',-1.3],['c',.4],['d',1.7]].forEach(([n,x],i)=>put(P[n],x,-.9,{s:.8,y:by+.6,f:'joy',p:i%2?'wave':'up',jump:Math.abs(sn(U*8+i))*.15}));put(M,-.3,1.0,{s:.85,f:'joy',p:'wave',ry:.1});
 cam(lp(.2,0,k),2.6,lp(8.4,9.0,k),0,1.9,-.6,56);light(0,0,9)},
e3_cost(q,U,D){const k=sm(U/D);seaOut(U,-4);dock.visible=true;dock.position.set(0,0,1.2);
 put(M,.4,.3,{s:.9,f:'happy',p:'plead',ry:-.55});put(W,-.45,.5,{s:.82,f:U>2.2?'flat':'happy',p:'plead',ry:.55});
 L.notes(0,6,[.45,2.3,.3],[.9,3.9,.3],U,HUM,.35,.7,.25);cam(lp(.1,0,k),1.9,lp(4.6,4.0,k),0,1.8,.3);light(0,0,6)},
x_end(q,U,D){const k=sm(U/D);seaOut(U,-2.5);dock.visible=true;dock.position.set(0,0,1.2);post.visible=true;post.position.set(.6,0,.6);prints.visible=true;prints.position.set(1.1,0,0);prints.scale.set(1.3,1,1.3);
 humJar.visible=true;humJar.position.set(.6,1.38,.6);humJar.scale.setScalar(1.3);humJar.u.core.scale.setScalar(1+sn(U*5)*.15);
 put(W,-.75,1.7,{s:.85,f:U>1.6?'shock':'ask',p:U>1.6?'gasp':'idle',ry:.4,react:1.6});
 cam(lp(-.1,.1,k),lp(3.2,3.0,k),lp(6.2,5.6,k),.2,1.1,.4,56);light(0,0,6)},
}}
