// Procedural cars. Bodies are lofted from cross-section curves; panel lines, two-tone paint,
// glass, lamps and vents are resolved per pixel so they stay sharp at any distance.
import * as T from 'three';
import {clamp,lerp,smooth} from './util.js';
import {patch,part,merge,box,cyl,uber,LAYER_NOREFL} from './render.js';
const PI=Math.PI;
// smooth keyframed curve
function key(k){return z=>{const n=k.length;if(z<=k[0][0])return k[0][1];if(z>=k[n-1][0])return k[n-1][1];let i=0;while(z>k[i+1][0])i++;
  const h=k[i+1][0]-k[i][0],t=(z-k[i][0])/h,s=(a,b)=>(k[b][1]-k[a][1])/(k[b][0]-k[a][0]),m=j=>{if(j===0)return s(0,1);if(j===n-1)return s(n-2,n-1);const a=s(j-1,j),b=s(j,j+1);return a*b<=0?0:2*a*b/(a+b)},m0=m(i)*h,m1=m(i+1)*h,t2=t*t,t3=t2*t;
  return(2*t3-3*t2+1)*k[i][1]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*k[i+1][1]+(t3-t2)*m1}}
/* Shapes: z runs from tail (-) to nose (+).
   w: widest half width, sh: shoulder height, fe: fender crest height, dk: centre deck height, sl: sill height, tk: waist tuck
   cb: cabin base half width, ct: roof half width, ry: cabin roof line, za/zb: cabin span */
const SHAPES={
 kurenai:{type:0,wb:[1.42,-1.24],wr:.355,ww:[.25,.33],arch:.42,axY:.355,
  w:key([[-2.28,.86],[-2.1,.96],[-1.5,1.015],[-1.0,1.0],[-.3,.955],[.5,.95],[1.2,1.0],[1.7,.985],[2.0,.9],[2.18,.74],[2.28,.52]]),
  sh:key([[-2.28,.66],[-1.6,.7],[-1,.68],[0,.62],[1,.63],[1.6,.62],[2,.49],[2.28,.36]]),
  fe:key([[-2.28,.87],[-2,.905],[-1.35,.94],[-.8,.87],[-.2,.78],[.6,.775],[1.1,.845],[1.42,.862],[1.75,.79],[2.05,.625],[2.28,.42]]),
  dk:key([[-2.28,.85],[-1.8,.9],[-1.2,.9],[-.6,.84],[.2,.8],[.9,.755],[1.3,.67],[1.8,.545],[2.1,.455],[2.28,.4]]),
  sl:key([[-2.28,.34],[-1.9,.24],[-1.6,.17],[1.8,.13],[2.1,.13],[2.28,.17]]),tk:key([[-2.28,.98],[-1.6,.99],[-.9,.93],[-.2,.895],[.5,.93],[1.2,.985],[2.28,.95]]),
  za:-1.62,zb:1.12,cb:key([[-1.62,.3],[-1.1,.6],[-.5,.77],[.2,.8],[.7,.74],[1.12,.6]]),ct:key([[-1.62,.14],[-1.1,.36],[-.5,.52],[.1,.56],[.5,.55],[1.12,.52]]),
  ry:key([[-1.62,.915],[-1.2,1.015],[-.7,1.13],[-.2,1.185],[.12,1.18],[.42,1.1],[.8,.925],[1.12,.755]])},
 tsubame:{type:1,wb:[1.3,-1.24],wr:.32,ww:[.215,.235],arch:.385,axY:.32,
  w:key([[-2.13,.74],[-2.0,.84],[-1.4,.915],[-.8,.9],[0,.875],[.7,.88],[1.3,.92],[1.7,.89],[1.98,.78],[2.13,.58]]),
  sh:key([[-2.13,.72],[-1.4,.74],[-.5,.72],[.7,.68],[1.5,.6],[2.13,.46]]),
  fe:key([[-2.13,.93],[-1.7,.985],[-1.2,.98],[-.5,.925],[.5,.89],[1.1,.865],[1.5,.8],[1.9,.69],[2.13,.54]]),
  dk:key([[-2.13,.95],[-1.7,1.0],[-1.2,.985],[0,.93],[.85,.91],[1.3,.85],[1.8,.71],[2.13,.55]]),
  sl:key([[-2.13,.36],[-1.8,.24],[-1.4,.19],[1.6,.17],[2.13,.2]]),tk:key([[-2.13,.97],[-1.3,.98],[-.2,.93],[.6,.95],[1.3,.985],[2.13,.95]]),
  za:-1.78,zb:.98,cb:key([[-1.78,.56],[-1.1,.7],[-.3,.75],[.4,.74],[.98,.66]]),ct:key([[-1.78,.42],[-1.1,.5],[-.3,.55],[.2,.54],[.98,.5]]),
  ry:key([[-1.78,1.0],[-1.35,1.12],[-.8,1.255],[-.25,1.3],[.1,1.275],[.5,1.12],[.98,.91]])},
 raijin:{type:2,wb:[1.34,-1.34],wr:.345,ww:[.265,.285],arch:.42,axY:.345,
  w:key([[-2.3,.84],[-2.2,.92],[-1.5,.98],[-.8,.93],[0,.9],[.7,.915],[1.35,.98],[1.8,.95],[2.14,.86],[2.31,.72]]),
  sh:key([[-2.3,.8],[-1.4,.82],[-.5,.79],[.7,.76],[1.5,.7],[2.31,.55]]),
  fe:key([[-2.3,1.0],[-1.9,1.04],[-1.3,1.035],[-.5,.985],[.6,.955],[1.2,.94],[1.7,.87],[2.1,.77],[2.31,.66]]),
  dk:key([[-2.3,1.03],[-1.8,1.06],[-1.2,1.04],[0,.98],[.8,.97],[1.3,.935],[1.9,.81],[2.31,.68]]),
  sl:key([[-2.3,.38],[-1.9,.25],[-1.4,.19],[1.7,.17],[2.31,.2]]),tk:key([[-2.3,.98],[-1.3,.985],[-.2,.95],[.6,.96],[1.3,.99],[2.31,.97]]),
  za:-1.72,zb:.92,cb:key([[-1.72,.62],[-1.1,.74],[-.3,.78],[.4,.77],[.92,.7]]),ct:key([[-1.72,.5],[-1.1,.56],[-.3,.6],[.2,.6],[.92,.56]]),
  ry:key([[-1.72,1.05],[-1.3,1.21],[-.8,1.345],[-.3,1.385],[.05,1.365],[.45,1.2],[.92,.965]])},
 kitsune:{type:3,wb:[1.42,-1.16],wr:.335,ww:[.24,.275],arch:.405,axY:.335,
  w:key([[-2.13,.7],[-2.0,.84],[-1.5,.95],[-1.0,.955],[-.2,.895],[.6,.885],[1.35,.95],[1.8,.9],[2.14,.72],[2.32,.45]]),
  sh:key([[-2.13,.7],[-1.4,.74],[-.5,.7],[.7,.65],[1.5,.58],[2.32,.38]]),
  fe:key([[-2.13,.86],[-1.7,.935],[-1.2,.965],[-.6,.9],[.4,.83],[1,.835],[1.42,.815],[1.85,.68],[2.32,.45]]),
  dk:key([[-2.13,.87],[-1.7,.94],[-1.2,.95],[0,.89],[.6,.87],[1.2,.8],[1.8,.63],[2.32,.45]]),
  sl:key([[-2.13,.36],[-1.8,.22],[-1.4,.16],[1.7,.14],[2.32,.17]]),tk:key([[-2.13,.97],[-1.3,.99],[-.2,.915],[.6,.94],[1.35,.985],[2.32,.95]]),
  za:-1.8,zb:.62,cb:key([[-1.8,.4],[-1.2,.62],[-.6,.72],[0,.735],[.62,.66]]),ct:key([[-1.8,.24],[-1.2,.44],[-.6,.51],[-.2,.52],[.62,.48]]),
  ry:key([[-1.8,.94],[-1.3,1.07],[-.8,1.19],[-.4,1.225],[-.1,1.195],[.25,1.04],[.62,.87]])},
};
const crv=(P,n)=>{const o=[],m=P.length-1,q=i=>P[clamp(i,0,m)];for(let i=0;i<=n;i++){const t=i/n*m,k=Math.min(m-1,t|0),f=t-k,a=q(k-1),b=q(k),c=q(k+1),d=q(k+2);
  // blend of B-spline and Catmull-Rom: soft panels with a defined shoulder
  o.push([0,1].map(j=>{const bs=((1-f)**3*a[j]+(3*f**3-6*f*f+4)*b[j]+(-3*f**3+3*f*f+3*f+1)*c[j]+f**3*d[j])/6,cr=.5*(2*b[j]+(c[j]-a[j])*f+(2*a[j]-5*b[j]+4*c[j]-d[j])*f*f+(3*b[j]-a[j]-3*c[j]+d[j])*f**3);return lerp(bs,cr,.45)}))}return o};
