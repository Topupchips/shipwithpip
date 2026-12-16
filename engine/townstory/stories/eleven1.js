/* Eleven houses, part 1 */
import cast from './elevcast.js';
export default X=>{const L=cast(X),{S,P,K,put,cam,light,say,sm,lp,out,sn,trees}=X,PI=Math.PI;
L.part('PART 1',{shot:'e_wrong',txt:'FOLLOW FOR PART 2',hold:1.6});
const kn=(U,t)=>[0,.34,.68].reduce((a,o)=>a+(U>t+o?Math.exp(-(U-t-o)*22):0),0);
return{
e_ten(q,U,D){L.street(.55);L.dark.visible=true;L.dark.position.set(0,0,-24);L.lit(L.dark,U>.4&&sn(U*31)>-.6);const z=lp(5.5,4.3,U/D);put(K,-.5,z,{s:.85,ry:PI-.3,f:'ask',p:'point'});cam(.3,1.9,z+4.4,0,2.3,-10,52);light(0,0,12)},
e_eleven(q,U,D){L.street(.45);L.dark.visible=true;L.dark.position.set(0,0,-18);L.lit(L.dark,0);X.shake=.04*Math.exp(-U*5);const c=sm(U/D);cam(lp(1.2,0,c),lp(1.2,1.8,c),lp(3,-5.5,c),0,2.9,-18,54);light(0,-16,11)},
e_same(q,U,D){L.indoor();L.lawn.visible=true;L.night(.5,0x141a3c);L.mine.visible=L.dark.visible=true;L.mine.position.set(-3.3,0,-4);L.dark.position.set(3.3,0,-4);L.lit(L.dark,0);put(K,0,3.2,{s:.85,ry:PI,nod:-.1,hy:sn(U*2.6)*.6});cam(0,2.3,lp(12.4,11.4,sm(U/D)),0,2.6,-3,50);light(0,0,12)},
e_light(q,U,D){L.indoor();L.lawn.visible=true;L.night(.4,0x141a3c);L.dark.visible=true;L.dark.position.set(-.8,0,-2);const on=U>1.15;L.lit(L.dark,on);if(on){L.lamp.position.set(1.2,2.4,2.4);L.lamp.intensity=10}const c=sm((U-.9)/(D-.9));cam(lp(0,1.1,c),lp(2.3,2.5,c),lp(10.5,5.6,c),lp(-.5,1.15,c),lp(2.9,2.4,c),-.5,50);light(0,0,9)},
e_boy(q,U,D){L.indoor();L.night(.3,0x141a3c);L.win.visible=true;const k=sm((U-.2)/1.1);put(P.boy,lp(-2.4,0,k),-1.1,{y:.35,s:1,f:'flat',walk:k<1?5:0,ry:k<1?.9:0});L.lamp.position.set(0,2.6,1.6);L.lamp.intensity=3;cam(0,2.3,lp(6.2,5.2,sm(U/D)),0,2.4,0,50);light(0,0,6)},
e_wave(q,U,D){L.street(.5);put(K,0,0,{s:.85,f:U>.8?'worry':'ask',p:'idle',p2:'wave',k2:(U-.75)*2});L.lamp.position.set(.6,2.6,2.5);L.lamp.intensity=8;cam(.1,1.9,lp(4.6,4.1,sm(U/D)),0,1.75,0);light(0,0,5)},
e_first(q,U,D){L.indoor();L.night(.3,0x141a3c);L.win.visible=true;put(P.boy,0,-.9,{y:.35,f:U>1.1?'joy':'flat',p:'wave',tilt:U>1.1?.22*sm((U-1.1)*3):0});L.lamp.position.set(0,2.6,1.8);L.lamp.intensity=4;cam(0,2.4,lp(4.8,3.3,sm(U/D)),0,2.5,0,50);light(0,0,6)},
e_mom(q,U,D){L.inside(.75);L.leaf.rotation.y=0;put(K,-.75,.4,{s:.85,ry:.6,f:'worry',p:'point',talk:U<1.1});put(P.mom,.75,0,{ry:-.5,f:U>1.2?'happy':'ask',p:'hips',talk:U>1.6});say('WHAT HOUSE?',.6,2.75,.3,1.7,.85);cam(0,2.0,lp(5.6,5.0,sm(U/D)),0,1.85,0);light(0,0,5)},
e_smile(q,U,D){L.inside(.5);put(P.mom,0,0,{f:'happy',p:'idle',tilt:.16*sm(U/D),hy:0});L.lamp.position.set(0,.7,2.2);L.lamp.intensity=7;cam(0,2.2,lp(4.2,2.9,sm(U/D)),0,2.15,0,50);light(0,0,5)},
e_knock(q,U,D){L.inside(.4);const k=kn(U,1.75);L.leaf.position.z=-3.08+k*.05;X.shake=k*.025;put(K,-.5,1.0,{s:.85,ry:PI-.25,f:'shock',react:1.75,p:U>1.75?'gasp':'idle'});if(U>1.75)say('KNOCK KNOCK',.5,3.0,-2.6,1.75,.75);cam(.3,1.9,lp(6.2,5.3,sm(U/D)),0,1.9,-2);light(0,0,6)},
e_open(q,U,D){L.inside(.4);const k=sm((U-.25)/.7);L.leaf.rotation.y=-k*1.9;put(P.mom2,.05,-3.0,{s:.98,f:'worry',p:'plead'});P.mom2.visible=U>.28;put(K,-.95,.9,{s:.85,ry:PI-.5,f:'shock',p:'idle'});L.lamp.position.set(.3,2.4,-.9);L.lamp.intensity=6*k+2;const c=sm(U/D);cam(lp(.7,.35,c),1.9,lp(4.6,2.4,c),.05,1.8,-3);light(0,-1,6)},
e_wrong(q,U,D){const a=q-.1;if(U<a){L.inside(.45);L.leaf.rotation.y=-1.9;put(P.mom2,.05,-2.6,{f:'shock',p:'plead',talk:U>.5,lean:.1});L.lamp.position.set(.2,2.5,-.6);L.lamp.intensity=8;cam(.05,2.1,lp(1.4,.6,sm(U/a)),.05,2.05,-3,50);light(0,-1,5)}else{const u=U-a;L.inside(.4);L.leaf.rotation.y=-1.9;put(P.mom,.85,-1.5,{f:'happy',p:'idle',ry:-.2,tilt:.2});put(K,-.25,.8,{s:.85,f:'shock',react:a,look:u>.7?1:0,p:'gasp'});L.lamp.position.set(0,1.4,2.8);L.lamp.intensity=7;cam(0,1.95,lp(4.6,3.9,sm(u/1.8)),.1,1.8,0);light(0,0,5)}},
}}
