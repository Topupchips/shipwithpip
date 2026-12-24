/* In this town, you can only eat dessert somebody else made you. The baker makes every cake and never got one. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
const W=0xffffff;
L.add('baker',{skin:0xc98a5e,shirt:W,sleeve:W,pants:0x5a5f74,hair:0xeceef4,sf:'st'});
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
const B=P.baker,M=P.mom;
{const h=grp(B.u.hd);h.position.y=.92;cyl(h,.36,.36,.22,W,0,.11,0);sph(h,.46,W,0,.42,0,1,.62,1)}
const at=(g,x,y,z,ry=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,0);g.scale.setScalar(Math.max(.01,s))};
/* sweets */
const CC=[0xff7fb5,0x4fa3ff,0xffc629,0x9a5be0,0x4fc255,0xff9a4d];
const cup=c=>{const g=L.G();cyl(g,.17,.12,.22,c,0,.11,0);sph(g,.2,0xfff4e0,0,.27,0,1,.8,1);sph(g,.065,0xe8483c,0,.43,0);return g};
const CU=CC.map(cup);
const pieM=()=>{const g=L.G();cyl(g,.55,.45,.18,0xd9964f,0,.09,0);cyl(g,.49,.49,.03,0x9a3048,0,.19,0);for(const a of[-.25,0,.25]){box(g,.06,.04,.9,0xe8b070,a,.21,0,.01);box(g,.9,.04,.06,0xe8b070,0,.215,a,.01)}return g};
const PIE=pieM();
const slice=()=>{const g=L.G();box(g,.5,.34,.36,0xfff0d8,0,.17,0,.03);box(g,.52,.08,.38,0xff7fb5,0,.38,0,.02);box(g,.52,.06,.38,0xff7fb5,0,.17,0,.01);sph(g,.07,0xe8483c,0,.47,0);return g};
const SL=[slice(),slice()];
const big=L.G();[[1.5,.9,0xfff0d8],[1.15,.85,0xff7fb5],[.8,.8,0xfff0d8],[.5,.7,0x4fa3ff]].reduce((y,[r,h,c])=>{cyl(big,r,r,h,c,0,y+h/2,0);cyl(big,r+.03,r+.03,.1,0xffffff,0,y+h-.02,0);return y+h},0);
 for(let i=0;i<6;i++){const a=i/6*PI*2;cyl(big,.035,.035,.3,0xffc629,Math.cos(a)*.3,3.4,sn(a)*.3);const f=sph(big,.06,0xffb020,Math.cos(a)*.3,3.6,sn(a)*.3,1,1.5,1);f.material=L.glow(0xffd060)}
