/* One hundred floors: the button 101. Reuses the sets of tower.js */
import base from './tower.js';
export default X=>{base(X);const W=X.TW,{T,S,P,K,defs,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,out,sn,spring,duck,town,school}=X,{G,add,rm,sph,cyl,dog,dgh,dgt,dark,lsign,lamp,pan,btn,b101,pressing,ride,indoor,dim,D3}=W,PI=Math.PI,ab=Math.abs;
/* socks */
const SC=[0xe8483c,0x3487ea,0xffc629,0x9a5be0,0x4fc255,0xff7fb5,0xffffff];
function sock(p,c,x,y,z,r){const g=grp(p);box(g,.26,.5,.2,c,0,.2,0,.09);box(g,.26,.22,.46,c,0,-.05,.13,.09);box(g,.28,.12,.22,0xffffff,0,.42,0,.05);g.position.set(x,y,z);g.rotation.set(r,r*1.7,r*.9);return g}
const socks=rm(0xbfe3d0,0xd9b48a,0xffffff);const pile=G();for(let i=0;i<170;i++){const a=i*2.4,r=.2+2.5*Math.sqrt(i/170),h=Math.max(.1,1.75*(1-r/2.8));sock(pile,SC[i%7],Math.cos(a)*r,h*(.55+.45*((i*37)%10)/10),sn(a)*r*.75,i*1.3)}
const fall=[];for(let i=0;i<9;i++)fall.push(sock(pile,SC[i%7],0,0,0,0));
add('sk',{skin:0xffdbb8,shirt:0x9a5be0,pants:0x5b3396,hair:0xe8923a});{const c=grp(P.sk.u.hat);c.position.y=.12;for(let i=0;i<5;i++)sock(c,SC[i],(i-2)*.2,.16,0,0)}
/* dog office */
const off=rm(0xd8c7a3,0x7a5844,0xffffff);const desk=G();box(desk,3,.16,1.2,0x8a5432,0,1.25,0);box(desk,2.8,1.2,.12,0x7a4527,0,.6,.45);plane(desk,1.5,.42,textTex('THE BOSS','#ffd34d','#5a2c12',520,146,88),0,.75,.53);box(desk,.5,.4,.06,0x25222f,-.95,1.55,0,.03);cyl(desk,.13,.1,.26,0xffffff,.95,1.46,.1);const os=G();plane(os,2.5,1.2,textTex('GOOD BOY|INC','#2f62e0','#ffffff',640,307,118),0,0,.05);box(os,2.65,1.35,.06,0xffffff);
/* bedroom + monster */
const bedr=rm(0x6a78b8,0x8a6644,0xdfe6ff);const bed=G();box(bed,3.4,.35,2.0,0x8a5432,0,1.5,0,.06);box(bed,3.3,.35,1.95,0xffffff,0,1.8,0,.14);box(bed,2.3,.2,2.02,0x45bdf0,.5,1.95,0,.09);box(bed,.8,.3,1.2,0xfff3d0,-1.15,2.05,0,.12);for(const a of[-1,1])for(const b of[-1,1])box(bed,.22,1.6,.22,0x7a4527,a*1.58,.8,b*.88);
const mon=G();{const c=0x7b5bd6;box(mon,1.5,1.15,.9,c,0,.6,0,.34);for(const s of[-1,1]){const h=shape(mon,new T.ConeGeometry(.13,.36,16),0xffe08a,s*.45,1.28,0);h.rotation.z=-s*.3;sph(mon,.2,0xffffff,s*.3,.8,.42,1,1.15,.5);sph(mon,.08,0x25222f,s*.3,.78,.53);box(mon,.28,.55,.28,c,s*.62,.35,.4,.12)}for(let i=0;i<4;i++)box(mon,.1,.13,.05,0xffffff,-.2+i*.135,.42,.46,.02);box(mon,.62,.08,.04,0x3a2468,0,.5,.45,.03)}
/* many me */
const me=[];for(let i=0;i<6;i++)me.push(add('me'+i,defs.kid));const room=rm(0xa9d8ea,0xe9f2f8,0xffffff,0xc9dfea);
const told=G();box(told,.16,2.2,.16,0x8a5432,0,1.1,0);box(told,2.2,1.6,.1,0x8a5432,0,2.3,.02);plane(told,2.05,1.45,textTex('I TOLD|YOU','#fff3d0','#c4262e',560,396,150),0,2.3,.09);
const kit=rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(kit,7,1.1,.8,0xffffff,0,.55,-2.9);box(kit,7.1,.12,.9,0x9a6a44,0,1.15,-2.9);box(kit,1.9,1.7,.1,0xffffff,0,3.1,-3.25);box(kit,1.65,1.45,.14,0x9fdcff,0,3.1,-3.25);
add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});const bowl=G();cyl(bowl,.42,.3,.26,0xe8483c,0,0,0);cyl(bowl,.36,.36,.03,0xff8a2a,0,.13,0);
X.nohud=new Set(['t_btn','t_end','t_mom']);
const only101=()=>{b101.visible=true;b101.position.y=-1.0;btn.forEach((b,i)=>{if(i>5&&i<9)b.visible=false})};
return{
t_btn(q,U,D){ride();pan.visible=true;pan.position.set(0,2.6,0);only101();pressing(U,.75,b101);cam(.2,2.5,lp(4.4,3.4,sm(U/D)),0,lp(2.35,2.1,sm(U/D)),0,50);light(0,0,4);if(U>.75)X.shake=.015},
t_down(q,U,D){ride();pan.visible=true;pan.position.set(1.0,2.0,-1.3);pan.scale.setScalar(.62);only101();b101.u.p.material=b101.u.on;const t=.7,f=U>t;put(K,-.35,0,{s:.95,y:f?.35+sn(U*5)*.06:0,f:f?'shock':'ask',p:f?'up':'idle',react:f?null:t});X.shake=f?.035:0;cam(.1,1.95,lp(5.0,4.5,sm(U/D)),.1,1.85,-.5);light(0,0,6)},
t_sock(q,U,D){indoor();socks.visible=pile.visible=true;pile.position.set(0,0,-1.1);put(P.sk,0,-1.2,{y:1.55,s:.85,f:'joy',p:'up',jump:D3(U,0,7)*.1});put(K,-.95,1.7,{s:.8,ry:PI-.35,f:'shock',p:'shrug'});fall.forEach((g,i)=>{const r=(U*.7+i/9)%1;g.position.set(sn(i*2.7)*2,6.2-r*5,.4+sn(i)*.9);g.rotation.set(r*7+i,r*5,i)});cam(lp(.8,.1,sm(U/D)),2.7,lp(6.6,5.9,sm(U/D)),0,2.1,-.8);light(0,0,6)},
t_dog(q,U,D){indoor();off.visible=desk.visible=dog.visible=os.visible=true;os.position.set(0,3.9,-3.2);desk.position.set(0,0,.3);dog.position.set(0,.75,-.75);dog.rotation.set(0,0,0);dog.scale.setScalar(1.25);dgt.rotation.set(-.4,0,sn(U*22)*.5);dgh.rotation.set(.05,sn(U*2)*.15,.12);cam(lp(.5,0,sm(U/D)),2.3,lp(6.0,5.2,sm(U/D)),0,2.1,-.6);light(0,0,5)},
t_fire(q,U,D){indoor();off.visible=desk.visible=dog.visible=true;desk.position.set(.75,0,-.9);dog.position.set(.75,.75,-1.9);dog.scale.setScalar(1.15);dgh.rotation.set(0,-.35,-.08);dgt.rotation.set(-.4,0,0);put(K,-.75,.6,{s:.85,ry:U>1.1?0:2.4,f:'flat',p:'idle',p2:'shrug',k2:(U-1.1)*5});say('WOOF.',.8,3.1,-1.2,.15,.95,1.1);cam(0,2.1,lp(5.7,5.0,sm(U/D)),0,1.8,-.4);light(0,0,6)},
t_mon(q,U,D){indoor();bedr.visible=bed.visible=mon.visible=true;dim(.7);bed.position.set(.1,0,-1.2);mon.position.set(.15+sn(U*38)*.02,0,-1.0);mon.scale.setScalar(.95);put(K,-1.15,1.3,{s:.8,ry:PI-.6,f:'ask',p:'wave',lean:.15});say('A KID!!',.4,2.7,0,.9,.85);cam(lp(.6,.1,sm(U/D)),1.7,lp(5.9,5.0,sm(U/D)),0,1.35,-.8);light(0,0,6)},
t_me(q,U,D){indoor();room.visible=true;me.forEach((p,i)=>put(p,[-1.5,-.5,.5,1.5,-1.0,1.0][i],[-.6,-1.2,-1.2,-.6,-2.2,-2.2][i],{s:.9,f:['happy','smug','joy','ask','flat','grump'][i],p:'wave',react:.5+i*.1}));put(K,0,1.5,{s:.85,ry:PI,p:'idle',p2:'wave',k2:(U-.9)*3,f:'shock'});cam(0,2.5,lp(6.7,6.1,sm(U/D)),0,1.8,-.6);light(0,0,6)},
t_in(q,U,D){ride();put(K,-.6,.1,{s:.92,f:U>.9?'shock':'flat',hy:U>.9?.5*sm((U-.9)*6):0,look:U>.6?1:0,react:.95});put(P.me0,.62,-.05,{s:.92,f:'smug',p:'idle',hy:0});P.me0.u.sf='fr';cam(0,1.95,lp(4.8,4.3,sm(U/D)),0,1.8,0);light(0,0,5)},
t_old(q,U,D){indoor();dark.visible=told.visible=true;S.environmentIntensity=.16;told.scale.setScalar(.78);told.position.set(.62,.35,-1.1);put(P.old,-.72,.1,{f:U>1.4?'smug':'flat',p:'idle',ry:.15});P.old.u.RA.rotation.set(-1.15,0,.2);lamp.position.set(0,1.9,1.3);lamp.intensity=9+sn(U*17);cam(0,1.95,lp(5.9,4.8,sm(U/D)),.05,1.8,-.8);light(0,0,6);dim(.35)},
t_mom(q,U,D){indoor();kit.visible=true;put(P.mom,0,-1.0,{f:U>1?'ask':'happy',p:'idle',hy:U>1?sn(U*4)*.5:0});put(K,-1.0,.6,{s:.82,ry:.5,f:'worry'});put(P.me0,1.0,.6,{s:.82,ry:-.5,f:'joy',p:'wave'});cam(0,2.2,lp(6.0,5.5,sm(U/D)),0,1.8,-.3);light(0,0,6)},
t_end(q,U,D){indoor();kit.visible=bowl.visible=true;put(P.mom,0,-.8,{f:'joy',p:'idle',talk:U>.3&&U<1.9});P.mom.u.LA.rotation.set(-1.2,0,.2);P.mom.u.RA.rotation.set(-1.2,0,-.2);bowl.position.set(0,1.55,.12);const a=U>2.1;put(K,-.95,.7,{s:.82,ry:a?.1:.6,f:a?'flat':'worry',p:a?'up':'idle'});put(P.me0,.95,.7,{s:.82,ry:a?-.1:-.6,f:a?'joy':'smug',p:a?'up':'idle',jump:a?D3(U,0)*.15:0});say('SOUP?',0,2.95,-.4,1.2,.95);cam(0,2.1,lp(5.6,4.9,sm(U/D)),0,1.75,0);light(0,0,6)},
}}
