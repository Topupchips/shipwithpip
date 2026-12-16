/* Eleven houses, part 2 */
import cast from './elevcast.js';
export default X=>{const L=cast(X),{S,P,K,put,cam,light,say,sm,lp,out,sn}=X,PI=Math.PI;
L.part('PART 2',{shot:'f_four',txt:'FOLLOW FOR MORE',hold:1.3});
const two=(U,k=.45)=>{L.inside(k);L.leaf.rotation.y=-1.9;L.lamp.position.set(0,2.6,1.4);L.lamp.intensity=7};
const kitch=(k=1)=>{L.indoor();L.dim(k);L.kit.visible=L.table.visible=true;L.table.position.set(0,0,.2);L.kw.color.setHex(0x9fdcff)};
const sit=(p,x,o)=>{put(p,x,-.85,{s:.92,...o});};
return{
f_rule(q,U,D){two(U);put(P.mom2,.05,-2.6,{s:.95,f:'worry',p:'plead'});put(P.mom,1.15,-.5,{f:'happy',p:'idle',ry:-.35,tilt:.18});put(K,-.55,.9,{s:.85,f:'shock',p:'gasp',look:sn(U*5)>0?1:-1});cam(lp(.5,.1,sm(U/D)),2.0,lp(5.9,5.2,sm(U/D)),.1,1.85,-.6);light(0,0,6)},
f_come(q,U,D){two(U);const a=U>q-.75;put(P.mom2,-.8,-.9,{f:a?'shout':'worry',p:'idle',p2:a?'plead':null,k2:(U-q+.75)*6,ry:.3,talk:a});put(P.mom,.8,-.9,{f:'joy',p:'idle',p2:a?'plead':null,k2:(U-q+.75)*6,ry:-.3,talk:a});put(K,0,1.5,{s:.82,ry:PI,hy:sn(U*4)*.7});if(a)say('COME HERE!',0,3.0,-.8,q-.7,.95);cam(0,2.3,lp(6.3,5.8,sm(U/D)),0,2.0,-.4);light(0,0,6)},
f_ask(q,U,D){two(U,.5);put(K,0,.4,{s:.9,f:U>1.2?'grump':'worry',p:'idle',p2:'chin',k2:(U-.5)*4,talk:U>2.2&&U<q});cam(.1,2.0,lp(4.2,3.5,sm(U/D)),0,1.95,0);light(0,0,5)},
f_brocc(q,U,D){two(U);put(P.mom2,0,-.4,{f:U>1?'ask':'worry',p:'shrug',talk:U>1.0&&U<q});say('PICKLES.',.1,2.8,.2,q-.6,.95);cam(0,2.15,lp(4.6,4.0,sm(U/D)),0,2.0,-.3);light(0,0,5)},
f_love(q,U,D){L.inside(.3);const z=sm(U/D);put(P.mom,0,-.6,{f:'joy',p:'idle',tilt:lp(.1,.34,z),talk:U>.9&&U<q});L.lamp.position.set(0,.6,1.8);L.lamp.intensity=7;say('YOU LOVE EVERYTHING.',0,2.85,0,q-1.2,.68);cam(0,2.1,lp(4.6,3.0,z),0,2.1,-.5,50);light(0,0,5)},
f_run(q,U,D){L.street(.5);const z=lp(-9,5.5,U/D);L.dark.visible=true;L.dark.position.set(0,0,-18);L.lit(L.dark,1);put(K,.15,z,{s:.85,run:17,f:'shout',p:'up'});put(P.mom2,-.95,z-1.3,{run:16,f:'shock'});cam(.4,1.7,z+4.4,0,1.9,z-5,56);L.lamp.position.set(0,2.6,z+2);L.lamp.intensity=9;X.shake=.02;light(0,z-2,9)},
f_gone(q,U,D){L.street(.5);const t=1.35,k=sm((U-t+.25)/.35);const g=U<t;L.dark.visible=g;L.dark.position.set(0,0,-18);L.lit(L.dark,sn(U*40)>0);put(K,-.5,-1.5,{s:.85,ry:PI-.2,p:U>t?'gasp':'idle',react:t});put(P.mom2,.7,-1.6,{ry:PI+.15,f:'worry'});if(U>t)X.puffs.forEach((m,i)=>{const r=U-t;m.visible=r<1.2;if(!m.visible)return;const e=out(r/1.2);m.position.set((i-5.5)*.75*(1+e*.3),.5+(i%3)*1.1+e*1.6,-16+(i%2));m.scale.setScalar(1.5*(1-e*e)+.01);m.material.opacity=1-e*.6});cam(0,2.0,lp(4.8,3.9,sm(U/D)),0,2.35,-12,52);light(0,-6,13)},
f_ten(q,U,D){put(K,-.3,1.2,{s:.85,f:'joy',p:'point',ry:.3});const n=Math.min(10,Math.floor(U/D*13)+1);say(String(n),.75,2.3,1,0,1.5);cam(lp(-.6,.4,sm(U/D)),2.1,lp(6.2,5.6,sm(U/D)),0,2.1,0);light(0,0,7)},
f_fam(q,U,D){kitch();const c=Math.floor((U-1.25)/.01);sit(P.dad,-1.65,{f:'joy',p:U>1.9?'wave':'idle'});sit(P.mom2,-.55,{f:'happy',p:'idle'});const k=sm(U/D);cam(lp(-.5,-1.1,k),2.4,lp(4.4,3.5,k),lp(-.5,-1.1,k),1.95,-.6,50);light(0,0,5);put(K,.6,-.85,{s:.85,y:.1,f:'happy'})},
f_me(q,U,D){kitch();sit(P.mom2,-.55,{f:'happy'});put(K,.6,-.85,{s:.85,y:.1,f:'joy',p:'wave',react:.1});cam(.5,2.2,lp(3.2,2.9,U/D),.5,1.95,-.8,50);light(0,0,5)},
f_four(q,U,D){const k=sm((U-.15)/.7);kitch(lp(1,.4,sm((U-.6)/.8)));S.environmentIntensity=lp(.42,.16,sm((U-.6)/.8));L.kw.color.setHex(U>.9?0x141a3c:0x9fdcff);sit(P.dad,-1.65,{f:'happy'});sit(P.mom2,-.55,{f:'happy'});const w=U>1.1;put(K,.6,-.85,{s:.85,y:.1,f:w?'shock':'happy',ry:w?.7*sm((U-1.1)*6):0,react:1.15});put(P.boy,1.65,-.85,{s:.85,y:.1,f:U>.6?'joy':'flat',p:'idle',p2:U>1.5?'wave':null,k2:(U-1.5)*4,tilt:.2*sm((U-.5)*3)});const z=sm((U-1.7)/1.2);cam(lp(lp(.5,1.1,k),1.3,z),lp(2.2,2.1,z),lp(lp(3.0,4.0,k),3.1,z),lp(lp(.5,1.1,k),1.35,z),1.9,-.8,50);light(0,0,5)},
}}
