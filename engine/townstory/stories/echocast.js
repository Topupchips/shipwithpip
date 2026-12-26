/* ECHO (original hero, ours): Wren can step into any sound she has heard and come out where it was made. Cost: that sound is gone for her forever.
   Cast and sets shared by echo1, echo2. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,P,box,plane,textTex,sm,lp,sn}=X,PI=Math.PI,{sph,cyl}=L;
L.add('wren',{skin:0xc98a5e,shirt:0x12b5a6,stripe:0xffd928,pants:0x3d4a7a,hair:0x2a1a14,long:1});
L.add('wmom',{skin:0xc98a5e,shirt:0xff9a4d,pants:0x5b6fae,hair:0x2a1a14,long:1});
L.add('tb',{skin:0xffd3ad,shirt:0xe8483c,pants:0x3a3f50,hair:0xd9b25a});
L.add('bmom',{skin:0xffd3ad,shirt:0x9a5be0,pants:0x434a64,hair:0xd9b25a,long:1});
L.add('tob',{skin:0x7a4d32,shirt:0x4a6fd0,stripe:0xffffff,pants:0x5a4a3a,hair:0x1c1818});
const glowM=(c,o=1)=>new T.MeshBasicMaterial({color:c,fog:false,transparent:o<1,opacity:o});
/* sound rings: a glowing hoop you can walk into */
const RC={};L.ring=(c,id='')=>{const key=c+':'+id;if(RC[key])return RC[key];const g=RC[key]=L.G();const t=new T.Mesh(new T.TorusGeometry(1.25,.1,16,64),glowM(c));g.add(t);const d=new T.Mesh(new T.CircleGeometry(1.2,48),glowM(c,.28));g.add(d);
 const t2=new T.Mesh(new T.TorusGeometry(.85,.05,12,48),glowM(0xffffff,.7));g.add(t2);g.u={t,d,t2};return g};
L.spin=(g,x,y,z,U,s=1,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,0);const p=1+sn(U*6)*.04;g.scale.setScalar(Math.max(.01,s*p));g.u.t2.rotation.z=U*2;g.u.t2.scale.setScalar(.9+.1*sn(U*5))};
/* music notes */
const NP=[];const note=()=>{const g=L.G();const m=glowM(0xffffff);const h=new T.Mesh(new T.SphereGeometry(.13,14,10),m);h.scale.set(1.2,.9,.6);g.add(h);const s=new T.Mesh(new T.BoxGeometry(.04,.42,.04),m);s.position.set(.13,.2,0);g.add(s);const f=new T.Mesh(new T.BoxGeometry(.16,.05,.04),m);f.position.set(.2,.39,0);g.add(f);g.u={m};return g};
for(let i=0;i<14;i++)NP.push(note());
/* notes(i0,n,from,to,U,color,speed,size): notes float from a point to a point and fade out at the end */
L.notes=(i0,n,a,b,U,c,v=.5,s=1,wob=.35)=>{for(let i=0;i<n;i++){const g=NP[i0+i];if(!g)break;const f=(U*v+i/n)%1;g.visible=true;g.u.m.color.setHex(c);g.position.set(lp(a[0],b[0],f)+sn(i*2.7+U*3)*wob,lp(a[1],b[1],f)+sn(f*PI)*.6,lp(a[2],b[2],f));g.rotation.set(0,0,sn(U*4+i)*.3);g.scale.setScalar(Math.max(.01,s*(f<.12?f/.12:f>.8?(1-f)/.2:1)))}};
/* sparkle burst when someone pops in or out */
const SP=[...Array(12)].map(()=>{const g=L.G();const m=new T.Mesh(new T.OctahedronGeometry(.09),glowM(0xffffff));g.add(m);g.u={m};return g});
L.burst=(x,y,z,t,U,c=0xffffff)=>{const r=U-t;if(r<0||r>.7)return;SP.forEach((g,i)=>{const a=i*PI/6;g.visible=true;g.u.m.material.color.setHex(c);g.position.set(x+Math.cos(a)*r*2.2,y+sn(a)*r*2.2,z);g.scale.setScalar(Math.max(.01,1-r/.7)*1.4)})};
/* pop scale: 1 until t, then shrinks into the ring; appear(t) the other way */
L.gone=(t,U)=>U<t?1:Math.max(.01,1-sm((U-t)/.35));
L.come=(t,U)=>U<t?.01:Math.max(.01,X.spring(U-t,14,9));
/* school bell on the roof */
const bell=L.bell=L.G();box(bell,.12,1.6,.12,0x7a4a2c,-.8,.8,0);box(bell,.12,1.6,.12,0x7a4a2c,.8,.8,0);box(bell,1.8,.14,.2,0x7a4a2c,0,1.62,0);
const bb=L.G(bell);bb.position.y=1.55;{const c=new T.Mesh(new T.CylinderGeometry(.22,.55,.75,32,1,true),X.mat(0xffc629));c.material.side=T.DoubleSide;c.position.y=-.42;c.castShadow=true;bb.add(c);sph(bb,.24,0xffc629,0,-.05,0);sph(bb,.1,0x7a4a2c,0,-.82,0)}bell.u={bb};
/* kitchen */
const kit=L.kit=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);{box(kit,7,1.1,.8,0xffffff,0,.55,-2.9);box(kit,7.1,.12,.9,0x9a6a44,0,1.15,-2.9);box(kit,1.9,1.7,.1,0xffffff,-1.6,3.1,-3.25);box(kit,1.65,1.45,.14,0x9fdcff,-1.6,3.1,-3.25);box(kit,1.2,2.6,.9,0xdfe8f2,3,1.3,-2.8);
 box(kit,2.4,.12,1.4,0xd9974f,0,1.0,.4);for(const a of[-1,1])box(kit,.12,1,.12,0xb0753b,a*1.05,.5,.4);cyl(kit,.18,.15,.3,0xffffff,.6,1.2,.4);plane(kit,1.4,.9,textTex('WREN|AND MOM','#fff6d6','#d1454f',420,270,70),1.5,3.2,-3.28)}
