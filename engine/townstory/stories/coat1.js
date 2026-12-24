/* In this town, you must give away your coat the first time it snows. Mom gives hers away every year and never gets one back: she sews it into the kid's new coat. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
const M=P.mom,RED=0xe8483c,BLU=0x3487ea,GRN=0x4fc255,YEL=0xffc629,PNK=0xb07cf0,BRN=0x8a5a3a;
/* worn coats: one per person and colour, attached to the body so they move with it */
const WORN=[];
const mk=(p,c)=>{const u=p.u,g=grp(u.up);box(g,.96,.9,.58,c,0,.4,0,.12);box(g,.66,.16,.6,0xf4f4fa,0,.84,-.02,.07);[.6,.38,.16].forEach(y=>sph(g,.05,0x2a2a35,0,y,.3));
 const sl=[u.LA,u.RA].flatMap(a=>{const s=grp(a);box(s,.33,.46,.39,c,0,-.14,0,.1);const s2=grp(a.e);box(s2,.31,.3,.37,c,0,-.08,0,.09);return[s,s2]});
 const o={g,sl};WORN.push(o);return o};
const CT={aB:mk(P.a,BLU),aG:mk(P.a,GRN),bB:mk(P.b,BLU),bY:mk(P.b,YEL),cB:mk(P.c,BLU),dP:mk(P.d,PNK),xY:mk(P.x1,YEL),
 mail:mk(P.mail,BRN),may:mk(Y,PNK),mom:mk(M,RED),kid:mk(K,RED),momk:mk(M,RED)};
const wear=(o,m='n')=>{o.g.visible=true;o.sl.forEach(s=>s.visible=m!=='tiny');
 if(m==='big'){o.g.scale.set(1.55,1.15,1.45);o.g.position.y=-.27;o.sl.forEach(s=>s.scale.setScalar(1.35))}
 else if(m==='tiny'){o.g.scale.set(.62,.5,1.12);o.g.position.y=.42}
 else{o.g.scale.setScalar(1);o.g.position.y=0;o.sl.forEach(s=>s.scale.setScalar(1))}};
const off=()=>WORN.forEach(o=>{o.g.visible=false;o.sl.forEach(s=>s.visible=false)});
/* loose coats that fly between people */
const loose=c=>{const g=L.G(),b=grp(g);box(b,.96,.9,.4,c,0,0,0,.12);box(b,.66,.16,.44,0xf4f4fa,0,.44,0,.07);[.22,0,-.22].forEach(y=>sph(b,.05,0x2a2a35,0,y,.21));
 for(const s of[-1,1]){const a=grp(b);a.position.set(s*.5,.32,0);a.rotation.z=s*.35;box(a,.3,.8,.34,c,s*.08,-.38,0,.09)}return g};
