/* Nobody is allowed to look up, part 1 */
import cast from './lookcast.js';
export default X=>{const L=cast(X),{S,P,K,put,cam,light,say,sm,lp,out,sn}=X,PI=Math.PI,ab=Math.abs;
L.part('PART 1',{shot:'l_up',txt:'FOLLOW FOR PART 2',hold:1.5});
const walkers=(U)=>{[['a',-1.5,1,-5],['b',1.9,-1,-3],['c',-.4,1,-9],['d',2.3,-1,-2]].forEach(([k,x,d,z],i)=>{put(P[k],x,z+d*U*1.1,{walk:6,ry:d>0?0:PI,nod:.6,f:'flat'})})};
const kiteShot=(U,o,x=-.35,z=.4,t=0)=>{put(K,x,z,{s:.85,...o});K.u.RA.rotation.set(-2.3-t,0,.1);K.u.RA.e.rotation.set(-.2,0,0)};
return{
l_rule(q,U,D){walkers(U);L.s1.visible=true;L.s1.position.set(.55,0,-.5);L.s1.rotation.y=-.1;L.s1.scale.setScalar(.95);put(K,-.75,1.2,{s:.8,nod:.62,f:'flat',p:'idle'});cam(lp(.5,.1,sm(U/D)),2.2,lp(6.6,5.9,sm(U/D)),.15,1.85,0);light(0,-1,7)},
l_cop(q,U,D){const a=U>.9;put(P.e,-.85,.1,{ry:.4,nod:a?.6:lp(.5,-.1,sm(U*2)),f:a?'shock':'ask',react:.9});put(P.cop,.7,0,{ry:-.5,f:a?'shout':'grump',p:'hips',p2:a?'point':null,k2:(U-.9)*8,talk:a,lean:a?.12:0});say('LOOK DOWN!',.5,2.75,.2,.9,.95);cam(0,2.0,lp(5.5,4.9,sm(U/D)),0,1.85,0);light(0,-1,6)},
l_bird(q,U,D){L.birds(U);put(K,-.5,1.0,{s:.8,ry:PI-.2,nod:.5});put(P.d,.75,.7,{ry:PI+.25,nod:.55,p:'chin'});cam(0,4.6,lp(6.4,5.8,sm(U/D)),0,.6,.4,50);light(0,0,7)},
l_pa1(q,U,D){const k=sm((U-1.1)/.5);put(P.pa,0,0,{nod:lp(.5,-.5,k),f:U>1.2?'shock':'flat',p:'hips',p2:U>1.5?'idle':null,k2:(U-1.5)*5});cam(0,2.0,lp(4.8,3.9,sm(U/D)),0,1.95,0);light(0,0,5)},
l_pa2(q,U,D){const b=ab(sn(U*11));put(P.pa,0,0,{nod:-.25+b*.2,f:'joy',talk:1,p:'hips',jump:b*.14,sq:b*.06,lean:-.12+.2*b});put(P.mail,-1.6,-1.6,{ry:.5,f:'ask',nod:.3});put(P.teacher,1.6,-1.5,{ry:-.5,f:'worry',nod:.3});say('HA HA HA',.0,3.0,.2,.1,.95);cam(.1,1.9,lp(5.2,4.7,sm(U/D)),0,1.8,0);light(0,0,6)},
l_pa3(q,U,D){put(P.pa,.6,0,{ry:-.4,f:'smug',p:'cross'});put(K,-.75,.4,{s:.82,ry:.6,f:'ask',p:'plead',nod:-.1,talk:U<.8});cam(0,1.9,lp(5.0,4.5,sm(U/D)),0,1.7,0);light(0,0,5)},
l_kite1(q,U,D){kiteShot(U,{f:'happy',nod:.45});L.flykite(.7,6.2+sn(U*2)*.2,-1.5,.95);L.string([-.06,2.35,.55],[.7,5.9,-1.5]);cam(lp(.6,.2,sm(U/D)),2.4,lp(7.6,7.0,sm(U/D)),.1,3.5,0,56);light(0,0,8)},
l_kite2(q,U,D){const t=1.55,w=U>t?Math.exp(-(U-t)*3):0,j=(U>t&&U<t+.5)?.35*sn((U-t)*PI/.5):0;kiteShot(U,{f:U>t?'shock':'smug',nod:U>t?.2:.45,react:null,jump:j,look:U<t?sn(U*3):0},-.1,.3,-.5*w);L.string([.22,2.45+j,.42],[.55,7,-.6],1.2);if(U>t)say('TUG',.95,2.9,.3,t,1.1);X.shake=.03*w;cam(0,2.1,lp(4.9,4.2,sm(U/D)),.1,2.15,0);light(0,0,5)},
l_slow(q,U,D){const k=sm((U-.3)/(D-.5));put(K,0,0,{f:'worry',nod:lp(.4,-.3,k),p:'fists'});cam(0,lp(2.2,2.45,k),lp(3.3,2.5,k),0,2.15,0,46);light(0,0,4)},
l_up(q,U,D){const k=out(U/.8);const j=U>.95;put(K,0,0,{f:j?'joy':'shock',nod:-.42+(j?ab(sn(U*11))*.15:0),p:j?'hips':'gasp',talk:j,jump:j?ab(sn(U*11))*.1:0,react:.1});S.environmentIntensity=.42+.3*k;L.lamp.position.set(0,5,2.4);L.lamp.intensity=26*k;cam(0,lp(3.4,5.0,sm(U/D)),lp(2.9,3.5,sm(U/D)),0,1.8,0,50);light(0,0,5)},
}}