/* the tree full of birdsong */
const tree=L.tree=L.G();box(tree,.5,2.4,.5,0x9a6a44,0,1.2,0,.1);box(tree,3.2,2.2,3,0x46b455,0,3.3,0,.6);box(tree,2.3,1.6,2.2,0x5fca68,.2,4.6,.1,.5);
const BD=[];for(let i=0;i<5;i++){const b=L.G(tree);box(b,.34,.28,.26,[0xff6f91,0xffd34d,0x45bdf0,0xff9a4d,0xa77bf3][i],0,0,0,.08);box(b,.12,.06,.1,0xff9a1f,0,0,.17,.02);b.position.set(-1.2+i*.6,2.35+(i%2)*.9,1.55);BD.push(b)}tree.u={BD};
/* old water tower */
const wt=L.wt=L.G();for(const a of[-1,1])for(const b of[-1,1]){const l=box(wt,.22,6.2,.22,0x8a6a54,a*1.1,3.1,b*1.1,.04);l.rotation.set(b*.08,0,-a*.08)}
box(wt,2.6,.16,2.6,0x8a6a54,0,3,0,.04);cyl(wt,2.5,2.5,.12,0x7a5a44,0,6.08,0);for(let i=0;i<16;i++){const a=i*PI/8;box(wt,.06,.8,.06,0x7a5a44,Math.cos(a)*2.42,6.5,sn(a)*2.42,.01)}{const r=new T.Mesh(new T.TorusGeometry(2.42,.04,8,64),X.mat(0x7a5a44));r.rotation.x=PI/2;r.position.y=6.9;wt.add(r)}cyl(wt,1.75,1.75,2.3,0xb5674a,0,7.3,0);cyl(wt,1.8,1.8,.18,0x8a5a44,0,6.2,0);cyl(wt,1.8,1.8,.18,0x8a5a44,0,8.4,0);
{const r=new T.Mesh(new T.ConeGeometry(1.95,.9,32),X.mat(0x8a5a44));r.position.y=8.9;r.castShadow=true;wt.add(r)}
plane(wt,2.0,.6,textTex('1952','#b5674a','#fff3df',400,120,90),0,7.4,1.78);
const lad=L.lad=L.G();for(const s of[-1,1])box(lad,.06,1.6,.06,0xb0b6c0,s*.22,.8,0,.01);for(let i=1;i<5;i++)box(lad,.44,.05,.05,0xb0b6c0,0,i*.32,0,.01);
/* far hills at dusk */
const hill=L.hill=L.G();for(let i=0;i<6;i++){const m=new T.Mesh(new T.SphereGeometry(9+i%3*3,24,16),X.mat([0x4f7a64,0x5a8a6e,0x47705e][i%3]));m.scale.y=.45;m.position.set(-30+i*12,-2,-10-(i%2)*6);hill.add(m)}
/* a jar of sound, glowing (episode 1 ending, episode 2) */
const JC={};L.jar=(c,lab,id='')=>{const key=c+':'+lab+':'+id;if(JC[key])return JC[key];const g=JC[key]=L.G();const gl=new T.Mesh(new T.CylinderGeometry(.28,.28,.62,28),new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.35,roughness:.1}));gl.position.y=.31;g.add(gl);
 const core=new T.Mesh(new T.SphereGeometry(.17,16,12),glowM(c));core.position.y=.3;g.add(core);cyl(g,.3,.3,.1,0x9a6a44,0,.66,0);if(lab)plane(g,.5,.24,textTex(lab,'#fff6d6','#25222f',300,144,lab.length>8?40:56),0,.3,.29);g.u={core};return g};
const night=(k=.32)=>{L.night(k);L.lawn.visible=false};L.dusk=k=>L.night(k,0x3a2c5e);L.nite=night;
return L}
