/* LEARNING story: place value. Everybody has a number floating over their head. A zero alone is worth nothing; a one, then a zero, is ten. */
import lib from './lib.js';
export default X=>{const L=lib(X),{P,K,box,grp,plane,textTex,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,abs=Math.abs;
const Yl='#ffd928',Bl='#7fd4ff',Wh='#ffffff',Gr='#8dffb0';
const beard=(p,c,b)=>{const g=grp(p.u.hd);g.position.set(0,.14,.36);box(g,.66,.2,.16,c,0,-.02,0,.07);box(g,.54,.5,.15,c,0,-.28,.01,.07);g.scale.y=b;return g};
L.add('zed',{skin:0xe5aa7c,shirt:0x3487ea,pants:0x3a3f70,hair:0x2a1f1c});
L.add('one',{skin:0xffcb9c,shirt:0xffd34d,pants:0x6a5a8c,hair:0xc9552f,long:1});
L.add('gpa',{skin:0xffcb9c,shirt:0x2fb58a,pants:0x6b4a35,hair:0xeceef4,sf:'gl'});beard(P.gpa,0xeceef4,1.3);
/* number badges */
const TG={};function tag(slot,txt,x,y,z,k=1,c){txt=String(txt);c=c||(txt=='0'?Bl:Yl);const key=slot+txt+c;const g=TG[key]??=(()=>{const q=L.G(),w=[0,.7,.92,1.2][txt.length];box(q,w+.12,.72,.1,0x22202a,0,0,0,.16);plane(q,w,.6,textTex(txt,c,'#22202a',Math.round(w*400),240,190),0,0,.056);return q})();g.visible=k>0;g.position.set(x,y+sn(X.GT*2.6+x*3)*.035,z);g.scale.setScalar(Math.max(.01,k))}
const pt=(k,n,x,z,o={},tk=1)=>{const s=o.s||.8;put(P[k],x,z,{s,...o});if(n!==null)tag(k,n,x+(o.tx||0),(o.y||0)+2.4*s+.5+(o.jump||0),z,tk)};
const sit=p=>{p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4};
/* sets */
const bench=L.G();for(const i of[0,1,2])box(bench,3.4,.1,.26,0xb9774a,0,.62,-.28+i*.3,.03);for(const i of[0,1])box(bench,3.4,.24,.1,0xb9774a,0,1.05+i*.34,-.5,.03);for(const s of[-1,1]){box(bench,.14,.62,.8,0x3d4358,s*1.45,.31,0,.03);box(bench,.14,1.0,.12,0x3d4358,s*1.45,1.05,-.57,.03)}
const stand=L.G();box(stand,1.8,1.1,1.0,0xff7fb5,0,.55,0,.08);box(stand,2.0,.12,1.15,0xffffff,0,1.15,0,.04);for(const s of[-1,1])box(stand,.1,1.6,.1,0xffffff,s*.85,1.95,.4,.02);box(stand,2.1,.25,1.3,0x7fd4ff,0,2.8,0,.05);{const sg=L.sign('ICE CREAM',1.9,.5,'#ffffff','#ea3a30',stand,150);sg.position.set(0,3.25,.2)}
const standAt=()=>{stand.visible=true;stand.position.set(2.5,0,-.4);stand.rotation.y=-.5};
/* a queue to the ice cream stand, first person nearest the stand */
const queue=(arr,o={})=>arr.forEach((e,i)=>{if(!e)return;const[k,n,f,p]=e;const x=1.15-i*.95,z=.2+i*.32;pt(k,n,x,z,{s:.75,ry:.9,f:f||'happy',p:p||'idle',...o})});
const sky=(U,D,x0,x1,y,z0,z1,lx,ly,lz,fov)=>{const c=sm(U/D);cam(lp(x0,x1,c),y,lp(z0,z1,c),lx,ly,lz,fov)};
L.follow('z_end');
return{
z_rule(q,U,D){const R=[['c',7,'happy','wave'],['x1',3,'flat','idle'],['a',9,'smug','hips'],['e',5,'happy','idle'],['b',2,'worry','idle']];R.forEach(([k,n,f,p],i)=>{const x=(i-2)*.9,a=U>.2+i*.2;pt(k,n,x,0,{s:.78,f,p,ry:-x*.08,nod:k=='a'?-.12:0},a?1+.3*Math.exp(-(U-.2-i*.2)*7):.75)});sky(U,D,.3,0,1.9,8.8,8.2,0,1.7,0);light(0,0,8)},
z_nine(q,U,D){standAt();queue([['a',9,'smug','hips'],['c',7,'flat'],['e',5,'flat'],['x1',3,'grump'],['b',2,'flat']]);say('ME FIRST!',1.2,2.75,.4,.4,.8,D);sky(U,D,-.2,.2,2.0,8.4,7.8,.1,1.6,0);light(0,0,8)},
z_zed(q,U,D){pt('zed',0,0,0,{s:.85,f:U>1.4?'flat':'happy',p:'idle',nod:U>1.4?.12:0,react:1.4},spring(U-1.2,14,8));sky(U,D,.2,0,1.9,5.6,4.8,0,1.75,0);light(0,0,5)},
z_last(q,U,D){standAt();queue([['a',9,'smug','hips'],['c',7,'happy'],['e',5,'happy'],['x1',3,'happy'],null,null]);const z=lp(1.3,1.1,sm(U/D));pt('zed',0,-2.9,z,{s:.75,ry:.9,f:'worry',p:'idle',nod:.15});sky(U,D,-1.0,-1.3,2.1,10.2,9.6,-1.2,1.4,.6);light(-1,0,9)},
z_new(q,U,D){const k=sm(U/1.1);pt('one',1,lp(-3.5,-.6,k),0,{s:.8,f:'joy',p:U>1.2?'wave':'idle',walk:U<1.1?10:0,ry:U<1.1?PI/2:.15},1);pt('zed',0,.6,0,{s:.8,f:U>1?'ask':'flat',p:'idle',ry:-.25,look:U>.6?-1:0});sky(U,D,.3,0,1.8,5.8,5.4,0,1.7,0);light(0,0,6)},
z_ten(q,U,D){const a=U>q,h=spring(U-q,14,8);pt('one',a?null:1,-.6,0,{s:.8,f:a?'joy':'happy',p:a?'up':'idle',ry:.15});pt('zed',a?null:0,.6,0,{s:.8,f:a?'joy':'ask',p:a?'up':'idle',ry:-.15,react:q,jump:a?abs(sn((U-q)*8))*.12:0});if(a)tag('ten',10,0,2.4*.8+.55,0,h,Gr);L.board(a?[['1',Yl],['0',Bl],['=',Wh],['10',Gr]]:[['1',Yl],['0',Bl]],a?spring(U-q,14,9):spring(U-.4,14,9));sky(U,D,.2,0,1.8,5.8,5.3,0,1.6,0);light(0,0,6)},
z_two(q,U,D){const a=U>q,h=spring(U-q,14,8);pt('b',a?null:2,-.6,0,{s:.8,f:a?'joy':'happy',p:a?'up':'idle',ry:.15});pt('zed',a?null:0,.6,0,{s:.8,f:a?'joy':'happy',p:a?'up':'idle',ry:-.15});if(a)tag('twenty',20,0,2.4*.8+.55,0,h,Gr);pt('one',1,-2.3,-.9,{s:.75,f:'joy',p:'wave',ry:.4});L.board(a?[['2',Yl],['0',Bl],['=',Wh],['20',Gr]]:[['2',Yl],['0',Bl]],a?spring(U-q,14,9):spring(U-.9,14,9));sky(U,D,-.3,0,1.8,6.4,5.8,-.2,1.6,0);light(0,0,6)},
z_line(q,U,D){const k=sm(U/1.2);pt('zed',0,0,.6,{s:.8,f:'shock',p:'gasp',react:.3});[['a',9,-1],['c',7,1],['e',5,-1],['x1',3,1],['b',2,-1],['one',1,1]].forEach(([kk,n,d],i)=>{const r=i>>1,x=d*(1.0+r*.85)+d*(1-k)*3.5,z=.4-r*.7;pt(kk,n,x,z,{s:.72,f:'ask',p:'plead',ry:-d*.6,walk:U<1.2?12:0,jump:U>1.2?abs(sn(X.GT*9+i))*.1:0})});say('PICK ME!',-1.4,3.0,.6,.9,.8,D);sky(U,D,0,0,2.1,7.6,7.0,0,1.6,0);light(0,0,8)},
z_walk(q,U,D){bench.visible=true;bench.position.set(0,0,-3.0);pt('gpa',1,0,-3.02,{s:.85,y:.04,f:'flat',nod:.12});sit(P.gpa);const z=lp(2.4,-1.8,sm(U/D));pt('zed',0,lp(1.3,.9,sm(U/D)),z,{s:.8,ry:PI-.2,walk:9});[['a',9,-1.8,1.4],['c',7,1.8,1.2],['e',5,-1.9,.1],['b',2,1.9,0]].forEach(([k,n,x,zz])=>pt(k,n,x,zz,{s:.72,ry:x<0?PI-.6:PI+.6,f:'shock',p:'gasp'}));sky(U,D,.3,0,2.3,7.6,6.4,0,1.5,-1.5);light(0,-1,9)},
z_alone(q,U,D){bench.visible=true;pt('gpa',1,0,-.02,{s:.9,y:.04,f:'flat',nod:.1,hy:sn(U*.8)*.15});sit(P.gpa);sky(U,D,.4,.1,1.7,5.2,4.5,0,1.55,0);light(0,0,5)},
z_g10(q,U,D){bench.visible=true;const a=U>q,l=Math.exp(-Math.max(0,U-.4)*7);pt('gpa',a?null:1,-.6,-.02,{s:.9,y:.04,f:a?'joy':U>.6?'shock':'flat',ry:.25,hy:.2,react:.6});sit(P.gpa);pt('zed',a?null:0,.6,-.02,{s:.8,y:.1+(U<.4?.5:l*.3),f:'joy',ry:-.25,hy:-.3});sit(P.zed);if(a)tag('g10',10,0,2.4*.9+.55,-.02,spring(U-q,14,8),Gr);L.board([['1',Yl],['0',Bl],['=',Wh],['10',Gr]],a?spring(U-q,14,9):0);sky(U,D,0,0,1.8,5.6,5.0,0,1.55,0);light(0,0,5)},
z_me(q,U,D){bench.visible=true;const l=Math.exp(-Math.max(0,U-.3)*7);pt('gpa',1,-1.05,-.02,{s:.9,y:.04,f:'joy',ry:.3,hy:.3});sit(P.gpa);pt('zed',0,0,-.02,{s:.8,y:.1,f:'joy',ry:0,look:1});sit(P.zed);pt('kid',null,1.05,-.02,{s:.75,y:.1+(U<.3?.5:l*.3),f:U>q?'joy':'happy',ry:-.3,hy:-.2,talk:U<q});sit(K);if(U>q)tag('kid',0,1.05,2.4*.75+.6,-.02,spring(U-q,14,8));sky(U,D,.2,0,1.9,6.2,5.6,0,1.6,0);light(0,0,6)},
z_100(q,U,D){standAt();[['gpa',1,-1.0,.85],['zed',0,0,.8],['kid',0,1.0,.75]].forEach(([k,n,x,s],i)=>pt(k,n,x,1.0,{s,f:'joy',p:'up',ry:.25,jump:abs(sn(X.GT*7+i))*.1}));pt('a',9,2.3,-.6,{s:.72,f:'flat',p:'cross',ry:-.3});L.board([['1',Yl],['0',Bl],['0',Bl],['=',Wh],['100',Gr]],spring(U-.3,14,9));sky(U,D,-.3,-.1,2.0,7.4,6.8,0,1.55,.2);light(0,0,8)},
z_end(q,U,D){pt('e',5,-.6,0,{s:.8,f:'happy',p:'wave',ry:.15});pt('zed',0,.6,0,{s:.8,f:U>D-2?'ask':'happy',p:'idle',ry:-.15});L.board([['5',Yl],['0',Bl],['= ?',Wh]],spring(U-.6,14,9));sky(U,D,.2,0,1.9,5.8,5.2,0,1.5,0);light(0,0,6)},
}}
