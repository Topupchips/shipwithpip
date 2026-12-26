/* ECHO, EPISODE 2 (original hero): the town wakes up silent. A lonely boy in the lighthouse has bottled every sound. Wren trades him a nightly hello she will never hear. */
import cast from './echocast.js';
export default X=>{const L=cast(X),{T,P,box,plane,textTex,put,cam,light,say,sm,lp,sn,out}=X,PI=Math.PI,{cyl,sph}=L;
const W=P.wren,M=P.wmom,TB=P.tob;
L.follow('x_end','FOLLOW FOR EPISODE 3');
const GOLD=0xffd34d,WHITE=0xf4f7ff,PINK=0xff7fb5,GREY=0x9aa4bb;
const JC=[0xff6f91,0xffd34d,0x45bdf0,0xa77bf3,0x5fca68,0xff9a4d,0x12b5a6];
/* lighthouse room: stone walls, shelves full of glowing jars */
const room=L.rm(0x8fa0b8,0x9a6a44,0xd9dfe8);{box(room,1.6,2.2,.1,0x1b2a4a,0,4.2,-3.28);box(room,1.4,2.0,.14,0x9fdcff,0,4.2,-3.28)}
const shelf=L.G(),cores=[];for(let r=0;r<4;r++)for(const side of[-1,1]){box(shelf,3.1,.1,.6,0x7a4a2c,side*2.4,.9+r*1.15,-3.0,.02);for(let i=0;i<6;i++){const x=side*2.4-1.25+i*.5,y=.95+r*1.15,c=JC[(i+r*3+(side>0?2:0))%7];
 const gl=new T.Mesh(new T.CylinderGeometry(.18,.18,.42,18),new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.35,roughness:.1}));gl.position.set(x,y+.21,-3.0);shelf.add(gl);
 const co=new T.Mesh(new T.SphereGeometry(.11,12,10),new T.MeshBasicMaterial({color:c,fog:false}));co.position.set(x,y+.2,-3.0);shelf.add(co);cores.push(co);cyl(shelf,.19,.19,.06,0x9a6a44,x,y+.44,-3.0)}}
