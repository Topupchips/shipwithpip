/* shared by train1 and train2. Rail runs along x at z=-3.2, cars face the camera. L.train(x, speed, door 0..1) engine at x, car i at x-5.2*i; L.ride(p, car, side, opts) puts a person in a window. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,sn,put,clouds}=X,PI=Math.PI,Z=-3.2;
L.add('gil',{skin:0xf5bd96,shirt:0x8a5fd0,pants:0x5b3396,stripe:0xffe26b,hair:0xeceef4,long:1,bun:1,sf:'gl'});
L.add('r1',{skin:0x9a6543,shirt:0x4fc255,pants:0x4a5068,hair:0xeceef4,sf:'gl'});
L.add('r2',{skin:0xffdbb8,shirt:0xff9a4d,pants:0x4a5068,hair:0xeceef4,long:1});
L.add('r3',{skin:0x7a4d32,shirt:0xffc629,pants:0x4a5068,hair:0x1c1818,cap:0x3487ea});
L.add('r4',{skin:0xffd3ad,shirt:0xe8483c,pants:0x4a5068,hair:0xe8923a,long:1});
for(const k of['r1','r3']){const bd=grp(P[k].u.hd);bd.position.set(0,.12,.36);box(bd,.62,.2,.16,0xeceef4,0,-.02,0,.07);box(bd,.48,.34,.14,0xeceef4,0,-.22,0,.07)}
/* land */
const land=L.land=L.G();box(land,260,1,260,0x86d860,0,-.5,0);box(land,120,.16,3,0xb9a88c,0,.02,Z,.05);for(let i=-34;i<35;i++)box(land,.45,.1,2.6,0x8a5a3c,i*1.5,.13,Z,.03);for(const s of[-1,1])box(land,120,.14,.14,0xaab0c0,0,.24,Z+s*.8,.02);
const HO=[0xffdd75,0xff9fb8,0x82ccff,0xcfaaf8,0xa5e893];for(let i=-5;i<6;i++){const h=grp(land);h.position.set(i*7+1.2,0,-15);box(h,5,4,4,HO[(i+5)%5],0,2,0,.12);const r=shape(h,new T.ConeGeometry(4.1,2.4,4,1),0xc4554a,0,5.1,0);r.rotation.y=PI/4;for(const s of[-1,1])box(h,1,1,.1,0xfff3c4,s*1.3,2.5,2.02,.03);box(h,1,1.9,.1,0x9a6a44,0,.95,2.02,.03)}
for(let i=0;i<26;i++){const x=(i-13)*3.4+sn(i*3)*1,z=i%2?-9.5-sn(i*5):-22;const t=grp(land);t.position.set(x,0,z);box(t,.45,1.8,.45,0x9a6a44,0,.9,0,.1);box(t,2.1,1.8,2.1,0x46b455,0,2.5,0,.45);box(t,1.5,1.2,1.5,0x5fca68,0,3.7,0,.35)}
/* train */
const tr=L.tr=L.G(),wheels=[];const wheel=(p,x,r)=>{const w=grp(p);w.position.set(x,.3+r,1.02);L.cyl(w,r,r,.16,0x4a5068,0,0,0).rotation.x=PI/2;L.cyl(w,r*.35,r*.35,.2,0xffe26b,0,0,0).rotation.x=PI/2;for(const a of[0,PI/2])box(w,r*1.7,.1,.18,0xc9ccd6,0,0,0,.02).rotation.z=a;wheels.push(w)};
const en=grp(tr);box(en,5,.4,1.9,0xba3630,0,.95,0,.06);const bo=L.cyl(en,.95,.95,3.1,0x1f9d86,.75,2.1,0);bo.rotation.z=PI/2;for(const x of[-.3,.8,1.9])L.cyl(en,.98,.98,.14,0xffe26b,x,2.1,0).rotation.z=PI/2;L.cyl(en,.7,.7,.1,0x25222f,2.35,2.1,0).rotation.z=PI/2;
box(en,1.7,2.9,2,0xe04a42,-1.6,2.5,0,.08);box(en,2,.2,2.3,0x25222f,-1.6,4.02,0,.06);box(en,1,.9,.06,0xbfe6ff,-1.6,3.0,1.01,.02);L.cyl(en,.42,.26,1.1,0x25222f,1.6,3.5,0);L.sph(en,.34,0xffe26b,.5,3.05,0);L.sph(en,.24,0xfff3c4,2.5,2.75,0);box(en,.7,.6,1.8,0xffe26b,2.6,.6,0,.1);for(const x of[-1.6,-.1,1.3])wheel(en,x,.62);
const PLQ=textTex('WAVE TO STOP','#ffffff','#1b1a2b',640,150,78),back=new T.MeshBasicMaterial({color:0xffe9b8});
const CC=[0xffc629,0x9a5be0,0xff9a4d,0x3487ea,0xff7fb5];const cars=L.cars=[];
for(let i=0;i<5;i++){const c=grp(tr),col=CC[i],dr=i==1;c.position.x=-5.2*(i+1);const f=(w,h,x,y)=>{box(c,w,h,.14,col,x,y,.95,.03)};
 f(.55,3.2,-2.12,2.3);f(.7,3.2,0,2.3);f(.55,3.2,2.12,2.3);f(4.8,.6,0,3.62);f(1.5,1.25,-1.1,1.33);if(!dr)f(1.5,1.25,1.1,1.33);
 const bk=plane(c,4.7,3.1,back,0,2.3,-.85);for(const s of[-1,1])box(c,.14,3.2,1.9,col,s*2.33,2.3,0,.03);box(c,4.8,.14,1.9,0xc98a5e,0,.75,0,.03);const rf=box(c,5,.24,2.3,0xffffff,0,4.02,0,.08);rf.castShadow=false;box(c,5.3,.2,.5,0x4a5068,0,.55,0,.04);
 for(const s of dr?[-1]:[-1,1]){box(c,1.66,.12,.2,0xffffff,s*1.1,1.96,.98,.03);box(c,1.66,.12,.2,0xffffff,s*1.1,3.34,.98,.03);for(const e of[-1,1])box(c,.12,1.4,.2,0xffffff,s*1.1+e*.78,2.65,.98,.03)}
 plane(c,1.46,.36,PLQ,-1.1,1.3,1.04);for(const s of[-1.5,1.5])wheel(c,s,.42);
 if(dr){const d=c.d=grp(c);box(d,1.56,2.56,.1,0xffffff,0,2.06,1.08,.04);box(d,.9,.9,.14,0xbfe6ff,0,2.65,1.08,.04);box(d,.1,.4,.2,0xffe26b,-.55,1.8,1.1,.03);box(c,1.5,.2,.6,0xc9ccd6,1.1,.45,1.3,.05)}cars.push(c)}
