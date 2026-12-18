/* In this town the loudest person is king for the day. A tall meter shows how loud it is. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,abs=Math.abs,{sph,cyl}=L,Y=P.mayor;
L.add('toe',{skin:0xe5aa7c,shirt:0xff9a4d,pants:0x3b5ba8,hair:0x2a1f1c,sf:'st'});
L.add('baby',{skin:0xffd3ad,shirt:0x9fdcff,pants:0xffffff,hair:0xffd3ad,shoe:0xffffff});sph(P.baby.u.hd,.09,0x8a4624,0,.9,.1,1,1.6,1);box(P.baby.u.up,.5,.42,.05,0xffffff,0,.55,.24,.05);
L.add('girl',{skin:0xc98a5e,shirt:0x9a5be0,pants:0xf4f4fa,hair:0x3a2620,long:1});
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
/* crowns */
const mk=p=>{const c=grp(p),G=0xffc629;cyl(c,.44,.4,.24,G,0,.12,0);for(let i=0;i<8;i++){const a=i*PI/4,s=shape(c,new T.ConeGeometry(.12,.32,12),G,sn(a)*.35,.38,Math.cos(a)*.35);sph(c,.05,0xffffff,sn(a)*.35,.56,Math.cos(a)*.35);sph(c,.06,[0xe8483c,0x3487ea][i%2],sn(a)*.42,.13,Math.cos(a)*.42)}return c};
const CR={};for(const k of['a','toe','baby','girl']){CR[k]=mk(P[k].u.hat)}
const crown=(k,t,U)=>{const r=U-t;if(r<-.22)return;const f=r<0?(-r/.22):0,c=CR[k];c.visible=true;c.position.y=.07+f*f*3+(r>0?abs(sn(r*13))*.16*Math.exp(-r*7):0);c.rotation.z=r>0?sn(r*17)*.12*Math.exp(-r*5):0};
L.onreset=()=>{for(const k in CR)CR[k].visible=false};
/* loud meter */
const met=L.G();box(met,1.05,4.5,.5,0x2c2a3f,0,2.25,0,.12);box(met,1.5,.25,.9,0x4a5068,0,.12,0);const seg=[];for(let i=0;i<10;i++){const c=i<4?0x4fdc66:i<7?0xffd928:0xff4a3d;box(met,.78,.3,.06,0x47455e,0,.55+i*.38,.25,.04);seg.push(box(met,.78,.3,.06,L.glow(c),0,.55+i*.38,.28,.04))}L.sign('LOUD',1.5,.55,'#ea3a30','#ffffff',met).position.set(0,4.72,.15);
const meter=(x,z,n,s=1,ry=0)=>{met.visible=true;met.position.set(x,0,z);met.scale.setScalar(s);met.rotation.y=ry;seg.forEach((m,i)=>m.visible=i<n)};
/* throne */
const thr=L.G();box(thr,2.6,.5,2.2,0xe8483c,0,.25,0,.06);box(thr,1.35,.6,1.1,0x8a5bd0,0,.8,0,.08);box(thr,1.35,2.2,.25,0x8a5bd0,0,1.8,-.5,.08);for(const s of[-1,1]){box(thr,.22,.5,1.1,0xffc629,s*.7,1.2,0,.06);sph(thr,.16,0xffc629,s*.62,2.98,-.5)}
/* car */
const car=L.G();box(car,2.6,.85,4,0x45bdf0,0,.85,0,.2);box(car,2.2,.8,2,0x45bdf0,0,1.6,-.4,.2);box(car,1.95,.6,.1,0x23344f,0,1.62,.6,.04);for(const s of[-1,1])for(const z of[-1.2,1.2])cyl(car,.42,.42,.35,0x25222f,s*1.2,.42,z).rotation.z=PI/2;box(car,1.1,.22,.1,0x25222f,0,.68,2.0,.04);const cc=mk(car);cc.position.set(0,1.98,-.3);cc.scale.setScalar(1.7);
const bl=[-1,1].map(s=>{box(car,.6,.4,.08,0xffffff,s*.85,.95,2.0,.04);return box(car,.52,.32,.1,L.glow(0xffd928),s*.85,.95,2.03,.04)});
const alarm=(U,x,z,ry,h)=>{const on=sn(U*16)>0;car.visible=true;car.position.set(x,abs(sn(U*16))*.06,z);car.rotation.set(0,ry,sn(U*32)*.012);bl.forEach(m=>m.visible=on)};
/* toe rock, kitchen, dinners */
const rock=L.G();sph(rock,.34,0x8b90a3,0,.2,0,1.2,.9,1);sph(rock,.2,0x9ba0b3,.28,.12,.12);
const kit=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(kit,7,1.1,.8,0xffffff,0,.55,-2.9);box(kit,7.1,.12,.9,0x9a6a44,0,1.15,-2.9);box(kit,1.9,1.5,.1,0xffffff,0,3.3,-3.25);box(kit,1.65,1.25,.14,0x9fdcff,0,3.3,-3.25);
const tab=L.G();box(tab,3.7,.14,1.2,0xb9774a,0,1.0,0);for(const s of[-1,1])box(tab,.16,1,1,0x8a5432,s*1.6,.5,0);
const foods=[0x7fa65a,0xa8a05a,0xc98a4a,0xe8783c].map((c,i)=>{const g=L.G();cyl(g,.4,.3,.07,0xffffff,0,.04,0);sph(g,.28,c,0,.1,0,1,.6,1);if(i==0)for(let j=0;j<7;j++)sph(g,.07,0x4f7a3a,sn(j*2.4)*.18,.22+(j%3)*.03,Math.cos(j*2.4)*.18);const s=L.sign(['MON','TUE','WED','THU'][i],.66,.3,'#fff8e4','#b5331f',g);s.position.set(0,.62,-.34);s.scale.setScalar(1.05);box(g,.05,.5,.05,0x8a5432,0,.32,-.4);return g});
const yell=(p,U,i=0)=>({f:'shout',talk:1,lean:-.1+sn(U*10+i*1.7)*.1,nod:-.18,jump:abs(sn(U*9+i*1.1))*.14});
const CW=['a','b','mail','c','d','e','teacher'];
const row=(U,o,z=-1.4,g=.95)=>CW.forEach((k,i)=>put(P[k],(i-3)*g,z-(i%2)*.75,{ry:-(i-3)*.06,...o(P[k],i)}));
const nite=(k=.42)=>{L.night(k);L.lamp.position.set(0,3.6,2.6);L.lamp.intensity=14};
return{
k_rule(q,U,D){const a=U>q;meter(1.25,-1.3,a?10:6+Math.round(sn(U*14)*2+1),.88,-.12);put(P.a,-.55,.5,a?{f:'joy',p:'up',react:q}:{...yell(P.a,U),p:'fists'});crown('a',q,U);put(P.b,-1.5,-.9,{...yell(P.b,U,2),p:'hips',f:a?'shock':'shout',talk:!a});put(P.e,.25,-1.6,{...yell(P.e,U,4),p:'up',f:a?'shock':'shout',talk:!a});say('AAAAH!',-.5,3.15,.6,0,1.05,q-.25);cam(lp(.3,0,sm(U/D)),2.25,lp(7.2,6.7,sm(U/D)),0,2.15,0);light(0,-1,7)},
k_toe(q,U,D){extras(2);rock.visible=true;rock.position.set(.45,0,.75);const a=U>q;put(P.toe,a?-.25:lp(-2.2,-.25,U/q),.5,a?{ry:.2,f:U>q+.9?'smug':'shout',p:'up',p2:U>q+.9?'hips':null,k2:(U-q-.9)*6,talk:U<q+.8,jump:abs(sn((U-q)*9))*.35*Math.exp(-(U-q)*1.2)}:{ry:1.1,walk:8,f:'happy'});if(a&&U<q+.9)P.toe.u.RL.rotation.x=-1.1;crown('toe',q+.55,U);say('OWWW!',0,3.3,.5,q+.02,1.15,q+.5);cam(0,2.1,lp(6.4,5.8,sm(U/D)),0,1.95,0);light(0,0,6)},
k_baby(q,U,D){thr.visible=true;thr.position.set(0,0,-.6);const w=U>D-1.0;put(P.baby,0,-.35,{s:.62,y:1.1,f:w?'shout':'flat',p:w?'up':'idle',talk:w,nod:w?-.15:0});P.baby.u.LL.rotation.x=P.baby.u.RL.rotation.x=-1.4;P.baby.u.b.position.y-=.62;crown('baby',-1,U);put(P.c,-1.45,.6,{s:.9,ry:PI-.5,p:'plead',nod:.35});put(P.d,1.45,.6,{s:.9,ry:PI+.5,p:'plead',nod:.35});say('WAAAH!',0,3.5,0,D-1.0,1.1);cam(0,2.2,lp(6.8,6.0,sm(U/D)),0,1.95,0);light(0,0,6)},
k_nap(q,U,D){thr.visible=true;thr.position.set(0,0,-3);put(P.baby,0,-2.75,{s:.62,y:1.1,f:'smug',p:'cross'});P.baby.u.LL.rotation.x=P.baby.u.RL.rotation.x=-1.4;P.baby.u.b.position.y-=.62;crown('baby',-1,U);const t=D-1.15;['mail','e','teacher'].forEach((k,i)=>{const p=P[k],f=sm((U-t+i*.07)*5),x=[.55,-.65,.6][i],z=[-1.15,.1,1.35][i],d=i%2?-1:1;put(p,lp(x-d*.4,x+d*.5,f),z,{f:f>.5?'joy':'flat',p:'idle',settle:0});p.rotation.z=-d*f*PI/2*-1;p.position.y=f*.42;p.u.blob.scale.setScalar(1-f*.99)});X.shake=U>t+.2?.05*Math.exp(-(U-t-.2)*8):0;say('ZZZ',.9,2.1,-.6,D-.75,.95);cam(0,4.0,lp(8.0,7.4,sm(U/D)),0,1.3,-.6);light(0,-1,8)},
k_car(q,U,D){extras(1);alarm(U,0,-1.2,.35);say('WEE WOO!',0,4.0,-1,D-1.1,1.1);cam(lp(-.6,0,sm(U/D)),2.2,lp(7.6,6.9,sm(U/D)),0,1.8,0);light(0,-1,8)},
k_off(q,U,D){alarm(U,0,-1.6,-.2);put(P.c,-1.25,.75,{ry:.5,f:'shock',p:'gasp',p2:'up',k2:sn(U*3)*.5+.5});put(P.teacher,1.3,.75,{ry:-.5,f:'worry',p:'shrug',talk:U<1.2});put(P.mail,0,.2,{ry:PI,p:'point',s:.95,nod:.2});P.mail.u.b.position.x=sn(U*9)*.06;say('WEE WOO!',0,4.1,-1.4,.1,1.0);cam(0,2.5,lp(7.6,7.0,sm(U/D)),0,2.0,0);light(0,0,8)},
k_girl(q,U,D){row(U,(p,i)=>({...yell(p,U,i),p:i%2?'up':'fists'}),-2.2);put(P.girl,0,.9,{s:.85,f:'happy',p:'idle',p2:U>D*.62?'wave':null,k2:(U-D*.62)*5});cam(lp(.35,0,sm(U/D)),1.95,lp(5.9,5.0,sm(U/D)),0,1.75,0);light(0,-1,7)},
k_mayor(q,U,D){const h=sm((U-D+1.2)*3);meter(1.3,-2.2,0,.88,-.12);put(Y,-.35,0,{ry:.1,f:h>.5?'joy':'happy',p:'hips',p2:'up',k2:h,talk:U<D-.6});say('FOREVER!',-.2,3.9,.1,D-1.1,1.05);cam(0,2.3,lp(6.8,6.1,sm(U/D)),0,2.2,0);light(0,0,6)},
k_all(q,U,D){meter(0,-3.6,10,1.15);row(U,(p,i)=>({...yell(p,U,i),p:i%2?'up':'fists'}),-.9);put(K,0,.9,{s:.85,...yell(K,U,3),p:'up'});X.shake=.035;say('AAAAH!',-.75,3.3,-.5,.1,.9);say('LALALA!',.7,2.55,.9,D*.5,.85);met.rotation.z=sn(U*30)*.012;cam(0,2.5,lp(7.2,8.0,sm(U/D)),0,2.3,0);light(0,-1,8)},
k_gone(q,U,D){nite();meter(0,-3.6,0,1.15);row(U,(p,i)=>({f:'worry',p:i%2?'chin':'plead',nod:.2,tilt:sn(i*3)*.1}),-.9);const t=D-1.1;put(K,0,.9,{s:.85,f:U>t?'shock':'worry',p:'idle',p2:U>t?'gasp':null,k2:(U-t)*6,talk:U>t&&U<t+.5});say('eep.',0,2.75,1,t,.6);cam(0,2.5,lp(7.8,7.0,sm(U/D)),0,2.2,0);light(0,-1,8)},
k_hello(q,U,D){nite(.5);L.lamp.position.set(.6,2.6,2.4);put(P.girl,0,.2,{f:'happy',p:'idle',p2:U>.8?'wave':null,k2:(U-.8)*4,nod:.05,talk:U>D-1.3&&U<D-.7});say('hello.',.45,2.75,.3,D-1.25,.62);cam(0,1.95,lp(4.9,3.9,sm(U/D)),0,1.85,0);light(0,0,5)},
k_win(q,U,D){nite(.55);const a=U>q;meter(1.15,-1.7,a?1:0,.88,-.12);put(P.girl,-.5,.5,{s:.92,f:a?'shock':'happy',p:'idle',react:a?q+.3:null,look:a&&U<q+.35?1:0});crown('girl',q+.4,U);put(P.b,-1.5,-1.3,{f:a?'shock':'worry',p:a?'gasp':'plead',ry:.4});put(P.e,.25,-1.7,{f:a?'shock':'worry',p:a?'gasp':'chin'});cam(0,2.2,lp(7.0,6.3,sm(U/D)),0,2.15,0);light(0,-1,7)},
k_law(q,U,D){thr.visible=true;thr.position.set(0,0,-.8);thr.scale.set(1,1,1);put(P.girl,0,-.5,{s:.85,y:.98,f:'happy',p:'idle',p2:'ear',k2:(U-.6)*4,talk:U<D-.7});P.girl.u.LL.rotation.x=P.girl.u.RL.rotation.x=-1.4;P.girl.u.b.position.y-=.5;crown('girl',-1,U);[[P.c,-1.4],[P.d,1.4]].forEach(([p,x])=>put(p,x,.35,{s:.95,ry:-x*.3,f:'happy',p:'ear'}));cam(0,2.2,lp(6.8,6.2,sm(U/D)),0,2.0,0);light(0,0,6)},
k_heard(q,U,D){extras(1);const a=U>q;put(K,-.2,.4,{s:.9,f:a?'shock':'ask',p:'ear',look:a?1:0,hy:a?.35:-.1,react:q});say('DINNER!',.55,3.0,-.3,q,1.0);cam(0,1.95,lp(5.6,4.7,sm(U/D)),0,1.85,0);light(0,-1,6)},
k_end(q,U,D){L.indoor();kit.visible=tab.visible=true;tab.position.set(0,.2,.7);foods.forEach((g,i)=>{g.visible=true;g.position.set((i-1.5)*.84,1.27,.7);g.scale.setScalar(.95)});const a=U>q;put(P.mom,.75,-.7,{y:.75,ry:-.3,f:'grump',p:'cross',nod:.08,hy:-.15});put(K,-.75,-.6,{s:.88,y:.85,ry:.3,f:a?'shock':'worry',p:a?'gasp':'shrug',look:a?0:1,react:q});cam(0,2.8,lp(7.9,7.3,sm(U/D)),0,2.15,0);light(0,0,6)},
}}
