/* LEARNING story: multiplication as rows. Turn three rows of four and you get four rows of three, still twelve. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,textTex,put,cam,light,say,sm,lp,sn,spring,town,school}=X,PI=Math.PI,abs=Math.abs,{sph,cyl}=L;
const W=0xeceef4,Yl='#ffd928',Bl='#7fd4ff',Wh='#ffffff',Gr='#8dffb0',Rd='#ff6b5e';
L.add('gma',{skin:0xe5aa7c,shirt:0x9a5be0,pants:0x5a5f74,hair:W,bun:1,sf:'gl'});
L.add('r1',{skin:0x9a6543,shirt:0x2fb58a,pants:0x5b3f80,hair:0x2a1f1c});L.add('r2',{skin:0xffdbb8,shirt:0xff9a4d,pants:0x3b5ba8,hair:0xc9552f,long:1});
const FAM=['kid','a','b','c','d','e','x1','x2','x3','mail','teacher','r1'],BAND=['a','b','c','d','e','x1','x2','x3','r1','r2'];
/* world: grass, a river across the middle, grandma's house on the near bank */
const land=L.G();box(land,240,1,120,0x86d860,0,-.5,0,0);
const riv=L.G();box(riv,240,.2,4.2,0x3fa4f2,0,-.02,-3,0);const rip=[...Array(14)].map((_,i)=>box(riv,1+i%3*.5,.04,.1,0x9fdcff,sn(i*2.3)*6,.1,-1.4-(i%4)*1.0,.02));
const old=L.G();for(const x of[-2.2,2.2])for(const z of[-4.6,-1.4])cyl(old,.16,.16,.7,0x8a5432,x,.25,z);box(old,.9,.12,.9,0x8a5432,-1.6,.1,-2.6,.03).rotation.z=.4;
const br=L.G();for(let i=0;i<8;i++)box(br,2.9,.16,.56,i%2?0xc98646:0xd9974f,0,.24,-5.1+i*.6,.03);for(const s of[-1,1]){box(br,.12,.7,4.8,0x8a5432,s*1.5,.6,-3,.03);for(let i=0;i<5;i++)box(br,.14,.75,.14,0x6b4020,s*1.5,.4,-5.2+i*1.1,.02)}
const brS=L.sign('3 WIDE',1.3,.5,'#ffc629','#25222f',br,120);brS.position.set(0,1.0,-.45);
const house=L.G();box(house,2.6,2.3,2.2,0xffdd75,0,1.15,0,.06);{const r=shape(house,new T.ConeGeometry(2.2,1.4,4,1),0xc4554a,0,3.0,0);r.rotation.y=PI/4}box(house,.7,1.3,.1,0x8a5432,0,.65,1.11,.03);
const cake=L.G();cyl(cake,.36,.36,.3,0xfff3df,0,.15,0);cyl(cake,.37,.37,.08,0xff7fb5,0,.31,0);const cand=[-.15,0,.15].map(x=>{const c=cyl(cake,.03,.03,.3,0x7fd4ff,x,.5,0);const fl=sph(cake,.05,0,x,.7,0,1,1.5,1);fl.material=L.glow(0xffc629);return[c,fl]});
const world=()=>{town.visible=school.visible=false;land.visible=true;rip.forEach((m,i)=>m.position.x=sn(i*2.3)*6+sn(X.GT*.9+i)*.3)};
const river=()=>{riv.visible=true};
/* people in a grid: R rows of C, front row at z0, gap g */
const pos=(i,R,C,x0,z0,g=.95)=>[x0+(i%C-(C-1)/2)*g,z0-Math.floor(i/C)*g];
const hopK=(U,t)=>U>t&&U<t+.45?sn(PI*(U-t)/.45)*.55:0;
const grid=(ks,R,C,x0,z0,o={},beats=null,U=0)=>ks.forEach((k,i)=>{const[x,z]=pos(i,R,C,x0,z0,o.g);const r=Math.floor(i/C),t=beats?beats[r]:1e9;put(P[k],x,z,{s:.62,y:(o.y||0)+hopK(U,t),f:U>t?'joy':(o.f||'happy'),p:U>t?'up':(o.p||'idle'),walk:o.walk||0,ry:o.ry||0})});
const hats=ks=>ks.forEach((k,i)=>L.stack(P[k].u.hat,1,{o:i*2}));
const cakeAt=(x,y,z,k=1)=>{cake.visible=true;cake.position.set(x,y,z);cand.forEach(([c,f])=>{c.scale.y=k;c.position.y=.32+.15*k;f.position.y=.34+.3*k})};
const gmaAt=(x,z,o={})=>{put(P.gma,x,z,{s:.72,ry:-.25,...o});P.gma.u.RA.rotation.set(-1.1,0,0);P.gma.u.LA.rotation.set(-1.1,0,0);P.gma.u.RA.e.rotation.set(0,0,0);P.gma.u.LA.e.rotation.set(0,0,0);cakeAt(x+.05,.55,z+.6,o.ck??1)};
const view=(U,D,y=5.2,z0=9.2,z1=8.4,lz=-1.4)=>{cam(lp(-.3,.2,sm(U/D)),y,lp(z0,z1,sm(U/D)),0,.6,lz);light(0,-1,8)};
L.follow('r_end');
return{
r_rule(q,U,D){world();const z=lp(-3.2,.8,U/D);grid(FAM,3,4,0,z,{walk:9});L.board([['3',Yl],['rows of',Wh],['4',Bl]],spring(U-.2,14,9),120);view(U,D,4.8,9,8.2,-1)},
r_count(q,U,D){world();const e=D-.86,b=[e-.95,e-.5,e-.1];grid(FAM,3,4,0,.6,{},b,U);L.board(U>b[2]?[['3',Yl],['×',Wh],['4',Bl],['=',Wh],['12',Gr]]:U>b[1]?[['4',Bl],['+',Wh],['4',Bl],['=',Wh],['8',Wh]]:U>b[0]?[['4',Bl]]:[['3',Yl],['×',Wh],['4',Bl],['= ?',Wh]],1,130);view(U,D,4.6,8.6,8.0,-1)},
r_two(q,U,D){world();const e=D-.86,b=[e-.55,e-.1];grid(BAND,2,5,0,.4,{},b,U);hats(BAND);L.board(U>b[1]?[['2',Yl],['×',Wh],['5',Bl],['=',Wh],['10',Gr]]:U>b[0]?[['5',Bl]]:[['2',Yl],['×',Wh],['5',Bl],['= ?',Wh]],spring(U-.3,14,9),130);view(U,D,4.2,8.8,8.0,-.6)},
r_sun(q,U,D){world();house.visible=true;house.position.set(4.6,0,-3.4);house.rotation.y=-.4;const gx=lp(-3.4,.2,U/D);grid(FAM,3,4,gx,-.2,{walk:9,ry:.75});cam(gx+.4,4.6,lp(10.2,9.6,sm(U/D)),gx+.6,.8,-1.4);light(0,-1,9)},
r_gone(q,U,D){world();river();old.visible=true;house.visible=true;house.position.set(3.4,0,2.6);house.rotation.y=-.5;grid(FAM,3,4,0,-5.6,{f:U>.6?'shock':'happy',p:U>.6?'gasp':'idle'});view(U,D,5.6,9.4,8.6,-3.4)},
r_wide(q,U,D){world();river();br.visible=true;const k=spring(U-.3,15,9);br.scale.set(Math.max(.01,k),1,1);house.visible=true;house.position.set(3.4,0,2.6);house.rotation.y=-.5;grid(FAM,3,4,0,-5.6,{f:'ask'});view(U,D,5.6,9.0,8.4,-3.4)},
r_stuck(q,U,D){world();river();br.visible=true;house.visible=true;house.position.set(3.4,0,2.6);house.rotation.y=-.5;const p=abs(sn(U*2.6))*.35;grid(FAM,3,4,0,-5.6+p,{f:'worry',p:'shrug'});L.board([['4',Rd],['wide',Wh],['>',Wh],['3',Yl]],spring(U-.4,14,9),120);view(U,D,5.2,8.2,7.6,-3.6)},
r_cake(q,U,D){world();river();br.visible=true;house.visible=true;house.position.set(1.6,0,-.6);house.rotation.y=0;gmaAt(-.4,1.6,{f:'worry',ry:.1,ck:lp(1,.35,U/D)});grid(FAM,3,4,0,-5.6,{f:'worry'});cam(lp(-.6,-.3,sm(U/D)),2.4,lp(6.6,5.6,sm(U/D)),-.3,1.5,-.6);light(0,0,8)},
r_turn(q,U,D){world();river();br.visible=true;house.visible=true;house.position.set(3.4,0,2.6);house.rotation.y=-.5;const k=sm((U-.4)/1.4);FAM.forEach((kk,i)=>{const[a,b]=pos(i,3,4,0,-5.6),[c,d]=pos(i,4,3,0,-5.6);put(P[kk],lp(a,c,k),lp(b,d,k),{s:.62,f:k>=1?'joy':'happy',walk:k>0&&k<1?10:0,ry:k>0&&k<1?sn(PI*k)*1.2:0})});L.board(k<1?[['3',Yl],['×',Wh],['4',Bl]]:[['4',Yl],['×',Wh],['3',Bl]],k<1?1:1+.15*Math.exp(-(U-1.8)*6),130);view(U,D,5.6,9.0,8.4,-3.4)},
r_same(q,U,D){world();river();br.visible=true;house.visible=true;house.position.set(3.4,0,2.6);house.rotation.y=-.5;const e=D-.86,b=[e-1.75,e-1.2,e-.65,e-.1];grid(FAM,4,3,0,-5.4,{},b,U);L.board(U>b[3]?[['4',Yl],['×',Wh],['3',Bl],['=',Wh],['12',Gr]]:U>b[2]?[['3',Bl],['+',Wh],['3',Bl],['+',Wh],['3',Bl],['=',Wh],['9',Wh]]:U>b[1]?[['3',Bl],['+',Wh],['3',Bl],['=',Wh],['6',Wh]]:U>b[0]?[['3',Bl]]:[['4',Yl],['×',Wh],['3',Bl],['= ?',Wh]],1,120);view(U,D,5.6,8.8,8.2,-3.6)},
r_cross(q,U,D){world();river();br.visible=true;house.visible=true;house.position.set(-3.6,0,2.4);house.rotation.y=.5;const z=lp(-5.4,-.2,Math.min(1,U/(D*.85)));FAM.forEach((kk,i)=>{const[x,zz]=pos(i,4,3,0,z);const on=zz<-.8&&zz>-5.2;put(P[kk],x,zz,{s:.62,y:on?.32:0,walk:U<D*.85?9:0,f:'joy'})});put(P.gma,-1.9,.9,{s:.85,f:'joy',ry:.35,p:'point'});cam(lp(.7,.4,sm(U/D)),5.4,lp(9.6,8.8,sm(U/D)),0,.6,-2.2);light(0,-1,9)},
r_hug(q,U,D){world();river();br.visible=true;house.visible=true;house.position.set(2.8,0,-.2);house.rotation.y=0;put(P.gma,-.45,1.4,{s:.95,ry:.8,f:'joy',p:'plead'});put(K,.5,1.5,{s:.75,ry:-.8,f:'joy',p:'plead'});cam(lp(-.3,.1,sm(U/D)),2.2,lp(6.4,5.4,sm(U/D)),0,1.4,-.4);light(0,0,8)},
r_end(q,U,D){world();house.visible=true;house.position.set(0,0,-4.6);house.rotation.y=0;const sp=[[-1.9,-1.6],[-.8,-2],[.5,-1.7],[1.7,-2.1],[-1.4,-.6],[0,-.9],[1.2,-.5],[-2.2,.4],[-.6,.3],[.7,.5],[2.0,.2],[1.6,-1.2]];FAM.forEach((k,i)=>put(P[k],sp[i][0],sp[i][1],{s:.62,f:'ask',p:i%3?'idle':'shrug',ry:-sp[i][0]*.08}));L.board([['?',Gr],['×',Wh],['2',Bl],['=',Wh],['12',Yl]],spring(U-.6,14,9),130);view(U,D,4.4,8.2,7.8,-1)},
}}
