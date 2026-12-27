// World layout: roads as splines, one signed-distance field for the whole city.
// sdf < 0 is drivable, sdf > 0 is off the road. Physics, props and the ground shader all read it.
import {clamp,lerp} from './util.js';
export const HALF=900, RES=1, N=HALF*2/RES+1;

function catmull(p,closed,step=2.5){
  const n=p.length,out=[],g=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)];
  for(let i=0;i<(closed?n:n-1);i++){
    const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),L=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.max(2,Math.round(L/step));
    for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;
      out.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}
  }
  if(!closed)out.push(p[n-1].slice());
  return out;
}
export const roads=[
 {id:'highway',name:'Bayshore Highway',hw:12.5,closed:true,pts:[[-380,-300],[-150,-360],[120,-350],[350,-300],[440,-130],[410,110],[320,295],[80,350],[-180,335],[-385,275],[-445,60],[-435,-160]]},
 {id:'neon',name:'Neon Alley',hw:6.2,pts:[[-442,-20],[-330,-28],[-235,-88],[-130,-56],[-20,-105],[70,-66],[150,-108],[250,-58],[330,-42],[430,-30]]},
 {id:'avenue',name:'Central Avenue',hw:8.5,pts:[[-20,-357],[2,-225],[-20,-105],[12,40],[0,140],[6,230],[-30,345]]},
 {id:'southwest',name:'Dockside Road',hw:8,pts:[[-440,100],[-370,128],[-290,140]]},
 {id:'southmid',name:'South Street',hw:8,pts:[[-170,140],[-90,152],[0,140],[70,128],[135,140]]},
 {id:'southeast',name:'Harbor Road',hw:8,pts:[[265,140],[330,134],[404,120]]},
 {id:'port1',name:'Container Road',hw:7.5,pts:[[-442,-20],[-500,-8],[-580,-20]]},
 {id:'port2',name:'Dock Gate Road',hw:7.5,pts:[[-441,100],[-505,128],[-580,110]]},
 {id:'pass',name:'Kurokami Pass',hw:6.8,pts:[[-88,345],[-112,420],[-200,468],[-300,448],[-385,500],[-338,578],[-205,560],[-122,618],[-215,690],[-330,722],[-262,796],[-95,772],[20,705],[62,612],[0,538],[70,468],[182,500],[262,440],[232,330]]},
 {id:'speedlink',name:'Stadium Road',hw:8,pts:[[404,120],[500,168],[560,262],[602,386]]},
 {id:'speedway',name:'Kaminari Speedway',hw:9,closed:true,pts:[[490,408],[600,386],[735,402],[806,474],[766,556],[655,542],[592,602],[664,672],[782,690],[794,786],[645,816],[505,772],[446,682],[508,596],[456,508]]},
 {id:'gas',name:'Fuel Lane',hw:7,pts:[[-14,-190],[-100,-200],[-190,-215],[-290,-200],[-433,-190]]},
];
for(const r of roads){r.line=catmull(r.pts,r.closed);r.len=0;for(let i=1;i<r.line.length;i++)r.len+=Math.hypot(r.line[i][0]-r.line[i-1][0],r.line[i][1]-r.line[i-1][1])}
export const road=id=>roads.find(r=>r.id===id);
export const pads=[
 {id:'drift',name:'Drift Training Ground',x:-230,z:140,hx:66,hz:50,r:18},
 {id:'parking',name:'Parking Arena',x:200,z:140,hx:70,hz:54,r:10},
 {id:'port',name:'Container Port',x:-700,z:45,hx:135,hz:165,r:14},
 {id:'station',name:'Gas Station',x:-150,z:-178,hx:26,hz:16,r:4},
];
// container stacks inside the port: solid blocks cut out of the drivable area
export const blocks=[[-650,45,26,22],[-730,-60,22,26],[-745,45,22,30],[-730,150,22,26],[-645,-97,30,7],[-645,187,30,7]].map(([x,z,hx,hz])=>({x,z,hx,hz}));
export const blockDist=(x,z)=>{let m=1e9;for(const b of blocks){const a=Math.abs(x-b.x)-b.hx,c=Math.abs(z-b.z)-b.hz;m=Math.min(m,Math.hypot(Math.max(a,0),Math.max(c,0))+Math.min(Math.max(a,c),0))}return m};
export function inPoly(x,z,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
// water on both sides of the bridge span
export const BAY=[[330,-1200],[1200,-1200],[1200,-30],[455,-60],[392,-78],[362,-140],[318,-214],[262,-262],[250,-300],[300,-420]];
export const isWater=(x,z)=>(x<-846&&z>-420&&z<330)||(x>240&&z<-20&&inPoly(x,z,BAY));
export const zone=(x,z)=>x<-548&&z>-300&&z<300?'port':z>388&&x>-540&&x<352?'forest':x>400&&z>250?'speed':'city';
// hills rise from the edge of the mountain road
export function hill(x,z){if(z<372||x<-560||x>380)return 0;const e=Math.min(1,(z-372)/60,(x+560)/70,(380-x)/60,(900-z)/40),d=dist(x,z);if(d<3||e<=0)return 0;const u=Math.min(1,(d-3)/46);
  return Math.max(0,e)*(u*u*(3-2*u)*30+Math.min(d-3,8)*.5)*(.72+.28*Math.sin(x*.043+Math.sin(z*.031)*2)*Math.cos(z*.037))}

export const sdf=new Float32Array(N*N).fill(60);
(function build(){
  const tmp=new Float32Array(N*N),R=34;
  const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
  for(const r of roads){
    tmp.fill(60);const L=r.line,n=L.length;
    for(let i=0;i<(r.closed?n:n-1);i++){
      const a=L[i],b=L[(i+1)%n],dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz||1,pad=r.hw+R;
      const x0=Math.max(0,Math.floor(Math.min(a[0],b[0])-pad+HALF)),x1=Math.min(N-1,Math.ceil(Math.max(a[0],b[0])+pad+HALF));
      const z0=Math.max(0,Math.floor(Math.min(a[1],b[1])-pad+HALF)),z1=Math.min(N-1,Math.ceil(Math.max(a[1],b[1])+pad+HALF));
      for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
        const px=x-HALF-a[0],pz=z-HALF-a[1],t=clamp((px*dx+pz*dz)/l2),ex=px-dx*t,ez=pz-dz*t,d=Math.sqrt(ex*ex+ez*ez)-r.hw,k=z*N+x;
        if(d<tmp[k])tmp[k]=d}
    }
    for(let k=0;k<N*N;k++)if(tmp[k]<60)sdf[k]=smin(sdf[k],tmp[k],7);
  }
  for(const p of pads)for(let z=0;z<N;z++)for(let x=0;x<N;x++){
    const qx=Math.abs(x-HALF-p.x)-p.hx+p.r,qz=Math.abs(z-HALF-p.z)-p.hz+p.r;
    if(qx>40||qz>40)continue;
    const d=Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0)-p.r,k=z*N+x;sdf[k]=smin(sdf[k],d,7)}
  for(let z=HALF-140;z<HALF+230;z++)for(let x=HALF-790;x<HALF-600;x++){const k=z*N+x;sdf[k]=Math.max(sdf[k],-blockDist(x-HALF,z-HALF))}
})();
export function dist(x,z){
  const fx=clamp(x+HALF,0,N-1.001),fz=clamp(z+HALF,0,N-1.001),i=fx|0,j=fz|0,u=fx-i,v=fz-j,k=j*N+i;
  return lerp(lerp(sdf[k],sdf[k+1],u),lerp(sdf[k+N],sdf[k+N+1],u),v)}
