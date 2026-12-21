/* In this town, you only get one hug a year. Dad gives his to a stranger, the kid saved his for dad. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
const W=0xeceef4;
L.add('gran',{skin:0xffcb9c,shirt:0x9a5be0,stripe:0xffc629,pants:0x5a5f74,hair:W,bun:1,sf:'gl'});
L.add('dad',{skin:0xffcb9c,shirt:0x4fa3a0,pants:0x434a64,hair:0x5a3a22,sf:'gl'});
L.add('man',{skin:0xe5aa7c,shirt:0x8a8f9c,pants:0x3b3f52,hair:0x6b6f7a});
/* sets */
const room=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);
const door=L.G();box(door,1.6,2.95,.08,0x9fdcff,0,1.47,0);box(door,1.6,.5,.09,0x86d860,0,.25,.01);for(const s of[-1,1])box(door,.16,3.15,.3,0xffffff,s*.88,1.57,0,.03);box(door,1.92,.18,.3,0xffffff,0,3.12,0,.03);
const leaf=grp(door);leaf.position.set(.8,0,.1);box(leaf,1.55,2.9,.12,0xd1454f,-.78,1.45,0,.04);sph(leaf,.08,0xffd34d,-1.35,1.4,.1);
const SG={};const sg=(t,x,y,z,k=1,w=2.4,h=.8,bg='#ffffff',fg='#3a2a5c',fs=96)=>{const g=SG[t+bg]??=L.sign(t,w,h,bg,fg,S,fs);g.visible=k>.01;g.position.set(x,y,z);g.scale.setScalar(Math.max(.01,k))};
const pod=L.G();box(pod,1.4,1.4,.8,0x8a5432,0,.7,0,.06);box(pod,1.55,.12,.95,0xb9774a,0,1.42,0,.03);
const bench=L.G();box(bench,2.4,.16,.8,0x8a5432,0,.62,0,.05);box(bench,2.4,.7,.12,0x8a5432,0,1.05,-.38,.04);for(const s of[-1,1])box(bench,.14,.62,.6,0x6b4020,s*1.05,.31,0);
const stop=L.G();cyl(stop,.07,.07,3.2,0x8a8f9c,0,1.6,0);
const sit=(p,x,z,o)=>{bench.visible=true;bench.position.set(x,0,z-.05);put(p,x,z+.05,{...o,y:.02});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const home=()=>{L.indoor();room.visible=true};
const gd=(o)=>{door.visible=true;door.position.set(1.3,0,-3.22);leaf.rotation.y=o==null?0:o};
const hug=(a,b,x,z,h,o={})=>{put(a,x-lp(1.4,.42*(o.sa||1),h),z,{ry:.75,f:'joy',p:'plead',walk:h<1?9:0,s:o.sa||1});put(b,x+lp(1.4,.42,h),z,{ry:-.75,f:'joy',p:'plead',walk:h<1?9:0,s:o.sb||1})};
L.follow('h_end',undefined,{y:1760});
return{
h_rule(q,U,D){const t=1.2,a=U>t,h=sm(U/t);
 hug(P.a,P.b,0,-.6,h);
 sg(a?'HUGS LEFT: 0':'HUGS LEFT: 1',0,4.3,-1.2,a?spring(U-t,15,8):1,3.0,.8,a?'#ea3a30':'#ffd928',a?'#ffffff':'#3a2a5c',84);
 cam(lp(.3,0,sm(U/D)),2.5,lp(7.4,6.8,sm(U/D)),0,2.2,-1);light(0,-1,8)},
h_jan(q,U,D){L.night(.5);L.lamp.position.set(0,5,1);L.lamp.intensity=30;
 const pr=[[P.a,P.b,-2.6,-1.2],[P.c,P.d,0,-.6],[P.e,P.x1,2.6,-1.2],[P.x2,P.x3,-1.3,-3.2],[P.teacher,P.mail,1.3,-3.2]];
 pr.forEach(([a,b,x,z],i)=>hug(a,b,x,z,sm((U-.2-i*.15)/.7)));
 sg('JANUARY 1',0,5.4,-4.2,1,3.0,.8,'#ffffff','#3a2a5c',96);
 cam(0,3.4,lp(10.6,9.8,sm(U/D)),0,2.2,-1.8);light(0,-1,12)},
h_wave(q,U,D){[[P.a,-3.2,-.8],[P.b,3.2,-.8],[P.c,-1.1,-2.6],[P.d,1.1,-2.6]].forEach(([p,x,z],i)=>put(p,x,z,{ry:-x*.12,f:'flat',p:'wave',hy:sn(U*3+i)*.15}));
 sg('FEBRUARY',0,4.6,-3.6,1,2.6,.8,'#ffffff','#3a2a5c',96);
 cam(lp(.3,0,sm(U/D)),3.0,lp(9.4,8.8,sm(U/D)),0,1.8,-1.5);light(0,-1,10)},
h_gran(q,U,D){home();const t=D-1.4,a=U>t;gd(a?1.4:0);
 put(P.gran,-.6,-.6,{ry:.35,f:a?'joy':'happy',p:'plead',talk:U<t-.3});
 if(a)put(P.mail,1.3,-2.6,{f:'shock',p:'gasp',react:t,hy:.2});
 cam(lp(.2,0,sm(U/D)),2.3,lp(7.2,6.6,sm(U/D)),.2,1.8,-1.2);light(0,-1,7)},
h_mayor(q,U,D){pod.visible=true;pod.position.set(0,0,-1.6);put(Y,0,-2.2,{f:'joy',p:'plead',talk:1});
 sg('VOTE FOR ME',0,4.6,-2.6,1,3.2,.8,'#ffd928','#3a2a5c',80);
 cam(lp(.4,.1,sm(U/D)),2.8,lp(7.2,6.6,sm(U/D)),0,2.1,-1.5);light(0,-1,8)},
h_lose(q,U,D){pod.visible=true;pod.position.set(0,0,-1.6);put(Y,0,-2.2,{f:'grump',p:'plead',tilt:.15});
 sg('VOTES: 1',0,4.6,-2.6,spring(U-.2,15,8),2.6,.8,'#ea3a30','#ffffff',96);
 cam(0,2.6,lp(6.6,6.2,sm(U/D)),0,2.2,-1.5);light(0,-1,8)},
h_dad(q,U,D){home();put(P.dad,0,-1.2,{f:'smug',p:'hips'});
 sg('DECEMBER',0,4.75,-3.25,1,2.2,.7,'#ffffff','#3a2a5c',96);
 sg('HUGS LEFT: 1',0,3.45,-1.3,spring(U-.6,15,8),2.0,.55,'#ffd928','#3a2a5c',80);
 cam(lp(.2,0,sm(U/D)),2.3,lp(6.4,5.8,sm(U/D)),0,2.1,-1.2);light(0,-1,6)},
h_door(q,U,D){home();gd(0);put(K,.2,-1.6,{s:.85,f:U>D*.6?'flat':'happy',p:'plead',hy:U>D*.6?0:sn(U*3)*.1});
 sg('DAY 1',-.9,4.0,-3.25,U<D*.5?1:0,1.5,.6,'#ffffff','#3a2a5c',96);sg('DAY 9',-.9,4.0,-3.25,U>=D*.5?1:0,1.5,.6,'#ffffff','#3a2a5c',96);
 cam(lp(.2,0,sm(U/D)),2.0,lp(6.2,5.6,sm(U/D)),0,1.6,-1.6);light(0,-1,6)},
h_bus(q,U,D){stop.visible=true;stop.position.set(-1.9,0,-1.6);sg('BUS',-1.9,3.4,-1.5,1,1.1,.6,'#3487ea','#ffffff',110);
 sit(P.man,.6,-1.4,{f:'worry',p:'chin',nod:.3,tilt:sn(U*1.5)*.05});
 put(P.dad,lp(2.7,2.0,sm(U/D)),.2,{ry:-.9,f:'worry',p:'idle',walk:U<D*.6?6:0});
 cam(lp(.8,1.0,sm(U/D)),2.4,lp(7.8,7.2,sm(U/D)),1.0,1.6,-1);light(0,-1,8)},
h_gave(q,U,D){stop.visible=true;stop.position.set(-2.6,0,-1.6);sg('BUS',-2.6,3.4,-1.5,1,1.1,.6,'#3487ea','#ffffff',110);
 const h=sm((U-.3)/1.0);hug(P.dad,P.man,0,-.6,h);
 sg('HUGS LEFT: 0',0,4.3,-1.2,U>D-1.0?spring(U-D+1.0,15,8):0,3.0,.8,'#ea3a30','#ffffff',84);
 cam(lp(.3,0,sm(U/D)),2.3,lp(6.8,6.0,sm(U/D)),0,2.0,-.6);light(0,-1,7)},
h_sorry(q,U,D){home();gd(0);put(P.dad,.7,-1.4,{ry:-.4,f:'worry',p:'shrug',talk:U>.6&&U<D-.6});put(K,-.9,-.6,{s:.85,ry:.5,f:'flat',p:'idle'});
 cam(lp(.2,0,sm(U/D)),2.2,lp(6.6,6.0,sm(U/D)),0,1.7,-1);light(0,-1,6)},
h_mine(q,U,D){home();const h=sm((U-.8)/1.1);hug(K,P.dad,0,-1.0,h,{sa:.85});
 sg('HUGS LEFT: 1',0,4.4,-3.25,U<D-1.0?1:0,2.4,.65,'#ffd928','#3a2a5c',80);sg('HUGS LEFT: 0',0,4.4,-3.25,U>=D-1.0?spring(U-D+1.0,15,8):0,2.4,.65,'#ea3a30','#ffffff',80);
 cam(lp(.3,0,sm(U/D)),2.1,lp(6.4,5.6,sm(U/D)),0,1.7,-1);light(0,-1,6)},
h_end(q,U,D){home();put(K,-.8,-1.2,{s:.85,ry:.35,f:'joy',p:'wave',hy:sn(U*6)*.2});put(P.dad,.8,-1.2,{ry:-.35,f:'joy',p:'wave',hy:sn(U*6+1)*.2});
 sg('WAVES: 412',0,4.5,-3.25,1,2.4,.65,'#ffffff','#3a2a5c',80);
 cam(0,2.2,lp(6.8,6.2,sm(U/D)),0,1.7,-1.2);light(0,-1,7)},
}}
