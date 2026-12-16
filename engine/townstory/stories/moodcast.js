/* cast, weather and sets shared by mood1 and mood2 */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,defs,box,grp,shape,plane,textTex,put,sn,town,school,clouds}=X;
L.add('may2',{...defs.mayor,top:0});L.add('pal',{skin:0x9a6543,shirt:0xffc629,stripe:0xe8483c,pants:0x3b5ba8,hair:0x1c1818,bun:1});
/* weather: fall(kind,n,{t,v,x,z,w,d,h,y0,wind}) */
const heart=()=>{const s=new T.Shape();s.moveTo(0,-.5);s.bezierCurveTo(-.75,.05,-.5,.55,-.22,.5);s.bezierCurveTo(-.08,.48,0,.36,0,.28);s.bezierCurveTo(0,.36,.08,.48,.22,.5);s.bezierCurveTo(.5,.55,.75,.05,0,-.5);const g=new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:8});g.translate(0,0,-.08);return g};
const HG=heart(),kinds={rain:[new T.BoxGeometry(.035,.55,.035),0x8fd0ff],flake:[new T.BoxGeometry(.1,.1,.1),0xffffff],heart:[HG,0xff4f86]},im={},d=new T.Object3D();
for(const k in kinds){const m=im[k]=new T.InstancedMesh(kinds[k][0],k=='heart'?new T.MeshStandardMaterial({color:kinds[k][1],roughness:.5}):new T.MeshBasicMaterial({color:kinds[k][1],fog:false}),500);m.frustumCulled=false;m.visible=false;S.add(m)}
L.fall=(k,n,{t=X.GT,v=3,x=0,z=0,w=9,d:dd=9,h=8,y0=0,wind=0,s=1}={})=>{const m=im[k];m.visible=true;m.count=n;for(let i=0;i<n;i++){const f=((t*v*(.8+.4*((i*.271)%1))+i*.7317*h)%h);d.position.set(x+((i*.618034)%1-.5)*w+wind*f+(k=='rain'?0:sn(t*1.6+i)*.16),y0+h-f,z+((i*.754878)%1-.5)*dd);d.rotation.set(0,k=='heart'?sn(t*2+i)*.7:0,k=='heart'?sn(t+i)*.3:wind*(k=='rain'?1:0));d.scale.setScalar(s*(k=='rain'?1:.7+.6*((i*.437)%1)));d.updateMatrix();m.setMatrixAt(i,d.matrix)}m.instanceMatrix.needsUpdate=true};
L.grey=(k=.62,c=0x7f90ab)=>L.night(k,c);
L.pink=()=>{L.night(1,0xffb3d6)};
const hills=S.children.filter(o=>o.isMesh&&o.scale.y==.5).map(o=>[o,o.material]),hw=new T.MeshStandardMaterial({color:0xd3e0f3,roughness:.9});
L.onreset=()=>{for(const[o,m]of hills)o.material=m;for(const k in im)im[k].visible=false;town.position.y=0;school.position.y=0};
/* deep snow: the town sinks, the ground stays at 0 */
const sc=0xe6eefa,snow=L.snow=L.G();box(snow,240,.6,240,sc,0,-.3,0);box(snow,27,.3,17,sc,0,0,-31);for(let i=0;i<26;i++){const a=i*2.4,r=9+i*1.5,x=Math.cos(a)*r,z=sn(a)*r-14;if(z>-3)continue;L.sph(snow,1.6+i%3*.5,sc,x,-.35,z,1.6,.5,1.2)}
L.deep=(y=3.75)=>{if(y>2)for(const[o]of hills)o.material=hw;snow.visible=true;town.position.y=school.position.y=-y;clouds.visible=false};
/* sun with rays */
const sun=()=>{const g=L.G();const m=L.glow(0xffd21f),r=L.glow(0xffb31a);const q=new T.Mesh(new T.SphereGeometry(1.15,30,20),m);g.add(q);g.u=grp(g);for(let i=0;i<10;i++){const b=new T.Mesh(new T.BoxGeometry(.3,.75,.2),r);const a=i*Math.PI/5;b.position.set(sn(a)*1.85,Math.cos(a)*1.85,0);b.rotation.z=-a;g.u.add(b)}return g};
L.suns=[sun(),sun()];L.sunAt=(i,x,y,z,s=1)=>{const g=L.suns[i];g.visible=s>.01;g.position.set(x,y,z);g.scale.setScalar(Math.max(.01,s));g.u.rotation.z=X.GT*.7};
/* dark little cloud */
const cl=L.cloud=L.G(),cm=L.glow(0x4d5672),c2=L.glow(0x68728f);for(const[w,h,x,y,m]of[[1.9,.62,0,0,cm],[1.0,.7,-.35,.36,c2],[.85,.55,.42,.3,c2]])box(cl,w,h,.9,m,x,y,0,.26).castShadow=false;
L.cloudAt=(x,y,z,s=1)=>{cl.visible=true;cl.position.set(x,y+sn(X.GT*3)*.04,z);cl.scale.setScalar(s)};
/* umbrella: handle sits at the origin */
L.umb=c=>{const g=L.G();L.cyl(g,.035,.035,1.5,0x4a5068,0,.7,0);const m=shape(g,new T.ConeGeometry(.95,.5,8),c,0,1.6,0);m.rotation.y=.39;return g};
L.U=[0xe8483c,0xffc629,0x3487ea,0x4fc255].map(L.umb);L.hold=(i,x,y,z,r=0)=>{const g=L.U[i];g.visible=true;g.position.set(x,y,z);g.rotation.z=r};
const pie=L.pie=L.G();L.cyl(pie,.5,.38,.2,0xc9ccd6,0,.1,0);L.cyl(pie,.52,.5,.12,0xe0a052,0,.25,0);for(let i=0;i<9;i++)L.sph(pie,.08,0xc98642,Math.cos(i*.698)*.47,.31,sn(i*.698)*.47);for(const i of[-1,0,1]){box(pie,.07,.04,.85,0xc98642,i*.22,.33,0,.01);box(pie,.85,.04,.07,0xc98642,0,.335,i*.22,.01)}
/* checkers table */
const tb=L.table=L.G();box(tb,1.9,.14,1.3,0xb9774a,0,1.1,0);for(const x of[-.75,.75])box(tb,.16,1.05,1,0x9a6a44,x,.52,0);const bd=L.board=grp(tb);bd.position.y=1.2;for(let i=0;i<6;i++)for(let j=0;j<6;j++)box(bd,.18,.05,.18,(i+j)%2?0x2a2430:0xfff3d0,(i-2.5)*.18,0,(j-2.5)*.18,.005);
L.men=[];for(let i=0;i<8;i++)L.men.push(L.cyl(bd,.075,.075,.06,i<5?0xe8483c:0x3487ea,(i%3-1)*.36+.09*(i%2),.06,(i<5?1:-1)*(.2+(i%2)*.18)));
const post=L.post=L.G();L.cyl(post,.09,.11,5.4,0x4a5068,0,2.7,0);L.sph(post,.28,0xfff3c4,0,5.5,0);
/* rooms */
const den=L.den=L.rm(0xd9b8f2,0xb98352,0xffffff,0xc8935f);box(den,2.5,2.1,.1,0xffffff,0,3.2,-3.25);plane(den,2.2,1.8,L.glow(0xeaf3ff),0,3.2,-3.18);box(den,.1,1.8,.06,0xffffff,0,3.2,-3.15);box(den,2.2,.1,.06,0xffffff,0,3.2,-3.15);for(const s of[-1,1])box(den,.5,2.5,.16,0xe8483c,s*1.42,3.15,-3.1);
const cls=L.cls=L.rm(0xcdeac0,0xe0a765);box(cls,4.6,2.0,.12,0xb9774a,0,3.55,-3.2);plane(cls,4.3,1.75,textTex('MATH TEST','#2d6a4f','#e9fff2',900,366,140),0,3.55,-3.12);
L.desks=L.G();for(const[x,z]of[[0,1.0],[-1.35,-1.1],[1.35,-1.1]]){box(L.desks,1.15,.1,.7,0xd9974f,x,.95,z);for(const s of[-1,1])box(L.desks,.08,.95,.6,0x8a93a8,x+s*.5,.47,z);box(L.desks,.4,.02,.5,0xffffff,x,1.01,z,.005)}
/* snowman */
const sm=L.man=L.G();L.sph(sm,.85,0xf4f8ff,0,.7,0);L.sph(sm,.62,0xf4f8ff,0,1.75,0);L.sph(sm,.47,0xf4f8ff,0,2.6,0);for(const s of[-1,1]){L.sph(sm,.065,0x25222f,s*.17,2.7,.42);box(sm,.9,.07,.07,0x7a4a2c,s*.95,1.95,0).rotation.z=s*.45}const nose=shape(sm,new T.ConeGeometry(.09,.5,14),0xff8a1f,0,2.58,.65);nose.rotation.x=Math.PI/2;for(const y of[1.55,1.85])L.sph(sm,.065,0x25222f,0,y,.61);box(sm,.8,.16,.8,0xe8483c,0,2.2,0,.07);L.mth=box(sm,.2,.05,.05,0x25222f,0,2.4,.42,.02);
/* moving truck, seen from the back */
const tr=L.truck=L.G();box(tr,2.7,2.5,4,0xff9a4d,0,1.85,-2.2,.1);box(tr,2.3,2.05,.1,0x3a2f45,0,1.85,-.17,.03);box(tr,2.7,.3,.5,0x4a5068,0,.5,0,.05);for(const s of[-1,1]){const w=L.cyl(tr,.42,.42,.35,0x25222f,s*1.15,.42,-.9);w.rotation.z=Math.PI/2;box(tr,.22,.16,.1,0xe8483c,s*1.15,.72,.22)}for(const[x,y,c]of[[-.75,1.15,0xd9a066],[-.7,1.75,0xc98b50]])box(tr,.7,.6,.4,c,x,y,-.05);
return L}
