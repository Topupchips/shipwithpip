/* Mind bender: the four twelve train. Chain: kid says she cannot wait to grow up -> a ticket ONE WAY TO GROWN UP is made, half in her pocket -> grown up her (who rode it) comes back daily on the train to warn her, holding the other half -> kid tears her half, so grown up her never rode -> she leaves, the clock finally moves on. */
import cast from './traincast.js';
export default X=>{const L=cast(X),{T,S,P,K,box,put,cam,light,say,sm,lp,out,sn}=X,PI=Math.PI,PY=.7,TX=9.3;
L.cars.forEach(c=>c.children.forEach(m=>{if(m.position&&Math.abs(m.position.y-1.3)<.01&&Math.abs(m.position.z-1.04)<.01)m.visible=false}));
const W=L.add('me2',{skin:0xffcb9c,shirt:0x12b5a6,stripe:0xffffff,pants:0x3b5ba8,hair:0x7a431f,long:1,shoe:0xffffff,sf:'fr'});
const scarf=p=>{const u=p.u.up;box(u,.9,.2,.52,0xffd028,0,.86,0,.07);box(u,.2,.55,.1,0xffd028,.2,.6,.26,.04)};scarf(K);scarf(W);
/* station */
const st=L.G();box(st,60,PY,5.6,0xc9c1b0,0,PY/2,.85,.04);box(st,60,.03,.3,0xffd028,0,PY+.01,-1.8,.01);
box(st,.16,3.2,.16,0x4a5068,-2.2,PY+1.6,-.9);const c12=L.sign('4:12',1.3,.75,'#1b1a2b','#ffd928',st,300),c13=L.sign('4:13',1.3,.75,'#1b1a2b','#ffd928',st,300);for(const c of[c12,c13])c.position.set(-2.2,PY+3.4,-.9);
box(st,.16,3.0,.16,0x9a6a44,2.3,PY+1.5,-.9);const cs=L.sign('STATION|CLOSED',2.0,1.1,'#e8483c','#ffffff',st,130);cs.position.set(2.3,PY+2.7,-.85);cs.rotation.z=.08;
for(let i=-14;i<15;i++){for(const s of[-1,1])if((i*7+s*3)%3)box(st,.55,.05,.17,0x9a5a2c,i*.9+sn(i*5)*.2,.32,-3.2+s*.8,.01);box(st,.18,.18+.12*Math.abs(sn(i*3)),.18,0x5fca68,i*.95,.3,-3.2+sn(i*7)*.5,.05)}
const station=(t13=0)=>{L.day();st.visible=true;c12.visible=!t13;c13.visible=!!t13};
/* ticket halves */
const tA=L.sign('ONE WAY|TO',.9,.6,'#fff3c4','#1b1a2b',S,120),tB=L.sign('GROWN|UP',.9,.6,'#fff3c4','#1b1a2b',S,120),p1=L.sign('GROWN',.45,.6,'#fff3c4','#1b1a2b',S,110),p2=L.sign('UP',.45,.6,'#fff3c4','#1b1a2b',S,110);
const at=(g,x,y,z,s=.5,r=0)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(-.08,0,r+sn(X.GT*1.7)*.02);g.scale.setScalar(s)};
/* birthday room */
const room=L.rm(0xffe3b8,0xd9a066,0xffffff);box(room,2.4,.14,1.2,0xb0753b,0,1.0,.9);for(const s of[-1,1])box(room,.14,1.0,.9,0x8a5a2c,s*1.05,.5,.9);L.cyl(room,.55,.55,.45,0xff9fb8,0,1.3,.9);L.cyl(room,.57,.57,.08,0xffffff,0,1.5,.9);
const fl=[-.25,0,.25].map(x=>{L.cyl(room,.035,.035,.3,0x82ccff,x,1.68,.9);const f=new T.Mesh(new T.SphereGeometry(.06,12,10),L.glow(0xffc629));f.scale.y=1.5;f.position.set(x,1.9,.9);room.add(f);return f});
const inside=k=>{L.lamp.color.setHex(0xffe0a0);L.lamp.position.set(0,2.2,-2.9);L.lamp.intensity=10*k};
L.follow('x_end',"FOLLOW FOR MORE STORIES");
return{
f_rule(q,U,D){station();const k=out(U/2.4);L.train(lp(-4,TX,k),k<.97?1:0,0);put(K,.9,1.2,{s:.8,y:PY,ry:-.5,f:'flat',look:-1});const c=sm(U/D);cam(lp(.4,0,c),3.0,lp(11.5,10.6,c),0,2.4,-1.5,52);light(0,-1,9)},
f_rust(q,U,D){station();const c=sm(U/D);cam(lp(-1.6,1.4,c),1.8,-1.25,lp(-1.1,.9,c),.25,-3.4,55);light(0,-3,6)},
f_off(q,U,D){station();L.train(TX,0,sm(U/.6));const k=sm((U-.5)/1.4);put(W,0,lp(-2.9,-1.0,k),{s:1.05,y:PY,walk:k>0&&k<1?5:0,f:'flat'});const c=sm(U/D);cam(lp(.8,.2,c),PY+2.0,lp(6.4,5.6,c),0,PY+1.6,-1.6);light(0,-1,7)},
f_clock(q,U,D){station();L.train(TX,0,1);const t=D-1.2,b=U>t,k=sm((U-t)/1.1);put(W,0,lp(-1.0,-2.9,k),{s:1.05,y:PY,ry:b?PI:-.75,walk:b?5:0,f:'flat',nod:b?0:-.25});const c=sm(U/D);cam(lp(-1.6,-.9,c),PY+2.1,lp(6.8,6.2,c),-1.2,PY+2.1,-1.3);light(0,-1,7)},
f_half(q,U,D){station();L.train(TX,0,1);put(W,0,-1.1,{s:1.05,y:PY,p:'plead',f:'flat'});at(tA,0,PY+1.15,-.2,.55);const c=sm(U/D);cam(lp(.25,0,c),PY+1.55,lp(1.7,1.3,c),0,PY+1.25,-.4);light(0,0,4)},
f_wish(q,U,D){L.indoor();room.visible=true;L.dim(.85);const t=D-.9;fl.forEach(f=>f.visible=U<t);put(K,1.15,-.1,{s:.85,ry:-.35,f:'joy',p:U<t?'up':'idle',talk:U<t-.3});say("CAN'T WAIT TO GROW UP!",.6,3.05,-.1,.3,.72,t);const c=sm(U/D);cam(.4,2.4,lp(5.6,5.0,c),.4,1.9,0);light(0,0,5)},
f_name(q,U,D){station();L.train(TX,0,0);const t=1.6;put(W,-.9,-.6,{s:1.05,y:PY,ry:.45,f:'happy',talk:U>.6&&U<t});put(K,1.0,.4,{s:.8,y:PY,ry:-.55,f:U>t?'shock':'flat',react:t,look:-1});const c=sm(U/D);cam(0,PY+1.9,lp(6.6,5.8,c),0,PY+1.5,-.2);light(0,0,6)},
f_dont(q,U,D){station();L.train(TX,0,0);put(W,-.9,-.6,{s:1.05,y:PY,ry:.45,f:'worry',p:'plead',talk:U<D-.5});put(K,1.0,.4,{s:.8,y:PY,ry:-.55,f:'worry'});say('PLEASE DO NOT GET ON.',-.6,PY+2.75,-.4,.25,.62,D);const c=sm(U/D);cam(-.2,PY+1.9,lp(5.4,4.8,c),-.1,PY+1.6,-.3);light(0,0,6)},
f_door(q,U,D){station();const k=sm((U-.2)/.8);L.train(TX,0,k);inside(k);put(W,-1.4,-.3,{s:1.05,y:PY,ry:.4,f:'worry'});put(K,.9,.5,{s:.8,y:PY,ry:-.6,f:k>.5?'shock':'flat',look:-1,react:.6});const c=sm(U/D);cam(lp(1.3,.6,c),PY+1.8,lp(6.4,5.8,c),0,PY+1.4,-1.6);light(0,-1,7)},
f_pock(q,U,D){station();L.train(TX,0,1);inside(1);const k=sm((U-.3)/.8);put(K,0,.4,{s:.8,y:PY,p:'plead',f:k>.8?'shock':'ask'});at(tB,0,PY+lp(.55,1.12,k),1.1,.5);const c=sm(U/D);cam(0,PY+1.45,lp(3.0,2.5,c),0,PY+1.2,.4);light(0,0,4)},
f_same(q,U,D){station();L.train(TX,0,1);inside(1);const k=sm((U-.2)/1.0);put(W,-.8,-.2,{s:1.05,y:PY,ry:.35,p:'plead',f:'happy'});put(K,.65,.15,{s:.8,y:PY,ry:-.35,p:'plead',f:U>D-1.3?'shock':'worry',react:D-1.3});at(tA,lp(-.6,-.27,k),PY+1.2,.75,.6);at(tB,lp(.6,.27,k),PY+1.2,.75,.6);const c=sm(U/D);cam(0,PY+1.9,lp(4.6,4.0,c),0,PY+1.55,0);light(0,0,5)},
f_if(q,U,D){station();L.train(TX,0,1);inside(1.2);put(K,.05,-1.35,{s:.8,y:PY,ry:PI,f:'worry'});at(tB,.05,PY+1.0,-2.0,.45);const c=sm(U/D);cam(lp(.9,.4,c),PY+1.7,lp(3.4,2.7,c),0,PY+1.4,-2.9);light(0,-2,5)},
f_ifnot(q,U,D){station();L.train(TX,0,1);inside(1);const c=sm(U/D);L.dim(lp(1,.7,c));put(W,-.2,-.6,{s:1.05,y:PY,f:'happy',nod:.12});cam(-.1,PY+2.15,lp(3.6,3.1,c),-.2,PY+2.0,-.6);light(0,-1,4)},
f_tear(q,U,D){station();L.train(TX,0,1);inside(1);const t=D-1.1,r=U-t;put(K,0,.4,{s:.8,y:PY,p:'plead',f:r>0?'flat':'worry',nod:r>0?.15:0});if(r<0)at(tB,0,PY+1.12,1.1,.5);else{const f=Math.max(0,r-.25);at(p1,-.12-r*.35,PY+1.12-f*f*3,1.1,.5,r*1.2);at(p2,.12+r*.35,PY+1.12-f*f*3.4,1.1,.5,-r*1.4)}const c=sm(U/D);cam(0,PY+1.45,lp(3.0,2.6,c),0,PY+1.15,.4);light(0,0,4)},
f_smile(q,U,D){station();const t=D-1.3,k=1-sm((U-t)/.7);L.train(TX,0,k);inside(1);put(W,0,-2.9,{s:1.05,y:.05+PY,f:'happy',p:U<t?'wave':'idle'});const c=sm(U/D);cam(lp(.5,.1,c),PY+1.9,lp(5.2,4.6,c),0,PY+1.7,-2.6);light(0,-2,6)},
x_end(q,U,D){station(1);const k=sm(U/(D-.2));L.train(lp(TX,46,k*k),1,0);put(K,.5,.9,{s:.8,y:PY,ry:-.25,p:U>.8?'wave':'idle',f:'happy'});const c=sm(U/D);cam(lp(-.6,-1.3,c),lp(PY+2.0,PY+2.9,c),lp(6.2,9.8,c),lp(-.9,-1.2,c),PY+2.0,-1.4,52);light(0,-1,10)},
}}
