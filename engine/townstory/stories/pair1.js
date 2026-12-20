/* LEARNING story: odd and even. Everybody must hold hands in pairs; odd numbers leave one over. 7 + 5 = 12 is even. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,put,cam,light,sm,lp,sn,spring,town,school}=X,PI=Math.PI,abs=Math.abs,{sph,cyl}=L;
const Yl='#ffd928',Bl='#7fd4ff',Wh='#ffffff',Gr='#8dffb0',Rd='#ff8a7a';
L.add('leo',{skin:0x9a6543,shirt:0x3487ea,pants:0x4a3a2a,hair:0x2a1f1c});
L.add('mia',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b3f80,hair:0xc9552f,long:1});
const HN=[...Array(8)].map(()=>{const g=L.G();sph(g,.12,0xffffff,0,0,0);return g});let hi=0;
const hand=(x,y,z,s=1)=>{const g=HN[hi++%8];g.visible=true;g.position.set(x,y,z);g.scale.setScalar(s)};
const post=L.G();cyl(post,.09,.11,3.4,0x4a5068,0,1.7,0);box(post,.7,.18,.32,0x4a5068,.25,3.4,0,.05);sph(post,.2,0xfff1a6,.5,3.25,0);
const or=L.onreset;L.onreset=()=>{or&&or();hi=0};
/* pair: two people side by side, holding hands between them */
const pair=(a,b,x,z,s=.7,o={})=>{const d=.62*s;put(P[a],x-d,z,{s,f:'happy',p:'idle',...o});put(P[b],x+d,z,{s,f:'happy',p:'idle',...o,ry:-(o.ry||0)});hand(x,.95*s+(o.y||0),z+.15*s,s)};
const solo=(k,x,z,s=.7,o={})=>put(P[k],x,z,{s,f:'flat',p:'idle',...o});
const view=(U,D,z0=9.4,z1=8.8,y=2.2,ly=1.3)=>{cam(lp(-.2,.2,sm(U/D)),y,lp(z0,z1,sm(U/D)),0,ly,0);light(0,0,9)};
L.follow('h_end');
return{
h_rule(q,U,D){const j=i=>({jump:abs(sn(U*7+i))*.12});pair('a','b',-1.5,0,.55,{f:'joy',...j(0)});pair('c','d',0,-.5,.55,{f:'joy',...j(1)});pair('teacher','x1',1.5,0,.55,{f:'joy',...j(2)});view(U,D,8.6,9.2)},
h_mayor(q,U,D){pair('mayor','mail',0,0,1,{});put(P.mayor,-.62,0,{s:1,f:'grump',p:'idle',ry:.15});put(P.mail,.62,0,{s:1,f:'joy',p:'idle',ry:-.15,jump:abs(sn(U*6))*.08});cam(0,2.0,lp(6.0,5.2,sm(U/D)),0,1.5,0);light(0,0,6)},
h_four(q,U,D){pair('a','b',-1.0,0,.7);pair('c','d',1.0,0,.7);const t=D*.6;if(U<t)L.board([['4',Yl],['=',Wh],['2',Bl],['+',Wh],['2',Bl]],spring(U-.3,14,9));else L.board([['4',Yl],['IS',Wh],['EVEN',Gr]],spring(U-t,14,9));view(U,D)},
h_five(q,U,D){pair('a','b',-1.4,0,.62);pair('c','d',0,0,.62);const k=sm((U-.3)/.8);solo('e',lp(5,1.45,k),0,.62,{walk:U<1.1?10:0,ry:U<1.1?-PI/2:0,f:U>D*.6?'worry':'happy',p:U>D*.6?'shrug':'idle'});L.board([['5',Yl],['=',Wh],['2',Bl],['+',Wh],['2',Bl],['+',Wh],['1',Rd]],spring(U-.6,14,9));view(U,D)},
h_odd(q,U,D){solo('e',0,0,1,{f:'worry',p:'shrug',look:sn(U*1.5)>0?1:-1});pair('a','b',-1.7,-6,.7,{f:'joy'});pair('c','d',1.7,-6,.7,{f:'joy'});L.board([['5',Yl],['IS',Wh],['ODD',Rd]],spring(U-.2,14,9));cam(0,2.0,lp(6.4,5.6,sm(U/D)),0,1.45,0);light(0,-2,8)},
h_leo(q,U,D){pair('kid','a',-1.5,0,.5,{f:'joy'});pair('b','c',-.4,0,.5);pair('d','x2',.7,0,.5);solo('leo',1.65,0,.5,{f:'flat',p:'shrug'});L.board([['7',Yl],['=',Wh],['2',Bl],['+',Wh],['2',Bl],['+',Wh],['2',Bl],['+',Wh],['1',Rd]],spring(U-.4,14,9),112);view(U,D,9.2,8.8)},
h_lamp(q,U,D){post.visible=true;post.position.set(.55,0,0);const a=U>D*.45;put(P.leo,-.1,0,{s:1,f:a?'flat':'happy',p:'idle',ry:.35});hand(.43,.98,.12,1);cam(lp(.3,.1,sm(U/D)),2.0,lp(5.8,5.0,sm(U/D)),.1,1.6,0);light(0,0,6)},
h_mia(q,U,D){post.visible=true;post.position.set(-.6,0,-.2);put(P.leo,-1.25,0,{s:.85,f:U>1.6?'ask':'flat',p:'idle',ry:U>1.6?.6:.2,look:U>1.6?1:0});hand(-.72,.83,-.05,.85);const k=sm(U/(D-.3));put(P.mia,lp(5,1.0,k),lp(-3,0,k),{s:.85,f:'happy',p:'idle',walk:k<1?9:0,ry:-PI/2-.5*(1-k)});cam(.4,2.1,lp(7.6,7.0,sm(U/D)),.4,1.4,-.5);light(0,0,8)},
h_her(q,U,D){town.visible=false;L.lawn.visible=true;pair('x1','x3',-1.4,0,.62);pair('teacher','e',0,0,.62);solo('mia',1.45,0,.62,{f:'worry',p:'shrug'});L.board([['5',Yl],['=',Wh],['2',Bl],['+',Wh],['2',Bl],['+',Wh],['1',Rd]],spring(U-.4,14,9));view(U,D)},
h_walk(q,U,D){post.visible=true;post.position.set(-.9,0,0);const t=D-1.3,k=sm(U/t),m=U>t;put(P.leo,-.35,0,{s:.9,f:m?'joy':'ask',p:'idle',ry:m?.35:.5});put(P.mia,lp(4.5,.75,k),0,{s:.9,f:'joy',p:'idle',walk:m?0:9,ry:m?-.35:-PI/2});if(m)hand(.2,.86,.14,.9);else hand(-.62,.88,.1,.9);cam(lp(1.4,.2,sm(U/D)),2.1,lp(8.0,6.0,sm(U/D)),lp(1.2,.2,sm(U/D)),1.4,0);light(0,0,8)},
h_twelve(q,U,D){const J=i=>({f:'joy',jump:U>D*.5?abs(sn(U*8+i))*.14:0});pair('kid','a',-1.5,0,.5,J(0));pair('leo','mia',0,0,.5,J(2));pair('b','c',1.5,0,.5,J(1));pair('d','x2',-1.5,-2,.5,J(3));pair('x1','x3',0,-2,.5,J(4));pair('teacher','e',1.5,-2,.5,J(5));L.board([['7',Yl],['+',Wh],['5',Bl],['=',Wh],['12',Gr]],spring(U-.3,14,9));view(U,D,8.8,8.4,3.4,.9)},
h_none(q,U,D){post.visible=true;post.position.set(-2.2,0,-1.2);pair('leo','mia',0,0,1,{f:'joy',jump:abs(sn(U*6))*.08});cam(0,2.0,lp(6.4,5.4,sm(U/D)),0,1.6,0);light(0,0,6)},
h_end(q,U,D){const ks=['kid','a','b','c','d','leo','mia','x1','e'];ks.forEach((k,i)=>put(P[k],(i-4)*.44,(i%2)*-.6,{s:.5,f:U>D-1.8?'ask':'joy',p:i%3?'idle':'wave'}));L.board([['9',Yl],['=',Wh],['?',Wh]],spring(U-.6,14,9));view(U,D,8.4,8.0,2.3,1.5)},
}}
