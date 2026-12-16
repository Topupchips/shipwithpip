/* cast and sets shared by desk1 and desk2 (spooky mystery, classroom) */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,plane,textTex,put,light,sn,spring}=X,PI=Math.PI,{cyl,sph,rm}=L;
L.add('milo',{skin:0xd9a27a,shirt:0xffd34d,hood:0xe8b923,pants:0x2f6f5e,hair:0x3a2620,cap:0x7a4bd0,shoe:0xffffff,sf:'fr'});
const room=L.room=rm(0xc3d9c8,0xc99a62,0xffffff);const bd=L.bd=(t,fs)=>{const g=L.G();box(g,4.6,2.0,.12,0xb9774a,0,3.6,-3.2);plane(g,4.3,1.7,textTex(t,'#2d6a4f','#e9fff2',900,356,fs),0,3.6,-3.12);return g};
L.b1=bd('GOOD MORNING',104);
const desk=p=>{const g=p?grp(p):L.G();box(g,1.15,.1,.75,0xd9974f,0,1.0,0);for(const a of[-1,1])for(const b of[-1,1])box(g,.07,1.0,.07,0x9aa4bb,a*.5,.5,b*.3);return g};
const chair=p=>{const g=p?grp(p):L.G();box(g,.8,.1,.7,0x3487ea,0,.62,0,.03);box(g,.8,.75,.1,0x3487ea,0,1.05,-.33,.03);for(const a of[-1,1])for(const b of[-1,1])box(g,.06,.62,.06,0x9aa4bb,a*.34,.31,b*.28);return g};
const row=L.row=L.G();[[-2.3,-1.9],[-.85,-1.9],[.85,-1.9],[2.3,-1.9],[-2.3,-.1],[2.3,-.1]].forEach(([x,z])=>{desk(row).position.set(x,0,z);});
L.desk=desk();L.chair=chair();L.desk2=desk();
L.seat=(k,x,z,o={})=>{put(P[k],x,z-.55,{s:.82,...o})};
L.kids=(o={})=>[['a',-2.3,-1.9],['b',-.85,-1.9],['c',.85,-1.9],['d',2.3,-1.9],['e',-2.3,-.1],['mail',2.3,-.1]].slice(0,5).forEach(([k,x,z],i)=>L.seat(k,x,z,typeof o=='function'?o(i):o));
const pencil=L.pencil=L.G();cyl(pencil,.035,.035,.55,0xffc629,0,.36,0);shape(pencil,new T.ConeGeometry(.035,.1,12),0xf0d2a8,0,.04,0).rotation.x=PI;cyl(pencil,.037,.037,.07,0xff7fb5,0,.66,0);
L.page=(t,fs)=>{const g=L.G();box(g,2.3,1.7,.03,0xffffff,0,0,0,.004);plane(g,2.2,1.6,textTex(t,'#fffdf3','#2a2f55',760,552,fs),0,0,.02);return g};
const fr=L.frame=L.G();{const c=0x8a5432;box(fr,5.3,.28,.2,c,0,4.0,0);box(fr,5.3,.28,.2,c,0,.3,0);for(const s of[-1,1])box(fr,.28,3.9,.2,c,s*2.5,2.15,0)}
const wall=L.wall=L.G();box(wall,30,16,.2,0x9fc6e8,0,4,-3.4).castShadow=false;box(wall,30,.2,16,0x7fb57a,0,-.1,2,.02);
/* ghost look: every mesh of a person see-through */
const gm=new Map();L.ghost=(p,k)=>{p.traverse(m=>{if(!m.isMesh||m===p.u.blob)return;if(!m.userData.o)m.userData.o=m.material;if(m===p.u.fp){m.visible=k>.4;return}if(k>=1){m.material=m.userData.o;return}let g=gm.get(m.userData.o);if(!g){g=m.userData.o.clone();g.transparent=true;gm.set(m.userData.o,g)}g.opacity=k;m.material=g;m.castShadow=false});p.u.blob.visible=k>.6};
L.cls=(k=1)=>{L.indoor();room.visible=row.visible=true;L.night(k,0xc3d9c8);S.fog.near=20;S.fog.far=80;L.lamp.position.set(0,4,1.5);L.lamp.intensity=k<.8?8:2;light(0,-.5,6)};
L.onreset=()=>{for(const p of[P.milo,K]){if(p.u.g){L.ghost(p,1);p.traverse(m=>{if(m.isMesh)m.castShadow=m!==p.u.fp&&m!==p.u.blob});p.u.fp.visible=p.u.blob.visible=true}}};P.milo.u.g=K.u.g=1;
return L}