export function grad(x,z){const e=1,a=dist(x+e,z)-dist(x-e,z),b=dist(x,z+e)-dist(x,z-e),l=Math.hypot(a,b)||1;return[a/l,b/l]}

// ---- polyline helpers
export function nearest(L,x,z){let b=0,bd=1e9;for(let i=0;i<L.length;i++){const d=(L[i][0]-x)**2+(L[i][1]-z)**2;if(d<bd){bd=d;b=i}}return b}
function sub(id,from,to,dir=1){const L=road(id).line,n=L.length;let i=nearest(L,...from);const e=nearest(L,...to),o=[];
  for(let g=0;g<n+2;g++){o.push(L[i].slice());if(i===e)break;i=road(id).closed?(i+dir+n)%n:i+Math.sign(e-i)}return o}
function resample(P,step){const o=[];let c=0;const n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(c<l){o.push([lerp(a[0],b[0],c/l),lerp(a[1],b[1],c/l)]);c+=step}c-=l}return o}
function relax(P,iter,margin){ // smooth towards a racing line but stay inside the road
  let L=resample(P,4);const n=L.length;
  for(let k=0;k<iter;k++){const Q=L.map((p,i)=>{const a=L[(i+n-3)%n],b=L[(i+3)%n];return[lerp(p[0],(a[0]+b[0])/2,.5),lerp(p[1],(a[1]+b[1])/2,.5)]});
    for(const q of Q){for(let t=0;t<3;t++){const d=dist(q[0],q[1]);if(d>-margin){const g=grad(q[0],q[1]);q[0]-=g[0]*(d+margin);q[1]-=g[1]*(d+margin)}}}L=Q}
  L=resample(L,4);for(let k=0;k<6;k++)for(const q of L){const d=dist(q[0],q[1]);if(d>-margin){const g=grad(q[0],q[1]);q[0]-=g[0]*(d+margin);q[1]-=g[1]*(d+margin)}}
  return L}
