/* ECHO, EPISODE 1 (original hero): Wren walks into sounds; each one she uses is gone for her forever. She saves a lost boy and pays with her mom's laugh. */
import cast from './echocast.js';
export default X=>{const L=cast(X),{P,put,cam,light,say,sm,lp,sn,out}=X,PI=Math.PI;
const W=P.wren,M=P.wmom,B=P.tb,BM=P.bmom;
L.follow('x_end','FOLLOW FOR EPISODE 2');
const GOLD=0xffd34d,BLUE=0x5fc8ff,PINK=0xff7fb5;
const TY=6.16,TZ=-1.75; /* water tower catwalk height and front edge (tower at z -4) */
const tower=()=>{L.wt.visible=true;L.wt.position.set(0,0,-4)};
const kitchen=()=>{L.indoor();L.kit.visible=true};
return{
e_card(q,U,D){X.extras(2);const t=D-.95,k=sm((U-t+.25)/.5);L.board([['ECHO','#ffd928'],['EPISODE 1','#ffffff']],sm(U*6+.5)*(U<t?1:1-sm((U-t)/.3)),100);
 put(W,lp(-.4,1.3,k),1.2,{s:.85*L.gone(t,U),f:U>t-.5?'smug':'happy',p:U<1.6?'wave':'idle',talk:U<t-.6,ry:lp(.1,.9,k),walk:k>0&&k<1?6:0});
 L.spin(L.ring(GOLD),1.6,1.25,1.0,U,.85*(U<t+.35?1:L.gone(t+.35,U)));L.burst(1.5,1.3,1.1,t+.1,U,GOLD);
 cam(lp(.2,.5,sm(U/D)),2.0,lp(5.6,5.1,sm(U/D)),.4,1.9,0);light(0,0,6)},
e_bell(q,U,D){const k=sm(U/D);L.bell.visible=true;L.bell.position.set(-1.6,5.03,-37.2);L.bell.u.bb.rotation.z=sn(U*5)*.5;
 const rg=L.ring(GOLD);L.spin(rg,-3.6,6.35,-36.6,U,.8*(U<.9?1:L.gone(.9,U)));L.burst(-3.6,6.3,-36.5,.35,U,GOLD);
 put(W,-3.6,-36.6,{y:5.03,s:.85*L.come(.35,U),f:'joy',p:U>1.2?'hips':'up',react:.5});
 put(P.a,-1.5,-31.0,{f:'shock',p:'gasp',ry:PI,nod:-.5,react:.6});put(P.b,1.8,-30.6,{f:'shock',p:'point',ry:PI,nod:-.5,react:.7});
 L.notes(0,6,[-1.6,6.4,-37.2],[-.6,9.5,-37.4],U,GOLD,.6);
 cam(lp(-4.2,-3.8,k),lp(8.2,8.6,k),lp(-28.5,-29.5,k),-2.6,5.9,-37,52);light(0,-35,9)},
e_cost(q,U,D){const k=sm(U/D);L.bell.visible=true;L.bell.position.set(-2.0,5.03,-37.2);L.bell.u.bb.rotation.z=sn(U*5)*.55;
 put(W,-4.0,-36.6,{y:5.03,s:.85,f:U>1.4?'flat':'ask',p:'idle',p2:'ear',k2:(U-.4)*3,ry:.35,nod:.05});
 L.notes(0,7,[-2.0,6.5,-37.2],[-3.9,7.1,-36.4],U,GOLD,.55,1,.15);say('...',-4.05,7.7,-36.4,1.2,.9);
 cam(lp(-3.4,-3.1,k),6.8,lp(-32.2,-33.0,k),-3.1,6.4,-36.8,50);light(0,-36,6)},
e_birds(q,U,D){const k=sm(U/D);L.tree.visible=true;L.tree.position.set(-1.8,0,-1.6);L.tree.u.BD.forEach((b,i)=>{b.position.y=(2.35+(i%2)*.9)+Math.abs(sn(U*7+i))*.08});
 put(P.a,.5,.6,{f:'joy',p:'up',jump:Math.abs(sn(U*7))*.25,ry:-.3});put(P.b,1.6,.1,{f:'joy',p:'wave',jump:Math.abs(sn(U*7+1))*.25,ry:-.5});
 put(W,-.5,1.9,{s:.85,f:'flat',p:'cross',ry:.2,nod:.1});
 L.notes(0,7,[-1.8,3.6,-.2],[1.2,4.8,.4],U,0xff9a4d,.45,.9,.5);L.notes(7,5,[-1.8,3.6,-.2],[2.2,4.2,-.2],U,0xa77bf3,.5,.9,.5);
 cam(lp(.5,.3,k),2.4,lp(7.6,7.1,k),.2,2.4,-.4);light(0,0,8)},
e_laugh(q,U,D){const k=sm(U/D);kitchen();put(M,.8,-.6,{f:'joy',p:'hips',talk:1,nod:-.12+sn(U*9)*.06,ry:-.35});
 put(W,-.85,.3,{s:.85,f:'joy',p:'idle',ry:.4,react:.6});L.notes(0,6,[.8,2.4,-.4],[-.8,2.1,.5],U,PINK,.5,.9,.2);
 cam(lp(-.2,.1,k),2.1,lp(5.6,5.0,k),0,1.9,-.2);light(0,0,6)},
e_lost(q,U,D){const k=sm(U/D);L.dusk(.55);L.board([['SUNSET IN','#ffffff'],['10 MIN','#ffd928']],sm((U-.6)*3),100);
 put(BM,0,-.4,{f:'worry',p:'plead',talk:U<2,nod:-.05});put(P.a,-1.5,-1.2,{f:'worry',p:'chin',ry:.4});put(P.c,1.5,-1.3,{f:'worry',p:'shrug',ry:-.4});
 put(W,-.9,1.2,{s:.85,f:'worry',p:'idle',ry:.3});put(P.mail,1.1,1.1,{f:'worry',p:'idle',ry:-.3});
 cam(lp(-.3,.2,k),2.2,lp(6.8,6.0,k),0,1.9,-.4);light(0,0,7)},
e_whistle(q,U,D){const k=sm(U/D);L.dusk(.5);L.hill.visible=true;L.hill.position.set(0,0,-40);
 put(W,-.7,1.4,{s:.85,f:U>1.2?'ask':'worry',p:'idle',p2:'ear',k2:(U-.3)*3,ry:.6,hy:-.4});
 const s=.25+.1*sm(U/D);L.spin(L.ring(BLUE),4,4.2,-30,U,s*sm((U-.9)*2));L.notes(0,4,[4,4.4,-30],[1.5,3.2,-8],U,BLUE,.5,.7,.2);
 cam(1.3,2.3,lp(4.6,4.2,k),-.2,2.6,-12,lp(52,48,k));light(0,-6,14)},
e_step(q,U,D){L.dusk(.5);const t=D-1.05,k=sm((U-t+.9)/.9);L.spin(L.ring(BLUE),0,1.3,-1.4,U,.9*(U<t+.4?sm(U*3):L.gone(t+.4,U)));
 put(W,0,lp(1.4,-1.2,k),{s:.85*L.gone(t,U),ry:PI,f:'smug',walk:k>0&&k<1?6:0,p:'idle'});L.burst(0,1.3,-1.3,t+.05,U,BLUE);
 cam(.4,2.2,lp(5.2,4.6,sm(U/D)),0,1.5,-1);light(0,0,6)},
e_tower(q,U,D){const k=sm(U/D);L.nite(.35);tower();L.lamp.position.set(0,TY+2.4,TZ+1.5);L.lamp.intensity=10;
 put(B,-.6,TZ,{y:TY,s:.65,f:'worry',p:'plead',react:.2});L.spin(L.ring(BLUE),.8,TY+1.1,TZ+.2,U,.7*(U<.8?1:L.gone(.8,U)));L.burst(.8,TY+1.1,TZ+.2,.15,U,BLUE);
 put(W,.8,TZ,{y:TY,s:.85*L.come(.15,U),f:'joy',p:'wave',react:.3,ry:-.3});
 const c=out(U/D);cam(lp(.5,1.5,c),lp(TY+1.6,3.2,c),lp(TZ+4.6,11,c),0,lp(TY+1.1,5.2,c),-3,lp(50,56,c));light(0,-4,10)},
e_stuck(q,U,D){const k=sm(U/D);L.nite(.35);tower();L.lamp.position.set(0,TY+2.4,TZ+1.5);L.lamp.intensity=10;
 L.lad.visible=true;L.lad.position.set(1.2,.06,1.0);L.lad.rotation.set(-PI/2,0,.5);
 put(B,-.5,TZ,{y:TY,s:.65,f:'worry',p:'idle',nod:.45});put(W,.5,TZ,{y:TY,s:.85,f:U>.6?'shock':'worry',p:U>.6?'gasp':'idle',nod:.45,react:.6});
 cam(lp(4.0,3.6,k),TY+3.0,lp(3.8,3.4,k),-.2,TY-.6,-1.4,56);light(0,-2,9)},
e_think(q,U,D){const k=sm(U/D);L.nite(.35);tower();L.lamp.position.set(.3,TY+2.4,TZ+1.8);L.lamp.intensity=10;
 put(W,.15,TZ,{y:TY,s:.85,f:'worry',p:'chin',ry:-.1,tilt:.08});put(B,-.95,TZ-.1,{y:TY,s:.65,f:'worry',p:'idle',ry:.4});
 L.spin(L.ring(PINK),.55,TY+3.2,TZ-.3,U,.3*sm((U-.8)*2));L.notes(0,3,[.55,TY+3.2,TZ-.2],[.55,TY+3.9,TZ-.2],U,PINK,.4,.5,.2);
 cam(lp(.1,.2,k),TY+1.9,lp(TZ+4.1,TZ+3.6,k),.1,TY+1.9,TZ);light(0,-2,6)},
e_choose(q,U,D){L.nite(.35);tower();L.lamp.position.set(0,TY+2.4,TZ+1.8);L.lamp.intensity=10;const t=D-1.0,k=sm((U-t+.8)/.8);
 L.spin(L.ring(PINK),0,TY+1.1,TZ+1.3,U,1.0*(U<t+.4?sm(U*2):L.gone(t+.4,U)));
 put(W,.4,lp(TZ-.1,TZ+1.3,k),{y:TY,s:.85*L.gone(t,U),f:'happy',p:'idle',walk:k>0&&k<1?6:0});put(B,-.4,lp(TZ-.1,TZ+1.3,k),{y:TY,s:.65*L.gone(t,U),f:'worry',p:'idle',walk:k>0&&k<1?6:0});
 L.burst(0,TY+1.1,TZ+1.3,t+.05,U,PINK);cam(lp(.3,0,sm(U/D)),TY+1.6,TZ+5.2,0,TY+1.2,TZ);light(0,-2,6)},
e_home(q,U,D){const k=sm(U/D);kitchen();L.spin(L.ring(PINK),-.2,1.3,.4,U,.9*(U<.9?1:L.gone(.9,U)));L.burst(-.2,1.3,.5,.2,U,PINK);
 put(W,-.6,.5,{s:.85*L.come(.2,U),f:'joy',p:'idle'});put(B,.2,.5,{s:.65*L.come(.3,U),f:'joy',p:'up'});
 put(M,1.25,-.7,{f:U>.6?'joy':'shock',p:U>.6?'up':'gasp',react:.4,ry:-.5});
 cam(lp(.3,.1,k),2.0,lp(5.8,5.2,k),.2,1.6,0);light(0,0,6)},
e_quiet(q,U,D){const k=sm(U/D);kitchen();put(M,.3,-.6,{f:'joy',p:'hips',talk:1,nod:-.15+sn(U*9)*.07,ry:-.1});put(BM,1.6,-.4,{f:'joy',p:'idle',ry:-.5});put(B,1.2,.1,{s:.65,f:'joy',p:'up',ry:-.3});
 put(W,-1.1,.5,{s:.85,f:U>2.2?'happy':'ask',p:'idle',ry:.4});L.notes(0,7,[.3,2.4,-.4],[-1.1,1.9,.6],U,PINK,.5,.9,.15);
 cam(lp(-.4,-.1,k),2.0,lp(6.0,5.4,k),.1,1.7,-.2);light(0,0,6)},
e_secret(q,U,D){const k=sm(U/D);kitchen();L.lamp.position.set(0,2.6,1.5);L.lamp.intensity=4;
 put(M,.45,-.2,{f:'joy',p:'idle',talk:1,nod:-.1+sn(U*9)*.06,ry:-.3});put(W,-.45,.1,{s:.85,f:'joy',p:'idle',talk:U>1.5,ry:.3,tilt:sn(U*8)*.05});
 L.notes(0,5,[.45,2.4,-.1],[-.45,2.3,.2],U,PINK,.5,.8,.15);L.notes(5,5,[-.45,1.9,.2],[.45,2.4,-.1],U,0xffd34d,.5,.8,.15);
 cam(lp(.0,.1,k),1.95,lp(4.4,3.9,k),0,1.85,0);light(0,0,5)},
x_end(q,U,D){const k=sm(U/D);L.nite(.32);
 put(W,-.6,2.6,{s:.85,f:U>1.4?'shock':'worry',p:U>1.4?'gasp':'idle',ry:PI-.3,nod:-.3,react:1.4});put(M,-1.7,2.1,{f:'worry',p:'idle',ry:PI-.4});
 put(P.a,-1.2,-1.4,{f:'shout',p:'ear',ry:.6,talk:1});put(P.c,1.5,-2.2,{f:'shout',p:'shrug',ry:-.5,talk:1});
 const j=L.jar(0x5fc8ff);j.visible=true;j.position.set(6.2,5.6,-12);j.scale.setScalar(3.4);j.u.core.scale.setScalar(1+sn(U*6)*.15+sm(U/D)*.5);
 L.notes(0,6,[-1.2,2.8,-1.4],[6.2,6.6,-12],U,0xffd34d,.5,1,.3);L.notes(6,6,[1.5,2.8,-2.2],[6.2,6.6,-12],U,0xff7fb5,.55,1,.3);
 cam(lp(-3.0,-3.6,k),lp(3.6,4.2,k),lp(8.6,9.6,k),2.2,3.6,-8,54);light(0,-6,16)},
}}
