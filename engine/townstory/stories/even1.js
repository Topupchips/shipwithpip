/* LEARNING story: even and odd, counting by twos. Every stair riser shows its number, odd ones red. Adding one step at the bottom turns seven into eight. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,abs=Math.abs,{cyl}=L;
const Yl='#ffd928',Wh='#ffffff',Bl='#7fd4ff',Gr='#8dffb0',Rd='#ff6b5e',H=.45,Dd=.75,W=2.4;
L.add('gran',{skin:0xffd3ad,shirt:0x9a5be0,pants:0x4d5a3c,hair:0xeceef4,bun:1,long:1,sf:'gl'});
L.add('gpa',{skin:0x9a6543,shirt:0x4fa3a0,pants:0x5a5f74,hair:0xeceef4,sf:'gl'});{const g=grp(P.gpa.u.hd);g.position.set(0,.14,.36);box(g,.66,.2,.16,0xeceef4,0,-.02,0,.07);box(g,.54,.4,.15,0xeceef4,0,-.24,.01,.07)}
const tex={};const lab=(n)=>tex[n]??=textTex(String(n),n%2?'#e8483c':'#ffd34d',n%2?'#ffffff':'#3a2a5c',640,120,96);
function stairs(n,o={}){const g=L.G(),A=[],B=[];for(let i=1;i<=n;i++){const z=-(i-1)*Dd;box(g,W,i*H,Dd,0xf1e9dc,0,i*H/2,z,.02);A.push(plane(g,W-.04,H-.05,lab(i),0,i*H-H/2,z+Dd/2+.012));B.push(plane(g,W-.04,H-.05,lab(i+1),0,i*H-H/2,z+Dd/2+.014))}
 const pl=grp(g);box(pl,W,.22,Dd*.8,0xc98646,0,.11,Dd*.92,.02);plane(pl,W-.04,.18,lab(1),0,.11,Dd*1.32+.012);
 const zt=-(n-1)*Dd-Dd/2;
 if(o.house){box(g,4.2,n*H,3.4,0xc9b79c,0,n*H/2,zt-1.7,.04);const y=n*H;box(g,3.2,2.3,2.2,o.house,0,y+1.15,zt-2.2,.06);const r=shape(g,new T.ConeGeometry(2.35,1.3,4,1),0xc4554a,0,y+2.95,zt-2.2);r.rotation.y=PI/4;box(g,.8,1.5,.08,0x8a5432,0,y+.75,zt-1.1,.03);box(g,.75,.7,.08,0x9fdcff,1.0,y+1.35,zt-1.1,.03);box(g,.75,.7,.08,0x9fdcff,-1.0,y+1.35,zt-1.1,.03)}
 if(o.sign){const s=L.sign(o.sign,2.6,.62,o.sc||'#3487ea','#ffffff',g);s.position.set(0,n*H+1.9,zt-.3);const p=grp(g);box(p,.12,1.6,.12,0xffffff,-1.1,n*H+.8,zt-.3);box(p,.12,1.6,.12,0xffffff,1.1,n*H+.8,zt-.3)}
 g.u={A,B,pl,n,zt};return g}
const show=(g,x,z,b=0)=>{g.visible=true;g.position.set(x,0,z);g.u.A.forEach(m=>m.visible=!b);g.u.B.forEach(m=>m.visible=!!b);g.u.pl.visible=!!b};
/* world spot of step i (b: plank counts as 1) */
const spot=(g,i,b=0)=>{const p=g.position;if(b){if(i==1)return[p.x,.22,p.z+Dd*.92];i=i-1}if(i<=0)return[p.x,0,p.z+Dd*1.9];if(i>g.u.n)return[p.x,g.u.n*H,p.z+g.u.zt-.4];return[p.x,i*H,p.z-(i-1)*Dd]};
const on=(p,g,i,b,o={})=>{const[x,y,z]=spot(g,i,b);put(p,x+(o.dx||0),z,{s:.7,y,...o})};
const hop=(p,g,seq,U,t0,t1,b=0,o={})=>{const n=seq.length-1,u=Math.min(Math.max((U-t0)/(t1-t0),0),1)*n,i=Math.min(Math.floor(u),n-1),f=u-i,h=sm(Math.min(1,f*1.7)),a=spot(g,seq[i],b),c=spot(g,seq[i+1],b),air=h>0&&h<1;put(p,lp(a[0],c[0],h)+(o.dx||0),lp(a[2],c[2],h),{s:.7,y:lp(a[1],c[1],h)+Math.sin(PI*h)*.7,ry:o.ry??PI,f:o.f||'joy',p:air?'up':'idle',...(o.o||{})});return seq[i+(h>.5?1:0)]};
const st8=stairs(8),lib10=stairs(10,{sign:'LIBRARY'}),may=stairs(20,{sign:'MAYOR',sc:'#9a5be0'}),gr=stairs(7,{house:0xffdd75}),gp=stairs(15,{house:0x8fd0ff});
const cake=L.G();cyl(cake,.42,.42,.36,0xfff3df,0,.18,0);cyl(cake,.44,.44,.1,0xff7fb5,0,.4,0);cyl(cake,.04,.04,.25,0xffffff,0,.57,0);L.sph(cake,.06,0xffc629,0,.73,0);
const lunch=L.G();box(lunch,.5,.36,.3,0xe8483c,0,0,0,.05);box(lunch,.3,.08,.06,0x25222f,0,.24,0,.02);
const blk=L.G();box(blk,W,.22,Dd*.8,0xc98646,0,.11,0,.02);
const field=()=>{L.indoor();L.lawn.visible=true};
const vw=(g,U,D,o={})=>{const n=g.u.n,c=sm(U/D),cy=n*H/2,cz=g.position.z-n*Dd/2,x=g.position.x;cam(x+lp(o.x0??3.6,o.x1??3.0,c),cy+(o.y??1.6),g.position.z+lp(o.z0??(n*.75+5),o.z1??(n*.75+4.4),c),x+(o.lx||0),cy+(o.ly||0),cz,o.fov||50);light(x,cz,n*.6+5)};
const nums=(seq,k)=>seq.slice(1,k+1).map(n=>[String(n),Yl]);
L.follow('x_end');
return{
e_rule(q,U,D){field();show(st8,0,0);const at=hop(K,st8,[0,2,4,6],U,.2,D-.3);put(P.a,-1.9,2.2,{s:.7,f:'happy',p:'wave',ry:.3});if(U>1)L.board([['2',Yl],['4',Yl],['6',Yl],['8',Yl]],spring(U-1,14,9));vw(st8,U,D)},
e_count(q,U,D){field();show(st8,0,0);const seq=[0,2,4,6,8],at=hop(K,st8,seq,U,1.15,3.2);L.board(at?nums(seq,seq.indexOf(at)):[['?',Wh]],at?1:spring(U-.3,14,9));vw(st8,U,D,{x0:-3.4,x1:-2.8})},
e_lib(q,U,D){field();show(lib10,0,0);const seq=[0,2,4,6,8,10],at=hop(P.teacher,lib10,seq,U,.3,D-1.1);const fin=U>D-1.0;L.board(fin?[['10',Yl],['=',Wh],['5 JUMPS',Gr]]:(at?nums(seq,seq.indexOf(at)):[['?',Wh]]),fin?spring(U-D+1,14,9):1,fin?120:120);vw(lib10,U,D)},
e_mayor(q,U,D){field();show(may,0,0);on(P.mayor,may,10,0,{ry:.2,f:'joy',p:'hips',s:.75});lunch.visible=true;const[x,y,z]=spot(may,10);lunch.position.set(x+.55,y+.95,z+.25);on(P.b,may,4,0,{ry:PI,f:'happy',p:'up',jump:abs(sn(U*5))*.3});L.board([['20',Yl],['=',Wh],['10 JUMPS',Gr]],spring(U-.9,14,9),120);vw(may,U,D,{x0:5.5,x1:4.8,z0:13,z1:12,y:.6})},
e_gran(q,U,D){field();show(gr,0,0);on(P.gran,gr,8,0,{s:.75,f:'happy',p:'wave',ry:0});put(K,-.9,2.4,{s:.7,ry:PI-.3,f:'flat',p:'idle'});vw(gr,U,D,{x0:4.6,x1:3.6,z0:11.5,z1:10.4,y:1.8,ly:.8})},
e_odd(q,U,D){field();show(gr,0,0);const t=.9,k=sm((U-t)/.5);on(K,gr,6,0,{f:U>t+.6?'worry':'ask',ry:PI-.2,p:U>t?'plead':'idle',lean:.15*k,nod:-.3});on(P.gran,gr,8,0,{s:.75,f:'worry',p:'plead',ry:0});L.board([['6',Yl],['7',Rd],['8 ?',Wh]],spring(U-.4,14,9),130);vw(gr,U,D,{x0:3.6,x1:3.2,z0:7.5,z1:6.8,y:2.2,ly:1.6})},
e_wave(q,U,D){field();show(gr,0,-2);on(P.gran,gr,8,0,{s:.75,f:'happy',p:'wave',ry:0});['kid','a','c'].forEach((k,i)=>put(P[k],[-1.9,-2.7,1.9][i],[.2,-.6,.2][i],{s:.7,ry:PI+(i-1)*.25,f:'happy',p:'wave',hy:sn(U*3+i)*.15}));cam(lp(.3,-.2,sm(U/D)),2.4,lp(8.6,7.8,sm(U/D)),0,2.6,-3);light(0,-2,9)},
e_night(q,U,D){field();L.night(.4);L.lamp.position.set(1.5,3,3.5);L.lamp.intensity=26;show(gr,0,0);const k=sm((U-.4)/(D-1.6)),[x,y,z]=spot(gr,1,1);blk.visible=true;blk.position.set(x+lp(3.5,0,k),0,z);put(K,x+lp(3.5,0,k)+1.75,z,{s:.7,ry:-PI/2,f:'grump',p:'plead',walk:k>0&&k<1?6:0,lean:.25});vw(gr,U,D,{x0:4.6,x1:4.2,z0:8.5,z1:8,y:.2,ly:-.9})},
e_shift(q,U,D){field();show(gr,0,0,U>q?1:0);const k=U>q?spring(U-q,14,9):0;on(K,gr,0,1,{f:U>q?'joy':'ask',p:U>q?'up':'idle',ry:PI-.4,dx:-1.0});on(P.gran,gr,8,0,{s:.75,f:U>q?'shock':'happy',p:U>q?'gasp':'idle',ry:0});L.board(U>q?[['7',Rd],['+',Wh],['1',Bl],['=',Wh],['8',Gr]]:[['7',Rd],['+',Wh],['1',Bl]],U>q?1+.15*Math.exp(-(U-q)*6):spring(U-.4,14,9));X.shake=U>q?.04*Math.exp(-(U-q)*6):0;vw(gr,U,D,{x0:3.0,x1:2.6,z0:10.8,z1:10.3,y:1.8,ly:.6})},
e_climb(q,U,D){field();show(gr,0,0,1);const seq=[0,2,4,6,8],at=hop(K,gr,seq,U,.2,1.9,1);on(P.gran,gr,9,1,{s:.75,f:U>D-.6?'shock':'flat',p:'idle',ry:0,dx:.9});L.board(at?nums(seq,seq.indexOf(at)):[['?',Wh]]);vw(gr,U,D,{x0:3.8,x1:3.0,z0:10,z1:8.8,y:1.8,ly:.8})},
e_cake(q,U,D){field();show(gr,0,0,1);const[x,y,z]=spot(gr,8,1);put(K,x-.55,z,{s:.7,y,ry:PI-.5,f:'joy',p:'up'});put(P.gran,x+.45,z-.85,{s:.75,y,ry:-.4,f:'joy',p:'plead',talk:U>.3&&U<1.6});cake.visible=true;cake.position.set(x+.25,y+1.05,z-.35);cam(lp(1.6,1.0,sm(U/D)),y+2.0,z+lp(5.0,4.3,sm(U/D)),x,y+1.4,z-.4);light(x,z,5)},
e_line(q,U,D){field();show(gr,0,0,1);on(P.gran,gr,9,1,{s:.75,f:'joy',p:'wave',ry:0});cake.visible=true;const[x,y,z]=spot(gr,9,1);cake.position.set(x+.9,y+.1,z+.1);[['kid',8],['a',6],['mail',4],['b',2],['mayor',0]].forEach(([k,i],j)=>on(P[k],gr,i,1,{ry:0,f:'joy',p:j%2?'wave':'up',jump:abs(sn(U*5+j))*.25}));vw(gr,U,D,{x0:4.4,x1:3.8,z0:10.8,z1:10,y:1.8,ly:.6})},
x_end(q,U,D){field();show(gp,0,0);on(P.gpa,gp,16,0,{s:.75,f:'happy',p:'wave',ry:0});put(K,1.8,.5,{s:.7,ry:-.25,f:U>D-2?'ask':'happy',p:U>D-2?'shrug':'idle'});blk.visible=true;blk.position.set(0,0,1.75);L.board(U<D-2.4?[['15',Rd],['+',Wh],['1',Bl],['=',Wh],['16',Gr]]:[['16',Gr],['=',Wh],['? JUMPS',Yl]],U<D-2.4?spring(U-.6,14,9):1+.15*Math.exp(-(U-D+2.4)*6),110);vw(gp,U,D,{x0:5.5,x1:4.8,z0:13.5,z1:12.5,y:1.2,ly:-.4})},
}}
