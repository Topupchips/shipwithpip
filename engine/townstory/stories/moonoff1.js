/* In this town, the last person awake turns off the moon (a big lever on the hill). Everybody races to bed.
   Mom is always last ("she likes the quiet"). I stay awake: she makes my lunch, fixes my jacket, checks on me, then walks up alone.
   Warm end: I beat her up the hill, turn off the moon myself, and mom falls asleep first. Payoff: my own lunch is mostly cookies. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,plane,textTex,face,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L;
const MOM=L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
const DAD=L.add('dad',{skin:0xe8b48a,shirt:0x4f7fc9,stripe:0xffffff,pants:0x3a4a6a,hair:0x3a2a1c});
const SIS=L.add('sis',{skin:0xffcb9c,shirt:0xffc629,pants:0x9a5be0,hair:0x9a4f22,long:1});
const sg=grp(SIS.u.hd);sg.position.set(0,.3,.4);for(const s of[-1,1])box(sg,.3,.18,.06,0x1b1a2b,s*.19,0,0,.04);box(sg,.14,.05,.05,0x1b1a2b,0,.03,0,.01);
const shut=(p,m='line')=>{p.u.fp.material=face('shut',m,p.u.sf,0)};
L.follow('x_end');
/* sky: moon and stars */
const moon=L.G();moon.add(new T.Mesh(new T.SphereGeometry(1,40,28),L.glow(0xfff4c8)));
const stars=L.G();for(let i=0;i<120;i++){const m=sph(stars,.09+i%3*.04,0,sn(i*12.9)*40,4+(i*7.3)%30,-40);m.material=L.glow(0xfff6d8);m.castShadow=false}
const mA=(x,y,z,k,on=1)=>{moon.visible=true;moon.position.set(x,y,z);moon.scale.setScalar(k);moon.children[0].material.color.setHex(on?0xfff4c8:0x3a4060)};
const nite=(k=.45)=>{L.night(k,0x243070);stars.visible=true};
/* the moon switch */
const sw=L.G();box(sw,.5,2.4,.5,0x4a5068,0,1.2,0,.05);box(sw,1.3,1.2,.3,0x6a7090,0,2.2,.2,.08);
const lev=grp(sw);lev.position.set(0,2.2,.4);box(lev,.14,1.0,.14,0xb0b6c0,0,.5,0,.03);sph(lev,.2,0xe8483c,0,1.05,0);
const swS=L.sign('MOON',1.1,.4,'#25222f','#fff4c8',sw);swS.position.set(0,3.2,.25);
const lever=(on,x,z,ry=0)=>{sw.visible=true;sw.position.set(x,0,z);sw.rotation.y=ry;lev.rotation.x=lp(-.75,.95,on)};
/* hill seen from far */
const hill=L.G();sph(hill,9,0x3f8a4a,0,-6,-8);const HY=(x,z)=>-6+Math.sqrt(Math.max(0,81-x*x-(z+8)*(z+8)));
const tl=L.G();for(let i=0;i<30;i++){const m=box(tl,.4,.3,.1,L.glow(0xffd870),sn(i*7.7)*14,.4+(i%3)*.5,-24-(i%4),.02);m.castShadow=false}
const top=(k=.45)=>{L.indoor();nite(k);L.lawn.visible=true;tl.visible=true};
/* lantern */
const lant=L.G();box(lant,.3,.4,.3,L.glow(0xffd870),0,0,0,.05);box(lant,.36,.08,.36,0x4a5068,0,.24,0,.02);
const lan=(x,y,z)=>{lant.visible=true;lant.position.set(x,y,z)};
/* bedroom */
const room=L.rm(0x6f86d6,0x8a6a5a);box(room,1.8,1.5,.1,0xffffff,-1.8,3.1,-3.28);const win=box(room,1.55,1.25,.14,0x9fdcff,-1.8,3.1,-3.26);
const mk=c=>{const g=L.G();box(g,2,.5,3,0x9a6a44,0,.3,0);box(g,1.9,.3,2.9,0xffffff,0,.62,0,.1);box(g,2.0,.32,1.9,c,0,.7,.55,.12);box(g,2.1,1.6,.18,0x9a6a44,0,.9,-1.5);box(g,1.2,.5,.3,0xffffff,0,1.05,-1.2,.12);return g};
const bedA=mk(0x3487ea),bedB=mk(0xff7fb5);
const inBed=(b,p,x,z,o={})=>{b.visible=true;b.position.set(x,0,z);put(p,x,z-.8,{s:o.s||1,y:.35,p:'idle',...o});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.5};
const shoes=L.G();for(const s of[-1,1]){box(shoes,.34,.42,.6,0xe8483c,s*.25,.2,0,.1);box(shoes,.36,.1,.62,0xffffff,s*.25,.02,0,.03)}
const room2=(k=.4)=>{L.indoor();room.visible=true;L.night(k,0x232a55);win.material.color.setHex(0x22306a);L.lamp.position.set(.5,3.2,2.4);L.lamp.intensity=6;L.lamp.color.setHex(0xbfd0ff)};
/* kitchen */
const kit=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(kit,7,1.1,.8,0xffffff,0,.55,-2.9);box(kit,7.1,.12,.9,0x9a6a44,0,1.15,-2.9);
const tab=L.G();box(tab,2.6,.14,1.3,0xb9774a,0,1.1,0,.04);for(const s of[-1,1])for(const z of[-.5,.5])box(tab,.12,1.1,.12,0x8a5432,s*1.15,.55,z);
const box1=L.G();box(box1,1.0,.5,.7,0xe8483c,0,.25,0,.08);const lid=grp(box1);lid.position.set(0,.5,-.35);box(lid,1.0,.08,.7,0xd1454f,0,0,.35,.04);
const sand=box(box1,.5,.18,.4,0xf2c983,-.2,.55,0,.04);const apple=sph(box1,.15,0xe8483c,.28,.62,0);const note=L.sign('LOVE YOU',.5,.25,'#ffffff','#d1454f',box1,60);note.position.set(0,.75,.1);
const cook=[...Array(12)].map((_,i)=>{const c=cyl(box1,.16,.16,.07,0x9a6a44,sn(i*2.1)*.28,.55+i*.075,Math.cos(i*1.7)*.12);c.rotation.z=sn(i)*.3;return c});
const jack=L.G();box(jack,1.0,.06,1.1,0xe8483c,0,0,0,.03);for(const s of[-1,1]){const a=box(jack,.32,.06,.9,0xe8483c,s*.62,0,.1,.03);a.rotation.y=s*.35}const patch=box(jack,.32,.08,.32,0xffd928,.15,.03,.1,.04);
const chair=L.G();box(chair,1.0,.14,.85,0x8a5432,0,.62,0,.05);box(chair,1.0,1.2,.13,0x8a5432,0,1.2,-.42,.05);for(const s of[-1,1])for(const z of[-.33,.33])box(chair,.11,.62,.11,0x6b4020,s*.42,.31,z);
const sit=(p,x,z,o={})=>{chair.visible=true;chair.position.set(x,0,z);chair.rotation.y=o.ry||0;put(p,x,z+.05,{...o,y:.02});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const kit2=()=>{L.indoor();kit.visible=true;L.night(.5,0x232a55);L.lamp.position.set(0,3.4,1.5);L.lamp.intensity=10;L.lamp.color.setHex(0xffdca6)};
const ck=L.sign('4 PM',1.2,.6,'#ffffff','#25222f',S,110);
const door=L.G();box(door,.2,4,1.6,0xffe3b8,0,2,0,.02);
return{
m_rule(q,U,D){top(.5);const t=D-1.0,k=sm((U-t)/.25);lever(k,-.6,-.6,.15);mA(2.6,6.6,-12,1.5,U<t+.15);
 put(P.b,.35,-.3,{f:U>t?'smug':'grump',p:'up',ry:-.5,hy:U>t-.4&&U<t?.1:0});
 if(U>t+.15){L.dim(.2);stars.visible=true}
 const c=sm(U/D);cam(lp(.2,.5,c),2.3,lp(7.6,7.0,c),.4,2.6,-1,58);light(0,-1,8)},
m_race(q,U,D){nite(.5);extras(0);const R=[[DAD,-5,1.0,0],[P.a,-6.5,-.6,.3],[P.c,-4.2,-1.8,.6],[P.e,-7.4,.4,.2]];
 R.forEach(([p,x0,z,d],i)=>{put(p,x0+(U-d)*4.6,z,{ry:PI/2,f:i%2?'shock':'worry',run:9})});
 mA(3,7.5,-16,1.4);const c=sm(U/D);cam(lp(-.4,.6,c),2.3,lp(8.2,7.6,c),.3,2.0,-.5,58);light(0,0,9)},
m_dad(q,U,D){room2(.55);L.lamp.intensity=9;const t=1.1,k=sm(U/t);
 if(U<t){bedA.visible=true;bedA.position.set(.9,0,-1.2);const x=lp(-2.4,.9,k),y=.35+ab(sn(k*PI))*1.2;put(DAD,x,lp(.4,-2.0,k),{y,f:'shout',p:'up',ry:.9});DAD.rotation.x=-1.1*k}
 else{inBed(bedA,DAD,.9,-1.2,{f:'flat'});shut(DAD);shoes.visible=true;shoes.position.set(.9,.86,.55);say('ZZZ',1.6,2.7,-1.6,t+.2,.7)}
 put(K,-1.8,.6,{s:.85,f:U>t?'grump':'shock',p:U>t?'cross':'gasp',ry:.4});
 const c=sm(U/D);cam(lp(-.3,.0,c),2.4,lp(6.6,6.0,c),-.2,1.3,-.8,56);light(0,0,7)},
m_sis(q,U,D){L.indoor();room.visible=true;win.material.color.setHex(0xfff2a8);L.lamp.position.set(-1.8,3.2,-1);L.lamp.intensity=8;
 inBed(bedB,SIS,.4,-1.3,{f:'smug',s:.9});ck.visible=true;ck.position.set(2.2,3.3,-3.2);
 const c=sm(U/D);cam(lp(.2,-.1,c),2.2,lp(5.4,4.8,c),.3,1.5,-1.4,56);light(0,0,6)},
m_mom1(q,U,D){top(.45);lever(0,1.6,-2.2,-.2);mA(-2.6,6.8,-14,1.6);put(MOM,lp(-1.6,.7,sm(U/D)),lp(.6,-.8,sm(U/D)),{f:'flat',p:'idle',ry:2.5,walk:5});
 lan(lp(-1.15,1.15,sm(U/D)),1.15,lp(.75,-.65,sm(U/D)));const c=sm(U/D);cam(lp(.3,-.2,c),2.4,lp(7.4,6.8,c),0,2.2,-1,58);light(0,-1,8)},
m_mom2(q,U,D){top(.45);mA(-2.2,5.6,-12,1.2);put(MOM,0,0,{f:'happy',p:'hips',talk:U<.9,nod:U>1.3?-.15:0});say('I LIKE THE QUIET',0,2.65,.3,.3,.72,D-.1);
 const c=sm(U/D);cam(lp(.1,-.1,c),2.0,lp(5.2,4.7,c),0,1.8,0);light(0,0,6)},
m_spy(q,U,D){room2(.35);inBed(bedA,K,.0,-1.0,{s:.85,f:'ask',look:sn(U*2)>0?1:-1});
 const c=sm(U/D);cam(0,lp(2.0,1.8,c),lp(4.6,3.8,c),0,1.4,-1.6,50);light(0,0,5)},
m_lunch(q,U,D){kit2();const n=Math.floor(U*2.2);put(MOM,.3,-1.9,{f:'happy',p:'idle',nod:.35,ry:0});box1.visible=true;box1.position.set(.3,1.21,-2.75);box1.scale.setScalar(.9);
 lid.rotation.x=-1.6;sand.visible=n>=1;apple.visible=n>=2;note.visible=n>=3;cook.forEach(c=>c.visible=false);
 door.visible=true;door.position.set(-2.6,0,.8);put(K,-2.2,1.0,{s:.85,f:'ask',ry:.7,lean:.1});
 const c=sm(U/D);cam(lp(-.4,-.1,c),2.3,lp(5.8,5.2,c),-.2,1.5,-1.5,56);light(0,0,6)},
m_sew(q,U,D){kit2();tab.visible=true;tab.position.set(.5,0,-1.0);sit(MOM,.5,-2.1,{f:'happy',p:'idle',nod:.4});jack.visible=true;jack.position.set(.5,1.2,-.9);
 patch.visible=U>D-.8;patch.scale.setScalar(Math.max(.01,spring(U-D+.8,15,8)));MOM.u.RA.rotation.x=-1.2+sn(U*9)*.25;MOM.u.LA.rotation.x=-1.1;
 door.visible=true;door.position.set(-2.6,0,.8);put(K,-2.2,1.0,{s:.85,f:'ask',ry:.7,lean:.1});
 const c=sm(U/D);cam(lp(-.3,.0,c),2.5,lp(5.6,5.0,c),0,1.3,-1.0,56);light(0,0,6)},
m_check(q,U,D){room2(.35);inBed(bedA,K,-.9,-1.4,{s:.85,f:'flat'});shut(K);const n=Math.min(3,1+Math.floor(U/.8));const vis=(U%.8)<.6;
 if(vis)put(MOM,1.9,.2,{f:'happy',p:'idle',ry:-.7,lean:.1});say(['ONE','TWO','THREE'][n-1],1.9,2.75,.2,0,.7);
 const c=sm(U/D);cam(lp(.3,.1,c),2.2,lp(6.2,5.6,c),.2,1.3,-.8,56);light(0,0,6)},
m_hill(q,U,D){L.indoor();nite(.45);L.lawn.visible=hill.visible=tl.visible=true;lever(0,0,-8.2+.0,0);sw.position.y=HY(0,-8.2);
 mA(3.4,9.5,-20,2.0);const z=lp(-1.5,-5.2,sm(U/D)),x=lp(-.6,-.2,sm(U/D));put(MOM,x,z,{y:HY(x,z),f:'flat',p:'idle',ry:PI,walk:5,s:.9});lan(x+.4,HY(x,z)+1.0,z);
 const c=sm(U/D);cam(lp(1.2,.6,c),lp(2.4,3.2,c),lp(7.5,6.5,c),0,2.8,-5,56);light(0,-4,12)},
m_alone(q,U,D){top(.4);const t=D-1.3,k=sm((U-t)/.3);lever(k,0,-.9,0);mA(2.4,6.2,-12,1.4,U<t+.2);if(U>t+.2)L.dim(.18);
 put(MOM,.0,-.15,{f:U>t?'flat':'happy',p:'up',ry:PI,nod:.2});lan(-.7,.2,.4);
 const c=sm(U/D);cam(lp(-1.0,-1.6,c),2.3,lp(5.6,6.6,c),.2,2.4,-1,56);light(0,-1,7)},
m_me1(q,U,D){top(.45);lever(0,0,-3.5,0);mA(-2.6,7,-14,1.5);
 put(K,lp(-.6,.3,sm(U/D)),lp(3.2,-2.4,sm(U/D)),{s:.85,f:'joy',p:'idle',ry:PI,run:10});
 put(MOM,-1.6,lp(3.6,1.2,sm(U/D)),{f:U>1?'shock':'flat',p:U>1?'gasp':'idle',ry:PI-.3,walk:U<1?5:0});lan(-1.2,1.15,lp(3.7,1.3,sm(U/D)));
 const c=sm(U/D);cam(lp(1.2,.8,c),2.5,lp(7.6,7.0,c),-.3,1.8,-.5,58);light(0,-1,8)},
m_me2(q,U,D){top(.45);const t=D-1.2,k=sm((U-t)/.25);lever(k,-.5,-.6,.15);mA(2.4,6.4,-12,1.5,U<t+.1);if(U>t+.1)L.dim(.2);
 put(K,.35,-.2,{s:.85,f:U>t?'joy':'smug',p:'up',ry:-.5,jump:U>t+.1?ab(sn((U-t)*10))*.15:0});put(MOM,1.9,.9,{f:U>t?'joy':'shock',p:U>t?'plead':'gasp',ry:-.6});lan(2.35,1.15,1.0);
 const c=sm(U/D);cam(lp(.2,.5,c),2.2,lp(7.0,6.4,c),.4,2.2,-1,58);light(0,-1,8)},
m_sleep(q,U,D){room2(.3);inBed(bedB,MOM,.4,-1.2,{f:'happy'});shut(MOM,'smile');const k=sm(U/1.4);
 put(K,lp(2.2,1.6,k),.3,{s:.85,f:'joy',p:U<1.4?'plead':'idle',ry:-.8,walk:U<1.4?4:0});say('ZZZ',1.3,2.8,-1.9,.8,.7);
 const c=sm(U/D);cam(lp(.4,.2,c),2.3,lp(5.4,4.8,c),.6,1.3,-1.2,54);light(0,0,6)},
x_end(q,U,D){L.indoor();kit.visible=true;L.lamp.position.set(0,3.4,2);L.lamp.intensity=6;const k=spring(U-.6,12,8);
 put(K,-.9,.2,{s:.85,f:'smug',p:'hips',ry:.3});box1.visible=true;box1.position.set(.7,1.22,-2.75);box1.scale.setScalar(1);lid.rotation.x=-1.6;
 sand.visible=apple.visible=note.visible=false;cook.forEach((c,i)=>{c.visible=U>.3+i*.08});
 const c=sm(U/D);cam(lp(-.3,.3,c),2.2,lp(5.4,4.8,c),0,1.6,-1.0,56);light(0,0,6)},
}}