const smk=[...Array(9)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(.4,16,12),new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.9}));tr.add(m);return m});
L.train=(x,v=0,door=0)=>{tr.visible=true;tr.position.set(x,v?Math.abs(sn(X.GT*16))*.03:0,Z);wheels.forEach(w=>w.rotation.z=-x/.55);cars[1].d.position.x=1.1+door*1.5;smk.forEach((m,i)=>{const k=(X.GT*(v?1.1:.5)+i/9)%1;m.position.set(1.6-k*(v?5:.6),4.2+k*(v?1.2:2.6),sn(i*2)*.2);m.scale.setScalar(.4+k*1.5);m.material.opacity=.9*(1-k)})};
L.wx=(car,s)=>tr.position.x-5.2*(car+1)+s*1.1;
L.ride=(p,car,s,o={})=>put(p,L.wx(car,s)-.12,Z+.3,{s:.75,y:1.05,f:'happy',p:'wave',settle:0,...o});
L.riders=(o={})=>{[[P.r1,0,1],[P.gil,1,-1],[P.r2,0,-1],[P.r3,2,1],[P.r4,2,-1]].forEach(([p,c,s])=>L.ride(p,c,s,o))};
L.day=()=>{L.indoor();clouds.visible=true;land.visible=true};
/* pin one arm (or both) flat to the body */
L.pin=(p,j=0)=>{for(const[a,s]of[[p.u.LA,-1],[p.u.RA,1]]){a.rotation.set(j,0,s*.02);a.e.rotation.set(0,0,0)}};
L.foot=(p,a)=>{p.u.RL.rotation.set(-.35,0,a);p.u.RL.k.rotation.x=0};
/* scarecrow */
const sc=L.sc=L.G();box(sc,.16,3,.16,0x9a6a44,0,1.2,0,.04);box(sc,.9,1,.5,0xd1454f,0,1.75,0,.14);box(sc,.3,.3,.04,0x3487ea,.2,1.6,.26,.02);const sh=grp(sc);sh.position.y=2.35;box(sh,.78,.74,.7,0xf0d9a0,0,.32,0,.18);plane(sh,.7,.7,X.face('big','line','',0),0,.32,.365);sc.hd=sh;const ht=grp(sh);ht.position.y=.68;L.cyl(ht,.75,.75,.07,0xe0b050,0,0,0);L.cyl(ht,.3,.42,.45,0xe0b050,0,.24,0);
sc.arm=[-1,1].map(s=>{const a=grp(sc);a.position.set(s*.45,2.1,0);box(a,.95,.28,.3,0xd1454f,s*.45,0,0,.08);for(const j of[-1,0,1])box(a,.4,.06,.06,0xf2d060,s*1.05,j*.09,0,.02).rotation.z=j*.25*s;return a});
L.crow=(x,z,k)=>{sc.visible=true;sc.position.set(x,0,z);sc.arm[0].rotation.z=k*1.45;sc.arm[1].rotation.z=-k*1.45};
/* bee */
const be=L.bee=L.G();L.sph(be,.16,0xffd028,0,0,0,1.35,1,1);for(const x of[-.07,.07])L.cyl(be,.155,.155,.05,0x25222f,x,0,0).rotation.z=PI/2;const wg=[-1,1].map(s=>L.sph(be,.12,0xffffff,0,.17,s*.08,.7,1.2,.3));for(const s of[-1,1])L.sph(be,.03,0x25222f,.16,.04,s*.07);
L.buzz=(x,y,z,s=1,ry=0)=>{be.visible=true;be.position.set(x,y+sn(X.GT*9)*.04,z);be.rotation.y=ry;be.scale.setScalar(s);wg.forEach((w,i)=>w.rotation.x=sn(X.GT*70)*.7*(i?1:-1))};
/* chicken and hearts */
const hn=L.hen=L.G();box(hn,.62,.5,.8,0xffffff,0,.5,0,.18);const hh=hn.h=grp(hn);hh.position.set(0,.72,.3);box(hh,.36,.46,.34,0xffffff,0,.15,0,.12);box(hh,.14,.1,.2,0xffa030,0,.14,.24,.03);box(hh,.08,.2,.26,0xe8483c,0,.44,0,.04);box(hh,.1,.14,.06,0xe8483c,0,.0,.2,.03);for(const s of[-1,1]){L.sph(hh,.045,0x25222f,s*.13,.22,.16);box(hn,.1,.32,.5,0xeeeeee,s*.34,.52,-.05,.05);box(hn,.07,.28,.07,0xffa030,s*.15,.14,0,.02)}box(hn,.3,.4,.16,0xffffff,0,.78,-.42,.07).rotation.x=-.4;
L.peck=(x,y,z,s=1,ry=0)=>{hn.visible=true;hn.position.set(x,y,z);hn.rotation.y=ry;hn.scale.setScalar(s);hh.rotation.set(0,sn(X.GT*2.2)>.3?.35:-.15,0);hh.position.z=.3+.03*sn(X.GT*9)};
L.heart=[...Array(6)].map(()=>{const g=L.G(),m=L.glow(0xff5a7a);for(const s of[-1,1]){const b=new T.Mesh(new T.SphereGeometry(.1,16,12),m);b.position.set(s*.07,.05,0);b.scale.z=.5;g.add(b)}const c=new T.Mesh(new T.ConeGeometry(.155,.22,20),m);c.rotation.x=PI;c.position.y=-.08;c.scale.z=.5;g.add(c);return g});
L.love=(x,y,z,U)=>{if(U<0)return;L.heart.forEach((g,i)=>{const v=(U*.7+i*.31)%1.6;g.visible=U>i*.18;g.position.set(x+sn(i*2.3+U)*.5,y+v,z);g.scale.setScalar(.6+.6*sn(Math.min(1,v/1.6)*PI))})};
/* sign on a post */
const ns=L.ns=L.G();box(ns,.14,2.4,.14,0x9a6a44,0,1.1,0);box(ns,2,1.2,.1,0xffffff,0,2.3,.04);plane(ns,1.86,1.06,textTex('NO|WAVING','#e8483c','#ffffff',700,400,150),0,2.3,.1);
return L}
