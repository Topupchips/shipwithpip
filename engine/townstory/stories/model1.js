/* MIND BENDER: grandpa's model of our town has a tiny me in it, who does everything I do, at the same moment. So whatever happens to the model happens to us, from someone above. */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,P,K,box,put,cam,light,say,sm,lp,sn,plane,textTex}=X,PI=Math.PI,{sph,cyl}=L;
L.add('gpa',{skin:0xf2c29b,shirt:0x6f8fb8,stripe:0xffffff,pants:0x5a4a3a,hair:0xeceef4,sf:'gl'});
const kd=X.defs.kid,gd=X.defs.gpa;L.add('mk',{...kd});L.add('mg',{...gd});
const GP=P.gpa,MK=P.mk,MG=P.mg,Y0=1.12;
const at=(g,x,y,z,ry=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,0);g.scale.setScalar(Math.max(.01,s))};
/* garage */
const gar=L.rm(0xc6d2dc,0x9aa0aa,0xffffff);{box(gar,8.4,.25,.25,0x9a6a44,0,4.3,-1,.03);box(gar,8.4,.25,.25,0x9a6a44,0,4.3,1.5,.03);for(const x of[-2.6,-1.6,2.4,3.2])box(gar,.6,.08,.5,0x8a5432,x,2.6,-3.1,.02);box(gar,2.2,1.4,.1,0x9fdcff,-2.6,3.4,-3.28,.03);box(gar,1.2,1.8,.6,0xe8483c,3.2,.9,-2.9,.06)}
const bench=L.G();box(bench,3.7,.14,2.5,0x9a6a44,0,.98,0,.04);for(const a of[-1,1])for(const b of[-1,1])box(bench,.16,.92,.16,0x7a4a2c,a*1.7,.46,b*1.1,.03);
/* the model */
const mdl=L.G();box(mdl,3.4,.08,2.2,0x86d860,0,1.08,0,.02);box(mdl,.32,.012,2.2,0x70778a,0,1.125,0,.004);
const HS=[[-.45,-.75,0xffc629],[-1.2,-.75,0x3487ea],[-.45,-.15,0xff7fb5],[-1.2,-.15,0x9a5be0],[1.25,.1,0xffffff],[1.25,.65,0xff9a4d]];
const house=(g,x,z,c)=>{box(g,.32,.26,.3,c,x,Y0+.13,z,.02);const r=box(g,.19,.19,.33,0xb5331f,x,Y0+.26,z,.01);r.rotation.z=PI/4;box(g,.08,.12,.01,0x7a4a2c,x,Y0+.06,z+.155,.004)};
HS.forEach(([x,z,c])=>house(mdl,x,z,c));
/* tiny school */
const msch=L.G(mdl);msch.position.set(.75,Y0,-.7);box(msch,.8,.34,.38,0xf0744a,0,.17,0,.02);box(msch,.84,.04,.42,0xfff3df,0,.35,0,.01);plane(msch,.46,.1,textTex('SCHOOL','#fff3df','#b5331f',512,112,80),0,.25,.195);
/* grandpa's tiny garage, open at the front */
const mg=L.G(mdl);mg.position.set(-1.05,Y0,.55);box(mg,.74,.01,.5,0x9aa0aa,0,.005,0,.002);box(mg,.74,.42,.02,0xc6d2dc,0,.21,-.25,.003);for(const s of[-1,1])box(mg,.02,.42,.5,0xc6d2dc,s*.37,.21,0,.003);
box(mg,.32,.012,.18,0x9a6a44,0,.1,-.02,.003);for(const a of[-1,1])box(mg,.012,.1,.012,0x7a4a2c,a*.14,.05,-.02,.002);box(mg,.28,.008,.15,0x86d860,0,.11,-.02,.002);
const mlad=L.G(mg);for(const s of[-1,1])box(mlad,.01,.34,.01,0xb0b6c0,s*.04,.17,0,.002);for(let i=1;i<6;i++)box(mlad,.08,.006,.01,0xb0b6c0,0,i*.06,0,.002);mlad.position.set(.22,0,-.2);
/* bus stop corner, the toy lamp */
const tlamp=L.G();cyl(tlamp,.012,.012,.3,0x4a5068,0,.15,0);const tlb=sph(tlamp,.035,0,0,.31,0);tlb.material=L.glow(0xffe08a);
const tstop=L.G(mdl);tstop.position.set(.45,Y0,.75);box(tstop,.26,.03,.08,0x3487ea,0,.07,0,.005);for(const a of[-1,1])box(tstop,.02,.06,.06,0x4a5068,a*.1,.03,0,.003);
/* drips and flood */
const DP=[...Array(6)].map(()=>{const g=L.G();sph(g,.045,0x5fb8ff,0,0,0,1,1.5,1);return g});
const drips=(x,z,y0,y1,U,n=6,v=2.4)=>DP.slice(0,n).forEach((g,i)=>{const f=((U*v+i/n)%1);at(g,x+sn(i*3.1)*.08,lp(y0,y1,f),z+Math.cos(i*2.3)*.06)});
const flood=L.G();box(flood,1.1,.02,.7,0x5fb8ff,0,0,0,.005);
/* real street bits */
const rlamp=L.G();box(rlamp,.18,3.4,.18,0x4a5068,0,1.7,0,.04);box(rlamp,.7,.12,.3,0x4a5068,-.25,3.4,0,.03);const rlb=sph(rlamp,.18,0,-.5,3.25,0);rlb.material=L.glow(0xffe08a);
const rstop=L.sign('BUS',.9,.6,'#3487ea','#ffffff');const rbench=L.G();box(rbench,1.8,.12,.5,0x3487ea,0,.5,0,.03);for(const a of[-1,1])box(rbench,.1,.5,.4,0x4a5068,a*.8,.25,0,.02);
const cloud=L.G();for(let i=0;i<7;i++)sph(cloud,1.6+(i%3)*.4,0x9aa4bb,(i-3)*1.5,sn(i*2.1)*.4,Math.cos(i*1.7)*.8,1,.7,1);
const RG=L.G(),RD=[...Array(70)].map(()=>box(RG,.05,.5,.05,0x7cc6ff,0,0,0,.02));RD.forEach(m=>m.castShadow=false);
const rain=(cx,cz,w,d,ytop,ybot,U,v=9)=>{at(RG,0,0,0);RD.forEach((m,i)=>{m.position.set(cx+((i*37.31)%w)-w/2,ytop-((U*v+i*.731)%(ytop-ybot)),cz+((i*13.7)%d)-d/2)})};
/* giant hands */
const mkHand=c=>{const g=L.G();box(g,3.2,.7,3.4,c,0,0,0,.3);for(let i=0;i<4;i++)box(g,.7,.6,2.4,c,-1.15+i*.77,0,-2.7+Math.abs(i-1.5)*.25,.28);const t=box(g,.8,.6,1.8,c,2.0,0,.2,.28);t.rotation.y=-.6;return g};
const hk=mkHand(kd.skin),hg=mkHand(gd.skin);
const ladder=L.G();for(const s of[-1,1])box(ladder,.1,3.4,.1,0xb0b6c0,s*.4,1.7,0,.02);for(let i=1;i<7;i++)box(ladder,.8,.06,.1,0xb0b6c0,0,i*.5,0,.02);
/* scene helpers */
const garage=(o={})=>{L.indoor();gar.visible=true;at(bench,0,0,0);at(mdl,0,0,0);if(o.lamp){at(tlamp,.62,Y0,.75)}};
const minis=(o={})=>{put(MK,-1.12,.42,{s:.1,y:Y0+.01,f:o.f||'happy',p:o.p||'idle',ry:o.ry||0});put(MG,-.96,.42,{s:.1,y:Y0+.01,f:o.gf||'happy',p:o.gp||'idle',ry:o.gry||0})};
const reach=(p,k=1,y=1.45)=>{p.u.LA.rotation.set(-y*k,0,.15*k);p.u.RA.rotation.set(-y*k,0,-.15*k);p.u.LA.e.rotation.set(0,0,0);p.u.RA.e.rotation.set(0,0,0)};
const street=()=>{at(rlamp,4.6,0,2,0);rlamp.visible=false};
L.follow('x_end','FOLLOW FOR THE NEXT ONE');
return{
g_rule(q,U,D){const k=sm(U/D);garage();minis();put(K,-.4,-1.75,{s:.85,f:'shock',p:'gasp',ry:.1,react:.3});put(GP,1.1,-1.75,{s:.9,f:'smug',p:'hips',ry:-.2,talk:U>.6&&U<2.2});
 cam(lp(.6,0,k),lp(3.8,3.2,k),lp(5.6,4.8,k),0,lp(1.4,1.6,k),-.4,52);light(0,0,6)},
g_rain(q,U,D){const k=sm(U/D);at(cloud,0,9.5,-35);rain(0,-35.5,11,6,8.5,.2,U);put(K,.9,2.6,{s:.85,f:'ask',p:'chin',ry:PI+.2,nod:-.25});X.extras(1);
 cam(lp(1.2,.6,k),2.6,lp(8.5,7.6,k),0,lp(3.4,3.8,k),-30,50);light(0,-20,30)},
g_tiny(q,U,D){const k=sm(U/D);garage();minis({f:'happy',p:'idle'});
 cam(lp(-.7,-1.05,k),lp(1.9,1.33,k),lp(2.6,1.35,k),-1.05,lp(1.25,1.2,k),.4,46);light(-1,.4,3)},
g_wave(q,U,D){const k=sm(U/D);garage();const w=U>.6;minis({p:w?'wave':'idle',f:'joy'});put(K,-1.0,-1.6,{s:.85,f:w?'joy':'happy',p:w?'wave':'idle',ry:0});
 cam(-1.05,1.5,lp(1.5,1.35,k),-1.05,1.6,-.8,62);light(0,0,5)},
g_lamp(q,U,D){const k=sm(U/D),t=D-1.4,d=sm((U-.4)/(t-.4));garage({lamp:U>t});if(U<=t){at(tlamp,.62,lp(Y0+.9,Y0,d),lp(-.6,.75,d))}put(K,.1,-1.6,{s:.85,f:'smug',p:'point',ry:.2,lean:.25,react:t});
 cam(lp(1.6,1.2,k),2.6,lp(4.6,4.0,k),.3,1.5,-.2,52);light(.5,.5,4)},
g_morn(q,U,D){const k=sm(U/D);street();rlamp.visible=true;at(rstop,3.6,2.4,1.6);at(rbench,3.4,0,.6,0);put(P.a,2.6,2.6,{f:'shock',p:'gasp',ry:.5,react:.5});put(P.b,1.7,3.4,{f:'shock',p:'up',ry:.6,react:.7});X.extras(1);
 cam(lp(-.6,0,k),2.4,lp(10,8.6,k),2.8,2.2,1.2,50);light(2,1,8)},
g_drip(q,U,D){const k=sm(U/D);garage();drips(.75,-.7,4.2,Y0+.36,U,6);put(K,.75,-1.75,{s:.85,f:U>1?'shock':'ask',p:U>1?'gasp':'chin',ry:.3,react:1,look:1});
 cam(lp(.2,.4,k),lp(2.0,1.8,k),lp(2.2,1.7,k),.6,1.7,-1.0,56);light(.7,-.7,3)},
g_shake(q,U,D){const k=sm(U/D);garage();const s=U>.8?.03*sn(U*45):0;mdl.position.x=s;mdl.rotation.z=s*.6;minis({f:'shock',p:'gasp',gf:'shock',gp:'gasp'});MK.position.x+=s;MG.position.x+=s;
 put(K,-.4,-1.5,{s:.85,f:'worry',p:'fists',ry:.1,lean:.15});put(GP,1.1,-1.55,{s:.9,f:'worry',p:'fists',ry:-.2,lean:.15});X.shake=U>.8?.03:0;cam(0,3.0,lp(4.6,4.1,k),0,1.4,-.3,52);light(0,0,6)},
g_flood(q,U,D){const k=sm(U/D);garage();drips(.75,-.7,4.2,Y0+.36,U,6);at(flood,.75,Y0+lp(.01,.12,k),-.7);L.board([['8 HOURS','#ffd928'],['LEFT','#ffffff']],sm(U*3),110);
 cam(lp(.2,.5,k),lp(2.4,2.1,k),lp(2.2,1.7,k),.7,1.25,-.6,52);light(.7,-.7,3)},
g_hold(q,U,D){const k=sm(U/D);garage();L.night(.4);L.lamp.position.set(.5,3.2,.8);L.lamp.intensity=10;drips(.45,-.75,4.2,1.5,U,6);
 put(K,.15,-1.55,{s:.85,f:'flat',p:'idle',ry:.15,lean:.12});reach(K,1,1.5);put(GP,1.05,-1.55,{s:.9,f:'happy',p:'idle',ry:-.2,lean:.12});reach(GP,1,1.5);
 cam(lp(-.4,-.1,k),2.6,lp(4.4,3.9,k),.6,1.7,-.7,52);light(0,0,6)},
g_his(q,U,D){const k=sm(U/D);garage();L.night(.4);L.lamp.position.set(-.8,2.4,1.2);L.lamp.intensity=8;
 put(MK,-1.12,.42,{s:.1,y:Y0+.01,f:'flat',p:'idle'});reach(MK,1,1.5);put(MG,-.96,.42,{s:.1,y:Y0+.01,f:'happy',p:'idle'});reach(MG,1,1.5);
 cam(-1.05,lp(1.4,1.36,k),lp(1.45,1.2,k),-1.04,1.24,.4,46);light(-1,.4,3)},
g_stop(q,U,D){const k=sm(U/D);street();at(cloud,lp(0,-30,sm(U/D*1.3)),9.5,-35);put(K,-.6,2.6,{s:.85,f:'joy',p:'up',ry:PI-.2,react:1.2});put(P.a,1.0,2.2,{f:'shock',p:'gasp',ry:PI+.3});X.extras(1);
 cam(lp(1.2,.6,k),2.6,lp(8.5,7.6,k),0,3.6,-30,50);light(0,-20,30)},
g_up(q,U,D){const k=sm(U/D);put(K,-.5,1,{s:.85,f:U>1.2?'shock':'ask',p:U>1.2?'gasp':'idle',ry:lp(0,.3,k),nod:lp(0,-.5,sm((U-.8)*2)),react:1.4});put(GP,.6,1,{s:.9,f:U>1.4?'shock':'happy',p:'idle',ry:-.2,nod:lp(0,-.5,sm((U-1)*2))});
 cam(0,lp(2.0,1.3,k),lp(5.2,4.6,k),0,lp(1.9,2.6,k),0,52);light(0,0,6)},
g_hands(q,U,D){const k=sm(U/D);at(hk,-4.5,12,-37,.2,2.4);at(hg,4.8,12.4,-36,-.25,2.4);[hk,hg].forEach((h,i)=>{h.scale.x*=-1+2*i});rain(0,-36.5,22,9,40,13.2,U,11);
 put(K,-.6,4.0,{s:.85,f:'shock',p:'gasp',ry:PI+.2,nod:-.5});put(GP,.6,4.0,{s:.9,f:'shock',p:'idle',ry:PI-.2,nod:-.5});X.extras(1);
 cam(lp(.5,0,k),lp(2.2,3.4,k),lp(8.5,13,k),0,lp(10,12,k),-34,lp(54,64,k));light(0,-30,34)},
x_end(q,U,D){const k=sm((U-.3)/(D-.6));garage();at(ladder,2.0,0,-2.4);put(GP,2.0,-2.05,{s:.9,y:1.5,f:'joy',p:'up',ry:.2});put(K,1.2,-1.6,{s:.85,f:'joy',p:'idle',ry:.4});
 put(MK,-1.18,.42,{s:.1,y:Y0+.01,f:'joy',p:'idle',ry:.4});put(MG,-.83,.35,{s:.1,y:Y0+.17,f:'joy',p:'up',ry:.2});
 cam(lp(.6,-1.05,k),lp(2.6,1.42,k),lp(5.6,1.55,k),lp(.6,-1.0,k),lp(1.9,1.27,k),lp(-.8,.35,k),lp(52,46,k));light(0,0,6)},
}}
