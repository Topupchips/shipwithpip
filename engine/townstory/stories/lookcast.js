/* cast and sets shared by look1 and look2 */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,plane,textTex,town,sn}=X,PI=Math.PI;
L.add('cop',{skin:0xc98a5e,shirt:0x2a4d9c,pants:0x1f2f5c,cap:0x1f2f5c,hair:0x1c1818});box(P.cop.u.up,.16,.18,.04,0xffd34d,-.2,.6,.25,.02);
L.add('pa',{skin:0xf0c4a0,shirt:0x8a6a4a,pants:0x5a5f74,hair:0xf2f2f6,stripe:0xd9b48a});{const u=P.pa.u;box(u.hd,.7,.22,.16,0xffffff,0,.02,.36,.07);box(u.hd,.44,.16,.14,0xffffff,0,-.12,.36,.06);for(const s of[-1,1])box(u.hd,.24,.09,.08,0xffffff,s*.2,.62,.38,.03)}
L.add('ma',{skin:0xe5aa7c,shirt:0xb07cf0,pants:0x7a4bb8,hair:0xf2f2f6,bun:1,long:1,sf:'gl'});
L.add('girl',{skin:0xe5aa7c,shirt:0xb07cf0,pants:0x7a4bb8,hair:0x5a3a24,bun:1,long:1});
L.add('ypa',{skin:0xf0c4a0,shirt:0x8a6a4a,pants:0x5a5f74,hair:0x7a431f,stripe:0xd9b48a});
L.add('skyk',{skin:0xc98a5e,shirt:0xff7a1f,hood:0xd95f0c,stripe:0xffffff,pants:0x5a3a8a,cap:0x12b5a6,hair:0x2a1f1c,shoe:0xffffff});
const kite=L.kite=L.G();{const b=box(kite,1.1,1.1,.06,0xe8483c,0,0,0,.02);b.rotation.z=PI/4;const c=box(kite,.55,.55,.08,0xffd34d,0,0,0,.02);c.rotation.z=PI/4;L.tail=[];for(let i=0;i<5;i++){const t=box(kite,.26,.14,.04,i%2?0x45bdf0:0xffd34d,0,-1-i*.32,0,.03);L.tail.push(t)}}
L.flykite=(x,y,z,k=1)=>{kite.visible=true;kite.position.set(x,y,z);kite.scale.setScalar(k);kite.rotation.set(0,sn(X.GT*1.7)*.2,sn(X.GT*2.2)*.16);L.tail.forEach((t,i)=>{t.position.x=sn(X.GT*5-i*.8)*.1*(i+1);t.rotation.z=sn(X.GT*5-i)*.5})};
const str=L.G();const sm_=new T.Mesh(new T.CylinderGeometry(.016,.016,1,6),L.glow(0xffffff));str.add(sm_);
L.string=(a,b,w=1)=>{str.visible=true;const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);sm_.position.copy(A).addScaledVector(d,.5);sm_.scale.set(w,d.length(),w);sm_.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())};
const post=(txt,bg,fg,fs)=>{const g=L.G();box(g,.16,2.4,.16,0x9a6a44,0,1.2,0);const s=L.sign(txt,2.3,1.5,bg,fg,g,fs);s.visible=true;s.position.set(0,2.6,.1);return g};
L.s1=post('DO NOT|LOOK UP','#ffd34d','#25222f',118);
/* the other town, hanging upside down */
const H=L.H=13.5;const up=L.up=L.G();up.add(town.clone(true));
L.sky=(h=H)=>{up.visible=true;up.position.set(0,h,0);up.rotation.x=PI;X.clouds.visible=false};
L.hang=(p,h=H)=>{p.rotation.z=PI;p.position.y=h-p.position.y};
/* bird shadows */
const birds=[];const bs=L.G();for(let i=0;i<5;i++){const g=grp(bs),m=new T.MeshBasicMaterial({color:0x3d4356});for(const s of[-1,1]){const w=new T.Mesh(new T.PlaneGeometry(.75,.22),m);w.rotation.x=-PI/2;w.rotation.z=s*.35;w.position.set(s*.34,0,.06);g.add(w)}const b=new T.Mesh(new T.CircleGeometry(.17,16),m);b.rotation.x=-PI/2;b.scale.set(1,2,1);g.add(b);birds.push(g)}
L.birds=(U)=>{bs.visible=true;birds.forEach((g,i)=>{g.position.set(-1.5+i*.75+U*.2,.035,4.3-i*.3-U*.9+(i%2)*.7);g.rotation.y=-.2;g.scale.set(.8+.35*sn(X.GT*13+i*1.4),1,1)})};
return L}
