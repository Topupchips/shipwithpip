/* In this town, your house is as warm as the nicest thing said in it.
   Dad tells Mom she looks great: the ice cream melts. Sister says my singing is bad: Mom shovels the kitchen. So everybody is very nice.
   Except at Grandpa Fen's house: he lives alone, nobody says nice things, it snows inside.
   But our house is warm every morning before we wake up. I get up early: it is Grandpa Fen, saying nice things to our empty kitchen.
   He walked through the snow every morning to keep us warm. Now we eat dinner at his house every night.
   Payoff: I told him he is the best grandpa, now his snowman needs sunglasses. */
import lib from './lib.js';
export default X=>{const L=lib(X),{S,P,K,box,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,ab=Math.abs,{cyl,sph}=L;
L.add('fen',{skin:0xf0c4a0,shirt:0x2f6b4f,pants:0x4a4f64,hair:0xf2f2f6,stripe:0xe8483c});{const u=P.fen.u;box(u.hd,.7,.22,.16,0xffffff,0,.02,.36,.07);box(u.hd,.44,.16,.14,0xffffff,0,-.12,.36,.06);for(const s of[-1,1])box(u.hd,.24,.09,.08,0xffffff,s*.2,.62,.38,.03)}
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
L.add('dad',{skin:0xffcb9c,shirt:0x3487ea,pants:0x2a2e40,hair:0x5a3a22,stripe:0xffffff});
L.add('sis',{skin:0xffcb9c,shirt:0x9a5be0,pants:0x4a5a8a,hair:0x9a4f22,long:1});
const FN=P.fen,MO=P.mom,DA=P.dad,SI=P.sis;
L.follow('x_end');
const at=(g,x,y,z,s=1,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(Math.max(.02,s));g.rotation.set(0,ry,0);return g};
const shiver=(i=0)=>sn(X.GT*40+i)*.04;
/* rooms */
const win=(g,glass)=>{box(g,2.0,1.8,.08,0xffffff,1.9,3.3,-3.28,.02);box(g,1.8,1.6,.1,glass,1.9,3.3,-3.26,.02);box(g,.08,1.6,.12,0xffffff,1.9,3.3,-3.24,.01)};
const kit=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);win(kit,0x9fdcff);box(kit,2.2,.2,.4,0xffffff,1.9,2.35,-3.15,.03);
const cold=L.rm(0xbfe3f5,0xeef7fc,0xffffff,0xd5ecf7);win(cold,0xe8f6ff);box(cold,2.2,.2,.4,0xffffff,1.9,2.35,-3.15,.03);
const fr=L.rm(0xbfd2e2,0x9fb3c4,0xffffff);box(fr,1.4,1.3,.08,0xffffff,1.8,3.3,-3.28,.02);box(fr,1.2,1.1,.1,0xe8f6ff,1.8,3.3,-3.26,.02);
const fw=L.rm(0xffd7a8,0xc98a5e,0xffffff,0xb57f4a);box(fw,1.4,1.3,.08,0xffffff,1.8,3.3,-3.28,.02);box(fw,1.2,1.1,.1,0xffe9a8,1.8,3.3,-3.26,.02);
/* thermometer */
const TH=L.G();box(TH,.55,4.0,.2,0xffffff,0,3.3,0,.25);sph(TH,.45,0xe8483c,0,1.25,.06);const fill=box(TH,.26,3.4,.24,0xe8483c,0,3.3,.04,.1);
for(let i=0;i<6;i++)box(TH,.16,.05,.22,0x9aa4bb,.36,1.8+i*.6,.02,.01);
const hot=L.sign('HOT',1.0,.45,'#e8483c','#ffffff',TH,90);hot.position.set(0,5.65,0);
const therm=(k,x=-1.8,z=-3.2)=>{at(TH,x,0,z);k=Math.min(1,Math.max(.02,k));fill.scale.y=k;fill.position.y=1.6+1.7*k};
/* icicles and snow */
const icy=L.G();for(let i=0;i<11;i++)cyl(icy,.13,.01,.5+(i%3)*.25,0xdff4ff,-3+i*.6,-.3-(i%3)*.12,0);
const FL=L.G(),FLS=[...Array(70)].map(()=>box(FL,.1,.1,.1,0xffffff,0,0,0,.03));
const flakes=(U,w=7,h=6,z0=0,d=4)=>{FL.visible=true;FLS.forEach((m,i)=>{m.castShadow=false;m.position.set(((i*.737)%1-.5)*w+sn(U*1.3+i)*.25,h-((U*.25+i*.173)%1)*h,z0+((i*.611)%1-.5)*d)})};
const pile=L.G();sph(pile,1,0xffffff,0,0,0,1.5,.6,1.1);sph(pile,.6,0xffffff,.9,.15,.4);sph(pile,.5,0xffffff,-1,.1,.5);
const shovel=L.G();box(shovel,.08,1.7,.08,0x8a5432,0,.85,0,.02);box(shovel,.6,.08,.55,0x9aa4bb,0,0,.15,.02);
const snowG=L.G();box(snowG,80,.1,80,0xf4f8ff,0,.03,0,.02);
/* table and ice cream */
const table=L.G();box(table,3.2,.15,1.4,0xb9774a,0,1.05,0,.04);for(const[a,b]of[[-1.4,-.55],[1.4,-.55],[-1.4,.55],[1.4,.55]])box(table,.12,1,.12,0x8a5432,a,.5,b,.02);
const long=L.G();box(long,4.6,.15,1.4,0xb9774a,0,1.05,0,.04);for(const[a,b]of[[-2.1,-.55],[2.1,-.55],[-2.1,.55],[2.1,.55]])box(long,.12,1,.12,0x8a5432,a,.5,b,.02);
const SC=[0xff7fb5,0xfff3d6,0x8a5432];
const IC=SC.map(c=>{const g=L.G(),pud=cyl(g,.3,.3,.02,c,0,.01,0),cone=cyl(g,.18,.03,.5,0xd99a4e,0,.26,0),sc=sph(g,.22,c,0,.58,0);g.u={pud,cone,sc};return g});
const melt=(g,m)=>{const{pud,cone,sc}=g.u;sc.scale.set(1+m*.4,Math.max(.05,1-m*.9),1+m*.4);sc.position.y=lp(.58,.04,m);cone.scale.y=Math.max(.05,1-m*.95);cone.position.y=.26*(1-m);pud.scale.set(.1+m*2.2,1,.1+m*2.2)};
const pot=L.G();cyl(pot,.35,.3,.4,0xe8483c,0,.2,0);cyl(pot,.38,.38,.05,0x25222f,0,.42,0);
const cup=L.G();cyl(cup,.14,.12,.25,0xffffff,0,.12,0);
const chair=L.G();box(chair,.9,.12,.9,0x8a5432,0,.9,0,.03);box(chair,.9,1.1,.12,0x8a5432,0,1.5,-.42,.03);for(const[a,b]of[[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]])box(chair,.08,.9,.08,0x8a5432,a,.45,b,.01);
/* Fen's house */
const FH=L.G();box(FH,5,3.4,3,0x9b6a4a,0,1.7,0,.03);
for(const s of[-1,1]){const r=box(FH,3.4,.25,3.4,0x6a3a2a,s*1.35,4.3,0,.03);r.rotation.z=-s*.59}
const roofSnow=L.G(FH);for(const s of[-1,1]){const r=box(roofSnow,3.4,.3,3.5,0xffffff,s*1.47,4.48,0,.1);r.rotation.z=-s*.59}
box(FH,1.0,1.9,.1,0x5a3a2a,0,.95,1.52,.03);sph(FH,.06,0xffd928,.35,.95,1.6);box(FH,1.4,1.2,.1,0xffffff,1.5,2.2,1.52,.02);
const WC=L.glow(0xbfe3f5),WW=L.glow(0xffe9a8),fwin=box(FH,1.2,1.0,.12,WC,1.5,2.2,1.54,.02);
const eave=L.G(FH);for(let i=0;i<9;i++)cyl(eave,.12,.01,.5+(i%3)*.2,0xdff4ff,-2.3+i*.575,3.15-(i%3)*.1,1.55);
const fenSign=L.sign('FEN',1.0,.42,'#ffffff','#2f6b4f',FH,100);fenSign.position.set(0,2.4,1.58);
const steps=L.G();for(let i=0;i<7;i++)box(steps,.35,.04,.5,0xc0c8d4,(i%2?.25:-.25),.09,-i*1.0,.02);
/* snowman and sun */
const SM=L.G();sph(SM,.75,0xffffff,0,.7,0);sph(SM,.52,0xffffff,0,1.75,0);sph(SM,.37,0xffffff,0,2.5,0);const nose=cyl(SM,.07,.01,.4,0xff9a4d,0,2.5,.5);nose.rotation.x=PI/2;
for(const s of[-1,1])sph(SM,.05,0x25222f,s*.14,2.62,.32);for(let i=0;i<3;i++)sph(SM,.07,0x25222f,0,1.55+i*.22,.5);
const glasses=L.G(SM);box(glasses,.72,.06,.06,0x25222f,0,2.65,.36,.02);for(const s of[-1,1])box(glasses,.28,.2,.06,0x25222f,s*.17,2.6,.37,.04);
const sun=L.G();sph(sun,1.1,L.glow(0xffd928),0,0,0);
const outdoor=(n=0)=>{extras(n)};
const kitchen=(k)=>{L.indoor();kit.visible=true;therm(k)};
const crowd=[P.a,P.b,P.d,P.e];
return{
w_rule(q,U,D){kitchen(lp(.25,.9,sm((U-1.7)*1.6)));at(table,.3,0,-1.4);at(pot,.1,1.12,-1.3);
 put(MO,-.5,-2.3,{ry:.25,f:U>1.8?'joy':'happy',p:U>1.8?'up':'idle',react:1.8});
 put(K,.65,.4,{s:.82,ry:-.45,f:'joy',p:'wave',talk:U>.5&&U<1.6});
 say('NICE SOUP, MOM!',.4,2.4,.5,.2,.7);
 const c=sm(U/D);cam(lp(.4,.2,c),2.4,lp(6.4,5.8,c),0,2.2,-1);light(0,-1,7)},
w_dad(q,U,D){const t=1.5;kitchen(lp(.55,1.0,sm((U-t)*2)));
 put(DA,-.4,-.4,{ry:.45,f:'joy',p:'point',talk:U>.4&&U<t});put(MO,1.0,-.2,{ry:-.45,f:U>t?'joy':'happy',p:U>t?'hips':'idle',react:t});
 say('YOU LOOK GREAT!',-.4,2.6,-.2,.3,.72,t+.3);X.shake=U>t?.03:0;
 const c=sm(U/D);cam(lp(.2,.4,c),2.6,lp(7.4,6.8,c),0,2.5,-1);light(0,-1,7)},
w_melt(q,U,D){kitchen(1);at(table,0,0,0);const m=sm((U-.3)/1.8);
 IC.forEach((g,i)=>{at(g,-.7+i*.7,1.13,.25);melt(g,m)});
 put(K,0,-1.2,{s:.82,f:U>1.4?'shock':'happy',p:U>1.4?'gasp':'idle',react:1.4});put(DA,-1.1,-1.5,{ry:.2,f:U>1.6?'shock':'happy',react:1.6});put(SI,1.1,-1.5,{s:.86,ry:-.2,f:U>1.2?'worry':'happy',react:1.2});
 const c=sm(U/D);cam(0,2.6,lp(6.2,5.7,c),0,1.7,-.5);light(0,0,6)},
w_sis(q,U,D){const t=1.7,f=U>t;L.indoor();(f?cold:kit).visible=true;therm(f?lp(.9,.04,sm((U-t)*3)):.9);
 if(f){at(icy,0,6.0,-3.1);flakes(U-t,7,6,-.5,5)}
 put(SI,.9,-.2,{s:.86,ry:-.45,f:'smug',p:'cross',talk:U>.4&&U<t});put(K,-.4,.3,{s:.82,ry:.4,f:f?'shock':'flat',p:f?'gasp':'idle',react:t,tilt:f?shiver():0});
 say('YOUR SINGING IS BAD.',.9,2.35,-.2,.3,.66,t+.2);X.shake=f?.08*Math.exp(-(U-t)*5):0;
 const c=sm(U/D);cam(lp(.2,.3,c),2.6,lp(7.4,6.8,c),0,2.5,-1);light(0,-1,7)},
w_ice(q,U,D){L.indoor();cold.visible=true;therm(.04);at(icy,0,6.0,-3.1);flakes(U,7,6,-.5,5);const dig=ab(sn(U*4));
 at(pile,.7,0,-1.2,lp(1.1,.8,U/D));
 put(MO,-.8,.2,{ry:.6,f:'grump',p:'fists',lean:.2*dig});at(shovel,-.25,lp(.1,.4,dig),.5).rotation.set(-.5+dig*.4,.6,0);
 put(K,1.4,.6,{s:.82,ry:-.4,f:'worry',p:'cross',tilt:shiver(1)});
 const c=sm(U/D);cam(lp(.6,.4,c),2.5,lp(7.6,7.0,c),.4,2.0,-.6);light(0,-1,7)},
w_town(q,U,D){outdoor(3);
 put(P.a,-1.6,.2,{ry:.5,f:'joy',p:'point',talk:U<1.2});put(P.b,-.5,-.1,{ry:-.4,f:'joy',p:'hips'});
 put(P.d,.6,-.6,{ry:.4,f:'joy',p:'wave',talk:U>1&&U<2.2});put(P.e,1.7,-.2,{ry:-.5,f:'joy',p:'up'});
 say('NICE HAT!',-1.6,2.6,.2,.1,.72,1.3);say('GREAT FACE!',.6,2.75,-.6,1.0,.72);
 const c=sm(U/D);cam(lp(-.3,.2,c),2.3,lp(8.0,7.3,c),0,1.9,-.3);light(0,-.3,8)},
w_fen(q,U,D){outdoor(0);L.dim(.75);snowG.visible=true;at(FH,0,0,-2.4);roofSnow.visible=eave.visible=true;fwin.material=WC;flakes(U,9,7,0,6);
 put(FN,-1.5,.5,{f:'flat',p:'cross',tilt:shiver()});
 const c=sm(U/D);cam(lp(.4,0,c),2.7,lp(8.8,8.0,c),0,2.5,-1,55);light(0,-1,10)},
w_snow(q,U,D){L.indoor();fr.visible=true;L.dim(.8);at(icy,0,5.6,-3.1);flakes(U,7,6,-.5,5);at(chair,-1.3,0,-1.4,1,.3);at(cup,-1.3,1.0,-1.3);
 put(FN,.4,-.4,{f:'worry',p:'cross',ry:-.15,tilt:shiver(),nod:.1});
 const c=sm(U/D);cam(lp(-.2,.2,c),2.3,lp(6.6,5.9,c),0,1.9,-.8);light(0,-1,7)},
w_warm(q,U,D){kitchen(.85);const t=1.4;
 put(K,0,.2,{s:.82,f:U>t?'ask':'happy',p:U<t?'up':'shrug',react:t,nod:U<t?-.15:0});
 const c=sm(U/D);cam(lp(.3,0,c),2.3,lp(6.4,5.7,c),0,2.1,-.6);light(0,-1,7)},
w_early(q,U,D){kitchen(.3);L.night(.22);L.lamp.position.set(-1.5,2.6,2);L.lamp.intensity=6+sn(X.GT*9)*.3;
 put(K,-.7,.6,{s:.82,ry:.35,f:'worry',p:'idle',lean:.15,walk:U<1.2?3:0,look:sn(U*2)});
 const c=sm(U/D);cam(lp(-.6,-.3,c),2.2,lp(6.6,6.0,c),-.2,2.0,-1);light(0,-1,7)},
w_him(q,U,D){kitchen(lp(.3,.85,sm((U-.6)/2.2)));L.night(.45);L.lamp.position.set(.6,2.8,1.5);L.lamp.intensity=7;
 put(FN,.6,-1.3,{ry:-.2,f:'joy',p:'up',talk:U>.3&&U<2.4,tilt:shiver()});
 put(K,-1.0,.9,{s:.82,ry:.5,f:U>1.2?'shock':'worry',p:U>1.2?'gasp':'idle',react:1.2,lean:.12});
 say('BEST FAMILY EVER.',.6,3.0,-1.3,.3,.72);
 const c=sm(U/D);cam(lp(-.3,0,c),2.4,lp(7.0,6.4,c),0,2.2,-.8);light(0,-1,7)},
w_why(q,U,D){outdoor(0);L.night(.5,0x31407a);snowG.visible=true;flakes(U,9,7,-2,8);at(steps,0,0,0);
 const z=lp(-4.5,.2,U/D);put(FN,0,z,{walk:4,f:'happy',p:'cross',tilt:shiver()});L.lamp.position.set(0,3,z+2);L.lamp.intensity=6;
 const c=sm(U/D);cam(lp(.8,.4,c),2.2,z+5.5,0,1.9,z-1,52);light(0,z,10)},
w_dinner(q,U,D){L.indoor();fw.visible=true;therm(1,-2.0,-3.2);at(long,0,0,-.4);at(pot,0,1.12,-.4);
 put(FN,-.35,-1.6,{f:'joy',p:'up',jump:ab(sn(U*7))*.08});put(K,.65,-1.5,{s:.82,f:'joy',p:'up',jump:ab(sn(U*7+1))*.08});
 put(DA,-1.5,-1.0,{ry:.4,f:'joy',p:'point',talk:U<1.2});put(MO,1.6,-1.0,{ry:-.4,f:'joy',p:'hips'});
 
 say('BEST GRANDPA!',-1.5,2.9,-1.0,.2,.8,1.8);
 const c=sm(U/D);cam(lp(.3,0,c),3.8,lp(7.0,6.5,c),0,1.9,-1);light(0,-1,8)},
x_end(q,U,D){outdoor(2);at(FH,0,0,-4.5);eave.visible=roofSnow.visible=false;fwin.material=WW;const t=1.9;
 at(SM,1.05,0,-.9,lp(1,.92,sm(U/D)));glasses.visible=U>t;glasses.scale.setScalar(U>t?Math.max(.02,spring(U-t,14,9)):.02);
 put(FN,-1.2,-.2,{ry:.35,f:'joy',p:'up'});put(K,-.1,.7,{s:.82,f:U>t?'smug':'joy',p:'hips',react:t});
 const c=sm(U/D);cam(lp(-.2,0,c),2.4,lp(7.6,7.0,c),0,2.1,-.6);light(0,-1,8)},
}}