function circuit(id,name,desc,raw,laps,iter,margin){
  const line=relax(raw,iter,margin),n=line.length,tan=[],curv=[];
  for(let i=0;i<n;i++){const a=line[(i+n-2)%n],b=line[(i+2)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);tan.push([(b[0]-a[0])/l,(b[1]-a[1])/l])}
  for(let i=0;i<n;i++){const a=tan[(i+n-2)%n],b=tan[(i+2)%n];curv.push(Math.asin(clamp(a[0]*b[1]-a[1]*b[0],-1,1))/16)}
  return{id,name,desc,laps,line,tan,curv,length:n*4}}
const hw=road('highway').line;
export const circuits=[
 circuit('ring','Bayshore Ring','Fast highway lap with the tunnel and the bay bridge',hw.slice(nearest(hw,-60,-360)).concat(hw.slice(0,nearest(hw,-60,-360))),2,40,4.2),
 circuit('neon','Neon Circuit','Technical lap through Neon Alley, the harbor and both drift grounds',[
   ...sub('neon',[-400,-22],[412,-31]),...sub('highway',[437,-10],[414,100]),...sub('southeast',[390,122],[265,140]),[230,138],[200,136],[165,139],...sub('southmid',[135,140],[-170,140]),[-200,140],[-230,142],[-260,141],...sub('southwest',[-290,140],[-430,104]),...sub('highway',[-442,70],[-441,-6])],2,26,3.4),
 circuit('pass','Kurokami Pass','Mountain hairpins through the pines, under the red gates',[...sub('highway',[75,350],[-84,345]),...sub('pass',[-92,358],[234,345]),...sub('highway',[224,332],[82,349])],2,22,3.5),
 circuit('speedway','Kaminari Speedway','Purpose-built drift circuit under the floodlights',road('speedway').line.map(p=>p.slice()),3,14,3.8),
 circuit('port','Container Port','Tight lap between the container stacks and the highway',[...sub('port1',[-452,-19],[-580,-20]),[-622,-24],[-668,-42],[-692,-92],[-740,-104],[-788,-86],[-802,-10],[-798,68],[-768,99],[-705,100],[-640,98],...sub('port2',[-580,110],[-455,107]),...sub('highway',[-444,85],[-441,-4])],3,14,3.6),
];
export const tunnel={road:'highway',from:[-362,-309],to:[-95,-364]};
export function tunnelRange(){const L=road('highway').line;return[nearest(L,...tunnel.from),nearest(L,...tunnel.to)]}
{const[a,b]=tunnelRange();tunnel.a=a;tunnel.b=b}
export function inTunnel(x,z){const i=nearestHint(x,z);return i>=tunnel.a&&i<=tunnel.b&&Math.hypot(hw[i][0]-x,hw[i][1]-z)<14}
function nearestHint(x,z){return z<-280&&x<-60?nearest(hw,x,z):-1}
// covered part of the parking arena: low roof on columns
export const garage={x:232,z:140,hx:36,hz:50,h:4.4,cols:[]};
for(let i=-2;i<=2;i++)for(let j=-3;j<=3;j++)if(j!==0)garage.cols.push([garage.x+i*16.5,garage.z+j*14.5]);
export function area(x,z){
  if(inTunnel(x,z))return'Mizukage Tunnel';
  for(const p of pads)if(Math.abs(x-p.x)<p.hx&&Math.abs(z-p.z)<p.hz)return p.id==='parking'&&Math.abs(x-garage.x)<garage.hx?'Underground Parking':p.name;
  let b=roads[0],bd=1e9;for(const r of roads){const L=r.line;for(let i=0;i<L.length;i+=3){const d=Math.hypot(L[i][0]-x,L[i][1]-z)-r.hw;if(d<bd){bd=d;b=r}}}
  if(b.id==='highway'&&x>330&&z<-60)return'Akatsuki Bay Bridge';
  return b.name}

// places offered in free roam
export const SPAWNS=[
 {id:'city',name:'City centre',text:'Central Avenue at South Street',at:[-20,190,3.1]},
 {id:'neon',name:'Neon Alley',text:'Narrow, bright, covered in signs',at:[-385,-24,1.6]},
 {id:'pass',name:'Kurokami Pass',text:'Mountain road with hairpins and cherry trees',at:[-96,372,-.3]},
 {id:'speed',name:'Kaminari Speedway',text:'Wide drift circuit with grandstands',at:[545,394,1.75]},
 {id:'port',name:'Container Port',text:'Open concrete between the stacks',at:[-600,-20,-1.57]},
 {id:'bridge',name:'Bay Bridge',text:'Flat out over the water',at:[355,-296,1.1]},
 {id:'drift',name:'Drift grounds',text:'Cones, circles and lots of space',at:[-280,158,1.75]},
];
