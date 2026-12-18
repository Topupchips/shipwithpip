/* shared by count1 and count2. L.gia(x,z,o) giant (o.hill 1 = sunk to the eyes line, face hidden) | L.sheep(i,x,y,z,txt) | L.cake(i,x,y,z,txt,s) | L.coins | L.duck(x,z,s) | L.bed | L.rmK L.rmB L.rmC rooms */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,sn,put,duck,school}=X,PI=Math.PI;
L.add('gia',{skin:0xc9a27a,shirt:0xe08a45,pants:0x7a5a44,stripe:0xffd34d,hair:0x5fca68,shoe:0x6a5a50});
{const h=P.gia.u.hat;const tr=(x,z,s)=>{const t=grp(h);t.position.set(x,.03,z);t.scale.setScalar(s);box(t,.07,.3,.07,0x9a6a44,0,.12,0,.02);box(t,.34,.28,.34,0x46b455,0,.38,0,.08);box(t,.22,.2,.22,0x7bdc7c,0,.58,0,.06)};tr(-.12,.05,1);tr(.24,-.12,.7);tr(-.32,-.2,.55);for(let i=0;i<14;i++)L.sph(h,.022,[0xff6f91,0xffd34d,0xffffff][i%3],-.36+(i*.31)%.74,.07,-.3+(i*.47)%.62)}
L.add('gg',{skin:0xf5c9a0,shirt:0x9a5be0,pants:0x6a3fa0,stripe:0xffd34d,hair:0xf2f2f6,bun:1,long:1,sf:'gl'});
L.add('lil',{skin:0xf5c9a0,shirt:0x9a5be0,pants:0x6a3fa0,stripe:0xffd34d,hair:0x8a4624,bun:1,long:1,sf:'gl'});
L.add('baker',{skin:0xe5aa7c,shirt:0xffffff,pants:0x4a5068,hair:0x2a1f1c,stripe:0xff9a4d});
const G=P.gia;L.gia=(x,z,o={})=>{const s=o.s||8;put(G,x,z,{settle:0,...o,s,y:o.hill!=null?-1.5*s*o.hill:(o.y||0)});G.u.fp.visible=!o.blind;G.u.blob.visible=!o.hill};
L.out=()=>{school.visible=false};
L.hill=(x=0,z=-34,s=8)=>{L.out();L.gia(x,z,{s,hill:1,blind:1,p:'idle'});G.u.hd.rotation.set(0,0,0);G.u.up.rotation.set(0,0,0);G.u.b.rotation.set(0,0,0)};
/* sheep */
const tag=t=>textTex(t,'#ffffff','#1b1a2b',300,200,t.length>2?120:140);
const sh=L.sheeps=['97','98','99','100','1','2'].map(t=>{const g=L.G();box(g,1.25,.85,.8,0xffffff,0,.85,0,.3);box(g,.5,.5,.5,0x5a5360,.78,1.05,0,.14);box(g,.5,.2,.5,0xffffff,.74,1.32,0,.09);for(const s of[-1,1]){L.sph(g,.07,0xffffff,.92,1.12,s*.23);L.sph(g,.04,0x25222f,.95,1.12,s*.28);for(const x of[-.38,.38])box(g,.16,.5,.16,0x5a5360,x,.25,s*.22,.04)}plane(g,.78,.52,tag(t),-.12,.9,.415);return g});
L.sheep=(i,x,y,z,r=0,s=1)=>{const g=sh[i];g.visible=true;g.position.set(x,y,z);g.rotation.z=r;g.scale.setScalar(s)};
/* cakes */
const ck=['99','1','2','3','4','5','6'].map((t,i)=>{const g=L.G();L.cyl(g,.62,.62,.06,0xffffff,0,0,0);L.cyl(g,.52,.52,.42,0xff9fc4,0,.24,0);L.cyl(g,.54,.54,.12,0xffffff,0,.46,0);const n=String(i?99+i:99);plane(g,.72,.5,textTex(n,'#ffd34d','#b5331f',300,200,n.length>2?130:150),0,.86,.02);for(const s of[-1,1]){L.cyl(g,.03,.03,.3,0x45bdf0,s*.42,.66,0);L.sph(g,.05,0xffb02e,s*.42,.87,0,1,1.5,1)}return g});
L.cake=(i,x,y,z,s=1)=>{const g=ck[i];g.visible=true;g.position.set(x,y,z);g.scale.setScalar(s)};
/* coins */
const co=L.coins=L.G();for(let i=0;i<230;i++){const a=i*2.4,k=(i%46)/46,lay=Math.floor(i/46),r=(1-lay*.17)*1.5*Math.sqrt(k);L.cyl(co,.2,.2,.07,i%3?0xffd028:0xffe26b,Math.cos(a)*r,.06+lay*.24*(1.15-k*.5),sn(a)*r*.8).rotation.set(sn(i*3)*.35,0,sn(i*5)*.35)}L.sph(co,1.25,0xf0b820,0,-.1,0,1.1,.85,.85);
const crown=grp(duck);L.cyl(crown,.15,.12,.12,0xffe26b,0,.99,.24);for(let i=0;i<5;i++)L.sph(crown,.035,0xe8483c,Math.cos(i*1.257)*.14,1.08,.24+sn(i*1.257)*.14);crown.visible=false;L.crown=crown;
const or=L.onreset;L.onreset=()=>{or&&or();crown.visible=false;duck.visible=false;duck.position.set(0,0,0);duck.rotation.set(0,0,0);duck.scale.setScalar(1);school.position.set(0,0,-38);school.rotation.set(0,0,0)};
L.duck=(x,y,z,s=1,ry=0,cr=1)=>{duck.visible=true;duck.position.set(x,y,z);duck.rotation.set(0,ry,0);duck.scale.setScalar(s);crown.visible=!!cr};
/* rooms */
const k=L.rmK=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(k,2.3,2.3,.1,0xffffff,0,3,-3.25);plane(k,2.05,2.05,new T.MeshBasicMaterial({color:0x9fdcff}),0,3,-3.18);{const h=L.wh=grp(k);h.position.set(0,2.0,-3.15);box(h,1.1,.75,.04,0xc9a27a,0,.35,0,.02);box(h,1.2,.25,.06,0x5fca68,0,.8,0,.03);box(h,.08,.3,.05,0x9a6a44,-.1,1,0,.01);box(h,.4,.32,.06,0x46b455,-.1,1.25,0,.05);box(h,2.05,.16,.05,0x86d860,0,.05,0,.01)}box(k,.08,2.2,.12,0xffffff,0,3,-3.14);
const tb=L.table=L.G();box(tb,2.4,.14,1.1,0xd9974f,0,1.0,0);for(const s of[-1,1])box(tb,.14,1,.9,0xb0753b,s*1,.5,0);
const b=L.rmB=L.rm(0x6f86d6,0x8a6a5a);const bd=L.bed=L.G();box(bd,2,.5,3,0x9a6a44,0,.3,0);box(bd,1.9,.3,2.9,0xffffff,0,.62,0,.1);box(bd,2.0,.32,1.9,0x3487ea,0,.7,.55,.12);box(bd,2.1,1.6,.18,0x9a6a44,0,.9,-1.5);box(bd,1.2,.5,.3,0xffffff,0,1.05,-1.2,.12);
L.s99=(()=>{const g=L.G();box(g,.18,2.6,.18,0x9a6a44,0,1.2,0);box(g,2.6,1.8,.1,0xffffff,0,2.7,.04);plane(g,2.42,1.62,textTex('99|THE END','#ffd34d','#25222f',700,470,150),0,2.7,.1);return g})();
L.cup=(()=>{const g=L.G();L.cyl(g,.16,.12,.2,0xffffff,0,0,0);L.cyl(g,.22,.2,.03,0x45bdf0,0,-.11,0);return g})();
return L}
