/* In this town, nobody is allowed to keep a present. One old present goes to whoever has the worst day; grandma carries it, nobody brings it to her. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
const W=0xeceef4,cl=v=>Math.max(0,Math.min(1,v));
L.add('gran',{skin:0xffcb9c,shirt:0x9a5be0,stripe:0xffc629,pants:0x5a5f74,hair:W,bun:1,sf:'gl'});
/* signs */
const SG={};const sg=(t,x,y,z,k=1,w=2.4,h=.8,bg='#ffffff',fg='#3a2a5c',fs=96)=>{const g=SG[t+bg]??=L.sign(t,w,h,bg,fg,S,fs);g.visible=k>.01;g.position.set(x,y,z);g.scale.setScalar(Math.max(.01,k))};
/* a new present, with a lid that can open */
const gift=(c,r)=>{const g=L.G();box(g,.7,.6,.7,c,0,.3,0,.03);box(g,.72,.6,.13,r,0,.3,0,.01);box(g,.13,.6,.72,r,0,.3,0,.01);const lid=grp(g);lid.position.y=.6;box(lid,.78,.16,.78,c,0,.08,0,.03);box(lid,.8,.17,.14,r,0,.08,0,.01);box(lid,.14,.17,.8,r,0,.08,0,.01);for(const s of[-1,1])sph(lid,.13,r,s*.13,.22,0,1.2,.8,.6);g.u={lid};return g};
const g1=gift(0xe8483c,0xffd928),g2=gift(0x3487ea,0xffffff),g3=gift(0x4fc255,0xe8483c);
const gAt=(g,x,y,z,o=0,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.rotation.y=ry;g.u.lid.position.set(o*.8,.6+o*.12,0);g.u.lid.rotation.z=-o*.45};
/* the old present: faded, patched */
const og=L.G();box(og,.8,.7,.8,0xc9b08f,0,.35,0,.04);box(og,.84,.72,.14,0xc77d76,0,.35,0,.01);box(og,.14,.72,.84,0xc77d76,0,.35,0,.01);for(const s of[-1,1])sph(og,.15,0xc77d76,s*.15,.8,0,1.2,.75,.6);box(og,.22,.2,.03,0xe9dcc0,.24,.5,.41,.01);box(og,.18,.16,.03,0xa89070,-.25,.2,.41,.01);box(og,.03,.18,.2,0xe9dcc0,.41,.22,-.2,.01);
const ogAt=(x,y,z,ry=0)=>{og.visible=true;og.position.set(x,y,z);og.rotation.y=ry};
/* props */
const sock=L.G();box(sock,.24,.5,.24,0xffffff,0,.25,0,.06);box(sock,.25,.12,.25,0xe8483c,0,.46,0,.03);box(sock,.24,.22,.42,0xe8483c,0,.11,.1,.08);
const drum=L.G();cyl(drum,.5,.5,.6,0xe8483c,0,0,0);cyl(drum,.52,.52,.06,0xffffff,0,.31,0);cyl(drum,.52,.52,.06,0xffd928,0,-.3,0);
const crown=grp(Y.u.hd);crown.position.y=.79;crown.visible=false;{const G=0xffc629;cyl(crown,.44,.44,.26,G,0,.13,0);for(let i=0;i<6;i++){const a=i*PI/3;shape(crown,new T.ConeGeometry(.1,.26,8),G,Math.sin(a)*.38,.38,Math.cos(a)*.38)}sph(crown,.08,0xe8483c,0,.14,.44)}
const pod=L.G();box(pod,1.3,1.0,1.0,0x8a5432,0,.5,0,.06);box(pod,1.45,.12,1.15,0xb9774a,0,1.04,0,.03);
const bush=L.G();box(bush,1.9,1.1,1,0x46b455,0,.55,0,.3);box(bush,1.2,.8,.9,0x5fca68,.15,1.1,0,.3);
const bench=L.G();box(bench,2.4,.16,.8,0x8a5432,0,.62,0,.05);box(bench,2.4,.7,.12,0x8a5432,0,1.05,-.38,.04);for(const s of[-1,1])box(bench,.14,.62,.6,0x6b4020,s*1.05,.31,0);
const room=L.rm(0xd8c8f0,0xd9a066,0xffffff);
/* house fronts with a door that opens */
const WG=L.glow(0xffe08a),WD=new T.MeshStandardMaterial({color:0xaee6ff});
const front=(c,dc)=>{const g=L.G();box(g,9,4.8,.3,c,0,2.4,-1.7,.02);box(g,1.95,3.15,.36,0xffffff,0,1.58,-1.62,.03);box(g,1.6,2.9,.37,0x3a2a4a,0,1.45,-1.6,.02);const leaf=grp(g);leaf.position.set(-.8,0,-1.38);box(leaf,1.58,2.88,.1,dc,.79,1.45,0,.03);sph(leaf,.08,0xffd34d,1.38,1.4,.08);const win=box(g,1.5,1.3,.36,0xaee6ff,2.6,2.6,-1.6,.03);box(g,1.7,.14,.4,0xffffff,2.6,1.9,-1.58,.03);box(g,2.6,.2,1.1,0xc9d0e0,0,.1,-1.0,.03);g.u={leaf,win};return g};
const fA=front(0xffdd75,0x3487ea),fB=front(0x9fd8e6,0xe8483c),fG=front(0xd8b4f0,0x4fc255);
const at=(f,o=0,n=0)=>{L.indoor();L.lawn.visible=true;f.visible=true;f.u.leaf.rotation.y=o;f.u.win.material=n?WG:WD};
const nite=(x,z)=>{L.night(.28,0x243070);L.lamp.position.set(x,3,z);L.lamp.intensity=14};
const sit=(p,x,z,o)=>{bench.visible=true;bench.position.set(x,0,z-.05);put(p,x,z+.05,{...o,y:.02});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const or=L.onreset;L.onreset=()=>{or&&or();crown.visible=false;Y.u.hat.visible=true};
const wearCrown=()=>{crown.visible=true;Y.u.hat.visible=false};
/* a present going hand to hand: xs are the holders, u 0..1 */
const pass=(g,xs,z,u)=>{const n=xs.length-1,v=cl(u)*n,i=Math.min(n-1,Math.floor(v)),f=sm(v-i);gAt(g,lp(xs[i],xs[i+1],f),1.0+sn(f*PI)*.7,z+.5);return Math.round(lp(i,i+1,f))};
L.follow('g_end',undefined,{y:1760});
return{
g_rule(q,U,D){const xs=[-2.7,-.9,.9,2.7],h=pass(g1,xs,-.6,U/(D-.6));
 [P.a,P.b,P.c,P.d].forEach((p,i)=>put(p,xs[i],-.6,{ry:i<3?.35:-.2,f:i==h?'joy':i<h?'flat':'happy',p:i==h?'plead':i<h?'shrug':'idle',hy:i<h?-.4:0}));
 sg('KEEP IT? NO.',0,4.4,-1.4,1,3.0,.8,'#ea3a30','#ffffff',96);
 cam(lp(.3,0,sm(U/D)),2.6,lp(9.0,8.4,sm(U/D)),0,2.0,-.8);light(0,-1,9)},
g_sock(q,U,D){const t=D-1.0,o=sm((U-.4)/.5),s=sm((U-.6)/.4),p=sm((U-t)/.8);
 put(P.b,-.5,-.6,{ry:.25,f:U>.9?'joy':'happy',p:U<t?'plead':'idle',talk:U>1.0&&U<t});put(P.c,1.6,-.9,{ry:-.4,f:p>.9?'flat':'happy',p:p>.9?'plead':'idle'});
 if(p<.01){gAt(g2,-.05,.7,.15,o);sock.visible=s>.01;sock.position.set(-.05,.9+s*.35,.15);sock.rotation.z=sn(U*5)*.2;sock.scale.setScalar(Math.max(.01,s))}
 else{const x=lp(-.05,1.6,p);gAt(g2,x,.7+sn(p*PI)*.6,lp(.15,-.2,p),1);sock.visible=true;sock.position.set(x,1.6+sn(p*PI)*.6,lp(.15,-.2,p))}
 say('THANK YOU!',-.4,4.1,-.4,1.0,.9,t-.1);
 cam(lp(.5,.4,sm(U/D)),2.3,lp(7.4,6.8,sm(U/D)),.4,1.9,-.6);light(0,-1,7)},
g_drum(q,U,D){const b=[.3,.8,D-.9].some(t=>U>t&&U<t+.15)?.08:0;drum.visible=true;drum.position.set(0,1.15+b,.05);
 put(P.teacher,0,-.5,{f:'joy',p:'up',jump:b});
 [[P.a,-2.4,-2.6],[P.e,2.4,-2.8]].forEach(([p,x,z])=>put(p,x,z,{f:'shock',p:'ear',ry:-x*.12}));
 sg('HOUSE 40 OF 40',0,4.4,-1.2,spring(U-.9,15,8),2.4,.65,'#ffd928','#3a2a5c',72);
 cam(lp(.3,0,sm(U/D)),2.4,lp(8.0,7.4,sm(U/D)),0,2.0,-1);light(0,-1,8)},
g_crown(q,U,D){wearCrown();gAt(g3,1.2,0,-.2,1,-.4);put(Y,-.2,-.6,{f:'joy',p:'hips',ry:.1});
 sg('BEST MAYOR',-.2,4.6,-1.0,spring(U-.4,15,8),2.8,.75,'#ffd928','#3a2a5c',90);
 cam(lp(.3,0,sm(U/D)),2.4,lp(6.8,6.2,sm(U/D)),0,2.2,-.6);light(0,-1,7)},
g_back(q,U,D){wearCrown();put(Y,0,-.6,{f:'grump',p:'cross',tilt:.08});
 put(P.mail,lp(1.6,3.4,sm(U/D)),-2.6,{ry:1.2,f:'smug',walk:7});
 sg('BACK AGAIN: 4',0,4.4,-1.0,spring(U-1.0,15,8),2.4,.7,'#ea3a30','#ffffff',76);
 cam(lp(.2,.4,sm(U/D)),2.4,lp(6.8,6.4,sm(U/D)),.2,2.2,-.8);light(0,-1,7)},
g_old(q,U,D){pod.visible=true;pod.position.set(0,0,-.3);ogAt(0,1.1,-.3,sn(U*.6)*.2);
 put(P.a,-1.6,-1.1,{ry:.5,f:'shock',p:'gasp'});put(P.d,1.6,-1.1,{ry:-.5,f:'shock',p:'chin'});
 sg('60 YEARS OLD',0,4.0,-1.4,spring(U-.6,15,8),2.8,.75,'#ffffff','#3a2a5c',90);
 cam(0,lp(2.6,2.3,sm(U/D)),lp(6.6,5.6,sm(U/D)),0,1.6,-.4);light(0,-1,7)},
g_sad(q,U,D){const t=D-1.3,o=sm(U/.6)*1.5;at(fA,o);ogAt(.25,.2,-.45);
 put(P.x1,.2,-1.3,{f:U>t?'joy':'worry',p:U>t?'gasp':'idle',nod:U>t?0:.25,react:t});
 cam(lp(.2,0,sm(U/D)),2.3,lp(6.6,6.0,sm(U/D)),0,1.6,-1);light(0,-1,7)},
g_me(q,U,D){at(fB,1.5);const t=D*.55;
 if(U<t){put(K,-.3,-.3,{s:.85,f:'worry',p:'idle',nod:.3});sg('SCORE: 0 TO 9',0,4.3,-1.5,1,2.8,.75,'#ffffff','#3a2a5c',90)}
 else{ogAt(.35,.2,-.45);put(K,-.4,-.2,{s:.85,ry:.4,f:'shock',p:'gasp',react:t})}
 cam(lp(.2,0,sm(U/D)),2.1,lp(6.4,5.8,sm(U/D)),0,1.6,-1);light(0,-1,7)},
g_hide(q,U,D){at(fB,0,1);nite(-2,2.5);bush.visible=true;bush.position.set(-1.5,0,.9);
 put(K,-1.5,.35,{s:.85,f:'ask',p:'idle',y:lp(-.3,0,sm(U/1.2)),hy:sn(U*1.6)*.35,look:1});
 cam(lp(-.3,0,sm(U/D)),2.1,lp(7.0,6.4,sm(U/D)),-.3,1.4,-.5);light(0,-1,8);nite(-2,2.5)},
g_gran(q,U,D){at(fB,0,1);nite(.5,1.5);bush.visible=true;bush.position.set(-2.2,0,.9);put(K,-2.2,.35,{s:.85,f:'shock',p:'gasp',y:0,look:1});
 const x=lp(2.8,.5,sm(U/(D-.6)));put(P.gran,x,-.4,{ry:U<D-.6?-1.1:0,f:'happy',p:'plead',walk:U<D-.6?6:0});ogAt(x-.45,.75,.25);
 cam(lp(.4,0,sm(U/D)),2.2,lp(7.2,6.6,sm(U/D)),0,1.6,-.4);light(0,-1,8);nite(.5,1.5)},
g_years(q,U,D){const n=Math.min(60,1+Math.floor(U/(D-.5)*60)),fs=[fA,fB,fG],i=Math.floor(U/(D/3))%3;at(fs[i],0,i==1);if(i==1)nite(0,1.5);
 put(P.gran,lp(-2.2,2.2,(U%(D/3))/(D/3)),-.4,{ry:1.2,f:'happy',walk:6});ogAt(lp(-2.2,2.2,(U%(D/3))/(D/3))+.45,.75,.2);
 sg('YEAR '+n,0,4.6,-1.4,1,2.2,.75,'#ffffff','#3a2a5c',96);
 cam(0,2.3,7.2,0,1.8,-.6);light(0,-1,8);if(i==1)nite(0,1.5)},
g_none(q,U,D){L.indoor();room.visible=true;L.dim(.7);sit(P.gran,0,-1.2,{f:'flat',p:'idle',nod:.15,tilt:sn(U*1.2)*.04});
 cam(lp(.2,0,sm(U/D)),2.1,lp(6.4,5.6,sm(U/D)),0,1.5,-1.2);light(0,-1,6)},
g_door(q,U,D){const t=D-1.6,o=sm((U-t)/.5)*1.5;at(fG,o);ogAt(.3,.2,-.45);
 const kx=U<D*.35?.3:lp(.3,-2.4,sm((U-D*.35)/1.2));put(K,kx,-.1,{s:.85,ry:U<D*.35?0:-1.2,f:'smug',walk:U>D*.35&&kx>-2.35?8:0,p:U<D*.35?'plead':'idle'});
 if(U>t)put(P.gran,0,-1.5,{f:U>t+.6?'joy':'shock',p:U>t+.6?'plead':'gasp',react:t+.3});
 cam(lp(.0,-.3,sm(U/D)),2.2,lp(7.0,6.6,sm(U/D)),-.3,1.6,-1);light(0,-1,8)},
g_end(q,U,D){at(fG,1.5);const c=U/.9,i=Math.floor(c),f=sm(c-i),a=i%2?-.9:.9,b=-a,x=lp(a,b,f);
 put(K,-.9,-.3,{s:.85,ry:.4,f:'joy',p:'plead'});put(P.gran,.9,-.4,{ry:-.4,f:'joy',p:'plead'});ogAt(x,.4+sn(f*PI)*.9,-.1);
 sg('DAY '+(i+1),0,4.5,-1.4,1,1.8,.7,'#ffd928','#3a2a5c',96);
 cam(0,2.2,lp(6.8,6.2,sm(U/D)),0,1.7,-.8);light(0,-1,7)},
}}