const floorJ=L.G();for(let i=0;i<9;i++){const x=-2.4+i*.6,c=JC[i%7];const gl=new T.Mesh(new T.CylinderGeometry(.2,.2,.46,18),new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.35,roughness:.1}));gl.position.set(x,.23,-2.2+(i%2)*.4);floorJ.add(gl);sph(floorJ,.12,c,x,.22,-2.2+(i%2)*.4).material=new T.MeshBasicMaterial({color:c,fog:false})}
/* lighthouse outside, far away on a hill */
const lh=L.G();cyl(lh,1.6,2.4,10,0xffffff,0,5,0);for(const y of[2.5,6.5])cyl(lh,2.05-(y/10)*.8+.06,2.15-(y/10)*.8+.06,1.4,0xe8483c,0,y,0);cyl(lh,1.9,1.9,.3,0x25222f,0,10.1,0);
{const g=new T.Mesh(new T.CylinderGeometry(1.1,1.1,1.4,24),new T.MeshBasicMaterial({color:0xfff3a0,fog:false}));g.position.y=11;lh.add(g);const r=new T.Mesh(new T.ConeGeometry(1.5,1.3,24),X.mat(0xe8483c));r.position.y=12.3;lh.add(r)}
{const m=new T.Mesh(new T.SphereGeometry(14,28,18),X.mat(0x5fae5a));m.scale.y=.35;m.position.y=-2.5;lh.add(m)}
const pinkJar=L.jar(PINK,"MOM'S|LAUGH","x");
const inside=()=>{L.indoor();room.visible=shelf.visible=floorJ.visible=true;cores.forEach((c,i)=>c.scale.setScalar(1+sn(X.GT*4+i)*.15))};
return{
e2_card(q,U,D){X.extras(2);L.board([['ECHO','#ffd928'],['EPISODE 2','#ffffff']],sm(U*6+.5)*(U<D-.5?1:1-sm((U-D+.5)/.3)),100);
 L.spin(L.ring(GOLD),.3,1.3,.6,U,.9*(U<.9?1:L.gone(.9,U)));L.burst(.3,1.3,.7,.25,U,GOLD);
 put(W,.3,.8,{s:.85*L.come(.25,U),f:'smug',p:U>1.3?'hips':'idle',talk:U>.4&&U<D-.6,react:.4});
 cam(lp(.0,.3,sm(U/D)),2.0,lp(5.4,4.9,sm(U/D)),.3,1.9,.2);light(0,0,6)},
e2_silent(q,U,D){const k=sm(U/D);put(P.mail,-1.4,-.6,{f:'shout',p:'up',talk:1,ry:.3});put(P.a,1.3,-.9,{f:'shout',p:'ear',talk:1,ry:-.3});put(P.c,.1,-2.4,{f:'ask',p:'shrug'});
 put(W,-.2,1.4,{s:.85,f:'worry',p:'idle',hy:sn(U*2)*.3});say('...',-1.4,3.1,-.6,.4,.9);say('...',1.3,3.1,-.9,.9,.9);
 cam(lp(-.3,.2,k),2.3,lp(7.0,6.4,k),0,2.0,-.6);light(0,0,8)},
e2_none(q,U,D){const k=sm(U/D);const f=U>1.2?Math.max(.01,1-sm((U-1.2)/.6)):.6+.4*Math.abs(sn(U*9));L.spin(L.ring(GREY),1.1,1.3,.2,U,.8*f);
 put(W,-.5,.6,{s:.85,f:U>1.6?'worry':'ask',p:U<1.2?'point':'shrug',ry:.5});
 cam(lp(.2,.4,k),2.0,lp(5.4,4.9,k),.3,1.7,0);light(0,0,6)},
e2_bark(q,U,D){const k=sm(U/D);L.lawn.visible=true;L.indoor();lh.visible=true;lh.position.set(6,0,-38);
 put(W,-.45,1.0,{s:.85,f:U>1.2?'shock':'ask',p:'idle',p2:'ear',k2:(U-.4)*3,ry:.5,hy:-.3,react:1.25});
 L.notes(0,5,[6,9,-36],[0,3.2,-2],U,WHITE,.5,1.1,.3);
 cam(-.3,2.3,lp(5.0,4.6,k),2.0,2.6,-20,lp(54,50,k));light(0,-10,18)},
e2_step(q,U,D){const t=D-1.05,k=sm((U-t+.9)/.9);L.spin(L.ring(WHITE),0,1.3,-1.4,U,.9*(U<t+.4?sm(U*3):L.gone(t+.4,U)));
 put(W,0,lp(1.4,-1.2,k),{s:.85*L.gone(t,U),ry:PI,f:'smug',walk:k>0&&k<1?6:0});L.burst(0,1.3,-1.3,t+.05,U,WHITE);
 cam(.4,2.2,lp(5.2,4.6,sm(U/D)),0,1.5,-1);light(0,0,6)},
e2_jars(q,U,D){const k=sm(U/D);inside();L.spin(L.ring(WHITE),0,1.3,.8,U,.8*(U<.9?1:L.gone(.9,U)));L.burst(0,1.3,.9,.2,U,WHITE);
 put(W,0,.9,{s:.85*L.come(.2,U),f:U>.9?'shock':'happy',p:U>.9?'gasp':'idle',react:1,ry:lp(0,PI*.15,sm((U-1.4)*2))});
 const c=out(U/D);cam(lp(0,.3,c),lp(2.0,2.6,c),lp(4.6,6.4,c),0,lp(1.8,2.4,c),-1.5,lp(50,56,c));light(0,0,7)},
e2_boy(q,U,D){const k=sm(U/D);inside();const j=L.jar(JC[1],'','b');j.visible=true;j.position.set(-.55,0,.3);j.scale.setScalar(1.4);
 put(TB,.3,-.3,{s:.85,f:'joy',p:'idle',ry:-.3,nod:-.1});L.notes(0,6,[-.55,.9,.3],[-.8,3.8,.3],U,JC[1],.45,.9,.3);
 put(W,-2.0,1.0,{s:.85,f:'ask',p:'idle',ry:.7});cam(lp(-.4,-.2,k),2.0,lp(5.2,4.7,k),-.3,1.7,-.2);light(0,0,6)},
e2_why(q,U,D){const k=sm(U/D);inside();put(TB,.55,-.2,{s:.85,f:'flat',p:'shrug',talk:U<D-.6,ry:-.35});put(W,-.6,.3,{s:.85,f:'worry',p:'idle',ry:.4});
 say('NOBODY COMES HERE.',.55,2.9,-.2,.3,.62,2.3);cam(lp(.1,0,k),1.9,lp(4.6,4.1,k),0,1.75,0);light(0,0,5)},
e2_choice(q,U,D){const k=sm(U/D);inside();L.lamp.position.set(0,2.6,1.5);L.lamp.intensity=3;put(W,-.35,.4,{s:.85,f:'worry',p:'chin',ry:.15});
 put(TB,1.1,-.6,{s:.85,f:'flat',p:'cross',ry:-.5,nod:.2});cam(lp(-.3,-.1,k),1.9,lp(4.0,3.5,k),-.1,1.8,0);light(0,0,5)},
e2_idea(q,U,D){const k=sm(U/D);inside();put(W,-.55,.3,{s:.85,f:'joy',p:U>.6?'point':'idle',talk:U<D-.6,ry:.4});put(TB,.6,-.1,{s:.85,f:U>2.4?'joy':'ask',p:U>2.6?'up':'idle',ry:-.4,react:2.6});
 cam(lp(0,.1,k),1.9,lp(4.6,4.2,k),0,1.75,0);light(0,0,5)},
e2_cost(q,U,D){const k=sm(U/D);L.nite(.35);L.indoor();L.kit.visible=true;L.lamp.position.set(0,2.6,1.6);L.lamp.intensity=6;
 L.spin(L.ring(0x45bdf0),.9,1.4,-.4,U,.75*sm(U*2));say('HELLO!',.9,3.0,-.4,.4,.8);put(W,-.6,.5,{s:.85,f:'happy',p:'wave',ry:.4});
 cam(lp(.1,.2,k),2.0,lp(5.0,4.5,k),.1,1.8,-.2);light(0,0,6)},
e2_free(q,U,D){const k=sm(U/D);inside();put(W,-.8,.4,{s:.85,f:'joy',p:'up',ry:.3,react:.4});put(TB,.8,.2,{s:.85,f:'joy',p:'up',ry:-.3,react:.6});
 for(let s=0;s<2;s++)L.notes(s*7,7,[s?2.4:-2.4,2.5,-2.8],[0,4.4,-3.4],U,JC[s*3+1],.6,1,.6);
 cam(lp(0,.2,k),2.4,lp(6.4,6.9,k),0,2.4,-1.2,54);light(0,0,7)},
e2_town(q,U,D){const k=sm(U/D);L.bell.visible=true;L.bell.position.set(-1.6,5.03,-37.2);L.bell.u.bb.rotation.z=sn(U*5)*.5;
 ['a','b','c','d','e','mail'].forEach((n,i)=>put(P[n],(i-2.5)*1.1,-2-(i%2)*.8,{f:'joy',p:i%2?'up':'wave',jump:Math.abs(sn(U*8+i))*.25}));put(W,0,1.4,{s:.85,f:'joy',p:'up',jump:Math.abs(sn(U*8))*.2});
 for(let s=0;s<2;s++)L.notes(s*7,7,[s?6:-6,9,-10],[s?-2:2,2,0],U,JC[s*2+2],.45,1.1,.8);
 cam(lp(.4,0,k),2.6,lp(8.0,8.8,k),0,2.6,-3);light(0,-4,10)},
x_end(q,U,D){const k=sm(U/D);inside();pinkJar.visible=true;pinkJar.position.set(1.05,0,-.7);pinkJar.scale.setScalar(2.3);pinkJar.u.core.scale.setScalar(1+sn(U*5)*.15);
 put(W,-.1,.5,{s:.85,f:U>1.2?'shock':'ask',p:U>1.2?'gasp':'idle',ry:.55,react:1.2});put(TB,-1.05,-.9,{s:.85,f:'worry',p:'shrug',ry:.4});
 cam(lp(-.3,.2,k),lp(2.2,2.0,k),lp(5.6,5.0,k),lp(.1,.5,k),1.5,-.6,54);light(0,0,6)},
}}
