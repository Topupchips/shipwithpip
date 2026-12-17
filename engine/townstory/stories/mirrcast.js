/* cast and sets shared by mirr1 and mirr2: a bedroom with a big gold mirror. The glass is the plane z=0, the mirror world is behind it.
 Heart pin: real people wear it on local +x (screen right when they face us), mirror people on the other side (they are flipped with scale.x=-1). */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,plane,textTex,put,sn,sm,lp}=X,PI=Math.PI;
const red=0xff2f55;const pin=(p)=>{const g=grp(p.u.up);g.position.set(.22,.66,.26);g.scale.setScalar(1.15);for(const s of[-1,1])L.sph(g,.075,red,s*.052,.03,0,1,1,.6);const c=shape(g,new T.ConeGeometry(.115,.16,4),red,0,-.07,0);c.rotation.x=PI;c.scale.z=.5;return g};
L.add('ref',defs.kid);L.add('mom',{skin:0xffcb9c,shirt:0xffe9c4,pants:0x5b6fae,hair:0x9a4f22,long:1});L.add('mom0',defs.mom);L.add('kid0',defs.kid);
['kid','ref','mom','mom0','kid0'].forEach(k=>pin(P[k]));
L.flip=p=>{p.scale.x*=-1};
/* copy: same pose mirrored through the glass */
L.ref=(x,z,o)=>{put(P.ref,x,z,o);P.ref.rotation.y*=-1;L.flip(P.ref)};
const WALL=0x8fa3d8,rw=L.mirror=L.G();
const wallBits=(g,c)=>{for(const s of[-1,1])box(g,5,9,.3,c,s*4.0,4.4,0,.02);box(g,3.2,.35,.3,c,0,.17,0,.02);box(g,3.2,5.3,.3,c,0,6.35,0,.02)};wallBits(rw,WALL);
const gold=0xf2b632;for(const s of[-1,1])box(rw,.22,3.7,.5,gold,s*1.55,2.0,0,.08);for(const y of[.25,3.75])box(rw,3.32,.22,.5,gold,0,y,0,.08);
box(rw,13,.2,9,0x8a6644,0,-.1,4.5,.02);box(rw,13,.2,6,0x6f5a78,0,-.1,-3,.02);box(rw,13,9,.2,0x6f80b8,0,4.4,-4.4,.02);
const glass=plane(rw,3,3.4,new T.MeshBasicMaterial({color:0xbfe4ff,transparent:true,opacity:.13,depthWrite:false}),0,2,0);
/* clock, normal and backwards */
const clock=(bw)=>{const g=L.G();const a=L.cyl(g,.95,.95,.14,0xffffff,0,0,0);a.rotation.x=PI/2;const r=shape(g,new T.TorusGeometry(.95,.09,12,40),0xe8483c,0,0,.02);['12','3','6','9'].forEach((t,i)=>{const m=plane(g,.42,.42,textTex(t,'#ffffff','#25222f',128,128,88),sn(i*PI/2)*.66*(bw?-1:1),Math.cos(i*PI/2)*.66,.09);if(bw){m.scale.x=-1;m.material.side=T.DoubleSide}});const h=grp(g),m=grp(g);h.position.z=m.position.z=.12;box(h,.09,.42,.03,0x25222f,0,.19,0);box(m,.06,.62,.03,0xe8483c,0,.29,.02);g.u={h,m,bw};return g};
L.clk=clock(0);L.clkB=clock(1);L.tick=(g,t)=>{const d=g.u.bw?1:-1,n=Math.floor(t*2)+Math.min(1,(t*2%1)*6);g.u.m.rotation.z=d*(n*.26+1);g.u.h.rotation.z=d*(n*.022+3.9)};
const poster=(bw,txt,bg)=>{const g=L.G();box(g,2.0,1.3,.06,0xffffff,0,0,0,.02);const p=plane(g,1.8,1.1,textTex(txt,bg,'#ffffff',540,330,90),0,0,.05);if(bw){p.scale.x=-1;p.material.side=T.DoubleSide}return g};
L.post=poster(0,'HELLO|YOU','#2f8f83');L.postB=poster(1,'HOME|SWEET|HOME','#2f8f83');
L.sheet=L.G();box(L.sheet,3.5,3.9,.12,0xf4f2ff,0,2.0,.36,.05);for(let i=0;i<6;i++)box(L.sheet,.12,3.7,.1,0xdcd8f2,-1.4+i*.56,1.95,.41,.04);
L.fold=L.G();for(let i=0;i<4;i++)box(L.fold,1.1-i*.03,.11,.8,i%2?0xdcd8f2:0xf4f2ff,0,.06+i*.11,0,.04);
L.bed=(k=.6,lx=.5,lz=2.6,li=8)=>{L.indoor();L.night(k,0x232a55);rw.visible=true;L.lamp.position.set(lx,3.2,lz);L.lamp.intensity=li};
/* the room as it looks from inside the mirror: plain walls */
L.inn=L.rm(0x6f80b8,0x6f5a78,0xaab6e8);
L.home=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(L.home,7,1.1,.8,0xffffff,0,.55,-2.9);box(L.home,7.1,.12,.9,0x9a6a44,0,1.15,-2.9);
L.bar=L.G();box(L.bar,.14,12,.14,gold,0,3,1.6,.04);
return L}
