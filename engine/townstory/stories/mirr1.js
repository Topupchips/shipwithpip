/* My reflection blinked first, part 1 */
import cast from './mirrcast.js';
export default X=>{const L=cast(X),{T,S,P,K,put,cam,light,say,plane,textTex,face,sm,lp,sn}=X,PI=Math.PI;
L.part('PART 1',{shot:'r_clock',txt:'FOLLOW FOR PART 2',hold:1.7});
const msg=L.G();{const m=plane(msg,2.5,1.5,textTex('CAN WE|TRADE?','#c9ecff','#c2264a',760,456,170),0,2.72,.12);m.material.transparent=true;m.material.opacity=.93}
const R=(o,x=0,z=-1.25)=>L.ref(x,z,{s:.95,settle:0,...o});
return{
r_blink(q,U,D){L.bed(.8);const b=(U>.75&&U<.95)||(U>1.25&&U<1.4);put(K,-.55,1.7,{s:.9,ry:PI-.2,settle:0});R({f:'happy'},.3);P.ref.u.fp.material=face(b?'shut':'o',U>1.7?'smirk':'smile','fr',0);cam(lp(.5,.45,sm(U/D)),2.25,lp(6.6,5.3,sm(U/D)),0,1.95,-1,50);light(0,0,6)},
r_hand(q,U,D){L.bed(.8);put(K,-.3,1.6,{s:.88,ry:PI-.15,p:'idle',p2:'wave',k2:(U-.35)*5});R({f:U>1.6?'smug':'flat',p:'idle',p2:'wave',k2:(U-1.75)*2.2},.35);cam(.9,2.2,lp(7.6,7.0,sm(U/D)),-.1,1.9,-.6,50);light(0,0,6)},
r_smile(q,U,D){L.bed(.55,0,1.6,5);R({f:'joy',tilt:.2*sm((U-1.2)*1.5),nod:.06},0,-1.0);P.ref.u.fp.material=face('o','smile','fr',0);cam(0,2.1,lp(4.3,2.6,sm(U/D)),0,1.95,-1,48);light(0,0,5)},
r_sheet(q,U,D){L.bed(.5);L.clk.visible=true;L.clk.position.set(0,4.95,.25);L.tick(L.clk,U);const k=sm((U-.45)*1.8);R({f:'flat'},.3);L.sheet.visible=true;L.sheet.position.y=lp(4.2,0,k);L.sheet.visible=U>.4;put(K,-.5,1.9,{s:.9,ry:PI-.1,p:k<1?'up':'idle',p2:k<1?null:'hips',k2:(U-1.2)*4});cam(.1,2.6,lp(8.6,8.0,sm(U/D)),0,3.2,0,50);light(0,0,7)},
r_fold(q,U,D){L.bed(.95);L.fold.visible=true;L.fold.position.set(.55,0,1.5);put(K,-.75,1.7,{s:.9,ry:PI-.9,nod:.3,f:'worry',p:'shrug'});cam(lp(1.4,.7,sm(U/D)),2.3,lp(6.9,5.9,sm(U/D)),0,1.5,.3,50);light(0,0,6)},
r_word(q,U,D){L.bed(.75);msg.visible=true;put(K,-.2,1.6,{s:.68,ry:PI,p:'gasp',react:.3});cam(.05,2.0,lp(7.4,6.3,sm(U/D)),0,2.05,0,50);light(0,0,6)},
r_day(q,U,D){L.bed(.65,0,2,6);R({f:'worry',p:'plead',talk:U>.4},0,-.8);say('ONE DAY!',.6,2.95,-.2,D-1.3,.85);cam(lp(.3,0,sm(U/D)),2.1,lp(4.9,4.2,sm(U/D)),0,1.9,-1,50);light(0,0,5)},
r_no(q,U,D){L.indoor();L.dim(.7);L.inn.visible=true;put(K,0,.4,{s:.9,f:'grump',p:'cross',hy:sn(U*9)*.28,talk:U>.4&&U<1});L.lamp.position.set(.5,2.6,3);L.lamp.intensity=6;say('NO.',.5,2.75,.5,.45,1);cam(0,1.95,lp(4.5,4.0,sm(U/D)),0,1.85,0,50);light(0,0,5)},
r_late(q,U,D){L.bed(.4,0,1.5,5);const k=sm((U-1.0)/1.2);R({f:'smug',lean:.22*k,tilt:.14*k,talk:U>.4&&U<D-.9},0,lp(-1.3,-.55,k));cam(0,2.0,lp(4.4,2.9,sm(U/D)),0,1.95,-.8,50);light(0,0,5)},
r_clock(q,U,D){L.indoor();L.night(.6,0x232a55);L.inn.visible=true;const g=L.clkB;g.visible=true;g.position.set(-.65,4.0,-3.1);g.scale.setScalar(1.3);L.tick(g,U);L.postB.visible=true;L.postB.position.set(1.4,2.45,-3.15);L.postB.scale.setScalar(.78);const a=U>D-2.3;put(K,-.35,.5,{s:.9,ry:a?.1:PI-.1,f:'shock',p:a?'gasp':'idle',nod:a?0:-.35,react:a?D-2.3:null});L.lamp.position.set(.4,3.6,1.6);L.lamp.intensity=11;cam(lp(.5,0,sm(U/D)),2.3,lp(6.8,6.3,sm(U/D)),0,2.65,-1,50);light(0,0,7)},
}}
