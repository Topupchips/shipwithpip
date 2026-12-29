/* In this town, every fight must end before dinner. If it does not, your dinner floats away.
   Mom and Dad make up about socks at five fifty nine, neighbors turn their fence into a bench.
   Except one diner table set for two: old Bo eats alone, his plate floats away, twenty years of plates on the ceiling.
   His brother Jo moved away after a fight. The narrator finds Jo and sends a letter. Jo walks in at five fifty eight.
   They say sorry together, every plate comes down. Payoff: the narrator runs home and hugs his sister, just in time. */
import lib from './lib.js';
export default X=>{const L=lib(X),{S,P,K,box,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,ab=Math.abs,{cyl,sph}=L;
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
L.add('dad',{skin:0xffcb9c,shirt:0x3487ea,pants:0x2a2e40,hair:0x5a3a22,stripe:0xffffff});
L.add('sis',{skin:0xffd3ad,shirt:0xffc629,pants:0x4a5a8a,hair:0x2a1a14,long:1});
L.add('bo',{skin:0xe8b48a,shirt:0xb5562a,pants:0x4a4f64,hair:0xf2f2f6,stripe:0xffd928});{const u=P.bo.u;box(u.hd,.7,.22,.16,0xffffff,0,.02,.36,.07);for(const s of[-1,1])box(u.hd,.24,.09,.08,0xffffff,s*.2,.62,.38,.03)}
L.add('jo',{skin:0xe8b48a,shirt:0x12b5a6,pants:0x5a4a3a,hair:0xc8c8cc,stripe:0xffffff});{const u=P.jo.u;box(u.hd,.6,.18,.16,0xc8c8cc,0,.02,.36,.07);for(const s of[-1,1])box(u.hd,.26,.2,.06,0x25222f,s*.2,.38,.39,.02)}
const MO=P.mom,DA=P.dad,SI=P.sis,BO=P.bo,JO=P.jo;
L.follow('x_end');
const at=(g,x,y,z,s=1,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.scale.setScalar(Math.max(.02,s));g.rotation.set(0,ry,0);return g};
/* plates */
const FC=[0xd99a4e,0xe8483c,0xffc629,0x4fc255,0xb5562a,0xff9a4d];
const mkPlate=i=>{const g=L.G();cyl(g,.36,.3,.06,0xffffff,0,0,0);sph(g,.17,FC[i%6],-.05,.07,0,1.1,.5,1);sph(g,.07,0x4fc255,.17,.06,.08);sph(g,.07,0x4fc255,.12,.06,-.1);return g};
const PL=[...Array(34)].map((_,i)=>mkPlate(i));
/* tables and chairs */
const mkTable=(c=0xb9774a)=>{const g=L.G();box(g,2.6,.12,1.3,c,0,1.1,0,.03);for(const[a,b]of[[-1.15,-.5],[1.15,-.5],[-1.15,.5],[1.15,.5]])box(g,.12,1.1,.12,0x8a5432,a,.55,b,.01);return g};
const mkChair=(c=0x8a5432)=>{const g=L.G();box(g,.8,.1,.8,c,0,.75,0,.02);box(g,.8,1.0,.1,c,0,1.25,-.36,.02);for(const[a,b]of[[-.33,-.33],[.33,-.33],[-.33,.33],[.33,.33]])box(g,.08,.75,.08,c,a,.37,b,.01);return g};
const homeT=mkTable(),dinT=mkTable(0xe8483c),farT=mkTable(0xe8483c),ch1=mkChair(),ch2=mkChair();
/* rooms */
const home=L.rm(0xffe2b8,0xc9925a,0xffffff);
const hwin=L.G(home);box(hwin,1.6,1.5,.08,0xffffff,-2.4,3.2,-3.28,.02);box(hwin,1.4,1.3,.1,0xffb36b,-2.4,3.2,-3.26,.02);
const clock9=L.sign('5:59',1.7,.85,'#25222f','#ffd928',S,150),clock8=L.sign('5:58',1.7,.85,'#25222f','#ffd928',S,150);
const diner=L.rm(0xbfe8d8,0xffffff,0xe8483c,0xe8483c);box(diner,9,.2,14,0xbfe8d8,0,8.9,1,.02).castShadow=false;
const dsign=L.sign('DINER',2.4,.75,'#e8483c','#ffffff',diner,120);dsign.position.set(2.2,4.6,-3.25);
const ddoor=L.G();box(ddoor,1.4,2.6,.12,0x8a5432,.7,1.3,0,.03);box(ddoor,.7,.7,.13,0x9fdcff,.7,1.85,0,.02);sph(ddoor,.08,0xffd928,1.2,1.25,.1);
const dframe=L.G();box(dframe,1.7,2.85,.08,0x25222f,0,1.42,-3.29,.02);box(dframe,1.4,2.6,.09,0x18204a,0,1.3,-3.27,.02);
/* outdoor bits */
const fence=L.G();for(let i=0;i<6;i++)box(fence,.18,1.0,.1,0xffffff,-5.4+i*.55,.5,0,.02);box(fence,3.2,.12,.08,0xffffff,-4.0,.7,.02,.01);
const bench=L.G();box(bench,2.6,.12,.7,0xffffff,0,.6,0,.03);for(let i=0;i<5;i++)box(bench,.18,.9,.08,0xffffff,-1.0+i*.5,1.05,-.32,.02);for(const a of[-1.1,1.1])box(bench,.14,.6,.6,0xffffff,a,.3,0,.02);
const mbox=L.G();box(mbox,.12,1.2,.12,0x8a5432,0,.6,0,.01);box(mbox,.6,.5,.9,0x3487ea,0,1.4,0,.08);box(mbox,.08,.35,.08,0xe8483c,.34,1.65,.2,.01);
const letter=L.G();box(letter,.6,.4,.04,0xffffff,0,0,0,.02);sph(letter,.07,0xe8483c,0,0,.03,1,1,.4);
const sock=L.G();box(sock,.22,.5,.2,0xe8483c,0,.25,0,.06);box(sock,.22,.2,.38,0xe8483c,0,0,.1,.06);box(sock,.24,.1,.22,0xffffff,0,.52,0,.03);
const photo=L.sign('BO + JO',1.0,.7,'#ffe2b8','#25222f',S,110);
/* helpers */
const homeSet=()=>{L.indoor();home.visible=true;at(homeT,0,0,-.6);at(clock9,1.6,4.2,-3.25)};
const dinerSet=()=>{L.indoor();diner.visible=true;at(dframe,-2.2,0,0);at(dinT,0,0,-.4);at(ch1,-1.75,0,-.4,1,PI/2);at(ch2,1.75,0,-.4,1,-PI/2)};
const ceil=(n,k=1)=>{for(let i=0;i<n;i++){const r=Math.floor(i/6),c=i%6;const g=at(PL[i],-3.2+c*1.28+(r%2)*.4,8.72,-2.8+r*1.15,k);g.rotation.x=PI}};
return{
f_rule(q,U,D){homeSet();const t=2.0,h=U<t?1.55+U*.35:lp(1.55+t*.35,1.2,sm((U-t)*3));
 put(K,-1.2,.2,{s:.82,ry:.6,f:U>t?'joy':'grump',p:U>t?'wave':'fists'});put(SI,1.2,.2,{s:.86,ry:-.6,f:U>t?'joy':'shout',p:U>t?'wave':'point',talk:U<t-.2});
 at(PL[0],0,h,-.4).rotation.z=U<t?sn(U*5)*.1:0;
 say('SORRY!',-1.2,3.0,.2,t-.1,.8);
 const c=sm(U/D);cam(0,2.4,lp(6.8,6.1,c),0,1.8,-.6);light(0,-1,7)},
f_float(q,U,D){homeSet();const h=sm((U-.3)/(D-.6));
 put(DA,0,-1.6,{f:U>1.2?'shock':'grump',p:U>1.2?'up':'cross',react:1.2});
 at(PL[1],.1,lp(1.2,4.6,h),lp(-.4,-.9,h)).rotation.z=sn(U*4)*.15;
 const c=sm(U/D);cam(0,2.3,lp(6.4,5.8,c),0,lp(1.9,2.8,c),-.8);light(0,-1,7)},
f_socks(q,U,D){homeSet();const t=1.9,m=sm((U-t)*3);
 put(MO,lp(-1.5,-.6,m),.1,{ry:.6,f:U>t?'joy':'grump',p:U>t?'plead':'cross'});put(DA,lp(1.5,.6,m),.1,{ry:-.6,f:U>t?'joy':'grump',p:U>t?'plead':'hips'});
 at(sock,0,1.17,-.5,1,.4);at(clock9,0,4.1,-3.25,1.25);
 const c=sm(U/D);cam(0,2.5,lp(7.0,6.3,c),0,2.3,-.6);light(0,-1,7)},
f_bench(q,U,D){extras(2);const t=1.9,k=spring(U-t,13,8);
 at(fence,0,0,-1.6);
 if(U<t){put(P.a,-1.0,-.2,{ry:.6,f:'grump',p:'point',talk:1});put(P.d,1.0,-.2,{ry:-.6,f:'shout',p:'fists'});at(fence,2.6,0,-.4,1)}
 else{at(bench,0,0,-.9,Math.max(.02,k));put(P.a,-1.15,.3,{ry:.3,f:'joy',p:'wave'});put(P.d,1.15,.3,{ry:-.3,f:'smug',p:'hips'})}
 const c=sm(U/D);cam(lp(.3,0,c),2.3,lp(7.6,7.0,c),0,1.5,-.6);light(0,0,7)},
f_diner(q,U,D){dinerSet();
 at(PL[2],-.7,1.2,-.4);at(PL[3],.7,1.2,-.4);
 at(farT,3.0,0,-2.2,.8);at(PL[4],2.7,.93,-2.2,.8);put(P.c,2.4,-2.9,{s:.85,f:'happy',p:'idle',ry:.3});
 const c=sm(U/D);cam(lp(-.6,0,c),2.6,lp(7.4,6.4,c),0,1.4,-.6);light(0,-1,8)},
f_bo(q,U,D){dinerSet();const t=.9,h=sm((U-t)/(D-t-.2));
 put(BO,1.1,-1.1,{ry:-.3,f:U>t+.5?'worry':'happy',p:U>t+.5?'up':'idle',react:t+.5});
 at(PL[2],-.7,1.2,-.4);at(PL[3],lp(.7,.9,h),lp(1.2,4.8,h),lp(-.4,-.9,h)).rotation.z=sn(U*4)*.12;
 const c=sm(U/D);cam(lp(.5,.4,c),2.5,lp(6.8,6.2,c),.5,lp(1.9,2.6,c),-.6);light(0,-1,7)},
f_years(q,U,D){dinerSet();ceil(30,1);at(PL[2],-.7,1.2,-.4);
 put(BO,.4,.6,{ry:-.2,f:'worry',p:'chin',tilt:.2});
 const c=sm(U/D);cam(lp(0,.2,c),1.5,lp(7.6,7.2,c),.2,lp(2.4,4.6,c),-1.2,64);light(0,-1,10)},
f_ask(q,U,D){dinerSet();ceil(30,1);at(PL[2],-.7,1.2,-.4);
 put(BO,1.0,-.9,{ry:-.4,f:'happy',p:'idle'});put(K,-.6,.8,{s:.82,ry:.2,f:'ask',p:'point',talk:U<D-.5});
 const c=sm(U/D);cam(lp(.2,.1,c),2.3,lp(7.0,6.5,c),.2,1.6,-.6);light(0,-1,7)},
f_bro(q,U,D){dinerSet();ceil(30,1);const k=spring(U-.3,12,8);
 put(BO,.3,.2,{f:U>2?'worry':'happy',p:'plead',nod:.1});at(photo,.3,1.45,.75,Math.max(.02,k));
 const c=sm(U/D);cam(lp(.3,.3,c),2.1,lp(5.6,4.9,c),.3,1.8,0);light(0,0,6)},
f_letter(q,U,D){extras(2);const t=1.6,h=sm((U-t)*2.5);
 at(mbox,1.0,0,-.4);put(K,-.4,.2,{s:.82,ry:.5,f:'happy',p:U<t?'plead':'idle'});
 at(letter,lp(-.1,.95,h),lp(1.15,1.45,h),lp(.4,0,h),lp(1,.4,sm((U-t-.4)*3)),.3);
 put(P.mail,2.6,-1.2,{ry:-.5,f:'joy',p:'wave'});
 const c=sm(U/D);cam(lp(.5,.3,c),1.9,lp(5.8,5.2,c),.4,1.4,-.2);light(0,0,6)},
f_door(q,U,D){dinerSet();ceil(30,1);L.dim(.55);L.lamp.position.set(0,3.4,1);L.lamp.intensity=9;
 const t=1.4,o=sm((U-t)*2);at(ddoor,-2.9,0,-3.2).rotation.y=-o*1.5;at(clock8,1.6,6.2,-3.25,1.1);
 if(U>t)put(JO,-2.2,lp(-3.1,-1.9,o),{f:'worry',p:'idle',walk:U<t+.6?4:0});
 put(BO,1.2,-1.1,{ry:-.9,f:U>t+.5?'shock':'happy',p:U>t+.5?'gasp':'idle',react:t+.5});
 const c=sm(U/D);cam(lp(-.3,-.4,c),2.5,lp(8.6,8.0,c),-.5,1.8,-1.4,56);light(0,-1,9)},
f_sorry(q,U,D){dinerSet();ceil(30,1);
 put(BO,.75,-.2,{ry:-.7,f:'joy',p:'plead',lean:.1});put(JO,-.75,-.2,{ry:.7,f:'joy',p:'plead',lean:.1});
 say('SORRY!',.85,3.3,-.2,.5,.7);say('SORRY!',-.85,3.3,-.2,.5,.7);
 const c=sm(U/D);cam(0,2.3,lp(6.4,5.8,c),0,2.0,-.2);light(0,0,6)},
f_plates(q,U,D){dinerSet();
 for(let i=0;i<30;i++){const d=.2+i*.06,f=Math.min(1,Math.max(0,(U-d)/.55)),e=f*f,r=Math.floor(i/10),c=i%10;
  const g=at(PL[i],-1.1+r*1.1+sn(i)*.05,lp(8.72,1.2+c*.07,e),-.4+sn(i*2)*.05);g.rotation.x=f<1?PI*(1-e):0}
 put(BO,1.75,-1.2,{ry:-.5,f:'joy',p:'up',jump:ab(sn(U*7))*.08});put(JO,-1.75,-1.2,{ry:.5,f:'joy',p:'up',jump:ab(sn(U*7+1))*.08});
 put(K,2.3,1.2,{s:.82,ry:-.5,f:'joy',p:'up'});
 const c=sm(U/D);cam(lp(.3,0,c),2.9,lp(9.0,8.4,c),.2,lp(3.0,1.8,c),-.6,58);light(0,-1,9)},
x_end(q,U,D){homeSet();const t=1.6,m=sm((U-t)*3);
 put(K,lp(-1.3,-.5,m),.4,{s:.82,ry:.6,f:'joy',p:U>t?'plead':'idle',run:U<t?6:0});put(SI,.55,.3,{s:.86,ry:-.6,f:U>t+.3?'joy':'shock',p:U>t?'plead':'idle'});
 at(PL[5],-.6,lp(2.6,1.2,sm((U-t-.4)*3)),-.5);at(PL[6],.6,lp(2.6,1.2,sm((U-t-.6)*3)),-.5);
 at(clock9,0,4.4,-3.25,1.25);
 const c=sm(U/D);cam(0,2.6,lp(7.0,6.4,c),0,2.2,-.6);light(0,-1,7)},
}}