const rock=L.G();sph(rock,.5,0x2b2420,0,.32,0,1.2,.65,1);sph(rock,.25,0x3a302a,.25,.55,.1);sph(rock,.2,0x1e1a17,-.3,.45,-.05);
const SM=[...Array(8)].map(()=>{const g=L.G();sph(g,.22,0x8a8a96,0,0,0);return g});
const FL=[...Array(8)].map(()=>{const g=L.G();sph(g,.16,0xffffff,0,0,0);return g});
const puff=(pl,x,y,z,U,sp=.9,h=1.6)=>pl.forEach((g,i)=>{const ph=(U*sp+i/pl.length)%1;g.visible=U*sp>i/pl.length*.5;g.position.set(x+sn(i*2.3+ph*3)*.35,y+ph*h,z);g.scale.setScalar(Math.max(.05,Math.sin(ph*PI))*1.2)});
const egg=L.G();sph(egg,.16,0xfff8ec,-.12,0,0,1,1.25,1);sph(egg,.16,0xfff8ec,.14,0,0,1,1.25,1);
const sug=L.G();box(sug,.45,.6,.3,0xf4f7ff,0,0,0,.05);{const s=L.sign('SUGAR',.42,.18,'#ffffff','#3487ea',sug,80);s.position.z=.16}
const bowl=L.G();cyl(bowl,.42,.26,.34,0x4fa3ff,0,.17,0);cyl(bowl,.38,.38,.04,0xfff4e0,0,.32,0);
const plate=L.G();cyl(plate,.34,.3,.04,0xffffff,0,0,0);
/* boxes of cookies for the mail man */
const BX=L.G();const bxs=[...Array(9)].map((_,i)=>{const g=grp(BX);box(g,.8,.42,.6,i%2?0xd9a066:0xc98a4a,0,0,0,.04);sph(g,.12,0x8a5432,.18,.24,.1,1,.4,1);sph(g,.12,0x8a5432,-.15,.24,-.08,1,.4,1);return g});
/* fence, rooms, counter */
const fence=L.G();box(fence,.12,.12,3,0xffffff,0,1.0,0,.03);box(fence,.12,.12,3,0xffffff,0,.55,0,.03);for(let i=-1;i<=1;i++)box(fence,.16,1.3,.16,0xffffff,0,.65,i*1.2,.03);
const kit=L.rm(0xcfe0ff,0xd9a066,0xffffff);
const shop=L.rm(0xffe2b8,0xc9925a,0xffffff,0xb57f4a);
const ctr=L.G();box(ctr,4.6,1.15,.9,0x8a5432,0,.58,0,.06);box(ctr,4.7,.1,1.0,0xf4f7ff,0,1.2,0,.03);
const shelf=L.G();for(const y of[1.9,3.0])box(shelf,6.5,.1,.6,0xb9774a,0,y,0,.02);const shc=[];for(let r=0;r<2;r++)for(let i=0;i<6;i++){const g=grp(shelf),c=CC[(i+r*2)%6];cyl(g,.32,.32,.4,0xfff0d8,0,.2,0);cyl(g,.33,.33,.1,c,0,.38,0);g.position.set(-2.6+i*1.04,r?3.05:1.95,0);shc.push(g)}
{const s=L.sign('BAKERY',2.4,.7,'#ff7fb5','#ffffff',shelf,100);s.position.set(0,4.1,0)}
const tbl=L.G();box(tbl,2.4,.12,1.2,0xb9774a,0,1.05,0,.03);for(const x of[-1.05,1.05])for(const z of[-.45,.45])box(tbl,.12,1.0,.12,0x8a5432,x,.5,z);
const stool=L.G();cyl(stool,.35,.35,.1,0xe8483c,0,.85,0);cyl(stool,.06,.06,.8,0x4a5068,0,.42,0);
const sit=(p,x,z,o)=>{put(p,x,z+.05,{...o,y:.22});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const bake=()=>{L.indoor();shop.visible=true;at(shelf,0,0,-2.9);at(ctr,0,0,.2)};
const home=()=>{L.indoor();kit.visible=true;at(tbl,0,0,.3)};
const pk=(U,q)=>U>q?spring(U-q,14,9):0;
L.follow('x_end');
return{
d_rule(q,U,D){const k=sm(U/D),r=ab(sn(U*PI)),x=.5+r*.55;put(P.a,0,0,{f:'shock',p:'plead',hy:.15,lean:.1});at(CU[0],x,1.85+sn(U*5)*.05,.55,0,1.3);
 put(P.b,-1.9,-1.8,{f:'happy',p:'shrug',ry:.45});put(P.d,1.9,-2.0,{f:'smug',p:'cross',ry:-.45});
 cam(lp(.2,0,k),2.2,lp(6.4,5.8,k),.2,1.8,0);light(0,0,7)},
d_swap(q,U,D){const k=sm(U/D),t=sm((U-.5)/1.1);at(fence,0,0,0);put(P.b,-1.1,.2,{f:t>.95?'joy':'happy',p:'idle',ry:.6});put(P.c,1.1,.2,{f:t>.95?'joy':'happy',p:'idle',ry:-.6});
 at(CU[1],lp(-.6,.6,t),1.4+sn(t*PI)*.9,.6,0,1.1);at(PIE,lp(.65,-.65,t),1.25+sn(t*PI)*.6,.75,0,.55);
 put(P.e,-2.6,-3.5,{f:'joy',p:'wave'});put(P.x1,2.7,-3.8,{f:'joy',p:'up'});
 cam(0,2.3,lp(6.8,6.2,k),0,1.7,0);light(0,0,7)},
d_mail(q,U,D){const k=sm(U/D),x=lp(-1.6,.4,Math.min(1,U/(D-.8)));put(P.mail,x,0,{f:U>D-1?'smug':'happy',p:'up',walk:U<D-.8?6:0,ry:U<D-.8?.6:0});
 at(BX,x,2.75,.1);bxs.forEach((g,i)=>{g.position.set(sn(U*3+i*.7)*.04*i,i*.44,0);g.rotation.y=sn(i*1.7)*.2});
 put(P.b,1.8,-1.6,{f:'shock',p:'gasp',ry:-.4});
 cam(0,3.2,lp(10.2,9.6,k),0,3.2,0);light(0,0,9)},
d_mayor(q,U,D){const t=D-1.6,a=U>t-.4,px=a?lp(.6,6,sm((U-t+.4)/1.6)):.6,hop=a?ab(sn(U*14))*.3:0;at(PIE,px,.05+hop,.6,0,.7);
 put(Y,a?lp(-.3,2.2,sm((U-t)/1.6)):-.3,0,{f:a?'shout':'joy',p:a?'plead':'idle',run:a?9:0,ry:a?1.1:.2,talk:!a&&U>.5});
 cam(a?lp(0,1.2,sm((U-t)/1.6)):0,2.2,7.2,a?lp(0,1.4,sm((U-t)/1.6)):0,1.5,0);light(0,0,8)},
d_baker(q,U,D){const k=sm(U/D);bake();put(B,0,-.9,{f:'joy',p:'wave',talk:U<D-.5});[[-1.7,1],[1.7,2],[-1.0,3],[1.0,4]].forEach(([x,i])=>at(CU[i],x,1.25,.25,0,1.2));
 cam(0,2.3,lp(7.4,6.8,k),0,2.0,-.5);light(0,0,7)},
d_never(q,U,D){const k=sm(U/D);bake();L.night(.45,0x243070);L.lamp.position.set(0,3,1.5);L.lamp.intensity=12;ctr.visible=false;
 at(tbl,0,0,.1);at(stool,0,0,-.9);sit(B,0,-.9,{f:'flat',p:'idle'});at(plate,0,1.13,-.15);
 cam(lp(.4,0,k),2.1,lp(6.2,5.6,k),0,1.6,-.3);light(0,0,6)},
d_ask(q,U,D){const k=sm(U/D),t=D-1.4;bake();put(B,.7,-.9,{f:U>t?'happy':'ask',p:'idle',ry:-.25,talk:U>t});put(K,-1.0,.9,{s:.85,f:U>t?'shock':'ask',ry:.5,talk:U<t-.2});
 if(U>t)say('TODAY.',.9,3.25,-.8,t,.85);cam(lp(-.3,0,k),2.1,lp(6.6,6.0,k),0,1.8,-.2);light(0,0,7)},
d_try(q,U,D){const k=sm(U/D);home();put(K,-.5,-.6,{s:.85,f:'worry',p:'fists',ry:.3,hy:sn(U*4)*.2});
 at(bowl,.6,1.12,.4);puff(FL,.9,1.4,.4,U,.8,1.6);cam(lp(.4,0,k),2.1,lp(6.0,5.4,k),0,1.6,0);light(0,0,6)},
d_burn(q,U,D){const k=sm(U/D),t=D-1.1;home();at(rock,0,1.11,.4,0,1);puff(SM,0,1.6,.4,U,.6,1.9);put(K,-.9,-.3,{s:.85,f:U>t?'flat':'shock',p:U>t?'idle':'gasp',ry:.35});
 if(U>t){K.u.RA.rotation.set(-1.6,0,0)}cam(lp(.3,0,k),2.0,lp(5.6,5.1,k),-.2,1.6,0);light(0,0,6)},
d_help(q,U,D){const k=sm(U/D),h=D*.45,a=sm(U/h),b=sm((U-h*.75)/(h*.7));home();put(K,0,-.5,{s:.85,f:b>.5?'joy':'happy',p:b>.9?'up':'idle'});
 put(M,lp(-3.4,-1.05,a),.6,{f:'joy',p:'idle',walk:a<1?6:0,ry:a<1?1.2:.3});at(egg,lp(-3.0,-.65,a),1.25,1.0);
 put(P.mail,lp(3.4,1.05,b),.6,{f:'joy',p:'idle',walk:b>0&&b<1?6:0,ry:b<1?-1.2:-.3});at(sug,lp(3.0,.65,b),1.4,1.0);
 cam(0,2.4,lp(8.0,7.5,k),0,1.7,0);light(0,0,7)},
d_town(q,U,D){const k=sm(U/D);at(big,0,0,-.4,U*.15);const ps=[P.a,P.b,P.c,P.d,P.e,P.teacher,Y,P.mail,M];
 ps.forEach((p,i)=>{const a=(i/ps.length)*PI*1.1+PI*.95,r=3.1;put(p,Math.cos(a)*r*-1,-.4+sn(a)*r*.45-.2,{f:'joy',p:i%2?'up':'wave',ry:Math.cos(a)*.6,jump:ab(sn(U*7+i))*.15})});put(K,0,1.7,{s:.85,f:'joy',p:'up',jump:ab(sn(U*6))*.2});
 cam(0,lp(3.4,3.8,k),lp(10.5,11.2,k),0,2.0,-.4);light(0,0,10)},
d_give(q,U,D){const k=sm(U/D),t=1.3,e=U>t;bake();put(B,0,-.9,{f:e?'joy':'shock',p:e?'idle':'gasp',hy:0,jump:e&&U>D-1.6?ab(sn(U*7))*.12:0});
 at(SL[0],.5,1.75,-.3,.3,e?Math.max(.4,1-(U-t)*.3):1);if(e)say('MMM!',.9,3.4,-.8,t+.4,.8);
 put(K,-1.9,1.0,{s:.85,f:'joy',p:'up',ry:.5});cam(lp(-.3,0,k),2.1,lp(6.4,5.8,k),0,1.8,-.3);light(0,0,7)},
d_slice(q,U,D){const k=sm(U/D),t=1.4,r=U>t?ab(sn((U-t)*PI)):0;bake();put(B,.9,-.9,{f:U>D-1.2?'joy':'happy',p:'idle',ry:-.3});
 put(K,-.4,.9,{s:.85,f:U>t?'grump':'joy',p:'plead',hy:.15});at(SL[1],-.95-r*.5,1.6+sn(U*5)*.04,1.2,-.3,1);
 cam(lp(-.2,0,k),2.0,lp(6.0,5.4,k),0,1.6,0);light(0,0,6)},
x_end(q,U,D){const k=sm(U/D),t=1.0,g=sm((U-t)/.8),bite=U>2.4?Math.max(.15,1-(U-2.4)*.5):1;bake();
 put(B,.75,-.1,{f:'joy',p:'idle',ry:-.4});put(K,-.6,.6,{s:.85,f:'joy',p:U>3?'up':'idle',ry:.4,jump:U>3?ab(sn(U*7))*.12:0});
 at(CU[3],lp(.35,-.05,g),1.3,lp(.4,1.05,g),0,1.2*bite);
 cam(0,lp(2.0,2.4,k),lp(5.8,6.6,k),0,1.35,0);light(0,0,6)},
}}
