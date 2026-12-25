/* Mind bender: the forgotten day. Chain: each year the town spends one day building a house for a family in need, votes to forget so nobody owes anyone. Clues: sore hands, blue ribbons (a vote marker on every helper's door), a new house each year. Kid films it, deletes it. Reveal: his own house was the first one built. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,out,extras}=X,PI=Math.PI,{sph,cyl}=L;
L.add('gran',{skin:0xf5c6a0,shirt:0xb06fb8,stripe:0xffffff,pants:0x5a6a8a,hair:0xeceef4,bun:1,sf:'gl'});
L.add('dad',{skin:0xd9a074,shirt:0x4fa86a,pants:0x434a64,hair:0x3a2a20,sf:'st'});
L.follow('g_x_end','FOLLOW FOR MORE',{y:1770});
/* bedroom */
const bed=L.rm(0xbcd3f2,0xc08d5c,0xffffff);{box(bed,1.5,.5,3,0xffffff,2.7,.45,-1.6,.15);box(bed,1.55,.3,2,0x3487ea,2.7,.72,-1.1,.12);box(bed,1.6,1.5,.2,0x9a6a44,2.7,.75,-3.1);box(bed,1.7,.12,.6,0x9a6a44,-2.4,2.3,-3.0)}
const cal=L.sign('MON|WED',1.5,1.3,'#ffffff','#e8483c',S,190);
const strike=L.G();box(strike,1.7,.12,.06,0x25222f,0,0,0,.02);
const camr=L.G();{box(camr,.55,.38,.32,0x25222f,0,0,0,.06);const l=cyl(camr,.12,.12,.2,0x4a5068,0,0,.22);l.rotation.x=PI/2;sph(camr,.04,0xff3030,.18,.12,.17).material=L.glow(0xff3030)}
const scr=L.G();box(scr,.9,.6,.08,0x25222f,0,0,0,.04);const scrOn=plane(scr,.8,.5,textTex('PLAY','#2f5fd0','#ffffff',400,250,110),0,0,.05),scrOff=plane(scr,.8,.5,L.glow(0x05060a),0,0,.051);
/* houses */
const house=(col,roof)=>{const g=L.G();box(g,4.2,4.0,.3,col,0,2.0,0,.03);box(g,4.6,.45,1.0,roof,0,4.2,.2,.05);box(g,4.6,.18,.5,0xffffff,0,.09,.2,.02);
 box(g,1.5,2.7,.34,0xffffff,-.8,1.35,0,.02);box(g,1.24,2.48,.4,0xd1454f,-.8,1.24,0,.03);sph(g,.075,0xffd34d,-.34,1.25,.22);
 box(g,1.35,1.25,.34,0xffffff,1.1,2.25,0,.02);box(g,1.1,1.0,.4,0x9fdcff,1.1,2.25,0,.01);
 const rb=grp(g);box(rb,.5,.2,.12,0x1f6bff,-.8,2.15,.27,.02);box(rb,.16,.7,.12,0x1f6bff,-.95,1.85,.28,.02);box(rb,.16,.7,.12,0x1f6bff,-.65,1.85,.28,.02);return{g,rb}};
const HC=[[0xffe3b8,0xc0567a],[0xbfe6ff,0x3a5ca8],[0xffd0d8,0x4d7c4f],[0xfff1a8,0xd07a2a],[0xd8f2c8,0x7a4bb0],[0xffd6b0,0x3a8a8a]];
const HS=HC.map(([a,b])=>house(a,b));
const path=L.G();box(path,80,.04,3.2,0xdad3c4,0,.02,1.9,.01);
const street=(n,rb=1,ox=0)=>{L.indoor();L.lawn.visible=path.visible=true;for(let i=0;i<n;i++){const h=HS[i];h.g.visible=true;h.g.position.set(-9+ox+i*5,0,-1.5);h.rb.visible=!!rb}};
/* night build */
const frame=L.G();{const w=0xb0753b;for(const x of[-2,2])for(const z of[-1.5,1.5])box(frame,.22,3.6,.22,w,x,1.8,z,.02);for(const z of[-1.5,1.5])box(frame,4.3,.22,.22,w,0,3.6,z,.02);for(const x of[-2,2])box(frame,.22,.22,3.2,w,x,3.6,0,.02);for(let i=0;i<4;i++)box(frame,4.1,.3,.12,0xd9a066,0,.4+i*.42,-1.5,.02);
 const r=shape(frame,new T.ConeGeometry(3.4,1.6,4),0xc0567a,0,4.5,0);r.rotation.y=PI/4}
