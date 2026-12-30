/* In this town, you can never open a door for yourself.
   Kid pulls his own door, nothing; the mail carrier opens it with one finger. Sister slams her door, ten minutes later needs the bathroom.
   Even the fridge is a door, so Dad says please for every snack. So everybody is nice to everybody.
   Except Mister Ott: he lives alone, nobody opens his door, every night he waits on his porch.
   But every morning he is first at our school and opens the door for all four hundred of us. Nobody ever opened one for him.
   So last night the whole school walked to his house, and I opened his door.
   Payoff: now there is a line to open it, my turn is in March. */
import lib from './lib.js';
export default X=>{const L=lib(X),{S,P,K,box,grp,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,ab=Math.abs,{cyl,sph}=L;
L.add('ott',{skin:0xf0c4a0,shirt:0x8a5432,pants:0x4a4f64,hair:0xf2f2f6,stripe:0xffc629,sf:'gl'});{const u=P.ott.u;box(u.hd,.7,.22,.16,0xffffff,0,.02,.36,.07);box(u.hd,.44,.16,.14,0xffffff,0,-.12,.36,.06)}
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
L.add('dad',{skin:0xffcb9c,shirt:0x3487ea,pants:0x2a2e40,hair:0x5a3a22,stripe:0xffffff});
L.add('sis',{skin:0xffcb9c,shirt:0x9a5be0,pants:0x4a5a8a,hair:0x9a4f22,long:1});
const OT=P.ott,MO=P.mom,DA=P.dad,SI=P.sis;
L.follow('x_end');
const at=(g,x,y,z,s=1,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(Math.max(.02,s));g.rotation.set(0,ry,0);return g};
const clamp=v=>Math.max(0,Math.min(1,v));
/* a house front with a door that swings toward the camera. wall plane at z=-1, opening x -.55..55, 2.2 tall */
function house(wall,door,trim,{glassDoor=0,win=0x9fdcff,label=null,lc='#b5331f'}={}){
 const g=L.G();box(g,3.45,4.2,.3,wall,-2.275,2.1,-1,.03);box(g,3.45,4.2,.3,wall,2.275,2.1,-1,.03);box(g,1.1,2.0,.3,wall,0,3.2,-1,.03);
 box(g,8.8,.4,1.3,trim,0,4.4,-.85,.05);box(g,.14,2.35,.4,trim,-.62,1.17,-1,.02);box(g,.14,2.35,.4,trim,.62,1.17,-1,.02);box(g,1.38,.14,.4,trim,0,2.3,-1,.02);
 for(const x of[-2.4,2.4]){box(g,1.4,1.2,.36,0xffffff,x,2.5,-1,.02);box(g,1.2,1.0,.4,win,x,2.5,-1,.02);box(g,.07,1.0,.42,0xffffff,x,2.5,-1,.01)}
 const back=box(g,1.2,2.3,.1,0x3a2c38,0,1.15,-1.9,.01);back.castShadow=false;box(g,1.2,.05,1.0,0x8a6a54,0,.02,-1.5,.01);
 const hinge=grp(g);hinge.position.set(-.55,0,-.9);
 if(glassDoor){box(hinge,1.1,1.55,.1,door,.55,.775,0,.03);box(hinge,.3,.6,.1,door,.15,1.85,0,.01);box(hinge,.3,.6,.1,door,.95,1.85,0,.01);box(hinge,1.1,.05,.1,door,.55,2.175,0,.01);
  const gl=new X.T.MeshBasicMaterial({color:0xdff4ff,transparent:true,opacity:.18});box(hinge,.5,.6,.04,gl,.55,1.85,0,.01).castShadow=false}
 else box(hinge,1.1,2.2,.1,door,.55,1.1,0,.03);
 sph(hinge,.075,0xffd928,.95,1.05,.09);
 if(label){const s=L.sign(label,2.2,.6,'#fff3df',lc,g,110);s.position.set(0,3.4,-.8)}
 g.u={hinge,back};return g}
const openD=(g,k)=>{g.u.hinge.rotation.y=-1.7*clamp(k)};
const home=house(0xffe0a8,0x3487ea,0xffffff);
const sisH=house(0xffd2e6,0xff7fb5,0xffffff,{glassDoor:1});
const ottH=house(0x9fb7d6,0x6a3a2a,0xfff3df,{win:0xffe9a8});
const sch=house(0xf0744a,0x7a4a2c,0xfff3df,{label:'SCHOOL'});
const room=L.rm(0xd9e8f5,0xc9a27a,0xffffff);
/* fridge, hinge on the left, door swings toward camera */
const FR=L.G();{const W=0xf4f7ff;box(FR,.12,2.7,1,W,-.66,1.35,0,.03);box(FR,.12,2.7,1,W,.66,1.35,0,.03);box(FR,1.44,.12,1,W,0,2.7,0,.03);box(FR,1.44,.12,1,W,0,.06,0,.03);
 box(FR,1.3,2.6,.1,L.glow(0xfff6d8),0,1.35,-.45,.01);box(FR,1.2,.05,.8,0xdfe7f0,0,1.0,0,.01);box(FR,1.2,.05,.8,0xdfe7f0,0,1.75,0,.01);
 cyl(FR,.18,.18,.4,0xff9a4d,-.3,1.25,.05);box(FR,.35,.3,.3,0xffd928,.25,1.18,0,.04);sph(FR,.22,0xe8483c,-.2,1.98,0);box(FR,.4,.35,.3,0x8a5432,.25,1.95,0,.05);
 const h=grp(FR);h.position.set(-.66,0,.5);box(h,1.38,2.68,.12,W,.69,1.35,.02,.04);box(h,.08,.9,.12,0x9aa4bb,1.2,1.6,.12,.03);FR.u={h}}
const openF=k=>{FR.u.h.rotation.y=-1.75*clamp(k)};
/* porch bits */
const porch=L.G();box(porch,8,.2,1.6,0xb9774a,0,.1,-.2,.02);box(porch,1.6,.12,.5,0x8a5432,1.9,.9,-.5,.02);for(const x of[1.25,2.55])box(porch,.12,.8,.4,0x6a3a2a,x,.45,-.5,.02);
const plight=L.G();sph(plight,.16,L.glow(0xffe9a8),0,0,0);
const mug=L.G();cyl(mug,.13,.11,.24,0xe8483c,0,.12,0);
const ticket=L.sign('MARCH',1.0,.42,'#ffd928','#25222f',S,100);
const kids=[P.a,P.b,P.c,P.d,P.e];
const night=(k=.38)=>{L.night(k)};
const shiver=(i=0)=>sn(X.GT*40+i)*.03;
return{
o_rule(q,U,D){const t=D-.9-.06+.3;extras(2);at(home,0,0,-.4);openD(home,sm((U-t)*3.5));const pull=U<t;
 put(K,1.15,.15,{s:.82,ry:-1.05,f:pull?'grump':'shock',p:'fists',lean:pull?-.28:0,tilt:pull?sn(X.GT*30)*.05:0,react:t});
 const mx=lp(3.6,1.55,sm((U-t+1.3)/1.2));put(P.mail,mx,.75,{ry:mx>1.6?-1.4:-.5,walk:U>t-1.3&&U<t-.1?7:0,f:'happy',p:U>t-.1?'point':'idle'});
 home.u.hinge.position.x=-.55+(pull?sn(X.GT*30)*.012:0);
 say('COME ON!',1.15,2.4,.15,.3,.75,t-.2);
 const c=sm(U/D);cam(lp(.9,.7,c),2.0,lp(7.0,6.3,c),.4,1.6,-.4);light(0,0,7)},
o_sis(q,U,D){const t=D-.6-.06;L.indoor();room.visible=true;at(sisH,0,0,0);openD(sisH,1-sm((U-t+.1)*7));
 put(SI,0,-1.55,{s:.86,f:'shout',p:'fists',talk:U>1.4&&U<t,hy:0});
 say('GO AWAY!',0,2.45,-1.4,1.6,.8,t-.05);
 put(K,1.55,.6,{s:.82,ry:-.5,f:U>t?'shock':'worry',p:U>t?'gasp':'idle',react:t});X.shake=U>t?.07*Math.exp(-(U-t)*5):0;
 const c=sm(U/D);cam(lp(.5,.3,c),2.0,lp(6.4,5.9,c),.3,1.5,-.6);light(0,0,7)},
o_sis2(q,U,D){L.indoor();room.visible=true;at(sisH,0,0,0);openD(sisH,0);
 put(SI,.0,-1.3,{s:.86,f:'worry',p:'plead',jump:ab(sn(U*9))*.12});
 say('PLEASE?',-.05,2.55,-1.1,1.3,.75);
 put(K,1.45,.5,{s:.82,ry:-.35,f:U>1?'smug':'happy',p:'cross',react:1});
 const c=sm(U/D);cam(lp(.6,.4,c),2.1,lp(5.6,5.0,c),.4,1.6,-.6);light(0,0,7)},
o_fridge(q,U,D){L.indoor();room.visible=true;at(FR,-.3,0,-1.6);openF(0);FR.u.h.position.x=-.66+sn(X.GT*30)*.015;
 put(DA,1.15,-.6,{ry:-1.0,f:'grump',p:'fists',lean:-.28,tilt:sn(X.GT*30)*.05});
 const c=sm(U/D);cam(lp(.7,.5,c),2.3,lp(6.4,5.8,c),.3,1.6,-1);light(0,-1,7)},
o_fridge2(q,U,D){const t=D-.6-.06-.2;L.indoor();room.visible=true;at(FR,-.3,0,-1.6);openF(sm((U-t)*3));
 put(MO,-1.55,-.6,{ry:.5,f:'smug',p:U>t-.1?'point':'cross'});
 put(DA,1.2,-.3,{ry:-.45,f:U>t?'joy':'worry',p:U>t?'up':'plead',react:t});
 say('PLEASE?',1.2,2.85,-.3,.4,.75,t-.1);
 const c=sm(U/D);cam(lp(.1,0,c),2.3,lp(6.9,6.3,c),0,1.6,-1);light(0,-1,7)},
o_town(q,U,D){extras(3);at(home,0,0,-.6);openD(home,1);
 put(P.a,-1.0,-.1,{ry:.4,f:'joy',p:'point',talk:U<1.4});
 const bx=lp(1.4,.05,sm(U/D*1.1)),bz=lp(.4,-1.4,sm((U-D*.55)/(D*.4)));put(P.b,bx,bz,{ry:bz<.2?PI:-1.2,walk:6,f:'joy'});
 put(P.d,2.1,.5,{ry:-.5,f:'joy',p:'wave'});
 say('AFTER YOU!',-1.0,2.7,-.1,.2,.75,1.8);
 const c=sm(U/D);cam(lp(.4,.2,c),2.2,lp(7.8,7.1,c),.2,1.6,-.5);light(0,0,8)},
o_ott(q,U,D){extras(0);night(.4);at(ottH,0,0,-.6);openD(ottH,0);at(porch,0,0,-.2);at(plight,-.9,2.6,-1.2);L.lamp.position.set(-.6,2.6,0);L.lamp.intensity=5;
 put(OT,1.25,.0,{ry:-.3,f:'flat',p:'cross',nod:.08});
 const c=sm(U/D);cam(lp(.2,.5,c),2.3,lp(8.0,7.1,c),.4,1.7,-.6,52);light(0,0,8)},
o_ott2(q,U,D){night(.32);at(ottH,0,0,-.6);openD(ottH,0);at(porch,0,0,-.2);at(plight,-.9,2.6,-1.2);at(mug,2.1,.96,-.5);L.lamp.position.set(.4,2.6,.6);L.lamp.intensity=5+sn(X.GT*8)*.2;
 put(OT,1.0,.05,{ry:-.2,f:'worry',p:'cross',tilt:shiver(),nod:.12});
 const c=sm(U/D);cam(lp(1.2,1.0,c),2.0,lp(5.8,5.0,c),.8,1.7,-.4);light(0,0,6)},
o_school(q,U,D){extras(2);at(sch,0,0,-.8);openD(sch,sm((U-.4)*3));
 put(OT,-1.15,.15,{ry:.45,f:'joy',p:U>.4?'point':'idle'});
 kids.forEach((p,i)=>{const r=(U*.45+i*.2)%1;const x=r<.7?lp(3.6,0,r/.7):0,z=r<.7?.4:lp(.4,-2.6,(r-.7)/.3);put(p,x,z,{s:.8,ry:r<.7?-PI/2:PI,run:U>.7?8:0,f:'joy'});p.visible=U>.7&&z>-2.2});
 const c=sm(U/D);cam(lp(.3,.1,c),2.3,lp(8.4,7.6,c),.2,1.7,-.5);light(0,0,8)},
o_count(q,U,D){extras(2);at(sch,0,0,-.8);openD(sch,1);
 put(OT,-1.1,.15,{ry:.45,f:'joy',p:'point',talk:U<1.6});
 kids.concat([K]).forEach((p,i)=>{const r=(U*.6+i/6)%1;const x=r<.7?lp(3.2,0,r/.7):0,z=r<.7?.45:lp(.45,-2.6,(r-.7)/.3);put(p,x,z,{s:.8,ry:r<.7?-PI/2:PI,run:8,f:'joy'});p.visible=z>-2.2});
 say('GOOD MORNING!',-1.1,2.7,.15,.3,.7,2.0);
 const c=sm(U/D);cam(lp(-.2,-.4,c),2.1,lp(6.4,5.7,c),-.4,1.7,-.5);light(0,0,7)},
o_real(q,U,D){night(.26);at(ottH,0,0,-.6);openD(ottH,0);at(porch,0,0,-.2);at(plight,-.9,2.6,-1.2);L.lamp.position.set(.6,2.5,.6);L.lamp.intensity=4;
 put(OT,.6,-.05,{ry:-.15,f:'flat',p:'cross',nod:.15,tilt:shiver(2)});
 const c=sm(U/D);cam(.6,1.9,lp(5.4,4.4,c),.6,1.75,-.4,lp(50,46,c));light(0,0,6)},
o_walk(q,U,D){extras(0);night(.4,0x31407a);const z=lp(-6,-1.2,sm(U/D));
 const crew=[P.teacher,P.a,P.b,P.c,P.d,P.e,P.mail];
 put(K,0,z+1.2,{s:.82,walk:5,f:'happy'});crew.forEach((p,i)=>put(p,(i-3)*.9,z-(i%2)*1.0-.4,{s:p===P.teacher||p===P.mail?1:.82,walk:5,f:'happy'}));
 L.lamp.position.set(0,3,z+2.5);L.lamp.intensity=7;
 const c=sm(U/D);cam(lp(.3,0,c),2.3,z+7.2,0,1.6,z,52);light(0,z,9)},
o_open(q,U,D){const t=.9;night(.38);at(ottH,0,0,-.6);openD(ottH,sm((U-t)*3));at(porch,0,0,-.2);at(plight,-.9,2.6,-1.2);
 ottH.u.back.material=U>t?L.glow(0xffd98a):ottH.u.back.material;
 L.lamp.position.set(0,2.0,-.2);L.lamp.intensity=U>t?lp(3,10,sm((U-t)*2)):3;
 put(K,.95,-.05,{s:.82,ry:-1.0,f:'joy',p:U<t+.3?'point':'up'});
 put(OT,-1.35,.15,{ry:.35,f:U>t+.3?'joy':'shock',p:U>t+.3?'up':'gasp',react:t+.3});
 [P.a,P.b,P.c,P.d].forEach((p,i)=>put(p,-1.7+i*1.3+(i>1?1.0:0),1.6+(i%2)*.4,{s:.8,ry:PI,f:'joy',p:U>t+.6?'up':'idle',jump:U>t+.6?ab(sn(U*8+i))*.15:0}));
 const c=sm(U/D);cam(lp(.2,0,c),2.6,lp(7.4,6.8,c),0,1.6,-.6);light(0,0,8)},
x_end(q,U,D){extras(0);at(ottH,0,0,-.6);openD(ottH,1);at(porch,0,0,-.2);
 put(OT,-1.0,.0,{ry:.25,f:'joy',p:'wave'});
 const line=[P.mail,P.a,P.teacher,P.b,P.mayor,P.c,P.d,P.e];
 line.forEach((p,i)=>put(p,.5+i*.95,.9+i*.55,{s:p===P.mail||p===P.teacher||p===P.mayor?1:.8,ry:-1.0,f:'happy'}));
 const t=D-2.0-.06-1.1;put(K,1.6,3.1,{s:.82,ry:-.2,f:U>t?'shock':'happy',p:U>t?'gasp':'idle',react:t});at(ticket,1.6,lp(1.35,1.35,1),3.55);ticket.visible=U>t-.4;
 const c=sm(U/D);cam(lp(1.0,.8,c),3.6,lp(10.4,9.8,c),1.4,1.2,.8,48);light(1.5,1.5,10)},
}}
