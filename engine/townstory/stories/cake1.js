/* LEARNING story: fractions by halving. Every cake is cut in equal halves, then halves again. Lily always gives her slice away; on her birthday eight friends give her half of theirs (8 x 1/16 = 1/2). */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,abs=Math.abs;
const Yl='#ffd928',Wh='#ffffff',Gr='#8dffb0',Bl='#7fd4ff',Rd='#ff7a7a';
L.add('mia',{skin:0xc98a5e,shirt:0x2fb58a,pants:0x5b3f80,hair:0x2a1f1c,long:1});
L.add('baker',{skin:0xffcb9c,shirt:0xffffff,sleeve:0xffffff,pants:0x6b6f84,hair:0x9a4f22});{const h=grp(P.baker.u.hat);L.cyl(h,.4,.36,.5,0xffffff,0,.3,0);L.sph(h,.26,0xffffff,-.18,.6,0);L.sph(h,.26,0xffffff,.18,.6,0);L.sph(h,.28,0xffffff,0,.66,0)}
const SK=[0xffdbb8,0xe5aa7c,0x9a6543,0xffcb9c,0xc98a5e],SH=[0xe8483c,0x3487ea,0xffc629,0x9a5be0,0x4fc255,0xff7fb5,0xff9a4d,0x12b5a6];
const EX=[...Array(21)].map((_,i)=>{const k='q'+i;L.add(k,{...defs.kid,skin:SK[i%5],shirt:SH[i%8],hood:SH[(i+3)%8],cap:SH[(i+5)%8],pants:[0x3b5ba8,0x5b3f80,0x4d5a3c][i%3],hair:[0x2a1f1c,0x7a431f,0xe8923a,0x9a4f22][i%4]});return P[k]});
const R8=[K,P.a,P.b,P.c,P.d,P.e,P.x1,P.x2];
/* cake pieces: every wedge is built from angle 0 and turned into place */
const SP=0xf6d49a,FR=0xff8fb8,WG={};
const wg=n=>WG[n]??=(()=>{const l=2*PI/n,s=Math.max(2,Math.ceil(64/n));return{l,s:new T.CylinderGeometry(1,1,.42,s,1,false,0,l),f:new T.CylinderGeometry(1.01,1.01,.12,s,1,false,0,l)}})();
function mk(par,n){const {l,s,f}=wg(n),w=grp(par);shape(w,s,SP,0,.21,0);shape(w,f,FR,0,.48,0);for(const t of[0,l]){const b=box(w,1,.53,.012,SP,Math.sin(t)/2,.265,Math.cos(t)/2,.004);b.rotation.y=t-PI/2}w.u={l};return w}
function cake(n,plate=1){const g=L.G();if(plate)L.cyl(g,1.25,1.25,.06,0xffffff,0,.03,0);g.w=[...Array(n)].map(()=>mk(g,n));return g}
const C1=cake(1),C2=cake(2),C4=cake(4),C8=cake(8),C16=cake(16),S64=cake(0),S8=cake(0),P1=cake(0),P2=cake(0);
S64.w=[mk(S64,64)];S8.w=[mk(S8,8)];
const flag=grp(C1);{const f=L.sign('FOR 8',.95,.48,'#ffffff','#ea3a30',flag);f.visible=true;f.position.set(0,1.25,0);box(flag,.05,.8,.05,0x8a5432,0,.75,-.03,.01)}
/* place a cake: n wedges, sep pushes them apart, f(i) can add extra per wedge */
function lay(g,x,y,z,s=1,sep=0,rot=0){g.visible=true;g.position.set(x,y,z);g.scale.setScalar(s*.75);g.w.forEach((w,i)=>{w.visible=true;const l=w.u.l,a=i*l+rot,m=a+l/2;w.rotation.y=a;w.position.set(sep*Math.sin(m),.06,sep*Math.cos(m))})}
const pop=(U,t)=>U<t?0:spring(U-t,15,8);
/* sets */
const room=L.rm(0xffe3ef,0xd9a066,0xffffff,0xe8b780);
const sign=L.sign('HALVES|ONLY',2.6,1.4,'#ff6fa8','#ffffff',S,120);
const ban=L.sign('HAPPY BIRTHDAY|LILY',2.8,1.2,'#ffc629','#6a3fa0',S,66);
const tab=L.G();box(tab,8.4,.14,1.6,0xb9774a,0,.75,0,.04);for(const x of[-3.9,3.9])box(tab,.16,.75,1.3,0x8a5432,x,.375,0,.03);
const set=(o={})=>{L.indoor();room.visible=tab.visible=true;tab.position.set(0,0,1.0);if(o.sign){sign.visible=true;sign.position.set(0,4.1,-3.2)}if(o.ban){ban.visible=true;ban.position.set(o.bx||0,3.0,-3.2)}};
const TY=.82;
const row=(ps,xs,o={})=>ps.forEach((p,i)=>put(p,xs[i],-.15,{s:.8,f:'happy',p:'idle',...o,...(o.each?o.each(i):{})}));
const XS=n=>[...Array(n)].map((_,i)=>(i-(n-1)/2)*.82);
const view=(U,D,z0,z1,y=2.1,ly=1.4,fov=50)=>{cam(lp(-.2,.15,sm(U/D)),y,lp(z0,z1,sm(U/D)),0,ly,.3,fov);light(0,0,8)};
L.follow('c_end');
return{
c_rule(q,U,D){set({sign:1});put(P.baker,0,-.35,{f:U>.4?'smug':'flat',p:U>.4?'hips':'idle'});row([P.a,P.b],[-1.6,1.6],{f:U>.5?'joy':'ask',p:U>.5?'up':'idle',each:i=>({ry:i?-.35:.35})});lay(C2,0,TY,1.0,.8,.3*pop(U,.35));L.board([['1',Yl],['/',Wh],['2',Yl]],pop(U,.9));view(U,D,6.6,6.0,2.20,1.45)},
c_two(q,U,D){set();row([K,P.a],[-.75,.75],{f:'joy',each:i=>({ry:i?-.25:.25,p:U>1.1?'up':'idle'})});lay(C2,0,TY,1.0,.75,.4*pop(U,.9),PI/2);L.board([['1',Yl],['/',Wh],['2',Yl]],pop(U,1.1));view(U,D,5.6,5.1)},
c_four(q,U,D){set();row([K,P.a,P.b,P.c],XS(4),{f:'joy',each:i=>({ry:(1.5-i)*.15,p:U>1.3&&i%2?'up':'idle'})});const k=pop(U,1.0);if(k<.01)lay(C2,0,TY,1.0,.8,.35,PI/2);else lay(C4,0,TY,1.0,.8,.35+.25*k,PI/4);L.board([['1',Yl],['/',Wh],['4',Bl]],pop(U,1.2));view(U,D,6.3,5.8)},
c_eight(q,U,D){set();row(R8,XS(8),{f:'happy',each:i=>({ry:(3.5-i)*.07,p:U>1.4&&i%3==0?'up':'idle'})});const k=pop(U,1.0);if(k<.01)lay(C4,0,TY,1.0,.85,.5,PI/4);else lay(C8,0,TY,1.0,.85,.5+.25*k,PI/8);L.board([['1',Yl],['/',Wh],['8',Gr]],pop(U,1.25));view(U,D,8.6,8.0,2.50,1.30)},
c_big(q,U,D){set({sign:1});tab.position.set(0,0,2.0);const all=[...R8,P.x3,...EX];all.forEach((p,i)=>{const r=Math.floor(i/6),c=i%6,x=(c-2.5)*1.25+(r%2?.4:0)*1,z=.6-r*1.25;put(p,x,z,{s:.8,f:'joy',p:(i+r)%2?'up':'wave',jump:abs(sn(X.GT*8+i*1.7))*.18,ry:sn(i*3.7)*.2})});lay(C1,0,TY,2.2,.8,0);flag.visible=false;const k=sm(U/D);cam(lp(.4,0,k),lp(4.4,5.2,k),lp(9.6,10.6,k),0,1.7,-2.2,54);light(0,-2,10)},
c_crumb(q,U,D){set();put(K,0,-.15,{s:.8,f:U>1.2?'flat':'ask',p:'idle',nod:.28,hy:sn(U*2)*.08});lay(S64,0,TY,.35,.9,0,-PI/64);L.board([['1',Yl],['/',Wh],['64',Rd]],pop(U,.6));cam(0,lp(1.95,1.85,sm(U/D)),lp(3.7,3.2,sm(U/D)),0,1.4,.4,50);light(0,0,5)},
c_mia(q,U,D){set();put(P.mia,0,-.15,{s:.8,f:'happy',p:'idle',talk:0});lay(S8,-.4,TY,.9,.9,0,PI/2-PI/8);row([P.b,P.d],[-1.6,1.6],{f:'joy',each:i=>({ry:i?-.4:.4})});lay(P1,-1.6,TY,.9,.55);lay(P2,1.6,TY,.9,.55);view(U,D,6.2,5.4,2.10,1.30)},
c_full(q,U,D){set();const t=sm((U-1.3)/.7);put(P.mia,.7,-.15,{s:.8,f:'happy',p:U>1.2&&U<2.2?'point':'idle',ry:-.3,talk:U<1.4});put(P.c,-.8,-.05,{s:.62,f:t>.5?'joy':'ask',p:t>.8?'up':'idle',ry:.35});lay(S8,lp(.7,-.8,t)-.3,TY+sn(PI*t)*.15,.9,.75,0,PI/2-PI/8);say('I AM FULL!',.7,2.55,-.1,.25,.85,1.6);view(U,D,5.6,5.0,1.90,1.30)},
c_bday(q,U,D){set({ban:1});flag.visible=true;put(P.mia,0,-.15,{s:.8,f:'joy',p:U>.6?'up':'wave',jump:abs(sn(U*6))*.1});row([K,P.a],[-1.6,1.6],{f:'joy',p:'wave',each:i=>({ry:i?-.4:.4})});lay(C1,0,TY,1.0,.8,0);view(U,D,6.6,5.8,2.30,1.60)},
c_nine(q,U,D){set({ban:1});flag.visible=true;const ps=[P.a,P.b,P.c,P.d,P.mia,K,P.e,P.x1,P.x2],xs=XS(9);ps.forEach((p,i)=>put(p,xs[i]*.95,-.15,{s:.8,f:p==P.mia?'happy':(U>.9?'worry':'flat'),p:'idle',look:U>1.1?(i<4?1:-1):0,ry:(4-i)*.06}));lay(C1,0,TY,1.0,.8,0);L.board([['8',Yl],['slices,',Wh],['9',Rd],['kids',Wh]],pop(U,.5),100);view(U,D,9.4,9.0,2.50,1.30)},
c_never(q,U,D){set();const st=U<.6?0:U<1.2?1:U<1.8?2:3,cs=[C1,C2,C4,C8],rot=[0,PI/2,PI/4,PI/8],tt=[0,.6,1.2,1.8];lay(cs[st],0,TY,.7,.9,st?.3*pop(U,tt[st]):0,rot[st]);flag.visible=st==0;const b=[['2',Yl],['4',Bl],['8',Gr]].slice(0,st);if(U>D-1.2)b.push(['9?',Rd]);if(b.length)L.board(b,1);cam(0,lp(3.3,3.5,sm(U/D)),lp(4.6,4.2,sm(U/D)),0,.9,.6,52);light(0,0,5)},
c_full2(q,U,D){set({ban:1,bx:-1.9});put(P.mia,.7,-.15,{s:.8,f:'happy',p:'idle',ry:-.25,talk:U>.9&&U<1.8});put(K,-.8,-.15,{s:.8,f:U>1.6?'shock':'worry',p:U>1.6?'gasp':'idle',ry:.35,look:1});lay(P1,.7,TY,.9,.7);say('I AM FULL.',.7,2.55,-.1,1.0,.85);view(U,D,5.4,4.8,1.90,1.30)},
c_cut(q,U,D){set({ban:1});const ps=[P.a,P.b,P.c,K,P.d,P.e,P.x1,P.x2],xs=XS(9).slice(0,8);ps.forEach((p,i)=>put(p,xs[i]*.95,-.15,{s:.8,f:U>q?'joy':'happy',p:U>q+.4&&i%2?'up':'idle'}));put(P.mia,XS(9)[8]*.95,-.15,{s:.8,f:'ask',p:'idle',ry:-.3});lay(P1,XS(9)[8]*.95,TY,.95,.55);
 const k=pop(U,q),l=2*PI/16;C16.visible=true;C16.position.set(-.4,TY,1.0);C16.scale.setScalar(.65);C16.w.forEach((w,i)=>{w.visible=true;const a=i*l+PI/16,pm=(Math.floor(i/2)*2+1)*l+PI/16,m=a+l/2;w.rotation.y=a;w.position.set(.4*Math.sin(pm)+.16*k*Math.sin(m),.06,.4*Math.cos(pm)+.16*k*Math.cos(m))});
 if(U>q+.3)L.board([['half of',Wh],['1/8',Gr],['=',Wh],['1/16',Bl]],pop(U,q+.3),110);view(U,D,9.4,8.8,2.50,1.30)},
c_give(q,U,D){set({ban:1});const ps=[P.a,P.b,P.c,K,P.d,P.e,P.x1,P.x2],xs=XS(9).slice(0,8),mx=XS(9)[8]*.95;ps.forEach((p,i)=>put(p,xs[i]*.95,-.15,{s:.8,f:'joy',p:'idle',look:-1}));put(P.mia,mx,-.15,{s:.8,f:U>1.8?'joy':'shock',p:U>1.8?'up':'gasp',ry:-.3});lay(P1,mx,TY,.95,.75);giveAt(U,mx)
 ;view(U,D,9.2,8.6,2.50,1.30)},
c_half(q,U,D){set();put(P.mia,.3,-.15,{s:.8,f:'joy',p:'up',jump:abs(sn(U*6))*.12});row([K,P.a],[-1.7,1.9],{f:'joy',p:'wave',each:i=>({ry:i?-.4:.4})});lay(P1,.3,TY,.95,.75);giveAt(9,.3,1);L.board([['8',Yl],['x',Wh],['1/16',Bl],['=',Wh],['1/2',Gr]],pop(U,.4),110);view(U,D,6.0,5.3,2.20,1.30)},
c_end(q,U,D){set();put(K,0,-.15,{s:.8,f:U>D-2.2?'ask':'happy',p:U>D-2.2?'shrug':'idle',talk:0});lay(C1,0,TY,1.0,.8,0);flag.visible=false;L.board([['1',Yl],['x2 x2 x2 x2 x2',Wh],['= ?',Gr]],pop(U,.8),96);view(U,D,5.6,5.0,2.00,1.30)},
};
/* moves one of each pair (even wedges) from the cake to Lily's plate; only=1 shows the final half alone */
function giveAt(U,mx,only){const l=2*PI/16,cx=only?mx:-1.3,s=.58;C16.visible=true;C16.position.set(cx,TY,1.0);C16.scale.setScalar(s);C16.w.forEach((w,i)=>{const p=Math.floor(i/2),a=i*l+PI/16,pm=(p*2+1)*l+PI/16,m=a+l/2;let x=.4*Math.sin(pm)+.16*Math.sin(m),z=.4*Math.cos(pm)+.16*Math.cos(m),y=.06,r=a;
 if(i%2==0){const h=only?1:sm((U-.3-p*.18)/.45),ta=-PI/2+p*l,tm=ta+l/2,tx=(mx-cx)/s+.03*Math.sin(tm),tz=(.95-1.0)/s+.03*Math.cos(tm);x=lp(x,tx,h);z=lp(z,tz,h);y=.06+sn(PI*h)*1.0;r=lp(a,ta,h)}else if(only){w.visible=false;return}
 w.visible=true;w.rotation.y=r;w.position.set(x,y,z)})}
}
