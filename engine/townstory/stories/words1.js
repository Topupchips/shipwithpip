/* One hundred words a day, part 1 */
import cast from './wordcast.js';
export default X=>{const L=cast(X),{S,P,K,put,cam,light,say,sm,lp,out,sn,spring,extras}=X,PI=Math.PI,ab=Math.abs;
L.part('PART 1',{shot:'w_open',txt:'FOLLOW FOR PART 2',hold:1.5});L.tagged();
const sg=L.board('SAVING|THEM',150);const red=['#d1262e','#ffffff'];
return{
w_rule(q,U,D){extras(2);const n=Math.max(0,100-Math.floor(U/D*23));put(P.a,-.65,0,{ry:.4,f:'joy',talk:1,p:'point',nod:sn(U*9)*.06});put(P.b,.75,-.1,{ry:-.45,f:'happy',p:'idle'});L.tag(n,-.6,3.0,0,1.5);L.tag(31,.85,2.95,-.1,1.15);cam(lp(.5,.05,sm(U/D)),2.1,lp(5.9,5.1,sm(U/D)),.05,2.05,0);light(0,-1,6)},
w_out(q,U,D){const t=.75,n=U<.25?2:U<t?1:0;put(P.a,0,0,{f:U>t?'shock':'joy',talk:U<t,p:U>t?'gasp':'point',react:t});if(U<t)say(U<.25?'and':'then',.8,2.5,.4,0,.7);L.tag(n,0,3.1,0,1.7,...(n?[]:red));cam(0,2.15,lp(4.4,3.8,sm(U/D)),0,2.15,0);light(0,0,5)},
w_teach(q,U,D){L.indoor();L.cls.visible=true;put(P.teacher,-.2,-.9,{f:'flat',p:'idle',ry:.1});L.tag(0,-.2,2.55,-.5,1.1,...red);const k=ab(sn(U*5));P.teacher.u.RA.rotation.set(-1.4,0,2.0+k*.15);P.teacher.u.RA.e.rotation.set(0,0,0);[[P.c,-1.0],[P.e,1.0]].forEach(([p,x],i)=>put(p,x,1.9,{s:.8,ry:PI-x*.15,p:i?'shrug':'chin'}));cam(lp(-.4,.1,sm(U/D)),2.4,lp(6.0,5.3,sm(U/D)),0,2.15,-1);light(0,0,6)},
w_rich(q,U,D){put(P.mayor,0,0,{s:1.1,f:'smug',talk:1,p:'hips',p2:'shrug',k2:(U-1.2)*3});L.tag('1,000,000',0,3.75,0,1.25,'#ffd34d','#25222f');cam(0,2.0,lp(5.2,4.6,sm(U/D)),0,2.15,0);light(0,0,5)},
w_soup(q,U,D){put(P.mayor,0,-.4,{s:1.1,f:'joy',talk:1,p:'shrug',nod:sn(U*8)*.06});[[P.b,-1.35,.35],[P.c,1.35,-.35],[P.d,-.75,.2]].slice(0,2).forEach(([p,x,r],i)=>put(p,x,.3,{s:.9,ry:r,f:'flat',tilt:.22*sm(U/D)*(i?1:-1),nod:.25*sm(U/D)}));say(['SOUP...','MORE SOUP...','AND THEN, SOUP'][Math.min(2,Math.floor(U/D*3))],.1,3.5,0,0,.8);cam(0,2.1,lp(5.9,5.3,sm(U/D)),0,2.0,0);light(0,0,6)},
w_girl(q,U,D){put(P.quin,.0,0,{s:.88,f:'flat',p:'idle',look:U>1.3?1:0});put(P.a,-1.9,-2.2,{ry:.6,f:'joy',talk:1});put(P.d,1.9,-2.3,{ry:-.6,f:'joy',talk:1});cam(lp(-.4,.1,sm(U/D)),1.9,lp(5.0,4.0,sm(U/D)),0,1.8,0);light(0,0,6)},
w_why(q,U,D){const a=U>1.45;put(K,-.95,.1,{s:.85,ry:.7,f:'ask',p:'point',talk:U<1.2});if(a){L.hold(P.quin,sg,.65,0,{s:.88,f:'smug',ry:0},lp(.6,1.35,out((U-1.45)*4)))}else put(P.quin,.65,0,{s:.88,f:'flat',ry:-.3});cam(0,1.9,lp(5.2,4.5,sm(U/D)),0,1.7,0);light(0,0,5)},
w_math(q,U,D){put(P.quin,0,0,{s:.88,f:U>1.6?'smug':'flat',p:'idle'});const n=Math.round(365000*out(U/(D-.7)));L.tag(n.toLocaleString('en-US'),0,3.0,0,1.5);cam(0,lp(1.8,1.5,sm(U/D)),lp(4.6,3.9,sm(U/D)),0,2.05,0);light(0,0,5);X.shake=.012*sm(U/D)},
w_law(q,U,D){L.stage.visible=L.mic.visible=true;L.stage.position.set(0,0,-1.5);L.mic.position.set(.0,1.02,-.75);put(P.mayor,0,-1.5,{y:1.02,s:1.05,f:'grump',talk:1,p:'fists'});['a','b','c','d'].forEach((k,i)=>put(P[k],(i-1.5)*1.0,1.6,{s:.72,ry:PI,nod:-.15}));say('ALL WORDS ARE MINE!',0,4.35,-1,1.6,.72);cam(lp(.6,0,sm(U/D)),2.6,lp(7.4,6.6,sm(U/D)),0,2.6,-1.2);light(0,0,7)},
w_quiet(q,U,D){L.crowd(-.3,i=>({f:'worry',p:i%2?'idle':'plead',nod:.15}));[0,1,2,3,4,5,6].forEach(i=>L.tag(0,(i-3)*.92,2.85,-.3-(i%2)*.75,.62,...red));cam(lp(-1,1,sm(U/D)),2.0,lp(5.6,5.2,sm(U/D)),lp(-.4,.4,sm(U/D)),1.95,-.5);light(0,0,7)},
w_open(q,U,D){const k=sm((U-.2)/1.0);L.crowd(-1.6,i=>({f:U>1?'shock':'worry',hy:(3-i)*.12,p:'idle'}));put(P.quin,0,lp(-.9,.9,k),{s:.9,walk:k<1?6:0,f:U>1.5?'shout':'grump',react:1.5});L.tag('365,000',0,2.95,lp(-.9,.9,k),1.15);const z=sm((U-1.2)/1.5);cam(0,lp(2.1,2.0,z),lp(5.8,3.6,z),0,lp(1.9,1.95,z),0);light(0,0,6)},
}}