function loft(rings,closeEnds){ // rings: arrays of [x,y,z]; builds a smooth indexed surface
  const m=rings[0].length,pos=[],idx=[];for(const r of rings)for(const p of r)pos.push(...p);
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;idx.push(a,b,c,b,d,c)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g}
function bodyGeo(S,nz,nu){
  const z0=S===SHAPES.raijin?-2.3:S.type===0?-2.28:-2.13,z1=S.type===0?2.28:S.type===2?2.31:S.type===3?2.32:2.13,rings=[];
  const sec=z=>{const w=S.w(z),tk=S.tk(z),sl=S.sl(z),sh=S.sh(z),fe=S.fe(z),dk=S.dk(z);
    const half=crv([[w*.9,sl],[w*tk*.985,sl+.05],[w*tk,lerp(sl,sh,.45)],[w,sh],[w*.965,lerp(sh,fe,.68)],[w*.86,fe],[w*.62,lerp(fe,dk,.72)],[w*.32,dk],[0,dk+.008]],nu);half[half.length-1][0]=0;
    const L=half.map(([x,y])=>[x,y,z]);for(let i=half.length-2;i>=0;i--)L.push([-half[i][0],half[i][1],z]);const a=L[0],b=L[L.length-1];return[[0,sl-.01,z],[a[0]*.97,sl-.005,z],...L,[b[0]*.97,sl-.005,z],[0,sl-.01,z]]};
  const cap=(z,dir)=>{const base=sec(z),yc=(S.sl(z)+S.dk(z))/2,o=[];for(const[k,b]of[[.985,.018],[.95,.034],[.86,.05],[.62,.062],[.3,.068],[.02,.07]])o.push(base.map(p=>[p[0]*lerp(1,k,.96),yc+(p[1]-yc)*k,z+dir*b*(1-.35*(p[0]/S.w(z))**2)]));return o};
  rings.push(...cap(z0,-1).reverse());
  for(let i=0;i<=nz;i++){const t=i/nz,u=t-.055*Math.sin(t*2*PI)*1.6;rings.push(sec(lerp(z0,z1,u)))}
  rings.push(...cap(z1,1));return loft(rings)}
function cabinGeo(S,nz,nu){
  const rings=[];for(let i=0;i<=nz;i++){const t=i/nz,z=lerp(S.za,S.zb,t-.04*Math.sin(t*2*PI)),b=S.cb(z),c=S.ct(z),y1=S.ry(z),y0=Math.min(S.dk(z)-.09,y1-.03),h=y1-y0;
    const half=crv([[b,y0],[b*.99,y0+h*.22],[lerp(b,c,.42),y0+h*.56],[lerp(b,c,.88),y0+h*.86],[c*.8,y1-h*.025],[c*.42,y1],[0,y1+.004]],nu);half[half.length-1][0]=0;const L=half.map(([x,y])=>[x,y,z]);for(let k=half.length-2;k>=0;k--)L.push([-half[k][0],half[k][1],z]);rings.push(L)}
  return loft(rings)}

// ---- wheels
export const RIMS=['Kogarasu 10','Mesh RS','Star Five','Turbine','Deep Dish'];
function wheelGeo(S,rim,col,front,hi=1){
  const R=S.wr,w=S.ww[front?0:1],P=[],h=w/2,rr=R*.735,shape=(pts,c,m,r,g=0)=>P.push(part(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),hi?36:18).rotateZ(-PI/2),c,m,r,g));
  shape([[rr*.98,-h*.9],[R*.84,-h],[R*.94,-h*.98],[R*.99,-h*.84],[R,-h*.6],[R,-h*.42],[R*.985,-h*.4],[R*.985,-h*.35],[R,-h*.33],[R,-h*.03],[R*.985,-h*.02],[R*.985,h*.02],[R,h*.03],[R,h*.33],[R*.985,h*.35],[R*.985,h*.4],[R,h*.42],[R,h*.6],[R*.99,h*.84],[R*.94,h*.98],[R*.84,h],[rr*.98,h*.9]],'#0d0d0f',0,.82);
  shape([[rr*.93,-h*.86],[rr*.88,-h*.4],[rr*.86,h*.3],[rr*.93,h*.86]].reverse(),'#1a1a1d',.8,.45);shape([[rr*.93,h*.8],[rr*1.0,h*.9],[rr*1.015,h*.99],[rr*.985,h*1.02],[rr*.95,h*.96],[rr*.92,h*.8]],col,.92,.2);
  const spoke=(n,f)=>{for(let i=0;i<n;i++)for(const g of f(i))P.push(part(g.rotateX(i/n*2*PI),col,.92,.24))};
  // outer face is +x; spokes run along +y
  const sp=(y0,y1,w0,w1,d,x0,x1,tw=0,lean=0)=>{const g=new T.BoxGeometry(d,1,1,1,6,1),p=g.attributes.position;for(let k=0;k<p.count;k++){const t=p.getY(k)+.5,z=p.getZ(k)*lerp(w0,w1,t)*(p.getX(k)>0?.72:1);p.setXYZ(k,p.getX(k)+lerp(x0,x1,t)-.018*Math.sin(t*PI),lerp(y0,y1,t),z+lerp(0,lean,t)+tw*Math.sin(t*PI*.5))}g.computeVertexNormals();return g};
  const f=h*.82;
  if(rim===0)spoke(10,()=>[sp(.04,rr*.95,.03,.045,.026,f*.62,f*.96)]);
  else if(rim===1)spoke(12,()=>[sp(.045,rr*.95,.018,.016,.022,f*.6,f*.92,0,.085),sp(.045,rr*.95,.018,.016,.022,f*.6,f*.92,0,-.085)]);
  else if(rim===2)spoke(5,()=>[sp(.03,rr*.95,.085,.075,.034,f*.66,f*.98)]);
  else if(rim===3)spoke(14,()=>[sp(.045,rr*.95,.022,.038,.02,f*.66,f*.95,.05,.02)]);
  else{spoke(6,()=>[sp(.03,rr*.78,.06,.05,.03,f*.1,f*.3)]);shape([[rr*.74,h*.2],[rr*.82,h*.35],[rr*.95,h*.95]].reverse(),col,.95,.12);for(let i=0;i<24;i++)P.push(part(cyl(.006,.006,.012,6).rotateZ(PI/2).translate(h*.33,rr*.79,0).rotateX(i/24*2*PI),'#d9d9dc',.9,.2))}
  const hub=rim===4?h*.12:f*.62;P.push(part(cyl(.06,.075,.05,20).rotateZ(-PI/2).translate(hub,0,0),col,.9,.25),part(cyl(.028,.032,.03,16).rotateZ(-PI/2).translate(hub+.03,0,0),'#6d1028',.6,.25));
  if(hi)for(let i=0;i<5;i++)P.push(part(cyl(.008,.008,.02,6).rotateZ(PI/2).translate(hub+.028,.045,0).rotateX(i/5*2*PI),'#cfcfd4',.95,.2));
  // vented brake disc
  const dx=-h*.12;P.push(part(cyl(rr*.8,rr*.8,.026,40).rotateZ(PI/2).translate(dx,0,0),'#77787d',.95,.32),part(cyl(rr*.36,rr*.38,.05,20).rotateZ(PI/2).translate(dx,0,0),'#222226',.6,.5));
  if(hi)for(let i=0;i<30;i++)P.push(part(cyl(.0065,.0065,.029,5).rotateZ(PI/2).translate(dx,rr*(.5+.09*(i%3)),0).rotateX(i/30*2*PI),'#0b0b0c',.2,.8));
  return merge(P)}
