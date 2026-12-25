/* In this town, doors only open for whoever knocks second. Old Nell knocks first for everybody. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
L.add('nell',{skin:0xf5c6a0,shirt:0x6fb8a8,stripe:0xffffff,pants:0x7a5a8a,hair:0xeceef4,bun:1,sf:'gl'});
L.add('unc',{skin:0xc68a5e,shirt:0xe8923a,pants:0x434a64,hair:0x2a1f1c,sf:'st'});
const N=P.nell;
/* houses: wall, hinged door, window */
const house=(col,roof)=>{const g=L.G();box(g,4.2,4.0,.3,col,0,2.0,0,.03);box(g,4.6,.45,1.0,roof,0,4.2,.2,.05);box(g,4.6,.18,.5,0xffffff,0,.09,.2,.02);
 box(g,1.5,2.7,.34,0xffffff,-.8,1.35,0,.02);box(g,1.25,2.5,.38,0x2e2433,-.8,1.25,0,.01);
 const leaf=grp(g);leaf.position.set(-1.42,0,.22);box(leaf,1.24,2.48,.1,0xd1454f,.62,1.24,0,.03);sph(leaf,.075,0xffd34d,1.08,1.25,.08);
 box(g,1.35,1.25,.34,0xffffff,1.1,2.25,0,.02);box(g,1.1,1.0,.38,0x2e2433,1.1,2.25,0,.01);const gl=box(g,1.1,1.0,.4,0x9fdcff,1.1,2.25,0,.01);
 return{g,leaf,gl}};
