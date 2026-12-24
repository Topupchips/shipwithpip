/* In this town, a fake I am fine brings a rain cloud. Tess keeps Ben dry, and nobody keeps Tess dry. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
L.add('ben',{skin:0xe5aa7c,shirt:0x3487ea,pants:0x5a5f74,hair:0x4a2f22});
L.add('tess',{skin:0xffdbb8,shirt:0xff9a4d,pants:0x3b5ba8,hair:0xc9552f,long:1});
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
/* rain clouds: light or dark puffs, drops fall to the ground or stop at an umbrella */
const PUFF=[[0,0,0,.7],[-.62,-.12,0,.52],[.62,-.1,0,.56],[-.28,.28,.05,.56],[.32,.32,-.05,.5]];
const CL=[0,1,2,3].map(()=>{const g=L.G(),pf=grp(g),pd=grp(g);PUFF.forEach(([x,y,z,r])=>{sph(pf,r,0xf0f4fa,x,y,z);sph(pd,r,0x7d869c,x,y,z)});const dr=[...Array(26)].map(()=>box(g,.05,.28,.05,0x6fbcff,0,0,0,.02));return{g,pf,pd,dr}});
const cloud=(i,x,z,o={})=>{const{y=3.9,k=1,s=1,dark=0,stop=0}=o,c=CL[i],ss=Math.max(.01,k)*s;c.g.visible=true;c.g.position.set(x,y,z);c.pf.visible=!dark;c.pd.visible=!!dark;c.pf.scale.setScalar(ss);c.pd.scale.setScalar(ss);
 const top=-.3*ss,len=y-stop+top;c.dr.forEach((m,j)=>{const t=(X.GT*2.6+j*.383)%1;m.visible=k>.85&&len>.2;m.position.set(sn(j*2.7)*.62*s,top-t*len,Math.cos(j*1.9)*.42*s)})};
/* umbrellas */
const UM=[0xe8483c,0xffc629,0x3487ea].map(c=>{const g=L.G();shape(g,new T.ConeGeometry(1.05,.5,10,1),c,0,0,0);cyl(g,.035,.035,1.7,0x3a2a2a,0,-.85,0);box(g,.12,.12,.26,0x3a2a2a,0,-1.68,.08,.03);return g});
const um=(i,x,y,z,tilt=0)=>{UM[i].visible=true;UM[i].position.set(x,y,z);UM[i].rotation.set(0,0,tilt)};
/* puddles, dry spot, deep water, boat, bush, signs */
const PD=[0,1,2].map(()=>{const g=L.G();cyl(g,1,1,.04,0x5ab4f0,0,.03,0);return g});
const pud=(i,x,z,r=1)=>{PD[i].visible=true;PD[i].position.set(x,0,z);PD[i].scale.set(r,1,r*.8)};
const dry=L.G();cyl(dry,.62,.62,.05,0x86d860,0,.04,0);
const pool=L.G();cyl(pool,1.3,1.3,1.0,0x3f9fe8,0,.5,0);cyl(pool,1.32,1.32,.08,0x8fd4ff,0,1.0,0);
const lake=L.G();box(lake,60,.2,40,0x3f9fe8,0,.05,-10,0);
const boat=L.G();box(boat,2.6,.7,1.5,0xea3a30,0,.45,0,.15);box(boat,2.7,.12,1.6,0xffffff,0,.82,0,.05);
const bush=L.G();box(bush,1.7,1.0,1,0x46b455,0,.5,0,.3);box(bush,1.1,.8,.9,0x5fca68,.1,1.0,0,.3);
const SG={};const sg=(t,x,y,z,k=1,w=2.2,h=.7,bg='#ffffff',fg='#3a2a5c',fs=84)=>{const g=SG[t+bg]??=L.sign(t,w,h,bg,fg,S,fs);g.visible=k>.01;g.position.set(x,y,z);g.scale.setScalar(Math.max(.01,k))};
const pk=(U,q)=>q!=null&&U>q?spring(U-q,14,9):0;
/* Ben in front, Tess behind him holding the red umbrella over him */
const pair=(bx,z,U,o={})=>{const w=o.walk||0;put(P.ben,bx,z,{s:.85,ry:PI/2-.35,walk:w,f:'happy'});put(P.tess,bx-1.15,z,{s:.85,ry:o.try??PI/2-.35,walk:w,f:o.tf||'happy',p:'up',hy:.1});
 um(0,bx-.05,3.05,z,o.tilt??.38);cloud(0,bx-.1,z,{y:4.5,dark:1,stop:3.3})};
