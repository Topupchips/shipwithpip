/* In this town, you can borrow years from your grandpa. Every head has its age floating above it. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,spring,extras,school}=X,PI=Math.PI,abs=Math.abs,{sph,cyl}=L;
/* people: every grandpa has a beard group so it can grow */
const beard=(p,c)=>{const g=grp(p.u.hd);g.position.set(0,.14,.36);box(g,.66,.2,.16,c,0,-.02,0,.07);box(g,.54,.5,.15,c,0,-.28,.01,.07);box(g,.34,.3,.14,c,0,-.58,.02,.07);p.u.beard=g;return g};
const W=0xeceef4;
L.add('gA',{skin:0x9a6543,shirt:0x4fa3a0,pants:0x5a5f74,hair:W,sf:'gl'});beard(P.gA,W);
L.add('gA2',{skin:0x9a6543,shirt:0x4fa3a0,pants:0x5a5f74,hair:0x8b8f9c,sf:'gl'});beard(P.gA2,0x8b8f9c).scale.set(1,.5,1);
L.add('aBig',{skin:0x9a6543,shirt:0xf0483c,pants:0x434a64,hair:0x2a1f1c,sf:'st'});box(P.aBig.u.up,.13,.5,.03,0x25407a,0,.52,.24,.012);
L.add('girl',{skin:0xffdbb8,shirt:0xffc629,pants:0x3487ea,hair:0xe8923a,long:1});
L.add('girlOld',{skin:0xffdbb8,shirt:0xffc629,pants:0x3487ea,hair:0xd5d8e2,long:1,bun:1,sf:'gl'});
L.add('gB',{skin:0xffd3ad,shirt:0xc0567a,pants:0x4d5a3c,hair:W,sf:'gl'});beard(P.gB,W);
L.add('gBkid',{skin:0xffd3ad,shirt:0xc0567a,pants:0x4d5a3c,hair:0x9a5a2a,sf:'gl'});
const GD={skin:0xffcb9c,shirt:0x4d7c4f,stripe:0xe8d9a8,pants:0x6b4a35,hair:W,sf:'gl'};
for(const k of['gramp','g1','g2','g3']){L.add(k,GD);beard(P[k],W)}
for(const k of['k1','k2','k3'])L.add(k,defs.kid);
/* age badges */
const BD={};function age(slot,n,x,y,z,k=1,s=1,c='#ffd928'){const key=slot+n;const g=BD[key]??=(()=>{const q=L.G(),w=String(n).length>1?.92:.7;box(q,w+.12,.72,.1,0x22202a,0,0,0,.16);const m=textTex(String(n),c,'#22202a',Math.round(w*400),240,190);plane(q,w,.6,m,0,0,.056);return q})();g.visible=k>0;g.position.set(x,y+sn(X.GT*2.6+x*3)*.035,z);g.scale.setScalar(Math.max(.01,k)*s)}
const swap=(slot,a,b,t,U,x1,y1,x2,y2,z,s=1)=>U<t?age(slot,a,x1,y1,z,1,s):age(slot,b,x2,y2,z,spring(U-t,15,8),s,'#ff9a4d');
/* sets */
const kit=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(kit,7,1.1,.8,0xffffff,0,.55,-2.9);box(kit,7.1,.12,.9,0x9a6a44,0,1.15,-2.9);box(kit,1.9,1.5,.1,0xffffff,-1.6,3.2,-3.25);box(kit,1.65,1.25,.14,0x9fdcff,-1.6,3.2,-3.25);
const off=L.rm(0xd5dbe6,0x9aa4bb,0xffffff,0x8f99b1);for(const x of[-2.2,2.2]){box(off,1.6,2,.1,0xffffff,x,3.4,-3.25);box(off,1.35,1.75,.14,0x9fb4cc,x,3.4,-3.25)}
const hall=L.rm(0xf3c9a8,0xa8714a,0xffffff,0x9c6641);
const desk=L.G();box(desk,3.0,.14,1.3,0xb9774a,0,1.1,0);for(const s of[-1,1])box(desk,.16,1.1,1.1,0x8a5432,s*1.35,.55,0);
const papers=n=>{const g=L.G();for(let i=0;i<n;i++)box(g,.8,.075,.6,[0xffffff,0xe9edf7,0xfff3c4][i%3],sn(i*5)*.05,i*.08,0,.01).rotation.y=sn(i*3.1)*.12;return g};
const pA=papers(16),pB=papers(13),pC=papers(26),pD=papers(22);
/* coaster: track hump with a car */
const co=L.G();for(let i=-16;i<17;i++){const x=i*.5,y=1.7+Math.cos(x*.62)*1.5,a=Math.atan(-sn(x*.62)*.93);for(const z of[-.45,.45]){const r=box(co,.66,.12,.12,0xe8483c,x,y,z,.03);r.rotation.z=a}const c=box(co,.1,.08,1.0,0xffffff,x,y-.08,0,.02);c.rotation.z=a;if(i%3==0)box(co,.14,y+6,.14,0xf4f4fa,x,(y-6)/2,0,.02)}
const car=L.G();box(car,1.7,.75,1.15,0x3487ea,0,.42,0,.2);box(car,1.75,.16,1.2,0xffd34d,0,.42,0,.05);box(car,.25,.7,1.0,0x2a4d7c,-.72,.95,0,.08);for(const s of[-1,1])for(const z of[-.5,.5])cyl(car,.17,.17,.12,0x25222f,s*.5,.08,z).rotation.x=PI/2;
/* notebook */
const book=L.G();box(book,.62,.05,.8,0xb5402f,0,0,0,.02);for(const s of[-1,1])box(book,.28,.05,.72,0xfff8e4,s*.15,.03,0,.02);
const page=L.G();box(page,3.5,5.6,.12,0xb5402f,0,0,-.1,.1);plane(page,3.2,5.3,textTex('BORROWED|1 YEAR|1 YEAR|1 YEAR|1 YEAR|1 YEAR|1 YEAR|1 YEAR|1 YEAR|1 YEAR|1 YEAR|1 YEAR','#fff8e4','#3a2a5c',960,1590,112),0,0,0);
const frames=L.G();for(const x of[-1.75,0,1.75]){box(frames,1.62,2.3,.14,0x8a5432,x,3.0,-3.2,.05);box(frames,1.4,2.08,.1,0xbfe6ff,x,3.0,-3.15,.02);box(frames,1.4,.32,.06,0x86d860,x,2.12,-3.1,.02);box(frames,1.62,.1,.5,0x8a5432,x,1.9,-3.0,.03)}
const nt=(x,z)=>{L.indoor();L.night(.4,0x232a55);L.lamp.position.set(x,2.9,z);L.lamp.intensity=15};
return{
y_rule(q,U,D){P.aBig.u.LL.visible=P.aBig.u.RL.visible=true;extras(2);const a=U>q,h=spring(U-q,14,8);
 if(!a)put(P.a,-.75,.35,{s:.6,ry:.5,f:'joy',p:'plead',talk:U>.3&&U<q-.1,nod:-.2});else put(P.aBig,-.8,.25,{s:lp(.6,1.04,h),ry:.35,f:'joy',p:'up',jump:abs(sn((U-q)*9))*.14});
 put(a?P.gA2:P.gA,.8,0,{ry:-.4,f:a?'joy':'happy',p:a?'hips':'plead',react:q});
 swap('r1',8,18,q,U,-.75,1.95,-.8,3.0,.3);swap('r2',70,60,q,U,.8,2.9,.8,2.9,.1);
 cam(lp(.25,0,sm(U/D)),2.1,lp(6.6,6.1,sm(U/D)),0,1.95,0);light(0,-1,7)},
y_coast(q,U,D){L.indoor();X.clouds.visible=true;L.cloudsUp.visible=true;L.cloudsUp.position.set(0,-8,-5);co.visible=car.visible=true;const x=lp(-3.4,2.9,U/D),y=1.7+Math.cos(x*.62)*1.5,a=Math.atan(-sn(x*.62)*.93);car.position.set(x,y+.1,0);car.rotation.z=a;put(P.aBig,x+.1-Math.sin(a)*.2,0,{y:y-.05,s:.95,ry:.55,f:'joy',p:'up',talk:U>.4});P.aBig.rotation.z=a;P.aBig.u.LL.visible=P.aBig.u.RL.visible=false;age('c',18,x-Math.sin(a)*1.9,y+2.75,.1,1,.9);cam(x*.9,y*.5+1.9,7.8,x*.95,y*.6+1.55,0,54);light(0,0,9)},
y_job(q,U,D){L.indoor();off.visible=desk.visible=pA.visible=pB.visible=true;P.aBig.u.LL.visible=P.aBig.u.RL.visible=true;desk.position.set(0,0,.5);const k=Math.min(1,U/.12);pA.position.set(-1.05,1.18+(1-k)*2,.5);pB.position.set(1.05,1.18,.5);X.shake=.05*Math.exp(-U*7);put(P.aBig,0,-.35,{f:U>1.4?'worry':'flat',p:'chin',hy:sn(U*1.6)*.15,look:U>1.4?(U>2?1:-1):0});age('j',18,0,2.95,-.3);say('RECESS?',0,3.3,-.3,D-1.3,.95);cam(0,2.15,lp(6.2,5.5,sm(U/D)),0,2.05,0);light(0,0,6)},
y_girl(q,U,D){const a=U>q,h=spring(U-q,14,8),Z=-27;if(!a)put(P.girl,-.8,Z+.35,{s:.6,ry:.5,f:'grump',p:'plead',talk:U>.4&&U<q-.1,nod:-.15});else put(P.girlOld,-.85,Z+.2,{s:lp(.6,.97,h),ry:.35,f:'joy',p:'up',lean:.12});
 if(!a)put(P.gB,.85,Z,{ry:-.4,f:'happy',p:'plead'});else put(P.gBkid,.85,Z+.3,{s:lp(.97,.6,h),ry:-.3,f:'shock',p:'gasp'});
 swap('g1',9,69,q,U,-.8,1.95,-.85,2.95,Z+.3);swap('g2',70,10,q,U,.85,2.9,.85,1.98,Z+.1);
 cam(lp(-.3,0,sm(U/D)),2.1,Z+lp(6.8,6.2,sm(U/D)),0,2.0,Z);light(0,Z-2,9)},
y_sit(q,U,D){L.indoor();kit.visible=desk.visible=true;desk.position.set(.75,0,-.6);desk.scale.set(.72,.85,.9);const j=abs(sn(U*3.9));put(P.gBkid,.75,-.55,{s:.6,y:1.0,f:'joy',p:'up',jump:j*.9,ry:sn(U*3)*.4,talk:1});put(P.girlOld,-.95,.25,{ry:.35,f:U>1.2?'flat':'worry',p:'hips',lean:.1,look:U>1.6?0:1});age('s1',69,-.95,3.2,.25);age('s2',10,.75,2.95+j*.5,-.5);say('AGAIN!',.8,3.6,-.5,.5,.95);cam(0,2.3,lp(6.7,6.2,sm(U/D)),0,2.2,0);light(0,0,6)},
y_never(q,U,D){extras(2);P.gramp.u.beard.scale.set(1,1.7,1);const n=U>D-1.0;put(K,-.8,.35,{s:.72,ry:.5,f:n?'worry':'joy',p:'plead',talk:U>.3&&U<1.2,nod:-.15});put(P.gramp,.75,0,{ry:-.35,f:n?'grump':'flat',p:'cross',hy:n?sn(U*11)*.2:0});age('n1',9,-.8,2.3,.35);age('n2',92,.75,2.9,.05);say('NOPE.',.75,3.35,.1,D-1.0,1);cam(0,2.1,lp(6.5,5.9,sm(U/D)),0,1.95,0);light(0,-1,7)},
y_note(q,U,D){nt(.8,2.2);hall.visible=true;book.visible=true;put(K,0,0,{s:.85,f:U>1.1?'ask':'flat',p:'plead',nod:.26});book.position.set(0,1.12,.78);book.rotation.x=.45;age('o',9,0,2.6,0);cam(lp(.5,.1,sm(U/D)),2.05,lp(5.0,4.1,sm(U/D)),0,1.75,0);light(0,0,5)},
y_page(q,U,D){nt(0,4);L.lamp.intensity=10;L.dim(.75);page.visible=true;page.position.set(0,2.6,0);page.rotation.z=-.03;const k=sm((U-.7)/(D-1.0));cam(0,lp(3.7,2.0,k),lp(4.6,5.4,k),0,lp(3.7,2.0,k),0);light(0,0,5)},
y_from(q,U,D){nt(.8,2.4);hall.visible=true;const a=U>D-1.05;put(K,0,0,{s:.85,f:a?'shock':'worry',p:'idle',p2:a?'gasp':null,k2:(U-D+1.05)*7,react:D-1.05,nod:a?-.08:.05,look:a?0:sn(U*4)});age('f',9,0,2.6,0,a?1+.35*Math.exp(-(U-D+1.05)*3):1);cam(0,2.05,lp(4.4,3.7,sm(U/D)),0,1.85,0);light(0,0,5)},
y_wall(q,U,D){L.indoor();hall.visible=frames.visible=true;[[70,.55],[81,1.3],[92,2.3]].forEach(([n,b],i)=>{const x=(i-1)*1.75,t=.15+i*.6,k=U>t?spring(U-t,14,9):0,g=P['g'+(i+1)],c=P['k'+(i+1)];if(!k)return;g.u.beard.scale.set(1,b,1);put(g,x+.3,-2.95,{y:1.95,s:.5*k,f:'happy',p:'idle',settle:0});put(c,x-.33,-2.9,{y:1.95,s:.36*k,f:'joy',p:'wave',settle:0});age('w'+i,9,x-.36,3.15,-2.8,k,.48);age('v'+i,n,x+.3,3.42,-2.8,k,.48)});put(K,0,.4,{s:.7,ry:PI,p:'hips',nod:-.2,hy:lp(.35,-.35,sm(U/D))});cam(0,2.3,lp(8.8,8.2,sm(U/D)),0,2.3,-1.5);light(0,-1,7)},
y_why(q,U,D){extras(1);P.gramp.u.beard.scale.set(1,1.7,1);put(K,-.75,.35,{s:.72,ry:.6,f:'ask',p:'shrug',talk:U<1,nod:-.15});put(P.gramp,.75,0,{ry:-.3,f:'worry',p:'idle',nod:.2});age('y1',9,-.75,2.3,.35);age('y2',92,.75,2.9,.05);cam(0,2.0,lp(5.8,5.3,sm(U/D)),0,1.9,0);light(0,-1,6)},
y_hand(q,U,D){const z=lp(-3,0,U/D);P.gramp.u.beard.scale.set(1,1.7,1);put(K,-.62,z,{s:.72,walk:5.5,f:'joy',hy:.2});put(P.gramp,.42,z,{walk:5.5,f:'happy',hy:-.25,nod:.1,talk:U>.5&&U<D-.9});const r=sn(U*5)*.12;K.u.RA.rotation.set(r,0,.95);K.u.RA.e.rotation.set(0,0,.1);P.gramp.u.LA.rotation.set(r,0,-.42);P.gramp.u.LA.e.rotation.set(0,0,0);age('h1',9,-.62,2.3,z);age('h2',92,.42,2.95,z);cam(lp(-.8,0,sm(U/D)),1.9,z+lp(6.2,5.4,sm(U/D)),0,1.85,z);light(0,z,6)},
y_keep(q,U,D){const z=-4-U*1.1;put(K,-.62,z,{s:.72,ry:PI,walk:5.5,hy:-.25});P.gramp.u.beard.scale.set(1,1.7,1);put(P.gramp,.42,z,{ry:PI,walk:5.5,hy:.25});const r=sn(U*5)*.12;K.u.LA.rotation.set(r,0,-.95);K.u.LA.e.rotation.set(0,0,-.1);P.gramp.u.RA.rotation.set(r,0,.42);P.gramp.u.RA.e.rotation.set(0,0,0);age('p1',9,-.62,2.3,z);age('p2',92,.42,2.95,z);cam(0,2.4,z+lp(6.0,8.0,sm(U/D)),0,2.1,z-2);light(0,z-2,10)},
y_end(q,U,D){L.indoor();hall.visible=desk.visible=pC.visible=pD.visible=true;desk.position.set(.55,0,-.2);desk.scale.set(.85,1,1);const k=Math.min(1,U/.2);pC.position.set(1.5,1.18+(1-k)*2,-.35);pD.position.set(1.45,1.18,-.9);X.shake=.05*Math.exp(-abs(U-.2)*8)*(U>.2?1:0);P.gramp.u.beard.scale.set(1,1.5,1);const a=U>q;put(P.gramp,.45,-1.05,{f:a?'shock':'worry',p:'plead',nod:a?0:.2,react:q,look:a?-1:0});put(K,-1.0,.75,{s:.72,ry:.25,f:U>q+.5?'smug':'joy',p:'hips',look:U>q+.5?0:1});swap('e2',92,93,q,U,.45,2.95,.45,2.95,-1.0,1.1);age('e1',9,-1.0,2.3,.75);say('MATH?!',.45,3.4,-1.0,q+.5,1);cam(0,2.15,lp(7.3,6.7,sm(U/D)),.1,2.05,0);light(0,0,6)},
}}
