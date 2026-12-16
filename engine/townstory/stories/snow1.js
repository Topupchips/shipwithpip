/* The snowman is one step closer every morning */
import cast from './elevcast.js';
export default X=>{const L=cast(X),{T,S,P,K,put,cam,light,say,box,shape,plane,grp,sm,lp,sn,out}=X,PI=Math.PI;
/* snowman, about 3.1 tall, faces the camera at ry 0 */
function man(){const g=L.G(),u=g.u={};const w=0xf4f8ff,co=0x23222c,br=0x7a5030;L.sph(g,.95,w,0,.82,0,1,.92,1);L.sph(g,.7,w,0,1.85,0);const h=u.h=grp(g);h.position.y=2.35;L.sph(h,.52,w,0,.38,0);
for(const s of[-1,1]){L.sph(h,.085,co,s*.18,.5,.46);L.sph(h,.09,0xffb3bd,s*.31,.29,.39,1,.7,.4)}
for(let i=0;i<7;i++){const a=(i-3)*.15;L.sph(h,.038,co,Math.sin(a)*.5,.33-Math.cos(a*2.2)*.15,.48-Math.abs(i-3)*.022)}
const n=shape(h,new T.ConeGeometry(.085,.5,16),0xff8a1f,0,.38,.72);n.rotation.x=PI/2;for(let i=0;i<3;i++)L.sph(g,.07,co,0,1.6+i*.24,.66+(i==1?.04:0));
const sc=shape(g,new T.TorusGeometry(.43,.12,12,36),0x3487ea,0,2.38,0);sc.rotation.x=PI/2;box(g,.22,.62,.1,0x3487ea,.28,2.05,.62,.04).rotation.z=.12;
u.A=[-1,1].map(s=>{const a=grp(g);a.position.set(s*.6,2.0,.05);L.cyl(a,.035,.05,1.0,br,0,.5,0);for(const k of[-1,0,1]){const f=L.cyl(a,.02,.028,.28,br,k*.1,1.08,0);f.rotation.z=-k*.7}a.e=grp(a);a.e.position.y=1.12;return a});u.hat=grp(h);u.hat.position.y=.8;return g}
function set(m,x,z,{s=1,ry=0,y=0,arms=1,a=[-1.1,1.1],ax=[0,0],tilt=0,hop=0}={}){m.visible=true;m.position.set(x,y+hop,z);m.scale.setScalar(s);m.rotation.set(0,ry,tilt);m.u.A.forEach((r,i)=>{r.visible=!!arms;r.rotation.set(ax[i],0,-a[i])});m.u.hat.visible=false}
const M=man(),mob=[...Array(9)].map(man);
const dhat=p=>{const h=L.hat(p,0x3a4a7a,0xffc629);h.scale.setScalar(1.05);return h};const hm=dhat(M.u.hat);hm.position.y=.06;const hd=dhat(P.dad.u.hat);hd.position.y=.1;
function mit(p,c=0xe8382c){const g=grp(p);box(g,.34,.4,.18,c,0,.22,0,.1);box(g,.14,.24,.16,c,.22,.14,0,.06);box(g,.36,.13,.2,0xffffff,0,-.02,0,.04);return g}
const mh=mit(M.u.A[0].e);mh.scale.setScalar(1.25);const mg=L.G();mit(mg);
/* things the nine others found */
mob.forEach((m,i)=>{const e=m.u.A[i%2].e,c=L.HC[i];if(i==0||i==5)mit(e,c).scale.setScalar(1.3);else if(i==1||i==7)L.hat(e,c,0xffffff);else if(i==2)L.sph(e,.32,c,0,.3,0);else if(i==3){box(e,.26,.6,.2,c,0,.3,0,.08);box(e,.5,.24,.2,c,.12,.02,0,.08)}else if(i==4){box(e,.62,.8,.14,c,0,.4,0,.04);box(e,.5,.68,.16,0xffffff,0,.4,0,.02)}else if(i==6){L.cyl(e,.02,.02,1,0xffffff,0,.5,0);L.sph(e,.38,0xff5fa2,0,1.3,0,1,1.15,1)}else{box(e,.5,.3,.3,c,0,.2,0,.06);L.sph(e,.13,0xffffff,0,.5,0)}});
/* snowy yard, fence at the back */
const yard=L.G();box(yard,240,1,240,0xeef5ff,0,-.5,0,.02);for(let i=-14;i<15;i++){box(yard,.5,1.5,.14,0xb9774a,i*.8,.75,-13,.06);box(yard,.52,.16,.2,0xffffff,i*.8,1.54,-13,.06)}for(const y of[.5,1.1])box(yard,24,.14,.1,0x9a6040,0,y,-13.1,.03);
for(const[x,z,s]of[[-5.2,-9,1],[5,-10.5,1.15],[-3.4,-17,1.3],[2.5,-18,1.5],[7.5,-16,1.4],[-8,-15,1.5],[-6.5,-3,.9],[6.5,-4,.9]]){const t=grp(yard);t.position.set(x,0,z);t.scale.setScalar(s);L.cyl(t,.2,.25,1,0x7a5030,0,.5,0);for(let i=0;i<3;i++){shape(t,new T.ConeGeometry(1.4-i*.35,1.6,9),0x2f8a63,0,1.5+i*.95,0);shape(t,new T.ConeGeometry(.82-i*.22,.9,9),0xffffff,0,1.9+i*.95,0)}}
for(let i=0;i<9;i++)L.sph(yard,1.6,0xf8fbff,sn(i*2.4)*9,-.05,-6-i,1.6,.22,1);
const flakes=L.G();const fm=new T.MeshBasicMaterial({color:0xffffff}),fs=[...Array(90)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.05,6,5),fm);flakes.add(m);return m});
const snow=(z=0)=>{flakes.visible=true;fs.forEach((m,i)=>m.position.set(sn(i*7.3)*6+sn(X.GT+i)*.2,7-((X.GT*1.1+i*.79)%7),z+Math.cos(i*3.7)*6-3))};
const day=(z,n)=>{L.indoor();yard.visible=true;snow(z);n?L.night(n,0x1b2a5c):L.dim(.82)};
const trail=L.G();for(let i=0;i<9;i++){const m=L.cyl(trail,.62,.62,.02,0xb4c8ea,sn(i*1.7)*.3,.012,-1.8-i*1.3)}
/* wall with a wide window */
function pane(c,x,y0,y1,sky){const g=L.G();box(g,14,y0+1,.3,c,0,(y0-1)/2,0,.02);box(g,14,6,.3,c,0,y1+3,0,.02);for(const s of[-1,1]){box(g,6,y1-y0,.3,c,s*(x+3),(y0+y1)/2,0,.02);box(g,.16,y1-y0+.2,.45,0xffffff,s*x,(y0+y1)/2,.05,.04)}for(const y of[y0,y1])box(g,x*2+.3,.18,.5,0xffffff,0,y,.05,.04);plane(g,12,9,L.glow(sky),0,3,-3);box(g,14,.1,10,0xb07a4c,0,-.05,5,.02);return g}
const bed=pane(0x8fa3d8,1.35,1.5,3.7,0x24366e);for(const s of[-1,1])box(bed,.5,2.7,.2,0xf0c24a,s*1.55,2.6,.3,.08);
const kit=pane(0xffe3b8,1.75,2.35,4.35,0xa9dcff);box(kit,12,1.0,.8,0xffffff,0,.5,.6);box(kit,12.1,.12,.9,0x9a6a44,0,1.06,.6);
const fr=L.G();box(fr,2.6,4.3,.2,0xd4dfec,0,2.15,-.75,.05);for(const s of[-1,1])box(fr,.16,4.3,1.6,0xe6eef7,s*1.25,2.15,0,.05);for(const y of[.08,4.25])box(fr,2.6,.18,1.6,0xe6eef7,0,y,0,.05);plane(fr,2.3,4.0,L.glow(0xbfe9ff),0,2.15,-.63);for(let i=0;i<9;i++)shape(fr,new T.ConeGeometry(.1,.35+(i*5%4)*.14,10),0xffffff,-1+i*.25,3.95-(i*5%4)*.06,.6).rotation.x=PI;for(let i=0;i<5;i++)L.sph(fr,.34,0xffffff,-.95+i*.47,.2,.55,1,.6,.6);const fl=L.sign('FREEZER',1.5,.36,'#3487ea','#ffffff',fr);fl.position.set(0,4.55,.75);const fd=grp(fr);fd.position.set(1.3,0,.8);fd.rotation.y=1.15;box(fd,.18,4.3,1.3,0xf2f7fc,0,2.15,.65,.05);
const cone=grp(M.u.hat);{const c=shape(cone,new T.ConeGeometry(.26,.7,20),0xe0a35a,0,.48,0);L.sph(cone,.3,0xff9ac0,0,.08,0,1,.6,1)}
const hats=(d,c)=>{hm.visible=!!d;cone.visible=!!c;M.u.hat.visible=!!(d||c)};
const base=()=>{mh.visible=false;hd.visible=false;hats(0,0)};L.onreset=base;
const kn=(U,t)=>[0,.34,.68].reduce((a,o)=>a+(U>t+o?Math.exp(-(U-t-o)*22):0),0);
const hopz=(U,ts,zs)=>{let z=zs[0],h=0;ts.forEach((t,i)=>{const k=(U-t+.28)/.28;if(k>0){z=lp(zs[i],zs[i+1],sm(k));h=k<1?.7*sn(PI*k):0}});return[z,h]};
return{
s_rule(q,U,D){const[z,h]=hopz(U,[.5,1.3,2.1],[-6.4,-4.4,-2.5,-.9]);day(0,[.5,1.3,2.1].some(t=>U>t-.28&&U<t)?.42:0);set(M,.55,z,{arms:0,hop:h});X.shake=[.5,1.3,2.1].reduce((a,t)=>a+(U>t?.05*Math.exp(-(U-t)*9):0),0);put(K,-.62,1.5,{s:.82,ry:.15,f:U>2.1?'shock':'worry',p:'idle',p2:U>2.1?'gasp':null,k2:(U-2.1)*7,look:1});cam(.1,2.0,6.6,.05,1.95,-1);light(0,-1,9)},
s_fence(q,U,D){day(-5);set(M,.4,-11.3,{arms:0});put(K,-.6,-4.2,{s:.85,ry:PI-.2,f:'ask'});const c=sm(U/D);cam(lp(.3,.2,c),2.2,lp(1.6,.8,c),.1,1.8,-11,46);light(0,-7,11)},
s_arms(q,U,D){day(-4);const a=sm((U-.5)*2.5);set(M,0,-7,{arms:U>.5,a:[-1.1,lp(1.1,.35,a)+sn(U*7)*.28*a],tilt:.05*a});cam(lp(.5,0,sm(U/D)),2.1,lp(-.2,-2.3,sm(U/D)),0,2.0,-7);light(0,-7,8)},
s_dad(q,U,D){day(0);const x=lp(-.55,.3,U/D),b=Math.abs(sn(U*6))*.07;hd.visible=true;put(P.dad,x-.75,0,{ry:PI/2-.35,walk:6,f:'grump',p:'plead',lean:-.16});set(M,x+.62,.35,{s:.8,y:.4+b,ry:-.1,a:[-1.0,.7+sn(U*8)*.3],tilt:-.14});cam(.1,2.1,7.5,.1,1.75,0);light(0,0,7)},
s_hat(q,U,D){day(0);set(M,.65,-.5,{s:.95,ry:-.15,a:[-1.1,1.5]});hats(1,0);const a=U>D*.5;put(P.dad,-.85,.3,{ry:.35,f:a?'shock':'ask',p:'idle',p2:a?'up':'ear',k2:U*4,hy:a?.3:0,react:D*.5});cam(0,2.2,lp(6.6,6.0,sm(U/D)),0,2.05,0);light(0,0,6)},
s_window(q,U,D){L.indoor();L.night(.45,0x1b2a5c);bed.visible=true;set(M,.25,-1.35,{s:.95,y:lp(-2.2,-.1,sm((U-.45)*2.2)),a:[-.5,.5],ax:[.5,.5],tilt:.06});hats(1,0);put(K,-.55,1.9,{s:.8,f:U>1.3?'shock':'happy',ry:lp(.1,2.5,sm((U-1.3)*4)),react:1.3});L.lamp.position.set(.3,2.8,1.6);L.lamp.intensity=6;cam(0,2.3,lp(6.6,5.6,sm(U/D)),0,2.25,0);light(0,0,6)},
s_mom(q,U,D){L.indoor();kit.visible=true;const k=Math.max(0,(U-.9)/.5),n=Math.floor(k),f=k-n;const x=2.6-(n+sm(f))*1.15;set(M,x,-1.5,{s:.9,y:.9,ry:0,hop:k>0?.45*sn(PI*f):0,a:[-1.1,.4+sn(U*9)*.3]});hats(1,0);put(P.mom,-.82,1.7,{s:.95,ry:.45,f:'smug',p:'hips',talk:U>.7&&U<2.2});put(K,.85,1.8,{s:.82,ry:-.35,f:U>1.3?'shock':'worry',p:'point',p2:U>1.3?'gasp':null,k2:(U-1.3)*6});cam(0,2.3,lp(7.6,7.2,sm(U/D)),0,2.35,0);light(0,1,6)},
s_knock(q,U,D){L.inside(.4);const k=kn(U,1.75);L.leaf.rotation.y=0;L.leaf.position.z=-3.08+k*.05;X.shake=k*.025;put(K,-.5,1.0,{s:.85,ry:U>1.75?PI-.6:.2,f:U>1.75?'shock':'worry',react:1.75});if(U>1.75)say('KNOCK KNOCK',.5,3.0,-2.6,1.75,.75);cam(.3,1.9,lp(6.2,5.3,sm(U/D)),0,1.9,-2);light(0,0,6)},
s_open(q,U,D){L.inside(.4);const k=sm((U-.2)/.8);L.leaf.rotation.y=-k*1.9;set(M,0,-2.75,{s:.84,a:[-.3,.3],ax:[.4,.4],arms:0});M.visible=k>.5;hats(1,0);put(K,-.95,.5,{s:.82,ry:PI-.5,f:'shock'});L.lamp.position.set(.3,2.6,-.4);L.lamp.intensity=6*k+1;const c=sm(U/D);cam(lp(.7,.2,c),2.0,lp(4.6,2.2,c),.05,1.95,-3);light(0,-1,6)},
s_mitten(q,U,D){L.inside(.6);L.leaf.rotation.y=-1.9;set(M,.15,-2.3,{s:.84,a:[-.35,1.2],ax:[1.0,0]});hats(1,0);mh.visible=true;L.lamp.position.set(0,2.8,.4);L.lamp.intensity=7;const c=sm(U/D);cam(-.2,2.2,lp(2.7,1.8,c),-.3,2.1,-2.4);light(0,-1,5)},
s_lost(q,U,D){day(0);set(M,.6,-1.2,{arms:0});put(K,-.75,-.5,{s:.85,ry:1.0,f:'joy',p:'plead',jump:Math.abs(sn(U*7))*.12});mg.visible=true;const k=Math.min(1,U/.5);mg.position.set(-.15,lp(1.3,.12,k*k),1.7);mg.rotation.set(-.9,.3,lp(2,.35,k));mg.scale.setScalar(1.5);cam(0,1.75,lp(5.9,5.5,sm(U/D)),0,1.6,0);light(0,0,6)},
s_walk(q,U,D){day(-2,.6);trail.visible=true;set(M,.45,-.6,{ry:-.25,a:[-1.2,1.2],ax:[.5,.2],tilt:.06*sn(U*3)});hats(1,0);const h=sm((U-.9)*2.5);put(K,lp(-1.2,-.42,h),lp(.7,.15,h),{s:.85,ry:lp(1.0,.75,h),f:'joy',p:'plead',p2:'fly',k2:h*2,tilt:.16*h});L.lamp.position.set(0,3,3);L.lamp.intensity=14;const c=sm(U/D);cam(lp(.2,.7,c),lp(2.0,3.4,c),lp(5.0,7.2,c),0,lp(1.8,1.5,c),-1);light(0,-2,9)},
s_freezer(q,U,D){L.indoor();L.kit.visible=true;fr.visible=fl.visible=true;fr.position.set(.35,0,-1.6);set(M,.35,-1.3,{s:.9,a:[-.25,.3+sn(U*8)*.2],ax:[.5,.3]});hats(0,1);put(K,-.95,.6,{s:.82,ry:.35,f:'joy',p:'wave'});cam(.1,2.2,lp(7.4,6.9,sm(U/D)),.1,2.1,0);light(0,0,6)},
s_end(q,U,D){day(-3);const pos=[[-1.25,-2.2],[1.3,-2.4],[0,-3.6],[-2.1,-5],[2.2,-5.2],[.75,-6.2],[-.95,-6.8],[-2.9,-8.6],[2.9,-8.8]];mob.forEach((m,i)=>{const t=.5+i*.1,k=(U-t+.25)/.25;set(m,...pos[i],{s:1,hop:k<1?Math.max(0,3*(1-k)):Math.abs(sn(U*5+i))*.05,a:i%2?[-1.1,.45+sn(U*5+i)*.12]:[-.45+sn(U*5+i)*.12,1.1]});m.visible=k>0});const e=U>2.2;put(K,0,1.5,{s:.8,ry:lp(PI,0,sm((U-2.0)*4)),f:e?'flat':'shock',p:'idle',p2:e?'shrug':null,k2:(U-2.3)*5,look:0});const c=sm(U/D);cam(0,lp(2.5,3.5,c),lp(6.4,7.6,c),0,lp(1.9,2.0,c),-2,52);light(0,-3,11)},
}}
