/* In this town, nobody is allowed to win. The mayor made the rule because nobody would play with a kid who always won. */
import lib from './lib.js';
export default X=>{const L=lib(X),{P,K,box,grp,plane,textTex,shape,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,abs=Math.abs,{cyl,sph}=L;
L.add('boy',{skin:0xf5bd96,shirt:0x34324a,pants:0x34324a,suit:1,top:1,shoe:0x7a431f,hair:0x4a2f22});
L.add('babe',{skin:0xf5bd96,shirt:0xffffff,pants:0xffffff,top:1,sf:'st',hair:0x4a2f22});
const G0=0xffc93c,sit=p=>{p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4};
const cup=(p,x,y,z,s=1,c=G0)=>{const g=grp(p);g.position.set(x,y,z);g.scale.setScalar(s);box(g,.5,.18,.4,0x5a3a2a,0,.09,0,.03);cyl(g,.06,.12,.24,c,0,.29,0);cyl(g,.3,.13,.42,c,0,.6,0);for(const k of[-1,1])box(g,.1,.26,.08,c,k*.33,.63,0,.03);return g};
/* finish: posts, checker banner, tape */
const fin=L.G();for(const s of[-1,1])box(fin,.16,4.3,.16,0xffffff,s*2.3,2.15,0,.03);box(fin,4.9,.9,.1,0xffffff,0,4.1,0,.03);plane(fin,4.7,.75,textTex('FINISH','#22202a','#ffffff',1280,204,160),0,4.1,.07);
for(let i=0;i<14;i++)for(let j=0;j<2;j++)box(fin,.34,.03,.34,(i+j)%2?0x22202a:0xffffff,(i-6.5)*.34,.03,j*.34-.17,.004);
const tape=L.G();box(tape,4.5,.16,.04,0xea3a30,0,0,0,.01);
const torn=L.G(),tt=[-1,1].map(s=>{const g=grp(torn);g.position.set(s*2.25,1.15,0);box(g,.14,1.1,.04,0xea3a30,0,-.5,0,.01);return g});
const finish=(z,broke=0)=>{fin.visible=true;fin.position.z=z;if(broke){torn.visible=true;torn.position.z=z;tt.forEach((g,i)=>g.rotation.z=(i?1:-1)*-1.2*Math.exp(-broke*3)+sn(broke*5)*.08)}else{tape.visible=true;tape.position.set(0,1.15,z)}};
const conf=(t,z=0)=>X.conf.forEach((m,i)=>{if(t<0)return;m.visible=true;const v=t*1.8+i*.41;m.position.set(sn(i*7.1)*2.8,6-(v%6),z-.6+Math.cos(i*3.3)*1.8);m.rotation.set(t*5+i,t*3,i)});
/* snow on heads */
const snow=L.G();box(snow,60,.1,60,0xf4f9ff,0,.02,-10,.01);const caps=['a','d','c'].map(()=>{const g=L.G();box(g,.95,.3,.85,0xffffff,0,.15,0,.12);box(g,.6,.25,.5,0xffffff,0,.36,0,.1);return g});
const day=L.sign('DECEMBER',2.5,.6,'#ffffff','#3487ea');
/* football */
const ball=L.G();sph(ball,.3,0xffffff,0,.3,0);for(let i=0;i<7;i++){const a=i*2.4,y=.3+sn(i*1.7)*.2;sph(ball,.085,0x22202a,Math.cos(a)*.23,y,sn(a)*.2+.02)}
const score=L.sign('0 : 0|YEAR 9',3.0,1.5,'#1f3b2d','#ffe26b',S(),120);function S(){return X.S}
const goal=L.G();for(const s of[-1,1])box(goal,.12,2.2,.12,0xffffff,s*1.9,1.1,0,.03);box(goal,3.9,.12,.12,0xffffff,0,2.2,0,.03);
/* chairs */
const hall=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);
const chs=[];for(let i=0;i<9;i++){const g=L.G(),c=L.HC[i%6];box(g,.75,.12,.7,c,0,.6,0,.04);box(g,.75,.85,.12,c,0,1.05,-.32,.04);for(const a of[-1,1])for(const b of[-1,1])box(g,.09,.58,.09,0x6b4a36,a*.3,.29,b*.28,.02);chs.push(g)}
/* door wall */
const wall=L.rm(0xbfd8f2,0xb98a5c,0xffffff,0xc99b6d);const dr=L.G();box(dr,2.0,3.3,.1,0xffffff,0,1.6,-3.24,.02);const gl=new X.T.Mesh(new X.T.PlaneGeometry(1.6,3),L.glow(0xffe58a));gl.position.set(0,1.5,-3.17);dr.add(gl);const hinge=grp(dr);hinge.position.set(-.8,0,-3.1);box(hinge,1.6,3,.12,0x6a3fa0,.8,1.5,0,.03);sph(hinge,.09,0xffe26b,1.4,1.4,.12);
const ds=L.sign('KEEP OUT',1.9,.6,'#ea3a30','#ffffff');
/* trophy room */
const vault=L.G();box(vault,16,.2,20,0x8a5ac0,0,-.1,0,.02);box(vault,16,12,.2,0x4b2f86,0,6,-4.6,.02);for(let r=0;r<7;r++){box(vault,13,.12,.9,0x7a4a2c,0,.9+r*1.15,-4,.02);for(let i=0;i<13;i++)cup(vault,(i-6)*.95,.96+r*1.15,-4,.85+((i*7+r*3)%4)*.07)}
for(const s of[-1,1])for(let i=0;i<16;i++)cup(vault,s*(1.7+(i%4)*.75),0,-3.0+Math.floor(i/4)*.85,1.0+((i*5)%3)*.16);
/* best baby */
const ped=L.G();box(ped,2.1,1.1,1.0,0xffffff,0,.55,0,.04);const bb=L.sign('BEST BABY',2.3,.65,'#ffd34d','#4b2f86');
/* podium 2 1 3 */
const pod=L.G();[[0,1.3,'1',0xffd34d,'#ffd34d'],[-1.4,.8,'2',0xdfe5ee,'#dfe5ee'],[1.4,.5,'3',0xe0a070,'#e0a070']].forEach(([x,h,n,c,cs])=>{box(pod,1.4,h,1.1,c,x,h/2,0,.03);plane(pod,.45,.45,textTex(n,cs,'#4b2f86',128,128,110),x,h-.28,.56)});
const gcup=cup(L.G(),0,0,0,1.1);const gc=gcup.parent;
const flag=L.G();box(flag,.1,3.4,.1,0xffffff,0,1.7,0,.02);box(flag,1.2,.75,.05,0xea3a30,.65,2.95,0,.02);
const sb=L.sign('MAYOR 400|ME 0',3.1,1.5,'#22202a','#ffd928',X.S,94);
L.follow('g_end');
return{
g_rule(q,U,D){finish(1.0);[['a',-1.12,'joy','point'],['mail',-.02,'worry','shrug'],['d',1.12,'joy','plead']].forEach(([k,x,f,p],i)=>put(P[k],x,.45+sn(U*2+i)*.03,{f,p,lean:-.16+Math.exp(-U*5)*.4,ry:i==0?.5:i==2?-.5:0,hy:i==1?sn(U*3)*.5:0,talk:i!=1&&sn(U*3+i*2)>0}));say('NO, AFTER YOU!',.0,3.05,.6,.15,.95);cam(lp(.5,0,sm(U/D)),2.0,lp(7.9,7.1,sm(U/D)),0,2.2,0);light(0,0,7)},
g_may(q,U,D){finish(1.0);snow.visible=day.visible=true;day.position.set(0,3.45,1.1);const xs=[-1.12,0,1.12];['a','mail','d'].forEach((k,i)=>{put(P[k],xs[i],.45,{f:i==1?'worry':'flat',p:'cross',tilt:i==0?.18:0,hy:i==2?-.2:0});const c=caps[i];c.visible=true;c.position.set(xs[i],2.5,.43)});X.conf.forEach((m,i)=>{});cam(lp(-.3,.1,sm(U/D)),1.9,lp(7.9,7.2,sm(U/D)),0,2.15,0);light(0,0,7)},
g_tie(q,U,D){L.indoor();X.clouds.visible=true;L.lawn.visible=goal.visible=ball.visible=score.visible=true;goal.position.set(0,0,-2.6);score.position.set(0,4.7,-3);ball.position.set(0,0,1.1);[['c',-1.05,.8,.6],['e',1.05,.8,-.6]].forEach(([k,x,z,ry],i)=>put(P[k],x,z,{ry,f:i?'joy':'happy',p:'point',p2:'shrug',k2:sn(U*2.4+i*3)*4,talk:sn(U*2.4+i*3)>0,nod:.1}));put(P.x2,0,-2.3,{f:'flat',p:'chin',tilt:.15,s:.9});say('YOU KICK IT.',0,2.75,.9,.3,.85);cam(lp(.4,0,sm(U/D)),1.9,lp(7.5,6.9,sm(U/D)),0,2.3,0);light(0,0,7)},
g_chair(q,U,D){L.indoor();hall.visible=true;chs.forEach((g,i)=>{g.visible=true;const r=i<4?0:1,n=r?5:4,j=r?i-4:i;g.position.set((j-(n-1)/2)*(r?1.15:1.0),r?.45:0,r?-1.5:.5)});const h=Math.exp(-U*7)*.4;put(K,-.5,.52,{s:.8,y:.06+h,f:'flat',p:'idle',look:U>1.4?1:0});sit(K);put(P.teacher,.5,.52,{s:.8,y:.06+h,f:'joy',p:'up',talk:1});sit(P.teacher);say('A TIE! AGAIN!',.35,2.75,.5,D*.45,.95);cam(0,3.5,lp(5.2,8.2,sm(U/(D*.8))),0,1.45,0);light(0,0,6)},
g_door(q,U,D){L.indoor();wall.visible=dr.visible=ds.visible=true;ds.position.set(0,3.75,-3.2);hinge.rotation.y=-.75*sm(U*1.2);const z=lp(0,1.0,0);put(P.mayor,lp(.4,3.0,U/D),-1.2,{ry:PI/2-.35,walk:8,f:'happy'});put(K,-1.0,.4,{s:.82,ry:U>D*.55?.95:.5,f:U>D*.55?'ask':'happy',p:'idle',p2:'chin',k2:(U-D*.55)*5,hy:.25});cam(lp(.2,-.1,sm(U/D)),2.0,lp(6.9,6.3,sm(U/D)),0,1.95,-1);light(0,-1,6)},
g_trop(q,U,D){L.indoor();vault.visible=true;const c=sm(U/(D*.8));put(K,0,.2,{s:.8,ry:PI,p:'gasp',nod:-.3*c});cam(lp(.5,0,c),lp(1.8,3.3,c),lp(3.2,8.6,c),0,lp(2.0,3.7,c),-3,52);light(0,-1,10)},
g_baby(q,U,D){L.indoor();vault.visible=ped.visible=bb.visible=true;bb.position.set(.15,3.75,-.2);ped.position.set(.45,0,.3);P.babe.visible=true;put(P.babe,.45,.3,{s:.62,y:.72,f:'smug',p:'up'});sit(P.babe);put(K,-1.15,.4,{s:.8,ry:.4,f:'flat',p:'idle',look:U>.9?0:1,hy:U>.9?-.3:.2});cam(lp(.2,0,sm(U/D)),1.9,lp(6.6,6.0,sm(U/D)),0,2.1,0);light(0,0,6)},
g_won(q,U,D){pod.visible=true;pod.position.set(0,0,-.3);put(P.boy,0,-.3,{s:.72,y:1.3,f:'joy',p:'up',jump:abs(sn(U*7))*.12});[['x1',-1.4,.8,'grump'],['d',1.4,.5,'flat']].forEach(([k,x,y,f],i)=>put(P[k],x,-.3,{s:.72,y,f,p:'cross',ry:i?-.2:.2,hy:i?-.3:.3}));conf(U,-.6);cam(lp(.3,0,sm(U/D)),2.0,lp(6.9,6.3,sm(U/D)),0,1.95,0);light(0,0,7)},
g_alone(q,U,D){ball.visible=true;ball.position.set(.75,0,1.0);put(P.boy,0,.8,{s:.72,f:U>1?'worry':'happy',p:'wave',p2:'idle',k2:(U-1.2)*4,nod:.16*sm((U-1.2)*2),hy:lp(.4,0,sm(U-1))});[['x1',-1.5,-1],['d',1.5,1],['c',-.6,-1]].forEach(([k,x,d],i)=>put(P[k],x+d*U*.15,-1.6-i*.4-U*1.5,{s:.72,ry:PI,walk:7}));cam(0,1.7,lp(4.6,6.2,sm(U/D)),0,1.6,0);light(0,-1,8)},
g_race(q,U,D){flag.visible=true;flag.position.set(.0,0,-5);put(K,-.75,.4,{s:.84,ry:.5,f:'joy',p:'point',talk:U>.5&&U<D-.6,lean:.1});put(P.mayor,.75,.0,{ry:-.45,f:U>1.4?'ask':'worry',p:'idle',p2:'gasp',k2:(U-1.3)*5,nod:.12});say('RACE ME!',-.5,2.75,.5,.55,.95);cam(lp(-.2,.1,sm(U/D)),2.0,lp(6.4,5.8,sm(U/D)),.05,2.1,0);light(0,0,6)},
g_stop(q,U,D){const Z=1.2,t=D*.42,m=U<t,z=lp(-11,Z-.62,Math.min(1,U/t)),kz=lp(-14,Z-2.1,Math.min(1,U/(D*.62)));finish(Z);put(P.mayor,.35,z,{run:m?15:0,f:m?'joy':'worry',p:'idle',p2:m?null:'plead',k2:(U-t)*5,nod:m?0:.14,lean:m?0:.3*Math.exp(-(U-t)*5),hy:m?0:-.35*sm((U-t-.4)*3)});put(K,-1.0,kz,{s:.82,run:U<D*.62?14:0,f:'ask',p:'idle'});cam(lp(1.5,.5,sm(U/D)),1.9,Z+lp(5.6,4.4,sm(U/D)),.05,1.95,Z-1);light(0,0,8)},
g_push(q,U,D){const Z=.4,a=U>q,r=Math.max(0,U-q),k=a?1-Math.exp(-r*6):0;finish(Z,r);put(P.mayor,.35,lp(Z-.5,Z+.95,k),{f:a?(r>.7?'shock':'shock'):'worry',p:a?'gasp':'plead',lean:a?.35*Math.exp(-r*3):0,jump:a?abs(sn(Math.min(r*6,PI)))*.2:0});put(K,-.6,lp(Z-1.9,Z-1.15,sm(U/q))+k*.3,{s:.84,ry:.45,f:a?'joy':'smug',walk:U<q-.15?7:0,p:'plead',p2:a?'up':null,k2:(r-.4)*5});conf(r-.15>0?r-.15:-1,Z);cam(lp(-2.6,-2.1,sm(U/D)),2.1,Z+lp(6.2,6.0,sm(U/D)),.05,1.9,Z-.1);light(0,0,8)},
g_again(q,U,D){const a=U>q;finish(-1.6,3);put(P.mayor,.7,0,{ry:-.4,f:a&&U>q+.3?'joy':'worry',p:'idle',p2:a?'up':null,k2:(U-q-.3)*6,nod:a?0:.14,hy:-.15,react:q+.3});put(K,-.75,.35,{s:.84,ry:.45,f:a?'joy':'happy',p:'hips',p2:'point',k2:(U-q+.4)*6,talk:U>q-.6&&U<q+.1,react:q-.35});say('AGAIN?',-.55,2.75,.4,q-.4,1);cam(0,2.0,lp(6.4,5.5,sm(U/D)),0,2.05,0);light(0,0,6)},
g_now(q,U,D){gc.visible=true;[['a',-1.9,-.9],['d',1.9,-.9],['teacher',-1.05,-1.5],['c',1.05,-1.5]].forEach(([k,x,z],i)=>put(P[k],x,z,{f:'joy',p:'up',jump:abs(sn(U*8+i))*.2,ry:-x*.12}));put(P.mail,0,.5,{f:'joy',p:'up',jump:abs(sn(U*6))*.16});gc.position.set(0,2.62+abs(sn(U*6))*.16,.5);say('I WON! IN DECEMBER!',0,4.0,.5,.4,.8);conf(U,-.3);cam(lp(-.4,.1,sm(U/D)),2.1,lp(7.2,6.6,sm(U/D)),0,2.35,0);light(0,0,8)},
g_end(q,U,D){sb.visible=gc.visible=true;sb.position.set(-.1,5.15,-1.5);const e=D-1.5,a=U>e;put(P.mayor,.85,-.3,{ry:-.2,f:'joy',p:'up',jump:abs(sn(U*7))*.22,talk:a});put(K,-.85,.6,{s:.84,ry:.2,f:U>2.2?'flat':'worry',p:'idle',p2:'cross',k2:(U-2)*4,nod:.1,lean:U<2?.2+sn(U*9)*.05:0});gc.visible=false;say('AGAIN!',.7,3.3,.2,e,1.05);cam(0,2.1,lp(7.4,6.6,sm(U/D)),0,2.4,0);light(0,0,7)},
}}
