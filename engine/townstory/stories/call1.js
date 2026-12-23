/* In this town, you can only call one person, ever. Nobody ever picked mom. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,put,cam,light,say,sm,lp,sn}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
const W=0xeceef4;
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
L.add('gp',{skin:0xffcb9c,shirt:0x4d7c4f,pants:0x6b4a35,hair:W,sf:'gl'});
const mkph=p=>{const g=grp(p.u.RA.e);g.position.set(0,-.36,.1);box(g,.14,.4,.1,0x25222f,0,0,0,.03);return g};
const PH={};['a','b','x1','x2','x3','mail','mom','gp'].forEach(k=>PH[k]=mkph(P[k]));PH.K=mkph(K);PH.Y=mkph(Y);
const SG={};const sg=(t,x,y,z,k=1,w=2.2,h=.7,bg='#ffffff',fg='#3a2a5c',fs=84)=>{const g=SG[t+bg]??=L.sign(t,w,h,bg,fg,S,fs);g.visible=k>.01;g.position.set(x,y,z);g.scale.setScalar(Math.max(.01,k))};
const room=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);
const chair=L.G();box(chair,1.1,.16,.9,0x8a5432,0,.62,0,.05);box(chair,1.1,1.3,.14,0x8a5432,0,1.2,-.45,.05);for(const s of[-1,1])for(const z of[-.35,.35])box(chair,.12,.62,.12,0x6b4020,s*.45,.31,z);
const sit=(p,x,z,o)=>{chair.visible=true;chair.position.set(x,0,z);put(p,x,z+.05,{...o,y:.02});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const bush=L.G();box(bush,1.7,1.0,1,0x46b455,0,.5,0,.3);box(bush,1.1,.8,.9,0x5fca68,.1,1.0,0,.3);
const win=L.G();box(win,2.2,1.8,.14,0xffffff,0,0,0,.03);box(win,1.95,1.55,.16,0x9fdcff,0,0,0,.01);box(win,.08,1.55,.18,0xffffff,0,0,0);
const piz=L.G();for(let i=0;i<7;i++){box(piz,1.0,.16,1.0,0xf4f7ff,sn(i*2.1)*.06,.08+i*.18,0,.02);box(piz,.5,.02,.5,0xe8483c,sn(i*2.1)*.06,.17+i*.18,.5,.01)}
const cake=L.G();cyl(cake,.55,.55,.5,0xffd3e8,0,.25,0);cyl(cake,.57,.57,.08,0xff7fb5,0,.5,0);for(let i=0;i<7;i++){const a=i/7*PI*2;cyl(cake,.03,.03,.25,0xffffff,Math.cos(a)*.35,.66,sn(a)*.35);const f=sph(cake,.05,0,Math.cos(a)*.35,.82,sn(a)*.35);f.material=L.glow(0xffd870)}
const tab=L.G();box(tab,1.4,.1,1,0x8a5432,0,1.0,0,.03);for(const s of[-1,1])box(tab,.1,1,.1,0x6b4020,s*.6,.5,0);
const clk=L.G();cyl(clk,.5,.5,.1,0xffffff,0,0,0).rotation.x=PI/2;box(clk,.05,.32,.04,0x25222f,0,.14,.07);{const h=box(clk,.05,.22,.04,0x25222f,-.05,-.087,.08);h.rotation.z=-PI/6}
L.onreset=()=>{Object.values(PH).forEach(g=>g.rotation.z=0)};
L.follow('x_end');
const home=()=>{L.indoor();room.visible=true};
return{
c_rule(q,U,D){put(P.a,-.95,0,{f:'happy',p:'ear',talk:1,ry:.2});put(P.b,.95,-.2,{f:'joy',p:'ear',ry:-.2,nod:.3});
 sg('CALLS: SAM',-.95,3.15,0,1,1.9,.6);sg('CALLS: GRAN',.95,3.15,-.2,1,1.9,.6);
 put(P.e,-1.6,-5,{f:'worry',p:'shrug'});
 cam(lp(.3,0,sm(U/D)),2.2,lp(7.0,6.2,sm(U/D)),0,1.9,0);light(0,0,7)},
c_pick(q,U,D){[['x1',-1.1],['x2',0],['x3',1.1]].forEach(([k,x],i)=>{const t=.5+i*.45;put(P[k],x,0,{s:.72,f:U>t?'joy':'happy',p:'up',jump:U>t&&U<t+.4?.15:0});sg('MOM',x,2.4,0,sm((U-t)*4),1.0,.55,'#ffd928','#3a2a5c',90)});
 cake.visible=true;cake.position.set(0,0,1.3);
 cam(0,2.1,lp(7.4,6.9,sm(U/D)),0,1.5,0);light(0,0,6)},
c_mayor(q,U,D){const t=D-1.3,k=sm((U-t)*3);piz.visible=true;piz.position.set(1.0,0,-.3);piz.scale.setScalar(1+k*.6);
 put(Y,-.6,0,{f:U>t?'smug':'happy',p:'ear',ry:.25,talk:U<t});sg('CALLS: PIZZA',-.6,3.6,0,1,2.0,.6);
 cam(lp(.2,0,sm(U/D)),2.3,lp(7.2,6.6,sm(U/D)),.2,1.9,0);light(0,0,7)},
c_mail(q,U,D){const t=D*.5;put(P.mail,0,0,{f:U>t?'grump':'happy',p:'ear',nod:U>t?0:.3});sg('CALLS: HIMSELF',0,3.2,0,1,2.2,.6);
 say('BEEP BEEP. BUSY.',1.0,1.9,.4,t,.8);
 cam(0,2.1,lp(6.2,5.6,sm(U/D)),0,1.8,0);light(0,0,6)},
c_gp(q,U,D){home();win.visible=true;win.position.set(-1.6,2.6,-3.2);clk.visible=true;clk.position.set(1.4,3.4,-3.25);
 const r=sn(U*40)*.08*(U>.4?1:0);sit(P.gp,0,-1,{f:'happy',p:'idle',tilt:r});PH.gp.rotation.z=r*3;
 say('RING RING!',-1.0,2.6,-.6,.4,.9);
 cam(lp(.2,0,sm(U/D)),2.1,lp(6.4,5.6,sm(U/D)),0,1.6,-1);light(0,-1,6)},
c_hide(q,U,D){bush.visible=true;bush.position.set(-.3,0,1.2);win.visible=true;win.position.set(1.2,1.9,-3.6);
 put(K,-.4,.6,{s:.85,f:'smug',p:'idle',look:1,y:.1,hy:sn(U*1.5)*.3});
 put(P.gp,1.2,-2.4,{f:'happy',p:'ear',talk:1});
 cam(lp(-.4,0,sm(U/D)),2.1,lp(6.6,6.0,sm(U/D)),.3,1.8,-.4);light(0,0,7)},
c_mom(q,U,D){home();const t=1.2;put(P.mom,0,-.8,{f:'joy',p:'ear',talk:1,ry:.1});sg('CALLS: DAD',0,3.25,-.8,sm((U-t)*4),1.9,.6);
 put(K,-1.25,.6,{s:.85,ry:.7,f:U>t?'shock':'ask',p:U>t?'gasp':'idle',react:t});
 cam(lp(.3,-.1,sm(U/D)),2.1,lp(6.6,6.0,sm(U/D)),-.3,1.8,-.4);light(0,-1,6)},
c_none(q,U,D){home();L.dim(.6);tab.visible=true;tab.position.set(.9,0,-.8);sit(P.mom,-.4,-1,{f:'flat',p:'idle',ry:.35,look:1});
 sg('NO CALLS FOR MOM',.1,3.5,-.6,sm((U-.4)*3),1.9,.5,'#1b1a2b','#ffd928',60);
 cam(0,2.1,lp(6.4,5.8,sm(U/D)),0,1.7,-1);light(0,-1,6)},
c_birth(q,U,D){cake.visible=true;cake.position.set(0,0,1.2);put(K,0,0,{s:.85,f:'worry',p:'chin'});
 put(P.x1,-1.4,-.4,{s:.72,ry:.4,f:'joy',p:'up',jump:ab(sn(U*7))*.12});put(P.x2,1.4,-.4,{s:.72,ry:-.4,f:'joy',p:'wave',jump:ab(sn(U*7+1))*.12});
 say('PICK ME!',-1.4,2.5,-.3,.9,.85);
 cam(0,2.0,lp(6.2,5.6,sm(U/D)),0,1.5,0);light(0,0,6)},
c_press(q,U,D){const t=.6;put(K,0,0,{s:.85,f:'joy',p:'ear',nod:.2});sg('CALLS: MOM',0,2.75,0,sm((U-t)*4),1.9,.6,'#ffd928','#3a2a5c');
 cam(0,1.9,lp(5.4,4.8,sm(U/D)),0,1.6,0);light(0,0,5)},
c_ring(q,U,D){home();clk.visible=true;clk.position.set(1.4,3.4,-3.25);const r=U>.3?sn(U*40)*.08:0;put(P.mom,0,-.8,{f:U>.6?'shock':'flat',p:'idle',tilt:r,react:.6});PH.mom.rotation.z=r*3;
 say('RING RING!',-.9,2.9,-.5,.3,.9);
 cam(0,2.1,lp(6.2,5.6,sm(U/D)),0,1.8,-.8);light(0,-1,6)},
x_end(q,U,D){home();clk.visible=true;clk.position.set(1.4,3.4,-3.25);const a=U>.5;put(P.mom,0,-.8,{f:'joy',p:a?'ear':'idle',talk:a&&U<D-1.6,nod:.2,jump:!a?ab(sn(U*9))*.1:0});
 say('HI SWEETIE!',-.9,2.9,-.5,.5,.85,D-1.6);
 cam(0,2.1,lp(6.0,5.4,sm(U/D)),0,1.8,-.8);light(0,-1,6)},
}}
