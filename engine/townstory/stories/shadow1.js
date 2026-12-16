/* In this town your shadow does your chores */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,out,sn,spring}=X,PI=Math.PI,ab=Math.abs,{cyl,sph,rm}=L;
const D=new T.MeshStandardMaterial({color:0x7a6bff,emissive:0x4a35e0,emissiveIntensity:.45,transparent:true,opacity:.82,roughness:.4}),sh=(k,o={})=>L.add(k,{skin:D,shirt:D,pants:D,hair:D,shoe:D,...o});
sh('sk',{cap:D});sh('sm',{top:1});sh('st',{bun:1});sh('st2',{bun:1});
/* shadows get plain white eyes */
const eyeM=new T.MeshBasicMaterial({color:0xffffff});for(const k of['sk','sm','st','st2']){const u=P[k].u;P[k].traverse(m=>{if(m.isMesh&&m!==u.fp&&m!==u.blob)m.material=D});for(const s of[-1,1]){const e=sph(u.hd,.085,0xffffff,s*.17,.42,.37,1,1.35,.35);e.material=eyeM;e.castShadow=false}}
const noface=(...ps)=>ps.forEach(p=>{p.u.fp.visible=false});
const kit=rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(kit,1.9,1.7,.1,0xffffff,0,3.3,-3.25);box(kit,1.65,1.45,.14,0x9fdcff,0,3.3,-3.25);
const sink=L.G();box(sink,3.2,1.15,1,0xffffff,0,.57,0);box(sink,3.3,.12,1.1,0x9a6a44,0,1.2,0);box(sink,1.2,.08,.7,0xc9d0e0,0,1.27,0);cyl(sink,.05,.05,.5,0x9aa4bb,0,1.5,-.35);const stackp=[];for(let i=0;i<7;i++)stackp.push(cyl(sink,.34,.28,.06,0xf4f7ff,-1.1,1.3+i*.08,0));for(let i=0;i<14;i++)sph(sink,.12+.05*(i%3),0xffffff,-.45+(i%7)*.15,1.36+(i%2)*.06,-.1+(i%3)*.12);
const plate=L.G();cyl(plate,.34,.28,.06,0xf4f7ff,0,0,0).rotation.x=PI/2;
const sofa=L.G();box(sofa,2.3,.5,1,0xff7fb5,0,.4,0,.14);box(sofa,2.3,1.0,.3,0xff7fb5,0,.85,-.4,.14);for(const s of[-1,1])box(sofa,.3,.8,1,0xf0629f,s*1.15,.55,0,.12);
const st=L.G();box(st,5,.9,2.4,0xb0753b,0,.45,0);box(st,5.2,.14,2.6,0xf0c48c,0,.95,0);for(let i=-5;i<6;i++)box(st,.42,.6,.08,i%2?0xffffff:0xe8483c,i*.46,.5,1.25);
const cls=rm(0xcdeac0,0xe0a765);box(cls,4.6,2.4,.12,0xb9774a,0,3,-3.2);plane(cls,4.3,2.1,textTex('DO NOT ASK','#2d6a4f','#e9fff2',900,440,130),0,3,-3.12);
const paper=(t,bg,fg,fs)=>{const g=L.G();box(g,1.3,1.6,.03,0xffffff,0,0,0,.004);plane(g,1.24,1.54,textTex(t,bg,fg,520,646,fs),0,0,.02);return g};
const ap=paper('A+','#ffffff','#2f9e44',330),cm=paper('C-','#ffffff','#e03131',330),nt=paper('DO IT|YOUR|SELF','#fff6d6','#25222f',150);
const bag=L.G();box(bag,.8,.6,.28,0xc4554a,0,.35,0,.08);box(bag,.3,.1,.08,0x7a4527,0,.72,0,.03);
const beach=L.G();box(beach,60,.3,40,0xf6dfa0,0,-.14,0);box(beach,80,.2,40,new T.MeshStandardMaterial({color:0x35b8ef,roughness:.15}),0,-.02,-26);const ump=L.G();cyl(ump,.05,.05,3.2,0xffffff,0,1.6,0);for(let i=0;i<8;i++){const g=new T.Mesh(new T.ConeGeometry(1.7,.75,4,1,false,i*PI/4,PI/4),X.mat(i%2?0xffffff:0xe8483c));g.position.y=3.3;g.castShadow=true;ump.add(g)}
const chair=L.G();box(chair,.95,.14,1.7,0x45bdf0,0,.5,.3,.04).rotation.x=.04;const bk=box(chair,.95,1.3,.14,0x45bdf0,0,1.0,-.7,.04);bk.rotation.x=-.5;
const broom=L.G();cyl(broom,.035,.035,1.7,0xb0753b,0,.85,0);box(broom,.5,.35,.18,0xffc629,0,.0,0,.05);
const or=X.reset;X.reset=()=>{or();for(const k in P)P[k].u.fp.visible=true};
const wash=(p,U,x,z,o)=>{put(p,x,z,{...o});p.u.LA.rotation.set(-1.15,0,.25);p.u.RA.rotation.set(-1.15+sn(U*13)*.18,0,-.25+sn(U*13)*.1);};
const nos=p=>{};
return{
s_rule(q,U,D){L.indoor();kit.visible=sink.visible=sofa.visible=plate.visible=true;sink.position.set(.55,0,-.6);wash(P.sk,U,.55,-1.5,{s:.95,nod:.2});noface(P.sk);plate.position.set(.2+sn(U*13)*.06,1.55,-.7);plate.rotation.set(.1,0,sn(U*13)*.2);sofa.position.set(-.95,0,1.2);sofa.rotation.y=.3;put(K,-.95,1.35,{s:.8,y:-.02,ry:.3,f:'smug',p:'hips'});K.u.LL.rotation.x=K.u.RL.rotation.x=-1.4;K.position.y=.1;cam(lp(.6,.1,sm(U/D)),2.4,lp(6.8,6.1,sm(U/D)),0,1.7,-.3);light(0,0,6)},
s_mayor(q,U,D){st.visible=true;st.position.set(0,0,-1.2);put(P.sm,0,-1.0,{y:1.02,s:1.0,p:'point',p2:'up',k2:(sn(U*3)+1)/2});noface(P.sm);put(P.mayor,1.35,-1.5,{y:1.02,s:.9,ry:-.3,f:'joy',tilt:.35,nod:.3});P.mayor.u.fp.visible=true;say('Zzz',1.4,3.9,-1.2,.5,.8);['a','b','c','d'].forEach((k,i)=>put(P[k],(i-1.5)*1.0,1.8,{s:.72,ry:PI,p:i%2?'up':'idle',jump:i%2?ab(sn(U*8+i))*.2:0}));cam(lp(.5,0,sm(U/D)),2.7,lp(7.4,6.7,sm(U/D)),.15,2.35,-1);light(0,0,7)},
s_two(q,U,D){L.indoor();cls.visible=true;put(P.st,-1.25,-1.6,{s:.95,p:'wave'});put(P.st2,1.25,-1.6,{s:.95,p:'hips',tilt:.12});noface(P.st,P.st2);put(P.teacher,0,-.3,{f:U>1.9?'smug':'happy',look:U>1.9?1:0,p:'hips'});cam(lp(-.5,0,sm(U/D)),2.2,lp(6.0,5.1,sm(U/D)),0,2.0,-.7);light(0,0,6)},
s_grade(q,U,D){L.indoor();cls.visible=ap.visible=cm.visible=true;put(P.sk,.68,-.2,{s:.9});noface(P.sk);put(K,-.72,-.1,{s:.86,f:U>1.2?'grump':'worry',hy:U>1.2?.5:0});for(const[p,g,x]of[[P.sk,ap,.66],[K,cm,-.68]]){p.u.LA.rotation.set(-1.25,0,-.1);p.u.RA.rotation.set(-1.25,0,.1);g.position.set(x,1.02,.72);g.scale.setScalar(.62)}cam(0,2.0,lp(5.9,5.4,sm(U/D)),0,1.6,0);light(0,0,5)},
s_quit(q,U,D){const t=.6;bag.visible=true;const k=sm((U-t)/(D-t));const x=lp(.2,2.3,k);put(P.sk,x,-.2,{s:.92,ry:U<t?.1:1.2,walk:U>t?7:0});noface(P.sk);bag.position.set(x+.55,.35+ab(sn(U*7))*.05,.15);put(K,-1.0,.3,{s:.88,ry:.9,f:'shock',p:'plead'});cam(0,1.9,lp(5.6,5.2,sm(U/D)),.1,1.65,0);light(0,0,6)},
s_note(q,U,D){nt.visible=true;nt.position.set(0,2.2,.6);nt.rotation.set(0,sn(U*1.6)*.06,.03);put(K,-.95,-1.4,{s:.88,f:'flat',ry:.2});cam(0,2.15,lp(4.0,3.3,sm(U/D)),0,lp(2.0,1.95,sm(U/D)),0);light(0,0,5)},
s_dish(q,U,D){L.indoor();kit.visible=sink.visible=plate.visible=true;sink.position.set(0,0,.1);wash(K,U,0,-.8,{s:.92,f:'worry',nod:.25});plate.position.set(.5+sn(U*13)*.06,1.5,.1);plate.rotation.set(.1,0,sn(U*13)*.2);stackp.forEach((m,i)=>m.position.y=1.3+i*.08);if(U>.6)say('SPLASH',.9,2.6,.2,.6,.6);cam(lp(.4,0,sm(U/D)),2.3,lp(5.0,4.5,sm(U/D)),0,1.75,-.2);light(0,0,5)},
s_beach(q,U,D){L.indoor();X.clouds.visible=true;beach.visible=ump.visible=chair.visible=true;ump.position.set(1.15,0,-.8);ump.rotation.z=.12;chair.position.set(-.1,0,0);chair.rotation.y=.25;put(P.sk,-.1,-.15,{s:.95,y:-.22,ry:.25,lean:-.4,p:'hips',nod:.2});noface(P.sk);P.sk.u.LL.rotation.x=P.sk.u.RL.rotation.x=-1.5;cam(lp(-1.4,.2,sm(U/D)),2.0,lp(6.6,5.6,sm(U/D)),0,1.45,0);light(0,0,7)},
s_job(q,U,D){L.indoor();X.clouds.visible=true;beach.visible=ump.visible=true;ump.position.set(1.5,0,-1.2);put(P.sk,.75,0,{s:.95,ry:-.5,p:'point',p2:'shrug',k2:(U-1.2)*3});noface(P.sk);put(K,-.8,.2,{s:.88,ry:.6,f:U>1.3?'shock':'ask'});say('I HAVE A JOB FOR YOU',.3,2.95,.2,.7,.6);cam(0,2.0,lp(5.6,5.0,sm(U/D)),0,1.75,0);light(0,0,6)},
s_end(q,U,D){L.indoor();X.clouds.visible=true;beach.visible=ump.visible=chair.visible=broom.visible=true;ump.position.set(1.5,0,-1.4);chair.position.set(.75,0,-.5);chair.rotation.y=-.25;put(P.sk,.75,-.65,{s:.95,y:-.22,ry:-.25,lean:-.4,p:'up'});noface(P.sk);P.sk.u.LL.rotation.x=P.sk.u.RL.rotation.x=-1.5;const a=sn(U*6)*.25;put(K,-.8,.7,{s:.88,ry:.1,f:'flat',look:U>1.4?1:0});K.u.RA.rotation.set(-1.1,0,-.2+a*.3);K.u.LA.rotation.set(-.9,0,.25+a*.3);broom.position.set(-.75+a,.12,1.35);broom.rotation.set(.12,0,a*.6);cam(lp(.2,0,sm(U/D)),2.0,lp(5.7,5.0,sm(U/D)),0,1.6,0);light(0,0,6)},
}}
