/* In this town, you only get one song your whole life. Grandma and grandpa each know half of the same song. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,put,cam,light,say,sm,lp,sn}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
const W=0xeceef4;
L.add('gma',{skin:0xffdbb8,shirt:0x9a5be0,pants:0x4d5a3c,hair:W,bun:1,sf:'gl'});L.add('gpa',{skin:0xe5aa7c,shirt:0x4d7c4f,pants:0x6b4a35,hair:W});
const GM=P.gma,GP=P.gpa;
/* music notes: one pool per song color */
const note=(c,s=1)=>{const g=L.G();sph(g,.15*s,c,0,0,0,1.35,1,.7);box(g,.05*s,.56*s,.05*s,c,.17*s,.28*s,0);box(g,.22*s,.08*s,.05*s,c,.26*s,.53*s,0);return g};
const pool=c=>[...Array(9)].map(()=>note(c));
const N={gold:pool(0xffc629),blue:pool(0x4fa3ff),red:pool(0xe8483c),pur:pool(0x9a5be0),pink:pool(0xff7fb5),grn:pool(0x4fc255)};
/* notes rise from a mouth; dir sideways drift; stop: notes past this phase are hidden (half a song) */
const sing=(pl,x,y,z,U,o={})=>{const n=o.n||6,sp=o.sp||.55,dir=o.dir||0,s=o.s||1,t0=o.t0||0,t1=o.t1==null?1e9:o.t1;if(U<t0)return;
 pl.forEach((g,i)=>{if(i>=n)return;const ph=((U-t0)*sp+i/n)%1,born=(U-t0)*sp-i/n;if(born<0&&U-t0<1/sp*(i/n))return;
  const end=U>t1&&(U-t1)*sp>1-ph?1:0;if(end)return;
  g.visible=true;g.position.set(x+dir*ph*1.8+sn(ph*7+i)*.18,y+ph*1.9,z+.1);g.rotation.z=sn(ph*6+i)*.3;g.scale.setScalar(s*Math.max(.05,Math.sin(Math.min(1,ph*1.15)*PI)))})};
