/* The lost and found box, part 1 */
import cast from './lostcast.js';
export default X=>{const L=cast(X),{S,P,K,put,light,say,sm,lp,out,sn}=X,cam=L.cam,PI=Math.PI;
L.part('PART 1',{shot:'p_note',txt:'FOLLOW FOR PART 2',hold:1.5});
return{
p_hat(q,U,D){L.down({k:.85});put(K,.1,-.95,{s:.95,f:U>1.1?'ask':'happy',nod:.35,p:'idle'});const k=out((U-.6)*2.2);L.cap.visible=U>.5;L.cap.position.set(.0,lp(.5,1.5,k),.15);L.cap.rotation.y=-.2;K.u.LA.rotation.set(-1.1*k,0,.25);K.u.RA.rotation.set(-1.1*k,0,-.25);cam(lp(.5,.1,sm(U/D)),2.6,lp(5.9,5.0,sm(U/D)),0,1.6,-.2)},
p_wear(q,U,D){L.hallway(.7);const t=.95,a=U>t;put(K,0,0,{f:a?'shock':'flat',p:'idle',react:t,look:0});L.cap.visible=true;L.cap.position.set(.95,1.35+sn(U*2)*.02,.55);L.cap.rotation.set(0,-.3,.1);K.u.RA.rotation.set(-1.1,0,.35);K.u.RA.e.rotation.set(-.5,0,0);if(a){K.u.LA.rotation.set(-.3,0,-2.7);K.u.LA.e.rotation.set(0,0,.9)}cam(.15,2.1,lp(4.8,4.0,sm(U/D)),.15,1.95,0)},
p_pal(q,U,D){L.down({k:.85});put(P.pal,.55,-.95,{ry:-.15,f:'happy',p:'shrug',talk:U>1.7});put(K,-.8,-.8,{s:.92,ry:.3,f:'ask'});K.u.RA.rotation.set(-1.3,0,-.1);L.gl.visible=true;L.gl.position.set(-.35,1.65+sn(U*2)*.02,.2);L.gl.rotation.y=.2;cam(lp(-.3,.15,sm(U/D)),2.3,lp(5.6,4.9,sm(U/D)),0,1.7,-.3)},
p_next(q,U,D){L.hallway(.85);const t=.9;put(P.paln,0,0,{f:U>t?'worry':'ask',p:'idle',p2:'plead',k2:(U-.4)*4,hy:U<t?sn(U*9)*.4:0});say('MY GLASSES!',0,3.0,.2,t,.95);cam(0,2.1,lp(4.8,4.1,sm(U/D)),0,1.95,0)},
p_knew(q,U,D){L.down({k:.55});L.glowin.intensity=5+sn(U*6);put(K,-.2,-2.4,{s:.9,f:'worry',p:'fists'});const c=sm(U/D);cam(lp(1.6,.2,c),lp(1.0,1.5,c),lp(4.6,3.2,c),0,lp(1.5,1.65,c),-.4)},
p_class(q,U,D){L.hallway(.85);[['a',-1.35,0],['b',-.45,-.5],['c',.45,-.4],['d',1.35,0]].forEach(([k,x,z],i)=>put(P[k],x,z,{f:['ask','worry','shock','ask'][i],p:['shrug','plead','gasp','chin'][i],talk:i%2,hy:sn(U*3+i)*.3}));say(['MY SHOE?','MY LUNCH?','MY BAG?'][Math.floor(U*2.2)%3],[-1,.5,1][Math.floor(U*2.2)%3],2.95,0,0,.8);cam(0,2.0,lp(6.2,5.6,sm(U/D)),0,1.85,0)},
p_today(q,U,D){L.down({k:.45});const z=lp(-4.5,-1.4,sm(U/D));put(P.bare,0,z,{s:.92,walk:sm(U/D)<.98?5:0,f:'worry',nod:.2});L.glowin.intensity=4;cam(.2,1.7,lp(5.2,4.8,U/D),0,1.45,-1)},
p_look(q,U,D){L.down({k:.5});L.slip.visible=true;L.slip.position.set(.05,.14,0);L.slip.rotation.y=.25;L.glowin.intensity=3;const c=sm(U/D);cam(0,lp(4.6,3.0,c),lp(2.0,1.0,c),0,.2,0,46)},
p_hand(q,U,D){L.hallway(.5);put(P.bare,0,-.55,{f:U>1.1?'shock':'worry',p:'idle',react:1.1});P.bare.u.LA.rotation.set(-1.25,0,-.1);P.bare.u.RA.rotation.set(-1.25,0,.1);L.note.visible=true;L.note.scale.setScalar(.72);L.note.position.set(0,1.15,.42);L.note.rotation.set(-.1,PI+.0,0);cam(.1,2.1,lp(4.4,3.7,sm(U/D)),0,1.8,0)},
p_note(q,U,D){L.hallway(.6);L.note.visible=true;L.note.position.set(0,2.35,0);L.note.rotation.set(0,sn(U*1.5)*.05,sn(U*1.1)*.03);L.lamp.position.set(0,2.6,2.2);L.lamp.intensity=5+sn(U*17)*.8;cam(0,2.2,lp(4.6,3.6,sm(U/D)),0,lp(2.1,2.0,sm(U/D)),0,50)},
}}
