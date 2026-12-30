/* In this town, each hand can only hold one thing.
   Mom buys twelve eggs: six trips. Dad drops a puzzle, a thousand pieces: he is still walking home.
   So everybody always has two full hands. Except my big sister Juno: her left hand is always empty, so she makes twice the trips.
   I ask why: you will see. First day of school I get lost, every hand around me is full. Except one.
   She kept it empty for me every day since I was born. Payoff: now I carry her books, and she still holds my hand. */
import lib from './lib.js';
export default X=>{const L=lib(X),{S,P,K,box,put,cam,light,say,sm,lp,sn,spring,extras,grp}=X,PI=Math.PI,ab=Math.abs,{cyl,sph}=L;
L.add('juno',{skin:0xffcb9c,shirt:0x12b5a6,pants:0x4a5a8a,hair:0x6a3a22,long:1});
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
L.add('dad',{skin:0xffcb9c,shirt:0x3487ea,pants:0x2a2e40,hair:0x5a3a22,stripe:0xffffff});
const JU=P.juno,MO=P.mom,DA=P.dad;
L.follow('x_end');
const at=(g,x,y,z,s=1,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(Math.max(.02,s));g.rotation.set(0,ry,0);return g};
/* things held in a hand: one pooled group per person, side and kind, parented to the forearm */
const MK={
 egg:g=>sph(g,.13,0xfff7ea,0,0,0,1,1.3,1),
 apple:g=>{sph(g,.17,0xe8483c,0,0,0);box(g,.03,.1,.03,0x6a3a22,0,.19,0,.01)},
 piece:g=>{box(g,.32,.07,.32,0x3487ea,0,0,0,.03);sph(g,.09,0x3487ea,.18,0,0,1,.4,1)},
 book:g=>{box(g,.12,.55,.45,0xe8483c,0,0,0,.03);box(g,.13,.5,.02,0xffffff,0,0,.2,.005)},
 bag:g=>{box(g,.5,.55,.3,0xc98a5e,0,-.15,0,.04);box(g,.06,.25,.06,0x8a5432,0,.2,0,.01)},
 flower:g=>{cyl(g,.03,.03,.5,0x4fc255,0,.1,0);sph(g,.14,0xffc629,0,.38,0)},
 cup:g=>cyl(g,.14,.12,.28,0xffffff,0,0,0),
 ball:g=>sph(g,.22,0xff9a4d,0,0,0)};
const HI=new Map(),hand=(p,side,kind,s=1)=>{const k=p.u.hd.id+side+kind;let g=HI.get(k);if(!g){g=grp(p.u[side].e);MK[kind](g);HI.set(k,g)}g.visible=true;g.position.set(0,-.5,.08);g.scale.setScalar(s);return g};
L.onreset=()=>HI.forEach(g=>g.visible=false);
/* arm out in front, as if showing what it holds (side RA or LA) */
const lift=(p,side,k=1)=>{p.u[side].rotation.set(-1.0*k,0,0);p.u[side].e.rotation.set(-.4*k,0,0)};
const down=(p,side)=>{p.u[side].rotation.set(0,0,0);p.u[side].e.rotation.set(0,0,0)};
/* sets */
const kit=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(kit,1.0,1.9,.1,0x8a5432,2.6,.95,-3.25,.03);
const table=L.G();box(table,2.4,.15,1.2,0xb9774a,0,1.05,0,.04);for(const[a,b]of[[-1,-.45],[1,-.45],[-1,.45],[1,.45]])box(table,.12,1,.12,0x8a5432,a,.5,b,.02);
const carton=L.G();box(carton,1.3,.18,.5,0xc9b89a,0,.09,0,.02);const CE=[];for(let i=0;i<12;i++)CE.push(sph(carton,.1,0xfff7ea,-.5+(i%6)*.2,.25,(i<6?-.11:.11),1,1.3,1));
const eggs=n=>CE.forEach((m,i)=>m.visible=i<n);
const trip=L.sign('TRIP 6',1.6,.6,'#ffd928','#25222f');
const pile=L.G();for(let i=0;i<60;i++){const a=i*2.4,r=.15+(i%9)*.13;box(pile,.3,.07,.3,[0x3487ea,0xffc629,0xe8483c,0x4fc255][i%4],Math.cos(a)*r,.04+(i%3)*.05,sn(a)*r,.03).rotation.y=i}
const road=L.G();box(road,3,.04,120,0xc0c8d4,0,.02,-50,.02);for(let i=0;i<30;i++)box(road,.15,.05,1.4,0xffffff,0,.03,-i*4,.01);
const store=L.G();box(store,5,3.6,3,0xff9a4d,0,1.8,0,.04);const ss=L.sign('STORE',2.6,.8,'#ffffff','#e8483c',store,110);ss.position.set(0,3.0,1.56);box(store,1.2,2,.1,0x9fdcff,0,1,1.52,.02);
const books=L.G();for(let i=0;i<9;i++)box(books,.9,.18,.65,[0xe8483c,0x3487ea,0xffc629,0x4fc255,0x9a5be0][i%5],sn(i*3)*.05,1.2+i*.19,0,.03);
const sch=L.sign('SCHOOL',2.8,.85,'#3487ea','#ffffff');
const busy=[P.a,P.b,P.c,P.d,P.e,P.x1,P.x2,P.x3,P.mail,P.teacher],KINDS=['bag','cup','book','flower','ball','bag','apple','book'];
const full=(p,i)=>{hand(p,'RA',KINDS[i%8]);hand(p,'LA',KINDS[(i+3)%8])};
return{
hd_rule(q,U,D){extras(0);const t=1.0;
 put(K,0,.4,{s:.82,f:U>t?'smug':'ask',p:'idle'});lift(K,'RA');lift(K,'LA');hand(K,'RA','apple');hand(K,'LA','apple');
 const f=U<t?lp(3.0,.9,sm(U/t)):.9+ab(sn((U-t)*7))*.45*Math.exp(-(U-t)*3);at(L.G2??=(()=>{const g=L.G();MK.apple(g);return g})(),lp(0,.65,sm(U/1.4)),f,lp(.9,1.3,sm(U/1.4)));
 const c=sm(U/D);cam(lp(.3,0,c),1.9,lp(5.2,4.6,c),0,1.5,.4);light(0,0,5)},
hd_mom(q,U,D){L.indoor();kit.visible=true;at(table,-.9,0,-1.2);at(carton,-.9,1.12,-1.2);eggs(U>1.2?2:0);
 const x=lp(2.6,.9,sm(U/1.2));put(MO,x,-.6,{ry:-.4,f:'joy',p:'idle',walk:U<1.2?5:0});lift(MO,'RA',.8);lift(MO,'LA',.8);if(U<1.2){hand(MO,'RA','egg');hand(MO,'LA','egg')}
 const c=sm(U/D);cam(lp(.4,.1,c),2.3,lp(6.4,5.8,c),0,1.7,-.8);light(0,-1,6)},
hd_eggs(q,U,D){L.indoor();kit.visible=true;at(table,-.9,0,-1.2);at(carton,-.9,1.12,-1.2);eggs(U>1.6?12:10);at(trip,-1.6,3.6,-3.2);
 const k=sm(U/1.6),x=lp(2.6,.6,k);put(MO,x,-.4,{ry:-.5,f:'worry',p:'idle',walk:U<1.6?4:0,lean:.15,nod:.15});lift(MO,'RA',.8);lift(MO,'LA',.8);if(U<1.6){hand(MO,'RA','egg');hand(MO,'LA','egg')}
 put(K,1.4,.9,{s:.82,ry:-.3,f:U>1.6?'joy':'happy',p:U>1.6?'up':'idle',react:1.6});
 const c=sm(U/D);cam(lp(.2,.4,c),2.4,lp(7.0,6.4,c),0,1.9,-1);light(0,-1,7)},
hd_dad(q,U,D){extras(0);at(store,0,0,-4.5);const t=1.4;at(pile,.3,0,.2,U>t?Math.max(.02,spring(U-t,14,8)):.02);
 put(DA,-.9,-.3,{ry:.35,f:U>t?'shock':'happy',p:U>t?'gasp':'idle',react:t});if(U<t){lift(DA,'RA',.7);hand(DA,'RA','bag')}
 X.shake=U>t?.05*Math.exp(-(U-t)*6):0;
 const c=sm(U/D);cam(lp(.4,.2,c),2.4,lp(7.0,6.2,c),0,1.5,-.6);light(0,-1,8)},
hd_walk(q,U,D){extras(0);L.dim(.75);at(road,0,0,0);const z=lp(-1,-3.0,U/D);
 put(DA,0,z,{ry:PI,walk:3,f:'worry',hy:-.2});hand(DA,'RA','piece');hand(DA,'LA','piece');
 at(pile,0,0,-80,6);
 const c=sm(U/D);cam(lp(1.6,1.0,c),2.6,z+6.5,0,1.4,z-20,52);light(0,z,12)},
hd_all(q,U,D){extras(0);busy.slice(0,5).forEach((p,i)=>{put(p,(i-2)*1.15,-.4-(i%2)*.7,{ry:(2-i)*.12,f:'joy',p:'idle',jump:ab(sn(U*6+i))*.12});lift(p,'RA',.6);lift(p,'LA',.6);full(p,i)});
 const c=sm(U/D);cam(lp(-.3,.3,c),2.2,lp(7.8,7.0,c),0,1.6,-.6);light(0,-.5,8)},
hd_juno(q,U,D){extras(0);const t=1.9;put(JU,0,.2,{f:'happy',p:'idle',ry:lp(.2,0,sm(U))});lift(JU,'RA',.7);hand(JU,'RA','book');
 if(U>t){lift(JU,'LA',.7*sm((U-t)*3))}
 [[P.a,-1.6],[P.b,1.6]].forEach(([p,x],i)=>{put(p,x,-.8,{ry:-x*.2,f:'ask',p:'idle'});full(p,i+2)});
 const c=sm(U/D);cam(lp(.2,0,c),2.1,lp(6.4,5.2,c),0,1.7,0);light(0,0,6)},
hd_drop(q,U,D){L.indoor();kit.visible=true;at(table,1.0,0,-1.4);at(books,1.0,0,-1.4,1);books.children.forEach((m,i)=>m.visible=i<9-Math.floor(U*1.6));
 const ph=(U*.9)%2,x=ph<1?lp(.6,-2.2,sm(ph)):lp(-2.2,.6,sm(ph-1));put(JU,x,-.4,{ry:ph<1?-PI/2:PI/2,walk:5,f:'worry',p:'idle'});lift(JU,'RA',.6);if(ph<1)hand(JU,'RA','book');
 put(K,1.9,.7,{s:.82,ry:-.4,f:'ask',p:'idle'});lift(K,'RA',.6);lift(K,'LA',.6);hand(K,'RA','book');hand(K,'LA','book');
 const c=sm(U/D);cam(lp(-.2,.2,c),2.4,lp(7.4,6.8,c),0,1.8,-.8);light(0,-1,7)},
hd_ask(q,U,D){extras(0);const t=1.3;put(K,-.7,.4,{s:.82,ry:.45,f:'ask',p:'shrug',talk:U<t});
 put(JU,.7,0,{ry:-.4,f:'smug',p:'idle',talk:U>t+.2&&U<D-.6,react:t});lift(JU,'RA',.6);hand(JU,'RA','book');
 say('WHY?',-.7,2.2,.4,.1,.85,t);say('YOU WILL SEE.',.7,2.75,0,t+.3,.72);
 const c=sm(U/D);cam(lp(-.1,.1,c),2.0,lp(5.4,4.8,c),0,1.8,0);light(0,0,5)},
hd_lost(q,U,D){extras(0);at(sch,0,4.2,-6);busy.forEach((p,i)=>{const a=i*.63+U*.25,r=1.5+(i%3)*.5;put(p,Math.cos(a)*r,sn(a)*r*.7,{ry:-a+PI/2,walk:4,f:'flat',p:'idle'});full(p,i)});
 put(K,0,.1,{s:.72,f:'worry',p:'idle',look:sn(U*3)});
 const c=sm(U/D);cam(0,lp(6.0,5.0,c),lp(6.0,5.0,c),0,.8,0,52);light(0,0,8)},
hd_hands(q,U,D){extras(0);busy.slice(0,6).forEach((p,i)=>{const a=i*1.05+U*.2;put(p,Math.cos(a)*1.6,sn(a)*1.2-.4,{ry:-a-PI/2,f:'flat',p:'idle'});lift(p,'RA',.5);lift(p,'LA',.5);full(p,i)});
 put(K,0,.4,{s:.72,f:'worry',p:'gasp',nod:-.4});
 const c=sm(U/D);cam(lp(-.3,.3,c),1.0,lp(4.2,3.8,c),0,2.1,-.4,60);light(0,0,6)},
hd_one(q,U,D){extras(0);L.dim(.8);[P.a,P.c,P.x1,P.x2].forEach((p,i)=>{put(p,(i<2?-1:1)*(1.5+(i%2)*.6),-1.2-(i%2)*.6,{ry:(i<2?.3:-.3),f:'flat',p:'idle'});full(p,i)});
 const k=sm((U-.2)/.8);put(JU,0,-.7,{f:'joy',p:'idle',lean:.12*k});lift(JU,'RA',.6);hand(JU,'RA','book');JU.u.LA.rotation.set(-1.25*k,0,-.15*k);JU.u.LA.e.rotation.set(-.2*k,0,0);
 L.lamp.position.set(0,3.5,1.5);L.lamp.intensity=8;
 const c=sm(U/D);cam(lp(.4,0,c),1.3,lp(4.4,3.6,c),0,1.8,-.7,55);light(0,-.6,6)},
hd_why(q,U,D){extras(0);const z=lp(1.2,-.4,U/D);
 put(JU,.45,z,{walk:3,f:'joy',p:'idle',ry:.1});lift(JU,'RA',.6);hand(JU,'RA','book');JU.u.LA.rotation.set(-.15,0,-.45);
 put(K,-.4,z+.05,{s:.82,walk:3,f:'joy',p:'idle',ry:-.1});K.u.RA.rotation.set(-.2,0,.75);
 const c=sm(U/D);cam(lp(.5,0,c),2.0,z+lp(5.4,4.6,c),0,1.5,z);light(0,z,6)},
x_end(q,U,D){extras(1);at(sch,0,4.2,-5);
 put(JU,.45,0,{f:'joy',p:'idle',ry:-.05});lift(JU,'RA',.6);hand(JU,'RA','flower');JU.u.LA.rotation.set(-.15,0,-.45);
 put(K,-.4,.05,{s:.82,f:U>1.6?'smug':'joy',p:'idle',react:1.6,ry:.1});K.u.RA.rotation.set(-.2,0,.75);lift(K,'LA',.6);hand(K,'LA','book',1.1);
 const c=sm(U/D);cam(lp(-.2,0,c),2.0,lp(5.8,5.2,c),0,1.6,0);light(0,0,6)},
}}
