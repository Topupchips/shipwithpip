/* cast, tear jars and sets shared by cry1 and cry2 */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,put,sn}=X,{sph,cyl}=L,PI=Math.PI;
L.add('gran',{skin:0xf0c4a0,shirt:0xc0567a,pants:0x6a4b7c,hair:0xf2f2f6,bun:1,long:1,sf:'gl'});box(P.gran.u.up,.5,.5,.03,0xfff3df,0,.34,.24,.05);
const glass=new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.3,roughness:.1,depthWrite:false}),blue=new T.MeshBasicMaterial({color:0x35a8ff}),shine=new T.MeshBasicMaterial({color:0xd8f3ff});
const CG=new T.CylinderGeometry(.36,.36,.8,28),LG=new T.CylinderGeometry(.33,.33,.12,28),SG=new T.SphereGeometry(.22,20,16),DG=new T.ConeGeometry(.2,.36,20),EG=new T.SphereGeometry(.05,10,8),LM=new T.MeshStandardMaterial({color:0xffc629,roughness:.5});
const me=(p,g,m,x,y,z)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);p.add(q);return q};
/* jar: base at y 0, .92 tall */
const mk=(par,lab)=>{const g=grp(par);const t=grp(g);me(t,SG,blue,0,.3,0);me(t,DG,blue,0,.53,0);me(t,EG,shine,-.08,.36,.19);me(g,CG,glass,0,.4,0);const l=me(g,LG,LM,0,.86,0);l.castShadow=true;if(lab){const w=.6;plane(g,w,.22,textTex(lab,'#fff8e4','#22202a',500,184,lab.length>4?120:150),0,.2,.375)}g.u={t};return g};
const J={};L.jar=(k,x,y,z,{s=1,full=1,ry=0,lab}={})=>{const g=J[k]??=(()=>{const q=L.G();q.u=mk(q,lab).u;return q})();g.visible=true;g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);g.u.t.visible=full>0;g.u.t.scale.setScalar(Math.max(.01,full));return g};
/* person holds a jar in both hands */
L.hold=(k,p,x,z,o={},j={})=>{const s=o.s??1,ry=o.ry??0;put(p,x,z,{p:'plead',...o});L.jar(k,x+sn(ry)*.74*s,.93*s+(j.dy||0),z+Math.cos(ry)*.74*s,{s:.8*s,ry,...j})};
/* crying: two arcs of drops from the eyes. t = seconds since it started (can be negative offset at frame 0) */
const drops=[],DR=new T.SphereGeometry(.075,10,8);for(let i=0;i<240;i++){const m=me(S,DR,blue,0,0,0);m.visible=false;drops.push(m)}let dn=0;
L.weep=(t,x,y,z,{ry=0,k=1,n=48,w=1,s=1}={})=>{for(let i=0;i<n&&dn<240;i++){const life=.95,a=t-i/n*life;if(a<0)continue;const v=a%life,c=Math.floor(a/life),sd=i%2?1:-1,r=sn(i*12.9+c*7.7)*.5+.5,q=sn(i*5.3+c*3.1);const m=drops[dn++];const lx=sd*(.22+v*(1.0+r*.45)*k*w),ly=-.1+v*(2.0+r*.5)*k-v*v*4.6*Math.sqrt(k),lz=.42+v*(.5+q*.3);m.visible=y+ly>0;m.position.set(x+lx*Math.cos(ry)+lz*sn(ry),y+ly,z-lx*sn(ry)+lz*Math.cos(ry));m.scale.setScalar((.8+r*.7)*s*Math.min(1,.45+v*2.2))}};
L.onreset=()=>{dn=0;drops.forEach(m=>m.visible=false)};
/* giant onion */
const on=L.onion=L.G();sph(on,.7,0xb0568f,0,.62,0,1.1,.9,1.1);for(let i=0;i<9;i++){const m=shape(on,new T.TorusGeometry(.7,.018,6,40),0xd98cbf,0,.62,0);m.scale.set(1.105,.905,1.105);m.rotation.y=i*PI/9}cyl(on,.1,.26,.3,0xd9a8c4,0,1.3,0);for(const s of[-1,0,1]){const b=box(on,.1,.6,.1,0x5fca68,s*.12,1.65,0,.04);b.rotation.z=-s*.35}
L.tab=L.G();box(L.tab,2.1,.14,1.5,0xb9774a,0,.86,0);for(const a of[-1,1])for(const b of[-1,1])box(L.tab,.16,.84,.16,0x8a5432,a*.9,.42,b*.6);
const kit=L.kit=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(kit,7,1.1,.8,0xffffff,0,.55,-2.9);box(kit,7.1,.12,.9,0x9a6a44,0,1.15,-2.9);box(kit,1.9,1.5,.1,0xffffff,2.2,3.2,-3.25);box(kit,1.65,1.25,.14,0x9fdcff,2.2,3.2,-3.25);
/* basement: 6 x 10 = sixty jars */
const cel=L.cel=L.rm(0x5d6a92,0x6f5844,0x4d5878);box(cel,12,3,.2,0x5d6a92,0,10,-3.4,.02);const sh=L.sh=L.G();for(let r=0;r<10;r++){box(sh,4.9,.1,.8,0x9a6a44,0,.5+r*.86,-2.9,.02);for(let c=0;c<6;c++){const j=mk(sh);j.position.set((c-2.5)*.76,.55+r*.86,-2.85);j.scale.setScalar(.78)}}for(const s of[-1,1])box(sh,.14,9.2,.84,0x8a5432,s*2.45,4.6,-2.9,.03);
L.plank=L.G();for(const y of[1.0,2.5,4.0])box(L.plank,4.2,.1,.95,0x9a6a44,0,y,0,.02);box(L.plank,4.2,5,.1,0x6b4a35,0,2.2,-.5,.02);
L.base=(x=0,z=2,k=.45,i=14)=>{L.indoor();L.night(k,0x232a55);cel.visible=true;L.lamp.position.set(x,3.2,z);L.lamp.intensity=i};
return L}
