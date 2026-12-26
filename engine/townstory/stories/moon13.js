/* ADVENTURE: when the town clock strikes thirteen, one house swaps with the moon. At sunrise it comes back with one person inside. The kid rides home on the roof (not inside), so the old man on the moon gets the seat: grandpa's big brother. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,P,K,box,put,cam,light,say,sm,lp,out,sn,plane,textTex,spring}=X,PI=Math.PI,{sph,cyl,glow}=L;
L.add('gpa',{skin:0xf2c29b,shirt:0x6f8fb8,stripe:0xffffff,pants:0x5a4a3a,hair:0xeceef4,sf:'gl'});
L.add('om',{skin:0xf2c29b,shirt:0x8a6fb0,pants:0x4a4a5a,hair:0xffffff,sf:'gl'});
const GP=P.gpa,OM=P.om;
const at=(g,x,y,z,ry=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,0);g.scale.setScalar(Math.max(.01,s))};
const R=3.42;/* roof top */
/* my house, flat roof with a bed on it */
const H=L.G();box(H,4.6,3.2,4,0x82ccff,0,1.6,0,.1);box(H,4.9,.25,4.3,0xf6efe2,0,3.3,0,.05);box(H,4.9,.5,.1,0xffffff,0,3.65,-2.1,.03);for(const s of[-1,1])box(H,.1,.5,4.3,0xffffff,s*2.42,3.65,0,.03);
box(H,1.1,2.1,.05,0x2a2440,0,1.05,2.0,.01);const DR=X.grp(H);DR.position.set(-.55,0,2.04);box(DR,1.1,2.1,.12,0xd1454f,.55,1.05,0,.03);sph(DR,.07,0xffe26b,.95,1.05,.09);
for(const s of[-1,1]){box(H,1.2,1.05,.12,0xffffff,s*1.5,2.1,2.02,.02);const w=box(H,1.0,.85,.14,0,s*1.5,2.1,2.03,.01);w.material=glow(0xffe7a0)}
box(H,1.3,.14,2.3,0xff7fb5,.7,R+.07,.1,.05);box(H,.9,.22,.5,0xffffff,.7,R+.17,-.75,.08);
/* neighbours */
const NB=L.G();[[-7.2,0xffdd75,0xc4554a],[7.2,0xa5e893,0x5a6fb0]].forEach(([x,c,r])=>{box(NB,4.6,3.4,4,c,x,1.7,0,.1);const k=X.shape(NB,new T.ConeGeometry(3.6,2,4,1),r,x,4.4,0);k.rotation.y=PI/4;k.scale.z=.85;box(NB,1.1,2.1,.12,0x8a5432,x,1.05,2.02,.03);for(const s of[-1,1]){const w=box(NB,1,.85,.14,0,x+s*1.5,2.2,2.03,.01);w.material=glow(0xffe7a0)}});
/* clock tower */
const CT=L.G();box(CT,2.4,10,2.4,0xd9c7a6,0,5,0,.1);box(CT,2.8,.4,2.8,0xb9a384,0,10.1,0,.05);const tc=X.shape(CT,new T.ConeGeometry(2.1,2.6,4,1),0x5a6fb0,0,11.6,0);tc.rotation.y=PI/4;
box(CT,2.1,2.1,.1,0xffffff,0,8.2,1.2,.05);const F13=plane(CT,1.9,1.9,textTex('13','#fff8e6','#d1454f',512,512,330),0,8.2,1.27),F14=plane(CT,1.9,1.9,textTex('14','#fff8e6','#7a3fd0',512,512,330),0,8.2,1.27);
/* the moon, sitting in our street */
const MB=L.G();sph(MB,2.6,0,0,0,0).material=glow(0xf4efcf);[[.9,1.1,.5],[-1.2,.3,.6],[.2,-1.0,.45],[-.4,1.6,.35],[1.4,-.4,.4]].forEach(([x,y,r])=>{const v=new T.Vector3(x,y,2).normalize().multiplyScalar(2.45);sph(MB,r,0,v.x,v.y,v.z,1,1,.35).material=glow(0xd8d0a8)});
/* stars */
const ST=L.G(),SM=glow(0xffffff);for(let i=0;i<170;i++){const a=i*2.399,b=.08+((i*.618)%1)*1.3,r=95;const m=new T.Mesh(new T.BoxGeometry(.35,.35,.35),SM);m.position.set(Math.cos(a)*Math.cos(b)*r,Math.sin(b)*r-8,Math.sin(a)*Math.cos(b)*r);ST.add(m)}
/* moon ground */
const MS=L.G();sph(MS,90,0xc4c5d0,0,-90,0);const gy=(x,z)=>Math.sqrt(8100-x*x-z*z)-90;
[[-6,-6,1.6],[5,-9,2.2],[-2,4,1.0],[9,1,1.3],[-11,-14,2.6],[3,-20,3]].forEach(([x,z,r])=>{cyl(MS,r,r*.8,.12,0xa3a4b2,x,gy(x,z)+.02,z);cyl(MS,r*1.1,r*1.15,.08,0xd6d7e0,x,gy(x,z)-.01,z)});
/* earth */
const E=L.G();sph(E,6,0,0,0,0).material=glow(0x3a8ee8);[[2,2,4.6,2.2],[-3,-1,4.4,1.8],[1,-3,4.8,1.5],[-1,3.5,4.2,1.2]].forEach(([x,y,z,r])=>{const v=new T.Vector3(x,y,z).normalize().multiplyScalar(5.6);sph(E,r,0,v.x,v.y,v.z,1,1,.4).material=glow(0x5fca68)});
/* sunrise behind the moon edge */
const SUN=L.G();sph(SUN,7,0,0,0,0,1.6,1,1).material=glow(0xffb45a);
/* old man's garden */
const GD=L.G();box(GD,2.6,2.1,2.2,0xb9774a,0,1.05,0,.08);box(GD,3,.25,2.6,0x8a5432,0,2.2,0,.05);box(GD,.9,1.6,.1,0x5a3a22,0,.8,1.12,.02);
const FC=[0xff6f91,0xffd34d,0xffffff,0x9a5be0,0xff9a4d];for(let i=0;i<14;i++){const x=-3.2+(i%7)*.55+(i>6?.25:0),z=2.0+(i>6?.7:0);cyl(GD,.03,.03,.5,0x46b455,x,.25,z);sph(GD,.16,FC[i%5],x,.55,z)}
for(let i=0;i<10;i++){const x=1.8+(i%5)*.5,z=1.9+(i>4?.6:0);cyl(GD,.03,.03,.5,0x46b455,x,.25,z);sph(GD,.16,FC[(i+2)%5],x,.55,z)}
const CAN=L.G();cyl(CAN,.18,.2,.36,0x3aa6a0,0,0,0);box(CAN,.06,.06,.4,0x3aa6a0,0,.05,.3,.02).rotation.x=-.7;
const CUP=L.G();cyl(CUP,.1,.08,.2,0xffffff,0,0,0);
/* scenes */
const town=(k=.38,c=0x18204a)=>{L.indoor();L.lawn.visible=true;if(k<1)L.night(k,c);ST.visible=k<.6};
const moon=()=>{L.indoor();L.night(.62,0x080b22);ST.visible=true;at(MS,0,0,0);at(E,-14,24,-70)};
const clockAt=(n,x=-6.5,z=-9)=>{at(CT,x,0,z,.25);F13.visible=n==13;F14.visible=n==14};
const lie=(p,x,y,z)=>{put(p,x,z,{s:.85,y,f:'happy',p:'idle'});p.rotation.set(-PI/2,0,0);p.position.set(x,y+.25,z+.9)};
L.follow('x_end','FOLLOW FOR THE NEXT ONE',{y:1640});
return{
m_rule(q,U,D){const k=sm(U/D);town();clockAt(13);at(NB,0,0,-2);at(MB,0,2.5,-1.5);put(K,-.9,3.6,{s:.85,f:U>.5?'shock':'ask',p:U>.5?'gasp':'idle',ry:PI-.3,nod:-.35,react:.5});
 X.shake=.04*Math.exp(-U*4);cam(lp(1.6,.6,k),lp(2.4,3.0,k),lp(12.5,10.5,k),-1.2,lp(4.2,4.6,k),-3,56);light(0,0,10)},
m_back(q,U,D){const k=sm(U/D),f=out(U/1.9);town(.75,0xff9a6a);clockAt(13);at(NB,0,0,-2);at(H,0,lp(12,0,f),-2);
 put(P.c,0,-.1,{s:.85,y:lp(12,0,f),f:U>1.9?'joy':'shock',p:U>1.9?'wave':'gasp',react:1.95});DR.rotation.y=-1.6;X.shake=U>1.9?.06*Math.exp(-(U-1.9)*6):0;
 cam(lp(.8,0,k),3.2,lp(14,12.5,k),0,lp(5.2,3.0,k),-2,56);light(0,0,10)},
m_roof(q,U,D){const k=sm(U/D);town(.35);at(H,0,0,0);at(NB,0,0,-2);lie(K,.7,R,-1.15);
 cam(lp(2.6,2.1,k),lp(7.6,6.8,k),lp(4.0,3.2,k),.7,R,-1.1,54);light(0,0,6);L.lamp.position.set(.7,R+2,1.5);L.lamp.intensity=6},
m_strike(q,U,D){town(.35);clockAt(13,0,0);const b=[.5,D-.6].reduce((a,t)=>a+(U>t?Math.exp(-(U-t)*6):0),0);CT.rotation.z=.02*sn(U*30)*b;X.shake=.02*b;
 cam(0,lp(7.0,7.4,sm(U/D)),lp(9.5,7.2,sm(U/D)),0,8.0,0,48);light(0,0,10)},
m_up(q,U,D){const k=sm(U/D),f=sm((U-.4)/(D-.4)),y=lp(0,11,f);town(.35);at(NB,0,0,-2);clockAt(13);at(H,0,y,-2);put(K,.2,-1.6,{s:.85,y:y+R,f:'shock',p:'gasp',ry:.1,react:.5,jump:.05*Math.abs(sn(U*20))});
 at(MB,-.2,lp(30,2.5,f),-2.2);MB.position.x=-30*(1-f)+(-.2);X.shake=U>.3?.03:0;cam(lp(1.2,.4,k),lp(4.0,10,f),lp(13,15,k),0,lp(3.6,11.5,f),-2,58);light(0,-2,12)},
m_moon(q,U,D){const k=sm(U/D);moon();at(H,-2.6,gy(-2.6,-3),-3,.35);at(GD,2.8,gy(2.8,-5),-5,-.3);put(K,-2.8,-3.6,{s:.85,y:gy(-2.6,-3)+R,f:'shock',p:'gasp',ry:.35,react:.8});put(OM,2.2,-1.6,{y:gy(2.2,-1.6),f:'happy',p:'idle',ry:-.4,nod:-.25});at(CAN,1.8,gy(2,-1)+1.0,-1.2,-.4);
 cam(lp(-.6,0,k),lp(3.6,3.2,k),lp(13,11.5,k),0,lp(2.8,2.6,k),-3,58);light(0,-3,12)},
m_old(q,U,D){const k=sm(U/D);moon();at(GD,1.8,gy(2,-3.5),-3.5,-.2);put(OM,.7,0,{y:gy(.7,0),f:'joy',p:U>.4?'wave':'idle',ry:-.25,talk:U>.4&&U<1.4});put(K,-.8,.5,{s:.85,y:gy(-.8,.5),f:'ask',p:'idle',ry:.45});
 say('HELLO!',.8,2.75,.2,.3,.9,1.5);cam(lp(-.3,.1,k),2.0,lp(5.8,5.0,k),0,1.8,0,52);light(0,0,6)},
m_why(q,U,D){const k=sm(U/D);moon();at(E,-2,9,-40);put(OM,.65,0,{f:'flat',p:'point',ry:-.6,nod:-.15});put(K,-.7,.6,{s:.85,f:'worry',p:'idle',ry:.5,look:1});
 cam(lp(1.6,1.0,k),1.4,lp(6.2,5.4,k),-.4,lp(2.6,3.0,k),-6,54);light(0,0,6)},
m_clock(q,U,D){const k=sm(U/D);moon();at(SUN,-6,-5.5,-60);at(H,2.6,gy(3,-2),-2,-.3);put(OM,.2,1.0,{f:'worry',p:'idle',ry:PI+.3,nod:-.1});put(K,-1.2,1.3,{s:.85,f:'worry',p:'fists',ry:PI-.2});
 L.board([['SUNRISE','#ffffff'],['1 HOUR','#ffd928']],sm(U*3),100);cam(lp(.6,0,k),lp(2.2,2.6,k),lp(7.5,6.6,k),-1.4,2.0,-6,54);light(0,0,8)},
m_give(q,U,D){const k=sm(U/D);moon();at(H,0,0,-2.4);DR.rotation.y=-1.7*sm((U-.4)*2);put(OM,1.2,-.05,{f:'happy',p:U>1.2?'point':'idle',ry:-.7,talk:U>1.6});put(K,-.7,.7,{s:.85,f:U>1.8?'shock':'worry',p:U>1.8?'plead':'idle',ry:.35,react:1.8});
 say('YOU GO.',1.2,2.75,0,1.5,.9);cam(lp(.4,0,k),2.0,lp(6.4,5.6,k),.2,1.9,-.6,54);light(0,0,6)},
m_idea(q,U,D){const k=sm(U/D);moon();at(H,0,0,-2.6);DR.rotation.y=-1.7;put(K,-.6,.7,{s:.85,f:U>.9?'joy':'ask',p:U>.9?'point':'chin',ry:.15,nod:U>.9?-.4:0,react:.9});put(OM,1.2,0,{f:'ask',p:'idle',ry:-.6});
 const w=sm((U-.9)*2);cam(lp(.3,0,k),lp(1.9,3.0,w),lp(5.8,6.8,w),0,lp(1.9,3.0,w),-1.2,54);light(0,0,6)},
m_ride(q,U,D){const k=sm(U/D),y=lp(30,8,k);L.indoor();L.night(.85,0x2a3a7a);ST.visible=true;at(E,0,-60,-6);E.scale.setScalar(9);at(SUN,-30,-20,-90);at(H,0,y,0,.3+U*.15);DR.rotation.y=0;
 put(K,.3,-.6,{s:.85,y:y+R,f:'joy',p:'up',ry:.3+U*.15,jump:.1*Math.abs(sn(U*6))});cam(lp(3,1.5,k),y+lp(4.6,3.4,k),9.5,0,y+1.8,0,58);light(0,0,10)},
m_door(q,U,D){const k=sm(U/D),t=1.0;town(1);at(H,0,0,-2.2);at(NB,0,0,-4);DR.rotation.y=-1.7;put(OM,0,-.15,{f:'happy',p:'idle'});put(K,-1.6,.9,{s:.85,f:'joy',p:'idle',ry:.4});
 put(GP,1.5,2.3,{f:U>t?'shock':'happy',p:U>t?'gasp':'idle',ry:-1.1,react:t});const c=sm((U-t)*2.2);at(CUP,1.1,lp(1.4,.1,c*c),2.4,0);CUP.rotation.z=lp(0,1.5,c);
 cam(lp(2.2,1.6,k),2.4,lp(8.6,7.8,k),.3,1.8,.4,56);light(0,0,8)},
m_bro(q,U,D){const k=sm(U/D);town(1);at(H,0,0,-3.2);at(NB,0,0,-5);DR.rotation.y=-1.7;put(GP,-.5,.6,{f:'joy',p:'plead',ry:.9,react:.4,talk:U>.4&&U<1.2});put(OM,.55,.6,{f:'joy',p:'plead',ry:-.9,react:.6});put(K,1.6,1.4,{s:.85,f:'joy',p:'up',ry:-.4});
 say('BIG BROTHER?',-.5,2.8,.6,.3,.85,D-.3);cam(lp(.3,0,k),2.0,lp(6.0,5.2,k),.2,1.9,.4,52);light(0,0,6)},
x_end(q,U,D){const k=sm((U-.2)/(D-.4));town(.38);clockAt(14,0,-9);at(H,4.4,0,-3,-.35);put(K,-.8,3.2,{s:.85,f:'shock',p:'gasp',ry:PI-.15,nod:-.45,react:.4});put(GP,.3,3.5,{s:.95,f:'shock',p:'idle',ry:PI,nod:-.45});put(OM,1.3,3.3,{f:'ask',p:'idle',ry:PI+.2,nod:-.45});
 cam(lp(1.2,.5,k),lp(2.2,1.8,k),lp(9.5,8.0,k),0,lp(5.4,6.6,k),-6,60);light(0,-3,12)},
}}
