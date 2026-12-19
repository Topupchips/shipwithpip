/* Nobody leaves school until they pass math. Clue: the orange cap behind a book is in every class photo. */
import cast from './deskcast.js';
export default X=>{const L=cast(X),{T,S,P,K,box,grp,plane,textTex,put,cam,light,say,sm,lp,sn,out}=X,PI=Math.PI,{cyl,sph}=L,Y=P.mayor;
const W=0xeceef4;L.add('gp',{skin:0xffcb9c,shirt:0x4d7c4f,pants:0x6b4a35,hair:W,sf:'gl'});{const g=grp(P.gp.u.hd);g.position.set(0,.14,.36);box(g,.66,.2,.16,W,0,-.02,0,.07);box(g,.54,.42,.15,W,0,-.24,.01,.07)}
const bd=L.bd('7 x 8 = ?',190);
const ds=[...Array(4)].map(()=>{const g=L.G();box(g,1.1,.1,.7,0xd9974f,0,.9,0);for(const a of[-1,1])for(const b of[-1,1])box(g,.07,.9,.07,0x9aa4bb,a*.48,.45,b*.28);const p=box(g,.45,.02,.36,0xffffff,0,.96,0,.004);p.rotation.y=.15;return g});
const desk=(i,x,z)=>{ds[i].visible=true;ds[i].position.set(x,0,z)};
const cls=(k=.95)=>{L.cls(k);L.row.visible=false;bd.visible=true};
const pass=L.page('PASS',230),ban=L.sign('HE GOT|ONE RIGHT!',4.2,1.9,'#ffd34d','#b5331f',S,96);
const bag=L.G();box(bag,.95,.7,.4,0xb9774a,0,.42,0,.08);box(bag,.12,.72,.42,0x6b4020,-.25,.42,0,.02);box(bag,.12,.72,.42,0x6b4020,.25,.42,0,.02);box(bag,.36,.08,.08,0x6b4020,0,.86,0,.02);
/* spider web between bag and wall of dust */
const web=grp(bag),wm=new T.MeshBasicMaterial({color:0xffffff});for(let i=0;i<5;i++){const m=box(web,.015,.95,.015,wm,0,.47,0,.004);const h=grp(web);h.rotation.z=i*PI/8;h.add(m)}for(let r=1;r<4;r++)for(let i=0;i<4;i++){const a=(i+.5)*PI/8,m=box(web,.4*r*.29,.013,.013,wm,-sn(a)*r*.27,Math.cos(a)*r*.27,0,.004);m.rotation.z=a}web.position.set(.4,.1,.26);web.scale.setScalar(.8);
/* class photo: frame, back bench, label */
const fr=L.G(),C1=0x8a5432;box(fr,4.5,.28,.25,C1,0,4.2,0);box(fr,4.5,.28,.25,C1,0,-.05,0);for(const s of[-1,1])box(fr,.28,4.5,.25,C1,s*2.12,2.07,0);
const outer=L.G();{const w=0xe9dcc0;box(outer,20,12,.1,w,0,10.3,-.05);box(outer,20,12,.1,w,0,-6.15,-.05);for(const s of[-1,1])box(outer,12,6,.1,w,s*8.2,2.07,-.05);outer.children.forEach(m=>m.castShadow=false)}
const bench=L.G();box(bench,3.9,.75,.8,0xb9774a,0,.37,0);
const lab=['TEN YEARS AGO','FIFTY YEARS AGO','DAY ONE','TODAY'].map(t=>L.sign(t,2.7,.52,'#f2c14e','#4a2f22',S,62));
const sm1=new T.MeshBasicMaterial({color:0x9a6a2c,transparent:true,opacity:.3,depthWrite:false,fog:false}),sep=L.G();const sp=plane(sep,4.1,4.1,sm1,0,2.07,.02);sp.renderOrder=5;
const bricks=L.G();for(let j=0;j<4;j++)for(let i=0;i<6-j;i++)box(bricks,.62,.3,.4,i%2?0xf0744a:0xd9603a,i*.66-1.7+(j%2)*.2,.15+j*.32,0,.03);
const book=L.G();box(book,.86,.66,.1,0x3487ea,0,0,0,.03);plane(book,.7,.42,textTex('MATH','#3487ea','#ffffff',420,252,130),0,0,.056);
const fm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthTest:false,fog:false}),fl=L.G(),fp=plane(fl,30,30,fm,0,2,3);fp.renderOrder=20;
const rise=L.G();box(rise,8,.45,1.5,0xb0753b,0,.22,-2);box(rise,8,.9,.9,0x9a6030,0,.45,-2.75);
const flash=u=>{fl.visible=u>0&&u<.5;fm.opacity=u<.04?1:Math.max(0,1-u/.5)};
/* kx = the kid in the back row, x .95 */
const photo=(n,who,f,o={})=>{L.indoor();L.wall.position.z=-12.1;L.wall.visible=fr.visible=outer.visible=bench.visible=lab[n].visible=true;bench.position.set(0,0,-1.55);lab[n].position.set(0,4.9,.12);
 const op=[.12,.28,.45,0][n];if(op){sep.visible=true;sm1.opacity=op}
 put(P.teacher,-.95,-1.5,{y:.75,s:.86,f,p:'idle',settle:0});
 who.forEach((k,i)=>{if(i<4)put(P[k],[-1.35,-.46,.43,1.35][i],-.65,{s:.62,f:['happy','joy','happy','smug'][i],settle:0});else put(P[k],.02,-1.5,{y:.75,s:.66,f:'happy',settle:0});if(o.hat&&i!=1&&i<4)L.stack(P[k].u.hat,1,{o:i*2})});
 put(K,.95,-1.5,{y:.75,s:.7,f:o.kf||'happy',p:o.kp||'idle',settle:0,hy:0});if(!o.nobook){const d=o.drop||0;book.visible=true;book.position.set(.95,2.06-d*.66,-1.08);book.rotation.set(-.1,0,sn(X.GT*1.3)*.02);K.u.LA.rotation.set(lp(-2.0,-1.1,d),0,.1);K.u.RA.rotation.set(lp(-2.0,-1.1,d),0,-.1);K.u.LA.e.rotation.set(-.3,0,0);K.u.RA.e.rotation.set(-.3,0,0)}
 light(0,-1,6)};
