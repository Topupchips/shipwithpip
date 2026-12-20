/* cast and sets shared by jump1 and jump2. The hill behind the town is the head of a giant (P.giant) who holds still for the town on his belly. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,put,sn,sm,lp,town,school,face}=X,{cyl,sph}=L,PI=Math.PI;
L.add('giant',{skin:0x8fdc72,shirt:0x6fc653,pants:0x4f9f3f,hair:0x3f9a4c,shoe:0x8a5a3a});
L.add('giant2',{skin:0xb9a2f2,shirt:0x8f79dd,pants:0x5a4aa8,hair:0x3d3288,shoe:0x3d3288});
L.add('gran',{skin:0xffd3ad,shirt:0xcfaaf8,pants:0x5b6fae,hair:0xe6e6ee,bun:1,sf:'gl'});
for(const k of['giant','giant2']){const u=P[k].u;box(u.hd,.15,.13,.13,k=='giant'?0x7bcb5f:0xa58be6,0,.285,.41,.05);if(k=='giant')for(let i=0;i<16;i++){const a=i*2.4,r=.1+(i%4)*.09;box(u.hd,.12,.13,.12,[0x46b455,0x5fca68,0x3f9a4c][i%3],Math.cos(a)*r,.9+(i%2)*.03,sn(a)*r*.8,.04)}}
const gl=L.gl=new T.PointLight(0xfff0d0,0,90,1.1);S.add(gl);gl.position.set(0,17,-24);
/* rocks on the feet */
const ROCK={};L.rocks=(...ks)=>ks.forEach(k=>{const u=P[k].u;ROCK[k]??=[[u.LL,-1],[u.RL,1]].map(([l,s])=>{const g=grp(l.k);box(g,.6,.44,.8,0x9aa0ae,s*.14,-.24,.08,.12);box(g,.3,.16,.4,0xb4bac6,s*.1,-.03,.22,.06);box(g,.63,.07,.16,0xc4554a,s*.14,-.1,.0,.02);return g});ROCK[k].forEach(g=>g.visible=true)});
L.onreset=()=>{for(const k in ROCK)ROCK[k].forEach(g=>g.visible=false);town.position.y=0;gl.intensity=0;gl.position.set(0,17,-24);for(const k of['giant','giant2'])P[k].u.fp.visible=true};
/* the hill: open 0 = just a hill, 1 = eyes shut, 2 = awake */
L.hill=(open=0,o={})=>{school.visible=false;put(P.giant,0,-47,{s:20,settle:0,...o,y:-32.6+(o.y||0)});const u=P.giant.u;u.fp.visible=open>0;if(open==1)u.fp.material=face('shut','line','',0);if(o.mat)u.fp.material=o.mat};
/* giant hand, tip of the finger at the origin, pointing up */
const hand=L.hand=L.G();box(hand,1.5,5,1.5,0x79cf5c,0,-2.3,0,.6);box(hand,4.6,4,3,0x79cf5c,.9,-5.6,0,1.1);for(let i=0;i<3;i++)box(hand,1.25,2.4,1.5,0x5fb24a,.95+i*1.15-.1,-4.9,1.1,.5);box(hand,3.8,14,3,0x86d860,.9,-13.5,-.2,1.1);
const frog=(s,c=0x4fc255)=>{const g=L.G(),b=grp(g);box(b,.8,.5,.7,c,0,.42,0,.18);box(b,.62,.2,.1,0xd9f5b0,0,.34,.33,.05);for(const k of[-1,1]){sph(b,.17,c,k*.24,.74,.12);sph(b,.12,0xffffff,k*.24,.77,.22);sph(b,.06,0x22202a,k*.24,.77,.32);box(b,.26,.3,.6,c,k*.45,.22,-.05,.1)}box(b,.34,.04,.03,0x22202a,0,.44,.355,.01);g.u={b,r:[-1,1].map(k=>box(g,.46,.28,.62,0x9aa0ae,k*.4,.14,.08,.08))};g.s=s;return g};
L.frogs=[frog(.9),frog(1.1,0x3fae6a),frog(.75,0x8bd04a)];
L.frog=(i,x,z,{y=0,ry=0,rocks=1}={})=>{const g=L.frogs[i];g.visible=true;g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(g.s);g.u.b.position.y=rocks?.12:0;g.u.r.forEach(m=>m.visible=!!rocks)};
/* small houses and trees for the belly */
const cols=[0xff9f7d,0x82ccff,0xffdd75,0xcfaaf8,0xff9abb,0xffffff];
const mini=(p,x,z,s,i)=>{const h=grp(p);h.position.set(x,0,z);h.scale.setScalar(s);box(h,6,4,5,cols[i%6],0,2,0,.12);const r=shape(h,new T.ConeGeometry(4.75,2.5,4,1),[0xc4554a,0x5a6fb0,0x8a5a44][i%3],0,5.2,0);r.rotation.y=PI/4;r.scale.z=.88;box(h,1.15,2.2,.2,0x8a5432,0,1.12,2.52);for(const k of[-1,1])box(h,1.3,1.2,.18,0xaee6ff,k*1.95,2.4,2.5);return h};
const mtree=(p,x,z,s)=>{const h=grp(p);h.position.set(x,0,z);h.scale.setScalar(s);box(h,.5,1.7,.5,0x9a6a44,0,.8,0,.1);box(h,2,2.4,2,0x2f9a48,0,2.6,0,.4)};
const belly=L.belly=L.G(),rest=grp(belly);L.one=mini(belly,0,0,.17,0);L.rest=rest;
[[-1.05,-.95,1],[1.0,-.9,2],[-1.05,.75,3],[1.0,.8,4],[0,-1.25,5]].forEach(([x,z,i])=>mini(rest,x,z,.13,i));
[[-.55,-.5],[.55,-.4],[-1.2,0],[1.2,.05],[-.45,.95],[.5,1.1],[.5,-1.2],[-.5,-1.35]].forEach(([x,z])=>mtree(rest,x,z,.13));box(rest,.3,.02,2.2,0x8a90a0,0,.01,.1,.005);
/* giant on his back: feet towards the camera at z0, returns belly top and centre */
L.lie=(k,s,z0,o={},y0=0)=>{const p=P[k],y=y0+.24*s;put(p,0,z0,{s,settle:0,nod:.95,...o});p.position.set(0,y,z0);p.rotation.set(-PI/2,0,0);p.u.blob.scale.setScalar(.0001);if(o.mat)p.u.fp.material=o.mat;return{y:y+.225*s,z:z0-1.14*s}};
L.onbelly=(b,s=1,o=2)=>{belly.visible=true;belly.position.set(0,b.y,b.z);belly.scale.setScalar(s);L.one.visible=o>0;rest.visible=o>1};
/* props */
const sg=L.sign('NO|JUMPING',2.1,1.45,'#ea3a30','#ffffff',S,112);box(sg,.14,2.6,.14,0x9a6a44,0,-1.8,-.06,.02);L.sg=sg;
const hoop=L.hoop=L.G();box(hoop,.16,1.9,.16,0x4a5068,0,.95,-.5,.03);box(hoop,1.7,1.15,.1,0xffffff,0,1.6,-.4,.03);box(hoop,.7,.5,.12,0xea3a30,0,1.5,-.39,.02);box(hoop,.58,.38,.14,0xffffff,0,1.5,-.385,.02);{const m=shape(hoop,new T.TorusGeometry(.42,.05,12,40),0xff7a1f,0,1.12,.1);m.rotation.x=PI/2;for(let i=0;i<10;i++){const a=i*PI/5;cyl(hoop,.015,.015,.5,0xffffff,Math.cos(a)*.37,.87,.1+sn(a)*.37)}}
const ball=L.ball=L.G();sph(ball,.34,0xff8a2a,0,0,0);for(const r of[[0,0,0],[PI/2,0,0],[0,PI/2,0]]){const m=shape(ball,new T.TorusGeometry(.342,.014,8,40),0x3a2430,0,0,0);m.rotation.set(...r)}
const bus=L.bus=L.sign('BUS',1.25,.75,'#3487ea','#ffffff');box(bus,.12,3.1,.12,0x4a5068,0,-1.7,-.08,.02);
const snow=L.snow=L.G();box(snow,60,.1,60,0xf4f9ff,0,.0,-10,.01);
const man=L.man=L.G();L.puddle=cyl(man,1,1,.05,0x7cc8f5,0,.07,0);L.mb=grp(man);sph(L.mb,.75,0xffffff,0,.65,0);sph(L.mb,.52,0xffffff,0,1.6,0);for(const s of[-1,1])sph(L.mb,.06,0x22202a,s*.17,1.72,.46);const c=shape(L.mb,new T.ConeGeometry(.08,.4,12),0xff8a2a,0,1.58,.65);c.rotation.x=PI/2;L.hat(L.mb,0x34324a,0xd62f3a).position.y=2.05;
const well=L.well=L.G();cyl(well,.85,.9,.95,0x9aa0ae,0,.48,0);cyl(well,.68,.68,.02,0x2b6fb0,0,.965,0);for(const s of[-1,1])box(well,.12,2.3,.12,0x9a6a44,s*.8,1.15,0,.02);const ro=shape(well,new T.ConeGeometry(1.35,.8,4,1),0xc4554a,0,2.6,0);ro.rotation.y=PI/4;
const bk=L.bucket=L.G();cyl(bk,.26,.2,.4,0xb9774a,0,0,0);cyl(bk,.23,.23,.02,0x5fc0f5,0,.2,0);box(bk,.03,.9,.03,0xf6efe2,0,.6,0,.005);
const loose=L.loose=L.G();L.rk=[-1,1].map(s=>{const g=grp(loose);box(g,.62,.46,.82,0x9aa0ae,0,.23,0,.12);box(g,.65,.07,.16,0xc4554a,0,.36,0,.02);g.position.x=s*.4;return g});
const pole=L.pole=L.G();for(const x of[-1.35,1.35])cyl(pole,.07,.07,4,0x4a5068,x,2,0);
L.nite=k=>{L.night(k,0x1c2456);S.fog.near=30;S.fog.far=130};
return L}
