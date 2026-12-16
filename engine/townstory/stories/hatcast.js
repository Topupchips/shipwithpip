/* cast and sets shared by hats1 and hats2 */
import lib from './lib.js';
export default X=>{const L=lib(X),{P,defs,box,grp,shape,T,S,khat}=X;
L.add('mom',{skin:0xffcb9c,shirt:0xff7fb5,pants:0x5b6fae,hair:0x9a4f22,long:1});
L.add('dent',{skin:0xe5aa7c,shirt:0xf4f7ff,sleeve:0xf4f7ff,pants:0x9fd8e6,hair:0x2a1f1c,stripe:0x45bdf0,sf:'gl'});
L.add('plum',{skin:0xf5bd96,shirt:0x6a3fa0,pants:0x4a2c74,suit:1,sf:'st',boot:1,shoe:0x7a431f,hair:0x4a2f22});
const huge=L.huge=L.G();L.cyl(huge,8,8,.45,0x6a4bb0,0,.25,0);L.cyl(huge,5.3,4.7,8.6,0x6a4bb0,0,4.6,0);L.cyl(huge,4.92,4.86,1.5,0xe8483c,0,1.35,0);
L.crowd=(y0,z0,o={})=>['a','b','c','d','e','mail','teacher'].forEach((k,i)=>{const p=P[k];X.put(p,(i-3)*.95,z0-(i%2)*.8,{y:y0,jump:o.jump?Math.abs(Math.sin(X.GT*9+i*1.3))*.25:0,...o,jumpy:0});L.stack(p.u.hat,1+(i*2)%4,{o:i*2})});
return L}
