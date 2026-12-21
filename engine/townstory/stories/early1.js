/* In this town, nobody is allowed to be early. Sam is early every day so he can hold the gate for Mo. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
L.add('theo',{skin:0xe5aa7c,shirt:0x4fc255,stripe:0xffffff,pants:0x3a4a7a,hair:0x2a1f1c,shoe:0xe8483c});
L.add('mo',{skin:0xffcb9c,shirt:0xff9a4d,pants:0x5a5f74,hair:0xd9a03a,shoe:0x3487ea});
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
/* school gate */
const gate=L.G();for(const s of[-1,1]){box(gate,.6,3.4,.6,0xc9714a,s*1.15,1.7,0,.05);box(gate,.75,.2,.75,0xffffff,s*1.15,3.45,0,.03);box(gate,3.6,1.5,.16,0x4a5068,s*3.2,.75,0,.03);for(let i=0;i<5;i++)box(gate,.1,1.8,.1,0x4a5068,s*(1.7+i*.75),.9,0)}
const gs=L.sign('SCHOOL',2.4,.66,'#ffd928','#3a2a5c',gate,110);gs.position.set(0,3.95,0);
const leaf=grp(gate);leaf.position.set(-.85,0,0);box(leaf,1.7,.12,.1,0x3487ea,.85,2.3,0,.03);box(leaf,1.7,.12,.1,0x3487ea,.85,.25,0,.03);for(let i=0;i<6;i++)box(leaf,.09,2.1,.09,0x3487ea,.15+i*.28,1.27,0,.02);
const gt=(x,z,o=0)=>{gate.visible=true;gate.position.set(x,0,z);leaf.rotation.y=o};
const SG={};const sg=(t,x,y,z,k=1,w=2.4,h=.8,bg='#ffffff',fg='#3a2a5c',fs=96)=>{const g=SG[t+bg]??=L.sign(t,w,h,bg,fg,S,fs);g.visible=k>.01;g.position.set(x,y,z);g.scale.setScalar(Math.max(.01,k))};
const bush=L.G();box(bush,2.3,1.5,1.4,0x46b455,0,.75,0,.4);box(bush,1.6,.7,1.2,0x5fca68,.1,1.55,0,.35);
const env=L.G();box(env,.62,.42,.05,0xffffff,0,0,0,.01);box(env,.1,.1,.06,0xe8483c,.2,.1,0,.01);
/* party */
const house=L.G();box(house,10,5,.2,0xffdd75,0,2.5,-2.6);box(house,1.5,2.7,.14,0xd1454f,1.6,1.35,-2.5);box(house,1.7,1.5,.12,0xffffff,-1.6,2.9,-2.5);box(house,1.45,1.25,.16,0xaee6ff,-1.6,2.9,-2.5);
const tab=L.G();box(tab,2.2,.12,1.1,0xffffff,0,1.05,0,.03);for(const s of[-1,1])for(const z of[-.4,.4])box(tab,.1,1.05,.1,0x8a5432,s*.95,.52,z);cyl(tab,.45,.45,.3,0xff7fb5,0,1.26,0);cyl(tab,.32,.32,.25,0xffffff,0,1.53,0);for(const x of[-.15,0,.15]){cyl(tab,.025,.025,.2,0xffc629,x,1.76,0);sph(tab,.04,0xff9a4d,x,1.89,0)}
const flakes=[...Array(40)].map((_,i)=>{const m=sph(S,.1,0xffffff,0,0,0);m.castShadow=false;m.visible=false;return m});
const snow=(U,x0,z0)=>flakes.forEach((m,i)=>{m.visible=true;m.position.set(x0+sn(i*7.3)*4,4.6-((U*.9+i*.137)%1)*4.6,z0+Math.cos(i*3.1)*2)});
const sw=L.G();box(sw,.5,.08,.4,0xe8b04a,0,0,0,.02);box(sw,.52,.06,.42,0x4fc255,0,.06,0,.01);box(sw,.5,.08,.4,0xe8b04a,0,.12,0,.02);
const or=L.onreset;L.onreset=()=>{or&&or();flakes.forEach(m=>m.visible=false);P.theo.u.RL.rotation.x=0};
/* Sam holds the gate with his foot */
const hold=(o={})=>{put(P.theo,.95,-.35,{ry:-.5,f:'grump',p:'fists',lean:-.08,...o});P.theo.u.RL.rotation.x=-.75};
L.follow('e_end',undefined,{y:1760});
return{
e_rule(q,U,D){gt(0,-2.2);const t=.8,a=U>t,x=a?-.3:lp(-1.05,-.3,U/t);
 put(K,x,.4,{s:.9,ry:a?.25:1.1,run:a?0:9,f:a?'shock':'joy',p:a?'gasp':'idle',react:t});
 sg('7:59',0,4.75,-2.2,1,1.4,.7,'#ffffff','#3a2a5c',110);
 sg('TOO EARLY',.9,2.6,-1.6,a?spring(U-t,15,8):0,2.4,.8,'#ea3a30','#ffffff',96);
 cam(lp(.3,0,sm(U/D)),2.3,lp(7.6,7.0,sm(U/D)),0,1.9,-1);light(0,-1,8)},
e_mail(q,U,D){bush.visible=true;bush.position.set(.2,0,-.6);put(P.mail,.25,-.6,{y:.3,f:'flat',ry:0,look:1});
 env.visible=true;env.position.set(-.55,1.62,-.05);env.rotation.z=.3;
 sg('8:59',-1.2,3.4,-2.2,1,1.6,.8,'#ffffff','#3a2a5c',110);
 cam(lp(.2,0,sm(U/D)),2.0,lp(6.0,5.4,sm(U/D)),0,1.6,-.8);light(0,-1,6)},
e_teach(q,U,D){gt(0,-2.3);const x=sn(U*1.3)*1.2;put(P.teacher,x,-.6,{ry:Math.cos(U*1.3)>0?1.4:-1.4,walk:4,f:'grump',p:'cross'});
 sg('OPENS AT 8',0,4.85,-2.3,1,2.6,.7,'#ffffff','#3a2a5c',90);
 put(P.a,-2.4,.4,{s:.62,ry:.3,f:'flat',p:'idle'});put(P.b,2.4,.6,{s:.62,ry:-.3,f:'flat',p:'idle'});
 cam(lp(.3,0,sm(U/D)),2.4,lp(8.2,7.5,sm(U/D)),0,2.2,-1.2);light(0,-1,8)},
e_party(q,U,D){L.indoor();L.lawn.visible=house.visible=tab.visible=true;tab.position.set(0,0,.2);const t=D-1.4,a=U>t;
 sg('TOO EARLY',1.0,3.35,-2.4,1,1.9,.6,'#ea3a30','#ffffff',80);
 [['a',-1.9,-.7],['b',-1.2,-1.2],['c',1.2,-1.2],['d',1.9,-.6],['e',-2.6,-1.4]].forEach(([k,x,z],i)=>{put(P[k],x,z,{s:.85,f:'joy',p:a?'up':'idle',ry:-x*.12,jump:a?ab(sn(U*7+i))*.15:0});L.stack(P[k].u.hat,1,{o:i*2})});
 put(K,0,1.3,{s:.85,f:a?'joy':'happy',p:a?'up':'idle'});L.stack(K.u.hat,1,{o:5});
 cam(0,2.6,lp(8.2,7.6,sm(U/D)),0,1.6,-.6);light(0,-1,8)},
e_theo(q,U,D){gt(0,-2.3);const days=['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY'],i=Math.min(4,Math.floor(U/(D-.6)*5));
 sg(days[i]+' 6:00',0,4.8,-2.3,1,3.2,.72,'#ffffff','#3a2a5c',84);
 put(P.theo,.35,-1.3,{f:'happy',p:'idle',nod:.1});
 cam(lp(.3,0,sm(U/D)),2.3,lp(7.4,6.8,sm(U/D)),0,2.0,-1.4);light(0,-1,8)},
e_snow(q,U,D){gt(0,-2.3);L.dim(.6);const t=D*.5;snow(U,0,-.8);
 put(P.theo,.35,-1.3,{f:'flat',p:U>t?'cross':'idle',tilt:sn(U*9)*.03});
 cam(lp(.2,0,sm(U/D)),2.2,lp(6.6,6.0,sm(U/D)),0,1.9,-1.3);light(0,-1,7)},
e_late(q,U,D){const z=lp(-6,0,U/D);put(P.mo,.3,z,{ry:0,walk:3,f:'flat',p:'idle',tilt:sn(U*3)*.08});
 sg('8:01',-1.1,3.6,-3,1,1.6,.8,'#ffffff','#3a2a5c',110);
 put(P.theo,2.2,-4,{s:.9,f:'joy',p:'wave'});gt(2.2,-4.8);
 cam(lp(-.2,.2,sm(U/D)),2.2,lp(7.4,6.8,sm(U/D)),.3,1.8,-1.5);light(0,-2,9)},
e_ask(q,U,D){gt(.2,-2.6);put(P.theo,.75,-1.2,{ry:-.35,f:'happy',p:'idle'});
 put(K,-.8,-.2,{s:.85,ry:.55,f:'ask',p:'shrug',talk:U>.3&&U<D-.6});
 cam(lp(.2,0,sm(U/D)),2.1,lp(6.6,6.0,sm(U/D)),0,1.8,-1.2);light(0,-1,6)},
e_door(q,U,D){const t=D-1.6,r=Math.max(0,U-t),o=r<=0?0:r<.4?lp(0,1.2,r/.4):r<.9?1.2:lp(1.2,0,Math.min(1,(r-.9)/.25));gt(0,-2.3,o);
 put(P.theo,1.5,-1.0,{ry:-.4,f:r>1.1?'shock':'smug',p:'point',talk:U<t});
 sg('OPEN 1 MINUTE',0,4.85,-2.3,1,3.0,.7,'#ea3a30','#ffffff',80);
 cam(lp(.3,0,sm(U/D)),2.4,lp(7.6,7.0,sm(U/D)),0,2.1,-1.4);light(0,-1,8)},
e_foot(q,U,D){gt(0,-.8,.55+sn(U*3)*.04);hold({tilt:sn(U*3)*.05});
 put(P.mo,-1.7,lp(-7,-4.5,U/D),{ry:0,walk:3,f:'flat',p:'idle'});
 cam(lp(1.4,.9,sm(U/D)),2.0,lp(6.6,6.0,sm(U/D)),.3,1.5,-1);light(0,-1,8)},
e_mo(q,U,D){gt(0,-.8,.55);hold({f:'happy',p:'idle'});const z=lp(-4,1.2,U/D);
 put(P.mo,-.15,z,{ry:0,walk:4,f:'happy',p:'wave'});
 cam(.3,2.2,lp(7.0,6.6,sm(U/D)),.2,1.6,-.8);light(0,-1,8)},
e_slow(q,U,D){gt(0,-.8,.55);hold({f:'smug',p:'idle'});
 put(P.mo,-.95,.7,{ry:.6,f:'joy',p:'shrug',talk:U<D-.6});
 cam(lp(.2,0,sm(U/D)),2.1,lp(6.4,5.8,sm(U/D)),0,1.6,-.4);light(0,-1,6)},
e_now(q,U,D){gt(0,-2.3);L.dim(.7);sg('6:00',0,4.75,-2.3,1,1.4,.7,'#ffffff','#3a2a5c',100);const x=lp(-2.6,-.6,Math.min(1,U/(D-.6)));
 put(P.theo,.6,-1.3,{f:'joy',p:'wave'});put(K,x,-.4,{s:.85,ry:U<D-.6?1.1:.3,walk:U<D-.6?6:0,f:'happy',p:'idle'});
 cam(lp(.2,0,sm(U/D)),2.2,lp(7.2,6.6,sm(U/D)),0,1.8,-1.2);light(0,-1,7)},
e_end(q,U,D){gt(0,-.8,.55);const k=sm((U-.6)*2);hold({f:k>.6?'joy':'grump',p:'idle'});
 put(K,-.55,.5,{s:.85,ry:.6,f:'joy',p:'idle'});K.u.RA.rotation.x=-1.3*k;
 sw.visible=true;sw.position.set(lp(-.2,.55,k),1.45,lp(.75,.1,k));
 cam(.2,2.0,lp(6.2,5.7,sm(U/D)),.2,1.6,-.4);light(0,-1,6)},
}}
