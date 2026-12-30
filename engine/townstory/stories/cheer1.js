/* In this town, your bike only moves if someone cheers for you.
   Mom cheers, my bike zooms. The mailman brings his whole family to work, all cheering behind him. Nobody gets near the library (SHH).
   Benny cheers for everybody, bikes zoom past him. Nobody cheers for Benny: his bike stands still. He walks it up the big hill every day.
   One day his bike flies up the hill by itself. I look behind him: every kid he ever cheered for, cheering.
   Benny says it was the best day of his life. Payoff: Benny cheered for me, my bike shot off without me. */
import lib from './lib.js';
export default X=>{const L=lib(X),{P,K,box,put,cam,light,say,sm,lp,sn,extras}=X,PI=Math.PI,ab=Math.abs,{cyl,sph}=L;
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
L.add('benny',{skin:0xd9a27a,shirt:0xffd928,pants:0x3a4f8a,hair:0x2a1f1c,stripe:0xe8483c});
const MO=P.mom,BN=P.benny;
L.follow('x_end');
const at=(g,x,y,z,s=1,ry=0,rz=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(Math.max(.02,s));g.rotation.set(0,ry,rz);return g};
/* bikes: front is local +x, seat at local x -.5 */
const mkBike=col=>{const b=L.G();for(const s of[-1,1]){X.shape(b,new X.T.TorusGeometry(.42,.07,10,30),0x25222f,s*.62,.42,0);cyl(b,.06,.06,.2,0xc9ccd6,s*.62,.42,0).rotation.x=PI/2}
 const r=(x,y,l,a)=>{const m=box(b,l,.09,.09,col,x,y,0,.03);m.rotation.z=a};r(-.05,.8,.95,0);r(-.35,.6,.65,.95);r(.1,.6,.75,-.9);r(.55,.7,.65,-1.25);
 box(b,.36,.09,.2,0x25222f,-.5,.93,0,.04);box(b,.09,.09,.8,0x25222f,.46,1.06,0,.03);return b};
const BK=[0xe8483c,0x3487ea,0x2fbf71,0xff9a2e,0x9a5be0,0xffd928].map(mkBike);
const ride=(p,b,x,y,z,o={})=>{const ry=o.ry??0;at(b,x,y,z,1,ry,o.rz??0);const sx=x-.42*Math.cos(ry),sz=z+.42*Math.sin(ry);
 put(p,sx,sz,{s:.8,y:y+.42,ry:ry+PI/2,f:o.f??'joy',p:'idle',hy:o.hy??(-PI/2*.6),...o.put});
 const ph=(o.pedal??0)*X.GT*9;p.u.LL.rotation.x=-1.35+sn(ph)*.35;p.u.RL.rotation.x=-1.35-sn(ph)*.35;p.u.LL.k.rotation.x=1.1+sn(ph)*.3;p.u.RL.k.rotation.x=1.1-sn(ph)*.3;
 if(!o.free){p.u.LA.rotation.set(-1.25,0,0);p.u.RA.rotation.set(-1.25,0,0);p.u.LA.e.rotation.set(0,0,0);p.u.RA.e.rotation.set(0,0,0)}};
/* speed lines */
const SL=L.G(),SLS=[...Array(8)].map((_,i)=>box(SL,1.2+(i%3)*.5,.06,.06,0xffffff,0,0,0,.02));
const lines=(x,y,z,U)=>{SL.visible=true;SL.position.set(x,y,z);SLS.forEach((m,i)=>{m.position.set(-1.2-((U*4+i*.37)%1)*1.6,.3+(i%4)*.35,(i%2)*.2)})};
/* library */
const LIB=L.G();box(LIB,6.5,3.6,2.5,0xb9774a,0,1.8,0,.04);box(LIB,7,.4,2.8,0x8a5432,0,3.75,0,.04);for(const s of[-2.4,-.8,.8,2.4])cyl(LIB,.22,.22,3.2,0xfff3d6,s,1.6,1.35);
const libS=L.sign('LIBRARY',3.0,.7,'#ffffff','#8a5432',LIB,110);libS.position.set(0,3.95,1.5);
/* hill: slope a, top surface y = x*tan(a)+.25 */
const HA=.3,HT=Math.tan(HA),hy=x=>Math.max(0,x*HT)+.01,HILL=L.G();const hb=box(HILL,30,.5,6,0x6fc36b,0,0,0,.02);hb.rotation.z=HA;
const tree=L.G();cyl(tree,.18,.22,1.4,0x8a5432,0,.7,0);sph(tree,.9,0x2fa35a,0,1.9,0);
const crowd=[P.a,P.b,P.c,P.d,P.e,P.x1,P.x2,P.x3];
const out=(n=2)=>extras(n);
return{
b_rule(q,U,D){out(2);const t=.9,go=sm((U-t)*1.5);const x=lp(.2,3.0,sm((U-t)/(D-t)))*go+.2*(1-go);
 put(MO,-1.3,.9,{ry:.5,f:U>t?'shout':'joy',p:'up',jump:U>t?ab(sn(U*9))*.15:0,talk:U>.4});say('GO GO GO!',-1.3,2.75,.9,.4,.8);
 ride(K,BK[0],x,0,-.6,{f:U>t?'joy':'happy',pedal:U>t?1:0});if(U>t)lines(x-.4,.2,-.6,U);
 const c=sm(U/D);cam(lp(-.2,1.0,c),2.3,lp(8.0,7.6,c),lp(-.2,1.0,c),1.6,-.3);light(0,0,8)},
b_mail(q,U,D){out(1);const x=lp(-3.2,1.6,sm(U/D));
 ride(P.mail,BK[1],x,0,-.6,{f:'joy',pedal:1});lines(x-.4,.2,-.6,U);
 [P.a,P.b,P.c,P.d].forEach((p,i)=>put(p,x-1.6-i*1.05,.5+(i%2)*.5,{s:i>1?.8:1,ry:PI/2,run:9,f:'shout',p:'up',talk:1}));
 say('GO DAD!',x-1.6,2.8,.5,.2,.7);
 const c=sm(U/D);cam(x-1.6,2.4,lp(8.6,8.0,c),x-1.4,1.6,-.2,56);light(x-1,0,9)},
b_lib(q,U,D){out(0);at(LIB,0,0,-5.0);
 [[P.b,BK[2],-1.3,.9],[P.d,BK[4],1.4,.9]].forEach(([p,b,x,z],i)=>ride(p,b,x,0,z,{f:i?'grump':'flat',put:{nod:.1}}));
 put(P.teacher,.05,-1.6,{f:'grump',p:'point',ry:0});say('SHHH.',.05,2.9,-1.6,.3,.8);
 const c=sm(U/D);cam(0,2.8,lp(9.4,8.8,c),0,2.1,-1.6);light(0,-1,9)},
b_benny(q,U,D){out(2);put(BN,-.6,1.0,{ry:.2,f:'shout',p:'up',jump:ab(sn(U*9))*.15,talk:1});say('GO! GO! GO!',-.6,2.8,1.0,.2,.75);
 [[P.a,BK[1],-.5],[P.e,BK[2],1.4]].forEach(([p,b,o],i)=>{const x=lp(-3,3.4,((U*.4+i*.5)%1));ride(p,b,x,0,-.9-i*.9,{pedal:1});lines(x-.4,.2,-.9-i*.9,U)});
 const c=sm(U/D);cam(lp(-.4,-.2,c),2.2,lp(7.2,6.6,c),-.2,1.7,-.3);light(0,0,8)},
b_alone(q,U,D){out(0);L.dim(.8);at(tree,2.2,0,-2.2);
 ride(BN,BK[5],-.2,0,0,{f:'worry',put:{nod:.15}});
 const c=sm(U/D);cam(lp(.2,0,c),2.0,lp(6.4,5.6,c),0,1.5,0);light(0,0,7)},
b_hill(q,U,D){out(0);at(HILL,0,-.25,-1.5);const x=lp(1.0,2.6,U/D),y=hy(x);
 put(BN,x-.2,-.2,{s:1,y,ry:PI/2-.3,walk:5,f:'flat',lean:.25});at(BK[5],x+.75,y,-.2,1,0,HA);
 const c=sm(U/D);cam(x+.3,y+2.2,7.8,x+.6,y+1.2,-.6,56);light(x,0,10)},
b_top(q,U,D){out(0);at(HILL,0,-.25,-1.5);const t=.6,k=sm((U-t)/(D-t)),x=lp(.6,3.8,k),y=hy(x);
 ride(BN,BK[5],x,y,-.2,{rz:HA,f:U>t?'shock':'flat',pedal:0,free:1,put:{p:U>t?'gasp':'idle'}});if(U>t)lines(x-.4,y+.2,-.2,U);
 cam(lp(1.2,2.6,k),2.6,7.6,lp(1.4,2.8,k),1.5,-.4,58);light(2,0,10)},
b_who(q,U,D){out(0);at(HILL,0,-.25,-1.5);const x=-1.4,y=hy(x);
 put(K,x,1.0,{s:.82,y,ry:lp(.2,PI-.3,sm((U-.6)*2)),f:'ask',p:'idle',lean:.1});
 const c=sm(U/D);cam(x+.2,y+2.0,lp(6.4,5.6,c),x,y+1.4,.6);light(x,0,7)},
b_all(q,U,D){out(0);at(HILL,0,-.25,-1.5);
 crowd.forEach((p,i)=>{const r=Math.floor(i/4),x=-3.4+(i%4)*.95+r*.47,z=r?-.4:1.0;put(p,x,z,{s:.8,y:hy(x),ry:PI/2-.5,f:'joy',p:'up',jump:ab(sn(U*9+i*1.3))*.18,talk:1})});
 say('GO BENNY!',-1.9,2.9,1.0,.2,.85);
 X.conf.forEach((m,i)=>{m.visible=true;const v=U*1.5+i*.41;m.position.set(-1.9+sn(i*7.1)*3,5-(v%5),.5+Math.cos(i*3.3)*1.5);m.rotation.set(U*5+i,U*3,i)});
 const c=sm(U/D);cam(lp(-1.6,-2.0,c),3.0,lp(8.6,7.8,c),-1.9,1.5,.3,56);light(-1.9,0,9)},
b_joy(q,U,D){out(2);put(BN,-.5,.2,{ry:.3,f:'joy',p:'up',jump:ab(sn(U*6))*.1,talk:U<1.6});
 [P.a,P.b,P.c].forEach((p,i)=>put(p,.7+i*.8,-.6-(i%2)*.5,{s:.8,ry:-.3,f:'joy',p:i==1?'wave':'up'}));
 say('BEST DAY EVER!',-.5,2.8,.2,.2,.75,1.8);
 const c=sm(U/D);cam(lp(.2,0,c),2.2,lp(7.0,6.3,c),.2,1.7,-.2);light(0,0,8)},
x_end(q,U,D){out(2);const t=1.0,k=sm((U-t)*.9);
 put(BN,-.9,.3,{ry:.35,f:'shout',p:'up',jump:ab(sn(U*9))*.12,talk:U<2.2});say('GO GO GO!',-.9,2.8,.3,.1,.75,2.2);
 const bx=lp(.7,9,k),by=lp(0,4,k*k);at(BK[0],bx,by,-.4,1,0,lp(0,.5,k));if(U>t)lines(bx-.4,by+.2,-.4,U);
 put(K,.75,.7,{s:.82,ry:-.25,f:U>t+.3?'shock':'happy',p:U>t+.3?'shrug':'idle',react:t+.3});
 const c=sm(U/D);cam(lp(0,.3,c),2.3,lp(7.0,7.6,c),lp(0,.3,c),1.8,-.3);light(0,0,9)},
}}
