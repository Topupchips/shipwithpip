/* In this town, dogs vote and people do not. Forty parks, bath day voted out nine years running, the mayor is a very good boy.
   Every dog votes except old Biscuit next door, who sits by his gate watching the school.
   The big vote: treats or a new playground. Fifty to fifty. Biscuit gets up and votes for the playground: a year with no treats, for kids not even his.
   Opening day: Biscuit is first down the slide. Payoff: I save him half my sandwich every day. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,{sph,cyl}=L,ab=Math.abs;
L.follow('x_end');
/* dogs */
const DC=[0xc98646,0x25222f,0xf2e6d0,0x8a5432,0xe8b048,0x9a9aa6,0xffffff,0x5a3a24];
const mkDog=(c,sp=0x25222f)=>{const g=L.G(),h=new T.Group(),t=new T.Group();g.add(h,t);box(g,.6,.5,1.0,c,0,.62,0,.18);const legs=[];for(const a of[-1,1])for(const b of[-1,1])legs.push(box(g,.17,.42,.17,c,a*.2,.2,b*.34,.06));
 t.position.set(0,.78,-.48);box(t,.12,.45,.12,c,0,.18,-.05,.05);h.position.set(0,.95,.48);box(h,.72,.64,.6,c,0,.15,.05,.17);
 for(const s of[-1,1]){box(h,.16,.42,.26,sp==0x25222f&&c==0x25222f?0x5a3a24:0x8a5432,s*.4,.2,0,.07);sph(h,.06,0x25222f,s*.16,.28,.36)}box(h,.36,.26,.26,0xf0d2a8,0,0,.38,.1);box(h,.15,.1,.1,0x25222f,0,.12,.5,.04);g.u={h,t,legs};return g};
const DG=[...Array(12)].map((_,i)=>mkDog(DC[i%8]));
const bis=mkDog(0xb8a890);{const b=bis.u.h;box(b,.5,.12,.3,0xeceef4,0,.42,.15,.05);box(b,.3,.08,.1,0xeceef4,0,-.08,.55,.03)}/* grey brows, beard */
const dog=(g,x,z,o={})=>{g.visible=true;const w=o.walk||0,b=w?ab(sn(X.GT*w))*.06:0;g.position.set(x,(o.y||0)+b,z);g.rotation.set(0,o.ry||0,o.rz||0);g.scale.setScalar(o.s||.9);
 g.u.t.rotation.set(-.4,0,sn(X.GT*(o.wag||14))*.6);g.u.h.rotation.set(o.nod||0,o.look||0,0);g.u.legs.forEach((l,i)=>l.rotation.x=w?sn(X.GT*w+(i%3?PI:0))*.5:0);return g};
