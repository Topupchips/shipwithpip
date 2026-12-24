/* LEARNING story (science): the moon makes no light, it reflects the sun. A lamp and a ball show it; the real point light does the shading. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,face,put,cam,light,say,sm,lp,sn,spring,extras,env}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L;
const W=0xeceef4,Yl='#ffd928',Wh='#ffffff',Gr='#8dffb0';
const GP=L.add('gpa',{skin:0xffd3ad,shirt:0x4f7fc9,pants:0x5a5f74,hair:W,sf:'gl'});{const g=grp(GP.u.hd);g.position.set(0,.14,.36);box(g,.66,.2,.16,W,0,-.02,0,.07);box(g,.54,.42,.15,W,0,-.24,.01,.07)}
const fc=(p,e,m)=>{p.u.fp.material=face(e,m,p.u.sf,0)};
/* sky */
const moon=L.G();moon.add(new T.Mesh(new T.SphereGeometry(1,40,28),L.glow(0xfff4c8)));
const stars=L.G();for(let i=0;i<120;i++){const m=sph(stars,.09+i%3*.04,0,sn(i*12.9)*40,6+(i*7.3)%30,-40);m.material=L.glow(0xfff6d8);m.castShadow=false}
const mA=(x,y,z,k,c=0xfff4c8)=>{moon.visible=true;moon.position.set(x,y,z);moon.scale.setScalar(k);moon.children[0].material.color.setHex(c)};
const nite=(k=.45)=>{L.night(k,0x243070);stars.visible=true};
/* bill and coins */
const bill=L.sign('MOON BILL|5 COINS',2.4,1.3,'#ffffff','#25222f',S,110);
const jar=L.G();{const gl=new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.35,roughness:.1});cyl(jar,.62,.62,.5,0xffc629,0,.3,0);const o=cyl(jar,.7,.7,1.4,0xffffff,0,.7,0);o.material=gl;o.castShadow=false;cyl(jar,.74,.74,.12,0x4a5068,0,1.44,0)}
const js=L.sign('MOON',1.2,.45,'#25222f','#fff4c8',jar);js.position.set(0,.8,.75);
const coins=[0,1,2].map(()=>{const g=L.G();const c=cyl(g,.16,.16,.05,0xffc629,0,0,0);c.rotation.x=PI/2;return g});
/* mail man's head lamp */
const hl=grp(P.mail.u.hd);hl.position.set(0,.62,.3);box(hl,.7,.12,.5,0x4a5068,0,0,-.2,.03);const bulb=box(hl,.3,.24,.12,L.glow(0xfff0a0),0,.02,.12,.05);
const beam=new T.Mesh(new T.ConeGeometry(1.1,3.2,28,1,true),new T.MeshBasicMaterial({color:0xfff2a8,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}));beam.rotation.x=-PI/2-.25;beam.position.set(0,-.4,1.75);hl.add(beam);
/* porch */
const porch=L.G();box(porch,9,5,.2,0xffdd75,0,2.5,-1.5);box(porch,1.5,2.7,.14,0xd1454f,-2.0,1.35,-1.4);box(porch,1.7,1.5,.12,0xffffff,.9,2.9,-1.4);box(porch,1.45,1.25,.16,0xaee6ff,.9,2.9,-1.4);box(porch,9,.16,4.2,0xc9925a,0,.02,.4);
const plamp=box(porch,.36,.5,.3,L.glow(0xffe08a),-.95,2.85,-1.3,.06);box(porch,.46,.08,.4,0x4a5068,-.95,3.14,-1.3,.02);
const pile=L.G();for(let i=0;i<6;i++){const m=box(pile,.62,.05,.42,0xffffff,sn(i*2)*.08,.05+i*.06,Math.cos(i*3)*.06,.01);m.rotation.y=i*.4}
const chair=L.G();box(chair,1.1,.16,.9,0x8a5432,0,.62,0,.05);box(chair,1.1,1.3,.14,0x8a5432,0,1.2,-.45,.05);for(const s of[-1,1])for(const z of[-.35,.35])box(chair,.12,.62,.12,0x6b4020,s*.45,.31,z);
const sit=(p,x,z,o)=>{chair.visible=true;chair.position.set(x,0,z);chair.rotation.y=o.ry||0;put(p,x,z+.05,{...o,y:.02});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const lant=L.G();box(lant,.32,.42,.32,L.glow(0xffd870),0,0,0,.05);box(lant,.38,.08,.38,0x4a5068,0,.25,0,.02);box(lant,.38,.08,.38,0x4a5068,0,-.23,0,.02);
const porchSet=(on=1)=>{L.indoor();L.lawn.visible=porch.visible=true;plamp.visible=!!on;if(on){L.lamp.position.set(-.95,2.6,-.6);L.lamp.intensity=9}};
/* the lamp and ball room */
const room=L.rm(0x3c4470,0x6b4a35,0x8a8fb0);const tbl=L.G();box(tbl,3.4,.14,1.3,0xb0753b,0,1.05,0,.04);for(const s of[-1,1])for(const z of[-.5,.5])box(tbl,.12,1.0,.12,0x8a5432,s*1.5,.5,z);
const LP=new T.Vector3(-1.0,1.55,-.6),BP=new T.Vector3(.9,1.95,-.6);
const lmp=L.G();cyl(lmp,.25,.3,.1,0x4a5068,0,1.17,0);cyl(lmp,.05,.05,.3,0x4a5068,0,1.3,0);const lb=sph(lmp,.2,0,0,1.55,0);lb.material=L.glow(0xfff2b0);lb.castShadow=false;lmp.position.set(LP.x,0,LP.z);
const ballS=L.G();cyl(ballS,.18,.2,.06,0x4a5068,0,1.15,0);cyl(ballS,.03,.03,.45,0x4a5068,0,1.36,0);const ball=sph(ballS,.36,0xd8d8d8,0,1.95,0);ballS.position.set(BP.x,0,BP.z);
const roomSet=(on=1,k=.07)=>{L.indoor();room.visible=tbl.visible=lmp.visible=ballS.visible=true;tbl.position.set(0,0,-.6);lmp.position.set(LP.x,0,LP.z);ballS.position.set(BP.x,0,BP.z);lb.material.color.setHex(on?0xfff2b0:0x6b6a60);L.night(on?k:.3,0x1b2040);if(on){L.lamp.position.copy(LP);L.lamp.intensity=14;L.lamp.distance=0;L.lamp.decay=1.3}};
/* space */
const sun=L.G();sun.add(new T.Mesh(new T.SphereGeometry(1,40,28),L.glow(0xffe36b)));
const spMoon=L.G();sph(spMoon,1,0xd8d8d8,0,0,0);const earth=L.G();sph(earth,1,0x3f8fe8,0,0,0);sph(earth,.45,0x5fca68,.5,.55,.55);sph(earth,.35,0x5fca68,-.6,-.3,.6);
/* day mailbox */
const mb=L.G();box(mb,.14,1.3,.14,0x4a5068,0,.65,0);box(mb,.9,.6,.6,0x3487ea,0,1.6,0,.12);box(mb,.8,.5,.04,0x25222f,0,1.6,.31);const mbs=L.sign('SUN',.8,.32,'#ffd928','#25222f',mb);mbs.position.set(0,2.15,0);
const hills=S.children.filter(o=>o.isMesh&&o.geometry&&o.geometry.parameters&&o.geometry.parameters.radius>20);
const or=L.onreset;L.onreset=()=>{or&&or();hills.forEach(m=>m.visible=true);hl.visible=false;L.lamp.distance=14;L.lamp.decay=1.3};
const orbit=(a,R=2.4,h=.3,fov=42)=>{cam(BP.x+R*Math.cos(a),BP.y+h,BP.z+R*Math.sin(a),BP.x,BP.y,BP.z,fov);light(0,0,6)};
L.follow('m_q',undefined,{y:1770});
return{
m_rule(q,U,D){nite(.5);mA(-1.9,7.6,-12,1.7);const t=Math.min(1,U/1.7),k=sm(t);env.visible=true;env.position.set(lp(-1.9,.05,k)+sn(U*4)*.25*(1-k),lp(6.4,1.2,k),lp(-11,1.0,k));env.rotation.set(1.2-k*.3,sn(U*5)*.5*(1-k),sn(U*3)*.3*(1-k));env.scale.setScalar(.5);
 const a=U>1.8;put(K,0,.55,{s:.85,f:a?'shock':'ask',p:t>.7?'plead':'idle',nod:lp(-.4,.15,k),react:a?1.8:null});if(a){bill.visible=true;bill.position.set(0,3.75,.5);bill.scale.setScalar(.8*Math.max(.01,spring(U-1.8,15,9)))}
 cam(lp(.5,.1,sm(U/D)),2.0,lp(6.8,6.2,sm(U/D)),-.3,2.9,-1);light(0,-1,8)},
m_pay(q,U,D){nite(.5);mA(2.6,7.2,-12,1.4);jar.visible=true;jar.position.set(0,0,-.3);const PP=[[P.a,-1.7,.2,.9],[P.b,1.7,.3,-.9],[P.d,0,-1.8,0]],ts=[D-2.45,D-1.95,D-1.45];
 PP.forEach(([p,x,z,ry],i)=>{const r=(U-ts[i])/.5;put(p,x,z,{s:.85,ry,f:r>1?'joy':'happy',p:r>-.3&&r<.4?'point':'idle'});const c=coins[i];c.visible=r>0&&r<1.05;const kk=Math.min(1,Math.max(0,r));c.position.set(lp(x*.75,0,kk),lp(1.6,1.2,kk)+sn(PI*kk)*1.1,lp(z,-.3,kk));c.rotation.y=U*8});
 cam(lp(.4,0,sm(U/D)),3.0,lp(7.4,6.9,sm(U/D)),0,1.6,0);light(0,0,7)},
m_late(q,U,D){const t=D-1.6,on=U>t;nite(on?.22:.12);lant.visible=on;lant.position.set(.78,1.25,.35);lant.scale.setScalar(1.5);put(P.mail,0,0,{f:on?'grump':'worry',p:on?'point':'shrug',hy:on?0:sn(U*2)*.4,nod:on?-.05:0});put(P.e,-1.9,-2.4,{f:'happy',p:'wave',s:.9});put(P.c,2.0,-2.8,{f:'happy',s:.9});if(on){L.lamp.position.set(.78,1.3,.9);L.lamp.intensity=8}
 cam(lp(.3,0,sm(U/D)),2.2,lp(6.4,5.6,sm(U/D)),0,2.0,0);light(0,0,6)},
m_gp(q,U,D){porchSet(0);nite(.45);mA(3.2,7.6,-9,1.2);pile.visible=true;pile.position.set(1.45,0,.25);sit(GP,.5,-.1,{ry:-.15,f:U>1.6?'smug':'happy',p:'cross',nod:sn(U*2.2)*.05});chair.rotation.x=sn(U*2.2)*.05;put(K,-1.3,.55,{s:.82,ry:.5,f:'ask',p:'shrug'});
 cam(lp(.2,0,sm(U/D)),2.3,lp(7.0,6.3,sm(U/D)),.1,1.7,0);light(0,0,6)},
m_lamp(q,U,D){const on=U>D-1.25;roomSet(on,.12);put(GP,-1.55,1.2,{ry:.4,f:'happy',p:on?'point':'idle',talk:U<D-1.3,s:.95});put(K,1.6,1.3,{s:.8,ry:-.6,f:on?'shock':'ask',react:on?D-1.25:null});
 cam(lp(.3,.1,sm(U/D)),2.8,lp(10.8,10.4,sm(U/D)),0,1.7,-.6);light(0,0,6)},
m_sun(q,U,D){roomSet(1,.1);put(GP,-1.55,1.2,{ry:.4,f:'happy',p:U<D/2?'point':'idle',p2:U<D/2?null:'point',k2:0,s:.95,talk:1});if(U>D/2){GP.u.RA.rotation.set(-1.2,0,.4);GP.u.RA.e.rotation.set(0,0,0)}put(K,1.6,1.3,{s:.8,ry:-.5,f:'joy'});
 if(U<D/2)L.board([['LAMP',Yl],['=',Wh],['SUN',Yl]],spring(U-.2,14,9));else L.board([['BALL',Wh],['=',Wh],['MOON',Wh]],spring(U-D/2,14,9));
 cam(0,2.8,lp(10.8,10.4,sm(U/D)),0,1.7,-.6);light(0,0,6)},
m_half(q,U,D){roomSet(1,.05);orbit(lp(PI/2+.12,PI/2,sm(U/D)),lp(2.9,2.5,sm(U/D)),.2,46);put(K,BP.x+.3,BP.z+3.3,{s:.8,ry:PI})},
m_walk(q,U,D){roomSet(1,.05);const a=lp(PI/2,.06,sm(U/(D-.5)));orbit(a,2.4,.12,42)},
m_full(q,U,D){roomSet(1,.05);const a=lp(PI-.62,PI-.22,sm(U/(D*.7)));orbit(a,2.4,.55,40)},
m_borrow(q,U,D){L.indoor();hills.forEach(m=>m.visible=false);L.night(.02,0x070a1c);stars.visible=sun.visible=spMoon.visible=earth.visible=true;sun.position.set(-9,3.4,-12);sun.scale.setScalar(3);spMoon.position.set(1.0,2.6,-3);spMoon.scale.setScalar(.85);earth.position.set(3.6,1.0,.4);earth.scale.setScalar(1.25);earth.rotation.y=U*.3;
 L.lamp.position.copy(sun.position);L.lamp.distance=0;L.lamp.decay=0;L.lamp.intensity=4;L.board([['SUN',Yl],['>',Wh],['MOON',Wh],['>',Wh],['US',Gr]],spring(U-1.2,14,9),120);
 cam(lp(.6,0,sm(U/D)),2.0,lp(8.6,8.0,sm(U/D)),-.4,1.6,-3);light(0,0,8)},
m_free(q,U,D){sun.visible=mb.visible=true;sun.position.set(-6,14,-30);sun.scale.setScalar(2.4);mb.position.set(.15,0,-.2);put(K,-.8,.5,{s:.82,ry:.6,f:U>1.4?'flat':'ask',p:U>1.4?'shrug':'idle',nod:-.1});put(GP,1.05,-.4,{ry:-.4,f:'joy',p:'idle',hy:-.2,look:-1});
 cam(lp(.4,.1,sm(U/D)),2.0,lp(6.4,5.8,sm(U/D)),0,1.8,0);light(0,0,6)},
m_porch(q,U,D){porchSet(1);nite(.32);L.lamp.intensity=11;sit(GP,.6,-.1,{ry:-.1,f:'happy'});fc(GP,'shut','oh');GP.u.hd.rotation.x=.3;const z=lp(3.6,1.4,sm(U/D));put(K,-1.0,z,{s:.82,ry:PI-.2,walk:U<D-.4?7:0});
 cam(lp(-.6,0,sm(U/D)),2.6,lp(9.4,7.6,sm(U/D)),0,1.7,-.4);light(0,0,8)},
m_never(q,U,D){porchSet(1);nite(.32);L.lamp.intensity=11;const w=U>.7;sit(GP,.45,-.1,{ry:-.3,f:w?'joy':'happy',p:w?'plead':'idle'});if(!w)fc(GP,'shut','oh');put(K,-.65,.5,{s:.82,ry:.45,f:'joy',p:U>1.2?'plead':'idle'});
 cam(lp(.2,0,sm(U/D)),2.0,lp(5.8,5.2,sm(U/D)),0,1.55,0);light(0,0,5)},
m_end(q,U,D){porchSet(U>.7);nite(.3);L.lamp.intensity=11;lant.visible=true;put(K,-1.15,.1,{s:.82,f:'joy',p:'wave'});lant.position.set(-1.7,1.0,.35);const x=lp(3.4,.6,sm(U/(D-.6)));put(GP,x,1.3,{ry:-PI/2+.5,walk:U<D-.6?6:0,f:'joy',p:U>D-.6?'wave':'idle'});
 cam(lp(.4,0,sm(U/D)),2.4,lp(8.4,7.6,sm(U/D)),0,1.7,0);light(0,0,8)},
m_q(q,U,D){porchSet(0);mA(1.9,6.6,-6,.75,0xf2f5ff);sit(GP,.8,-.2,{ry:-.2,f:'happy',hy:.2,look:1});put(K,-.7,.5,{s:.82,ry:.25,f:'ask',p:U<1.5?'point':'shrug',hy:U<1.5?.3:0,talk:U>1.5&&U<D-1});if(U<1.5){K.u.RA.rotation.set(-2.4,0,-.2);K.u.RA.e.rotation.set(0,0,0)}
 cam(.6,2.3,lp(7.6,7.2,sm(U/D)),.6,3.2,-2);light(0,0,7)},
}}
