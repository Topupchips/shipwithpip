/* In this town, every thank you grows a flower at the feet of whoever you thank. The bus driver never got one. */
import lib from './lib.js';
export default X=>{const L=lib(X),{P,K,box,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L;
L.add('drv',{skin:0x8d5a3b,shirt:0x3a6fb0,pants:0x2f3a52,hair:0x2a1f1c});
const DR=P.drv;
const at=(g,x,y,z,ry=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,0);g.scale.setScalar(Math.max(.01,s))};
/* flowers */
const FC=[0xff7fb5,0xffc629,0xe8483c,0x9a5be0,0x4fa3ff,0xffffff,0xff9a4d];
const flower=i=>{const g=L.G();cyl(g,.035,.035,.5,0x3f9a3a,0,.25,0);const c=FC[i%7];for(let j=0;j<5;j++){const a=j/5*PI*2;sph(g,.1,c,Math.cos(a)*.11,.52,sn(a)*.11,1,.6,1)}sph(g,.07,0xffd928,0,.55,0);sph(g,.08,0x4fc255,.08,.25,0,1,.4,.6);return g};
const FL=[...Array(96)].map((_,i)=>flower(i));
let fi=0;L.onreset=()=>{fi=0};
const fl=(x,z,U,t0,s=1,y=0)=>{if(fi>=FL.length||U<t0)return;const g=FL[fi++];at(g,x,y,z,fi*.7,s*Math.min(1.15,spring(U-t0,15,8)))};
const ring=(cx,cz,n,r,U,t0,dt=.04,o=0,s=1)=>{for(let i=0;i<n;i++){const a=(i+o)*2.39996,rr=.45+r*Math.sqrt((i+1)/n);fl(cx+Math.cos(a)*rr,cz+sn(a)*rr*.75,U,t0+i*dt,s)}};
/* weed */
const weed=L.G();cyl(weed,.06,.09,2.2,0x6b8a2a,0,1.1,0);for(let i=0;i<5;i++){const l=box(weed,.7,.06,.2,0x7a9a30,0,.4+i*.4,0,.02);l.rotation.y=i*1.3;l.rotation.z=i%2?.5:-.5}sph(weed,.25,0x8a7a3a,0,2.3,0,1,1.3,1);
/* bus */
const bus=L.G();box(bus,7,2.5,2.5,0xffc629,0,1.75,0,.25);box(bus,7.05,.35,2.55,0x25222f,0,.75,0,.05);
for(let i=0;i<5;i++)box(bus,1.0,.8,.06,0x9fdcff,-2.8+i*1.2,2.35,1.26,.04);
box(bus,.9,1.8,.06,0x4a5068,2.75,1.45,1.27,.04);box(bus,.06,1.0,2.0,0x9fdcff,3.51,2.3,0,.04);
for(const x of[-2.3,2.2])for(const z of[-1.2,1.2]){const w=cyl(bus,.5,.5,.35,0x25222f,x,.5,z);w.rotation.x=PI/2}
{const s=L.sign('SCHOOL BUS',2.6,.55,'#25222f','#ffc629',bus,90);s.position.set(-.8,3.35,.9)}
const stop=L.G();box(stop,.14,2.6,.14,0xdfe3ea,0,1.3,0);{const s=L.sign('BUS|STOP',1.1,.9,'#3487ea','#ffffff',stop,110);s.position.y=2.7}
const cls=L.rm(0xcdeac0,0xe0a765);box(cls,4.6,2.4,.12,0x2d6a4f,0,3,-3.2);
L.follow('x_end');
return{
f_rule(q,U,D){extras(2);const k=sm(U/D),t=1.3;put(P.a,-.9,.3,{f:'happy',p:'wave',ry:.45,talk:U<t});put(P.b,.9,0,{f:U>t?'joy':'happy',p:U>t?'gasp':'idle',ry:-.45});ring(.9,0,3,.6,U,-9,0,11);ring(.9,0,7,.9,U,t,.07);
 put(P.c,-2.6,-3.2,{f:'joy',p:'hips',ry:.3});ring(-2.6,-3.2,10,1.0,U,-9,0,5);say('THANKS!',-.9,2.7,.3,.2,.8,t);cam(lp(.2,0,k),2.2,lp(6.8,6.2,k),0,1.5,0);light(0,0,7)},
f_teach(q,U,D){const k=sm(U/D);L.indoor();cls.visible=true;put(P.teacher,0,-.8,{f:'joy',p:'hips',talk:U>.6&&U<2});ring(0,-.8,34,1.7,U,-9,0,0,1.3);put(P.c,-1.9,1.3,{s:.8,f:'happy',p:'wave',ry:.6});
 cam(lp(.3,0,k),2.3,lp(6.6,6.0,k),0,1.5,-.6);light(0,0,7)},
f_mail(q,U,D){const k=sm(U/D),x=lp(-3.2,2.0,U/D);extras(2);put(P.mail,x,0,{f:'joy',p:'idle',walk:6,ry:1.2});for(let i=0;i<12;i++){const fx=-3.4+i*.45;fl(fx,.4+(i%2)*.35,U,(fx+3.6)/5.2*D,1.4)}
 put(P.d,-1.5,-2.4,{f:'happy',p:'wave',ry:.2});cam(lp(-.6,.6,k),2.2,7.6,lp(-.6,.6,k),1.4,0);light(0,0,8)},
f_mayor(q,U,D){const k=sm(U/D),t=D-1.5,g=U>t?spring(U-t,12,7):0;put(P.mayor,-.5,0,{f:U>t?'grump':'smug',p:U>t?'cross':'hips',talk:U<t-.2,ry:.25});at(weed,.8,0,.1,0,g*1.4);
 cam(lp(.2,0,k),2.3,lp(6.8,6.2,k),.1,1.9,0);light(0,0,7)},
f_bus(q,U,D){const k=sm(U/D);at(bus,0,0,-2.4);at(stop,-4.6,0,-.2);put(DR,3.4,-.3,{f:'happy',p:'idle',ry:-.2});cam(lp(1.6,2.4,k),2.6,lp(11.5,9.5,k),lp(.8,2.4,k),1.7,-1);light(0,-1,10)},
f_why(q,U,D){const k=sm(U/D);at(bus,0,0,-2.4);put(DR,3.7,-.2,{f:'joy',p:'wave',ry:-.4});[K,P.a,P.c].forEach((p,i)=>{const x=lp(-1.2-i*1.3,1.6-i*1.3,Math.min(1,U/D));put(p,x,.2+i*.15,{s:.85,f:'flat',walk:4,ry:1.3,nod:.25})});
 cam(1.6,2.3,lp(8.2,7.6,k),1.4,1.4,-.6);light(0,-1,9)},
f_off(q,U,D){const k=sm(U/D),e=U>D-1.2;at(bus,0,0,-2.4);put(DR,3.7,-.2,{f:e?'flat':'joy',p:e?'idle':'wave',ry:-.4});[K,P.a,P.c].forEach((p,i)=>{const x=lp(2.2-i*.6,-6.5-i*.8,sm(U/(D-.5)));put(p,x,.4+i*.2,{s:.85,f:'joy',run:9,ry:-1.4})});
 cam(lp(1.4,2.0,k),2.4,8.4,lp(.6,2.4,k),1.4,-.6);light(0,-1,9)},
f_count(q,U,D){const k=sm(U/D),e=U>D-1.6;at(bus,0,0,-2.4);at(stop,1.6,0,-.5);put(DR,3.0,-.1,{f:e?'flat':'happy',p:'idle',ry:-.25,nod:e?.25:0});cam(lp(3.4,3.1,k),2.0,lp(5.4,4.8,k),3.0,1.5,-.2);light(3,0,6)},
f_plan(q,U,D){const k=sm(U/D);extras(1);put(K,0,.6,{s:.85,f:'smug',p:'point',talk:U<D-.6});[[P.a,-1.4,-.2,.6],[P.b,-.5,-.9,.2],[P.c,.6,-.9,-.2],[P.d,1.5,-.2,-.6]].forEach(([p,x,z,ry],i)=>put(p,x,z,{s:.85,f:i%2?'ask':'happy',ry,lean:.15,nod:.1}));
 cam(0,2.6,lp(6.4,5.8,k),0,1.2,-.3);light(0,0,7)},
f_wait(q,U,D){const k=sm(U/D),bx=lp(14,1.2,sm(Math.min(1,U/(D-.6))));at(bus,bx,0,-2.4);at(stop,-5.0,0,.2);[K,P.a,P.b,P.c,P.d,P.e,P.x1,P.x2].forEach((p,i)=>put(p,-4.0+i*.95,.9+(i%2)*.5,{s:.85,f:'happy',p:'idle',ry:.15}));
 cam(-.4,2.6,lp(11.8,11.0,k),-.2,1.6,-.6);light(0,-1,11)},
f_thanks(q,U,D){const k=sm(U/D),t=D-1.3,u=U>t-.6;at(bus,0,0,-2.4);put(DR,2.5,-.1,{f:U>t?'shock':'happy',p:U>t?'gasp':'idle',ry:-.5});[K,P.a,P.b,P.c,P.d].forEach((p,i)=>put(p,-2.4+i*.8,1.5+(i%2)*.4,{s:.85,f:'joy',p:u?'up':'idle',ry:.5,jump:u?ab(sn(U*7+i))*.15:0}));
 say('THANK YOU!',-.8,2.6,1.6,t-.9,.95,t+.6);ring(2.5,-.1,30,2.0,U,t,.02);if(U>t)X.shake=.06*Math.exp(-(U-t)*5);cam(.2,2.4,lp(9.6,9.0,k),.3,1.6,-.4);light(0,-1,9)},
f_bloom(q,U,D){const k=sm(U/D);at(bus,0,0,-2.4);for(let i=0;i<42;i++)fl(-3.8+(i%14)*.58+(i/14|0)*.2,-.8+(i/14|0)*.45,U,i*.025,1.2);for(let i=0;i<40;i++)fl(-3.2+(i%10)*.7,-3.4+(i/10|0)*.6,U,.3+i*.025,1.3,3.0);
 put(DR,2.6,.6,{f:'joy',p:'up',ry:-.4});cam(lp(3,1,k),lp(4.5,3.6,k),lp(12.5,11.5,k),.4,1.8,-1.6);light(0,-1,12)},
f_quiet(q,U,D){const k=sm(U/D),t=D*.5;at(bus,-1.5,0,-2.6);ring(3.0,0,26,1.6,U,-9,0,0,1.1);put(DR,3.0,0,{f:U>t?'joy':'shock',p:'idle',ry:-.15,nod:U>t?-.1:0});cam(3.0,2.1,lp(5.6,5.0,k),3.0,1.6,0);light(3,0,6)},
f_back(q,U,D){const k=sm(U/D),t=1.5;at(bus,0,0,-2.6);put(DR,3.2,-.4,{f:'joy',p:'wave',ry:-.5,talk:U<t});[K,P.a,P.b,P.c].forEach((p,i)=>{const x=-2.8+i*1.4,z=1.2;put(p,x,z,{s:.85,f:U>t?'shock':'happy',p:U>t?'gasp':'idle',ry:.4});ring(x,z,9,.8,U,t+i*.12,.03,i*3,1.0)});
 say('THANK YOU!',3.2,3.0,-.4,.1,.9,t);cam(.2,2.4,lp(9.4,8.8,k),.2,1.4,0);light(0,-1,9)},
x_end(q,U,D){const k=sm(U/D),t=D-2.2,s=U>t&&U<t+.5;extras(2);ring(0,.2,30,1.5,U,-9,0,0,1.6);put(K,0,.2,{s:.85,f:U>t?'shock':'happy',p:U>t?'gasp':'idle',jump:s?.25:0,nod:s?.3:0});
 say('ACHOO!',.2,2.5,.2,t,.9,t+1.2);cam(0,2.0,lp(5.4,5.0,k),0,1.6,0);light(0,0,6)},
}}