/* sets */
const bb=L.G();box(bb,1.0,1.1,.8,0x3487ea,0,.55,0,.05);box(bb,.5,.04,.1,0x25222f,0,1.11,0,.01);{const s=L.sign('VOTE',.95,.4,'#ffffff','#3487ea',bb,120);s.position.set(0,.6,.42)}
const rope=L.G();for(const x of[-3,-1,1,3])box(rope,.1,1.0,.1,0xffc629,x,.5,0,.02);box(rope,6,.06,.06,0xe8483c,0,.9,0,.01);
const parks=L.G();for(let i=0;i<5;i++){const x=-3.6+i*1.8,z=-2-(i%2)*1.6;box(parks,.1,1.6,.1,0x8a5432,x,.8,z);const s=L.sign('PARK',1.0,.45,'#4fc255','#ffffff',parks,110);s.position.set(x,1.7,z)}
const tub=L.G();cyl(tub,.9,.75,.8,0xffffff,0,.4,0).scale.set(1.5,1,.9);cyl(tub,.8,.8,.05,0x9fdcff,0,.7,0).scale.set(1.5,1,.9);{const s=L.sign('NO BATHS|9 YEARS',1.8,.9,'#e8483c','#ffffff',tub,96);s.position.set(0,2.4,-.3);box(tub,.1,1.6,.1,0xb0b6c0,0,1.2,-.35)}
const pod=L.G();box(pod,1.4,1.0,1.0,0xffc93d,0,.5,0,.05);{const s=L.sign('MAYOR',1.2,.4,'#e8483c','#ffffff',pod,110);s.position.set(0,.6,.52)}
const sash=L.G();box(sash,.66,.1,1.02,0xe8483c,0,0,0,.02);
const yard=L.G();for(let i=-5;i<6;i++)if(Math.abs(i)>0)box(yard,.12,1.0,.12,0xffffff,i*.45,.5,0,.02);box(yard,4.6,.1,.08,0xffffff,0,.85,0,.01);box(yard,4.6,.1,.08,0xffffff,0,.35,0,.01);
const gate=box(yard,.8,.9,.06,0xffffff,0,.5,0,.02);
const house=L.G();box(house,4,3,3,0xff9a4d,0,1.5,0,.06);box(house,4.4,.3,3.4,0x8a5432,0,3.1,0,.05);box(house,.9,1.7,.1,0x8a5432,0,.85,1.52,.03);box(house,.8,.7,.1,0x9fdcff,1.2,1.8,1.52,.02);
const B1=L.sign('TREATS  50|PLAYGROUND  50',4.0,1.4,'#25222f','#ffd928',S,58),B2=L.sign('TREATS  50|PLAYGROUND  51',4.0,1.4,'#25222f','#ffd928',S,58);
const sw=L.G();box(sw,.5,.08,.5,0xf2d29a,0,0,0,.02);box(sw,.5,.06,.5,0x4fc255,0,.07,0,.01);box(sw,.5,.08,.5,0xf2d29a,0,.14,0,.02);
const paper=L.G();box(paper,.28,.02,.2,0xffffff,0,0,0,.005);
const slide=L.G();{box(slide,.9,.12,3.6,0xe8483c,0,1.4,0,.04).rotation.x=-.62;for(const s of[-1,1])box(slide,.1,.3,3.6,0xffc629,s*.45,1.55,0,.02).rotation.x=-.62;box(slide,1.1,.1,1.0,0x3487ea,0,2.5,-1.9,.03);for(const s of[-1,1])for(const z of[-1.5,-2.3])box(slide,.1,2.5,.1,0x3487ea,s*.5,1.25,z,.02);for(let i=0;i<5;i++)box(slide,1.0,.08,.08,0xffc629,0,.4+i*.45,-2.45,.01)}
const swing=L.G();for(const s of[-1,1])box(swing,.12,2.8,.12,0x4fc255,s*1.2,1.4,0,.02);box(swing,2.6,.12,.12,0x4fc255,0,2.8,0,.02);for(const s of[-1,1])box(swing,.04,1.8,.04,0x25222f,s*.35,1.9,0,.01);box(swing,.9,.08,.3,0xffc629,0,1.0,0,.02);
const at=(g,x,y,z,s=1,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.set(0,ry,0);return g};
const line=(n,U,o={})=>{for(let i=0;i<n;i++)dog(DG[i],(o.x||0)+(i%2?.15:-.15),(o.z||1.0)+i*1.05,{ry:PI,s:.85,wag:12+i,nod:.1})};
return{
v_rule(q,U,D){extras(0);at(bb,-1.6,0,-.2);for(let i=0;i<5;i++)dog(DG[i],-.6+i*1.1,-.2+(i%2)*.15,{ry:-PI/2,s:.85,wag:12+i,nod:.1});at(rope,0,0,-2.6);
 [P.a,P.b,P.c,P.d].forEach((p,i)=>put(p,-2.4+i*1.6,-3.4,{f:i%2?'grump':'ask',p:i%2?'cross':'hips'}));
 const c=sm(U/D);cam(lp(-.2,-.5,c),2.8,lp(7.6,7.0,c),-.2,1.2,-1,56);light(0,-1,8)},
v_park(q,U,D){extras(2);at(parks,0,0,0);[0,1,2].forEach(i=>dog(DG[i+3],-1.2+i*1.2,1.2,{s:.85,wag:16,walk:i==1?8:0,ry:.2*(i-1)}));
 const c=sm(U/D);cam(lp(-.4,.4,c),2.6,lp(7.8,7.0,c),0,1.2,-1);light(0,-1,9)},
v_bath(q,U,D){extras(2);at(tub,0,0,-.6);[0,1].forEach(i=>dog(DG[i],i?1.25:-1.25,1.0,{s:.9,ry:i?-.4:.4,wag:18,y:ab(sn(U*7+i))*.12}));
 put(P.e,2.4,-1.4,{ry:-.4,f:'worry',p:'shrug'});
 const c=sm(U/D);cam(0,2.2,lp(6.4,5.8,c),0,1.3,-.6);light(0,-1,7)},
v_mayor(q,U,D){extras(0);at(pod,0,0,-.6);dog(DG[2],0,-.6,{y:1.0,s:1.0,wag:20,nod:-.1});at(sash,0,1.62,-.6,.9);
 for(let i=0;i<6;i++)put([P.a,P.b,P.c,P.d,P.e,P.mail][i],(i<3?-1:1)*(2.0+(i%3)*.8),.2+(i%3)*.7,{ry:i<3?.6:-.6,f:'joy',p:U>D-1?'up':'idle'});
 const c=sm(U/D);cam(lp(.3,-.2,c),2.4,lp(7.4,6.8,c),0,1.5,-.6);light(0,0,8)},
v_old1(q,U,D){extras(0);at(house,0,0,-3.4);at(yard,0,0,0);gate.rotation.y=0;dog(bis,0,-.8,{s:.95,wag:3,nod:.25});
 put(K,-2.3,1.4,{s:.85,ry:.5,f:'flat',p:'point'});
 const c=sm(U/D);cam(lp(-.4,.2,c),2.4,lp(7.2,6.6,c),0,1.2,-1);light(0,-1,8)},
v_old2(q,U,D){extras(2);at(yard,0,0,-.4);dog(bis,0,-1.2,{s:1,ry:PI,wag:3,nod:.1});
 const c=sm(U/D);cam(lp(.6,.2,c),3.2,lp(4.6,4.0,c),0,.9,-3);light(0,-1,8)},
v_ask(q,U,D){extras(0);at(bb,0,0,-1.4);at(B1,0,3.0,-2.2,.85);line(4,U,{x:-1.4,z:.4});line(0,U);for(let i=0;i<4;i++)dog(DG[i+4],1.4+(i%2?.15:-.15),.4+i*1.05,{ry:PI,s:.85,wag:12});
 const c=sm(U/D);cam(lp(.0,.3,c),2.6,lp(7.4,6.8,c),0,1.8,-1);light(0,-1,8)},
v_tie(q,U,D){extras(0);at(bb,0,0,-1.4);at(B1,0,3.0,-2.2,.85+.03*sn(U*6));for(let i=0;i<6;i++)dog(DG[i],-2.0+i*.8,1.0,{s:.75,ry:PI,wag:4,nod:.2});
 put(K,2.4,1.6,{s:.85,ry:-.4,f:'worry',p:'fists'});
 const c=sm(U/D);cam(0,2.4,lp(7.8,7.0,c),0,2.1,-1.4);light(0,-1,8)},
v_walk(q,U,D){extras(0);const k=sm((U-.6)/(D-.6));gate.rotation.y=U>.5?-1.2*sm((U-.5)*2):0;at(yard,0,0,-1.6);
 dog(bis,0,lp(-2.4,.6,k),{s:.95,walk:U>.6?4:0,wag:5,nod:-.05});
 const c=sm(U/D);cam(lp(.4,-.2,c),1.6,lp(4.6,4.0,c),0,1.0,-.6);light(0,-1,7)},
v_cast(q,U,D){extras(0);const t=D-1.4,on=U>t;at(bb,0,0,-1.4);at(on?B2:B1,0,3.0,-2.2,.85*(on?1+.12*Math.max(0,1-(U-t)*3):1));
 dog(bis,0,-.5,{s:.95,ry:PI,wag:on?16:5,nod:.3});const pk=sm((U-t+.6)/.6);at(paper,0,lp(1.4,1.0,pk),lp(-.25,-1.4,pk),U<t?1:.01);
 for(let i=0;i<6;i++)dog(DG[i],-2.6+i*1.05+(i>2?.4:-.4),1.3,{s:.8,ry:PI,wag:on?20:4,y:on?ab(sn(U*9+i))*.15:0});
 const c=sm(U/D);cam(.4,2.4,lp(6.4,5.8,c),0,1.8,-1.2);light(0,-1,8)},
v_why(q,U,D){extras(0);at(yard,0,0,-.2);dog(bis,0,.3,{s:1,wag:6,nod:-.05});put(K,-1.4,-.8,{s:.85,ry:.3,f:'happy',p:'idle'});put(P.c,1.4,-.9,{s:.85,ry:-.3,f:'joy',p:'wave'});
 const c=sm(U/D);cam(lp(.2,0,c),1.8,lp(5.0,4.2,c),0,1.2,0);light(0,0,6)},
v_slide(q,U,D){extras(0);const t=1.4,k=sm((U-t)/.9);at(slide,0,0,-1.2);at(swing,3.0,0,-2.4);
 dog(bis,0,lp(-1.9,1.2,k),{y:lp(2.6,.05,k),s:.85,rz:0,wag:20});if(k>0&&k<1)bis.rotation.x=.62;
 [P.a,P.b,K,P.e,P.c].forEach((p,i)=>put(p,[-2.6,-1.7,1.7,2.6,-2.9][i],[.6,1.4,1.4,.6,-1][i],{s:.85,ry:i<2||i==4?.5:-.5,f:U>t+.8?'joy':'happy',p:U>t+.8?'up':'idle'}));
 X.conf.forEach((m,i)=>{m.visible=U>t+.8;const v=(U-t)*1.5+i*.41;m.position.set(sn(i*7.1)*3.2,5-(v%5),-1+Math.cos(i*3.3)*2.2);m.rotation.set(U*5+i,U*3,i)});
 const c=sm(U/D);cam(lp(1.8,1.2,c),2.6,lp(7.6,7.0,c),0,1.4,-.6);light(0,0,9)},
x_end(q,U,D){extras(2);at(yard,0,0,-1.6);dog(bis,.6,-.6,{s:.95,wag:22,nod:-.15,look:-.4});put(K,-.7,.3,{s:.85,ry:.4,f:'joy',p:'point'});at(sw,.6,1.0,.0,1,.3);
 const c=sm(U/D);cam(lp(-.2,.2,c),1.9,lp(5.0,4.5,c),0,1.2,-.2);light(0,0,6)},
}}