const H=[house(0xffe3b8,0xc0567a),house(0xbfe6ff,0x3a5ca8),house(0xffd0d8,0x4d7c4f)],NH=house(0xc9b6f0,0x6a4bb0),TH=house(0xd5dbe6,0x5a5f74);
const hs=(h,x,z,o=0,ry=0)=>{h.g.visible=true;h.g.position.set(x,0,z);h.g.rotation.y=ry;h.leaf.rotation.y=-o*1.45;h.gl.visible=true};
const street=()=>{L.indoor();L.lawn.visible=true;path.visible=true};
const path=L.G();box(path,60,.04,3.2,0xdad3c4,0,.02,1.6,.01);
/* bits */
const milk=L.G();for(const x of[0,.32,.64])cyl(milk,.12,.12,.5,0xffffff,x,.25,0);
const days=L.sign('DAY 3',1.4,.6,'#ffffff','#3a2a5c');
const thsign=L.sign('TOWN HALL',3.2,.6,'#ffffff','#3a2a5c');
const letters=[0,1,2].map(()=>{const g=L.G();box(g,.5,.34,.05,0xffffff,0,0,0,.01);box(g,.5,.05,.06,0xe8483c,0,.06,0,.005);return g});
/* knock: raise the right arm to the door and tap */
const knock=(p,U,t0,t1)=>{if(U<t0||U>t1)return;const r=U-t0;p.u.RA.rotation.set(-1.75+ab(sn(r*13))*.3,0,.12);p.u.RA.e.rotation.set(-.5,0,0)};
const open=(U,t)=>U<t?0:sm((U-t)/.45);
L.follow('k_x_end',undefined,{y:1770});
return{
k_rule(q,U,D){street();hs(H[0],0,0,open(U,2.3));
 const t=U-2.6,inn=t>0;
 put(P.a,-.75,1.05,{ry:U>2.4?lp(PI,.35,sm((U-2.4)*3)):PI,f:U>2.4?'shock':'flat',p:U>2.4?'gasp':'idle'});knock(P.a,U,.25,1.0);
 put(P.b,inn?-.8:.35,inn?lp(1.3,-.9,sm(t/.9)):1.6,{ry:inn?PI:lp(-.5,PI*.85,sm((U-.9)*4)),f:'smug',p:'idle',walk:inn&&t<.9?6:0});knock(P.b,U,1.3,2.0);
 if(inn&&t>.9)P.b.visible=false;
 cam(lp(1.6,1.0,sm(U/D)),2.2,lp(7.4,6.6,sm(U/D)),-.3,1.7,0);light(0,0,7)},
k_nobody(q,U,D){street();hs(H[1],0,0);
 put(P.c,-1.15,1.3,{ry:.35,f:'grump',p:'cross',look:1});put(P.d,0,1.6,{ry:0,f:'flat',p:'cross',look:sn(U*1.5)>0?1:-1});put(P.e,1.15,1.3,{ry:-.35,f:'grump',p:'cross',look:-1});
 cam(0,2.2,lp(6.6,6.0,sm(U/D)),0,1.9,0);light(0,0,6)},
k_uncle(q,U,D){street();hs(H[2],0,0);const u=P.unc;
 put(u,-.4,.75,{y:-.72,ry:0,f:'grump',p:'cross',nod:.15+sn(U*2)*.08});u.u.LL.rotation.x=u.u.RL.rotation.x=-1.45;
 milk.visible=true;milk.position.set(.55,0,.6);days.visible=true;days.position.set(.9,3.2,.3);
 cam(.3,2.0,lp(6.4,5.8,sm(U/D)),.2,1.8,0);light(0,0,6)},
k_mail(q,U,D){street();hs(H[0],0,0);put(P.mail,.4,1.5,{ry:-.2,f:'flat',p:'up',talk:0});
 letters.forEach((g,i)=>{const t=U-.55-i*.8;if(t<0||t>1.3)return;g.visible=true;const k=t/1.3;g.position.set(lp(.9,-.6,k),2.6+sn(k*PI)*4.2-k*1.5,lp(1.4,-2.5,k));g.rotation.set(k*9,k*5,0);g.scale.setScalar(2.2)});
 cam(1.2,3.0,8.6,0,3.0,0);light(0,0,8)},
k_nell(q,U,D){street();hs(H[0],-4.5,0);hs(H[1],0,0);hs(H[2],4.5,0);const x=lp(-6.4,4.2,U/D);
 put(N,x,1.05,{ry:PI/2,walk:5,f:'happy'});[-5.3,-.8,3.7].forEach(dx=>{if(ab(x-dx)<.5){N.u.RA.rotation.set(-1.6+ab(sn(U*13))*.3,0,.1)}});
 cam(x*.6,2.6,9.5,x*.75,1.9,0);light(x,0,9)},
k_leave(q,U,D){street();hs(H[1],0,0,open(U,1.75));const nx=lp(-.4,4.5,sm(U/1.5));
 put(N,nx,1.05,{ry:PI/2,walk:U<1.6?5:0,f:'happy'});
 put(K,-.8,1.7,{s:.72,ry:U<1.0?PI*.9:U<2.2?PI:lp(PI,0,sm((U-2.2)*3)),f:'joy',p:U>2.4?'wave':'idle'});knock(K,U,1.1,1.7);
 cam(.8,2.2,7.0,.3,1.6,0);light(0,0,7)},
k_none(q,U,D){street();hs(H[0],-4.5,0);hs(H[1],0,0);hs(H[2],4.5,0);
 [[P.a,-5.3],[P.b,-4.2],[P.c,-.8],[P.d,.3],[P.e,3.7]].forEach(([p,x],i)=>put(p,x,1.3,{ry:0,f:'worry',p:'idle',look:sn(U*1.3+i)>0?1:-1,hy:sn(U*1.3+i)*.4}));
 cam(0,2.6,lp(12,11,sm(U/D)),0,1.9,0);light(0,0,10)},
k_stuck(q,U,D){street();hs(TH,0,0);thsign.visible=true;thsign.position.set(0,3.55,.35);
 put(Y,-.8,1.05,{ry:U<1.2?PI:lp(PI,.4,sm((U-2.3)*3)),f:U>2.3?'shout':'flat',p:U>2.3?'fists':'idle'});knock(Y,U,1.3,2.2);
 cam(1.3,2.3,6.8,-.3,2.0,0);light(0,0,7)},
k_house(q,U,D){street();hs(NH,0,-2);const z=lp(5.5,3.0,U/D);
 [[K,-.9,.72],[P.a,.0,1],[P.c,.9,1]].forEach(([p,x,s])=>put(p,x,z,{s,ry:PI,walk:5.5}));
 cam(0,3.0,z+6.5,0,1.8,-1);light(0,0,9)},
k_window(q,U,D){street();hs(NH,0,0);NH.gl.visible=false;const k=Math.min(1,U/2.2);
 put(N,1.1,.55-k*.15,{y:.75+k*.15,ry:PI,lean:.85,f:'worry',p:'up'});N.u.LL.rotation.x=sn(U*7)*.5;N.u.RL.rotation.x=-sn(U*7)*.5;
 put(K,-.4,2.2,{s:.72,ry:.35,f:'shock',p:'gasp'});
 cam(.2,2.5,7.6,.4,2.0,0);light(0,0,7)},
k_never(q,U,D){street();hs(NH,0,0);put(N,-.2,1.2,{ry:.1,f:'flat',p:'shrug',nod:.15,hy:sn(U*1.2)*.15});
 cam(0,2.1,lp(4.8,4.2,sm(U/D)),-.2,2.0,0);light(0,0,5)},
k_all(q,U,D){street();hs(NH,0,0);
 const C=[P.a,P.b,P.c,P.d,P.e,P.mail,P.teacher,Y,P.x1,P.x2,P.x3];
 C.forEach((p,i)=>{const z=1.05+i*1.0,x=-.8+sn(i*2.3)*.25;put(p,x,z,{ry:PI,f:'happy'});knock(p,U,.3+i*.15,.3+i*.15+.25+(i<2?1.5:.4))});
 cam(4.5,4.2,11,-.5,1.5,3.5);light(0,4,10)},
k_open(q,U,D){street();hs(NH,0,0,open(U,1.5));
 put(N,-.75,1.05,{ry:U<1.5?PI:lp(PI,.15,sm((U-1.7)*3)),f:U>1.7?'joy':'flat',p:U>1.8?'up':'idle',react:1.7});knock(N,U,.3,1.1);
 [[K,.9,2.0,.72],[P.a,1.8,2.6,1],[P.b,-2.2,2.6,1]].forEach(([p,x,z,s])=>put(p,x,z,{s,ry:x>0?-.4:.4,f:U>1.7?'joy':'happy',p:U>1.7?'up':'idle',jump:U>1.7?ab(sn(U*8+x))*.2:0}));
 cam(0,2.3,lp(7.2,6.4,sm(U/D)),0,1.8,0);light(0,0,7)},
k_end(q,U,D){street();hs(NH,0,0,open(U,1.7));
 put(K,lp(-.8,.6,sm((U-1.0)*3)),U<1.0?1.05:1.5,{s:.72,ry:U<1.0?PI:lp(PI,-.2,sm((U-1)*3)),f:'joy',p:U>1.8?'wave':'idle'});knock(K,U,.3,.9);
 put(N,lp(1.8,-.8,sm((U-.9)*1.5)),lp(2.2,1.05,sm((U-.9)*1.5)),{ry:U<1.6?-PI*.7:PI,walk:U>.9&&U<1.6?5:0,f:'happy'});knock(N,U,1.6,1.8);
 cam(.4,2.2,6.6,0,1.6,0);light(0,0,7)},
k_x_end(q,U,D){const z=-32.5;
 put(P.teacher,.9,z,{ry:-.35,f:'grump',p:'hips',hy:sn(U*3)*.1});put(K,lp(-3.5,-.7,sm(U/1.8)),z+.6,{s:.72,ry:U<1.8?PI/2:.3,walk:U<1.8?6:0,f:'smug',p:U>2?'hips':'idle'});
 cam(0,2.3,z+7.2,0,1.45,z);light(0,z,7)},
}}
