/* Mind bender: one minute in the cellar is one year up here. Chain: Grandpa goes down on sister's birth day, bakes one cake a minute (= one birthday upstairs), 7 cakes = 7 minutes. Kid goes down on her 7th, takes the 8th cake, Grandpa goes up, kid comes up a year later: she is 8. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,shape,plane,textTex,put,cam,light,say,sm,lp,out,sn}=X,PI=Math.PI,{sph,cyl}=L;
const sis=L.add('sis',{skin:0xffdbb8,shirt:0xff7fb5,pants:0x9a5be0,hair:0x7a431f,long:1});
const gpa=L.add('gpa',{skin:0xffd3ad,shirt:0xf4f4fa,stripe:0xe8483c,pants:0x5b6fae,hair:0xe4e4ea,sf:'gl'});
L.follow('x_end');
/* hall upstairs with the cellar door on the right */
const hall=L.rm(0xffe3b8,0xc08d5c,0xffffff);
{box(hall,1.9,3.1,.1,0xffffff,1.6,1.55,-3.28);plane(hall,1.6,2.9,L.glow(0x0b0a14),1.6,1.45,-3.21);box(hall,.12,2.9,1.5,0x8a5432,.86,1.45,-2.5);box(hall,1.6,.12,.8,0xb0753b,1.6,.06,-2.85)}
const sg=L.sign('1 MINUTE DOWN|1 YEAR UP',2.9,1.0,'#1b1a2b','#ffd928',hall,72);sg.position.set(1.6,3.75,-3.2);
const cal=[...Array(9)].map((_,i)=>{const s=L.sign(String(i),.8,.8,'#ffffff','#e8483c',hall,300);s.position.set(-1.0,3.4,-3.2);return s});
const showCal=n=>cal.forEach((s,i)=>s.visible=i==n);
/* party table */
const tab=L.G();box(tab,3.4,.14,1.5,0xffffff,0,1.05,0,.03);for(const x of[-1.5,1.5])for(const z of[-.6,.6])box(tab,.12,1.0,.12,0x9a6a44,x,.5,z);
/* cake with up to 8 candles */
const cake=()=>{const g=L.G();cyl(g,.42,.42,.36,0xff9abb,0,.18,0);cyl(g,.44,.44,.07,0xffffff,0,.36,0);const c=[...Array(8)].map((_,i)=>{const a=i/8*PI*2,h=L.G(g);cyl(h,.025,.025,.2,0x3487ea,0,.48,0);sph(h,.04,0xffc629,0,.62,0);h.position.set(Math.cos(a)*.26,0,Math.sin(a)*.26);return h});g.u={c};return g};
const cakes=[cake(),cake(),cake()];const setC=(g,n,x,y,z,s=1)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(s);g.u.c.forEach((h,i)=>h.visible=i<n)};
const note=L.sign('FROM|DOWN HERE',.9,.6,'#fffbe8','#2a3a8c',S,105);
const noteBig=L.sign('FROM|DOWN HERE',2.2,1.4,'#fffbe8','#2a3a8c',S,105);
/* empty armchair and grandpa's cap */
const chair=L.G();box(chair,1.4,.5,1.2,0x6a8fd0,0,.5,0,.15);box(chair,1.4,1.3,.3,0x6a8fd0,0,1.2,-.5,.15);for(const s of[-1,1])box(chair,.25,.8,1.2,0x5a7cc0,s*.62,.7,0,.1);const gls=L.G(chair);for(const s of[-1,1]){const r=shape(gls,new T.TorusGeometry(.09,.02,8,20),0x25222f,s*.13,0,0)}gls.position.set(0,.8,.2);gls.rotation.x=-PI/2;
/* cellar */
const cel=L.rm(0x6b4a3a,0x4a3a30,0x3a2a22);
{for(let i=0;i<8;i++)box(cel,1.5,.32,.7,0x9a6a44,-3.1,.16+i*.32,1.8-i*.62,.03);box(cel,1.6,.2,1.2,0x9a6a44,-3.1,2.5,-3,.03);plane(cel,1.4,2.2,L.glow(0xfff1c2),-3.1,3.7,-3.25)}
const oven=L.G();box(oven,1.6,1.6,1.1,0x34324a,0,.8,0,.08);plane(oven,1.0,.6,L.glow(0xff9a3c),0,.85,.56);box(oven,1.2,.1,.08,0xc9d0e0,0,1.3,.58);
const tray=L.G();box(tray,2.6,.1,.9,0xc9d0e0,0,1.0,0,.03);for(const s of[-1.1,1.1])box(tray,.1,1.0,.8,0x8a8fa0,s,.5,0);
const csg=L.sign('1 CAKE|1 MINUTE',2.0,1.0,'#1b1a2b','#ffd928',cel,110);csg.position.set(1.4,3.4,-3.2);
const clk=L.sign('7 MIN',1.3,.75,'#ffffff','#e8483c',cel,180);clk.position.set(-1.0,3.4,-3.2);
const apron=L.G();box(apron,.7,.8,.05,0xe8483c,0,0,0,.03);
const hallOn=(k=1)=>{L.indoor();hall.visible=true;L.dim(k);showCal(7)};
const celOn=()=>{L.indoor();cel.visible=oven.visible=true;csg.visible=clk.visible=false;oven.position.set(1.2,0,-2.2);L.night(.35,0x140d0a);L.lamp.position.set(1.2,1.5,-1.0);L.lamp.color.setHex(0xffa860);L.lamp.intensity=10+sn(X.GT*7)*.6};
return{
c_rule(q,U,D){hallOn();const n=Math.min(8,Math.floor(Math.max(0,U-1.0)*2.2)+1);showCal(n);put(K,0,.4,{s:.9,ry:.35,f:'ask',p:'idle',look:1});const c=sm(U/D);cam(lp(-.4,.2,c),2.2,lp(7.6,6.8,c),.2,2.0,-1.5);light(0,0,6)},
c_cake(q,U,D){hallOn();showCal(7);setC(cakes[0],U>.4?7:7,1.6,.12,-2.85,1);note.visible=true;note.position.set(1.6,1.05,-2.55);note.rotation.x=-.15;put(sis,.2,.3,{s:.72,ry:.5,f:'joy',p:'up',jump:Math.abs(sn(U*7))*.12});const c=sm(U/D);cam(lp(.2,.6,c),2.0,lp(6.4,5.6,c),.9,1.1,-1.6);light(0,0,6)},
c_note(q,U,D){hallOn();noteBig.visible=true;const k=out(U/.5);noteBig.position.set(0,lp(1.5,2.0,k),.6);noteBig.rotation.set(0,0,sn(X.GT*1.5)*.03);const c=sm(U/D);cam(0,2.0,lp(6.4,5.8,c),0,2.0,.6);light(0,0,5)},
c_gpa(q,U,D){hallOn(.9);chair.visible=true;chair.position.set(-.3,0,-1.4);chair.rotation.y=.25;put(gpa,lp(1.0,1.6,sm(U/D)),lp(-1.2,-2.6,sm(U/D)),{s:.95,ry:PI-.2,walk:5});const c=sm(U/D);cam(lp(-.6,0,c),2.2,lp(6.6,6.0,c),.4,1.4,-1.6);light(0,0,6)},
c_never(q,U,D){hallOn(.55);chair.visible=true;chair.position.set(-.3,0,-1.4);chair.rotation.y=.25;showCal(Math.min(7,1+Math.floor(U*2)));const c=sm(U/D);cam(lp(-.2,-.5,c),lp(2.6,2.2,c),lp(5.6,4.8,c),-.3,1.0,-1.4);light(0,0,6)},
c_wish(q,U,D){hallOn();tab.visible=true;tab.position.set(0,0,-.6);setC(cakes[0],7,0,1.12,-.6,1);put(sis,0,-1.9,{s:.72,f:U>D*.4?'ask':'joy',p:U>D*.4?'plead':'idle',talk:U>D*.45&&U<D*.8});put(K,-1.0,-1.2,{s:.9,ry:.5,f:'flat'});say('GRANDPA',0,2.5,-1.9,D*.45,.8);const c=sm(U/D);cam(0,2.6,lp(5.4,4.8,c),0,1.6,-1.2);light(0,0,6)},
c_down(q,U,D){hallOn(.8);const k=sm((U-.6)/(D-.8));put(K,lp(.4,1.6,k),lp(.6,-3.0,k),{s:.9,ry:PI-.3*(1-k),walk:U>.6?5:0,y:-Math.max(0,k-.75)*3});const c=sm(U/D);cam(lp(-.6,-.2,c),2.3,lp(6.4,5.4,c),1.2,1.4,-2.4);light(0,0,6)},
c_oven(q,U,D){celOn();const a=U>D*.45;setC(cakes[1],8,1.2,1.62,-2.0,.9);put(gpa,-.2,-.6,{s:.95,ry:.4,f:a?'joy':'happy',p:a?'wave':'idle',react:D*.45});apron.visible=true;apron.position.set(-.05,1.15,-.25);apron.rotation.y=.4;apron.scale.setScalar(.95);put(K,-2.2,1.2,{s:.9,ry:2.4,f:a?'shock':'ask',react:D*.45});const c=sm(U/D);cam(lp(.6,.2,c),2.1,lp(6.4,5.6,c),-.3,1.5,-.8);light(0,-1,6)},
c_mins(q,U,D){celOn();clk.visible=true;put(gpa,-.4,-1.0,{s:.95,ry:.15,f:'flat',p:'shrug'});apron.visible=true;apron.position.set(-.35,1.15,-.6);apron.rotation.y=.15;const c=sm(U/D);cam(-.5,2.3,lp(5.2,4.6,c),-.6,2.2,-1.2);light(0,-1,5)},
c_why(q,U,D){celOn();csg.visible=true;tray.visible=true;tray.position.set(-.6,0,-1.6);for(let i=0;i<3;i++)setC(cakes[i],i==2?8:7,-1.5+i*.9,1.05,-1.6,.8);cakes[2].visible=U>D*.5;put(gpa,.9,-.6,{s:.95,ry:-.5,f:'happy',p:'point'});const c=sm(U/D);cam(lp(.4,0,c),2.6,lp(6.4,5.8,c),0,2.0,-1.6);light(0,-1,6)},
c_if(q,U,D){celOn();const b=U>D*.5;put(gpa,-1.4,.2,{s:.95,ry:b?-.6:-2.2,f:b?'worry':'flat',p:'idle',nod:b?.25:-.3});put(K,.6,.6,{s:.9,ry:-.4,f:'worry',p:'idle',p2:b?'gasp':null,k2:(U-D*.5)*4});const c=sm(U/D);cam(lp(-.2,.2,c),2.2,lp(6.6,6.0,c),-.6,1.6,-.6);light(0,-1,6)},
c_go(q,U,D){celOn();const a=U>D*.5;put(gpa,-.8,-.4,{s:.95,ry:.5,f:a?'joy':'ask',p:a?'plead':'idle',react:D*.5});put(K,.8,-.2,{s:.9,ry:-.5,f:'happy',p:a?'chin':'point'});apron.visible=true;if(a){apron.position.set(.62,1.0,.12);apron.rotation.y=-.5}else{apron.position.set(-.6,1.15,-.05);apron.rotation.y=.5}const c=sm(U/D);cam(0,2.2,lp(5.6,5.0,c),0,1.6,-.3);light(0,-1,5)},
c_up(q,U,D){celOn();const k=sm(U/D);put(gpa,-3.1,lp(1.6,-1.8,k),{s:.95,ry:PI,walk:5,y:lp(.3,2.4,k)});put(K,-.9,.4,{s:.9,ry:-.5,f:'happy',p:'wave'});const c=sm(U/D);cam(lp(1.2,.6,c),2.4,lp(6.4,6.0,c),-1.8,2.2,-1.2);light(-1,-1,7)},
c_bake(q,U,D){celOn();const e=U>D*.6;setC(cakes[1],8,1.2,1.62,-2.0,.9);cakes[1].visible=e;put(K,.1,-.6,{s:.9,ry:.5,f:e?'joy':'flat',p:e?'up':'idle',react:D*.6});apron.visible=true;apron.position.set(.1+Math.sin(.5)*.38,1.0,-.6+Math.cos(.5)*.38);apron.rotation.y=.5;apron.scale.setScalar(.85);clk.visible=true;const c=sm(U/D);cam(lp(-.4,0,c),2.2,lp(5.8,5.2,c),.5,1.6,-1.2);light(0,-1,5)},
x_end(q,U,D){hallOn();showCal(8);tab.visible=true;tab.position.set(-.3,0,-.4);setC(cakes[2],8,-.3,1.12,-.4,1);put(sis,-.9,-1.7,{s:.8,f:'joy',p:'up',jump:Math.abs(sn(U*6))*.12});put(gpa,.4,-1.8,{s:.95,ry:-.2,f:'joy',p:'wave'});put(K,1.2,.3,{s:.9,ry:-.6,f:'happy',p:'idle'});const c=sm(U/D);cam(lp(0,.3,c),lp(2.4,2.9,c),lp(6.4,7.6,c),.2,1.6,-1.2);light(0,0,7)},
}}
