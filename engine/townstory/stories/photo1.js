/* In this town, you only get one photo in your whole life. Mom is not in the family photo because she took it. The kid uses theirs on her. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
const W=0xeceef4;
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
L.add('dad',{skin:0xffcb9c,shirt:0x4fa3a0,pants:0x434a64,hair:0x5a3a22,sf:'gl'});
L.add('sis',{skin:0xffcb9c,shirt:0xffc629,pants:0x3487ea,hair:0x5a3a22,long:1});
L.add('gran',{skin:0xe5aa7c,shirt:0x9a5be0,stripe:0xffc629,pants:0x5a5f74,hair:W,bun:1,sf:'gl'});
/* sets */
const room=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);
const SG={};const sg=(t,x,y,z,k=1,w=2.6,h=.8,bg='#ffd928',fg='#3a2a5c',fs=84)=>{const g=SG[t+bg]??=L.sign(t,w,h,bg,fg,S,fs);g.visible=k>.01;g.position.set(x,y,z);g.scale.setScalar(Math.max(.01,k))};
/* cameras: body, lens, flash bulb that bursts */
const mkCam=()=>{const g=L.G();box(g,.72,.46,.3,0x25222f,0,0,0,.06);const l=cyl(g,.15,.17,.22,0x4a5068,0,0,.2);l.rotation.x=PI/2;const gl=cyl(g,.1,.1,.03,0x9fdcff,0,0,.31);gl.rotation.x=PI/2;box(g,.18,.1,.05,0xffffff,-.2,.17,.15,.02);const f=sph(g,.12,0xffffff,.22,.32,.1);f.material=L.glow(0xfff6c8);g.u={f};return g};
const cams=[0,1,2,3,4].map(mkCam);
const camAt=(i,x,y,z,o={})=>{const g=cams[i];g.visible=true;g.position.set(x,y,z);g.rotation.set(0,o.ry||0,0);g.scale.setScalar(o.s||1);const b=o.flash==null?-1:o.flash;g.u.f.scale.setScalar(b>0&&b<.5?1+b*14:1);g.u.f.visible=!(b>.5)};
/* framed photos with tiny people inside */
const mini=(g,x,c,hair,s=1,t=0)=>{const m=grp(g);m.position.set(x,-.12*s,.06);m.rotation.z=t;box(m,.22*s,.3*s,.04,c,0,0,0,.02);sph(m,.12*s,0xffcb9c,0,.27*s,.01);box(m,.24*s,.08*s,.05,hair,0,.37*s,.01,.02);return m};
const frame=(w,h,bg)=>{const g=L.G();box(g,w+.2,h+.2,.08,0xb9774a,0,0,0,.03);box(g,w,h,.09,bg,0,0,.01,.01);return g};
const famF=frame(1.6,1.15,0xbfe6ff);mini(famF,-.45,0x4fa3a0,0x5a3a22,1.15,.25);mini(famF,0,0xffc629,0x5a3a22,.95,-.2);mini(famF,.42,0x3487ea,0x2a1f1c,.9,.3);
const momF=frame(1.6,1.15,0xffe2f0);mini(momF,0,0xff7fb5,0x9a4f22,1.25,.12);
const granF=frame(1.3,.95,0xf4e2c4);mini(granF,0,0x9a5be0,0x7a3420,1.1,0);
const clsF=frame(1.3,.95,0xd9f2d0);[-.4,0,.4].forEach((x,i)=>mini(clsF,x,[0xe8483c,0x4fc255,0xffc629][i],0x2a1f1c,.8,0));
const showF=(g,x,y,z,k=1,ry=0)=>{g.visible=k>.01;g.position.set(x,y,z);g.scale.setScalar(Math.max(.01,k));g.rotation.y=ry};
const desk=L.G();box(desk,1.2,.12,.8,0xb9774a,0,.8,0,.03);for(const s of[-1,1])for(const z of[-1,1])box(desk,.1,.8,.1,0x8a5432,s*.5,.4,z*.32);
const desks=[0,1,2].map(()=>{const g=L.G();box(g,1.1,.1,.7,0xb9774a,0,.7,0,.03);for(const s of[-1,1])box(g,.1,.7,.6,0x8a5432,s*.45,.35,0);return g});
const bench=L.G();box(bench,2.4,.16,.8,0x8a5432,0,.62,0,.05);box(bench,2.4,.7,.12,0x8a5432,0,1.05,-.38,.04);for(const s of[-1,1])box(bench,.14,.62,.6,0x6b4020,s*1.05,.31,0);
const web=L.G();for(let i=0;i<5;i++){const m=box(web,.03,1.3,.02,0xffffff,0,0,0);m.rotation.z=i*PI/5;m.material=L.glow(0xf2f2f2)}
const closet=L.G();box(closet,2.6,3.6,.3,0xf4f7ff,0,1.8,0,.04);box(closet,2.3,3.3,.32,0x6b4a35,0,1.8,.02,.02);box(closet,2.2,.08,.6,0xd8c2a0,0,2.6,.2,.02);const shoeBox=box(closet,.9,.5,.6,0xe8483c,-.4,2.95,.25,.04);
const sit=(p,x,z,o)=>{bench.visible=true;bench.position.set(x,0,z-.05);put(p,x,z+.05,{...o,y:.02});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const home=()=>{L.indoor();room.visible=true};
/* hold a camera up to the face: arms forward, camera in front of the head */
const shoot=(p,i,x,z,s,o={})=>{const ry=o.ry||0;p.u.RA.rotation.set(-1.45,0,.25);p.u.LA.rotation.set(-1.45,0,-.25);p.u.RA.e&&p.u.RA.e.rotation.set(0,0,0);p.u.LA.e&&p.u.LA.e.rotation.set(0,0,0);camAt(i,x+Math.sin(ry)*.75*s,(o.cy||1.3)*s,z+Math.cos(ry)*.75*s,{ry,s:s*1.05,flash:o.flash})};
L.follow('p_end',undefined,{y:1760});
return{
p_rule(q,U,D){const a=U>q,b=U-q;put(P.a,0,0,{s:.9,f:a?'joy':'worry',p:'idle'});shoot(P.a,0,0,0,.9,{flash:b});
 sg(a?'PHOTOS LEFT: 0':'PHOTOS LEFT: 1',0,3.75,-.4,a?spring(b,15,8):1,3.0,.8,a?'#ea3a30':'#ffd928',a?'#ffffff':'#3a2a5c');
 put(P.b,-1.8,-1.6,{f:a?'shock':'flat',p:a?'gasp':'idle',ry:.35,react:q});put(P.d,1.8,-1.8,{f:a?'shock':'happy',p:a?'gasp':'idle',ry:-.35,react:q});
 cam(lp(.4,0,sm(U/D)),2.4,lp(7.6,6.8,sm(U/D)),0,2.15,-.6);light(0,-1,7)},
p_best(q,U,D){[[P.b,-1.9,-.6],[P.c,0,0],[P.e,1.9,-.6]].forEach(([p,x,z],i)=>{put(p,x,z,{f:'worry',ry:-x*.12,hy:sn(U*1.8+i)*.35,p:'idle'});p.u.RA.rotation.set(-1.0,0,.6);p.u.LA.rotation.set(-1.0,0,-.6);camAt(i,x,1.25,z+.42,{s:.9})});
 sg('TODAY?',0,4.1,-1.2,1,2.0,.8,'#ffffff','#3a2a5c',84);cam(0,2.3,lp(8.4,7.8,sm(U/D)),0,2.0,-.5);light(0,-1,8)},
p_teach(q,U,D){L.indoor();room.visible=true;[[P.x1,-1.6],[P.x2,0],[P.x3,1.6]].forEach(([p,x],i)=>{desks[i].visible=true;desks[i].position.set(x,0,.9);put(p,x,1.4,{s:.68,ry:PI,f:'flat'})});
 const e=D-.5;put(P.teacher,.3,-1.6,{f:U>e?'joy':'smug',p:'idle'});shoot(P.teacher,0,.3,-1.6,1,{flash:U-e});sg('SHHH',-1.4,3.7,-2.6,1,1.6,.7,'#ffffff','#3a2a5c',80);
 cam(lp(.5,0,sm(U/D)),3.6,lp(7.6,7.0,sm(U/D)),0,1.8,-1);light(0,0,7)},
p_quiet(q,U,D){L.indoor();room.visible=true;const t=.55;[[P.x1,-1.6],[P.x2,0],[P.x3,1.6]].forEach(([p,x],i)=>{desks[i].visible=true;desks[i].position.set(x,0,.9);const g=U>t;put(p,x+(g?sn(U*7+i)*.2:0),1.4,{s:.68,ry:g?PI-sn(U*5+i)*.8:PI,f:g?'joy':'flat',p:g?'up':'idle',jump:g?ab(sn(U*9+i*1.7))*.35:0})});
 put(P.teacher,.3,-1.6,{f:U>t?'grump':'smug',p:U>t?'cross':'idle'});showF(clsF,-1.5,3.3,-3.2,1);cam(0,3.6,lp(7.4,7.0,sm(U/D)),0,1.8,-1);light(0,0,7)},
p_gran(q,U,D){const t=1.6;sit(P.gran,-.9,-.2,{f:'joy',ry:.35,talk:U<D-.8});showF(granF,.2,1.45,.4,spring(U-.3,12,8)*.95,.35);P.gran.u.LA.rotation.set(-1.2,0,-.3);
 put(P.mail,1.3,.3,{f:U>t?'flat':'happy',ry:-.5,p:'idle',p2:'hips',k2:(U-t)*3});const n=Math.min(9,Math.floor(U*2.4));sg(n+' TIMES TODAY',.7,3.7,.1,U>t?1:.01,2.3,.6,'#ffffff','#3a2a5c',70);
 cam(lp(.3,0,sm(U/D)),2.1,lp(6.8,6.2,sm(U/D)),.1,1.75,0);light(0,0,6)},
p_mayor(q,U,D){sit(Y,0,-.2,{f:'flat',ry:0,hy:sn(U*.9)*.3});camAt(0,.55,1.05,.45,{s:.85});web.visible=true;web.position.set(.55,1.25,.62);web.scale.setScalar(.35);
 const n=U<1.2?'DAY 9,000':U<2.2?'DAY 9,001':'DAY 9,002';sg(n,0,4.1,-.6,1,2.4,.8,'#ffffff','#3a2a5c',90);cam(lp(-.3,0,sm(U/D)),2.1,lp(6.4,5.8,sm(U/D)),0,1.85,0);light(0,0,6)},
p_wall(q,U,D){home();showF(famF,0,3.0,-3.25,1.6);const k=sm((U-1.3)*2);put(K,-.95,-.4,{s:.85,ry:lp(.2,-.5,k),f:'happy',p:k>.5?'point':'idle'});
 cam(lp(.2,0,sm(U/D)),2.6,lp(6.4,5.6,sm(U/D)),0,2.6,-2);light(0,-1,6)},
p_mom(q,U,D){home();showF(famF,1.1,3.2,-3.25,1.2);put(P.mom,-.6,-.6,{f:'happy',p:U>2?'shrug':'idle',ry:.25});put(K,1.1,.4,{s:.85,ry:-.7,f:'worry',look:1});
 cam(lp(.3,0,sm(U/D)),2.3,lp(6.6,6.0,sm(U/D)),.2,2.1,-1);light(0,0,6)},
p_found(q,U,D){home();closet.visible=true;closet.position.set(0,0,-2.6);const t=D-1.6,a=U>t;put(K,-.2,-.3,{s:.85,ry:0,f:a?'shock':'ask',p:a?'gasp':'idle',react:t});camAt(1,.35,1.55,.35,{s:.95});
 sg('PHOTOS LEFT: 0',0,3.7,-.4,a?spring(U-t,15,8):.01,2.4,.65,'#ea3a30','#ffffff',70);cam(lp(.2,0,sm(U/D)),2.2,lp(5.8,5.2,sm(U/D)),0,2.1,-.5);light(0,-1,6)},
p_held(q,U,D){const k=sm(U/D);L.lawn.visible=true;L.indoor();L.lawn.visible=true;put(P.dad,-1.1,-2.2,{f:'joy',p:'up',s:1});put(P.sis,0,-2.0,{f:'joy',p:'wave',s:.85});put(K,1.0,-2.1,{s:.75,f:'joy',p:'up'});
 put(P.mom,-2.0,.9,{ry:PI-.6,f:'joy'});shoot(P.mom,0,-2.0,.9,1,{ry:PI-.6,flash:U-(D-1.2)});
 cam(lp(1.8,1.2,k),3.0,lp(7.4,6.8,k),-.5,1.7,-.8);light(0,-1,8)},
p_day(q,U,D){L.indoor();L.lawn.visible=true;const t=1.1,f=sm((U-t)*2.2);[[P.dad,-1.2,-.3,1],[P.sis,0,-.1,.85],[K,1.1,-.2,.75]].forEach(([p,x,z,s],i)=>{const d=i==1?-1:1;put(p,x+d*f*.2,z,{s,f:'joy',p:'up',tilt:d*f*(.5+i*.1),y:-f*.15,nod:sn(U*9+i)*.12})});
 put(P.mom,2.3,1.0,{ry:-.6,f:'joy',p:'idle',nod:sn(U*8)*.1});shoot(P.mom,0,2.3,1.0,1,{ry:-.9});
 cam(lp(.4,0,sm(U/D)),2.2,lp(7.2,6.6,sm(U/D)),0,1.6,0);light(0,0,8)},
p_mine(q,U,D){home();const t=D-.75;put(K,1.0,.6,{s:.85,ry:-.55,f:'smug'});shoot(K,1,1.0,.6,.85,{ry:-.55,flash:U-t});put(P.mom,-.9,-.5,{f:U>t?'joy':'happy',p:U>t+.1?'up':'idle',ry:.4,jump:U>t+.1?ab(sn(U*8))*.15:0});
 sg(U>t?'PHOTOS LEFT: 0':'PHOTOS LEFT: 1',.3,3.3,.2,U>t?spring(U-t,15,8)*.75:.75,2.6,.7,U>t?'#ea3a30':'#ffd928',U>t?'#ffffff':'#3a2a5c');
 cam(lp(.2,0,sm(U/D)),2.3,lp(6.6,6.0,sm(U/D)),0,2.0,0);light(0,0,6)},
p_end(q,U,D){home();showF(famF,-1.1,3.25,-3.25,1.1);showF(momF,1.1,3.25,-3.25,spring(U-.2,12,8)*1.1);put(P.mom,-.7,-1.2,{ry:.25,f:'joy',p:'idle',nod:sn(U*7)*.08});put(K,.7,-1.0,{s:.85,ry:-.3,f:'joy',p:U>1.5?'point':'idle'});
 cam(lp(.2,0,sm(U/D)),2.6,lp(7.0,6.6,sm(U/D)),0,2.5,-2);light(0,-1,6)},
}}
