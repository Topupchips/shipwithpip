/* cast and sets shared by box1, box2, box3. Strict rule: the box holds this very town, so whatever happens to the box happens to the sky one moment later. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,plane,textTex,put,sn,sm,lp,town,school,clouds}=X,PI=Math.PI;
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});L.add('big',defs.mayor);L.add('bigK',defs.kid);L.add('mk',defs.kid);L.add('mm',defs.mayor);L.add('tot',{skin:0xffdbb8,shirt:0xffc629,pants:0x3487ea,hair:0xe8923a,long:1});
const bas=(t,bg,fg,w,h,fs)=>new T.MeshBasicMaterial({map:textTex(t,bg,fg,w,h,fs).map});
/* the box: hollow, two flaps, a label and a number that glows */
const CB=0xd9a566,CD=0xb98646,bx=L.box=L.G();box(bx,1.6,.06,1.3,CD,0,.03,0,.01);box(bx,1.6,1.1,.06,CB,0,.55,.65,.01);box(bx,1.6,1.1,.06,CB,0,.55,-.65,.01);for(const s of[-1,1])box(bx,.06,1.1,1.3,CB,s*.8,.55,0,.01);
const fl=[-1,1].map(s=>{const f=grp(bx);f.position.set(s*.8,1.1,0);box(f,.8,.05,1.34,CB,-s*.4,.02,0,.01);box(f,.1,.055,1.35,0xf3dfb4,-s*.75,.023,0,.01);return f});
plane(bx,1.42,.3,textTex('DO NOT OPEN','#fffbe8','#c9281f',860,182,118),0,.86,.69);
const nums=[...Array(8)].map((_,i)=>plane(bx,.56,.56,bas(String(i),'#e0281f','#ffffff',256,256,215),0,.38,.69));
const mini=grp(bx);box(mini,1.46,.05,1.18,0x86d860,0,.1,0,.01);box(mini,.36,.052,1.18,0x70778a,0,.104,0,.01);for(let i=0;i<3;i++)for(const s of[-1,1]){const z=-.38+i*.38;box(mini,.26,.2,.26,[0xff9f7d,0x82ccff,0xffdd75,0xcfaaf8,0xa5e893,0xff9abb][i*2+(s+1)/2],s*.46,.22,z,.02);const r=shape(mini,new T.ConeGeometry(.22,.14,4),0xc4554a,s*.46,.39,z);r.rotation.y=PI/4}
L.mini=mini;L.bx=(n,x,y,z,{s=1,ry=0,open=0,tilt=0}={})=>{bx.visible=true;bx.position.set(x,y,z);bx.rotation.set(0,ry,tilt);bx.scale.setScalar(s);nums.forEach((m,i)=>m.visible=i==n);fl[0].rotation.z=open*2.3;fl[1].rotation.z=-open*2.3;mini.visible=open>.02};
/* label */
const lb=L.label=L.G();box(lb,1.9,1.3,.03,0xfffbe8,0,0,0,.01);plane(lb,1.84,1.24,textTex('FROM:|9 HILL ROAD|TO:|9 HILL ROAD','#fffbe8','#2a3a8c',900,606,118),0,0,.03);
/* my room */
const rm=L.my=L.rm(0xbcd3f2,0xc08d5c,0xffffff);box(rm,1.5,.5,3,0xffffff,3.1,.45,-1.6,.15);box(rm,1.55,.3,2,0x3487ea,3.1,.72,-1.1,.12);box(rm,1.6,1.5,.2,0x9a6a44,3.1,.75,-3.1);box(rm,1.9,1.7,.1,0xffffff,-2.5,3.0,-3.27);L.wm=new T.MeshBasicMaterial({color:0x9fdcff});plane(rm,1.6,1.4,L.wm,-2.5,3.0,-3.2);box(rm,.08,1.4,.06,0xffffff,-2.5,3.0,-3.18);
const tb=L.tb=L.G();box(tb,2.6,.14,1.5,0xb9774a,0,.83,0);for(const s of[-1,1])box(tb,.16,.8,1.3,0x9a6a44,s*1.1,.4,0);
const sh=L.shelf=L.G();box(sh,3,.14,1.1,0x9a6a44,0,3.5,-2.75);for(const s of[-1,1])box(sh,.14,.5,.8,0x7a4a2c,s*1.2,3.2,-2.85);
L.room=(k=.85)=>{L.indoor();rm.visible=true;L.dim(k);S.environmentIntensity=.42*k;L.wm.color.setHex(k<.5?0x0c1030:0x9fdcff);if(k<.5){L.lamp.position.set(0,2.6,2.4);L.lamp.intensity=8}};
L.table=(n,x=0,z=0,o)=>{tb.visible=true;tb.position.set(x,0,z);L.bx(n,x,.9,z,{s:.7,...o})};
/* the sky: a line of light, the far wall of the big box, the giant behind it */
const gl=c=>new T.MeshBasicMaterial({color:c,fog:false});const line=L.line=L.G();plane(line,400,1,gl(0xffffff),0,0,0);
const bk=L.bk=L.G();plane(bk,500,260,gl(0xffe7b0),0,60,-120);
const wall=L.wall=L.G();box(wall,260,22,2,CD,0,11,-66,.3);box(wall,262,1.6,3,0xf3dfb4,0,22,-66,.3);for(const s of[-1,1]){const f=box(wall,30,2,70,CB,s*40,34,-50,.3);f.rotation.z=s*.75}
const fing=L.fing=L.G();for(const s of[-1,1])for(let i=0;i<4;i++)box(fing,2.5,7,3,0xf5bd96,s*13+(i-1.5)*3,20.5-(i%3?0:.7),-64,.9);
const stars=[];const st=L.stars=L.G(),sg=new T.SphereGeometry(1,10,8),sM=gl(0xfff6cf);for(let i=0;i<110;i++){const m=new T.Mesh(sg,sM);m.position.set(i?sn(i*12.9898)*46:3,i?20+((i*37.7)%52):30,-70);m.userData.r=i?.22+(i%5)*.07:.62;st.add(m);stars.push(m)}
L.star=(n,tw=1)=>{st.visible=true;stars.forEach((m,i)=>{m.visible=i<n;m.scale.setScalar(m.userData.r*(1+.25*sn(X.GT*4+i*2)*tw))})};
L.out=(open=0)=>{clouds.visible=open<=0;if(open>0){S.fog.near=160;S.fog.far=420}};
L.giant=(p,up,o={})=>{bk.visible=wall.visible=true;put(p,0,-92,{s:23,y:lp(-56,-13,up),settle:0,nod:.22,...o})};
const pc=L.pencil=L.G();L.cyl(pc,.07,.07,1.2,0xffc629,0,.75,0);shape(pc,new T.ConeGeometry(.07,.16,14),0x25222f,0,.08,0).rotation.x=PI;L.cyl(pc,.072,.072,.12,0xff7fb5,0,1.4,0);
const bl=L.blanket=L.G();box(bl,1.9,1.25,1.6,0x3487ea,0,.62,0,.12);for(let i=-1;i<2;i++)box(bl,.2,1.27,1.62,0xffffff,i*.55,.62,0,.1);
const ring=[['a',-1.25,-.6],['d',1.3,-.8],['c',-2.1,-2.2],['b',2.1,-2.4],['e',-.6,-2.8],['x1',.8,-3.2]];
L.crowd=(o,n=6)=>ring.slice(0,n).forEach(([k,x,z],i)=>put(P[k],x,z,typeof o=='function'?o(i):o));
L.onreset=()=>{P.mayor.u.hat.visible=true;S.fog.near=34;S.fog.far=120};
return L}
