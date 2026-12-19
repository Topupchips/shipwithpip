/* In this town, your age is how many friends you have. Every head has its age floating above it. Clue: the baby already wears Rose's glasses and bun. */
import lib from './lib.js';
export default X=>{const L=lib(X),{P,K,defs,box,grp,plane,textTex,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,abs=Math.abs,{cyl}=L;
const beard=(p,c,b)=>{const g=grp(p.u.hd);g.position.set(0,.14,.36);box(g,.66,.2,.16,c,0,-.02,0,.07);box(g,.54,.5,.15,c,0,-.28,.01,.07);box(g,.34,.3,.14,c,0,-.58,.02,.07);g.scale.y=b;return g};
L.add('mailOld',{...defs.mail,hair:0xeceef4});beard(P.mailOld,0xeceef4,1.6);
L.add('sis',{skin:0xffcb9c,shirt:0xff5f8f,pants:0x3a3f70,hair:0x7a431f,long:1});
L.add('f9',{skin:0xffcb9c,shirt:0x2fb58a,pants:0x5b3f80,hair:0xc9552f});
const R={skin:0xffdbb8,shirt:0xb58be8,pants:0x6a5a8c,bun:1,sf:'gl'};
L.add('r0',{...R,hair:0xc98a4a});L.add('rOld',{...R,hair:0xeceef4});
const FR=['a','b','c','d','e','x1','x2','x3','f9'];
/* age badges */
const BD={};function age(slot,n,x,y,z,k=1,s=1,c='#ffd928'){const key=slot+n;const g=BD[key]??=(()=>{const q=L.G(),w=[0,.7,.92,1.2][String(n).length];box(q,w+.12,.72,.1,0x22202a,0,0,0,.16);const m=textTex(String(n),c,'#22202a',Math.round(w*400),240,190);plane(q,w,.6,m,0,0,.056);return q})();g.visible=k>0;g.position.set(x,y+sn(X.GT*2.6+x*3)*.035,z);g.scale.setScalar(Math.max(.01,k)*s)}
const sit=p=>{p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4};
/* sets */
const bench=L.G();for(const i of[0,1,2])box(bench,3.4,.1,.26,0xb9774a,0,.62,-.28+i*.3,.03);for(const i of[0,1])box(bench,3.4,.24,.1,0xb9774a,0,1.05+i*.34,-.5,.03);for(const s of[-1,1]){box(bench,.14,.62,.8,0x3d4358,s*1.45,.31,0,.03);box(bench,.14,1.0,.12,0x3d4358,s*1.45,1.05,-.57,.03)}
const pod=L.G();box(pod,1.7,1.75,.9,0x6a3fa0,0,.87,0,.06);box(pod,1.95,.14,1.1,0xffd34d,0,1.78,0,.03);
const ban=L.G();for(const s of[-1,1])box(ban,.14,4.6,.14,0xf4f4fa,s*2.15,2.3,0,.03);plane(ban,4.2,1.05,textTex('1000 FRIENDS!','#ea3a30','#ffffff',1280,320,160),0,4.0,.09);box(ban,4.3,1.15,.08,0xffffff,0,4.0,0,.02);
const stool=L.G();box(stool,.8,.5,.7,0xb9774a,0,.25,0,.04);
const str=L.G();box(str,.95,.5,1.0,0x3487ea,0,.75,0,.14);box(str,1.0,.12,1.05,0xffffff,0,1.0,0,.05);box(str,.95,1.0,.14,0x3487ea,0,1.35,-.5,.06);for(const s of[-1,1]){const h=box(str,.07,.07,1.0,0x3d4358,s*.42,1.2,-.95,.02);h.rotation.x=.35;for(const z of[-.38,.38])cyl(str,.2,.2,.1,0x25222f,s*.48,.2,z).rotation.z=PI/2;box(str,.07,.5,.07,0x3d4358,s*.42,.42,0,.02)}
const baby=(o={})=>{put(P.r0,0,-.02,{s:.42,y:.36,f:'flat',...o});sit(P.r0)};
const gang=(U,x0=0,z0=-1.5,o={})=>FR.forEach((k,i)=>{const r=i<5?0:1,n=r?4:5,j=r?i-5:i;put(P[k],x0+(j-(n-1)/2)*.92,z0-r*1.05,{s:r?.72:.6,f:'joy',p:i%3?'wave':'up',jump:abs(sn(X.GT*8+i*1.3))*.14,...o})});
return{
f_rule(q,U,D){let n=1,t0=0;[0,.45,.9].forEach((d,i)=>{if(U>q+d){n=i+2;t0=q+d}});const S=[.34,.34,.46,.58,.72],s=n>1?lp(S[n-1],S[n],spring(U-t0,14,8)):.34;
 put(P.a,0,.5,{s,f:n>1?'joy':'worry',p:n>1?'up':'plead',react:q,talk:U<q-.2});age('r',n,0,2.4*s+.55,.5,n>1?1+.35*Math.exp(-(U-t0)*7):1,1,n>1?'#ff9a4d':'#ffd928');
 [['b',-1.35,.1,.45,8],['c',1.35,.1,-.45,12],['d',-.72,-1.0,.2,7]].forEach(([k,x,z,ry,a],i)=>{const g=U>q+i*.45;put(P[k],x,z,{s:.8,ry,f:g?'joy':'flat',p:g?'wave':'idle',nod:g?.1:0});age('rf'+i,g?a+1:a,x,2.55,z,1,.9)});
 cam(lp(.3,0,sm(U/D)),1.9,lp(6.1,5.5,sm(U/D)),0,1.55,0);light(0,-.5,7)},
f_me(q,U,D){gang(U,0,-.9);put(K,0,.8,{s:.72,f:'joy',p:'hips',talk:U<D-.5});age('m',9,0,2.55,.8);cam(lp(-.5,.2,sm(U/D)),2.1,lp(6.4,7.0,sm(U/D)),0,1.6,0);light(0,0,8)},
f_mail(q,U,D){extras(2);const z=lp(-5,.2,sm(U/(D*.6))),st=U>D*.6;put(P.mailOld,0,z,{walk:st?0:13,f:'joy',p:'wave',lean:.16,hy:sn(U*4)*.35});[['b',-1.5,-.4,.5],['c',1.5,-.4,-.5]].forEach(([k,x,zz,ry])=>put(P[k],x,zz,{s:.75,ry,f:'happy',p:'wave'}));age('ml',104,0,3.0,z);say('HI! HI! HI!',0,3.65,z,.5,.95,D);cam(lp(.6,0,sm(U/D)),2.0,lp(7.2,6.2,sm(U/D)),0,2.1,-.3);light(0,-1,9)},
f_may1(q,U,D){pod.visible=ban.visible=true;pod.position.set(0,0,.2);ban.position.set(0,0,-1.6);const h=sm(U*3);put(P.mayor,0,-.55,{s:.5,y:.62+(1-h)*-.4,f:'joy',p:'up'});say('A THOUSAND!',0,3.15,.2,.5,1);cam(0,2.0,lp(6.8,6.0,sm(U/D)),0,2.35,0);light(0,0,7)},
f_may2(q,U,D){stool.visible=pod.visible=ban.visible=true;ban.position.set(0,0,-1.6);pod.position.set(-1.35,0,-.3);pod.rotation.y=.25;stool.position.set(.35,0,.3);put(P.mayor,.35,.3,{s:.5,y:.5,f:U>.8?'flat':'shock',p:'idle',p2:'hips',k2:(U-.6)*5,look:U>1.1?(U>1.6?1:-1):0});age('my',6,.35,2.55,.3,spring(U-.12,14,8));cam(lp(.2,.1,sm(U/D)),1.6,lp(5.0,4.4,sm(U/D)),0,1.5,0);light(0,0,5)},
f_mean(q,U,D){const Z=-27,a=U>q,h=spring(U-q,14,8);put(P.sis,-.5,Z+.4,{s:a?lp(.95,.4,h):.95,ry:a?.1:.35,f:a?'shock':'shout',p:a?'gasp':'fists',p2:a?null:'point',k2:U*4,talk:!a,lean:a?0:.12});[['b',1.0,0,-.5],['e',1.75,-.8,-.5]].forEach(([k,x,z,ry],i)=>put(P[k],x+sm((U-q)*2)*.35,Z+z,{s:.85,ry:a?.9:ry,f:a?'grump':'worry',p:a?'cross':'idle'}));
 if(!a)age('s',16,-.5,2.95,Z+.4);else age('s',1,-.5,1.75,Z+.4,h,1,'#ff9a4d');say('GO AWAY!',-.35,3.5,Z+.4,.4,.95,q);cam(lp(.2,.35,sm(U/D)),2.05,Z+lp(6.6,6.0,sm(U/D)),.25,1.95,Z);light(0,Z-1,8)},
f_push(q,U,D){extras(1);str.visible=true;const z=lp(-1.6,.6,U/D),x=.1;str.position.set(x,0,z);str.rotation.z=sn(U*14)*.015;put(P.sis,x,z-.05,{s:.42,y:.7,f:'grump',p:'cross',hy:sn(U*2)*.25});sit(P.sis);put(K,x,z-1.75,{s:.85,walk:7,f:'smug',p:'plead',nod:.06});age('p1',1,x-.95,1.75,z+.1,1,.8);age('p9',9,x,2.75,z-1.75);cam(lp(1.7,1.3,sm(U/D)),2.1,z+5.0,.05,1.5,z-.6);light(0,z,7)},
f_bench(q,U,D){bench.visible=true;extras(2);baby({hy:sn(U*1.3)*.2});cam(lp(1.2,.3,sm(U/D)),lp(2.3,1.7,sm(U/D)),lp(8.6,5.2,sm(U/D)),0,1.25,0);light(0,-1,8)},
f_zero(q,U,D){bench.visible=true;baby({f:'worry',look:U>1.6?1:-1,nod:.12});age('z',0,0,1.85,0,spring(U-.1,13,7));cam(0,1.45,lp(4.3,3.5,sm(U/D)),0,1.2,0);light(0,0,4)},
f_pass(q,U,D){bench.visible=true;baby({f:'worry',hy:lp(-.6,.6,U/D),p:U>.9&&U<2.2?'wave':'idle'});age('z',0,0,1.85,0);[['teacher',-3.4,1],['c',3.6,-1],['d',-5.2,1]].forEach(([k,x,d],i)=>{const xx=x+d*U*1.75;put(P[k],xx,-1.45-i*.35,{ry:d*PI/2*.9,walk:8,f:'happy',hy:-d*.5,p:i==1?'wave':'idle'})});say('SO CUTE!',lp(-1.5,.4,U/D),3.25,-1.2,.5,1);cam(0,2.0,lp(6.4,6.0,sm(U/D)),0,1.6,0);light(0,-.6,7)},
f_sit(q,U,D){bench.visible=true;const l=Math.exp(-U*7);P.r0.visible=true;put(P.r0,.55,-.02,{s:.42,y:.36+l*.12,f:U>.5?'shock':'worry',ry:-.35,hy:-.35});sit(P.r0);put(K,-.6,-.02,{s:.72,y:.1+l*.35,f:'ask',ry:.35,hy:.3,nod:.12,talk:U>1.2});sit(K);age('z',0,.55,1.85,0);age('k',9,-.6,2.4,0);say('WHAT IS YOUR NAME?',0,3.05,.2,D*.55,.95);cam(0,1.75,lp(5.4,4.7,sm(U/D)),0,1.65,0);light(0,0,5)},
f_rose(q,U,D){bench.visible=true;const a=U>q,h=spring(U-q,14,8),s=a?lp(.42,.5,h):.42;put(P.r0,.5,-.02,{s,y:.62-.62*s,f:a?'joy':U>1.2?'worry':'happy',ry:-.15,hy:-.15,p:a?'up':'idle',talk:U>.5&&!a});sit(P.r0);put(K,-.65,-.02,{s:.72,y:.1,f:a?'joy':'happy',ry:.3,hy:.35,p:a?'wave':'idle'});sit(K);
 if(a){age('z',1,.5,2.05,0,h,1,'#ff9a4d');age('k',10,-.65,2.4,0,h,1,'#ff9a4d')}else{age('z',0,.5,1.85,0);age('k',9,-.65,2.4,0)}say('ROSE.',.55,2.6,.2,.75,.9,q-.1);cam(lp(.1,.0,sm(U/D)),1.7,lp(4.9,4.4,sm(U/D)),-.05,1.6,0);light(0,0,5)},
f_nine(q,U,D){const a=U>q,h=spring(U-q,13,7),s=a?lp(.5,.74,h):.5;gang(U,0,-1.3,a?{}:{jump:0});put(P.r0,.5,.7,{s,f:a?'joy':'shock',p:a?'up':'gasp',jump:a?abs(sn((U-q)*8))*.12:0});put(K,-.6,.75,{s:.74,ry:.2,f:'joy',p:a?'wave':'hips',talk:!a});
 if(a)age('n',10,.5,2.65,.7,h,1,'#ff9a4d');else age('n',1,.5,1.75,.7);age('k',10,-.6,2.65,.75);cam(lp(-.3,.1,sm(U/D)),2.1,lp(6.9,6.4,sm(U/D)),0,1.65,0);light(0,0,8)},
f_old(q,U,D){const a=U>q,h=spring(U-q,13,7);FR.concat('teacher','mailOld','sis').forEach((k,i)=>{const r=i%3,j=(i-r)/3;const sx=j%2?1:-1,x=sx*(1.25+(j>>1)*1.05+r*.25);put(P[k],x,-.4-r*1.0,{s:i<9?.8:.95,ry:-sx*.3,f:'joy',p:i%2?'wave':'up',jump:abs(sn(U*8+i*1.3))*.16})});
 if(!a)put(P.r0,0,.6,{s:.74,f:'joy',p:'wave'});else put(P.rOld,0,.6,{s:lp(.74,1,h),f:'joy',p:'up'});if(a)age('o',82,0,3.1,.6,h,1.1,'#ff9a4d');else age('o',10,0,2.55,.6);
 X.conf.forEach((m,i)=>{if(!a)return;m.visible=true;const v=(U-q)*1.6+i*.41;m.position.set(sn(i*7.1)*3.2,6-(v%6),-1+Math.cos(i*3.3)*2.2);m.rotation.set(U*5+i,U*3,i)});cam(0,2.2,lp(6.6,7.6,sm(U/D)),0,1.95,0);light(0,0,9)},
f_truth(q,U,D){bench.visible=true;put(P.rOld,.6,-.02,{s:.95,y:.04,f:U>1.6?'joy':'happy',ry:-.25,hy:-.25,nod:.1});sit(P.rOld);put(K,-.65,-.02,{s:.72,y:.1,f:'joy',ry:.25,hy:.3,nod:-.1});sit(K);age('t',82,.6,2.95,0);age('k',10,-.65,2.4,0);cam(lp(-.4,.1,sm(U/D)),1.9,lp(5.6,4.7,sm(U/D)),0,1.75,0);light(0,0,5)},
f_end(q,U,D){bench.visible=true;const a=U>q,h=spring(U-q,14,8),s=a?lp(.5,.56,h):.5;put(P.rOld,.95,-.02,{s:.95,y:.04,f:'joy',ry:-.35,hy:-.3,p:a?'idle':'wave',nod:.15});sit(P.rOld);put(K,-1.0,-.02,{s:.72,y:.1,f:U>q+.7?'smug':'joy',ry:.3,hy:.3});sit(K);put(P.mayor,0,1.0,{s,f:a?'joy':'worry',p:a?'up':'plead',jump:a?abs(sn((U-q)*9))*.22:0});
 if(a)age('e',7,0,2.75,1.0,h,.95,'#ff9a4d');else age('e',6,0,2.3,1.0,1,.95);age('t',83,1.05,2.95,-.1);age('k',10,-1.0,2.4,0);cam(0,2.0,lp(6.4,5.9,sm(U/D)),0,1.75,0);light(0,0,6)},
}}