const heart=L.G();sph(heart,.32,0xe8483c,-.21,0,0,1,1,.6);sph(heart,.32,0xe8483c,.21,0,0,1,1,.6);{const b=box(heart,.48,.48,.3,0xe8483c,0,-.25,0,.06);b.rotation.z=PI/4}
const sgn=L.G();box(sgn,.14,2.4,.14,0xffffff,0,1.2,0);{const s=L.sign('ONE SONG|PER PERSON',1.9,1.0,'#3a2a5c','#ffd928',sgn,110);s.position.y=2.75}
const bench=L.G();box(bench,2.6,.14,.8,0x8a5432,0,.62,0,.04);box(bench,2.6,.6,.12,0x8a5432,0,1.05,-.38,.04);for(const s of[-1,1])box(bench,.12,.62,.6,0x6b4020,s*1.15,.31,0);
const sit=(p,x,z,o)=>{put(p,x,z+.05,{...o,y:.02});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const porch=L.G();box(porch,10,5,.2,0xffdd75,0,2.5,-1.6);box(porch,1.5,2.7,.14,0xd1454f,-2.6,1.35,-1.5);box(porch,1.7,1.5,.12,0xffffff,2.4,2.9,-1.5);box(porch,1.45,1.25,.16,0xaee6ff,2.4,2.9,-1.5);box(porch,10,.16,4.4,0xc9925a,0,.02,.4);
const cake=L.G();box(cake,2.2,.12,1.2,0x8a5432,0,1.0,0,.03);for(const s of[-1,1])box(cake,.12,1.0,.12,0x6b4020,s*.95,.5,0);cyl(cake,.5,.5,.45,0xffffff,0,1.3,0);cyl(cake,.51,.51,.1,0xff7fb5,0,1.42,0);
 const cands=[...Array(10)].map((_,i)=>{const a=i/10*PI*2;cyl(cake,.025,.025,.22,0x4fa3ff,Math.cos(a)*.34,1.63,sn(a)*.34);const f=sph(cake,.045,0xffb020,Math.cos(a)*.34,1.78,sn(a)*.34,1,1.5,1);f.material=L.glow(0xffd060);return f});
const board=L.G();box(board,2.6,1.4,.1,0xb9774a,0,0,0);{const s=L.sign('SPELLING TEST',2.4,1.2,'#2d6a4f','#e9fff2',board,90);s.position.z=.06}
const tears=[...Array(12)].map(()=>{const g=L.G();sph(g,.06,0x6fc8ff,0,0,0,1,1.4,1);return g});
const cry=(x,y,z,U,i0)=>{for(let j=0;j<2;j++){const g=tears[i0*2+j],ph=(U*1.6+j*.5+i0*.3)%1;g.visible=true;g.position.set(x+(j?.14:-.14),y-ph*1.1,z+.3)}};
const zz=[0,1,2].map(i=>L.sign('Z',.4,.4,'#ffffff','#3a2a5c'));
const zzz=(i,x,y,z,U)=>{const g=zz[i],ph=(U*.6+i*.33)%1;g.visible=true;g.position.set(x+ph*.5,y+ph*.9,z);g.scale.setScalar(.6+ph*.6)};
const env=[0,1].map(()=>{const g=L.G();box(g,.62,.42,.05,0xffffff,0,0,0,.01);box(g,.1,.1,.06,0xe8483c,.2,.1,0,.01);return g});
const at=(g,x,y,z,ry=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s)};
const dusk=k=>{L.night(k,0x6a4a8a);L.lamp.intensity=0};
const home=()=>{L.indoor();L.lawn.visible=porch.visible=true};
L.follow('x_end');
return{
g_rule(q,U,D){const k=sm(U/D);at(sgn,-1.3,0,-2.6);
 [[P.a,-.9,.2,'gold',.3],[P.c,.6,-.6,'blue',-.2],[P.e,1.9,.4,'red',-.5]].forEach(([p,x,z,c,ry],i)=>{put(p,x,z,{f:'joy',p:i==1?'hips':'idle',ry,talk:true});sing(N[c],x,2.15,z,U+i*.7,{n:5,dir:i==2?.3:-.2})});
 cam(lp(.3,0,k),2.5,lp(8.6,8.0,k),0,2.2,-.3);light(0,0,8)},
g_pick(q,U,D){const k=sm(U/D),t=D-1.3,b=U>t;home();at(cake,.9,0,.2);cands.forEach(f=>f.visible=!b);
 put(K,-.4,.5,{s:.85,f:b?'joy':'happy',p:b?'up':'idle',ry:.35,react:t});if(b)sing(N.grn,-.4,2.0,.5,U,{t0:t,n:5,dir:-.2});
 put(GM,-2.1,-.6,{f:'joy',p:'wave',ry:.4});put(GP,2.6,-.7,{f:'joy',p:'idle',ry:-.4});
 cam(lp(.3,0,k),2.3,lp(7.4,6.8,k),.2,1.8,0);light(0,0,7)},
g_mail(q,U,D){const k=sm(U/D);put(P.mail,-1.1,.2,{f:'happy',p:'idle',ry:.45,talk:true});sing(N.blue,-1.1,2.15,.2,U,{n:6,sp:.35,dir:.6});
 [[P.a,.6,-.5],[P.d,2.0,-1.3]].forEach(([p,x,z],i)=>{put(p,x,z,{f:'flat',p:'idle',ry:-.3,nod:.45,hy:sn(U*.8+i)*.1});zzz(i,x+.3,2.6,z,U)});
 at(env[0],.6,.1,-.1,0,1);env[0].rotation.x=-PI/2;at(env[1],2.0,.1,-.9,.4,1);env[1].rotation.x=-PI/2;
 cam(lp(.2,.4,k),2.3,lp(7.8,7.2,k),.4,1.8,-.4);light(0,-1,8)},
g_mayor(q,U,D){const k=sm(U/D),sh=sn(U*40)*.03;dusk(.85);put(Y,0,-.4,{f:'shout',p:'fists',talk:true,hy:sh*3});sing(N.red,0,3.4,-.4,U,{n:7,sp:.9,s:1.5,dir:0});
 [[P.b,-1.9,.6,.5],[P.c,1.9,.5,-.5]].forEach(([p,x,z,ry])=>put(p,x+sh,z,{f:'grump',p:'ear',ry,tilt:sh*4}));
 cam(lp(sh,0,k),2.6,lp(8.4,7.8,k),0,2.4,-.3);light(0,0,8)},
g_teach(q,U,D){const k=sm(U/D);L.indoor();at(board,-1.2,2.4,-2.2);put(P.teacher,1.1,-1.3,{f:'flat',p:'idle',ry:-.3,talk:true});sing(N.pur,1.1,2.2,-1.3,U,{n:5,sp:.3,dir:-.4});
 [['x1',-1.2],['x2',0],['x3',1.2]].forEach(([n,x],i)=>{put(P[n],x,1.3,{s:.65,f:'worry',ry:PI,nod:.15});});
 const T2=sm((U-1.6)*2);if(T2>0)[['x1',-1.2],['x2',0],['x3',1.2]].forEach(([n,x],i)=>{put(P[n],x,1.3,{s:.65,f:'worry',ry:lp(PI,PI*2,T2),nod:.1});if(T2>.9)cry(x,1.7,1.3,U,i)});
 cam(lp(.2,0,k),2.4,lp(7.8,7.2,k),0,1.8,-.4);light(0,-1,8)},
g_gma(q,U,D){const k=sm(U/D);home();at(bench,0,0,-.3);sit(GP,-.6,-.25,{f:'joy',ry:.1,talk:true});sit(GM,.6,-.25,{f:'joy',ry:-.1,talk:true});
 sing(N.gold,-.6,2.0,-.25,U,{n:5,dir:-.3});sing(N.pink,.6,2.0,-.25,U+.4,{n:5,dir:.3});
 cam(0,2.2,lp(7.0,6.3,k),0,1.6,-.3);light(0,0,7)},
g_why(q,U,D){const k=sm(U/D);[[P.a,-1.6,0,.4],[P.mail,0,-.6,0],[P.d,1.6,0,-.4]].forEach(([p,x,z,ry],i)=>put(p,x,z,{f:i==1?'ask':'grump',p:i==1?'shrug':'cross',ry,hy:i!=1?sn(U*4+i)*.25:0}));
 say('SAME SONG?',0,3.3,-.6,.5,.9);cam(0,2.4,lp(8.2,7.6,k),0,2.0,-.3);light(0,0,8)},
g_ask(q,U,D){const k=sm(U/D);home();at(bench,.4,0,-.3);sit(GP,.1,-.25,{f:'happy',ry:.25});sit(GM,1.25,-.25,{f:'happy',ry:-.1});
 put(K,lp(-2.6,-1.2,Math.min(1,U/1.2)),.6,{s:.85,f:'ask',p:U>1.2?'shrug':'idle',ry:U>1.2?.5:1.2,walk:U<1.2?8:0});
 cam(lp(-.4,-.1,k),2.1,lp(6.8,6.2,k),0,1.6,-.2);light(0,0,7)},
g_half(q,U,D){const k=sm(U/D),t=D-1.6;home();at(bench,0,0,-.3);sit(GP,-.55,-.25,{f:U>t?'smug':'joy',ry:.15,talk:U<t});sit(GM,.6,-.25,{f:'happy',ry:-.15});
 sing(N.gold,-.55,2.0,-.25,U,{n:6,sp:.6,dir:.25,t1:t});put(K,-1.6,.9,{s:.85,f:U>t+.4?'shock':'happy',p:U>t+.4?'gasp':'idle',ry:.5,react:t+.4});
 if(U>t+.2)say('...?',-.55,3.0,-.25,t+.2,.8);cam(lp(-.3,-.5,k),2.1,lp(6.6,6.0,k),-.3,1.7,-.2);light(0,0,7)},
g_rest(q,U,D){const k=sm(U/D);home();at(bench,0,0,-.3);sit(GP,-.55,-.25,{f:'happy',ry:.15});sit(GM,.6,-.25,{f:'joy',ry:-.15,talk:true});
 sing(N.pink,.6,2.0,-.25,U,{n:6,sp:.6,dir:.25});put(K,-2.0,.9,{s:.85,f:'joy',ry:.5});
 cam(lp(.3,.5,k),2.1,lp(6.6,6.0,k),.3,1.7,-.2);light(0,0,7)},
g_met(q,U,D){const k=sm(U/D),h=sm((U-1.4)/1.2);dusk(.7);at(bench,0,0,-.3);sit(GP,-.6,-.25,{f:'joy',ry:.25,talk:U<2});sit(GM,.6,-.25,{f:'joy',ry:-.25,talk:U>.8});
 sing(N.gold,-.6,2.0,-.25,U,{n:4,sp:.5,dir:.3,t1:1.6});sing(N.pink,.6,2.0,-.25,U,{n:4,sp:.5,dir:-.3,t0:.8,t1:1.8});
 if(h>0){at(heart,0,lp(2.4,3.3,h),-.2,0,Math.max(.05,h)*1.1);heart.rotation.z=sn(U*2)*.08}
 cam(0,2.3,lp(7.0,6.2,k),0,2.0,-.3);light(0,0,7)},
g_cake(q,U,D){const k=sm(U/D),t=1.4,b=U>t;home();at(cake,0,0,.4);cands.forEach(f=>f.visible=!b);
 put(K,0,-.4,{s:.85,f:'joy',p:b?'up':'idle',react:t});put(GP,-1.9,-.6,{f:'joy',p:'wave',ry:.4});put(GM,1.9,-.6,{f:'joy',p:'wave',ry:-.4});
 if(b)say('TEN!',0,3.0,-.4,t,.9);cam(0,2.4,lp(7.6,7.0,k),0,1.8,0);light(0,0,7)},
x_end(q,U,D){const k=sm(U/D);home();put(K,0,.2,{s:.85,f:U>2.3?'smug':'joy',ry:0,talk:U<2.3});sing(N.gold,0,1.9,.2,U,{n:5,sp:.6,dir:.3,t1:2.3});
 put(GP,-1.7,-.7,{f:U>2.6?'joy':'happy',p:U>2.6?'plead':'idle',ry:.4});put(GM,1.7,-.7,{f:U>2.6?'joy':'happy',ry:-.4,p:U>2.6?'wave':'idle'});
 cam(0,lp(2.2,2.6,k),lp(6.4,8.0,k),0,lp(1.8,2.2,k),-.2);light(0,0,8)},
}}
