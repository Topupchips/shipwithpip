/* In this town, umbrellas only work with two people under them.
   Alone, the rain falls right through. Strangers squeeze together, the mayor's solo speech is short, grandma's fits eleven.
   Juniper always walks home alone in the rain, umbrella folded; everybody else lives the other way.
   The narrator asks to walk her way. She opens her umbrella: it is big enough for the whole class.
   She carried it every day in case somebody asked. Payoff: narrator's house is the other way, so he walks back wet. */
import lib from './lib.js';
export default X=>{const L=lib(X),{S,P,K,T,box,shape,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,ab=Math.abs,{cyl,sph}=L;
L.add('jun',{skin:0xc98a5e,shirt:0xffc629,pants:0x3487ea,hair:0x2a1a14,long:1});
L.add('gran',{skin:0xf0c4a0,shirt:0x9a5be0,pants:0x5a5f74,hair:0xf2f2f6,long:1});
const J=P.jun,GR=P.gran;
const SK=[0xffd3ad,0x7a4d32,0xe8b48a,0xc98a5e,0x8a5a3c,0xffcb9c],HR=[0xd9b25a,0x1c1818,0x9a4f22,0x2a1a14,0x5a3a22,0xb5562a];
const SH=[0xe8483c,0x3487ea,0x9a5be0,0x4fc255,0xff7fb5,0xff9a4d,0x12b5a6,0x8a6a54];
const KD=[...Array(8)].map((_,i)=>L.add('uk'+i,{skin:SK[(i*5)%6],shirt:SH[(i*3)%8],stripe:0xffffff,pants:[0x2a2e40,0x4a5a8a,0x5a4a3a][i%3],hair:HR[(i*7)%6],long:i%2}));
L.follow('x_end');
const at=(g,x,y,z,s=1,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(Math.max(.02,s));g.rotation.set(0,ry,0);return g};
/* umbrellas: canopy at local y 0, handle down to y -1.05 */
const mkUmb=(c,c2,r=1.25)=>{const g=L.G();shape(g,new T.ConeGeometry(r,.6,12),c,0,.3,0);cyl(g,r*1.01,r*1.01,.08,c2,0,.02,0);sph(g,.08,c2,0,.66,0);cyl(g,.035,.035,1.1,0x3a3440,0,-.5,0);box(g,.07,.07,.22,0x3a3440,0,-1.05,.08,.02);return g};
const UM=[mkUmb(0xe8483c,0xffffff),mkUmb(0x3487ea,0xffd928),mkUmb(0x4fc255,0xffffff),mkUmb(0xff7fb5,0xffffff),mkUmb(0x25222f,0xe8483c)];
const BIG=mkUmb(0xffc629,0xe8483c,1.25);const GRU=mkUmb(0x9a5be0,0xffd928,1.25);
const fold=L.G();{shape(fold,new T.ConeGeometry(.16,1.2,10),0xffc629,0,.3,0).rotation.x=PI;cyl(fold,.03,.03,.5,0x3a3440,0,1.1,0);box(fold,.07,.07,.2,0x3a3440,0,1.35,.07,.02)}
/* rain */
const rainG=L.G(),DR=[...Array(320)].map(()=>{const m=box(rainG,.035,.55,.035,0xcfe8ff,0,0,0,0);m.castShadow=false;return m});
const rain=(cx,cz,w,d,dry=[])=>{rainG.visible=true;const h=8;DR.forEach((m,i)=>{const x=cx+(((i*.6180339)%1)-.5)*w,z=cz+(((i*.4142136+.13)%1)-.5)*d,y=h-((X.GT*9+i*.731*h)%h);m.position.set(x,y,z);m.visible=!dry.some(o=>y<o.y&&Math.hypot(x-o.x,z-o.z)<o.r)})};
const PD=[...Array(4)].map(()=>{const g=L.G();cyl(g,1,1,.02,0x8fc4ee,0,.012,0);return g});
const pud=(i,x,z,k)=>at(PD[i],x,0,z,Math.max(.02,k));
const wet=(k=.72)=>{L.night(k,0x8d9cb3)};
const pod=L.G();box(pod,1.1,1.3,.7,0x8a5432,0,.65,0,.05);box(pod,1.2,.1,.8,0x6a3a22,0,1.32,0,.02);
const speech=L.sign('BIG|SPEECH',2.0,1.0,'#ffffff','#6a3fa0',S,110);
const walk2=(a,b,x,z,ry,w,um)=>{put(a,x-.42,z,{ry,walk:w,f:'happy'});put(b,x+.42,z,{ry,walk:w,f:'happy'});at(UM[um],x,2.95,z)};
return{
u_rule(q,U,D){wet();const k=sm((U-q)*2.2),d=U>q+.35;
 put(K,-.4,0,{s:.85,f:d?'joy':'grump',p:'idle',react:q+.35});at(UM[0],0,2.65,0);
 put(P.b,lp(2.6,.45,k),-.05,{ry:-.25,walk:k<1&&U>q?7:0,f:'happy'});
 pud(0,-.3,.1,d?Math.max(0,.9-(U-q-.35)*2):.4+U*.25);
 rain(0,0,9,7,d?[{x:0,z:0,r:1.25,y:2.7}]:[]);
 const c=sm(U/D);cam(lp(.3,0,c),2.1,lp(6.2,5.4,c),0,1.8,0);light(0,0,6)},
u_strang(q,U,D){wet();const a=U>q;
 put(P.a,-.38,0,{ry:.15,f:'flat',p:'idle',tilt:.12});put(P.c,.38,0,{ry:-.15,f:a?'happy':'flat',p:'idle',tilt:-.12});at(UM[1],0,2.95,0);
 say('HI.',.5,2.3,.6,q-.2,.85,q+1.2);rain(0,0,9,7,[{x:0,z:0,r:1.25,y:2.95}]);
 const c=sm(U/D);cam(lp(-.4,0,c),2.2,lp(5.8,5.2,c),0,1.9,0);light(0,0,6)},
u_mayor(q,U,D){wet();at(pod,0,0,.6);at(speech,-1.1,3.1,-1.2).rotation.y=.15;
 put(P.mayor,0,-.1,{f:'flat',p:'point',talk:U>.4&&U<D-.4});at(UM[4],.45,3.45,-.1);
 pud(0,0,-.1,.5+U*.3);rain(0,0,10,8);
 const c=sm(U/D);cam(lp(.8,.2,c),2.4,lp(7.2,6.4,c),0,2.0,0);light(0,0,7)},
u_mayor2(q,U,D){wet();at(pod,0,0,.6);
 put(P.mayor,0,-.1,{f:U>.8?'grump':'worry',p:U>.8?'cross':'idle',nod:.1});at(UM[4],.45,3.45,-.1);
 pud(0,0,-.1,1.4+U*.4);rain(0,0,8,6);
 const c=sm(U/D);cam(0,2.5,lp(6.0,5.4,c),0,2.3,0);light(0,0,5)},
u_gran(q,U,D){wet();const g=[GR,P.a,P.b,P.c,P.d,P.mail,P.teacher,P.x1,P.x2,P.x3,K];
 g.forEach((p,i)=>{const r=i?1.1+(i%2)*.75:0,a=i*2.1;put(p,Math.cos(a)*r,sn(a)*r*.7,{s:p==K?.85:.95,ry:sn(i)*.4,f:'joy',p:i==0?'up':'idle',jump:ab(sn(X.GT*6+i))*.08})});
 at(GRU,0,3.3,0,1.85);rain(0,0,14,10,[{x:0,z:0,r:2.3,y:3.3}]);
 const c=sm(U/D);cam(lp(.6,0,c),3.4,lp(10,9,c),0,2.3,0,56);light(0,0,10)},
u_jun(q,U,D){wet(.66);const z=lp(1.5,-1.5,U/D);
 put(J,0,z,{s:.85,ry:PI,walk:5,f:'flat'});at(fold,.42,0,z+.15,.9);
 pud(0,-1.2,-.5,.7);pud(1,1.3,-2.5,.6);rain(0,0,9,9);
 cam(1.4,2.0,z-4.6,0,1.5,z,52);light(0,0,8)},
u_way(q,U,D){wet(.66);const v=U*.8;
 const v2=U*.35;walk2(P.a,P.b,-1.0-v2,-2.0,-PI/2,6,0);walk2(P.c,P.d,-1.3-v2,.4,-PI/2,6,1);
 put(J,1.3+v2,1.6,{s:.85,ry:PI/2,walk:5,f:'flat'});at(fold,1.3+v2,0,1.95,.9);
 rain(0,0,14,9);cam(0,3.2,11,0,1.5,0,54);light(0,0,10)},
u_ask(q,U,D){wet(.66);const k=sm(U*1.4);
 put(J,.55,0,{s:.85,ry:-.3,f:U>1.6?'shock':'flat',react:1.6});at(fold,1.0,0,.15,.9);
 put(K,lp(-2.6,-.55,k),.1,{s:.85,ry:.35,walk:k<1?7:0,f:'ask',p:k>=1?'plead':'idle',talk:U>1.2&&U<2.2});
 say('YOUR WAY?',-.6,2.5,.4,1.2,.8,D);rain(0,0,9,7);
 const c=sm(U/D);cam(lp(-.4,0,c),2.0,lp(5.8,5.0,c),0,1.7,0);light(0,0,6)},
u_open(q,U,D){wet(.66);const k=spring(U-q,9,6),o=U>q;
 put(J,.4,0,{s:.85,ry:-.2,f:o?'joy':'happy',p:o?'up':'idle'});put(K,-.5,.1,{s:.85,ry:.3,f:o?'shock':'happy',p:o?'gasp':'idle',react:q});
 if(o)at(BIG,.95,lp(2.6,3.4,Math.min(1,k)),0,lp(.3,2.6,Math.min(1.2,k)));else at(fold,.85,0,.15,.9);
 X.shake=o?.06*Math.exp(-(U-q)*6):0;
 rain(0,0,12,9,o&&k>.8?[{x:.95,z:0,r:3.2,y:3.3}]:[]);
 const c=sm((U-q)*1.5);cam(0,lp(2.0,3.0,c),lp(5.2,9.5,c),0,lp(1.7,2.6,c),0,54);light(0,0,9)},
u_big(q,U,D){wet(.7);
 put(J,0,-1.2,{s:.85,f:'joy',p:'up'});put(K,-.9,-.9,{s:.85,f:'joy',p:'hips'});
 KD.forEach((p,i)=>{const t=.2+i*.18,k=sm((U-t)*2),side=i%2?1:-1,x0=side*(1.2+(i>>1)*.55),z0=.2+(i>>2)*.9;put(p,lp(side*6,x0,k),z0,{s:.82,ry:k<1?-side*PI/2:PI*0+sn(i)*.3,walk:k<1?8:0,f:'joy',jump:k>=1?ab(sn(X.GT*7+i))*.1:0})});
 at(BIG,0,3.3,-.3,2.6);rain(0,0,16,10,[{x:0,z:-.3,r:3.25,y:3.3}]);
 const c=sm(U/D);cam(0,3.2,lp(10.5,9.5,c),0,2.0,0,56);light(0,0,11)},
u_every(q,U,D){wet(.7);
 put(J,.4,0,{s:.85,ry:-.15,f:'joy',p:'up'});put(K,-.6,.15,{s:.85,ry:.4,f:'happy',p:'idle',look:1});
 at(BIG,1.0,3.3,0,2.6);rain(0,0,9,7,[{x:1,z:0,r:3.25,y:3.3}]);
 const c=sm(U/D);cam(lp(.2,0,c),2.0,lp(5.6,5.0,c),0,1.85,0);light(0,0,6)},
u_walk(q,U,D){wet(.7);const v=U*.75;
 [J,K,...KD].forEach((p,i)=>{const x=(i%5-2)*.85+v,z=Math.floor(i/5)*1.0-.5;put(p,x,z,{s:.82,ry:PI/2,walk:6,f:'joy'})});
 at(BIG,v,3.3,0,2.6);rain(v,0,16,10,[{x:v,z:0,r:3.25,y:3.3}]);
 cam(v-1.5,3.0,10,v,1.6,0,56);light(v,0,11)},
x_end(q,U,D){wet(.72);
 put(K,0,0,{s:.85,f:'smug',p:'hips'});at(UM[0],.4,2.65,0);
 pud(0,0,.1,.6+U*.2);rain(0,0,9,7);
 const c=sm(U/D);cam(lp(.3,0,c),2.1,lp(5.6,5.0,c),0,1.7,0);light(0,0,6)},
}}
