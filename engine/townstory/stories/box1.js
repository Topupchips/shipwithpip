/* The box, part 1 */
import cast from './boxcast.js';
export default X=>{const L=cast(X),{S,P,K,put,cam,light,say,sm,lp,sn}=X,door=X.props[3],PI=Math.PI;
L.part('PART 1',{shot:'b_end',txt:'FOLLOW FOR PART 2',hold:1.7});
const kn=(U,t)=>[0,.34,.68].reduce((a,o)=>a+(U>t+o?Math.exp(-(U-t-o)*20):0),0),E=(D,tail)=>D-tail-.06;
return{
b_box(q,U,D){L.indoor();L.lawn.visible=true;door.visible=true;L.bx(7,.42,.1,1.3,{s:.95});put(K,-.95,.9,{s:.85,ry:.5,f:'ask',p:'shrug',nod:.2,look:1});cam(0,lp(1.9,1.7,sm(U/D)),lp(6.9,5.9,sm(U/D)),0,.95,0);light(0,0,6)},
b_seven(q,U,D){L.indoor();L.lawn.visible=true;door.visible=true;L.bx(7,0,.1,1.6,{s:.95});const c=sm(U/D);cam(lp(.4,0,c),lp(1.5,.9,c),lp(6.0,4.5,c),0,lp(.6,.28,c),1.6);light(0,0,5)},
b_from(q,U,D){L.indoor();L.lawn.visible=true;door.visible=true;put(K,0,.9,{s:.9,f:U>D*.5?'worry':'ask',p:'plead'});L.label.visible=true;L.label.position.set(0,1.08,1.85);L.label.rotation.set(-.08,0,.02);L.label.scale.setScalar(.82);cam(0,1.9,lp(6.0,5.0,sm(U/D)),0,1.3,.5);light(0,0,5)},
b_leave(q,U,D){L.room();L.table(7,0,.1);put(P.mom,1.15,-.8,{ry:-.4,f:'grump',p:'hips',talk:U>.7});put(K,-1.1,-.7,{s:.85,ry:.45,f:'worry',look:1});say('LEAVE IT ALONE.',1.0,2.8,-.6,.8,.72);cam(0,2.3,lp(6.9,6.3,sm(U/D)),0,1.6,-.4);light(0,0,6)},
b_night(q,U,D){L.room(.28);L.table(7,0,.4);put(K,0,-1.1,{s:.9,f:'flat',nod:.15});L.lamp.color.setHex(0xff7a6a);L.lamp.position.set(0,1.5,2.0);L.lamp.intensity=6;cam(0,2.0,lp(6.0,5.0,sm(U/D)),0,1.5,0);light(0,0,6)},
b_six(q,U,D){L.room();L.table(U<.9?7:6,0,.4);put(K,0,-1.0,{s:.9,f:U>1?'shock':'ask',react:.95,nod:.15});cam(0,1.9,lp(5.4,4.1,sm(U/D)),0,1.5,0);light(0,0,5)},
b_warm(q,U,D){L.room(.7);L.table(6,0,.4);put(K,0,-.75,{s:.95,f:U>1?'worry':'ask',p:'plead',lean:.18,nod:.2});L.lamp.color.setHex(0xffb060);L.lamp.position.set(0,2.2,.6);L.lamp.intensity=5+2*sn(U*6);cam(.5,2.3,lp(4.8,4.1,sm(U/D)),0,1.6,0);light(0,0,5)},
b_knock(q,U,D){L.room(.7);const t=E(D,2.1)+.1,k=kn(U,t);L.table(6,0,.4,{});L.box.position.y+=k*.02;put(K,-1.0,-.1,{s:.95,ry:.75,f:U>t+1.2?'ask':'flat',p:'point',nod:.2,lean:.06+k*.09,look:1});if(U>t)say('KNOCK KNOCK',.2,2.5,.4,t,.8,t+1.1);cam(0,2.0,lp(5.8,4.9,sm(U/D)),0,1.55,0);light(0,0,5)},
b_back(q,U,D){L.room(.6);const t=E(D,1.6)+.2,k=kn(U,t);L.table(6,0,.4);X.shake=k*.07;put(K,-.95,-.25,{s:.95,ry:.5,f:U>t?'shock':'worry',react:t,p:U>t?'gasp':'idle',nod:U>t+.3?-.35:.15});if(U>t)say('KNOCK KNOCK',0,4.4,-.5,t,1.15);cam(0,2.1,lp(6.4,6.0,sm(U/D)),0,2.2,0);light(0,0,6)},
b_above(q,U,D){L.room(.45);put(K,0,0,{s:.95,f:'worry',nod:-.4*sm((U-1)*3),p:'idle',p2:'gasp',k2:(U-1.5)*4});L.lamp.position.set(0,4.5,1.5);L.lamp.intensity=9;const c=sm(U/D);cam(0,lp(1.7,4.6,c),lp(4.6,3.9,c),0,lp(1.9,1.8,c),0);light(0,0,5)},
b_sky(q,U,D){put(K,0,3,{s:.9,ry:PI,nod:-.4,p:'idle'});const c=sm((U-.5)/(D-.8));cam(lp(.5,.1,c),lp(1.9,1.2,c),lp(7.6,6.8,c),0,lp(2.2,6.2,c),-6,54);light(0,0,9)},
b_stars(q,U,D){L.night(.34,0x05060f);put(K,-.4,3,{s:.9,ry:PI-.15,nod:-.35});L.lamp.position.set(.8,3,5.4);L.lamp.intensity=10;const c=sm(U/D);cam(.3,1.5,lp(7.6,7.1,c),0,lp(3.6,5.6,c),-6,54);light(0,0,9)},
b_five(q,U,D){L.room();L.table(5,.3,.4);put(K,-.62,.2,{s:.95,ry:.5,f:'flat',p:'idle',p2:'ear',k2:(U-.7)*3,lean:.1,tilt:-.35*sm((U-.7)*2),look:1});cam(0,2.0,lp(5.6,4.6,sm(U/D)),-.05,1.6,0);light(0,0,5)},
b_bell(q,U,D){L.room(.7);const t=E(D,.9);L.table(5,.3,.4);put(K,-.62,.2,{s:.95,ry:.5,f:U>t?'shock':'ask',p:'ear',lean:.1,tilt:-.35,react:t});if(U>t)say('ding!',.4,2.2,.4,t,.6);cam(0,1.95,lp(5.0,4.3,sm(U/D)),-.15,1.65,0);light(0,0,5)},
b_bell2(q,U,D){const r=Math.floor(U/.7);X.shake=0;[['a',-2],['b',1.6],['c',-.6],['e',2.7]].forEach(([k,x],i)=>put(P[k],x,lp(-19,-27,U/D)-i*1.1,{s:.95,ry:PI,run:14}));say('DING! DING!',0,7.4,-35,.15,1.1);put(K,-.4,-12.2,{s:.9,ry:PI-.2,f:'shock',p:'gasp'});cam(.2,2.6,lp(-6.4,-8.0,sm(U/D)),0,3.1,-34,54);light(0,-20,14)},
b_idea(q,U,D){L.room(.6);put(K,0,0,{s:.95,f:U>D*.55?'smug':'flat',p:'idle',p2:'chin',k2:U*2.5,look:U>D*.55?1:0});cam(0,2.05,lp(4.4,3.4,sm(U/D)),0,1.9,0);light(0,0,5)},
b_lift(q,U,D){L.room(.6);L.tb.visible=true;const k=sm((U-.1)/1.0);put(K,0,-.1,{s:.95,f:'worry',p:'plead'});L.tb.position.set(0,0,-1.9);L.bx(5,0,lp(.35,.85,k),.95,{s:.72});cam(0,1.9,lp(5.4,4.8,sm(U/D)),0,1.5,0);light(0,0,5)},
b_shake(q,U,D){L.room(.6);const t=E(D,2.1)-.1,a=U>t&&U<t+.75;L.tb.visible=true;L.tb.position.set(0,0,-1.9);const o=a?sn(U*34)*.2:0;put(K,0,-.1,{s:.95,f:a?'shout':U>t+1.3?'ask':'flat',p:'plead',look:U>t+1.1?(U>t+1.6?1:-1):0});L.bx(5,o,.85+Math.abs(o)*.4,.95,{s:.72,tilt:o*.6});cam(0,1.9,lp(4.8,4.0,sm(U/D)),0,1.55,0);light(0,0,5)},
b_end(q,U,D){L.room(.5);const w=.5+.5*sn(U*7);X.shake=.13*(U<D-.5?1:.4);L.my.rotation.z=sn(U*11)*.03;L.tb.visible=true;L.tb.position.set(sn(U*13)*.4-1.9,0,-1.9);put(K,sn(U*12)*.15,.1,{s:.9,f:'shock',p:'fly',tilt:sn(U*14)*.2});L.bx(5,1.0,.02,.5,{s:.72,tilt:sn(U*12)*.08});cam(0,2.0,lp(6.6,5.6,sm(U/D)),0,1.55,0);light(0,0,6)},
}}
