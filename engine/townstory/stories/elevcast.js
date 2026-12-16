/* cast and sets shared by eleven1 and eleven2 (spooky mystery) */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,plane,put,light,sn,sm,lp,school,town}=X;
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});L.add('mom2',defs.mom);
L.add('dad',{skin:0xffcb9c,shirt:0x3f7fd0,pants:0x4a5068,hair:0x7a431f,stripe:0xffffff});
L.add('boy',defs.kid);
/* a house front with a lit window; win = glow colour */
function house(c,roof,win){const h=L.G();box(h,6,4,5,c,0,2,0,.12);const r=shape(h,new T.ConeGeometry(4.75,2.5,4,1),roof,0,5.2,0);r.rotation.y=Math.PI/4;r.scale.z=.88;box(h,.7,1.5,.7,roof,1.7,5.6,-.6);box(h,1.4,2.4,.16,0xe8e6f0,0,1.2,2.5);box(h,1.15,2.2,.2,roof,0,1.12,2.52);h.u={w:[]};for(const s of[-1,1]){box(h,1.4,1.3,.14,0xe8e6f0,s*1.95,2.4,2.5);const m=new T.MeshBasicMaterial({color:win});const g=plane(h,1.15,1.05,m,s*1.95,2.4,2.6);box(h,.07,1.05,.04,0xe8e6f0,s*1.95,2.4,2.62);h.u.w.push(m)}return h}
L.mine=house(0xff9f7d,0xc4554a,0xffe08a);L.dark=house(0x2b2740,0x17142a,0x0e0c1c);
L.lit=(h,on)=>h.u.w.forEach((m,i)=>m.color.setHex(on&&i==1?0xffe9a0:0x0e0c1c));
/* big window with somebody behind it */
const win=L.win=L.G();{const c=0x2b2740;box(win,14,4,.3,c,0,-.75,0,.02);box(win,14,6,.3,c,0,6.55,0,.02);for(const s of[-1,1])box(win,5.6,3,.3,c,s*4.2,2.5,0,.02);for(const[w,h,x,y]of[[3.1,.18,0,1.22],[3.1,.18,0,3.6]])box(win,w,h,.5,0xe8e6f0,x,y,.05,.04);for(const s of[-1,1])box(win,.18,2.5,.5,0xe8e6f0,s*1.46,2.4,.05,.04);plane(win,6,5,L.glow(0xffe08a),0,2.4,-2.2);for(let i=0;i<9;i++)box(win,14,.03,.04,0x1d1a30,0,-.6+i*.22,.16,.01)}
/* rooms */
const wallC=0x8fa3d8;const room=L.home=L.rm(wallC,0x8a6644,0xe8ecff);
const dr=L.door=grp(room);box(dr,1.9,3.4,.12,0xffffff,0,1.7,-3.25);plane(dr,1.5,3.1,L.glow(0x0c1030),0,1.57,-3.17);const leaf=L.leaf=grp(dr);leaf.position.set(-.75,0,-3.08);box(leaf,1.5,3.1,.12,0xc4554a,.75,1.56,0);for(const y of[.9,2.2])box(leaf,1.0,.9,.16,0xa8433a,.75,y,0);shape(leaf,new T.SphereGeometry(.08,14,10),0xffe26b,1.3,1.5,.12);
for(const s of[-1,1]){box(room,.9,1.1,.06,0xffffff,s*2.6,2.9,-3.26);box(room,.72,.92,.08,[0xffd88a,0xa5e893][(s+1)/2],s*2.6,2.9,-3.25)}
const kit=L.kit=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(kit,7,1.1,.8,0xffffff,0,.55,-2.9);box(kit,7.1,.12,.9,0x9a6a44,0,1.15,-2.9);box(kit,1.9,1.7,.1,0xffffff,0,3.1,-3.25);L.kw=new T.MeshBasicMaterial({color:0x9fdcff});plane(kit,1.65,1.45,L.kw,0,3.1,-3.17);
const tb=L.table=L.G();box(tb,4.6,.16,1.5,0xb9774a,0,1.15,0);for(const x of[-2,2])box(tb,.2,1.1,1.2,0x9a6a44,x,.55,0);for(let i=0;i<4;i++){const x=-1.65+i*1.1;L.cyl(tb,.32,.26,.14,[0xe8483c,0x3487ea,0xffc629,0x3a3550][i],x,1.3,.15);L.cyl(tb,.26,.26,.03,0xfff3d0,x,1.375,.15)}
L.street=(k=.3)=>{school.visible=false;L.night(k,0x141a3c);S.fog.near=14;S.fog.far=62};
L.inside=(k=.5)=>{L.indoor();L.dim(k);S.environmentIntensity=.42*k;room.visible=true;L.lamp.position.set(0,3.4,1.5);L.lamp.intensity=7};
return L}
