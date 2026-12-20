/* Shared helpers for new town stories. const L=lib(X) then use L.*. Every set made with L.G() is hidden again before each frame.
 G() set group | rm(wall,floor,trim,tile) room | add(key,def) new character | sph cyl box shape plane textTex | sign(txt,w,h,bg,fg) group
 indoor() hide the town | night(k) dark sky, lights at k | dim(k) lights at k | lamp PointLight (position, intensity)
 stack(parent,n,{k,sway,y}) wobbly hat tower | grow(person,n0,[times],U) hats that pop on at times | lawn, plane_ (aeroplane), cloudsUp sets
 follow(lastShot) follow card on the last shot of a one part story (give that line tail 1.7 or more)
 board([[txt,color],...],k) chalkboard at the top of this frame, for learning stories (k 0..1 pops it in); no bubble above y 480 in that shot
 part(txt,last) pill at the top of every shot; last={shot,txt} shows a follow card on that shot */
export default X=>{
const {T,S,C,P,defs,person,light,box,shape,plane,grp,textTex,mat,spring,town,school,clouds,sn,sm}=X;
const all=[],pools=[];const G=(p=S)=>{const g=grp(p);if(p===S){g.visible=false;all.push(g)}return g};
const add=(k,d)=>{defs[k]=d;P[k]=person(d);return P[k]};
const sph=(p,r,c,x,y,z,a=1,b=1,d=1)=>{const m=shape(p,new T.SphereGeometry(r,24,18),c,x,y,z);m.scale.set(a,b,d);return m};
const cyl=(p,a,b,h,c,x,y,z)=>shape(p,new T.CylinderGeometry(a,b,h,56),c,x,y,z);
const glow=c=>new T.MeshBasicMaterial({color:c,fog:false});
function rm(wall,floor,trim=0xffffff,tile=0){const g=G(),w=[];w.push(box(g,12,.2,14,floor,0,-.1,1,.02),box(g,12,9,.2,wall,0,4.4,-3.4,.02),box(g,.2,9,14,wall,-4.2,4.4,1,.02),box(g,.2,9,14,wall,4.2,4.4,1,.02));w.slice(1).forEach(m=>m.castShadow=false);box(g,8.3,.35,.12,trim,0,.18,-3.26,.03);if(tile)for(let i=-4;i<5;i++)for(let j=-3;j<7;j++)if((i+j)%2)box(g,1,.02,1,tile,i,.005,j,.005).castShadow=false;return g}
function sign(txt,w,h,bg,fg,par=S,fs){const g=G(par),cw=640,ch=Math.round(640*h/w);plane(g,w,h,textTex(txt,bg,fg,cw,ch,fs||ch*.5),0,0,.05);box(g,w+.16,h+.16,.06,0xffffff,0,0,0,.02);return g}
/* hats */
const HC=[0xe8483c,0x3487ea,0xffc629,0x9a5be0,0x4fc255,0xff7fb5,0x25222f,0xff9a4d,0x12b5a6];
function hat(p,c,b){const h=grp(p);cyl(h,.6,.6,.06,c,0,0,0);cyl(h,.4,.36,.44,c,0,.24,0);cyl(h,.375,.37,.1,b,0,.08,0);return h}
const ST=new Map();
function stack(par,n,{k=1,sway=.035,y=.1,o=0}={}){let q=ST.get(par);if(!q){q=[];ST.set(par,q);pools.push(q)}while(q.length<n){const i=q.length;q.push(hat(i?q[i-1]:par,HC[(i+o)%9],HC[(i+o+4)%9]))}q.forEach((h,i)=>{h.visible=i<n;const l=i==n-1;h.position.y=(i?.46:y)+(l?Math.max(0,1-k)*1.3:0);h.rotation.set(0,0,sn(X.GT*3.1-i*.3)*sway);h.scale.setScalar(l?Math.max(.02,k):1)})}
function grow(p,n0,times,U,o={}){let n=n0,k=1;for(const t of times)if(U>t){n++;k=spring(U-t,17,9)}stack(p.u.hat,n,{k,...o})}
/* outdoor bits */
const lawn=G();box(lawn,240,1,240,0x86d860,0,-.5,0);for(let i=0;i<40;i++){const a=i*2.4,r=14+i*1.3,x=Math.cos(a)*r,z=sn(a)*r-6;if(Math.abs(x)<5&&z>-2)continue;box(lawn,.5,2,.5,0x9a6a44,x,1,z,.1);box(lawn,2.4,2,2.4,0x46b455,x,2.8,z,.5);box(lawn,1.6,1.3,1.6,0x5fca68,x,4.1,z,.4)}
const plane_=G(),prop=grp(plane_);sph(plane_,.5,0xffffff,0,0,0,.8,.8,2.4);box(plane_,4,.1,.8,0xe8483c,0,0,.1,.04);box(plane_,1.5,.08,.45,0xe8483c,0,.1,-1.05,.03);box(plane_,.1,.7,.5,0xe8483c,0,.4,-1.05,.03);sph(plane_,.3,0x9fdcff,0,.28,.4,1,.8,1.2);prop.position.z=1.25;box(prop,1.2,.12,.05,0x4a5068,0,0,0,.02);plane_.u={prop};
const cloudsUp=G();for(let i=0;i<22;i++){const a=i*2.4,x=Math.cos(a)*(8+i%4*2.5),z=-4+sn(a)*8;const m=new T.MeshBasicMaterial({color:0xffffff});for(let j=0;j<3;j++)box(cloudsUp,5-j,1.9-j*.3,2.4,m,x+j*2.1-2,(i*1.9)+(j%2)*.6,z-4,.85).castShadow=false}
const lamp=new T.PointLight(0xffdca6,0,14,1.3);S.add(lamp);
const lights=()=>S.children.filter(o=>o.isDirectionalLight||o.isHemisphereLight).sort((a,b)=>!!b.isDirectionalLight-!!a.isDirectionalLight); /* [0] = sun */
lights().forEach(l=>l.userData.i=l.intensity);
const sky=S.background,fogC=S.fog.color.getHex(),dark=new T.Color(0x18204a);
const dim=k=>lights().forEach(l=>l.intensity=l.userData.i*k);
let BD=null;const drawBoard=(g,W)=>{if(!BD||BD.k<.02)return;const fs=BD.fs;g.save();g.translate(W/2,300);g.scale(BD.k,BD.k);g.font=fs+'px P';g.textAlign='left';g.textBaseline='middle';const ws=BD.a.map(([t])=>g.measureText(t).width),gap=fs*.24,w=ws.reduce((a,b)=>a+b,0)+gap*(ws.length-1),bw=Math.max(300,w+fs*.9),h=fs*1.6;g.fillStyle='rgba(15,14,28,.3)';X.rr(-bw/2-12,-h/2+6,bw+24,h+20,36);g.fill();g.fillStyle='#b9774a';X.rr(-bw/2-12,-h/2-12,bw+24,h+24,36);g.fill();g.fillStyle='#24503f';X.rr(-bw/2,-h/2,bw,h,24);g.fill();let x=-w/2;BD.a.forEach(([t,c],i)=>{g.fillStyle=c||'#ffffff';g.fillText(t,x,fs*.07);x+=ws[i]+gap});g.restore()};
X.overlay=(g,s,U,D,W)=>drawBoard(g,W);
const L={G,add,sph,cyl,glow,rm,sign,hat,stack,grow,lawn,plane_,cloudsUp,lamp,dim,lights,HC,
 indoor(){town.visible=school.visible=clouds.visible=false},
 night(k=.35,c=0x18204a){dark.setHex(c);S.background=dark;S.fog.color.setHex(c);S.environmentIntensity=.42*k;clouds.visible=false;dim(k)},
 part(txt,last){X.overlay=(g,s,U,D,W,H)=>{const pill=(t,y,fs,bg,fg,k=1)=>{g.save();g.translate(W/2,y);g.scale(k,k);g.font=fs+'px P';const w=g.measureText(t).width+fs*1.1,h=fs*1.75;g.fillStyle='rgba(15,14,28,.3)';X.rr(-w/2,-h/2+10,w,h,h/2);g.fill();g.fillStyle=bg;X.rr(-w/2,-h/2,w,h,h/2);g.fill();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(t,0,fs*.07);g.restore()};if(txt)pill(txt,235,56,'#1b1a2b','#ffd928');if(last&&s==last.shot&&U>D-(last.hold||1.5))pill(last.txt,last.y||1500,last.fs||78,'#ea3a30','#fff',Math.max(.01,spring(U-D+(last.hold||1.5),15,9)));drawBoard(g,W)}}};
L.follow=(shot,txt="FOLLOW FOR TOMORROW'S RULE",o={})=>L.part(null,{shot,txt,fs:54,hold:1.5,...o});
L.board=(a,k=1,fs=130)=>{BD={a,k,fs}};
X.reset=()=>{BD=null;all.forEach(g=>{g.visible=false;g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.setScalar(1)});pools.forEach(q=>q.forEach(h=>h.visible=false));lamp.intensity=0;clouds.visible=true;S.background=sky;S.fog.color.setHex(fogC);S.environmentIntensity=.42;dim(1);L.onreset&&L.onreset()};
return L}
