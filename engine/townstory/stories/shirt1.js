/* In this town, your thoughts show up on your shirt */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,P,K,defs,box,grp,shape,plane,textTex,put,cam,light,say,sm,lp,sn,spring,extras,school}=X,PI=Math.PI;
L.add('aunt',{skin:0xffcb9c,shirt:0xff9a4d,pants:0x3f6f6a,hair:0x9a4f22,long:1});
L.add('baker',{skin:0xe5aa7c,shirt:0x7fb5ff,pants:0x5b6fae,hair:0x3a2620,sf:'st'});{const h=P.baker.u.hat;L.cyl(h,.42,.42,.3,0xffffff,0,.08,0);L.sph(h,.55,0xffffff,0,.45,0,1,.65,1)}
L.add('mayr',{skin:0xf5bd96,shirt:0x8d7be0,pants:0x34324a,top:1,sf:'st',boot:1,shoe:0x7a431f,hair:0x4a2f22});
/* thought printed on the shirt front, pops on at t0 */
const tees=[];L.onreset=()=>tees.forEach(g=>g.visible=false);
const tee=(p,txt,k=1)=>{const m=p.u.tee??={};let g=m[txt];if(!g){g=m[txt]=grp(p.u.up);g.position.set(0,.43,.25);const n=Math.max(...txt.split('|').map(s=>s.length)),r=txt.split('|').length;box(g,.86,.74,.03,0xffffff,0,0,0,.03);plane(g,.8,.68,textTex(txt,'#ffffff','#25222f',600,510,Math.min(165,900/n,430/r)),0,0,.022);tees.push(g)}g.visible=k>.01;g.scale.setScalar(Math.max(.01,k));return g};
const pk=(U,t)=>spring(U-t,15,9);
/* coat worn over the shirt */
const coat=grp(P.mayr.u.up);box(coat,1.0,1.3,.62,0x7a5235,0,.22,0,.12);box(coat,.1,1.2,.05,0x5a3a22,0,.22,.31,.02);for(const y of[.0,.3,.6])shape(coat,new T.SphereGeometry(.055,12,10),0xffe26b,.14,y,.33);for(const s of[-1,1])box(coat,.34,.4,.1,0x8f6443,s*.25,.72,.3,.05).rotation.z=s*.3;
const slv=[];for(const a of[P.mayr.u.LA,P.mayr.u.RA]){slv.push(box(a,.33,.46,.39,0x7a5235,0,-.14,0,.1),box(a.e,.32,.32,.37,0x7a5235,0,-.07,0,.09))}
const pile=L.G();box(pile,1.5,.35,1,0x7a5235,0,.17,0,.15);box(pile,1.0,.3,.8,0x8f6443,.1,.42,0,.13);
const cls=L.rm(0xcdeac0,0xe0a765);box(cls,4.6,2.1,.12,0xb9774a,0,3.6,-3.2);plane(cls,4.3,1.8,textTex('WHY IS THE|SKY BLUE?','#2d6a4f','#e9fff2',900,380,120),0,3.6,-3.12);
const par=L.rm(0xffd9e6,0xd9a066);for(let i=0;i<9;i++){const f=box(par,.5,.5,.05,[0xffc629,0x45bdf0,0x4fc255][i%3],-3+i*.75,4.1-Math.sin(i/8*PI)*.35,-3.2,.02);f.rotation.z=PI/4}
const bak=L.rm(0xffe3b8,0xd9a066,0xffffff,0xe8b780);box(bak,8,.16,.7,0x9a6a44,0,2.75,-3);box(bak,8,.16,.7,0x9a6a44,0,3.8,-3);for(let i=0;i<7;i++){L.sph(bak,.36,[0xd99a4e,0xc9823a][i%2],-2.7+i*.9,3.05,-2.9,1.1,.65,.8);L.sph(bak,.3,[0xffb3cf,0xfff3df,0x9a5a3a][i%3],-2.7+i*.9,4.1,-2.9,1,.75,1)}
const spoon=L.G();{const c=0xc9d0e0;L.sph(spoon,.2,c,0,.55,0,1,1.35,.35);box(spoon,.09,.75,.06,c,0,0,0,.03)}
const loaf=L.G();box(loaf,.95,.42,.42,0xa87a3c,0,0,0,.16);for(const x of[-.28,0,.28])box(loaf,.07,.1,.36,0xe8c48a,x,.2,0,.03).rotation.y=.4;for(const[x,y]of[[-.2,.05],[.22,-.05],[.36,.1]])L.sph(loaf,.07,0x6fae5a,x,y,.2,1,1,.4);
const sunb=L.G();{const m=new T.Mesh(new T.SphereGeometry(3.4,32,24),L.glow(0xffd83a));sunb.add(m);for(let i=0;i<12;i++){const r=new T.Mesh(new T.BoxGeometry(.6,1.8,.4),L.glow(0xffb52a)),a=i*PI/6;r.position.set(sn(a)*5,Math.cos(a)*5,0);r.rotation.z=-a;sunb.add(r)}}
const drops=[0,1,2,3].map(()=>{const g=L.G();L.sph(g,.07,0x7fd0ff,0,0,0,1,1.4,1);return g});
const ans=[['a','YES'],['b','WE DO'],['c','A LOT'],['d','YES!'],['e','OF|COURSE']];
const crowd=(z,f)=>ans.forEach(([k],i)=>{const x=(i-2)*.8;put(P[k],x,z-(i%2)*1.15,{y:i%2?.75:0,ry:-x*.06,f,p:'idle'})});
const step=L.G();box(step,5.2,.75,1.2,0xb0753b,0,.375,-1.15,.04);
const wear=v=>{coat.visible=v;slv.forEach(m=>m.visible=v)};
return{
t_rule(q,U,D){extras(3);put(P.a,-.6,0,{ry:.15,f:'joy',p:'idle',p2:'wave',k2:(U-.2)*5,talk:U>.4&&U<1.5});tee(P.a,'I FORGOT|YOUR|NAME');put(P.d,.65,0,{ry:-.15,f:U>q?'worry':'happy',p:'idle',react:q});const k=pk(U,q);tee(P.d,'SO DID I',k);say('HI, FRIEND!',-.4,2.75,.3,.3,.85,q);cam(lp(.2,0,sm(U/D)),2.0,lp(5.8,5.2,sm(U/D)),0,1.75,0);light(0,-1,6)},
t_teach(q,U,D){L.indoor();cls.visible=true;const a=U>q;put(P.teacher,0,-.5,{f:a?'worry':'joy',p:'idle',talk:U>.7&&!a,react:q});tee(P.teacher,'NO IDEA',pk(U,q));put(K,-.95,1.5,{s:.72,ry:PI-.3,p:'idle',p2:'up',k2:a?(1-(U-q)*4):1});cam(.15,2.1,lp(5.9,4.7,sm(U/D)),0,1.95,-.5);light(0,0,6)},
t_aunt(q,U,D){L.indoor();par.visible=true;const a=U>q;put(P.aunt,.4,0,{ry:-.1,f:'joy',p:'up',talk:U>.6&&!a,react:q});P.aunt.u.LA.rotation.set(0,0,-.12);P.aunt.u.LA.e.rotation.set(-.2,0,0);tee(P.aunt,'IT IS A|SPOON',pk(U,q));spoon.visible=true;spoon.position.set(1.02,2.6,.15);spoon.rotation.z=sn(U*5)*.12;put(K,-.9,.4,{s:.82,ry:.45,f:a?'flat':'happy',p:'hips'});cam(0,2.1,lp(5.9,5.2,sm(U/D)),0,1.95,0);light(0,0,5)},
t_bake(q,U,D){L.indoor();bak.visible=true;const a=U>q;put(P.baker,0,0,{f:a?'worry':'joy',p:'up',talk:U>.6&&!a,react:q});P.baker.u.LA.rotation.set(0,0,-.12);P.baker.u.LA.e.rotation.set(-.2,0,0);tee(P.baker,'IT IS|FROM MAY',pk(U,q));loaf.visible=true;loaf.position.set(.78,2.32,.2);loaf.rotation.z=.1+sn(U*4)*.05;cam(.15,2.15,lp(5.5,4.5,sm(U/D)),.1,2.05,0);light(0,0,5)},
t_coat(q,U,D){extras(2);wear(true);put(P.mayr,0,0,{f:U>1.2?'smug':'happy',p:'hips',walk:0});cam(lp(-.5,.1,sm(U/D)),2.1,lp(6.4,4.9,sm(U/D)),0,2.0,0);light(0,-1,6)},
t_guess(q,U,D){extras(2);wear(true);put(P.mayr,.0,-1.2,{f:'smug',p:'cross'});put(P.c,-.85,.6,{ry:PI-.5,f:'ask',p:'chin'});P.c.rotation.y=.35;tee(P.c,'IS HE|MAD?');put(P.b,.85,.6,{ry:-.35,f:'worry',p:'idle'});tee(P.b,'IS IT|ME?');P.c.u.RA.rotation.set(.04,0,.1);P.c.u.RA.e.rotation.set(-.2,0,0);P.c.u.LA.rotation.set(.04,0,-.1);P.c.u.LA.e.rotation.set(-.2,0,0);cam(0,2.1,lp(6.0,5.5,sm(U/D)),0,1.95,0);light(0,0,6)},
t_hot(q,U,D){school.visible=false;sunb.visible=true;sunb.position.set(1.2,15.5,-30);sunb.rotation.z=U*.5;sunb.scale.setScalar(1+sn(U*5)*.03);wear(true);put(P.mayr,0,0,{f:'worry',p:'idle',lean:.12,nod:.1,sq:.04+sn(U*7)*.02,tilt:sn(U*3)*.1});drops.forEach((g,i)=>{const v=(U*1.3+i*.25)%1;g.visible=true;g.position.set([-.5,.52,-.42,.46][i],2.35-v*1.1,.45);g.scale.setScalar(1-v*.4)});cam(0,1.7,lp(6.4,5.9,sm(U/D)),0,2.9,-1,52);light(0,-1,6)},
t_off(q,U,D){extras(1);const o=U>D-.75;wear(!o);pile.visible=o;pile.position.set(1.15,0,.6);pile.scale.y=1+.3*Math.exp(-(U-D+.75)*8);put(P.mayr,-.1,0,{f:o?'shock':'worry',p:o?'up':'fists',react:D-.75});cam(0,2.0,lp(5.6,5.1,sm(U/D)),0,1.95,0);light(0,0,6)},
t_read(q,U,D){extras(1);pile.visible=true;pile.position.set(1.3,0,-.2);wear(false);put(P.mayr,0,0,{f:'worry',nod:.12,p:'idle'});tee(P.mayr,'DOES|ANYBODY|LIKE ME?');const c=sm(U/(D*.8));cam(0,lp(2.0,1.7,c),lp(4.8,3.9,c),0,lp(1.85,1.3,c),0);light(0,0,5)},
t_quiet(q,U,D){step.visible=true;crowd(0,U>1?'worry':'shock');cam(lp(-.6,.4,sm(U/D)),2.3,lp(9.4,9.0,sm(U/D)),0,2.0,-.5);light(0,0,7)},
t_all(q,U,D){step.visible=true;crowd(0,U>q+.8?'joy':U>q?'happy':'worry');ans.forEach(([k,t],i)=>tee(P[k],t,pk(U,q+[.4,0,.6,.2,.75][i])));cam(0,2.3,lp(9.0,8.3,sm(U/D)),0,2.0,-.5);light(0,0,7)},
t_me(q,U,D){extras(1);wear(false);put(P.mayr,-.95,-.3,{ry:.5,f:'joy',p:'idle',hy:.3*sm(U*2)});tee(P.mayr,'THANK|YOU');put(P.d,.95,-.3,{ry:-.5,f:'happy',hy:-.3*sm(U*2)});tee(P.d,'YES!');put(K,0,.9,{s:.85,f:U>.9?'shock':'happy',look:U>.9?(sn(U*6)>0?1:-1):0,p:'cross'});cam(0,2.0,lp(6.4,5.6,sm(U/D)),0,1.8,0);light(0,0,6)},
t_end(q,U,D){extras(1);wear(false);const a=U>q;put(P.mayr,-.85,-.75,{ry:.35,f:a?'shock':'ask',react:a?q+.5:null,hy:.2});tee(P.mayr,a&&U>q+.9?'MY CAKE?':'THANK|YOU');put(K,.2,.75,{s:.9,f:a?'worry':'shock',p:'idle',react:q,look:U>q+.8?-1:0});tee(K,'I ATE|HIS|CAKE',pk(U,q));cam(0,1.95,lp(5.6,4.7,sm(U/D)),0,1.75,0);light(0,0,6)},
}}
