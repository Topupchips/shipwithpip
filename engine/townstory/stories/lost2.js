/* The lost and found box, part 2 */
import cast from './lostcast.js';
export default X=>{const L=cast(X),{S,P,K,put,light,say,sm,lp,out,sn,school,town}=X,cam=L.cam,PI=Math.PI,B=P.bare;
L.part('PART 2',{shot:'r_end',txt:'FOLLOW FOR MORE',hold:1.2});
const stop=()=>{L.clock.visible=true;L.mh.rotation.z=-1.1};
return{
r_note(q,U,D){L.hallway(.6);L.note.visible=true;L.note.scale.setScalar(.68);L.note.position.set(.5,2.0,.35);L.note.rotation.set(0,-.12,.04);put(B,-.75,-.4,{s:.95,ry:.35,f:'worry',p:'point'});cam(.05,2.1,lp(4.6,4.1,sm(U/D)),.0,1.9,0)},
r_went(q,U,D){put(B,0,lp(-21,-25,U/D),{s:.95,ry:PI,walk:7});cam(lp(1.2,.2,sm(U/D)),1.8,lp(-15.2,-17.2,U/D),0,2.6,-32,54);light(0,-24,11)},
r_empty(q,U,D){L.hallway(.5);const k=sm(U/D);put(B,0,-.5,{s:.92,ry:PI,hy:sn(U*2.4)*.7,f:'worry'});cam(lp(.5,0,k),2.1,lp(4.4,6.2,k),0,1.9,-6,56)},
r_clock(q,U,D){L.hallway(.55);stop();L.clock.position.set(0,2.7,-1);L.mh.rotation.z=-1.1+(U%.8<.12?.06:0);cam(0,2.4,lp(4.6,3.0,sm(U/D)),0,2.6,-1,50)},
r_knock(q,U,D){const t=1.9;const k=[0,.34,.68].reduce((a,o)=>a+(U>t+o?Math.exp(-(U-t-o)*18):0),0);L.down({k:.45});L.bx.position.x=sn(U*60)*.05*k;L.bx.position.y=.05*k;put(B,-.2,-3.0,{s:.92,f:U>t?'shock':'worry',p:U>t?'gasp':'idle',react:t});if(U>t)say('KNOCK KNOCK',.3,2.9,-1.5,t,.72);L.glowin.intensity=2+4*k;cam(lp(.9,.2,sm(U/D)),1.7,lp(5.2,4.3,sm(U/D)),0,1.25,-.8)},
r_open(q,U,D){L.down({k:.35});const k=sm((U-.4)/1.1);L.glowin.intensity=22*k+3;put(B,0,-1.15,{s:.95,f:k>.5?'shock':'worry',nod:.42,p:'idle',p2:'gasp',k2:(U-1)*4});cam(.1,lp(2.5,2.3,k),lp(5.2,3.9,sm(U/D)),0,1.6,-.6)},
r_class(q,U,D){L.indoor();L.pit.visible=true;L.night(.75,0xfff6da);S.fog.near=20;S.fog.far=90;const t=.3;[['teacher',0,-2.3,0,1.0],['pal',-2.35,-.5,PI/2,.95],['d',2.35,-.4,-PI/2,.95],['a',-1.2,-2.5,.35,.92],['c',1.25,-2.5,-.35,.92]].forEach(([k,x,z,ry,s],i)=>{put(P[k],x,z,{s,y:2.6,ry,lean:.75,nod:.45,f:i?'ask':'shock',p:'idle',talk:i==0&&U>1.4,hy:sn(U*2+i)*.1});P[k].u.blob.visible=false});L.lamp.position.set(0,2.2,0);L.lamp.intensity=14;cam(sn(U)*.05,.35,1.05,0,5.2,-1.35,72);light(0,0,8)},
r_there(q,U,D){L.down({k:1});const k=out((U-.15)*2.2);put(B,0,-.02,{s:.9,y:lp(-1.6,.12,k),f:'shock',p:'up',p2:'shrug',k2:(U-1)*3});put(P.teacher,-1.5,-.6,{ry:.8,f:'happy',p:'hips',talk:U>.4&&U<2});put(P.pal,1.5,-.7,{ry:-.7,f:'joy',p:'up',jump:Math.abs(sn(U*9))*.2});cam(0,2.3,lp(6.3,5.5,sm(U/D)),0,1.75,-.2)},
r_lost(q,U,D){L.hallway(.9);put(P.teacher,.0,0,{f:U>1.3?'ask':'happy',talk:U>.2,p:'idle',tilt:.06});say('SINCE YESTERDAY.',0,2.95,.2,1.3,.8);cam(0,2.1,lp(4.6,3.9,sm(U/D)),0,2.0,0)},
r_write(q,U,D){L.hallway(.75);L.note.visible=true;L.note.position.set(.45,1.95,.6);L.note.scale.setScalar(.66);L.note.rotation.set(0,-.1,.03);put(B,-.75,.15,{s:.95,ry:.5,f:'flat'});B.u.RA.rotation.set(-1.7+sn(U*16)*.08,0,-.1+sn(U*11)*.12);cam(0,2.05,lp(4.8,4.2,sm(U/D)),0,1.85,0)},
r_drop(q,U,D){L.down({k:.6});L.glowin.intensity=8;const k=sm((U-.5)/1.0);L.note.visible=k<.98;L.note.scale.setScalar(.5);L.note.position.set(sn(U*5)*.12*(1-k),lp(2.1,.4,k),.1);L.note.rotation.set(-.5,0,sn(U*6)*.2);put(B,0,-1.2,{s:.95,f:'flat',nod:.35});B.u.RA.rotation.set(-1.4,0,-.15);B.u.LA.rotation.set(0,0,-.1);cam(.1,2.3,lp(5.1,4.4,sm(U/D)),0,1.55,-.4)},
r_end(q,U,D){L.hallway(.8);const a=U>q;put(B,0,0,{f:a?'smug':'flat',p:'idle',p2:a?'shrug':null,k2:(U-q)*5,react:q,look:0});cam(0,2.1,lp(4.5,3.4,sm(U/D)),0,2.0,0)},
}}
