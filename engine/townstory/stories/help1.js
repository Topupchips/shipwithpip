/* In this town, nobody is allowed to ask for help. Dad is the secret helper; nobody helps him. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,put,cam,light,say,sm,lp,sn}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
L.add('dad',{skin:0xffcb9c,shirt:0xff9a4d,pants:0x3b5ba8,hair:0x4a2f20});const D_=P.dad;
const CB=[0xc98a4e,0xd9a066,0xb97a40];
const crate=(g,y,i)=>{box(g,1.0,.48,.8,CB[i%3],sn(i*1.7)*.06,y+.24,0,.03);box(g,.16,.5,.82,0xe8d6a8,sn(i*1.7)*.06,y+.24,0,.01)};
const mk=n=>{const g=L.G();for(let i=0;i<n;i++)crate(g,i*.5,i);return g};
const st6=mk(6),st8=mk(8),half1=mk(4),half2=mk(4),one=mk(1),one2=mk(1);
const piano=L.G();box(piano,1.8,1.1,.8,0x25222f,0,.55,0,.05);box(piano,1.7,.12,.3,0xffffff,0,.95,.5,.02);for(let i=0;i<8;i++)box(piano,.08,.13,.18,0x25222f,-.7+i*.2,1.0,.55,.01);for(const s of[-1,1])box(piano,.12,.5,.12,0x25222f,s*.75,-.2,.25);
const pz=L.G();box(pz,1.0,.14,1.0,0xf4f7ff,0,.07,0,.02);box(pz,.5,.02,.5,0xe8483c,0,.15,.25,.01);
const pz2=L.G();box(pz2,1.0,.14,1.0,0xf4f7ff,0,.07,0,.02);box(pz2,.5,.02,.5,0xe8483c,0,.15,.25,.01);
const mess=L.G();cyl(mess,.55,.55,.05,0xffc04d,0,.03,0);for(let i=0;i<5;i++)cyl(mess,.08,.08,.06,0xe8483c,Math.cos(i*1.3)*.3,.05,sn(i*1.3)*.3);
const sgn=L.G();box(sgn,.14,2.4,.14,0xffffff,0,1.2,0);{const s=L.sign('NO ASKING|FOR HELP',1.9,1.0,'#ea3a30','#ffffff',sgn,110);s.position.y=2.75}
const bush=L.G();box(bush,1.7,1.0,1,0x46b455,0,.5,0,.3);box(bush,1.1,.8,.9,0x5fca68,.1,1.0,0,.3);
const bench=L.G();box(bench,2.4,.14,.8,0x8a5432,0,.62,0,.04);box(bench,2.4,.6,.12,0x8a5432,0,1.05,-.38,.04);for(const s of[-1,1])box(bench,.12,.62,.6,0x6b4020,s*1.05,.31,0);
const sit=(p,x,z,o)=>{put(p,x,z+.05,{...o,y:.02});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const at=(g,x,y,z,ry=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s)};
const wob=(g,U,a=.04)=>{g.rotation.z=sn(U*3)*a};
const dusk=k=>{L.night(k,0x6a4a8a);L.lamp.intensity=0};
L.follow('x_end');
return{
p_rule(q,U,D){at(sgn,-1.45,0,-.9);put(P.e,.5,0,{f:'worry',p:'up',hy:sn(U*2)*.1});at(st6,.5,2.55,0);wob(st6,U,.05);
 put(P.a,1.9,-1.4,{s:.9,f:'flat',p:'cross',ry:-.3});
 cam(lp(.2,0,sm(U/D)),2.6,lp(8.4,7.8,sm(U/D)),0,2.4,0);light(0,0,8)},
p_drop(q,U,D){const t=D-1.4,k=Math.min(1,Math.max(0,(U-t)/.35));put(P.e,.1,0,{f:U>t?'smug':'worry',p:U>t?'hips':'up',ry:U>t?.6:0});
 if(U<t){at(one,.1,2.55,0)}else{at(one,lp(.1,1.2,k),lp(2.55,0,k*k),.5);one.rotation.z=k*.4}
 cam(0,2.2,lp(7.0,6.4,sm(U/D)),.3,1.8,0);light(0,0,7)},
p_mail(q,U,D){const k=sm(U/D);put(P.mail,-.8,.2,{f:'happy',p:'wave',ry:.3});put(D_,lp(.6,2.6,k),lp(-.6,-3.6,k),{f:'flat',p:'up',ry:PI-.5,walk:9});at(one,lp(.6,2.6,k),2.55,lp(-.6,-3.6,k),.5);
 cam(lp(-.2,.2,k),2.2,lp(7.2,6.8,k),.4,1.8,-1);light(0,-1,8)},
p_mayor(q,U,D){const k=sm(U/D);at(mess,-.3,0,.9);put(Y,-.5,.1,{f:U>1.2?'joy':'worry',p:U>1.2?'plead':'idle',ry:.3});if(U>1.2)at(pz2,-.5,1.3,.6);
 put(D_,lp(.9,2.6,k),lp(-.6,-3.4,k),{f:'flat',p:'idle',ry:PI-.6,walk:9});
 cam(lp(.2,0,k),2.2,lp(7.0,6.6,k),.3,1.6,-.6);light(0,-1,8)},
p_piano(q,U,D){const k=sm(U/D);put(P.teacher,-1.1,.4,{f:'joy',p:'wave',ry:.3});put(D_,lp(.8,1.8,k),lp(-.8,-4.8,k),{f:'flat',p:'up',ry:PI,walk:8});at(piano,lp(.8,1.8,k),2.6,lp(-.8,-4.8,k),PI);wob(piano,U,.06);
 cam(lp(-.3,.2,k),2.4,lp(7.4,7.0,k),.4,2.0,-1.5);light(0,-1,9)},
p_dad(q,U,D){const k=sm(U/D);put(D_,0,lp(-.6,.3,k),{f:'grump',p:'up',walk:7});at(st8,0,2.55,lp(-.6,.3,k));wob(st8,U,.035);
 cam(0,3.1,lp(10.4,9.8,k),0,3.3,0);light(0,0,8)},
p_tired(q,U,D){const k=sm(U/D);dusk(.6);put(D_,0,lp(-2.5,-.2,k),{f:'flat',p:'idle',walk:5,hy:-.35,nod:-.3});
 cam(0,2.0,lp(6.8,6.2,k),0,1.7,-1);light(0,-1,8)},
p_follow(q,U,D){const k=sm(U/D);at(bush,-.4,0,1.3);put(K,-.5,.7,{s:.85,f:'smug',p:'idle',y:.1,hy:sn(U*1.5)*.3});
 put(D_,lp(.9,1.5,k),lp(-3.0,-5.5,k),{f:'flat',p:'idle',ry:PI-.2,walk:7});
 cam(lp(-.4,0,k),2.1,lp(6.8,6.2,k),.3,1.7,-1);light(0,-1,8)},
p_three(q,U,D){const k=sm(U/D);at(bush,-1.1,0,1.4);put(K,-1.15,.8,{s:.85,f:U>1.3?'shock':'ask',p:U>1.3?'gasp':'idle',y:.1});
 put(D_,1.0,-1.6,{f:'flat',p:'up',walk:6,ry:-.3});
 const b=U>.15,p=U>.75,n=U>1.35;if(b)at(one,1.0,n?3.75:(p?2.69:2.55),-1.6,-.3,b?Math.min(1,(U-.15)*5):1);if(p)at(pz,1.0,n?3.6:2.55,-1.6,-.3,Math.min(1,(U-.75)*5));if(n)at(piano,1.0,2.6,-1.6,PI-.3,Math.min(1,(U-1.35)*5));
 cam(lp(-.2,0,k),2.8,lp(8.6,8.0,k),0,2.4,-.6);light(0,-1,8)},
p_him(q,U,D){const k=sm(U/D);put(D_,0,-.4,{f:'flat',p:'up',nod:-.1});at(piano,0,2.6,-.4,PI);
 cam(0,lp(2.4,2.2,k),lp(6.2,5.4,k),0,2.4,-.4);light(0,0,6)},
p_none(q,U,D){const k=sm(U/D);L.night(.45);L.lamp.position.set(0,4,1);L.lamp.intensity=26;at(bench,0,0,-1);sit(D_,.2,-.95,{f:'flat',p:'idle',nod:-.25});
 at(one2,-.8,.69,-.95);at(pz2,-.8,1.17,-.95);
 cam(0,2.1,lp(6.4,5.8,k),0,1.5,-1);light(0,-1,6)},
p_me(q,U,D){const k=sm(U/D);dusk(.75);put(K,lp(-2.6,-.75,k),.4,{s:.85,f:'happy',p:'idle',ry:.9*(1-k)+.3,walk:U<D*.9?8:0});
 put(D_,.6,-.3,{f:'shock',p:'up',ry:-.3});at(st8,.6,2.55,-.3,-.3);wob(st8,U,.03);
 cam(0,2.8,lp(8.6,8.0,k),0,2.4,-.2);light(0,0,8)},
x_end(q,U,D){const k=sm(U/D);dusk(.85);const z=lp(-1.2,.2,k);put(D_,.75,z,{f:'joy',p:'up',walk:7});at(half1,.75,2.55,z);wob(half1,U,.02);
 put(K,-.75,z+.1,{s:.85,f:'joy',p:'up',walk:9});at(half2,-.75,2.2,z+.1,0,.8);wob(half2,U+1,.03);
 cam(0,2.6,lp(8.6,8.0,k),0,2.3,0);light(0,0,8)},
}}
