/* In this town, nobody is allowed to say goodbye. Grandma made the rule. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,spring,extras}=X,PI=Math.PI,ab=Math.abs,{sph,cyl}=L,Y=P.mayor;
const W=0xeceef4;
L.add('gran',{skin:0xffcb9c,shirt:0x9a5be0,stripe:0xffc629,pants:0x5a5f74,hair:W,bun:1,sf:'gl'});
L.add('granY',{skin:0xffcb9c,shirt:0x9a5be0,stripe:0xffc629,pants:0x5a5f74,hair:0x9a4f22,bun:1});
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
L.add('dad',{skin:0xffcb9c,shirt:0x4fa3a0,pants:0x434a64,hair:0x5a3a22,sf:'gl'});
const ph=grp(P.dad.u.RA.e);ph.position.set(0,-.36,.1);box(ph,.14,.4,.1,0x25222f,0,0,0,.03);
/* sets */
const room=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);
const door=L.G();box(door,1.6,2.95,.08,0x9fdcff,0,1.47,0);box(door,1.6,.5,.09,0x86d860,0,.25,.01);for(const s of[-1,1])box(door,.16,3.15,.3,0xffffff,s*.88,1.57,0,.03);box(door,1.92,.18,.3,0xffffff,0,3.12,0,.03);
const leaf=grp(door);leaf.position.set(-.8,0,.1);box(leaf,1.55,2.9,.12,0xd1454f,.78,1.45,0,.04);sph(leaf,.08,0xffd34d,1.35,1.4,.1);
const bagS=L.G();box(bagS,.85,.62,.34,0x8a5432,0,.36,0,.08);box(bagS,.3,.08,.08,0x25222f,0,.74,0,.02);box(bagS,.87,.12,.36,0xe8b04a,0,.36,0,.02);
const win=L.G();box(win,2.0,1.7,.12,0xffffff,0,0,0,.03);const glass=box(win,1.75,1.45,.14,0x9fdcff,0,0,0,.01);box(win,.08,1.45,.16,0xffffff,0,0,0);
const snow=[...Array(14)].map((_,i)=>{const m=sph(win,.05,0xffffff,0,0,.1);return m});
const SG={};const sg=(t,x,y,z,k=1,w=2.4,h=.8,bg='#ffffff',fg='#3a2a5c',fs=96)=>{const g=SG[t+bg]??=L.sign(t,w,h,bg,fg,S,fs);g.visible=k>.01;g.position.set(x,y,z);g.scale.setScalar(Math.max(.01,k))};
const pod=L.G();box(pod,1.4,1.4,.8,0x8a5432,0,.7,0,.06);box(pod,1.55,.12,.95,0xb9774a,0,1.42,0,.03);
const chair=L.G();box(chair,1.1,.16,.9,0x8a5432,0,.62,0,.05);box(chair,1.1,1.3,.14,0x8a5432,0,1.2,-.45,.05);for(const s of[-1,1])for(const z of[-.35,.35])box(chair,.12,.62,.12,0x6b4020,s*.45,.31,z);
const sit=(p,x,z,o)=>{chair.visible=true;chair.position.set(x,0,z);put(p,x,z+.05,{...o,y:.02});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.4;p.u.LL.k.rotation.x=p.u.RL.k.rotation.x=1.3};
const sbag=L.G();box(sbag,1.15,.42,2.3,0x3487ea,0,.21,.55,.2);box(sbag,1.17,.1,1.5,0xffc629,0,.42,.95,.04);
const inBag=(p,x,z,o)=>{sbag.visible=true;sbag.position.set(x,0,z);sbag.rotation.y=o.ry||0;put(p,x,z,{...o,y:-.6});p.u.LL.rotation.x=p.u.RL.rotation.x=-1.5};
const tab=L.G();box(tab,6.2,.16,1.5,0xb9774a,0,1.1,0,.04);box(tab,6.3,.04,1.6,0xffffff,0,1.19,0,.01);for(const s of[-1,1])for(const z of[-.6,.6])box(tab,.14,1.1,.14,0x8a5432,s*2.9,.55,z);
const plates=[-2.4,-1.6,-.8,0,.8,1.6,2.4].map(x=>{const m=cyl(tab,.26,.26,.04,0xffffff,x,1.23,.25);return m});
const chairsB=[-2.4,-1.6,-.8,.8,1.6,2.4].map(x=>{const g=grp(tab);g.position.set(x,0,-1.05);box(g,.7,.12,.6,0x8a5432,0,.62,0,.04);box(g,.7,1.2,.1,0x8a5432,0,1.2,-.28,.04);for(const s of[-1,1])box(g,.1,.62,.1,0x6b4020,s*.28,.31,.2);return g});
const bed=L.G();box(bed,2.1,.5,3.2,0x8a5432,0,.3,0);box(bed,2,.3,3.1,0xffffff,0,.6,0,.1);box(bed,2.1,1.6,.2,0x8a5432,0,.9,-1.6,.08);box(bed,1.4,.3,.6,0xe9f2ff,0,.85,-1.1,.12);box(bed,2.1,.34,1.9,0xffc629,0,.72,.65,.12);
const pil=L.G();box(pil,.9,.3,.55,0xe9f2ff,0,0,0,.12);
const DAYS=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY'];
const home=()=>{L.indoor();room.visible=true};
const nite=(x,z)=>{home();L.night(.45,0x243070);L.lamp.position.set(x,2.8,z);L.lamp.intensity=14};
const gd=(o)=>{door.visible=true;door.position.set(1.3,0,-3.22);leaf.rotation.y=o==null?-1.25:o};
L.follow('b_end');
return{
b_rule(q,U,D){home();gd();const t=1.25,a=U>t;bagS.visible=true;bagS.position.set(2.05,0,-2.4);
 put(P.gran,1.3,-2.3,{f:a?'shock':'happy',p:a?'gasp':'wave',talk:U>.4&&U<t,react:t});
 if(!a)say('GOOD...',1.3,3.55,-2.2,.45,.85,t);
 put(K,-.9,.4,{ry:.45,f:a?'shock':'happy',p:a?'point':'wave',react:t,hy:a?.2:0});
 sg('NO|GOODBYES',-1.6,3.3,-3.25,a?spring(U-t,15,8):0,2.2,1.4,'#ea3a30','#ffffff',100);
 cam(lp(.3,0,sm(U/D)),2.4,lp(7.6,7.0,sm(U/D)),.1,1.95,-1);light(0,-1,7)},
b_gran(q,U,D){home();gd();const i=Math.min(5,Math.floor(U/(D-.7)*6));bagS.visible=true;bagS.position.set(2.0,0,-2.3);
 sg(DAYS[i],-1.3,3.5,-3.25,1,2.4,.8,'#ffffff','#3a2a5c',96);
 put(P.gran,1.3,-2.2,{f:'happy',p:i%2?'shrug':'wave',talk:1,ry:-.2});
 put(P.mom,-.6,-.6,{ry:.5,f:'flat',p:'cross',nod:.15});put(K,-1.8,.4,{s:.85,ry:.6,f:'flat',p:'idle',tilt:.15});
 cam(lp(.2,0,sm(U/D)),2.3,lp(7.2,6.6,sm(U/D)),0,2.0,-1.2);light(0,-1,7)},
b_sleep(q,U,D){home();const t=D-1.35,a=U>t;win.visible=true;win.position.set(1.4,2.6,-3.25);glass.material.color.setHex(a?0xd9e6f5:0x9fdcff);
 snow.forEach((m,i)=>{m.visible=a;m.position.set(sn(i*3.7)*.75,.65-((U*.5+i*.11)%1.3),.1)});
 sg(a?'DECEMBER':'JUNE',-1.3,3.5,-3.25,a?spring(U-t,15,8):1,2.4,.8,'#ffffff','#3a2a5c',96);
 inBag(P.c,.2,-.9,{f:'joy',p:a?'wave':'idle'});put(K,-1.7,.4,{s:.85,ry:.55,f:a?'flat':'happy',p:a?'cross':'idle'});
 cam(lp(.3,0,sm(U/D)),2.4,lp(7.2,6.7,sm(U/D)),0,1.7,-1);light(0,-1,7)},
b_mail(q,U,D){const z=lp(.6,-5.5,U/D);put(P.mail,.9,z,{ry:0,walk:4.5,f:'worry',p:'wave',hy:sn(U*2)*.2});
 put(P.gran,-1.3,.9,{ry:.55,f:'joy',p:'wave',talk:1});
 cam(0,2.3,lp(7.6,7.2,sm(U/D)),.1,1.8,-1.5);light(0,-1,9)},
b_mayor(q,U,D){pod.visible=true;pod.position.set(0,0,-1.6);put(Y,0,-2.2,{f:'shout',p:U%2>1?'point':'fists',talk:1});
 sg('SPRING SPEECH',0,4.6,-2.6,1,3.2,.8,'#ffd928','#3a2a5c',88);
 [['a',-1.5,.9],['b',0,1.3],['e',1.5,.9]].forEach(([k,x,z],i)=>put(P[k],x,z,{ry:PI+x*.15,nod:.45,tilt:sn(U*1.2+i)*.12,f:'flat'}));
 say('Z Z Z',1.7,3.0,1.0,.6,.7);
 cam(lp(.5,.1,sm(U/D)),2.6,lp(7.4,6.9,sm(U/D)),0,2.1,-1);light(0,-1,8)},
b_phone(q,U,D){home();const t=1.9,k=sm((U-t)*1.5);sit(P.dad,0,-.6,{f:U>t?'flat':'happy',p:'ear',nod:.5*k,tilt:.2*k,talk:U<t});
 if(U>t+.6)say('Z Z Z',1.0,3.4,-.4,t+.6,.75);
 cam(lp(.3,0,sm(U/D)),2.2,lp(6.4,5.8,sm(U/D)),0,1.7,-.5);light(0,0,6)},
b_ask(q,U,D){nite(0,1);gd();put(P.gran,1.1,-1.8,{ry:-.35,f:'happy',p:'idle'});bagS.visible=true;bagS.position.set(1.85,0,-1.9);
 put(K,-.7,-.3,{s:.85,ry:.55,f:'ask',p:'shrug',talk:U>.3&&U<D-.6});
 cam(lp(.2,0,sm(U/D)),2.1,lp(6.6,6.0,sm(U/D)),.1,1.8,-1);light(0,-1,6)},
b_idea(q,U,D){nite(0,2.5);gd();const t=.9;put(P.gran,.2,-1.2,{ry:-.1,f:U>t?'smug':'happy',p:U>t?'hips':'idle',talk:U>t+.3&&U<D-.7});
 cam(0,2.3,lp(5.4,4.7,sm(U/D)),.1,2.25,-1.2);light(0,-1,5)},
b_old(q,U,D){home();L.dim(.55);tab.visible=true;tab.position.set(0,0,-.8);chairsB.forEach(g=>g.visible=true);
 put(P.granY,0,-1.75,{f:'worry',p:'chin',hy:sn(U*.8)*.25});sg('LONG AGO',0,4.6,-3.25,1,2.6,.8,'#fff3c4','#3a2a5c',96);
 cam(lp(-.5,.4,U/D),2.7,lp(7.6,7.1,sm(U/D)),0,1.7,-1);light(0,-1,7)},
b_now(q,U,D){home();tab.visible=true;tab.position.set(0,0,-.8);chairsB.forEach(g=>g.visible=false);const j=U>.9;
 [[P.gran,0],[P.mom,-.95],[P.dad,.95],[P.mail,-1.9],[Y,1.95],[P.c,-2.75],[P.teacher,2.8]].forEach(([p,x],i)=>put(p,x,-1.75-(i%2)*.15,{s:p===Y?.95:1,f:'joy',p:j?'up':'idle',jump:j?ab(sn(U*7+i))*.18:0}));
 put(K,0,.9,{s:.8,ry:PI,p:'up'});
 cam(0,3.0,lp(8.6,8.0,sm(U/D)),0,2.0,-1.2);light(0,-1,8)},
b_room(q,U,D){home();bed.visible=true;bed.position.set(.8,0,-1.6);put(P.gran,.8,-2.35,{y:.28,f:'joy',p:'up',ry:-.1});P.gran.u.LL.rotation.x=P.gran.u.RL.rotation.x=-1.5;
 const x=lp(-.4,-2.4,sm(U/D));put(K,x,.6,{s:.85,ry:-1.2,walk:7,f:'happy',p:'plead'});pil.visible=true;pil.position.set(x-.3,1.15,.65);
 cam(0,2.4,lp(7.2,6.7,sm(U/D)),-.2,1.7,-1);light(0,-1,7)},
b_end(q,U,D){nite(0,1.8);gd(0);inBag(K,1.3,-2.6,{s:.9,f:'smug',p:'cross'});
 const k=sm((U-1.4)*2);put(P.gran,lp(-3.0,-1.7,k),-1.4,{ry:.5,f:'smug',p:'idle',lean:.1});bagS.visible=true;bagS.position.set(lp(-3.6,-2.3,k),0,-1.3);
 cam(0,2.2,lp(7.0,6.5,sm(U/D)),0,1.55,-1.2);light(0,-1,7)},
}}
