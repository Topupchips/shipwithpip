/* cast and sets shared by words1 and words2. L.tag(n,x,y,z,size) = word counter pill floating in the scene */
import lib from './lib.js';
export default X=>{const L=lib(X),{T,S,C,P,K,defs,box,grp,shape,plane,textTex,put}=X;
L.add('quin',{skin:0xe9bd98,shirt:0xffc629,pants:0x3b5ba8,hair:0x2a1f1c,long:1,stripe:0xffffff,shoe:0xffffff});
L.board=(txt,fs)=>{const s=L.sign(txt,1.75,1.15,'#ffffff','#25222f',S,fs);return s};
L.hold=(p,s,x,z,o={},y=1.35)=>{put(p,x,z,{...o});const k=o.s||1;p.u.LA.rotation.set(-1.25,0,-.15);p.u.RA.rotation.set(-1.25,0,.15);p.u.LA.e.rotation.set(-.2,0,.0);p.u.RA.e.rotation.set(-.2,0,0);s.visible=true;s.position.set(x,y*k,z+.82*k);s.scale.setScalar(k);s.rotation.set(-.08,0,Math.sin(X.GT*2)*.015)};
L.cls=L.rm(0xcdeac0,0xe0a765);box(L.cls,4.6,2.4,.12,0xb9774a,0,3,-3.2);plane(L.cls,4.3,2.1,textTex('2 + 2 = ?','#2d6a4f','#e9fff2',900,440,170),0,3,-3.12);
const st=L.stage=L.G();box(st,5,.9,2.4,0xb0753b,0,.45,0);box(st,5.2,.14,2.6,0xf0c48c,0,.95,0);for(let i=-5;i<6;i++)box(st,.42,.6,.08,i%2?0xffffff:0x6a3fa0,i*.46,.5,1.25);
const mic=L.mic=L.G();L.cyl(mic,.03,.03,1.5,0x4a5068,0,.75,0);L.sph(mic,.13,0x25222f,0,1.55,0);L.cyl(mic,.25,.28,.06,0x4a5068,0,.03,0);
const tags=[];L.tag=(t,x,y,z,s=1,bg='#1b1a2b',fg='#ffd928')=>tags.push([String(t),new T.Vector3(x,y,z),s,bg,fg]);
L.tagged=()=>{const prev=X.overlay;X.overlay=(g,s,U,D,W,H)=>{for(const[t,v,k,bg,fg]of tags){const q=v.clone().project(C);const fs=72*k;g.font=fs+'px P';const w=g.measureText(t).width+fs*.9,h=fs*1.5;const x=Math.max(w/2+24,Math.min(W-w/2-24,(q.x+1)/2*W)),y=Math.max(350,(1-q.y)/2*H);g.fillStyle='rgba(15,14,28,.3)';X.rr(x-w/2,y-h/2+8,w,h,h*.3);g.fill();g.fillStyle=bg;X.rr(x-w/2,y-h/2,w,h,h*.3);g.fill();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y+fs*.07)}prev&&prev(g,s,U,D,W,H)}};
L.onreset=()=>{tags.length=0};
L.crowd=(z,o,only=7)=>['a','b','c','d','e','mail','teacher'].slice(0,only).forEach((k,i)=>put(P[k],(i-3)*.92,z-(i%2)*.75,typeof o=='function'?o(i):o));
return L}
