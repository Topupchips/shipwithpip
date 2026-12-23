/* In this town, you are as tall as the nicest thing you did today. Mister Bo is a giant who lies across the river every night. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,plane,textTex,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
const W=0xeceef4;
L.add('sis',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x3487ea,hair:0x7a431f,long:1});
L.add('gma',{skin:0xe5aa7c,shirt:0x9a5be0,pants:0x5a5f74,hair:W,bun:1,sf:'gl'});
L.add('bo',{skin:0xb57a50,shirt:0x2f8f5b,stripe:0xffd34d,pants:0x4a5a7a,hair:0x3a2a20,sf:'st',boot:1,shoe:0x7a431f});
{const g=grp(P.bo.u.hd);g.position.set(0,.14,.36);box(g,.66,.2,.16,0x3a2a20,0,-.02,0,.07);box(g,.54,.4,.15,0x3a2a20,0,-.24,.01,.07)}
const B=P.bo,G=9;
/* grow: size a before q, springs to b after */
const gr=(U,q,a,b)=>U<q?a:lp(a,b,spring(U-q,13,8));
/* sets */
const flw=L.G();cyl(flw,.03,.03,.6,0x3f9b45,0,.3,0);for(let i=0;i<5;i++)sph(flw,.1,0xff7fb5,Math.cos(i*1.26)*.12,.62,sn(i*1.26)*.12);sph(flw,.08,0xffd34d,0,.64,.02);
const fence=L.G();for(let i=-9;i<10;i++)box(fence,.32,1.45,.12,0xffffff,i*.44,.72,0,.05);for(const y of[.4,1.1])box(fence,8.4,.16,.1,0xf0f0f6,0,y,-.08,.03);
const fries=L.G();box(fries,.42,.48,.26,0xe8483c,0,0,0,.05);for(let i=0;i<6;i++)box(fries,.06,.4,.06,0xffd34d,-.14+i*.056,.3+(i%2)*.06,0,.01);
const fries2=L.G();box(fries2,.42,.48,.26,0xe8483c,0,0,0,.05);for(let i=0;i<4;i++)box(fries2,.06,.36,.06,0xffd34d,-.1+i*.07,.28,0,.01);
const hall=L.rm(0xf3c9a8,0xa8714a,0xffffff,0x9c6641);
const fr=L.G();for(const s of[-1,1])box(fr,.3,3.1,.4,0xffffff,s*1.0,1.55,0,.05);box(fr,2.3,.32,.4,0xffffff,0,3.2,0,.05);plane(fr,1.6,.45,textTex('CLASS 3','#ffc629','#25222f',400,112,70),0,3.75,.05);
const desks=[0,1,2].map(()=>{const g=L.G();box(g,1.2,.1,.8,0xb9774a,0,.8,0,.03);for(const s of[-1,1])box(g,.1,.8,.7,0x8a5432,s*.5,.4,0);return g});
const pod=L.G();box(pod,1.7,1.8,1.1,0x8a5432,0,.9,0,.06);box(pod,1.9,.14,1.3,0x6b4020,0,1.86,0,.04);plane(pod,1.4,.7,textTex('BE NICE','#ffd928','#3a2a5c',500,250,110),0,1.0,.56);cyl(pod,.03,.03,.6,0x25222f,.5,2.2,.2);sph(pod,.09,0x25222f,.5,2.52,.2);
const chart=L.G();box(chart,1.3,4.2,.08,0xfff3c4,0,2.1,0,.03);for(let i=0;i<9;i++)box(chart,i%2?.25:.5,.04,.1,0x3a2a5c,-.4,.4+i*.45,.02,.005);[1.25,1.29,1.33,1.27,1.31].forEach((y,i)=>box(chart,.55,.05,.1,0xe8483c,.15,y,.03,.005));plane(chart,.9,.4,textTex('ME','#fff3c4','#e8483c',300,130,100),.15,1.65,.06);
const bush=L.G();box(bush,1.9,1.1,1,0x46b455,0,.55,0,.3);box(bush,1.2,.8,.9,0x5fca68,.15,1.1,0,.3);
const rv=L.G();box(rv,240,.2,13,0x2f6fc0,0,-.02,0,.01);for(let i=0;i<10;i++)box(rv,6,.05,.25,0x8fc4ff,-40+i*9+(i%3)*2,.1,-4+(i*3.7)%9,.05);for(const s of[-1,1]){box(rv,5,2.0,5,0x9aa0b0,s*9.5,.8,0,.1);box(rv,2,1.2,4,0x9aa0b0,s*6.4,1.4,0,.1).rotation.z=s*.35;box(rv,240,.5,.4,0x9a6a44,0,.15,s*6.6,.1)}
const stars=L.G();for(let i=0;i<90;i++){const m=sph(stars,.15+i%3*.07,0,sn(i*12.9)*70,16+(i*7.3)%40,-80);m.material=L.glow(0xfff6d8);m.castShadow=false}
const moon=L.G();{const m=sph(moon,4,0,0,0,0);m.material=L.glow(0xfff2c0)}
const bus=L.G();box(bus,3.6,1.6,1.5,0xffc629,0,1.0,0,.22);for(let i=0;i<4;i++)box(bus,.6,.55,1.54,0xbfe6ff,-1.2+i*.78,1.35,0,.05);for(const x of[-1.1,1.1])for(const z of[-.72,.72])cyl(bus,.3,.3,.18,0x25222f,x,.3,z).rotation.x=PI/2;for(const z of[-.45,.45]){const h=sph(bus,.14,0,1.82,.75,z);h.material=L.glow(0xfff6c0)}
const beam=L.G();{const m=new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.18,depthWrite:false});const c=new T.Mesh(new T.ConeGeometry(1.4,6,24,1,true),m);c.rotation.z=PI/2;c.position.set(-3,0,0);beam.add(c)}
const blank=L.G();box(blank,2.6,.12,2.0,0xe8483c,0,0,0,.05);for(let i=0;i<4;i++)box(blank,.24,.13,2.02,0xffd34d,-.9+i*.6,0,0,.02);
const nite=(k=.42)=>{L.indoor();L.night(k,0x243070);L.lawn.visible=stars.visible=moon.visible=true;moon.position.set(-30,34,-90)};
/* Bo lying on his back across the river: feet at +x, face up */
const HY=-1.8,BH=8,HX=-7.8,HH=1.8,lie=(x,y,z,o={})=>{put(B,x,z,{s:G,y,...o});B.rotation.set(0,0,PI/2)};
L.follow('t_end');
return{
t_rule(q,U,D){const a=U>q,k=gr(U,q,.68,1.12);put(B,4.5,-26,{s:G,ry:-.2,f:'happy'});put(P.a,-.75,.4,{s:k,ry:.45,f:a?'joy':'happy',p:a?'up':'plead',react:q});flw.visible=true;flw.position.set(a?.45:-.3,a?1.25:lp(.8,1.1,sm(U/q)),a?.4:.6);flw.scale.setScalar(1.2);put(P.gma,.85,0,{ry:-.4,f:a?'joy':'happy',p:a?'idle':'plead',react:q});put(P.d,-2.4,-3.5,{s:.5,f:'happy',p:'wave'});put(P.e,-2.9,-6,{s:1.5,f:'smug',p:'hips'});cam(lp(.3,0,sm(U/D)),2.4,lp(7.6,7.0,sm(U/D)),0,2.1,0);light(0,-1,8)},
t_fries(q,U,D){const a=U>q,k=gr(U,q,.68,1.25);put(P.sis,-.7,.3,{s:k,ry:.45,f:a?'joy':'happy',p:a?'up':'plead',react:q});fries.visible=fries2.visible=true;fries.position.set(-.25,lp(.95,1.0,U/D),.75);fries.visible=!a;fries2.position.set(.45,1.05,.6);fries2.visible=a;put(P.b,.85,.1,{s:.68,ry:-.45,f:'joy',p:a?'idle':'plead',nod:.15});cam(0,1.9,lp(6.2,5.7,sm(U/D)),0,1.6,0);light(0,0,6)},
t_fence(q,U,D){fence.visible=true;fence.position.set(0,0,.6);put(P.sis,.8,-.4,{s:1.25,f:'joy',p:'wave',ry:-.1});put(K,-.7,-.4,{s:.68,f:'grump',p:'idle',jump:.35+ab(sn(U*6))*.45});put(P.c,-2.1,-.4,{s:.7,f:'flat',jump:.3+ab(sn(U*6+1))*.45});cam(lp(.2,0,sm(U/D)),2.3,lp(8.4,7.8,sm(U/D)),0,1.9,0);light(0,0,7)},
t_teach(q,U,D){L.indoor();hall.visible=true;const a=U>q,k=gr(U,q,1,1.45);put(P.teacher,0,-1.6,{s:k,f:a?'joy':'happy',p:a?'up':'idle',talk:U<q,react:q});[['x1',-1.6],['x2',0],['x3',1.6]].forEach(([n,x],i)=>{desks[i].visible=true;desks[i].position.set(x,0,1.3);put(P[n],x,1.8,{s:.62,ry:PI-x*.12,p:a?'up':'idle',jump:a?ab(sn(U*8+i))*.2:0})});cam(0,2.6,lp(8.6,8.0,sm(U/D)),0,2.3,-.5);light(0,0,8)},
t_duck(q,U,D){L.indoor();hall.visible=fr.visible=true;fr.position.set(0,0,-1);const z=lp(-3,-.6,sm(Math.min(1,U/(D-1)))),dk=U>D-1.4;put(P.teacher,0,z,{s:1.45,walk:U<D-1?5:0,lean:.3,nod:.05,f:dk?'grump':'worry',p:'idle'});cam(lp(1.4,1.0,sm(U/D)),2.6,lp(8.2,7.6,sm(U/D)),0,2.6,-1);light(0,-1,8)},
t_may(q,U,D){pod.visible=true;pod.position.set(0,0,-2.2);['b','c','d','e'].forEach((n,i)=>put(P[n],[-2.6,-1.4,1.4,2.6][i],1.3+(i%2)*.4,{ry:PI+(i-1.5)*.1,f:'flat',nod:sn(U*1.5+i)*.25}));say('...AND THAT IS WHY',0,3.0,-2.2,.4,.8,D-.3);cam(lp(.4,0,sm(U/D)),3.2,lp(8.5,8,sm(U/D)),0,1.8,-1.4);light(0,-1,8)},
t_may2(q,U,D){pod.visible=true;pod.position.set(0,0,-.6);put(Y,0,-.6,{s:.32,y:1.93,f:'smug',p:'wave'});put(K,1.6,-.2,{s:.68,ry:-.4,f:'flat',p:'cross'});cam(0,1.6,lp(6.2,5.6,sm(U/D)),.3,1.3,-.6);light(0,-.6,5)},
t_bo(q,U,D){const c=sm(U/(D-.6));put(B,0,-8,{s:G,f:'happy',p:U>D-1.6?'wave':'idle',walk:U<D-2.2?2.5:0});L.cloudsUp.visible=true;L.cloudsUp.position.set(0,6,-20);put(P.a,-2.2,1.5,{s:.9,ry:PI-.4,f:'shock',p:'gasp'});put(P.c,2.0,1.8,{s:.9,ry:PI+.4,f:'shock',p:'point'});cam(lp(0,3,c),lp(1.6,9,c),lp(8,40,c),0,lp(3,12,c),-8,lp(60,58,c));light(0,-6,26)},
t_never(q,U,D){put(B,1.2,-3.2,{s:G,f:'happy'});['a','b','d'].forEach((n,i)=>put(P[n],-2.0+i*1.25,.8+(i%2)*.3,{s:.95,ry:.2-i*.15,f:'ask',p:'shrug',talk:U<D-.8&&i==1}));cam(lp(.4,0,sm(U/D)),2.4,lp(8,7.4,sm(U/D)),0,2.6,-1);light(0,-1,9)},
t_me(q,U,D){L.indoor();hall.visible=chart.visible=true;chart.position.set(.9,0,-3.2);put(K,.9,-2.6,{s:.5,f:'grump',p:'cross',look:1});put(P.sis,-1.1,-1.4,{s:1.25,ry:.3,f:'smug',p:'hips'});cam(0,2.2,lp(7.2,6.6,sm(U/D)),0,1.9,-1.6);light(0,-1,7)},
t_night(q,U,D){nite();bush.visible=true;bush.position.set(-1.6,0,1.0);put(K,-.4,.9,{s:.5,f:'smug',look:1,hy:.3});put(B,lp(4,9,U/D),-14-U*2,{s:G,ry:PI-.3,walk:2.5});L.lamp.position.set(0,3,3);L.lamp.intensity=10;cam(lp(-.4,0,sm(U/D)),1.8,lp(6.5,6,sm(U/D)),.8,2.6,-6);light(0,-4,14)},
t_river(q,U,D){nite();rv.visible=true;rv.position.set(0,0,-10);put(B,lp(-14,-2,sm(U/(D-.5))),-10,{s:G,ry:.9,walk:U<D-.6?2:0,f:'happy'});cam(0,9,22,0,8,-10,58);light(0,-8,22)},
t_lie(q,U,D){nite();rv.visible=true;rv.position.set(0,0,-10);const k=sm((U-.4)/(D-1.2));put(B,10.5,-10,{s:G,f:k<1?'happy':'joy',y:-k*HY});B.rotation.set(0,0,k*PI/2);cam(0,6,22,0,4,-10,62);light(0,-8,22)},
t_bus(q,U,D){nite();rv.visible=true;rv.position.set(0,0,-10);lie(10.5,-HY,-10,{f:'joy'});bus.visible=beam.visible=true;const x=lp(16,-16,U/(D-.4)),h=lp(0,BH,sm((12-ab(x+.6))/2.5));bus.position.set(x,h,-10.3);bus.rotation.set(0,PI,0);beam.position.set(x-1.8,h+.8,-10.3);beam.rotation.set(0,PI,0);cam(0,6,22,0,4,-10,62);light(0,-8,22)},
t_years(q,U,D){nite(.5);rv.visible=true;rv.position.set(0,0,-10);lie(10.5,-HY,-10,{f:U>D-1.6?'smug':'happy'});put(K,-2.0,-3.8,{s:.5,ry:-.5,f:'shock',p:'gasp'});say('SHH.',HX+2,HH+4.6,-6,D-1.6,.9);cam(-2.2,2.4,4.5,-3.8,2.6,-7,60);light(-3,-6,12)},
t_blank(q,U,D){const t=Math.min(1,U/(D*.6));nite(lp(.5,.9,sm((U-D*.6)/(D*.4))));rv.visible=true;rv.position.set(0,0,-10);lie(10.5,-HY,-10,{f:'joy'});blank.visible=true;blank.scale.setScalar(1.6);blank.position.set(-.8,lp(BH+1.2,BH+.15,sm(t)),-10);put(K,1.6,-10,{y:BH,s:.5,ry:-.4,f:'joy',p:t<1?'up':'idle'});cam(1.4,BH+2.6,1,-.2,BH+.4,-10,58);light(0,-10,12)},
t_end(q,U,D){L.indoor();L.lawn.visible=true;rv.visible=true;rv.position.set(0,0,-10);lie(10.5,-HY,-10,{f:'joy'});blank.visible=true;blank.scale.setScalar(1.6);blank.position.set(-.8,BH+.15,-10);const a=U>q;put(K,-2.1,-2.6,{s:gr(U,q,.5,.85),ry:.25,f:'joy',p:a?'up':'idle',react:q});put(Y,-.6,-2.4,{s:.32,ry:-.5,f:a?'shock':'smug',p:a?'gasp':'hips',react:q});cam(-1.35,1.7,3.0,-1.45,1.15,-3,58);light(-1,-3,8)},
}}