const LC={B:loose(BLU),G:loose(GRN),Y:loose(YEL),P:loose(PNK),R:loose(RED),R2:loose(RED)};
{const t=L.sign('MOM',.42,.2,'#ffffff','#e8483c',LC.R2,70);t.position.set(0,.2,.23)}
const at=(g,x,y,z,ry=0,s=1,rz=0)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,rz);g.scale.setScalar(Math.max(.01,s))};
const fly=(g,x0,x1,y,z,t,h=1.2)=>at(g,lp(x0,x1,t),y+sn(t*PI)*h,z,t*PI*2,1,sn(t*PI*2)*.3);
/* snow falling, snowy ground, a cap of snow on a head */
const SN=L.G();const fl=[...Array(80)].map(()=>box(SN,.09,.09,.09,0xffffff,0,0,0,.03));
const snow=(cx=0,cz=0,k=1,w=12,h=7)=>{SN.visible=true;fl.forEach((m,j)=>{const t=(X.GT*.32+j*.371)%1;m.visible=j<k*80;m.position.set(cx+((j*.618)%1-.5)*w+sn(X.GT*1.5+j)*.25,h-t*h,cz+((j*.391)%1-.5)*7)})};
const GND=L.G();cyl(GND,14,14,.04,0xf4f8ff,0,.02,0);
const ground=(k=1,x=0,z=0)=>{at(GND,x,0,z,0,1);GND.scale.set(k,1,k)};
const cap=L.G();box(cap,.84,.14,.76,0xffffff,0,0,0,.06);
const capOn=(p,s=1,h=0)=>{p.updateMatrixWorld(true);const v=new T.Vector3();p.u.hd.getWorldPosition(v);at(cap,v.x,v.y+.84*s+.07+h,v.z,p.rotation.y,s)};
/* indoor: table, stool, lamp light, a door frame */
const kit=L.rm(0xcfe0ff,0xd9a066,0xffffff);
const tbl=L.G();box(tbl,2.4,.12,1.2,0xb9774a,0,1.05,0,.03);for(const x of[-1.05,1.05])for(const z of[-.45,.45])box(tbl,.12,1.0,.12,0x8a5432,x,.5,z);
const stool=L.G();cyl(stool,.35,.35,.1,0x4fa3ff,0,.85,0);cyl(stool,.06,.06,.8,0x4a5068,0,.42,0);
const flat=L.G();box(flat,1.1,.06,.8,RED,0,0,0,.03);box(flat,.5,.07,.4,RED,.85,0,.1,.03);
const thread=L.G();cyl(thread,.07,.07,.14,0xffffff,0,0,0);cyl(thread,.08,.08,.03,0xc9925a,0,.08,0);
const frame=L.G();box(frame,.2,3.2,.2,0xffffff,-.7,1.6,0,.03);box(frame,.2,3.2,.2,0xffffff,.7,1.6,0,.03);box(frame,1.6,.2,.2,0xffffff,0,3.2,0,.03);box(frame,1.2,3,.06,0x3b4a7a,0,1.5,-.08,.02);
const gift=L.G();box(gift,.9,.6,.7,0xffffff,0,.3,0,.05);box(gift,.14,.62,.72,RED,0,.3,0,.02);box(gift,.92,.62,.14,RED,0,.3,0,.02);
const sit=(p,x,z,o)=>{put(p,x,z+.05,{...o,y:.22});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const sh=(U,a=.035)=>sn(U*55)*a;
L.follow('x_end');
return{
c_rule(q,U,D){off();const k=sm(U/D),t=sm((U-1.4)/1.3);snow(0,0,1);ground(.6);
 if(t<.02)wear(CT.aB);if(t>.98)wear(CT.bB);if(t>.02&&t<.98)fly(LC.B,-.9,.9,1.6,.5,t,.8);
 put(P.a,-1.1,0,{f:t>.5?'worry':'flat',p:t>0&&t<1?'plead':'idle',ry:.35});if(t>.5)P.a.position.x+=sh(U);
 put(P.b,1.1,0,{f:t>.9?'joy':'shock',p:t>.98?'idle':'gasp',ry:-.35});
 cam(lp(.2,0,k),2.3,lp(7.2,6.6,k),0,1.7,0);light(0,0,7)},
c_swap(q,U,D){off();const k=sm(U/D),t=sm((U-.6)/1.3);snow(0,-.5,1);ground(1);
 const ps=[[P.a,-3,LC.G,CT.aG],[P.b,-1,LC.Y,CT.bY],[P.c,1,LC.B,CT.cB],[P.d,3,LC.P,CT.dP]];
 ps.forEach(([p,x,lc,w],i)=>{const fx=x+(i%2?-2:2)*-1;put(p,x,i%2?-.6:0,{f:t>.95?'joy':'happy',p:t>.95?'up':'idle',ry:-x*.08});
  if(t>.98)wear(w);else if(t>.02)fly(lc,fx,x,1.5,(i%2?-.6:0)+.5,t,1.4+i*.2)});
 cam(0,2.6,lp(10.6,10.0,k),0,1.7,-.3);light(0,0,10)},
c_mail(q,U,D){off();const k=sm(U/D),x=lp(-1.4,.5,Math.min(1,U/(D-.9)));snow(0,0,1);ground(.7);wear(CT.mail,'big');
 put(P.mail,x,0,{f:U>D-1.1?'grump':'flat',p:'idle',walk:U<D-.9?5:0,ry:U<D-.9?.6:0});
 put(P.b,-2.0,-1.4,{f:'joy',p:'point',ry:.5});
 cam(lp(.2,.3,k),2.2,lp(7.0,6.4,k),.2,1.6,0);light(0,0,7)},
c_mayor(q,U,D){off();const k=sm(U/D),t=D-1.6;snow(0,0,1);ground(.7);wear(CT.may,'tiny');
 put(Y,0,0,{f:U>t?'grump':'smug',p:U>t?'cross':'hips',jump:U>t&&U<t+.3?.15:0});
 cam(lp(.3,0,k),2.4,lp(6.4,5.6,k),0,1.9,0);light(0,0,7)},
c_mom(q,U,D){off();const k=sm(U/D),t=sm((U-1.0)/1.2);snow(0,0,1);ground(.7);
 if(t<.02)wear(CT.mom);else if(t<.98)fly(LC.R,-.3,-3.4,1.6,.5,t,.9);
 put(M,.3,0,{f:'happy',p:t>0&&t<1?'plead':'idle',ry:-.3});
 put(P.x2,-3.4,-.6,{f:t>.9?'joy':'ask',p:t>.9?'up':'idle',ry:.6});
 cam(lp(-.3,-.8,k),2.3,lp(7.4,7.0,k),-.8,1.7,0);light(0,0,8)},
c_none(q,U,D){off();const k=sm(U/D);snow(0,0,1);ground(1);wear(CT.bY);wear(CT.cB);wear(CT.xY);wear(CT.aG);
 put(M,0,.4,{f:'happy',p:'idle'});capOn(M,1,0);
 [[P.b,-2.4,-1.4],[P.c,2.4,-1.4],[P.x1,-1.3,-2.6],[P.a,1.3,-2.6]].forEach(([p,x,z],i)=>put(p,x,z,{f:'happy',p:'idle',ry:-x*.15}));
 cam(lp(.4,0,k),2.6,lp(8.6,8.0,k),0,1.8,-.6);light(0,0,8)},
c_warm(q,U,D){off();const k=sm(U/D),b=D-1.5;snow(0,0,1);ground(.6);
 put(M,0,0,{f:U>b?'worry':'happy',p:U>b?'cross':'idle',talk:U<b-.3});M.position.x+=U>b?sh(U,.05):sh(U,.015);capOn(M,1,0);
 say('I AM NOT COLD.',1.2,2.75,.4,.3,.75,b);
 cam(0,2.1,lp(5.6,5.0,k),0,1.8,0);light(0,0,6)},
c_mine(q,U,D){off();const k=sm(U/D),t=D*.45;L.indoor();kit.visible=true;at(frame,1.6,0,-2.2);
 if(U<t){put(K,-.3,0,{s:.85,f:'shock',p:'gasp'});at(gift,-.3,0,.9)}else{wear(CT.kid);put(K,-.3,0,{s:.85,f:'joy',p:'up',jump:ab(sn(U*6))*.12})}
 put(M,1.4,-.6,{f:'happy',p:'idle',ry:-.4});
 cam(lp(-.2,0,k),2.1,lp(6.4,5.8,k),.3,1.6,0);light(0,0,7)},
c_tag(q,U,D){off();const k=sm(U/D),t=1.4;L.indoor();kit.visible=true;
 at(LC.R2,.55,1.55,.75,-.15,1.15);put(K,-.55,0,{s:.85,f:U>t?'shock':'ask',p:'idle',ry:.4});
 cam(lp(.15,.3,k),1.8,lp(4.6,4.0,k),.25,1.6,.3);light(0,0,5)},
c_sew(q,U,D){off();const k=sm(U/D);L.indoor();kit.visible=true;L.night(.45,0x243070);L.lamp.position.set(0,3,1.5);L.lamp.intensity=12;
 at(tbl,0,0,0);at(stool,0,0,-1.0);sit(M,0,-1.0,{f:'happy',p:'idle',hy:sn(U*2)*.1});at(flat,-.3,1.14,0);at(thread,.75,1.17,.35);
 M.u.RA.rotation.x=-1.1+sn(U*6)*.25;M.u.LA.rotation.x=-1.0;
 at(frame,-2.6,0,-1.2,.3);put(K,-2.55,-.9,{s:.85,f:'shock',p:'gasp',ry:.35});
 cam(lp(.3,0,k),2.4,lp(6.6,6.0,k),-.4,1.5,-.4);light(0,0,7)},
c_give(q,U,D){off();const k=sm(U/D),t=sm((U-1.3)/1.1);snow(0,0,1);ground(.6);L.night(.6,0x34407a);
 if(t<.02)wear(CT.kid);else if(t<.98)fly(LC.R,-.6,.8,1.4,.4,t,.6);
 put(K,-.8,.3,{s:.85,f:'joy',p:t>0&&t<1?'plead':'idle',ry:.4});
 put(M,.9,0,{f:t>.6?'shock':'happy',p:t>.6?'gasp':'idle',ry:-.4});capOn(M,1,0);
 cam(lp(.2,0,k),2.1,lp(6.4,5.8,k),0,1.6,0);light(0,0,7)},
c_small(q,U,D){off();const k=sm(U/D),t=1.3;snow(0,0,1);ground(.6);L.night(.6,0x34407a);wear(CT.momk,'tiny');
 put(M,.6,0,{f:U>t?'joy':'shock',p:U>t?'hips':'idle',ry:-.3});
 put(K,-.9,.4,{s:.85,f:U>t?'joy':'happy',p:'idle',ry:.4});K.position.x+=sh(U,.03);
 cam(lp(-.2,0,k),2.1,lp(6.0,5.4,k),0,1.6,0);light(0,0,6)},
x_end(q,U,D){off();const k=sm(U/D),a=U>D-2.2;snow(0,0,1);ground(.6);L.night(.6,0x34407a);wear(CT.momk,'tiny');
 put(M,.75,-.1,{f:'joy',p:'idle',ry:-.4});put(K,-.6,.5,{s:.85,f:'joy',p:a?'up':'cross',ry:.4,jump:a?ab(sn(U*7))*.1:0});K.position.x+=a?0:sh(U,.03);
 cam(0,lp(2.0,2.4,k),lp(5.8,6.6,k),0,1.35,0);light(0,0,6)},
}}