const caliperGeo=(S,col)=>{const rr=S.wr*.735,g=new T.TorusGeometry(rr*.66,.04,8,14,PI*.42).rotateY(PI/2);g.scale(1.55,1,1);const L=new T.CylinderGeometry(rr*.83,rr*.83,.1,20,1,false,0,PI*.42).rotateZ(PI/2);return merge([part(g,col,.25,.3,.12)])};

// ---- fixed details: aero, lamps, mirrors, interior, exhaust
function trimGeo(S,L,hi){
  const P=[],t=S.type,K='#0e0e10',CF='#141417',zf=S.type===0?2.28:S.type===3?2.32:S.type===2?2.31:2.13,zr=S.type===0?-2.28:S.type===2?-2.3:-2.13,kit=L.kit,W=1;
  // wheel wells + underbody
  for(const[i,z]of S.wb.entries())for(const s of[1,-1]){const a=S.arch+.012,w=S.w(z);for(const flip of[1,-1]){const g=new T.CylinderGeometry(a,a,.34,32,3,true).rotateZ(PI/2).scale(flip,1,1).translate(s*(w-.21),S.axY,z),q=g.attributes.position;for(let k=0;k<q.count;k++)q.setY(k,clamp(q.getY(k),.13,topAt(S,Math.abs(q.getX(k)),q.getZ(k))-.05));P.push(part(g,'#060607',0,.95))}
    {const g=new T.CircleGeometry(a,28).rotateY(s*PI/2).translate(s*(w-.37),S.axY,z),q=g.attributes.position;for(let k=0;k<q.count;k++)q.setY(k,clamp(q.getY(k),.13,topAt(S,Math.abs(q.getX(k)),q.getZ(k))-.06));P.push(part(g,'#060607',0,.95))}
    // arch lip follows the opening, wider with the body kit
    const lip=new T.TorusGeometry(S.arch+.004,kit?.02:.011,8,40,PI*1.16).rotateZ(-PI*.08).rotateY(PI/2),p=lip.attributes.position;
    for(let k=0;k<p.count;k++){const zz=z+p.getZ(k),yy=S.axY+p.getY(k),sx=surfX(S,zz,yy);p.setXYZ(k,s*(sx+(kit?.014:.002)+p.getX(k)*.9),yy,zz)}lip.computeVertexNormals();P.push(part(lip,t===0?K:kit?CF:'#1a1a1d',.35,.25))}
  P.push(part(box(1.5,.04,3.9,0,.16,0),'#050506',0,.95));
  // splitter
  const fan=(z0,yy,dz,th,ext,c)=>{const sh=new T.Shape(),n=16;for(let i=0;i<=n;i++){const x=lerp(-1,1,i/n)*(S.w(z0)+.13+ext),q=Math.abs(i/n*2-1);const z=z0+dz-Math.pow(q,2.6)*.42;i?sh.lineTo(x,z):sh.moveTo(x,z)}sh.lineTo(S.w(z0-.4)*.95,z0-.55);sh.lineTo(-S.w(z0-.4)*.95,z0-.55);return part(new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false}).rotateX(PI/2).translate(0,yy,0),c,.1,.55)};
  P.push(fan(zf-.12,S.sl(zf-.1)-.0,.2+(kit?.06:0),.022,kit?.05:0,CF));
  if(kit)for(const s of[-1,1]){for(const[y,r]of[[.36,.12],[.47,.1]])P.push(part(box(.2,.012,.13,s*(S.w(zf-.32)-.0),y,zf-.36,s*.35,-.22,s*.22),CF,.3,.3));P.push(part(box(.018,.1,.3,s*(S.w(zf-.2)*.86),S.sl(zf)+.03,zf-.05,s*-.3),CF,.3,.3))}
  // side skirts
  for(const s of[-1,1]){const g=new T.BoxGeometry(1,1,1,1,1,16),p=g.attributes.position;for(let k=0;k<p.count;k++){const zz=lerp(S.wb[1]+S.arch+.05,S.wb[0]-S.arch-.05,p.getZ(k)+.5);p.setXYZ(k,s*(S.w(zz)*S.tk(zz)*.95+p.getX(k)*.16+(kit?.05:.015)),S.sl(zz)+.0+p.getY(k)*.045,zz)}if(s<0){}g.computeVertexNormals();P.push(part(g,CF,.3,.3));
    if(kit)P.push(part(box(.012,.13,.26,s*(S.w(S.wb[1]+S.arch+.12)*S.tk(-.6)+.06),S.sl(0)+.06,S.wb[1]+S.arch+.17,0,-.5),CF,.3,.3))}
  // diffuser
  P.push(part(box(S.w(zr)*1.5,.02,.62,0,.24,zr+.2,0,.3),CF,.3,.3));const nf=kit?7:5;for(let i=0;i<nf;i++){const x=lerp(-.55,.55,i/(nf-1));P.push(part(box(.014,.2,.52,x,.25,zr+.12,0,.18),CF,.05,.7))}
  // exhaust
  const pipe=(x,y,r)=>{P.push(part(new T.CylinderGeometry(r,r,.16,22,1,true).rotateX(PI/2).translate(x,y,zr-.06),'#8f8a86',.95,.18),part(new T.CylinderGeometry(r*.86,r*.86,.15,22,1,true).rotateX(PI/2).scale(-1,1,1).translate(x,y,zr-.06),'#1a1412',.5,.6),part(new T.TorusGeometry(r*.94,r*.09,8,24).translate(x,y,zr-.14),'#a5a0a0',.95,.15),part(new T.CircleGeometry(r*.86,18).rotateY(PI).translate(x,y,zr+.0),'#050404',0,.9))};
  if(t===0){pipe(-.115,.49,.062);pipe(.115,.49,.062);pipe(-.255,.47,.045);pipe(.255,.47,.045)}else if(t===1)pipe(.52,.32,.065);else if(t===2){for(const s of[-1,1]){pipe(s*.5,.35,.06);pipe(s*.66,.35,.06)}}else{pipe(-.09,.36,.06);pipe(.09,.36,.06)}
  // rear lamps as light guides
  const Z=(x,off=0)=>zr-.055*(1-.35*(x/S.w(zr))**2)-.012-off,bar=(x0,x1,y,h,g,c='#ff1526')=>{const n=Math.max(2,Math.round(Math.abs(x1-x0)/.07));for(let i=0;i<n;i++){const a=lerp(x0,x1,i/n),b=lerp(x0,x1,(i+1)/n);P.push(part(box(Math.abs(b-a)+.004,h,.02,(a+b)/2,y+(t===0?-.05*(((a+b)/2/S.w(zr))**2):0),Z((a+b)/2)),c,0,.4,g))}};
  this_rear.length=0;
  if(t===0){bar(-.76,.76,.735,.016,-1);for(const s of[-1,1])for(let k=0;k<3;k++)bar(s*(.44+k*.11),s*(.52+k*.11),.69-k*.012,.012,-1)}
  else if(t===1)for(const s of[-1,1]){bar(s*.38,s*.68,.8,.045,-1);bar(s*.44,s*.66,.735,.016,-1)}
  else if(t===2)for(const s of[-1,1])for(const x of[.42,.66]){const o=s*x;P.push(part(new T.TorusGeometry(.068,.013,8,28).translate(o,.83,Z(o)+.0),'#ff1526',0,.4,-1),part(new T.CircleGeometry(.04,20).rotateY(PI).translate(o,.83,Z(o,.004)),'#ff1526',0,.4,-1))}
  else{for(const s of[-1,1]){bar(s*.2,s*.62,.765,.02,-1);bar(s*.34,s*.62,.72,.02,-1)}}
  P.push(part(box(.44,.11,.012,0,t===0?.61:.52,Z(0,.004)),'#101013',0,.75,0)); // blank plate
  for(const s of[-1,1])P.push(part(box(.07,.02,.012,s*.3,t===0?.56:.44,Z(.3,.002)),'#2a282c',0,.4,0));
  // mirrors
  const mz=S.zb-.42,mx=S.cb(mz);for(const s of[-1,1]){const g=new T.SphereGeometry(1,16,10).scale(.105,.055,.075),p=g.attributes.position;for(let k=0;k<p.count;k++)if(p.getZ(k)<-.03)p.setZ(k,-.03);g.computeVertexNormals();P.push(part(g.translate(s*(mx+.24),S.dk(mz)+.15,mz),t===0?K:L.paint,t===0?.3:.6,.18),part(box(.17,.075,.006,s*(mx+.24),S.dk(mz)+.15,mz-.034),'#8da0b8',1,.04),part(box(.2,.014,.05,s*(mx+.09),S.dk(mz)+.09,mz,0,0,s*.35),CF,.3,.3))}
  // spoilers
  const wing=(y,z,span,ch,c)=>{const g=new T.BoxGeometry(span,.028,ch,14,1,6),p=g.attributes.position;for(let k=0;k<p.count;k++){const u=p.getX(k)/(span/2),v=p.getZ(k)/ch;p.setY(k,p.getY(k)*(1-.6*Math.abs(v*2)**2)+.05*(v)*(-1)+.03*(1-u*u)-(.25-v*v)*.05);p.setZ(k,p.getZ(k)-.0)}g.computeVertexNormals();P.push(part(g.translate(0,y,z),c,.35,.25))};
  const sy=S.dk(zr+.25),sz=zr+.24;
  if(L.spoiler===1){if(t===0){wing(sy+.115,sz+.02,1.5,.3,K);for(const s of[-1,1])P.push(part(box(.03,.13,.17,s*.42,sy+.05,sz+.03,0,.2),CF,.4,.3))}else{wing(sy+.045,zr+.1,S.w(zr)*1.62,.2,t===3?K:L.paint)}}
  if(L.spoiler===2){const y=sy+.34;wing(y,sz-.04,1.62,.34,CF);wing(y+.055,sz-.24,1.6,.1,CF);for(const s of[-1,1]){P.push(part(box(.014,.2,.44,s*.815,y-.02,sz-.06),K,.3,.3),part(box(.022,.36,.13,s*.4,sy+.15,sz+.0,0,.22),CF,.4,.3))}}
  if(L.spoiler===3){const y=sy+.2;wing(y,sz-.06,1.5,.24,L.paint);for(const s of[-1,1])P.push(part(box(.03,.2,.2,s*.62,sy+.09,sz-.03),L.paint,.6,.3))}
  // roof fin for the hero car, small antenna on the others
  if(t===0){P.push(part(box(.012,.1,.8,0,1.03,-1.1,0,-.2),CF,.35,.28));for(const s of[-1,1])P.push(part(box(.016,.012,1.3,s*.17,S.dk(-1.75)+.01,-1.75),'#6d1028',.6,.3))}
  else P.push(part(box(.02,.05,.12,0,S.ry(-.8)+.02,-.8,0,.2),K,.2,.3));
  if(hi){ // interior
    const yb=S.dk(0)-.38,dz=S.zb-.52;P.push(part(box(1.3,.05,2.0,0,yb-.1,-.1),'#0b0a0c',0,.95));
    for(const s of[-1,1]){const x=s*.36,z=t===0?-.12:t===3?-.72:-.32;P.push(part(box(.44,.13,.5,x,yb+.02,z+.12,0,-.08),'#4a0c1c',0,.55),part(box(.44,t===3?.5:.62,.13,x,yb+(t===3?.24:.3),z-.17,0,-.24),'#4a0c1c',0,.55),part(box(.1,t===3?.46:.6,.18,x+.2,yb+(t===3?.23:.29),z-.13,0,-.24),'#121013',0,.7),part(box(.1,t===3?.46:.6,.18,x-.2,yb+(t===3?.23:.29),z-.13,0,-.24),'#121013',0,.7),part(box(.24,.14,.08,x,yb+(t===0?.6:t===3?.5:.64),z-.27,0,-.2),'#121013',0,.6))}
    P.push(part(box(1.36,.2,.42,0,S.dk(dz)-.17,dz+.08,0,.12),'#141216',.05,.6),part(box(.22,.14,1.1,0,yb+.06,dz-.62),'#161418',.1,.5),part(box(.5,.02,.012,0,S.dk(dz)-.085,dz-.135),'#5a0f20',0,.4,1.2));
    const sx=.36,swz=dz-.28,swy=S.dk(dz)-.09;P.push(part(box(.3,.08,.04,sx,S.dk(dz)-.045,dz-.12,0,.25),'#0a0a0b',.2,.4),part(box(.23,.045,.01,sx,S.dk(dz)-.04,dz-.147,0,.25),'#5a1416',0,.4,1.3),part(box(.26,.15,.012,0,S.dk(dz)-.13,dz-.14,0,.15),'#0e1a36',0,.4,1.3));
  }
  return P}
