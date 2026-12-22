/* LEARNING story: subtraction. Ten cakes on a ten frame tray (2 rows of 5); the sign counts what is gone, the board does ten take away. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,textTex,put,cam,light,say,sm,lp,sn,spring,town,school}=X,PI=Math.PI,abs=Math.abs,{sph,cyl}=L;
const Yl='#ffd928',Bl='#7fd4ff',Wh='#ffffff',Gr='#8dffb0',W=0xffffff;
const chef=(p,s=1)=>{const g=grp(p.u.hat);g.position.y=.06;cyl(g,.42,.42,.16,W,0,.08,0);cyl(g,.4,.5,.42,W,0,.36,0);sph(g,.5,W,0,.66,0,1,.55,1);g.scale.setScalar(s);return g};
L.add('baker',{skin:0xc98a5e,shirt:W,sleeve:W,pants:0xff7fb5,hair:0x3a2418,long:1,stripe:0xff7fb5});const bh=chef(P.baker);
L.add('pell',{skin:0xffcb9c,shirt:0x6a8f5a,pants:0x6b4a35,hair:0xeceef4,sf:'gl'});{const g=grp(P.pell.u.hd);g.position.set(0,.14,.36);box(g,.66,.2,.16,0xeceef4,0,-.02,0,.07)}
const ph=chef(P.pell,1.0);
/* bakery */
const shop=L.rm(0xffd6e6,0xd9a066,W,0xe8b780);
{box(shop,7.6,.14,.7,0x9a6a44,0,2.2,-3.0);for(let i=0;i<7;i++)sph(shop,.32,0xd08a3c,-3+i*1.0,2.5,-3.0,1.3,.75,.9);box(shop,1.6,1.4,.1,0x9fdcff,-3,4.2,-3.28);box(shop,1.6,1.4,.1,0x9fdcff,3,4.2,-3.28)}
const bs=L.sign('BAKERY',3.0,.8,'#ff7fb5','#ffffff');
const counter=L.G();box(counter,3.0,1.1,1.25,W,0,.55,0,.06);box(counter,3.05,.3,1.3,0xff7fb5,0,.75,.0,.04);box(counter,3.2,.1,1.4,0xd9a066,0,1.13,0,.03);
/* ten cakes on a tray */
const tray=L.G();box(tray,2.35,.06,1.1,0xeceef4,0,1.2,0,.03);
const CX=i=>(i%5-2)*.45,CZ=i=>i<5?.26:-.26,CY=1.24;
const mkCake=par=>{const g=grp(par);cyl(g,.17,.17,.2,0xff9ac0,0,.1,0);cyl(g,.175,.175,.06,W,0,.22,0);sph(g,.07,0xe8323c,0,.29,0);return g};
const plates=[...Array(10)].map((_,i)=>{const m=cyl(tray,.2,.2,.03,W,CX(i),CY,CZ(i));return m});
const cakes=[...Array(10)].map((_,i)=>{const g=mkCake(tray);g.position.set(CX(i),CY,CZ(i));return g});
const extra=[...Array(8)].map(()=>{const g=mkCake(L.G());return g.parent});
const cloth=L.G();box(cloth,2.5,.5,1.25,0xff7fb5,0,1.47,0,.2);
/* signs */
const gone=[...Array(11)].map((_,n)=>L.sign('GONE: '+n,2.0,.7,'#24503f','#ffffff'));
const homeS=L.sign('HOME: 1',1.6,.56,'#ffd928','#24503f');
const shut=L.sign('CLOSED',1.6,.55,'#ea3a30','#ffffff');
const showSign=(n,k=1,x=-1.5,y=3.3)=>{const s=gone[n];s.visible=true;s.position.set(x,y,-3.2);s.scale.setScalar(Math.max(.02,k))};
const bakery=(o={})=>{L.indoor();plates.forEach(m=>m.visible=true);shop.visible=counter.visible=tray.visible=true;if(o.night){L.night(o.night);L.lamp.position.set(o.lx||0,3.2,2.2);L.lamp.intensity=o.li||26}};
/* n = how many are gone (taken from the end of the tray), fly = [ [cakeIndex, u, tx,ty,tz] ] */
const trayN=gone_=>{cakes.forEach((g,i)=>{g.visible=i<10-gone_;g.position.set(CX(i),CY+(i<10-gone_?abs(sn(X.GT*4+i))*.0:0),CZ(i));g.scale.setScalar(1)})};
const fly=(i,u,tx,ty,tz)=>{const g=cakes[i];if(u<=0){g.visible=true;g.position.set(CX(i),CY,CZ(i));return false}const h=sm(Math.min(1,u/.35));g.visible=true;g.position.set(lp(CX(i),tx,h),lp(CY,ty,h)+sn(PI*h)*.9,lp(CZ(i),tz,h));return h>=1};
const bob=(n,U,t0)=>{for(let i=0;i<n;i++){const v=U-t0-i*.22;cakes[i].position.y=CY+(v>0&&v<.3?sn(PI*v/.3)*.25:0)}};
const VIEW=(U,D,z0=7.8,z1=7.3)=>{cam(lp(-.2,.15,sm(U/D)),2.75,lp(z0,z1,sm(U/D)),0,1.8,-.6);light(0,0,7)};
const bakerAt=(o={})=>put(P.baker,o.x??.3,o.z??-1.05,{f:'happy',p:'idle',...o});
L.follow('c_end');
return{
c_rule(q,U,D){bakery();const t=1.3,a=U>t;trayN(3);fly(6,a?99:0,1.3,1.2,.9);if(a)cakes[6].visible=false;showSign(a?4:3,a?1+.25*Math.exp(-(U-t)*7):1);bakerAt({f:a?'joy':'happy',p:a?'point':'idle',ry:a?-.15:0,react:t});put(P.e,lp(1.3,3.2,sm((U-t-.2)/1.6)),.9,{ry:a?PI/2:-.55,f:'joy',p:'plead',walk:a?9:0});if(a){extra[0].visible=true;extra[0].position.set(P.e.position.x,1.2,1.3)}cam(lp(.3,.1,sm(U/D)),2.8,lp(8.0,7.4,sm(U/D)),.1,1.8,-.6);light(0,0,8)},
c_ten(q,U,D){bakery();trayN(0);bob(10,U,.4);showSign(0);bakerAt({f:'joy',p:'hips'});L.board([['10',Yl]],spring(U-.6,14,9),170);VIEW(U,D,7.2,6.8)},
c_mail(q,U,D){bakery();trayN(0);const ts=[.5,.85,1.2];let g=0;ts.forEach((t,j)=>{const i=9-j;if(fly(i,U-t+.3,1.3,1.25+j*.24,1.3))g++});showSign(g,g?1+.2*Math.exp(-(U-ts[g-1])*7):1);bakerAt({f:'happy',p:'idle',ry:.15});put(P.mail,1.3,.9,{ry:-.5,f:U>1.3?'joy':'happy',p:'plead'});VIEW(U,D)},
c_seven(q,U,D){bakery();trayN(3);bob(7,U,.9);showSign(3);bakerAt({f:'happy',p:'idle'});put(P.mail,1.3,.9,{ry:-.5,f:'joy',p:'plead'});for(let j=0;j<3;j++){const e=extra[j];e.visible=true;e.position.set(1.3,1.25+j*.24,1.3)}L.board([['10',Yl],['-',Wh],['3',Bl],['=',Wh],['7',Gr]],spring(U-.3,14,9));VIEW(U,D)},
c_mayor(q,U,D){bakery();trayN(0);let g=0;for(let j=0;j<6;j++){const i=9-j,t=.3+j*.25;if(fly(i,U-t+.3,-1.3,2.55+j*.24,.9))g++}showSign(g,1,1.5);bakerAt({x:0,f:g>4?'shock':'happy',p:g>4?'gasp':'idle',ry:-.15});const w=g>=6?sn(U*7)*.12:0;put(P.mayor,-1.3,.9,{ry:.5,f:'joy',p:'up',tilt:w});for(let j=0;j<6;j++)cakes[9-j].position.x+=g>=6?sn(U*7)*.08*j:0;VIEW(U,D,8.0,7.6)},
c_four(q,U,D){bakery();trayN(6);bob(4,U,.9);showSign(6);bakerAt({f:'happy',p:'idle'});const m=sm(U/D);put(P.mayor,lp(-1.3,-3.2,m),.95,{ry:-PI/2,f:'joy',p:'up',walk:9,tilt:sn(U*7)*.1});for(let j=0;j<6;j++){const e=extra[j];e.visible=true;e.position.set(P.mayor.position.x+sn(U*7)*.06*j,2.55+j*.24,.95)}L.board([['10',Yl],['-',Wh],['6',Bl],['=',Wh],['4',Gr]],spring(U-.3,14,9));VIEW(U,D)},
c_early(q,U,D){bakery({night:.55,li:20});trayN(1);showSign(1,1+.3*Math.exp(-(U-.8)*6));shut.visible=true;shut.position.set(1.9,1.9,-3.2);const a=U>1.4;bakerAt({f:a?'ask':'happy',p:a?'chin':'idle',ry:a?.2:0,look:a?1:0});VIEW(U,D,6.6,6.0)},
c_nine(q,U,D){bakery({night:.55,li:20});trayN(1);showSign(1);shut.visible=true;shut.position.set(1.9,1.9,-3.2);bakerAt({f:'ask',p:'shrug'});L.board([['10',Yl],['-',Wh],['1',Bl],['=',Wh],['9',Gr]],spring(U-.3,14,9));VIEW(U,D)},
c_hide(q,U,D){bakery({night:.3,lx:-1.5,li:14});trayN(0);showSign(0);const k=sm((U-.5)/.8);put(K,lp(-2.0,-1.75,k),-.2,{s:.8,f:'worry',p:'idle',lean:-.15*k,ry:.5,nod:-.05,look:1});cam(lp(-.9,-1.1,sm(U/D)),1.7,lp(4.6,4.1,sm(U/D)),-1.5,1.3,-.3,54);light(0,0,6)},
c_baker(q,U,D){bakery({night:.3,lx:.6,li:18});trayN(0);const t=.9,h=sm((U-t)/.5);cakes[9].visible=true;cakes[9].position.set(lp(CX(9),.95,h),lp(CY,1.45,h)+sn(PI*h)*.3,lp(CZ(9),-.5,h));put(P.baker,.9,-1.2,{ry:-.35,f:U>1.3?'joy':'happy',p:'plead',talk:0});put(K,-1.05,1.0,{s:.8,f:U>t?'shock':'worry',p:U>t?'gasp':'idle',react:t,ry:.6,lean:-.15});showSign(0);cam(lp(-.6,-.2,sm(U/D)),2.5,lp(6.4,5.8,sm(U/D)),.2,1.8,-.6);light(0,0,6)},
c_pell(q,U,D){L.night(.42);L.lamp.position.set(.2,3.0,2.0);L.lamp.intensity=30;const k=sm(U/1.4);put(P.baker,lp(-2.4,-.65,k),.9,{ry:lp(PI/2,.4,k),f:'joy',p:'plead',walk:U<1.4?9:0});extra[0].visible=true;extra[0].position.set(P.baker.position.x+.12,1.2,1.35);put(P.pell,.75,.5,{ry:-.4,f:U>1.6?'joy':'flat',p:U>1.6?'wave':'idle',hy:.1});ph.visible=false;cam(lp(.5,0,sm(U/D)),2.3,lp(6.6,5.6,sm(U/D)),0,1.8,0);light(0,0,8)},
c_taught(q,U,D){L.night(.42);L.lamp.position.set(.2,3.0,2.0);L.lamp.intensity=30;const t=1.4,k=spring(U-t,15,9);ph.visible=U>t;ph.scale.setScalar(Math.max(.02,k));put(P.baker,-.6,.9,{ry:.4,f:'joy',p:'idle',nod:.05});extra[0].visible=true;extra[0].position.set(.55,1.25,1.15);put(P.pell,.7,.5,{ry:-.4,f:U>t?'joy':'happy',p:U>t?'up':'plead',react:t});cam(lp(.2,0,sm(U/D)),2.4,lp(5.4,5.0,sm(U/D)),0,2.0,.2);light(0,0,6)},
c_home(q,U,D){bakery();trayN(1);ph.visible=false;const t=1.6,a=U>t;showSign(a?0:1,a?1+.25*Math.exp(-(U-t)*7):1);homeS.visible=a;homeS.position.set(-1.5,4.15,-3.2);homeS.scale.setScalar(Math.max(.02,spring(U-t,15,9)));bakerAt({x:.4,f:a?'joy':'happy',p:a?'point':'idle',ry:-.1,react:t});put(K,-.95,1.3,{s:.8,ry:.4,f:a?'joy':'happy',p:'idle'});VIEW(U,D,6.6,6.2)},
c_end(q,U,D){bakery();trayN(0);cakes.forEach(g=>g.visible=false);plates.forEach(m=>m.visible=false);cloth.visible=true;showSign(8);bakerAt({f:'smug',p:'hips',x:.5,ry:-.1});put(K,-.9,1.35,{s:.8,ry:.35,f:U>D-1.8?'ask':'happy',p:U>D-1.8?'shrug':'idle'});L.board([['10',Yl],['-',Wh],['8',Bl],['=',Wh],['?',Gr]],spring(U-.6,14,9));VIEW(U,D,6.6,6.3)},
}}