const A=['a','b','c','d','x2'],B=['x1','x3','e','x2','a'],Z=['c','d','x1','b','e'];
return{
m_rule(q,U,D){cls();desk(0,-.8,1.3);desk(1,.85,1.1);rise.visible=true;
 put(K,-.8,.72,{s:.78,f:'happy',p:'idle',hy:.1});put(P.mail,.85,.5,{s:.93,f:'worry',p:'chin',nod:.12});put(P.gp,-1.15,-2.0,{y:.5,s:1,f:'flat',nod:.1});put(P.x2,1.2,-2.0,{y:.75,s:.95,f:'ask',p:'shrug'});put(P.teacher,.02,-2.5,{y:.85,s:.95,f:'flat',p:'hips'});
 cam(lp(.4,0,sm(U/D)),3.0,lp(8.1,7.3,sm(U/D)),0,2.35,-.6);light(0,-.5,7)},
m_mail(q,U,D){const z=lp(-9,.2,sm(U/(D*.75)));put(P.mail,0,z,{f:'joy',p:'up',run:U<D*.75?15:0,jump:U>=D*.75?Math.abs(sn(U*9))*.25:0,talk:1});const j=P.mail.u.b.position.y;pass.visible=true;pass.scale.setScalar(.62);pass.position.set(0,3.0+j,z+.1);pass.rotation.set(0,0,sn(U*14)*.08);
 put(P.b,-1.5,-1.6,{ry:.6,f:'joy',p:'up'});put(P.c,1.55,-1.9,{ry:-.6,f:'joy',p:'up'});cam(lp(.3,0,sm(U/D)),2.0,7.2,0,2.2,0);light(0,-1,7)},
m_may(q,U,D){ban.visible=true;ban.position.set(0,4.35,-1.2);ban.scale.setScalar(.8);ban.rotation.z=sn(U*5)*.03;const z=lp(-1.4,.1,sm(U/D));put(Y,0,z,{f:'smug',p:'wave',walk:8});
 [['a',-1.35,-1.3],['d',1.35,-1.3],['e',-1.5,-3],['x2',1.5,-3]].forEach(([k,x,dz])=>put(P[k],x,z+dz+.2,{s:.85,f:'joy',p:'up',walk:8}));cam(lp(-.4,.2,sm(U/D)),2.4,lp(8.6,8.0,sm(U/D)),0,2.6,-.4);light(0,-1,8)},
m_stay(q,U,D){cls(.8);put(P.teacher,-.35,.2,{f:'flat',p:'idle',p2:'hips',k2:(U-1)*3,nod:lp(0,.2,sm((U-D+1)*2)),look:U>D*.5?1:0,hy:U>D*.5?.25:0});bag.visible=true;bag.position.set(.85,0,.5);bag.rotation.y=-.2;bag.scale.setScalar(1.15);cam(lp(.5,.1,sm(U/D)),2.0,lp(6.8,5.7,sm(U/D)),.1,1.75,0);light(0,0,6)},
m_ten(q,U,D){photo(0,A,'flat');flash(U);cam(0,2.1,lp(9.0,8.5,U/D),0,1.95,0)},
m_fifty(q,U,D){photo(1,B,'happy');flash(U);cam(0,2.1,lp(9.0,8.5,U/D),0,1.95,0)},
m_day(q,U,D){photo(2,Z,'joy',{hat:1});bricks.visible=true;bricks.position.set(0,.9,-2.6);bricks.scale.setScalar(1.25);flash(U);cam(0,2.1,lp(9.0,8.2,U/D),0,1.95,0)},
m_tired(q,U,D){cls(.8);const b=U>D*.5;put(K,-.8,.5,{s:.85,ry:.55,f:b?'ask':'worry',p:'idle',p2:'plead',k2:U*3,talk:U>.4&&!b,nod:-.1});put(P.teacher,.75,.1,{ry:-.45,f:b?'worry':'flat',p:'idle',p2:'chin',k2:(U-D*.5)*4,talk:b&&U<D-.8,nod:.18,look:b?-1:0});cam(lp(-.3,.1,sm(U/D)),2.1,lp(6.3,5.6,sm(U/D)),0,1.85,0);light(0,0,6)},
m_back(q,U,D){const c=U/D,n=c<.34?0:c<.67?1:2;photo(n,[A,B,Z][n],['flat','happy','joy'][n],{hat:n==2});const t=U-[0,.34,.67][n]*D;if(n)flash(t+.12);const k=sm(c*1.1);cam(lp(.2,.95,k),lp(2.1,2.15,k),lp(7.2,3.0,k),lp(.2,.95,k),lp(2.1,2.15,k),-1.2)},
m_me(q,U,D){const d=out((U-q)/.45);photo(2,Z,'joy',{hat:1,drop:U>q?d:0,kf:U>q?'joy':'happy'});cam(.95,2.15,lp(2.7,1.75,sm(U/D)),.95,lp(2.2,2.15,sm(U/D)),-1.2)},
m_quiz(q,U,D){cls();desk(0,-.75,1.0);put(K,-.75,.42,{s:.85,ry:.3,f:'shock',p:U<.9?'gasp':'idle',p2:'chin',k2:(U-D+1.2)*4,look:1});put(P.teacher,.75,.3,{ry:-.5,f:'worry',p:'plead',talk:U>.2&&U<D-1.1,lean:.12});cam(lp(.3,0,sm(U/D)),2.4,lp(7.2,6.3,sm(U/D)),0,2.25,-.4);light(0,0,6)},
m_wrong(q,U,D){cls();const a=U>q;desk(0,-.75,1.0);put(K,-.75,.42,{s:.85,ry:.1,f:a?'joy':'ask',p:a?'up':'point',talk:U>.5&&!a});say('54!',-.7,2.5,.4,q-.5,1);const s=sm((U-q-.1)*2);put(P.teacher,.8,.1,{ry:-.2,f:a?'flat':'worry',p:a?'idle':'plead',nod:.45*s,lean:.15*s});cam(lp(.1,0,sm(U/D)),2.3,lp(6.3,5.8,sm(U/D)),0,2.1,-.3);light(0,0,6)},
m_cam(q,U,D){photo(3,['a','b','mail','c','d'],'flat',{nobook:1,kf:'joy',kp:'wave'});flash(U-q);cam(0,2.1,lp(8.6,9.0,U/D),0,1.95,0)},
}}