const this_rear=[];
const topAt=(S,x,z)=>{const u=x/S.w(z),fe=S.fe(z),dk=S.dk(z);return u>.8?lerp(fe,S.sh(z),clamp((u-.86)/.14)):lerp(lerp(fe,dk,.8),fe,clamp((u-.55)/.25))};
function surfX(S,z,y){const w=S.w(z),tk=S.tk(z),sl=S.sl(z),sh=S.sh(z),fe=S.fe(z);if(y<sl)return w*.92;const m=lerp(sl,sh,.45);if(y<m)return w*lerp(tk*.985,tk,(y-sl)/(m-sl));if(y<sh)return w*lerp(tk,1,smooth(m,sh,y))*.997;return w*lerp(.997,.9,clamp((y-sh)/(fe-sh+.001))**2)}

// ---- paint shader
const BODY_PARS=`
varying vec3 vL,vLN2;uniform vec4 uCab,uGl,uGr;uniform vec3 uGr2;uniform vec3 uPaint;uniform float uType,uTint,uBrake,uHead,uKit,uHeroK,uZf,uZr,uWr,uArch,uAy;uniform vec2 uWb;
float ccK,pM,pR;vec3 pE;
float ln(float v,float w){float f=fwidth(v);return 1.-smoothstep(w,w+max(f,.0015),abs(v));}
float st(float e,float v){float f=max(fwidth(v),.0012);return smoothstep(e-f,e+f,v);}
float hexa(vec2 p){p*=vec2(1.,1.732);vec2 a=fract(p)-.5,b=fract(p+.5)-.5;return min(dot(a,a*vec2(1.,.4)),dot(b,b*vec2(1.,.4)));}
vec3 carbon(vec2 p){vec2 q=p*95.;float a=step(.5,fract((floor(q.x)+floor(q.y))*.25));float s=a>.5?sin(fract(q.x)*3.1416):sin(fract(q.y)*3.1416);return vec3(.012,.012,.014)+.028*s*mix(.4,1.,a);}
void bodySurf(inout vec3 c){
  vec3 p=vL,n=normalize(vLN2);float ax=abs(p.x);vec3 g=vec3(.0035,.0033,.004);ccK=1.;pM=.62;pR=.36;pE=vec3(0.);c=uPaint;
  for(int i=0;i<2;i++){float zw=i==0?uWb.x:uWb.y;if(ax>.55&&length(vec2(p.z-zw,p.y-uAy))<uArch&&n.y<.62)discard;}
  if(n.y>.4&&ax<.58&&p.z<uCab.w-.36&&p.z>uCab.z+.8)discard;
  bool front=p.z>uZf-.62,rear=p.z<uZr+.12;float black=0.,cf=0.,pin=0.;
  float side=smoothstep(.45,.75,abs(n.x));
  if(uType<.5){ // KURENAI: burgundy over piano black
    float zz=(p.z+1.25)/2.6;float edge=mix(.79,.335,smoothstep(-.08,.62,zz))+.05*sin(clamp(zz,0.,1.)*3.1416);if(p.z>.98)edge=.315;if(p.z<-1.3)edge=mix(.79,.6,smoothstep(-1.3,-2.1,p.z));
    float sv=p.y-edge;float sideM=smoothstep(.55,.72,ax)*step(uZr+.1,p.z);black=max(black,(1.-smoothstep(-.012,.012,sv))*sideM);pin=max(pin,ln(sv-.016,.0035)*sideM*step(p.z,.96));
    float hz=(p.z-.75)/1.45;float hc=mix(.44,.1,clamp(hz,0.,1.)),hw2=mix(.13,.02,clamp(hz,0.,1.));float hood=step(.72,p.z)*step(.3,n.y);float hd=abs(ax-hc)-hw2;black=max(black,hood*(1.-smoothstep(-.012,.012,hd)));pin=max(pin,hood*ln(hd-.014,.003));
    float dk=step(p.z,-.55)*step(.35,n.y);float dd=ax-mix(.3,.56,smoothstep(-.6,-2.2,p.z));black=max(black,dk*(1.-smoothstep(-.012,.012,dd)));pin=max(pin,dk*ln(dd-.014,.003));
    float louv=dk*step(ax,.24)*step(-2.02,p.z)*step(p.z,-1.66)*step(.35,fract(p.z*17.));black=max(black,louv);
    c=mix(c,g,black);c=mix(c,vec3(.13,.012,.03),pin*.8);pM=mix(pM,.0,black);pR=mix(pR,.14,black);pR=mix(pR,.6,louv);ccK=mix(ccK,.15,louv);
    float sill=(1.-st(.255,p.y))*step(p.z,1.2)*sideM;c=mix(c,carbon(p.zy),sill);cf=sill;
    // side intake ahead of the rear wheel
    vec2 q=vec2(p.z+.6,p.y-.545);float sl=q.x*.55;float in1=max(abs(q.y+sl*.35)-(.115+q.x*.32),abs(q.x)-.17);float inn=(1.-st(0.,in1))*side;float fin=step(.42,fract((p.y+sl)*21.));c=mix(c,vec3(.0015)+fin*vec3(.012),inn);ccK=mix(ccK,.05+.2*fin,inn);pR=mix(pR,.55,inn);c=mix(c,vec3(.03,.03,.034),ln(in1,.005)*side);
  }else{ // other cars keep a single colour with black details
    float sill=(1.-st(mix(.24,.3,uKit),p.y))*step(uZr+.3,p.z)*step(p.z,uZf-.5);c=mix(c,mix(g,carbon(p.zy),uKit),sill);pM=mix(pM,.1,sill);cf=sill*uKit;
    if(uKit>.5){float v=max(abs(ax-.3)-.09,abs(p.z-uWb.x+.12)-.16+ax*.1);float ve=(1.-st(0.,v))*step(.6,n.y);c=mix(c,vec3(.004)+.02*step(.5,fract(p.z*19.)),ve);ccK=mix(ccK,.1,ve);
      float fv=max(abs(p.z-uWb.x+uArch+.13)-.05,abs(p.y-.6)-.075);float fe=(1.-st(0.,fv))*side;c=mix(c,vec3(.003),fe);ccK=mix(ccK,.1,fe);}
    if(uType>2.5){float dk=step(p.z,-1.2)*step(.4,n.y)*step(ax,.0);c=mix(c,g,dk);}
  }
  // front fascia
  float zN=uZf;float fr=smoothstep(.1,.3,n.z);
  if(front){
    float xx=ax,y=p.y;
    if(uType<.5){
      float m1=max(max(abs(y-.255)-.062,xx-.4-(y-.25)*.7),0.-1.);float m2=max(max(abs(y-.29-(xx-.6)*.28)-.075,.47-xx+(y-.29)*.5),xx-.86);float m=min(m1,m2);float k=(1.-st(0.,m))*step(.1,n.z);
      float hx=smoothstep(.05,.09,hexa(vec2(p.x,p.y)*26.));c=mix(c,mix(vec3(.028),vec3(.0008),hx),k);ccK=mix(ccK,.12,k);pM=mix(pM,.4,k);pR=mix(pR,.45,k);c=mix(c,vec3(.006),ln(m-.008,.006)*fr);
      // lamp: narrow blade that rises along the fender
      float ly=.43+(xx-.4)*.36;float lb=max(abs(y-ly)-mix(.012,.04,smoothstep(.4,.8,xx)),max(.4-xx,xx-.93));float lk=(1.-st(0.,lb))*step(uZf-.62,p.z);c=mix(c,vec3(.003),lk);pM=mix(pM,0.,lk);pR=mix(pR,.06,lk);
      float led=max(abs(y-ly-mix(.0,.014,smoothstep(.4,.8,xx)))-.0055,max(.43-xx,xx-.9));pE+=vec3(.78,.88,1.)*uHead*14.*(1.-st(0.,led))*lk;
      for(int i=0;i<3;i++){float cx=.63+float(i)*.085;float dl=length(vec2(xx-cx,(y-(.43+(cx-.4)*.36)+.013)*1.15));pE+=vec3(.85,.93,1.)*uHead*9.*(1.-smoothstep(.007,.012,dl))*lk;c=mix(c,vec3(.12),(1.-smoothstep(.014,.017,dl))*lk*.6);}
    }else{
      float wd=uType<1.5?.42:uType<2.5?.56:.5,yc=uType<1.5?.33:uType<2.5?.36:.29,hh=uType<1.5?.075:uType<2.5?.12:.07;
      float m1=max(abs(y-yc)-hh,xx-wd+abs(y-yc)*.5);float m2=max(abs(y-yc+.01)-hh*.72,abs(xx-wd-.17)-.09+(y-yc)*.3);float m=min(m1,m2);if(uType>1.5&&uType<2.5)m=min(m,max(abs(y-.6)-.028,xx-.4));
      float k=(1.-st(0.,m))*step(.1,n.z);float gr=step(.3,fract(y*30.));c=mix(c,vec3(.002)+.018*gr,k);ccK=mix(ccK,.1,k);pM=mix(pM,.2,k);pR=mix(pR,.5,k);
      vec2 lc=uType<1.5?vec2(.63,.575):uType<2.5?vec2(.66,.605):vec2(.62,.49);float sl=uType<1.5?.22:uType<2.5?.05:.34;float hhh=uType<1.5?.05:uType<2.5?.062:.036;float lw=uType<2.5?.16:.19;
      float yy=y-lc.y-(xx-lc.x)*sl;float lb=max(abs(yy)-hhh,abs(xx-lc.x)-lw+yy*.6);float lk=(1.-st(0.,lb))*step(.0,n.z);c=mix(c,vec3(.006),lk);pM=mix(pM,.1,lk);pR=mix(pR,.05,lk);
      float led=uType<1.5?abs(length(vec2(xx-lc.x-.05,yy))-.036)-.005:uType<2.5?min(abs(length(vec2(xx-lc.x-.07,yy))-.04)-.005,abs(length(vec2(xx-lc.x+.07,yy))-.04)-.005):max(abs(yy+hhh*.55)-.006,abs(xx-lc.x)-lw*.86);
      pE+=vec3(.95,.93,.85)*uHead*10.*(1.-st(0.,led))*lk;float pj=uType<1.5?length(vec2(xx-lc.x-.05,yy)):uType<2.5?min(length(vec2(xx-lc.x-.07,yy)),length(vec2(xx-lc.x+.07,yy))):length(vec2(xx-lc.x-.08,yy-.006));pE+=vec3(1.,.97,.9)*uHead*16.*(1.-smoothstep(.012,.024,pj))*lk;
    }
    c=mix(c,vec3(.001),ln(p.z-(uZf-.5-ax*ax*.22),.0028)*step(.5,n.y)*.9);
  }
  if(p.z<uZr+.02&&n.z<-.2){float y=p.y;float lo=uType<.5?.4:.38,hi=uType<.5?.79:uType<2.5?.87:.8;if(uType>1.5&&uType<2.5)hi=.92;
    float pn=(st(lo,y)-st(hi,y));if(uType>.5)pn*=st(uType<2.5?.64:.6,y);float ms=step(uType<.5?.0:9.,y)*(1.-st(.67,y))*smoothstep(.05,.09,hexa(vec2(p.x,p.y)*24.));c=mix(c,mix(vec3(.004),vec3(.0006),ms),pn);pM=mix(pM,.0,pn);pR=mix(pR,.12+.4*ms,pn);ccK=mix(ccK,.22*(1.-ms),pn);
    float d=1.-st(lo-.02,y);c=mix(c,carbon(p.xy),d);pM=mix(pM,.2,d);pR=mix(pR,.35,d);}
  // shut lines
  float zd0=uType<.5?.72:uType<2.5?.62:.4,zd1=uType<.5?-.36:uType<2.5?-.62:-.86;float yd=(p.y-.55);
  float d1=ln(p.z-(zd0-.1*yd*yd*8.),.0026)*step(.27,p.y),d2=ln(p.z-(zd1+.35*yd),.0026)*step(.27,p.y),d3=ln(p.y-.27,.0026)*step(zd1-.09,p.z)*step(p.z,zd0-.05);
  c=mix(c,vec3(.0004),max(max(d1,d2),d3)*side*.95);ccK*=1.-max(max(d1,d2),d3)*side;
  if(uType<2.5&&uType>.5||uType>2.5){float bl=ln(p.z-(uZr+(uType<1.5?.42:.5)),.0026)*step(.7,n.y);c=mix(c,vec3(.0004),bl);}
  float hl=ln(ax-(.62+.05*(p.z-1.)),.0026)*step(.62,n.y)*step(uType>2.5?.65:.95,p.z)*step(p.z,uZf-.5-ax*ax*.22);c=mix(c,vec3(.0004),hl*.9);
  float hdl=max(abs(p.y-(uType<.5?.665:.735))-.012,abs(p.z-zd1-.2)-.085);float hk=(1.-st(0.,hdl))*side;c=mix(c,vec3(.004),hk);
  if(cf>.5){pM=.25;pR=.3;}
}
void cabinSurf(inout vec3 c,out float gl){
  vec3 p=vL,n=normalize(vLN2);float ax=abs(p.x);vec3 g=vec3(.0035,.0033,.004);ccK=1.;pM=uType<.5?0.:.62;pR=uType<.5?.12:.36;pE=vec3(0.);c=uType<.5?g:uPaint;gl=0.;
  float yb=uCab.x,yt=uCab.y,za=uCab.z,zb=uCab.w;float h=(p.y-yb)/(yt-yb);
  float ws=smoothstep(.22,.34,n.z)*step(uGl.x,p.z);          // windscreen
  float pil=ax-(mix(uGl.y,uGl.z,clamp(h,0.,1.)));float w1=ws*(1.-st(0.,pil))*step(.02,h)*(1.-st(.93,h));
  float sd=step(.38,abs(n.x))*step(pil,9.);float zf=uGl.x+.5-(h)*uGl.w;float zr=uGr.x+h*uGr.y;float s1=max(max(p.z-zf,zr-p.z),max(uGr.z-p.y,h-.86));float bp=abs(p.z-uGr.w-h*.06)-.028;float w2=sd*(1.-st(0.,s1))*st(0.,bp)*step(.4,pil+.6)*(1.-w1);
  float rw=step(n.z,-.12)*step(.3,n.y)*(1.-st(uGr2.x*(1.-.12*h),ax))*(1.-st(uGr2.y,p.z))*st(uGr2.z,p.z)*(1.-w2);if(uType<.5){rw=0.;float lv=step(p.z,-.52)*step(ax,.34*smoothstep(-1.65,-.7,p.z)+.06)*step(.35,n.y)*step(.42,fract(p.z*12.));c=mix(c,vec3(.0008),lv);ccK=mix(1.,.15,lv);}
  gl=clamp(w1+w2+rw,0.,1.);
  float trim=sd*ln(s1-.012,.011);c=mix(c,g,trim);pM=mix(pM,0.,trim);float bl=sd*(1.-st(.0,-bp))*0.;c=mix(c,g,sd*(1.-st(0.,s1)));
  float base=1.-st(uType<.5?-9.:.05,h);c=mix(c,g,base*.9);
}`;
function carMat(kind,u){ // kind: body | cabin | glass
  const glass=kind==='glass',m=new T.MeshStandardMaterial({color:0xffffff,roughness:.35,metalness:.6,...(glass?{transparent:true,depthWrite:false}:{})});
  return patch(m,{key:'car'+kind,uniforms:u,vpars:'varying vec3 vL,vLN2;',vert:'vL=position;vLN2=normal;',pars:BODY_PARS+'float gGa;',
    color:kind==='body'?'bodySurf(diffuseColor.rgb);':`{float g;cabinSurf(diffuseColor.rgb,g);gGa=g;${glass?'if(g<.5)discard;diffuseColor.rgb=vec3(.004,.004,.006);diffuseColor.a=mix(.25,.97,uTint);pM=0.;pR=.03;ccK=1.;pE=vec3(0.);':'if(g>.5)discard;'}}`,
    rough:'roughnessFactor=pR;',metal:'metalnessFactor=pM;',emis:'totalEmissiveRadiance+=pE;',light:'cl*=.34;',
    after:`{vec3 V=normalize(cameraPosition-vWP),N=inverseTransformDirection(normal,viewMatrix);float nv=saturate(dot(N,V));vec3 R=reflect(-V,N);
      vec3 fk=vec3(h21(floor(vL.xz*900.)+floor(vL.y*700.)),h21(floor(vL.zy*900.)+31.),h21(floor(vL.xy*900.)+7.))-.5;float fd=smoothstep(9.,1.,length(cameraPosition-vWP));
      vec3 Nf=normalize(N+fk*.2*fd*pM*(1.-.8*max(uPaint.r,max(uPaint.g,uPaint.b))));vec3 e1=envS(reflect(-V,Nf),1.+pR*7.);float fr=pow(1.-nv,5.);
      float up=smoothstep(.15,.95,R.y);vec3 soft=mix(vec3(.10,.12,.17),vec3(.34,.31,.30),smoothstep(-.6,.7,R.x*.6+R.z*.5))*(up*.55+1.5*smoothstep(.44,.52,R.y)*(1.-smoothstep(.60,.70,R.y)))+vec3(.055,.06,.085)*smoothstep(-.35,.1,R.y);
      vec3 cl3=cityLight(vWP,N);e1=min(e1*.62,vec3(.85))*(1.-.6*smoothstep(.02,-.25,R.y))+soft*.7+cl3*.05;
      reflectedLight.directSpecular*=mix(.3,1.,smoothstep(.2,.4,pM));reflectedLight.indirectDiffuse+=(vec3(.05,.052,.065)*(.55+.45*N.y)+cl3*.06)*diffuseColor.rgb*1.5;
      reflectedLight.indirectSpecular+=e1*(material.specularColor*(1.05-pR*.5)+fr*.2)*(pM>.3?1.15:.32);
      float gl2=pow(max(fk.x*2.,0.),14.)*fd*pM;reflectedLight.indirectSpecular+=uPaint*(1.-max(uPaint.r,max(uPaint.g,uPaint.b)))*gl2*(cityLight(vWP,N)*1.6+directLight.color*.012);
      float F=.045+.955*fr;float dn=smoothstep(.02,-.25,R.y);vec3 sharp=min(envS(R,.0)*.9,vec3(6.))*(1.-.7*dn)+soft*.32;reflectedLight.indirectSpecular+=sharp*F*ccK*1.35;
      ${glass?'diffuseColor.a=max(diffuseColor.a,saturate(F*1.6));':''}}`});}

