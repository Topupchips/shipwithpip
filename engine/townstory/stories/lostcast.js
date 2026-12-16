/* cast and sets shared by lost1 and lost2 (spooky mystery, school hallway) */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,plane,textTex,put,light,sn}=X,PI=Math.PI;
L.add('bare',{...defs.kid,cap:undefined});
L.add('pal',{skin:0x9a6543,shirt:0x3487ea,stripe:0xffd34d,pants:0x434a64,hair:0x1c1818,sf:'gl'});L.add('paln',{...defs.pal,sf:''});
const hall=L.hall=L.G();{box(hall,7,.2,40,0xd9dfee,0,-.1,-12,.02);for(let j=0;j<18;j++)for(let i=0;i<3;i++)if((i+j)%2)box(hall,2.2,.02,2,0xb7c2dd,(i-1)*2.2,.006,4-j*2,.005).castShadow=false;for(const s of[-1,1]){box(hall,.2,7,40,0xf2e6c8,s*3.4,3.4,-12,.02).castShadow=false;for(let j=0;j<16;j++){const z=2-j*1.6;if(j%6==5)continue;box(hall,.5,3.1,1.45,[0x3f8fd0,0x3a7fbe][j%2],s*3.15,1.6,z,.05);box(hall,.54,.5,.9,0x2f6aa3,s*3.14,2.6,z,.03)}}box(hall,7,.2,40,0xe8ecf5,0,6.6,-12,.02).castShadow=false;for(let j=0;j<8;j++)plane(hall,1.6,.5,L.glow(0xfff8e0),0,6.48,1-j*4).rotation.x=PI/2;box(hall,7,7,.2,0xe9d9b0,0,3.4,-31,.02);box(hall,2.4,3.4,.2,0x8a5432,0,1.7,-30.8)}
/* clock on a wall sign */
const clock=L.clock=L.G();L.cyl(clock,.75,.75,.14,0xffffff,0,0,0).rotation.x=PI/2;L.cyl(clock,.85,.85,.1,0x25222f,0,0,-.03).rotation.x=PI/2;const hh=box(clock,.08,.42,.04,0x25222f,0,.18,.1,.01),mh=grp(clock);box(mh,.05,.6,.04,0xd1262e,0,.28,.12,.01);L.mh=mh;
/* the box */
const bx=L.bx=L.G();{const c=0xc98f55;box(bx,1.8,.08,1.3,0x8a5f36,0,.04,0,.01);for(const s of[-1,1]){box(bx,.08,1.1,1.3,c,s*.9,.55,0,.02);box(bx,1.8,1.1,.08,s>0?c:0xb57d48,0,.55,s*.65,.02);const f=box(bx,.08,.6,1.28,0xd9a064,s*1.12,1.26,0,.02);f.rotation.z=-s*.85}const f=box(bx,1.78,.5,.06,0xd9a064,0,1.2,.84,.02);f.rotation.x=1.0;plane(bx,1.5,.62,textTex('LOST|AND FOUND','#fff3d0','#b5331f',600,250,86),0,.55,.7)}
L.glowin=new T.PointLight(0xfff0b0,0,6,1.4);bx.add(L.glowin);L.glowin.position.set(0,.6,0);
/* things */
const cap=L.cap=L.G();box(cap,.9,.28,.82,0xff7a1f,0,.14,0,.12);box(cap,.68,.07,.4,0xff7a1f,0,.05,.5,.035);L.sph(cap,.05,0xff7a1f,0,.3,0);
const gl=L.gl=L.G();for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.24,.045,12,28),X.mat(0xd1336b));t.position.x=s*.3;gl.add(t)}box(gl,.16,.05,.05,0xd1336b,0,.05,0,.02);
const note=L.note=L.G();box(note,1.7,1.5,.02,0xfff9e0,0,0,0,.004);plane(note,1.6,1.4,textTex('DO NOT|LOOK IN|THE BOX|TOMORROW','#fff9e0','#2a4fa8',560,490,82),0,0,.015);
const flat=L.slip=L.G();box(flat,.8,.02,.7,0xfff9e0,0,0,0,.004);
/* look up out of the box */
const pit=L.pit=L.G();for(const s of[-1,1]){box(pit,.2,4,4.4,0xb57d48,s*2.0,2,0,.02);box(pit,4.2,4,.2,0xa87040,0,2,s*2.0,.02)}plane(pit,30,30,L.glow(0xfff6da),0,14,0).rotation.x=PI/2;
L.hallway=(k=1)=>{L.indoor();hall.visible=true;L.isdown=false;L.night(k,k>.8?0x8e98b8:0x1b2038);S.fog.near=12;S.fog.far=46;L.lamp.position.set(0,4.5,1.5);L.lamp.intensity=k<.8?9:4;light(0,-1,7)};
L.down=(o={})=>{L.hallway(o.k??1);L.isdown=true;bx.visible=true;bx.position.set(0,0,0)};
L.cam=(a,b,c,d,e,f,g)=>X.cam(a,b,c,d,L.isdown?e-.5:e,f,g);L.onreset=()=>{L.isdown=false;L.glowin.intensity=0};
return L}
