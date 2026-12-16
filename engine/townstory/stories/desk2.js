/* The empty desk, part 2 */
import cast from './deskcast.js';
export default X=>{const L=cast(X),{S,P,K,put,cam,light,say,sm,lp,out,sn,spring,conf}=X,PI=Math.PI,M=P.milo,ab=Math.abs;
L.part('PART 2',{shot:'m_end',txt:'FOLLOW FOR MORE',hold:1.2});
const p1=L.page('FINALLY.',170),p2=L.page('I AM TOO|GOOD AT|HIDING',140);
const mine=(x,z,c=0)=>{L.desk.visible=L.chair.visible=true;L.desk.position.set(x,0,z);L.chair.position.set(x,0,z-.75+c)};
const write=(U,pg)=>{L.cls(.6);L.row.visible=false;pg.visible=true;pg.scale.setScalar(.82);pg.position.set(0,2.1,0);pg.rotation.set(-.08,0,.02);L.pencil.visible=true;L.pencil.position.set(lp(-.8,.85,(U*.7)%1),1.55+sn(U*22)*.07,.25);L.pencil.rotation.set(.35,0,-.5+sn(U*22)*.08);L.pencil.scale.setScalar(1.5);L.lamp.position.set(0,2.8,2.6);L.lamp.intensity=7;cam(0,2.1,lp(4.6,3.9,sm(U/4)),0,1.95,0)};
const game=()=>{L.onreset;X.town.visible=true};
return{
m_rule(q,U,D){L.cls(.55);L.row.visible=false;mine(.55,.2,U>.5?-.12:0);put(K,-.75,-.35,{s:.85,f:'shock',ry:.5,p:'gasp'});say('HERE.',.55,1.85,-.2,.1,1.0,2.2);L.lamp.position.set(.6,2.8,1.0);L.lamp.intensity=10;cam(lp(.4,.05,sm(U/D)),1.95,lp(5.3,4.6,sm(U/D)),0,1.45,-.2)},
m_chair(q,U,D){L.cls(.5);L.row.visible=false;const t=1.15,k=sm((U-t)/.7);mine(0,.1,0);L.chair.position.z-=.45*k;L.chair.position.x+=sn(U*40)*.015*(k>0&&k<1?1:0);L.lamp.position.set(0,3,1.2);L.lamp.intensity=12;cam(lp(1.6,1.2,sm(U/D)),2.1,lp(4.0,3.4,sm(U/D)),0,.95,-.3)},
m_ask(q,U,D){L.cls(.7);L.row.visible=false;mine(.75,.2,-.2);put(K,-.6,0,{s:.85,ry:.8,f:'worry',talk:U>.9&&U<2,p:'plead'});say('ARE YOU MILO?',-.5,2.6,.2,.9,.8);L.pencil.visible=U>1.9;L.pencil.position.set(.75,1.1+.25*sm((U-1.9)*3),.2);L.pencil.rotation.z=.3*sm((U-1.9)*3);cam(0,1.9,lp(5.0,4.4,sm(U/D)),.05,1.5,0)},
m_w1(q,U,D){write(U,p1)},
m_w2(q,U,D){write(U,p2)},
m_hide(q,U,D){put(K,.65,.3,{s:.86,ry:PI-.2,f:'happy',nod:.3});K.u.LA.rotation.set(-2.3,0,.5);K.u.RA.rotation.set(-2.3,0,-.5);K.u.LA.e.rotation.x=K.u.RA.e.rotation.x=-.9;say(['ONE','TWO','THREE','FOUR'][Math.min(3,Math.floor(U*1.7))],.65,2.8,.3,0,.9);const z=lp(.2,-14,sm(U/D));put(M,lp(-.7,-2.6,sm(U/D)),z,{s:.86,ry:PI,run:15});cam(0,2.1,lp(6.0,5.5,sm(U/D)),0,1.8,-1);light(0,-3,9)},
m_never(q,U,D){S.environmentIntensity=.32;L.dim(.75);put(K,0,.3,{s:.9,f:U>1.2?'flat':'ask',hy:U<1.2?sn(U*5)*.6:0,p2:U>1.2?'shrug':null,k2:(U-1.2)*4});cam(0,2.1,lp(6.2,4.6,sm(U/D)),0,1.8,0);light(0,0,6)},
m_stood(q,U,D){L.cls(.8);L.kids({f:'ask',hy:0});L.desk.visible=false;put(K,0,.7,{s:.9,f:U>1?'shout':'worry',talk:U>1.0&&U<q,p:U>1?'up':'idle'});say('OKAY, YOU WIN!',0,3.0,.8,1.1,.85);cam(0,2.15,lp(5.8,5.0,sm(U/D)),0,1.95,0)},
m_out(q,U,D){L.cls(.95);const k=sm((U-.3)/1.0);L.row.visible=true;L.kids(i=>({f:U>1?'joy':'shock',p:U>1.2?'up':'gasp',jump:U>1.2?ab(sn(U*9+i))*.15:0}));put(M,0,.7,{s:.9,f:'joy',p:U>1.1?'up':'idle',jump:U>1.2?ab(sn(U*9))*.2:0});L.ghost(M,lp(.08,1,k));if(U>1)conf.forEach((m,i)=>{m.visible=true;const v=(U-1)*1.8+i*.41;m.position.set(sn(i*7.1)*2.4,5.4-(v%5.2),-.4+Math.cos(i*3.3)*1.6);m.rotation.set(U*5+i,U*3,i)});cam(0,2.15,lp(5.6,5.1,sm(U/D)),0,1.9,0)},
m_turn(q,U,D){L.cls(.95);L.row.visible=false;put(M,-.65,0,{s:.88,ry:.5,f:'joy',talk:U>.5&&U<1.6,p:'point'});put(K,.7,.1,{s:.86,ry:-.4,f:U>1.3?'smug':'happy'});say('YOUR TURN!',-.5,2.7,.2,.7,.85);cam(0,2.0,lp(5.1,4.5,sm(U/D)),0,1.7,0)},
m_end(q,U,D){L.cls(lp(.9,.5,sm(U/1.5)));L.kids({f:'flat'});mine(0,.6);put(P.teacher,0,-2.6,{f:'happy'});P.teacher.visible=false;const k=1-sm((U-.2)/1.0);if(k>.03){put(K,0,.1,{s:.86,f:'smug',p:'wave'});L.ghost(K,Math.max(.03,k*.95))}if(U>2.0)say('HEE HEE',.1,2.15,.2,2.0,.8);L.lamp.position.set(0,2.8,1.4);L.lamp.intensity=9;cam(lp(.5,0,sm(U/D)),2.2,lp(5.8,4.6,sm(U/D)),0,1.5,-.2)},
}}
