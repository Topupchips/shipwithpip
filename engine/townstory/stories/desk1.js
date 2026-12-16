/* The empty desk, part 1 */
import cast from './deskcast.js';
export default X=>{const L=cast(X),{S,P,K,put,cam,light,say,sm,lp,out,sn,box,plane,textTex}=X,PI=Math.PI;
L.part('PART 1',{shot:'d_here',txt:'FOLLOW FOR PART 2',hold:1.5});
const back=L.page('BEST|FRIENDS|FOREVER',150);const pics=L.G();
const mine=(x,z)=>{L.desk.visible=L.chair.visible=true;L.desk.position.set(x,0,z);L.chair.position.set(x,0,z-.75)};
const photo=(z=0)=>{L.indoor();L.wall.visible=L.frame.visible=true;[['a',-1.75,-1.2],['b',-.6,-1.5],['c',.6,-1.5],['d',1.75,-1.2]].forEach(([k,x,zz])=>put(P[k],x,zz,{s:.9,f:'happy'}));put(K,-.48,-.4,{s:.86,f:'joy',p:'idle',tilt:.1});put(P.milo,.48,-.4,{s:.86,f:'joy',p:'wave',tilt:-.1});light(0,-1,6)};
return{
d_rule(q,U,D){L.cls(.85);L.b1.visible=true;L.kids(i=>({f:['happy','flat','ask','happy','flat'][i]}));mine(0,.6);L.desk.scale.setScalar(1.05);L.lamp.position.set(0,2.6,1.2);L.lamp.intensity=9;cam(lp(.8,.1,sm(U/D)),2.5,lp(6.4,5.2,sm(U/D)),0,lp(1.9,1.6,sm(U/D)),-.4)},
d_why(q,U,D){L.cls(.5);mine(0,0);L.row.visible=false;L.lamp.position.set(0,3.2,.6);L.lamp.intensity=14;cam(lp(-1.4,1.0,sm(U/D)),2.1,lp(4.6,3.8,sm(U/D)),0,.95,-.2)},
d_call(q,U,D){L.cls(.95);L.b1.visible=true;L.row.visible=false;put(P.teacher,0,-.8,{f:'happy',p:'chin',talk:U>1.0&&U<2.2});say('MILO?',.1,3.15,-.5,q,1.05);cam(0,2.1,lp(5.0,4.2,sm(U/D)),0,2.0,-.8)},
d_none(q,U,D){L.cls(.8);L.kids(i=>({f:'flat',hy:sn(U*2+i)*.35,look:sn(U*2+i)>0?1:-1}));mine(0,.6);cam(0,2.3,lp(5.9,5.3,sm(U/D)),0,1.7,-.5)},
d_who(q,U,D){L.cls(.95);L.row.visible=false;put(K,-.8,.3,{s:.85,ry:.6,f:'ask',p:'point',talk:U<1.4});put(P.teacher,.75,0,{ry:-.5,f:U>1.9?'ask':'happy',p:U>1.9?'shrug':'idle'});if(U>1.9)say('WHO?',.7,3.1,.2,1.95,1.05);cam(0,2.05,lp(5.4,4.8,sm(U/D)),0,1.8,0)},
d_photo(q,U,D){photo();cam(lp(-.9,0,sm(U/D)),2.1,lp(7.6,6.6,sm(U/D)),0,2.1,-.5)},
d_boy(q,U,D){photo();const k=sm(U/(D*.8));cam(lp(0,.25,k),lp(2.1,1.95,k),lp(5.4,2.9,k),lp(0,.28,k),lp(2.0,1.8,k),-.4,50)},
d_back(q,U,D){L.cls(.5);L.row.visible=false;back.visible=true;const f=sm(U/.5);back.scale.setScalar(.8);back.position.set(0,2.2,.4);back.rotation.set(0,(1-f)*PI*.5,sn(U)*.02);L.lamp.position.set(0,2.6,2.6);L.lamp.intensity=7;cam(0,2.2,lp(4.4,3.8,sm(U/D)),0,2.1,0)},
d_today(q,U,D){L.cls(.7);L.b1.visible=true;L.row.visible=false;put(P.teacher,0,-.8,{f:'happy',p:'chin',talk:U>q-.3&&U<q+.4});say('MILO?',.1,3.15,-.5,q,1.05);cam(0,2.1,lp(4.6,4.0,sm(U/D)),0,2.0,-.8)},
d_here(q,U,D){L.cls(.45);const a=U>q;mine(.55,.2);L.row.visible=false;put(K,-.75,-.35,{s:.85,f:a?'shock':'worry',ry:a?.5:.1,react:q,p:a?'gasp':'idle'});if(a)say('HERE.',.55,1.85,-.2,q,1.1);L.chair.position.z-=a?.12*sm((U-q)*4):0;L.lamp.position.set(.6,2.8,1.0);L.lamp.intensity=10;cam(lp(0,.15,sm(U/D)),1.9,lp(5.2,4.2,sm(U/D)),lp(-.1,.1,sm(U/D)),1.45,-.2)},
}}