const GL={ // glass outlines per type: uGl(windscreen start z, pillar x low, pillar x high, side slope) uGr(rear z, slope, sill y, b-pillar z) uGr2(rear width, z max, z min)
 kurenai:{uGl:[.05,.73,.55,.62],uGr:[-.95,.42,.845,-.52],uGr2:[.0,-.6,-1.5]},tsubame:{uGl:[.05,.61,.49,.62],uGr:[-1.28,.62,.965,-.6],uGr2:[.52,-.85,-1.62]},raijin:{uGl:[0,.66,.55,.6],uGr:[-1.3,.56,1.03,-.66],uGr2:[.58,-.9,-1.6]},kitsune:{uGl:[-.3,.6,.47,.6],uGr:[-1.3,.6,.93,-.88],uGr2:[.46,-.95,-1.62]}};
const cache={};
export class CarModel{
  constructor(def,look,{detail=1}={}){this.def=def;this.S=SHAPES[def.id];this.detail=detail;this.group=new T.Group();this.body=new T.Group();this.group.add(this.body);
    const S=this.S,zf=S.type===0?2.28:S.type===2?2.31:S.type===3?2.32:2.13,zr=S.type===0?-2.28:S.type===2?-2.3:-2.13,G=GL[def.id],mid=(S.za+S.zb)/2;
    this.u={uPaint:{value:new T.Color()},uType:{value:S.type},uTint:{value:.6},uBrake:{value:0},uHead:{value:1},uKit:{value:0},uHeroK:{value:1},uZf:{value:zf},uZr:{value:zr},uWr:{value:S.wr},uArch:{value:S.arch},uAy:{value:S.axY},uWb:{value:new T.Vector2(...S.wb)},
      uCab:{value:new T.Vector4(S.dk(.2)-.0,S.ry(-.25),S.za,S.zb)},uGl:{value:new T.Vector4(...G.uGl)},uGr:{value:new T.Vector4(...G.uGr)},uGr2:{value:new T.Vector3(...G.uGr2)}};
    const k=def.id+detail,q=cache[k]??={body:bodyGeo(S,detail?150:54,detail?34:16),cabin:cabinGeo(S,detail?80:34,detail?26:12)};
    const mk=(g,m,o)=>{const x=new T.Mesh(g,m);x.castShadow=o!==0;x.receiveShadow=o!==0;this.body.add(x);return x};
    this.mBody=mk(q.body,carMat('body',this.u));this.mCab=mk(q.cabin,carMat('cabin',this.u));this.mGlass=mk(q.cabin,carMat('glass',this.u),0);this.mGlass.renderOrder=4;
    this.lampMat=patch(new T.MeshStandardMaterial({vertexColors:true}),{key:'cartrim',uniforms:this.u,vpars:'attribute vec3 aMat;varying vec3 vMat;',vert:'vMat=aMat;',pars:'varying vec3 vMat;uniform float uBrake,uHead;',rough:'roughnessFactor=vMat.y;',metal:'metalnessFactor=vMat.x;',emis:'totalEmissiveRadiance+=diffuseColor.rgb*(vMat.z<0.?uBrake*vec3(1.,.55,.6):vec3(vMat.z));',
      after:`{vec3 V=normalize(cameraPosition-vWP),N=inverseTransformDirection(normal,viewMatrix),R=reflect(-V,N);float f=pow(1.-saturate(dot(N,V)),5.);reflectedLight.indirectSpecular+=envS(R,vMat.y*7.)*(material.specularColor*(1.1-vMat.y*.6)+f*.5*(1.-vMat.y));}`});
    this.wheels=[];this.calipers=[];this.setLook(look);
    // steering wheel for the cockpit view
    if(detail){const dz=S.zb-.52,sw=this.sw=new T.Group();sw.position.set(.36,S.dk(dz)-.045,dz-.23);sw.rotation.x=-.42;const r=new T.Mesh(merge([part(new T.TorusGeometry(.165,.017,10,36),'#3a2f35',.05,.45),part(box(.3,.03,.02),'#26242a',.5,.35),part(box(.03,.15,.02,0,-.075,0),'#26242a',.5,.35),part(cyl(.045,.045,.03,18).rotateX(PI/2),'#5c0f22',.4,.35),part(box(.05,.014,.022,0,.165,0),'#c81f3f',0,.5,.6)]),uber);sw.add(r);this.swMesh=r;this.body.add(sw)}
    // soft contact shadow, lamp pools and underglow on the road
    const dec=(w,h,fs,o={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,h).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{c:{value:new T.Color(1,1,1)},k:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform vec3 c;uniform float k;void main(){'+fs+'}',...o}));m.layers.set(LAYER_NOREFL);m.position.y=.02;this.group.add(m);return m};
    this.ao=dec(3,5.6,'vec2 q=abs(u)*vec2(1.5,2.8);vec2 d=max(q-vec2(.72,1.95),0.);float a=1.-smoothstep(0.,.75,length(d));gl_FragColor=vec4(0.,0.,0.,a*a*.93);');this.ao.renderOrder=3;
    const add={blending:T.AdditiveBlending};
    this.beam=dec(11,24,'float z=clamp(u.y*.5+.5,0.,1.);float w=.12+z*.75;float a=exp(-pow(abs(u.x)/w,2.)*3.2)*smoothstep(0.,.07,z)*pow(1.-z,1.7);gl_FragColor=vec4(c*a*k,1.);',add);this.beam.geometry.rotateY(PI);this.beam.position.z=zf+11.6;this.beam.material.uniforms.c.value.setRGB(.5,.55,.62);
    this.tail=dec(5,6,'float a=exp(-dot(u*vec2(1.3,1.6),u*vec2(1.3,1.6))*2.8);gl_FragColor=vec4(c*a*k,1.);',add);this.tail.position.z=zr-1.2;this.tail.material.uniforms.c.value.setRGB(1,.05,.08);
    this.glow=dec(4,6.4,'vec2 q=abs(u)*vec2(2.,3.2);vec2 d=max(q-vec2(.75,2.),0.);float a=exp(-dot(d,d)*4.5);gl_FragColor=vec4(c*a*k*(1.-smoothstep(1.,0.,abs(u.x))*.2),1.);',add);this.glow.renderOrder=5;this.beam.renderOrder=this.tail.renderOrder=5;this.applyGlow()}
  setLook(L){
    const S=this.S;L=this.look=this.def.locked?{...L,paint:this.def.look.paint}:{...L};this.u.uPaint.value.set(L.paint);this.u.uTint.value=L.tint;this.u.uKit.value=L.kit?1:0;
    if(this.trim){this.body.remove(this.trim);this.trim.geometry.dispose()}this.trim=new T.Mesh(merge(trimGeo(S,L,this.detail)),this.lampMat);this.trim.castShadow=true;this.trim.receiveShadow=true;this.body.add(this.trim);
    for(const w of this.wheels){this.group.remove(w);w.children.forEach(c=>c.children.forEach(m=>m.geometry.dispose()))}this.wheels=[];
    const gF=wheelGeo(S,L.rim,L.wheel,true,this.detail),gR=wheelGeo(S,L.rim,L.wheel,false,this.detail),ca=caliperGeo(S,'#c01226');
    [[1,0],[-1,0],[1,1],[-1,1]].forEach(([s,i])=>{const h=new T.Group(),spin=new T.Group(),z=S.wb[i],w=S.ww[i];h.position.set(s*(S.w(z)-w/2-.012),S.axY,z);const m=new T.Mesh(i?gR:gF,uber);m.castShadow=true;if(s<0)m.rotation.y=PI;spin.add(m);const c=new T.Mesh(ca,uber);c.position.x=s*w*.02;c.rotation.x=i?PI*.32:PI*.78;const cg=new T.Group();cg.add(c);h.add(spin,cg);h.userData={spin,s,front:!i,y:S.axY};this.group.add(h);this.wheels.push(h)});
    this.swMesh&&(this.swMesh.visible=true);if(this.glow)this.applyGlow()}
  applyGlow(){this.glow.visible=!!this.look.glowOn;this.glow.material.uniforms.c.value.set(this.look.glow).multiplyScalar(.6)}
  setLights(on,brake,rev){this.u.uHead.value=on?1:.25;this.u.uBrake.value=brake?17:4.2;this.tail.material.uniforms.k.value=brake?.34:.09;this.beam.material.uniforms.k.value=on?.2:.0}
  // copies the physics state to the model
  sync(v,dt=0){const g=this.group;g.position.set(v.x,0,v.z);g.rotation.y=v.yaw;const b=this.body;b.rotation.x=-v.pitch;b.rotation.z=v.roll;b.position.y=Math.abs(v.roll)*.02+(v.heave||0);
    this.wheels.forEach((w,i)=>{const k=[0,1,2,3][i],front=i<2;w.userData.spin.rotation.x=v.wheelRot[k]%(2*PI);w.rotation.y=front?v.steer:0;w.rotation.z=-v.roll*.35-(w.userData.s*.025)});
    if(this.sw)this.swMesh.rotation.z=-v.steer*3.2;this.setLights(true,v.brake>.1||v.hand&&v.speed>1)}
  dispose(){this.group.removeFromParent()}
}
// low-detail static version for parked cars
export function parkedGeo(id,color){const S=SHAPES[id],P=[];const b=bodyGeo(S,34,12).toNonIndexed(),c=cabinGeo(S,20,9).toNonIndexed();P.push(part(b,color,.5,.3),part(c,'#08090c',.1,.08));
  const w=S.w(0);for(const[i,z]of S.wb.entries())for(const s of[1,-1])P.push(part(cyl(S.wr+.05,S.wr+.05,.05,16).rotateZ(PI/2).translate(s*(S.w(z)+.0),S.axY,z),'#050506',0,.95),part(cyl(S.wr*.7,S.wr*.7,.07,14).rotateZ(PI/2).translate(s*(S.w(z)+.002),S.axY,z),'#7d8088',.9,.3));return merge(P)}