const plank=L.G();box(plank,2.2,.16,.4,0xd9a066,0,0,0,.02);
const dark=(k=.34)=>{L.indoor();L.lawn.visible=true;path.visible=true;L.night(k,0x0c1230);L.lamp.position.set(0,4,3);L.lamp.intensity=16};
const crowd=['a','b','c','d','e','mail','teacher','mayor'];
const room=(k=.9)=>{L.indoor();bed.visible=true;L.dim(k)};
const showCal=(x=.9,y=2.85,s=1)=>{cal.visible=true;cal.position.set(x,y,-3.2);cal.scale.setScalar(s);strike.visible=true;strike.position.set(x,y+.3*s,-3.12);strike.scale.setScalar(s);strike.visible=false};
const holdCam=(x,s=.9)=>{scr.visible=true;scrOff.visible=false;scr.position.set(x,1.12,.85);scr.rotation.set(-.12,0,sn(X.GT*1.7)*.02);scr.scale.setScalar(s)};
return{
g_rule(q,U,D){room(.85);showCal(.8,2.8,1.15);put(K,-.55,.3,{s:.9,ry:.25,f:U>1?'ask':'flat',p:'shrug',look:1});const c=sm(U/D);cam(lp(.2,.1,c),2.1,lp(6.6,5.9,c),.1,1.9,-.8);light(0,0,6)},
g_cal(q,U,D){extras(2);[[P.a,-1.6,-.4,'shrug'],[P.b,0,.2,'chin'],[P.c,1.6,-.4,'shrug']].forEach(([p,x,z,ps],i)=>put(p,x,z,{f:'ask',p:ps,ry:-x*.15,tilt:sn(U*2+i)*.06}));say('WHAT DAY?',0,3.0,.4,.5,.75,D-.2);const c=sm(U/D);cam(0,2.2,lp(7.2,6.4,c),0,1.8,0);light(0,0,7)},
g_hands(q,U,D){extras(2);[[P.d,-1.5,-.3],[K,0,.4],[P.e,1.5,-.3]].forEach(([p,x,z],i)=>put(p,x,z,{s:p===K?.9:1,f:'worry',p:'plead',hy:sn(U*6+i)*.1}));say('OW',-1.5,3.0,-.2,.6,.8,1.8);say('OW',1.5,3.0,-.2,1.4,.8,2.6);const c=sm(U/D);cam(0,2.1,lp(6.8,6.0,c),0,1.6,0);light(0,0,7)},
g_ribbon(q,U,D){street(3);put(K,-6.0,2.3,{s:.9,ry:.5,f:'ask',p:'point'});const c=sm(U/D);cam(lp(-5.5,-5.3,c),2.2,lp(7.4,6.6,c),lp(-5.6,-5.4,c),1.7,-1.4);light(-4,0,6)},
g_house(q,U,D){street(5);HS[4].rb.visible=true;const w=sm(U/(D-1));put(K,lp(1,6.5,w),2.2,{s:.9,ry:U<D-1?PI/2-.3:-.4,walk:U<D-1?6:0,f:U<D-1?'ask':'shock',p:U<D-1?'idle':'point'});const c=sm(U/D);cam(lp(1,6.2,c),lp(2.6,3.0,c),lp(9,9.5,c),lp(2,9,c),2.0,-1.5,52);light(0,0,12)},
g_cam(q,U,D){room(.85);camr.visible=true;camr.position.set(-2.4,2.56,-2.85);put(K,-.6,.2,{s:.9,ry:-.3,f:'smug',p:'point',look:0});const c=sm(U/D);cam(lp(-.4,-1.2,c),2.3,lp(6.0,5.0,c),lp(-1,-1.6,c),2.0,-1.2);light(0,0,6)},
g_next(q,U,D){room(.9);showCal(.8,2.8,1.15);put(K,-.55,.3,{s:.9,ry:.25,f:U>1.2?'shock':'flat',p:U>1.2?'gasp':'idle',react:1.2});const c=sm(U/D);cam(0,2.1,lp(6.0,5.4,c),0,1.9,-.8);light(0,0,6)},
g_video(q,U,D){room(.55);holdCam(0);put(K,0,0,{s:.9,f:U>1?'shock':'ask',p:'plead'});L.lamp.position.set(0,1.4,1.6);L.lamp.intensity=6;const c=sm(U/D);cam(0,1.9,lp(4.6,3.8,c),0,1.4,0);light(0,0,5)},
g_build(q,U,D){dark();frame.visible=true;frame.position.set(0,0,-2.5);plank.visible=true;plank.position.set(-1.2,2.6+sn(U*2)*.1,.4);crowd.forEach((k,i)=>{const a=i/crowd.length*PI*2;put(P[k],Math.cos(a)*3.6,-2.5+sn(a)*2.6+1.2,{f:'flat',p:i%2?'up':'idle',ry:-a-PI/2,jump:i%3?0:Math.abs(sn(X.GT*5+i))*.15})});const c=sm(U/D);cam(lp(-2,2,c),lp(5,6,c),lp(10,9,c),0,1.8,-2.5,54);light(0,-2,10)},
g_family(q,U,D){dark(.38);frame.visible=true;frame.position.set(0,0,-3.5);put(P.dad,-1.2,.2,{f:'worry',p:'idle',ry:.2});put(P.gran,.0,.5,{s:.0001});P.gran.visible=false;put(P.x1,.2,.6,{s:.72,f:'worry',p:'idle'});put(P.x2,1.3,.3,{s:.72,f:'worry',p:'plead',ry:-.2});const c=sm(U/D);cam(0,2.1,lp(6.6,6.0,c),0,1.6,-.5);light(0,0,6)},
g_vote(q,U,D){dark(.38);put(P.gran,0,.6,{f:'ask',p:'plead',talk:U<D-.6});crowd.slice(0,6).forEach((k,i)=>put(P[k],(i-2.5)*1.2,-2.2-(i%2)*.6,{f:'flat',p:'idle'}));say('SHOULD THEY KNOW?',0,3.1,.8,1.2,.62,D-.1);const c=sm(U/D);cam(0,2.3,lp(6.2,5.4,c),0,1.9,-.5);light(0,0,7)},
g_no(q,U,D){dark(.38);crowd.forEach((k,i)=>put(P[k],(i-3.5)*1.0,-1.0-(i%2)*.8,{f:'flat',p:U>D*.5?'up':'cross',tilt:U<D*.5?sn(X.GT*7+i)*.12:0}));say('NO.',0,3.4,0,.3,.95,1.6);const c=sm(U/D);cam(0,2.6,lp(8.2,7.4,c),0,1.8,-1);light(0,-1,8)},
g_me(q,U,D){dark(.4);put(K,0,.6,{s:.9,f:'flat',p:'up'});put(P.a,-1.3,-.6,{f:'flat',p:'up'});put(P.b,1.3,-.6,{f:'flat',p:'up'});say('NO.',0,2.7,.8,.4,.9,1.6);const c=sm(U/D);cam(0,1.9,lp(4.6,3.9,c),0,1.5,0);light(0,0,5)},
g_keep(q,U,D){room(.45);holdCam(0);put(K,0,0,{s:.9,f:'worry',p:'plead',nod:.15});L.lamp.position.set(0,1.4,1.6);L.lamp.intensity=6;const c=sm(U/D);cam(lp(.4,0,c),1.9,lp(4.6,4.2,c),0,1.4,0);light(0,0,5)},
g_lose(q,U,D){room(.45);holdCam(0);put(K,0,0,{s:.9,f:'worry',p:'plead',nod:.25,hy:sn(U*1.5)*.15});L.lamp.position.set(0,1.4,1.6);L.lamp.intensity=6;const c=sm(U/D);cam(0,1.85,lp(4.2,3.7,c),0,1.45,0);light(0,0,5)},
g_del(q,U,D){room(.45);holdCam(0);const off=U>D-.9;scrOff.visible=off;put(K,0,0,{s:.9,f:off?'flat':'worry',p:'plead',nod:.2});L.lamp.position.set(0,1.4,1.6);L.lamp.intensity=off?2:6;const c=sm(U/D);cam(0,1.9,lp(4.4,4.0,c),0,1.4,0);light(0,0,5)},
g_x_end(q,U,D){street(6,1,5);put(K,-3.6,1.6,{s:.9,f:U>2.4?'happy':'ask',p:U>2.4?'idle':'chin'});put(P.dad,-2.1,1.2,{f:'happy',p:'wave'});const c=sm((U-.3)/(D-1.2));cam(lp(-3.6,-6,c),lp(2.0,5.5,c),lp(5.0,12,c),lp(-3.7,-.5,c),lp(1.8,1.6,c),lp(0,-1.5,c),lp(50,58,c));light(lp(-4,5,c),0,lp(6,22,c))},
}}
