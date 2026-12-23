/* Nobody is allowed to be last. Lines are circles. Grandpa Otis is last on purpose: he picks up what the fast people drop. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,C,P,K,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,spring}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
const W=0xeceef4;
L.add('otis',{skin:0xe5aa7c,shirt:0x4d7c4f,pants:0x6b4a35,hair:W,sf:'gl'});
L.add('tot',{skin:0xffdbb8,shirt:0x7fd4ff,pants:0xff7fb5,hair:0xe0b040,long:1});
{const g=grp(P.otis.u.hd);g.position.set(0,.14,.36);box(g,.66,.2,.16,W,0,-.02,0,.07);box(g,.54,.42,.15,W,0,-.24,.01,.07)}
/* sets */
const cart=L.G();box(cart,1.6,1.0,.9,0xffffff,0,.85,0,.08);box(cart,1.62,.2,.92,0xff7fb5,0,1.25,0,.05);for(const s of[-1,1])cyl(cart,.28,.28,.12,0x25222f,s*.55,.28,.46).rotation.x=PI/2;cyl(cart,.05,.05,1.6,0x9aa0b4,0,2.0,0);{const u=shape(cart,new T.ConeGeometry(1.2,.6,8,1),0xffc629,0,2.85,0)}const cs=L.sign('ICE CREAM',1.5,.45,'#ff7fb5','#ffffff',cart,110);cs.position.set(0,.85,.47);
const bus=L.G();box(bus,.14,3.3,.14,0x4a5068,0,1.65,0);const bs=L.sign('BUS STOP',1.5,.8,'#ffc629','#25222f',bus,110);bs.position.set(0,3.1,.1);
const track=L.G();cyl(track,4.4,4.4,.04,0xc9774a,0,.03,0);cyl(track,2.9,2.9,.06,0x86d860,0,.04,0);const lap=L.sign('LAP 912',1.8,.8,'#ffffff','#25222f',track,120);lap.position.set(0,2.0,0);box(track,.12,1.6,.12,0x4a5068,0,.8,-.1);
const wall=L.G();box(wall,2.6,4.2,.3,0xffdd75,-2.1,2.1,0,.04);box(wall,2.6,4.2,.3,0xffdd75,2.1,2.1,0,.04);box(wall,1.6,1.2,.3,0xffdd75,0,3.6,0,.04);box(wall,1.8,.16,.4,0x8a5432,0,3.0,0,.03);for(const s of[-1,1])box(wall,.14,3.0,.4,0x8a5432,s*.86,1.5,0,.03);box(wall,1.0,.9,.12,0xaee6ff,-2.1,2.4,.16,.03);box(wall,1.0,.9,.12,0xaee6ff,2.1,2.4,.16,.03);
const bush=L.G();box(bush,1.9,1.1,1,0x46b455,0,.55,0,.3);box(bush,1.2,.8,.9,0x5fca68,.1,1.1,0,.3);
const house=L.G();box(house,4.4,3.2,2.2,0xbfe3ff,0,1.6,0,.06);{const r=shape(house,new T.ConeGeometry(3.4,1.6,4,1),0xc4554a,0,4.0,0);r.rotation.y=PI/4}box(house,1.1,2.1,.1,0x8a5432,0,1.05,1.11,.03);box(house,.9,.8,.12,0xffffff,1.4,2.1,1.11,.03);
/* the things fast people drop */
const mit=()=>{const g=L.G();box(g,.34,.42,.16,0xe8483c,0,0,0,.08);box(g,.14,.2,.14,0xe8483c,-.2,.06,0,.06);box(g,.36,.1,.18,0xffffff,0,-.24,0,.03);return g};
const ball=()=>{const g=L.G();sph(g,.24,0xffc629,0,0,0);box(g,.5,.05,.05,0xffffff,0,0,0,.02).rotation.z=.4;return g};
const kite=()=>{const g=L.G();const d=box(g,.6,.6,.04,0x9a5be0,0,0,0,.01);d.rotation.z=PI/4;box(g,.05,.85,.05,0xffffff,0,0,.03);box(g,.85,.05,.05,0xffffff,0,0,.03);for(let i=0;i<4;i++)box(g,.14,.1,.04,[0xffc629,0x4fc255,0xe8483c,0x3487ea][i],.05*sn(i*1.7),-.55-i*.22,0,.02);return g};
const hatO=()=>{const g=L.G();L.hat(g,0x3487ea,0xffc629);return g};
const scarf=()=>{const g=L.G();box(g,.7,.18,.18,0x4fc255,0,0,0,.06);box(g,.18,.5,.16,0x4fc255,.25,-.25,0,.05);return g};
const sack=L.G();sph(sack,.42,0xc9925a,0,0,0,1,1.1,1);cyl(sack,.12,.18,.2,0xb07a45,0,.48,0);
const loads=[0,1,2].map(()=>[mit(),hatO(),ball(),scarf()]);const kites=[kite(),kite()];const mits=[mit(),mit()];
/* hold a pile of n things in front of you */
const hold=(p,x,z,n,o={},set=0,y=.85)=>{put(p,x,z,o);const k=o.s||1;p.u.LA.rotation.set(-1.2,0,-.15);p.u.RA.rotation.set(-1.2,0,.15);p.u.LA.e.rotation.set(-.2,0,0);p.u.RA.e.rotation.set(-.2,0,0);const c=Math.cos(o.ry||0),s=Math.sin(o.ry||0);loads[set].forEach((g,i)=>{g.visible=i<n;g.scale.setScalar(k*.8);g.position.set(x+s*.85*k,(y+i*.24)*k,z+c*.85*k);g.rotation.set(0,o.ry||0,sn(i*2.1)*.15)})};
const holdSack=(p,x,z,o={})=>{put(p,x,z,o);const k=o.s||1;p.u.LA.rotation.set(-1.1,0,-.1);p.u.RA.rotation.set(-1.1,0,.1);sack.visible=true;sack.scale.setScalar(k);const c=Math.cos(o.ry||0),s=Math.sin(o.ry||0);sack.position.set(x+s*.7*k,1.2*k,z+c*.7*k)};
/* people walking round a circle */
const ring=(ks,cx,cz,r,U,w,o={})=>ks.forEach((k,i)=>{const a=i/ks.length*2*PI+U*w;put(P[k],cx+r*Math.cos(a),cz+r*Math.sin(a),{s:o.s||.8,ry:-a,walk:o.run?0:(o.walk??5),run:o.run||0,f:o.f||'happy',p:o.p||'idle',hy:o.hy||0})});
/* floating pills */
const tags=[];const tag=(t,x,y,z,k=.8,bg='#ea3a30',fg='#ffffff')=>tags.push([t,new T.Vector3(x,y,z),k,bg,fg]);
L.follow('n_end',"FOLLOW FOR TOMORROW'S RULE",{y:1700});
{const prev=X.overlay;X.overlay=(g,s,U,D,W,H)=>{for(const[t,v,k,bg,fg]of tags){const q=v.clone().project(C);const fs=72*k;g.font=fs+'px P';const w=g.measureText(t).width+fs*.9,h=fs*1.5;const x=Math.max(w/2+24,Math.min(W-w/2-24,(q.x+1)/2*W)),y=Math.max(350,(1-q.y)/2*H);g.fillStyle='rgba(15,14,28,.3)';X.rr(x-w/2,y-h/2+8,w,h,h*.3);g.fill();g.fillStyle=bg;X.rr(x-w/2,y-h/2,w,h,h*.3);g.fill();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y+fs*.07)}prev&&prev(g,s,U,D,W,H)}}
L.onreset=()=>{tags.length=0};
const runners=(U,z,n=3)=>['a','d','e'].slice(0,n).forEach((k,i)=>put(P[k],-3.5+((U*3.2+i*1.9)%7),z-i*.5,{s:.85,ry:PI/2,run:12,f:'shout',hy:-.3}));
return{
n_rule(q,U,D){cart.visible=true;cart.position.set(0,0,-1.2);ring(['a','b','c','d','e','x1','x2','x3','mail'],0,-1.2,2.3,U,.55,{s:.78,walk:4});cam(0,lp(4.6,4.0,sm(U/D)),lp(8.8,8.0,sm(U/D)),0,1.0,-1.2);light(0,-1,8)},
n_line(q,U,D){bus.visible=true;bus.position.set(0,0,-.5);ring(['a','b','c','d','e','x1','x2','x3','mail','teacher'],0,-.5,2.7,U,.35,{s:.78,walk:3});const k=sm(U/D);cam(0,lp(9,12,k),lp(7,6,k),0,0,-.8);light(0,-.5,9)},
n_race(q,U,D){track.visible=true;track.position.set(0,0,-1.5);ring(['a','b','c','d','e'],0,-1.5,3.65,U,1.5,{s:.82,run:14,f:'worry'});cam(0,lp(5.2,4.6,sm(U/D)),lp(10.6,10,sm(U/D)),0,.8,-1.5);light(0,-1.5,10)},
n_door(q,U,D){wall.visible=true;wall.position.set(0,0,-.6);const b=U>D-1.1,sh=b?0:sn(U*24)*.03;[['b',-.5],['c',-.17],['d',.17],['e',.5]].forEach(([k,x],i)=>put(P[k],x+sh*(i%2?1:-1),-.6,{s:.8,ry:x*.5,f:b?'shock':'grump',p:i%2?'fists':'up',tilt:(i%2?.12:-.12),lean:-.1}));if(b)say('STUCK',0,3.7,0,D-1.1,.9);cam(0,2.1,lp(6.6,6.0,sm(U/D)),0,1.8,-.6);light(0,-.6,6)},
n_otis(q,U,D){const k=U/D;['a','b','c','d'].forEach((key,i)=>put(P[key],lp(-.8,3.2,k)+i*.95-1.4,-3.4,{s:.8,ry:PI/2,walk:8,f:'happy',hy:-.4}));put(P.otis,lp(-2.2,-1.1,k),-1.4,{ry:1.2,walk:2.5,f:'smug',hy:-.6,look:1});tag('LAST',lp(-2.2,-1.1,k),3.25,-1.4,.85);put(P.x1,1.6,.6,{s:.8,ry:-.5,f:'shock',p:'gasp',react:.5});cam(lp(-.3,0,k),2.4,7.6,0,1.7,-2);light(0,-2,8)},
n_spy(q,U,D){bush.visible=true;bush.position.set(-.8,0,1.2);put(K,-.6,.45,{s:.85,f:'ask',p:'idle',look:1,hy:.2});const x=lp(-1.2,1.4,U/D);put(P.otis,x,-4.2,{ry:1.4,walk:2,f:'happy',hy:-.4});const m=mits[0];m.visible=true;m.position.set(1.9,.12,-4.0);m.rotation.set(PI/2,0,.4);cam(lp(.3,0,sm(U/D)),2.1,lp(6.8,6.2,sm(U/D)),.05,1.8,-1.2);light(0,-1.5,8)},
n_pick(q,U,D){const n=Math.min(4,1+Math.floor(U/D*4.6));hold(P.otis,.2,lp(-1.2,.2,U/D),n,{ry:-.1,walk:2,f:'joy'});runners(U,-4.2);cam(lp(.4,.1,sm(U/D)),2.4,lp(7.4,6.8,sm(U/D)),.1,2.0,-1);light(0,-2,8)},
n_tot(q,U,D){const t1=D*.27,t2=D*.52;put(P.otis,.45,0,{ry:-.25,f:U>t2?'happy':'joy',p:U>t2?'idle':'up'});if(U<t1){const m=mits[1];m.visible=true;m.position.set(1.05,3.35,.2);m.scale.setScalar(1.4);m.rotation.set(0,0,sn(U*3)*.1)}else if(U<t2){const g=kites[0];g.visible=true;g.position.set(1.05,3.55,.2);g.scale.setScalar(1.2);g.rotation.set(0,0,sn(U*4)*.15)}else{const k=Math.min(1,spring(U-t2,15,9));put(P.tot,-.75,.45,{s:.5*k,ry:.4,f:'worry',p:'plead'});P.otis.u.hd.rotation.set(.25,.3,0)}cam(0,2.0,lp(6.2,5.7,sm(U/D)),0,1.75,0);light(0,0,6)},
n_back(q,U,D){house.visible=true;house.position.set(0,0,-4.6);put(P.a,-.2,-3.2,{s:.85,ry:.3,f:'joy',p:'plead'});const m=mits[0];m.visible=true;m.position.set(.25,1.5,-2.5);m.rotation.set(0,0,.3);put(P.otis,.9,-2.0,{ry:-.7,f:'happy'});P.otis.u.RA.rotation.set(-1.3,0,0);put(P.c,-1.5,.4,{s:.85,ry:.4,f:'joy',p:'up'});put(P.tot,-.85,.6,{s:.5,ry:-.6,f:'joy',p:'up',jump:ab(sn(U*7))*.15});cam(0,2.5,lp(8.2,7.6,sm(U/D)),0,1.7,-1.8);light(0,-2,9)},
n_why(q,U,D){L.dim(.85);put(P.otis,.6,0,{ry:-.4,f:'happy',talk:U<D-.7,nod:.1});put(K,-.6,.25,{s:.85,ry:.45,f:'flat',p:'idle',nod:-.2,look:1});cam(0,1.95,lp(5.6,5.1,sm(U/D)),0,1.7,0);light(0,0,5)},
n_me(q,U,D){const k=U/D;['b','c','d','e'].forEach((key,i)=>put(P[key],lp(-.6,3.4,k)+i*.95-1.4,-5,{s:.8,ry:PI/2,walk:8,hy:-.3}));put(P.otis,.55,lp(-.6,.2,k),{ry:.15,walk:2,f:'joy'});holdSack(K,-.65,lp(-1.6,-.8,k),{s:.85,ry:.15,walk:2,f:'happy'});tag('LAST',-.65,2.75,lp(-1.6,-.8,k),.8);cam(lp(.2,0,sm(k)),2.3,lp(7.2,6.6,sm(k)),0,1.7,-1.2);light(0,-1.5,8)},
n_mayor(q,U,D){const k=U/D;put(P.otis,.95,.3,{ry:.2,walk:2,f:U>D*.5?'shock':'happy',hy:U>D*.5?.6:0});holdSack(K,-.95,-.1,{s:.85,ry:.2,walk:2,f:U>D*.5?'shock':'happy'});put(Y,0,lp(-9,-3.2,sm(k)),{run:U<D*.8?12:0,f:'shout',p:U<D*.8?'idle':'point',talk:1});say('STOP!',0,4.3,lp(-9,-3.2,sm(k)),D*.45,.9);cam(0,4.4,lp(8.4,7.8,sm(k)),0,1.5,-2.6);light(0,-2,9)},
n_end(q,U,D){const k=sm(U/D);put(P.otis,.95,.4,{ry:-.2,walk:0,f:'joy',p:U>1?'wave':'idle'});holdSack(K,-.95,.3,{s:.85,ry:.25,f:'joy'});hold(Y,0,-2.8,4,{walk:1.5,f:'grump',ry:0},1);tag('LAST',0,4.15,-2.8,.85);cam(0,lp(4.2,4.5,k),lp(8.0,8.6,k),0,1.5,-1.4);light(0,-1,8)},
}}