L.follow('x_end');
return{
f_rule(q,U,D){pud(0,0,0,.95);put(P.a,0,0,{f:'flat',p:'idle'});cloud(0,0,0,{y:3.75,dark:1});say('I AM FINE.',1.15,2.55,.4,0,.85);
 put(P.b,-1.9,-1.6,{f:'shock',p:'point',ry:.45});put(P.d,1.9,-1.9,{f:'worry',p:'gasp',ry:-.45});
 cam(lp(.3,0,sm(U/D)),2.4,lp(7.6,6.8,sm(U/D)),0,2.2,0);light(0,0,7)},
f_teach(q,U,D){const k=pk(U,q);put(P.teacher,0,0,{f:U>q?'flat':'worry',p:U>q?'idle':'shrug',talk:U>1.3&&U<q});say('I AM FINE!',1.1,2.6,.4,1.3,.85,q);
 if(k>0){cloud(0,0,0,{y:3.75,k,dark:1});if(U>q+.3)pud(0,0,0,lp(.2,.95,sm((U-q-.3)*2)))}
 cam(lp(-.3,0,sm(U/D)),2.3,lp(7.0,6.4,sm(U/D)),0,2.1,0);light(0,0,6)},
f_mail(q,U,D){pool.visible=true;pool.position.set(0,0,0);put(P.mail,0,0,{f:'flat',p:'idle',y:.45});cloud(0,0,0,{y:4.6,s:1.6,dark:1,stop:1.0});
 sg('I AM FINE x 9',1.25,1.75,.9,1,1.6,.5,'#1b1a2b','#ffd928',70);
 cam(lp(.6,.3,sm(U/D)),2.8,lp(10.4,9.8,sm(U/D)),.4,2.7,0);light(0,0,8)},
f_mayor(q,U,D){L.indoor();L.lawn.visible=lake.visible=boat.visible=true;const by=sn(U*2)*.06;boat.position.set(0,by,0);boat.rotation.z=sn(U*1.6)*.04;
 put(Y,0,0,{y:.55+by,f:'smug',p:'wave'});cloud(0,0,0,{y:4.6,s:1.3,dark:1,stop:.2});
 cam(lp(.4,0,sm(U/D)),2.8,lp(9.8,9.2,sm(U/D)),0,2.7,0);light(0,0,8)},
f_ben(q,U,D){put(P.ben,.75,0,{s:.85,f:'joy',p:'wave',ry:-.35,talk:U>.9&&U<2.4});say('I AM FINE!',1.2,2.45,.4,1.0,.85);put(K,-.85,.4,{s:.85,ry:.5,f:'happy'});
 cam(0,1.9,lp(6.2,5.6,sm(U/D)),0,1.6,0);light(0,0,6)},
f_dry(q,U,D){[[0,-1.1,.6,.8],[1,1.3,-.6,.9],[2,.2,1.5,.7]].forEach(([i,x,z,r])=>pud(i,x,z,r));dry.visible=true;dry.position.set(0,0,0);
 put(P.ben,0,0,{s:.85,f:'joy',p:'hips',nod:.15});cam(lp(.2,0,sm(U/D)),2.6,lp(5.4,4.9,sm(U/D)),0,1.0,0);light(0,0,6)},
f_follow(q,U,D){bush.visible=true;bush.position.set(-.5,0,1.1);bush.scale.setScalar(.8);put(K,-.55,.5,{s:.85,f:'smug',look:1,y:.1,hy:sn(U*1.5)*.3});
 put(P.ben,lp(.6,2.2,U/D),-4,{s:.85,ry:PI/2,walk:6,f:'happy'});
 cam(lp(-.3,.1,sm(U/D)),2.0,lp(6.4,5.9,sm(U/D)),.2,1.7,-1);light(0,-1,8)},
f_tess(q,U,D){const bx=lp(-.4,.4,U/D);pair(bx,0,U,{walk:5});cam(lp(1.0,.4,sm(U/D)),2.4,lp(8.4,7.4,sm(U/D)),-.2,2.3,0);light(0,0,7)},
f_wet(q,U,D){pair(.5,0,U,{tf:'happy',try:.35,tilt:.5});cloud(1,-.65,0,{y:4.1,dark:1});pud(0,-.65,0,.8);
 cam(lp(-1.3,-.9,sm(U/D)),2.2,lp(5.8,5.2,sm(U/D)),-.6,2.1,0);light(0,0,6)},
f_ask(q,U,D){const g=U>q?1+.5*sm((U-q)*2):1;put(P.tess,0,0,{s:.85,f:U>q?'flat':'happy',p:'idle',ry:.35});cloud(1,0,0,{y:3.7+(g-1)*.6,s:g,dark:1});pud(0,0,0,.8*g);
 put(K,-1.4,.6,{s:.85,ry:.8,f:U>q?'worry':'ask',p:U>q?'gasp':'idle',talk:U<1.6});say('I AM FINE.',1.1,2.3,.4,D*.55,.85);
 cam(lp(-.2,-.5,sm(U/D)),2.3,lp(6.4,6.9,sm(U/D)),-.5,2.1,0);light(0,0,6)},
f_two(q,U,D){const bx=lp(.2,.9,U/D);pair(bx,0,U,{walk:5,tf:'joy'});cloud(1,bx-1.25,0,{y:4.7,dark:1,stop:3.5});put(K,bx-2.35,0,{s:.85,ry:PI/2-.35,walk:5,f:'joy',p:'up',hy:.1});um(1,bx-1.2,3.25,0,.4);
 cam(lp(-.2,-.6,sm(U/D)),2.5,lp(9.6,9.0,sm(U/D)),-.7,2.4,0);light(0,0,8)},
x_end(q,U,D){const t=D-2.5,a=U>t;put(K,-.6,.4,{s:.85,ry:.35,f:a?'joy':'happy',p:a?'up':'idle',jump:a?ab(sn(U*7))*.1:0});put(P.mom,.8,0,{ry:-.35,f:a?'joy':'ask',p:a?'idle':'chin',talk:U<1.3});
 say('YES!',-1.35,2.6,.6,t,.8);
 cam(0,2.2,lp(6.6,6.0,sm(U/D)),0,2.0,0);light(0,0,6)},
}}
