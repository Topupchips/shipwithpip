/* LEARNING story: fractions. Every pizza is cut fair: 2 people halves, 4 quarters, 8 eighths. More people, smaller slices, bigger table. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,put,cam,light,say,sm,lp,sn,spring,town}=X,PI=Math.PI,abs=Math.abs,{sph,cyl}=L;
const Yl='#ffd928',Bl='#7fd4ff',Wh='#ffffff',Gr='#8dffb0',Rd='#ff8a7a';
L.add('bea',{skin:0xffcb9c,shirt:0x7a5be0,pants:0x4a3a2a,hair:0xeceef4,bun:1,sf:'gl'});
/* pizzas: one pooled group per number of slices */
const PZ={};
const mk=n=>{const g=L.G(),sl=[],al=2*PI/n,pp=n==1?6:n==2?3:n==4?2:1;for(let i=0;i<n;i++){const s=grp(g),a0=i*al;shape(s,new T.CylinderGeometry(1,1,.12,48,1,false,a0,al),0xd99a4e,0,0,0);shape(s,new T.CylinderGeometry(.86,.86,.05,48,1,false,a0,al),0xffd35a,0,.08,0);for(let j=0;j<pp;j++){const m=a0+al*(j+.5)/pp,r=pp>2?(j%2?.62:.36):.52;cyl(s,.11,.11,.03,0xd2402e,Math.sin(m)*r,.12,Math.cos(m)*r)}s.userData.m=a0+al/2;sl.push(s)}g.userData.sl=sl;return g};
const pizza=(n,x,y,z,s=1,gap=0,only)=>{const g=PZ[n]??=mk(n);g.visible=true;g.position.set(x,y,z);g.scale.setScalar(s);g.userData.sl.forEach((t,i)=>{const m=t.userData.m;t.position.set(Math.sin(m)*gap,0,Math.cos(m)*gap);t.visible=only==null||i<only})};
/* table, ruler, kitchen, chairs */
const tbl=L.G();box(tbl,1,.14,1,0xb9774a,0,0,0,.03);const legs=[[-.45,-.4],[.45,-.4],[-.45,.4],[.45,.4]].map(([x,z])=>box(tbl,.06,.86,.06,0x8a5432,x,-.48,z,.02));
const table=(w=3,d=1.8,x=0,z=0)=>{tbl.visible=true;tbl.position.set(x,.92,z);tbl.scale.set(w,1,d)};
const rul=L.G();box(rul,2.2,.05,.26,0xffd34d,0,0,0,.02);for(let i=0;i<12;i++)box(rul,.03,.06,i%2?.08:.14,0x4a3a2a,-1+i*.18,.02,-.06,.005);
const kit=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);{box(kit,1.9,1.6,.1,0xffffff,-1.8,3.2,-3.25);box(kit,1.65,1.35,.14,0x24305e,-1.8,3.2,-3.25);box(kit,1.3,2.6,.12,0x9a5a34,2.2,1.3,-3.25,.03);sph(kit,.08,0xffd34d,1.7,1.3,-3.15)}
const ch=[...Array(8)].map(()=>{const g=L.G();box(g,.62,.1,.62,0xe8483c,0,.55,0,.04);box(g,.62,.8,.1,0xe8483c,0,.95,-.28,.04);for(const[x,z]of[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])box(g,.06,.55,.06,0x8a5432,x,.27,z,.01);return g});
const chairs=(xs,z=-1.25,ry=0)=>xs.forEach((x,i)=>{const g=ch[i];g.visible=true;g.position.set(x,0,z);g.rotation.y=ry});
const home=(n=.25)=>{L.indoor();kit.visible=true;L.night(n);L.lamp.position.set(0,3.6,1.2);L.lamp.intensity=22};
/* rows of people behind the table */
const row=(ks,z,s,w,o={})=>ks.forEach((k,i)=>{const x=ks.length>1?-w/2+w*i/(ks.length-1):0;put(P[k],x,z,{s,f:'happy',p:'idle',...o,...(o.each?o.each(k,i):{})})});
const view=(U,D,z0=6.6,z1=6.0,y=3.6,ly=1.2,x=0)=>{cam(lp(x-.2,x+.2,sm(U/D)),y,lp(z0,z1,sm(U/D)),x,ly,-.2);light(0,0,8)};
const N8=['kid','a','b','c','d','e','x1','x2'];
L.follow('z_end');
return{
z_rule(q,U,D){L.lawn.visible=true;table(3,1.8);const g=sm((U-.2)/.6)*.18;pizza(8,0,1.06,0,.75,g);put(P.mayor,0,-1.4,{s:.75,f:'smug',p:'point',ry:0});row(['a','b'],-1.2,.68,4.4,{f:'joy',p:'up',each:(k,i)=>({jump:abs(sn(U*6+i))*.1})});L.board([['FAIR',Gr]],spring(U-.5,14,9),160);view(U,D,6.2,6.8,3.8)},
z_mayor(q,U,D){L.lawn.visible=true;table(3,1.8);pizza(8,0,1.06,.1,.9,.06);rul.visible=true;rul.position.set(sn(U*1.6)*.2,1.2,.35);rul.rotation.y=.5+sn(U*1.2)*.2;put(P.mayor,0,-1.1,{s:.95,f:'grump',p:'chin',nod:.1});cam(lp(.4,-.2,sm(U/D)),2.9,lp(5.8,5.2,sm(U/D)),0,1.7,0);light(0,0,6)},
z_two(q,U,D){L.lawn.visible=true;table(2.4,1.6);const g=sm((U-.4)/.5)*.22;pizza(2,0,1.06,0,.8,g);row(['a','b'],-1.15,.72,2.2,{f:U>1?'joy':'happy'});const t=D*.55;if(U<t)L.board([['1/2',Yl]],spring(U-.6,14,9),170);else L.board([['1/2',Yl],['+',Wh],['1/2',Yl],['=',Wh],['1',Gr]],spring(U-t,14,9));view(U,D)},
z_four(q,U,D){L.lawn.visible=true;table(3,1.8);const c=U>D*.5,g=c?sm((U-D*.5)/.5)*.2:.2;pizza(c?4:2,0,1.06,0,.8,g);const k=sm((U-.2)/.9);row(['a','b'],-1.15,.68,1.2,{f:'happy'});['c','d'].forEach((n,i)=>put(P[n],lp(4.5,1.5,k),-.3,{s:.68,ry:U<1.1?(i?-PI/2:PI/2):(i?-.6:.6),walk:U<1.1?10:0,f:'happy'}));P.c.position.x=lp(-4.5,-1.5,k);const t=D*.62;if(U<t)L.board([['1/4',Bl]],spring(U-D*.5,14,9),170);else L.board([['4',Wh],['QUARTERS',Bl],['=',Wh],['1',Gr]],spring(U-t,14,9));view(U,D)},
z_eight(q,U,D){L.lawn.visible=true;table(3.6,1.9);const c=U>D*.45,g=c?sm((U-D*.45)/.5)*.16:.2;pizza(c?8:4,0,1.06,0,.82,g);row(N8.slice(0,6),-1.25,.6,4.2,{f:c?'joy':'ask'});put(P.x2,-2.0,.2,{s:.6,ry:.7,f:'happy'});put(P.x3,2.0,.2,{s:.6,ry:-.7,f:'happy'});const t=D*.65;if(U<t)L.board([['1/8',Rd]],spring(U-D*.45,14,9),170);else L.board([['8',Wh],['EIGHTHS',Rd],['=',Wh],['1',Gr]],spring(U-t,14,9));view(U,D,7.4,6.8,3.9)},
z_small(q,U,D){L.lawn.visible=true;table(1.6,1.2,0,.4);pizza(8,0,1.06,.5,.75,.12,1);put(K,0,-.4,{s:.95,f:U>.6?'shock':'happy',p:U>.6?'gasp':'idle',nod:.25});L.board([['1/2',Yl],['>',Wh],['1/4',Bl],['>',Wh],['1/8',Rd]],spring(U-.4,14,9),150);cam(0,2.6,lp(4.6,4.0,sm(U/D)),0,1.4,0);light(0,0,6)},
z_bea(q,U,D){home();table(1.6,1.2);chairs([0],-1.0);pizza(1,0,1.06,0,.6);put(P.bea,0,-.95,{s:.85,f:'flat',p:'idle',tilt:sn(U*1.2)*.04});L.board([['1',Gr],['WHOLE',Wh]],spring(U-D*.55,14,9),160);cam(lp(.3,0,sm(U/D)),2.7,lp(5.0,4.4,sm(U/D)),0,1.4,0);light(0,0,6)},
z_chairs(q,U,D){home();table(3.6,1.6);chairs([-1.55,-.52,.52,1.55],-1.1);pizza(1,1.2,1.06,0,.45);put(P.bea,1.0,-.7,{s:.82,f:'happy',p:'idle',ry:-.2,look:-1});cam(lp(-.4,.2,sm(U/D)),3.4,lp(6.6,6.0,sm(U/D)),0,1.1,-.4);light(0,0,8)},
z_knock(q,U,D){home();table(3.6,1.6,0,-.4);chairs([-1.55,-.52,.52,1.55],-1.5);pizza(1,1.2,1.06,-.4,.45);const a=U>.7;put(P.bea,1.5,.6,{s:.62,f:a?'shock':'flat',p:a?'gasp':'idle',ry:a?.9:0});N8.slice(0,7).forEach((k,i)=>{const k2=sm((U-.6-i*.12)/1.0);put(P[k],lp(-6-i*.8,-2.6+i*.55,k2),1.3+(i%2)*.4,{s:.55,ry:k2<1?PI/2:0,walk:k2<1?10:0,f:'joy',p:k2>=1?'wave':'idle'})});cam(0,3.0,lp(7.4,7.0,sm(U/D)),-.4,1.1,0);light(0,0,8)},
z_cut(q,U,D){home();table(3.6,1.9);const c=U>D*.45,g=c?sm((U-D*.45)/.5)*.16:0;pizza(c?8:1,0,1.06,0,.82,g);row(['kid','a','b','bea','c','d'],-1.25,.6,4.2,{f:c?'joy':'happy',each:k=>k=='bea'?{f:'joy',p:c?'up':'idle'}:{}});put(P.e,-2.0,.2,{s:.6,ry:.7,f:'happy'});put(P.x1,2.0,.2,{s:.6,ry:-.7,f:'happy'});if(U>D*.4)L.board([['8',Wh],['PEOPLE',Wh],['=',Wh],['1/8',Rd]],spring(U-D*.4,14,9),150);view(U,D,7.4,6.8,3.9)},
z_tiny(q,U,D){home(.3);table(1.6,1.2,0,.4);pizza(8,0,1.06,.5,.75,.12,1);put(P.bea,0,-.4,{s:.95,f:U>.9?'joy':'happy',p:'idle',nod:.2,tilt:sn(U*2)*.05});cam(0,2.6,lp(4.6,4.0,sm(U/D)),0,1.4,0);light(0,0,6)},
z_big(q,U,D){home(.3);table(3.6,1.9);pizza(8,0,1.06,0,.82,.16);row(['kid','a','b','bea','c','d'],-1.25,.6,4.2,{f:'joy',p:'up',each:(k,i)=>({jump:abs(sn(U*6+i))*.1})});put(P.e,-2.0,.2,{s:.6,ry:.7,f:'joy',p:'wave'});put(P.x1,2.0,.2,{s:.6,ry:-.7,f:'joy',p:'wave'});say('BEST DINNER EVER!',.4,2.7,-1.2,.3,.6);view(U,D,6.8,6.2,3.6,1.6)},
z_wide(q,U,D){home(.3);table(3.6,1.9);pizza(8,0,1.06,0,.82,.16);row(['kid','a','b','bea','c','d'],-1.25,.6,4.2,{f:'joy'});put(P.e,-2.0,.2,{s:.6,ry:.7,f:'joy'});put(P.x1,2.0,.2,{s:.6,ry:-.7,f:'joy'});L.board([['SMALL',Rd],['SLICE,',Wh],['BIG',Gr],['TABLE',Wh]],spring(U-.5,14,9),110);cam(0,lp(4.2,5.2,sm(U/D)),lp(8.4,10.4,sm(U/D)),0,1.0,-.2);light(0,0,10)},
z_end(q,U,D){L.lawn.visible=true;table(3,1.8);pizza(1,0,1.06,0,.8);row(['kid','a','b'],-1.2,.66,2.6,{f:U>D-1.9?'ask':'happy',p:U>D-1.9?'shrug':'idle'});L.board([['3',Wh],['PEOPLE',Wh],['=',Wh],['1/?',Yl]],spring(U-.6,14,9),150);view(U,D)},
}}
