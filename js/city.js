// The city: ground, barriers, buildings, neon, props, tunnel, bridge, gas station, parking.
// Everything repeated is instanced and split into map cells so off-screen parts are skipped.
import * as T from 'three';
import {HALF,N,sdf,dist,grad,roads,road,pads,isWater,tunnel,garage,circuits,inTunnel,zone,blockDist} from './map.js';
import {FACADE} from './facade.js';
import {districts,foliage} from './districts.js';
import {rng,clamp,lerp,smooth,pick} from './util.js';
import {U,patch,uber,part,merge,box,cyl,LAYER_NOREFL,LAYER_DETAIL} from './render.js';
const R=rng(20260227),TAU=Math.PI*2;
const M4=(x,y,z,ry=0,sx=1,sy=1,sz=1,rx=0,rz=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new T.Vector3(sx,sy,sz));

export const NEON=['#ff2e63','#3a8bff','#9b4dff','#19d3e6','#ff7a2f','#ff4fa8','#5a5cff','#ffd9a0'];
const VERT=['ラーメン龍','居酒屋 月','カラオケ','寿司 海風','夜走倶楽部','ホテル紫','麻雀 白虎','薬局 二十四','喫茶 深夜','焼肉 大将','酒場 鬼火','電気 雷鳴','本屋 夢路','時計 銀座','質屋 福丸','占い 星','タイヤ専門','車検 整備','ドリフト','改造工房','中古車 王','洗車 二時','油 給油所','駐車場 P','漫画 喫茶','花屋 霞','銭湯 松の湯','餃子 太郎','うどん 波','天ぷら 福','薬膳 緑','靴 修理'];
const HOR=[['NIGHT RUN','夜を走れ'],['KURENAI','紅 — ONE OF ONE'],['霧島タイヤ','GRIP IN THE WET'],['NEO COLA','ひと口、目が覚める'],['雷神 TURBO','BOOST CULTURE'],['MIZUKAGE','水影銀行'],['AKATSUKI FM','88.6 深夜放送'],['OCTANE 98','ハイオク満タン'],['コンビニ 24','OPEN ALL NIGHT'],['ドリフト祭','DRIFT FESTIVAL 2AM'],['TSUBAME','燕 GT'],['夜カレー','SPICE AFTER DARK'],['HOSHI PHONE','星電話 X'],['首都高速','BAYSHORE ROUTE'],['VOLT 飲料','ENERGY'],['ゲームセンター','ARCADE 1F–4F']];

function atlas(){
  const c=document.createElement('canvas');c.width=c.height=2048;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,2048,2048);
  const F='"Yu Gothic","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","MS Gothic",sans-serif';x.textAlign='center';x.textBaseline='middle';
  VERT.forEach((t,i)=>{const X=(i%16)*128,Y=(i>>4)*512,col=NEON[i%8],inv=i%3===0;
    x.fillStyle=inv?col:'#0b0710';x.fillRect(X+4,Y+4,120,504);x.strokeStyle=inv?'#fff6ea':col;x.lineWidth=5;x.strokeRect(X+11,Y+11,106,490);
    const ch=[...t.replace(' ','')],s=Math.min(84,440/ch.length);x.font=`900 ${s}px ${F}`;
    ch.forEach((q,k)=>{const y=Y+256+(k-(ch.length-1)/2)*s*1.08;if(!inv){x.shadowColor=col;x.shadowBlur=18}x.fillStyle=inv?(col==='#ffd9a0'?'#5a0d1e':'#fffaf2'):(k%5===4?'#fff':col);
      if(q==='ー'){x.save();x.translate(X+64,y);x.rotate(Math.PI/2);x.fillText(q,0,0);x.restore()}else x.fillText(q,X+64,y);x.shadowBlur=0})});
  HOR.forEach(([a,b],i)=>{const X=(i%4)*512,Y=1024+(i>>2)*256,h=[345,350,28,205,268,190,322,15,140,335,215,36,232,220,50,290][i],g=x.createLinearGradient(X,Y,X+512,Y+256);
    const dark=i%2===0;g.addColorStop(0,`hsl(${h},75%,${dark?10:46}%)`);g.addColorStop(1,`hsl(${h+35},80%,${dark?24:22}%)`);x.fillStyle=g;x.fillRect(X+3,Y+3,506,250);
    x.save();x.beginPath();x.rect(X+3,Y+3,506,250);x.clip();x.globalAlpha=.35;x.fillStyle=`hsl(${h+20},95%,65%)`;
    if(i%4===0)for(let k=0;k<7;k++)x.fillRect(X+300+k*34,Y,9,256);else if(i%4===1){x.beginPath();x.arc(X+430,Y+70,120,0,TAU);x.fill()}else if(i%4===2){for(let k=0;k<5;k++){x.beginPath();x.moveTo(X+330+k*46,Y+256);x.lineTo(X+430+k*46,Y);x.lineTo(X+446+k*46,Y);x.lineTo(X+346+k*46,Y+256);x.fill()}}else{x.lineWidth=7;x.strokeStyle=x.fillStyle;for(let k=1;k<6;k++){x.beginPath();x.arc(X+460,Y+230,k*38,0,TAU);x.stroke()}}
    x.restore();x.fillStyle='#fff';x.shadowColor=`hsl(${h},100%,60%)`;x.shadowBlur=22;let s=92;x.font=`900 ${s}px ${F}`;while(x.measureText(a).width>440)x.font=`900 ${--s}px ${F}`;x.fillText(a,X+256,Y+108);x.shadowBlur=0;x.font=`700 34px ${F}`;x.globalAlpha=.9;x.fillText(b,X+256,Y+194);x.globalAlpha=1});
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const uvV=i=>[(i%16)/16,1-((i>>4)+1)*.25,1/16,.25], uvH=i=>[(i%4)/4,1-.5-((i>>2)+1)*.125,.25,.125];

// props that always show up in the wet road; the rest only on high quality
const BIG=new Set(['lamp','lampCool','mast','tower','bulb','canopy','tubeWarm','tubeCool','tubeRed','slab','gantry','torii','toro','string','stand','arch','crane','deck','ship','mastTower','warehouse','vending','lantern','shelter']);
export class City{
  constructor(scene){
    this.scene=scene;this.g=new T.Group();scene.add(this.g);this.cells=[];this.lampPos=[];this.obstacles=[];this.items={};this.blink=[];this.cones=[];
    this.lc=document.createElement('canvas');this.lc.width=this.lc.height=2048;this.lx=this.lc.getContext('2d');this.lx.fillStyle='#000';this.lx.fillRect(0,0,2048,2048);this.lx.globalCompositeOperation='lighter';
    this.occ=new Uint8Array(HALF*HALF);this.signs=[];this.build()}
  splat(x,z,r,col,a){const k=2048/(HALF*2),X=(x+HALF)*k,Y=(z+HALF)*k,q=r*k,g=this.lx.createRadialGradient(X,Y,0,X,Y,q),c=new T.Color(col),s=(f)=>`rgba(${c.r**(1/2.2)*255|0},${c.g**(1/2.2)*255|0},${c.b**(1/2.2)*255|0},${a*f})`;
    g.addColorStop(0,s(1));g.addColorStop(.18,s(.72));g.addColorStop(.42,s(.3));g.addColorStop(.7,s(.08));g.addColorStop(1,s(0));this.lx.fillStyle=g;this.lx.fillRect(X-q,Y-q,q*2,q*2)}
  add(name,m,extra){(this.items[name]??=[]).push(extra?[m,extra]:[m])}
  busy(x,z,r,set){const a=Math.floor((x-r+HALF)/2),b=Math.ceil((x+r+HALF)/2),c=Math.floor((z-r+HALF)/2),d=Math.ceil((z+r+HALF)/2);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){if(i<0||j<0||i>=HALF||j>=HALF)return true;if(set)this.occ[j*HALF+i]=1;else if(this.occ[j*HALF+i])return true}return false}
  rect(x,z,w,d,ry,set){const s=Math.sin(ry),c=Math.cos(ry);for(let u=-w/2;u<=w/2+.01;u+=Math.min(2,w/4))for(let v=-d/2;v<=d/2+.01;v+=Math.min(2,d/4)){const X=x+c*u+s*v,Z=z-s*u+c*v,i=Math.floor((X+HALF)/2),j=Math.floor((Z+HALF)/2);if(i<0||j<0||i>=HALF||j>=HALF)return true;if(set)this.occ[j*HALF+i]=1;else if(this.occ[j*HALF+i]||dist(X,Z)<3||isWater(X,Z))return true}return false}
  // instanced groups per 320 m cell
  inst(geo,mat,list,{shadow=false,recv=true,far=0,attrs=null,refl=true}={}){
    const B=new Map(),cs=far?(far<=300?120:180):230;for(const it of list){const e=it[0].elements,k=Math.floor((e[12]+HALF)/cs)*99+Math.floor((e[14]+HALF)/cs);B.has(k)||B.set(k,[]);B.get(k).push(it)}
    for(const L of B.values()){let g=geo;if(attrs){g=geo.clone();for(const[n,s]of attrs){const a=new Float32Array(L.length*s);L.forEach((it,i)=>a.set(it[1][n],i*s));g.setAttribute(n,new T.InstancedBufferAttribute(a,s))}}
      const m=new T.InstancedMesh(g,mat,L.length);L.forEach((it,i)=>m.setMatrixAt(i,it[0]));m.castShadow=shadow;m.receiveShadow=recv;m.computeBoundingSphere();if(!refl)m.layers.set(LAYER_NOREFL);else if(refl===2)m.layers.set(LAYER_DETAIL);this.g.add(m);if(far)this.cells.push([m,far]);m.matrixAutoUpdate=false}}
  build(){
    this.tunnelParts();this.bridge();this.station();this.parking();this.drift();districts(this);this.streets();this.buildings();this.props();this.skyline();
    this.barriers();this.signMesh();this.emit();this.lightmap();this.ground();this.markings();this.sky()}

  streets(){ // lamps, poles, wires, gantries, traffic lights
    const wires=[];
    for(const r of roads){const L=r.line,n=L.length,wild=r.id==='pass',step=r.id==='neon'?11:r.id==='highway'?14:wild?13:11;let side=1;
      for(let i=3;i<n-2;i+=step){const a=L[Math.max(0,i-1)],b=L[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l;
        for(const s of r.id==='highway'?[1,-1]:[side]){const nx=tz*s,nz=-tx*s,o=r.hw+.95,x=L[i][0]+nx*o,z=L[i][1]+nz*o;if(dist(x,z)<.55||dist(x,z)>2.4||inTunnel(L[i][0],L[i][1]))continue;
          const ry=Math.atan2(-nx,-nz),hwy=r.id==='highway',col=r.id==='neon'?'#cfe0ff':'#ffab5e';this.add(r.id==='neon'?'lampCool':'lamp',M4(x,0,z,ry));const hx=x-nx*2.6,hz=z-nz*2.6;this.lampPos.push([hx,hz]);this.splat(hx,hz,hwy?25:21,col,hwy?.55:.42);
          this.add('cone',M4(hx,0,hz),{aCol:new T.Color(col).toArray()})}
        side*=-1}
      if(!['highway','pass','speedway','port1','port2','speedlink'].includes(r.id)){let prev=null;for(let i=9;i<n-4;i+=13){const a=L[i-1],b=L[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l,x=L[i][0]-nx*(r.hw+1.6),z=L[i][1]-nz*(r.hw+1.6);if(dist(x,z)<1.1||dist(x,z)>3){prev=null;continue}
        this.add('pole',M4(x,0,z,Math.atan2(nx,nz)));if(prev&&Math.hypot(prev[0]-x,prev[1]-z)<48)for(const[y,o]of[[8.6,.7],[8.6,-.7],[8.6,0],[7.3,.15],[7.1,-.1]]){const S=8;for(let k=0;k<S;k++)for(const t of[k/S,(k+1)/S])wires.push(lerp(prev[0],x,t)+nx*o,y-Math.sin(t*Math.PI)*.8,lerp(prev[1],z,t)+nz*o)}prev=[x,z]}}}
    const wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute(wires,3));const wl=new T.LineSegments(wg,new T.LineBasicMaterial({color:0x08080c}));wl.layers.set(LAYER_NOREFL);this.g.add(wl);
    // overhead direction signs on the highway
    const H=road('highway').line,hs=[[58,13],[128,9],[330,13],[455,2],[600,13],[760,0],[905,13]];
    for(const[i0]of hs){let i=i0%H.length;const a=H[i],b=H[i+1],tx=b[0]-a[0],tz=b[1]-a[1],l=Math.hypot(tx,tz),nx=tz/l,nz=-tx/l;if(inTunnel(...a)||dist(a[0]+nx*14.2,a[1]+nz*14.2)<.3||dist(a[0]-nx*14.2,a[1]-nz*14.2)<.3)continue;
      const ry=Math.atan2(nx,nz);this.add('gantry',M4(a[0],0,a[1],ry+Math.PI/2));
      for(const s of[-1,1])for(const f of[0,1])this.road??=0;
      this.roadSign(a[0]+nx*6,7.2,a[1]+nz*6,Math.atan2(tx,tz)+Math.PI,0);this.roadSign(a[0]-nx*6,7.2,a[1]-nz*6,Math.atan2(tx,tz),1)}
    for(const[x,z,ry]of[[-31,-91,.3],[-9,-121,3.4],[8,129,0],[-10,151,3.14],[391,111,1.6],[-425,-34,1.6],[-424,-6,1.6]]){if(dist(x,z)>.4&&dist(x,z)<5)this.add('traffic',M4(x,0,z,ry))}
  }
  roadSign(x,y,z,ry,k){(this.rs??=[]).push([x,y,z,ry,k])}
  tunnelParts(){ // extruded concrete tube with light strips and tiles
    const L=road('highway').line,a=tunnel.a,b=tunnel.b,P=[],prof=[[13.1,0],[13.1,4.4],[11.2,6.4],[7.5,7.1],[0,7.3],[-7.5,7.1],[-11.2,6.4],[-13.1,4.4],[-13.1,0]],hw=[0,1,2,3,4,5,6,7];
    const pos=[],col=[],mat=[],nor=[],C=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]},quadf=(A,B,D,E,c,m)=>{const v=new T.Vector3().subVectors(B,A).cross(new T.Vector3().subVectors(E,A)).normalize();for(const q of[A,B,D,A,D,E]){pos.push(q.x,q.y,q.z);nor.push(v.x,v.y,v.z);col.push(...c);mat.push(...m)}};
    const fr=i=>{const p=L[i],q=L[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]);return{p,nx:(q[1]-p[1])/l,nz:-(q[0]-p[0])/l,t:Math.atan2(q[0]-p[0],q[1]-p[1])}},at=(f,[u,y])=>new T.Vector3(f.p[0]+f.nx*u,y,f.p[1]+f.nz*u);
    for(let i=a;i<b;i++){const f=fr(i),g=fr(i+1);
      for(let k=0;k<prof.length-1;k++){const wall=k===0||k===prof.length-2;
        if(wall){const S=k===0?1:-1,y=[0,1,1.18,3.1,3.3,4.4],c=['#5b5a5e','#7a1028','#d9d2c4','#d9d2c4','#4b4a50'],m=[[0,.8,.02],[.1,.4,.5],[0,.22,.045],[0,.8,.03],[0,.8,.03]];for(let q=0;q<5;q++){const A=at(f,[13.1*S,y[q]]),B=at(g,[13.1*S,y[q]]),D=at(g,[13.1*S,y[q+1]]),E=at(f,[13.1*S,y[q+1]]);S>0?quadf(A,E,D,B,C(c[q]),m[q]):quadf(A,B,D,E,C(c[q]),m[q])}}
        else{const A=at(f,prof[k]),B=at(g,prof[k]),D=at(g,prof[k+1]),E=at(f,prof[k+1]),rib=(i%6===0);quadf(A,E,D,B,C(rib?'#3a3438':'#6a625f'),[0,.85,.035])}
        }
      // outside shell
      for(let k=0;k<prof.length-1;k++){const s=1.09,A=at(f,[prof[k][0]*s,prof[k][1]*s+(prof[k][1]>5?.5:0)]),B=at(g,[prof[k][0]*s,prof[k][1]*s+(prof[k][1]>5?.5:0)]),D=at(g,[prof[k+1][0]*s,prof[k+1][1]*s+(prof[k+1][1]>5?.5:0)]),E=at(f,[prof[k+1][0]*s,prof[k+1][1]*s+(prof[k+1][1]>5?.5:0)]);quadf(A,B,D,E,C('#36343a'),[0,.9,0])}
      if((i-a)%3===0){for(const s of[-1,1]){this.add('tubeWarm',M4(f.p[0]+f.nx*8.6*s,6.62,f.p[1]+f.nz*8.6*s,f.t,1,1,1,0,-.38*s));this.splat(f.p[0]+f.nx*7*s,f.p[1]+f.nz*7*s,14,'#ff9a45',.5)}this.lampPos.push([f.p[0],f.p[1]])}
      if((i-a)%14===7)this.add('jetfan',M4(f.p[0],6.2,f.p[1],f.t));
      for(let u=-16;u<=16;u+=3)this.busy(f.p[0]+f.nx*u,f.p[1]+f.nz*u,2,true)}
    for(const[i,s]of[[a,-1],[b-1,1]]){const f=fr(i),o=f.t;for(const u of[-17.4,17.4])this.add('slab',M4(f.p[0]+f.nx*u,5.2,f.p[1]+f.nz*u,o,6.4,10.4,2.4));this.add('slab',M4(f.p[0],9.4,f.p[1],o,30,3.2,2.4));
      const c=Math.cos(o),q=Math.sin(o);this.sign(f.p[0]+q*1.35*s,9.4,f.p[1]+c*1.35*s,s>0?o:o+Math.PI,11,2.4,uvH(13),1.5);for(const u of[-12.6,12.6])this.add('tubeRed',M4(f.p[0]+f.nx*u+q*1.4*s,3.6,f.p[1]+f.nz*u+c*1.4*s,o,1,1,1,Math.PI/2))}
    const g=new T.BufferGeometry();for(const[n,v]of[['position',pos],['normal',nor],['color',col],['aMat',mat]])g.setAttribute(n,new T.Float32BufferAttribute(v,3));const m=new T.Mesh(g,uber);m.receiveShadow=true;this.g.add(m)}
  bridge(){ // twin-tower suspension span across the bay
    const L=road('highway').line,n=L.length,idx=[];for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l;if(isWater(a[0]+nx*20,a[1]+nz*20)&&isWater(a[0]-nx*20,a[1]-nz*20))idx.push(i)}
    const s=idx[0]-6,e=idx[idx.length-1]+6,len=e-s,t1=Math.round(s+len*.22),t2=Math.round(s+len*.78),fr=i=>{const a=L[i%n],b=L[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return{x:a[0],z:a[1],nx:(b[1]-a[1])/l,nz:-(b[0]-a[0])/l,ry:Math.atan2(b[0]-a[0],b[1]-a[1])}};this.bridgeMid=fr(Math.round((s+e)/2));
    for(const t of[t1,t2]){const f=fr(t);this.add('tower',M4(f.x,0,f.z,f.ry));for(const u of[-14.6,14.6])this.splat(f.x+f.nx*u,f.z+f.nz*u,24,'#ff3158',.4)}
    const H=46,y=i=>{if(i<t1)return lerp(2.5,H,smooth(0,1,(i-s)/(t1-s))*.4+.6*((i-s)/(t1-s))**1.6);if(i>t2)return lerp(2.5,H,((e-i)/(e-t2))**1.6*.6+.4*smooth(0,1,(e-i)/(e-t2)));const u=(i-t1)/(t2-t1)*2-1;return lerp(6,H,u*u)};
    for(const q of[-1,1]){const pts=[];for(let i=s;i<=e;i+=2){const f=fr(i);pts.push(new T.Vector3(f.x+f.nx*14.6*q,y(i),f.z+f.nz*14.6*q));if((i-s)%4===0&&y(i)>4)this.add('hanger',M4(f.x+f.nx*14.6*q,0,f.z+f.nz*14.6*q,0,1,y(i),1));if((i-s)%4===2)this.add('bulb',M4(f.x+f.nx*14.6*q,y(i)+.35,f.z+f.nz*14.6*q))}
      const m=new T.Mesh(merge([part(new T.TubeGeometry(new T.CatmullRomCurve3(pts),90,.24,6),'#5b4a50',.3,.6)]),uber);this.g.add(m)}}
  station(){const x=-150,z=-178;
    this.add('canopy',M4(x,0,z));for(const[a,b]of[[-13,-5],[13,-5],[-13,5],[13,5]]){this.obstacles.push([x+a,z+b,.55])}
    for(const a of[-8,0,8]){this.add('pump',M4(x+a,0,z));this.obstacles.push([x+a-.6,z,.7],[x+a+.6,z,.7])}
    for(let i=-2;i<=2;i++)this.splat(x+i*7,z,16,'#eef4ff',.5);
    this.sign(x,5.35,z+9.12,0,18,1.05,uvH(7),1.6);this.sign(x,5.35,z-9.12,Math.PI,18,1.05,uvH(7),1.6);
    this.sign(x+31,7,z+12,.4,3,6,uvV(22),1.5,true);this.box(x-4,z+27,26,12,0,5.2,3,.95,'#ff7a2f');this.sign(x-4,4.5,z+20.9,Math.PI,20,1.3,uvH(8),1.9)}
  parking(){const g=garage,slab=(y,h)=>this.add('slab',M4(g.x+1,y,g.z,0,g.hx*2+2,h,g.hz*2+2));
    slab(g.h+.45,.9);slab(g.h+4.2,.5);slab(g.h+7.9,.5);
    for(const c of g.cols){this.add('column',M4(c[0],0,c[1]));for(const y of[4.9,8.6])this.add('column2',M4(c[0],y,c[1]));this.obstacles.push([c[0],c[1],.62])}
    for(let i=-2;i<2;i++)for(let j=-3;j<=3;j++){const x=g.x+i*16.5+8.2,z=g.z+j*14.5-6;this.add('tubeCool',M4(x,g.h-.12,z));for(const y of[g.h+3.8,g.h+7.5])if(R()>.35)this.add('tubeCool',M4(x,y,z));this.splat(x,z,14,'#d6e6ff',.5);this.lampPos.push([x,z])}
    for(let j=-3;j<=3;j++)this.add('tubeRed',M4(g.x-g.hx-.05,g.h+.2,g.z+j*14.5,0,1,1,3.5));
    for(const y of[5.4,9.1,12.6])for(const s of[-1,1]){this.add('slab',M4(g.x+1,y+.1,g.z+s*(g.hz+.9),0,g.hx*2+2,.95,.18));this.add('slab',M4(g.x+(s>0?g.hx+2:-g.hx),y+.1,g.z,0,.18,.95,g.hz*2+2))}
    this.sign(g.x-g.hx-.35,g.h+2.1,g.z-22,-Math.PI/2,17,2.4,uvH(9),1.7);this.sign(g.x-g.hx-.4,g.h+6,g.z+24,-Math.PI/2,2.6,9.5,uvV(23),1.7,true);
    for(const[a,b]of[[-62,-46],[-62,46]]){this.add('mast',M4(200+a,0,140+b));this.splat(200+a*.8,140+b*.8,38,'#ffd7a3',.55)}this.splat(158,140,40,'#ffc58a',.3);
    for(let y=0;y<2;y++)for(let i=0;i<11;i++)if(R()>.4)this.add('parked',M4(g.x-28+i*5.6,[4.9,8.85][y],g.z+(R()>.5?44:-44)*(1),R()>.5?0:Math.PI),{c:R()})}
  drift(){const p=pads[0];
    for(const[a,b]of[[-58,-42],[58,-42],[-58,42],[58,42]]){this.add('mast',M4(p.x+a*1.08,0,p.z+b*1.13));this.splat(p.x+a*.8,p.z+b*.8,44,'#fff0da',.5)}this.splat(p.x,p.z,50,'#ffe1bd',.25);
    this.clip=[];const ring=(x,z,r,n,ph=0)=>{for(let i=0;i<n;i++){const a=i/n*TAU+ph;this.cones.push([x+Math.cos(a)*r,z+Math.sin(a)*r])}};
    ring(p.x-30,p.z-4,5.5,10);ring(p.x+30,p.z+4,5.5,10);for(let i=0;i<9;i++)this.cones.push([p.x-46+i*11.5,p.z+(i%2?33:29)]);for(let i=0;i<8;i++)this.cones.push([p.x-40+i*11.5,p.z-34]);
    for(const[x,z]of[[p.x-30,p.z-4],[p.x+30,p.z+4]]){this.add('tyres',M4(x,0,z));this.obstacles.push([x,z,1.5])}
    this.sign(p.x,6.5,p.z-p.hz-3.5,0,22,5.5,uvH(9),1.8);this.sign(p.x-p.hx-3.4,5.5,p.z-26,Math.PI/2,16,4,uvH(0),1.8);this.sign(p.x-28,5.5,p.z+p.hz+3.5,Math.PI,16,4,uvH(2),1.6);this.sign(p.x+24,5.5,p.z+p.hz+3.5,Math.PI,16,4,uvH(1),1.6);
    for(let i=0;i<14;i++)for(const s of[-1,1]){const x=p.x-52+i*8,z=p.z+s*(p.hz+1.6);if(dist(x,z)>.8)this.add('tyrewall',M4(x,0,z))}}

  box(x,z,w,d,ry,h,style,lit,neon){ // one building mass
    const s=R();this.add('building',M4(x,0,z,ry,w,h,d),{iDim:[w,h,d,s],iSty:[style,R(),lit??lerp(.22,.6,R()),0],iCol:new T.Color(neon||pick(R,NEON)).toArray()})}
  mass(x,z,w,d,ry,h,near){
    const style=h>60?(R()>.4?2:1):h>26?pick(R,[0,1,1,2]):near?pick(R,[0,3,3]):pick(R,[0,1,3]);const y=this.box(x,z,w,d,ry,h,style);
    const c=Math.cos(ry),s=Math.sin(ry),at=(u,v)=>[x+c*u+s*v,z-s*u+c*v];
    if(this.front){this.add('cornice',M4(x,h-.1,z,ry,w+.7,1,d+.7));this.add('ledge',M4(x,h>9?4.2:3.6,z,ry,w+.36,1,d+.36));if(style===0&&h<46){const n=Math.max(1,Math.round(w/3.3)),cw=w/n;for(let y=7.3;y<h-2;y+=3.1)this.add('balcony',M4(x-Math.sin(ry)*0+Math.sin(ry)*d/2,y,z+Math.cos(ry)*d/2,ry,w*.97,1,1))}else if(style===3)for(let y=7.4;y<h-2;y+=3.2)this.add('ledge',M4(x,y,z,ry,w+.16,.45,d+.16))}
    if(h>34&&R()>.35){const k=.55+R()*.25,h2=h*(1.12+R()*.3);this.box(x,z,w*k,d*k,ry,h2,style);h=h2;w*=k;d*=k}
    const n=h>12?1+(R()*3|0):1;for(let i=0;i<n;i++){const[a,b]=at((R()-.5)*w*.6,(R()-.5)*d*.6);this.add(pick(R,['roofbox','ac','tank','ac']),M4(a,h,b,ry+(R()>.5?Math.PI/2:0),.8+R()*.9))}
    if(h>58){const[a,b]=at(0,0);this.add('antenna',M4(a,h,b,0,1,.8+R()*1.4,1));this.add('beacon',M4(a,h+10,b))}
    return h}
  sign(x,y,z,ry,w,h,uv,k=1.4,thick=false,flick=0){this.signs.push([M4(x,y,z,ry,w,h,thick?.5:.16),{iUV:uv,iK:[k,flick]}]);}
  buildings(){
    // street fronts: face the road, carry signs and shops
    for(const r of roads){if(['pass','speedway'].includes(r.id))continue;const L=r.line,n=L.length,neon=r.id==='neon';
      for(const s of[1,-1]){let i=2;while(i<n-2){
        const w=neon?7+R()*8:r.id==='highway'?16+R()*18:10+R()*13,d=neon?9+R()*7:12+R()*12,j=Math.min(n-2,i+Math.round(w/5)),a=L[j-1],b=L[j+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l*s,nz=-(b[0]-a[0])/l*s,off=r.hw+(neon?3.4:r.id==='highway'?7:4.4)+d/2,x=L[j][0]+nx*off,z=L[j][1]+nz*off,ry=Math.atan2(-nx,-nz);
        if(zone(x,z)==='city'&&!this.rect(x,z,w,d,ry)){this.rect(x,z,w,d,ry,true);this.front=1;
          const dc=Math.hypot(x+20,z+90),h0=neon?9+R()*17:r.id==='highway'?16+R()*46*(1-smooth(200,560,dc))+R()*22:10+R()*26,h=this.mass(x,z,w,d,ry,h0,neon),_f=this.front=0,fx=x-nx*(d/2),fz=z-nz*(d/2),tx=nz,tz=-nx,H=Math.min(h,h0);
          const lights=neon?.2:.13;this.splat(fx-nx*3,fz-nz*3,neon?11:12,pick(R,NEON),lights);
          const num=neon?1+(R()*3|0):R()>.45?1:0;for(let q=0;q<num;q++){const id=(R()*32)|0,u=(R()-.5)*(w-1.5),sh=clamp(H*(.3+R()*.25),3.2,neon?7.5:11),yy=Math.min(H-sh/2-.3,4.6+sh/2+R()*3);
              this.sign(fx-nx*1.05+tx*u,yy,fz-nz*1.05+tz*u,ry+Math.PI/2,sh/4,sh,uvV(id),1.5+R()*.8,true,R()>.9?1:0);this.splat(fx-nx*3+tx*u,fz-nz*3+tz*u,neon?12:15,NEON[id%8],neon?.3:.24)}
          if(R()<(neon?.75:.4)){const id=(R()*16)|0,sw=Math.min(w*.86,8.5);this.sign(fx-nx*.16,neon?4.25:4.9,fz-nz*.16,ry,sw,sw*.22+.35,uvH(id),1.35);}
          if(neon){for(const u of[-w/2+.2,w/2-.2])if(R()>.55)this.add('neonV',M4(fx-nx*.12+tx*u,0,fz-nz*.12+tz*u,ry,1,H*.92,1),{aCol:new T.Color(pick(R,NEON)).multiplyScalar(3.2).toArray()});
            if(R()>.4)this.add('awning',M4(fx,3.3,fz,ry,w*.9,1,1),{});if(R()>.35)this.add('vending',M4(fx-nx*.55+tx*(w/2-1.2),0,fz-nz*.55+tz*(w/2-1.2),ry)),this.splat(fx-nx*1.6+tx*(w/2-1.2),fz-nz*1.6+tz*(w/2-1.2),5,'#dfeaff',.5);
            for(let q=0;q<3;q++)if(R()>.4)this.add('lantern',M4(fx-nx*.8+tx*(q-1)*1.4,3,fz-nz*.8+tz*(q-1)*1.4,R()*3));
            for(let y=5;y<H-3;y+=3.1)if(R()>.55)this.add('acwall',M4(fx-nx*.3+tx*(R()-.5)*w*.8,y,fz-nz*.3+tz*(R()-.5)*w*.8,ry))}
          else if(H>15&&H<48&&R()>.62){const id=(R()*16)|0,bw=Math.min(w*.95,15);this.sign(fx+nx*1.2,h+bw*.27+.9,fz+nz*1.2,ry,bw,bw*.5,uvH(id),1.35);this.splat(fx-nx*8,fz-nz*8,26,NEON[id%8],.22);this.add('frame',M4(fx+nx*1.5,h,fz+nz*1.5,ry,bw,1,1))}
          i=j+Math.round(w/5)+(R()>.85?3:0)}else i+=2}}}
    // fill the blocks behind
    for(let gx=-880;gx<880;gx+=21)for(let gz=-880;gz<880;gz+=21){if(Math.max(Math.abs(gx+10),Math.abs(gz))>640&&R()>.45)continue;const w=13+R()*13,d=13+R()*13,x=gx+R()*8,z=gz+R()*8,ry=R()>.8?R()*.4:0,q=dist(x,z);if(q<9||zone(x,z)!=='city'||this.rect(x,z,w,d,ry))continue;this.rect(x,z,w,d,ry,true);
      const dc=Math.hypot(x+20,z+80),h=lerp(14,64,(1-smooth(60,460,dc))*R())+R()*R()*70*(1-smooth(350,620,dc))+R()*12;this.mass(x,z,w,d,ry,h,false)}
    // broadcast mast landmark
    this.add('mastTower',M4(-262,0,-92.5+52));}
  skyline(){for(let i=0;i<380;i++){const a=R()*TAU,r=1010+R()*560,x=Math.cos(a)*r,z=Math.sin(a)*r,bay=isWater(x*.7,z*.7)&&r<1250;if(bay)continue;const h=40+R()*R()*260;this.box(x,z,24+R()*34,24+R()*34,R()*3,h,R()>.5?1:2,.2+R()*.35);if(h>130)this.add('beacon',M4(x,h+2,z,0,3,3,3))}}
  props(){
    for(const r of roads){if(r.id==='speedway'||r.id==='port1'||r.id==='port2')continue;const L=r.line;for(let i=5;i<L.length-3;i+=3){const a=L[i],b=L[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(const s of[1,-1]){const nx=(b[1]-a[1])/l*s,nz=-(b[0]-a[0])/l*s,o=r.hw+1.7+R()*1.2,x=a[0]+nx*o,z=a[1]+nz*o,q=dist(x,z);if(q<1.1||q>4.5||isWater(x,z)||inTunnel(a[0],a[1]))continue;const ry=Math.atan2(-nx,-nz),k=R();
      if(r.id!=='neon'&&i%6===2&&k>.25&&!this.busy(x,z,.6)){{const m=M4(x+nx*.8,0,z+nz*.8,R()*6,.85+R()*.4,.85+R()*.4,.85+R()*.4);this.add('trunk',m);this.add(R()<(r.id==='avenue'||r.id==='pass'||r.id==='southmid'?.8:.3)?'sakura':'leaf',m);this.splat(x+nx*.8,z+nz*.8,7,'#ffc9d6',.16)}continue}
      if(k<.07)this.add('bin',M4(x,0,z,ry));else if(k<.12)this.add('coneS',M4(x,0,z));else if(k<.17)this.add('box3',M4(x,0,z,ry));else if(k<.2&&r.id!=='highway')this.add('bikerack',M4(x,0,z,ry))}}}
    for(const c of this.cones){c[2]=1}
  }
  barriers(){ // marching squares on the distance field, then extruded profiles
    const lvl=.35,pt=(x0,z0,a,x1,z1,b)=>{const t=(lvl-a)/(b-a);return[lerp(x0,x1,t)-HALF,lerp(z0,z1,t)-HALF]},segs=new Map(),key=p=>(p[0]*50|0)+','+(p[1]*50|0),S=[];
    for(let z=0;z<N-1;z++)for(let x=0;x<N-1;x++){const a=sdf[z*N+x],b=sdf[z*N+x+1],c=sdf[(z+1)*N+x+1],d=sdf[(z+1)*N+x],k=(a<lvl)|(b<lvl)<<1|(c<lvl)<<2|(d<lvl)<<3;if(!k||k===15)continue;
      const e=[()=>pt(x,z,a,x+1,z,b),()=>pt(x+1,z,b,x+1,z+1,c),()=>pt(x,z+1,d,x+1,z+1,c),()=>pt(x,z,a,x,z+1,d)];
      const tb={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[2,0]],10:[[0,1],[2,3]],11:[[2,1]],12:[[1,3]],13:[[1,0]],14:[[0,3]]}[k];for(const[i,j]of tb){const p=e[i](),q=e[j]();S.push([p,q]);segs.set(key(p),S.length-1)}}
    const used=new Uint8Array(S.length),chains=[];for(let i=0;i<S.length;i++){if(used[i])continue;const c=[S[i][0]];let k=i;while(k!==undefined&&!used[k]){used[k]=1;c.push(S[k][1]);k=segs.get(key(S[k][1]))}if(c.length>8)chains.push(c)}
    const pos=[],nor=[],col=[],mat=[],kc=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]};
    const jersey=[[0,0],[.02,.12],[.2,.36],[.27,.86],[.45,.86],[.5,0]],rail=[[.1,.42],[.02,.5],[.12,.58],[.12,.62],[.02,.7],[.1,.78],[.16,.78],[.16,.42]],cJ=kc('#75727a'),cR=kc('#9aa0aa'),cS=kc('#8a1430');
    const hl=road('highway').line,isHw=(x,z)=>{let m=1e9;for(let i=0;i<hl.length;i+=4){const d=(hl[i][0]-x)**2+(hl[i][1]-z)**2;if(d<m)m=d}return m<17*17};
    for(let c of chains){c=c.filter((_,i)=>i%2===0||i===c.length-1);for(let k=0;k<3;k++)c=c.map((p,i)=>i&&i<c.length-1?[(c[i-1][0]+p[0]*2+c[i+1][0])/4,(c[i-1][1]+p[1]*2+c[i+1][1])/4]:p);let acc=0;
      const G=c.map((p,i)=>{const g=grad(p[0],p[1]);return g});
      for(let i=0;i<c.length-1;i++){const a=c[i],b=c[i+1],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(inTunnel(mx,mz)||blockDist(mx,mz)<1.2&&mx<-600)continue;const spd=zone(mx,mz)==='speed',hw=spd||isHw(mx,mz),wat=isWater(mx+G[i][0]*6,mz+G[i][1]*6),P=hw?jersey:rail;acc+=l;const stripe=hw&&Math.floor(acc/2.4)%(spd?2:9)===0;
        const V=(p,g,[u,y])=>[p[0]+g[0]*u,y,p[1]+g[1]*u];
        for(let k=0;k<P.length-1;k++){const A=V(a,G[i],P[k]),B=V(b,G[i+1],P[k]),D=V(b,G[i+1],P[k+1]),E=V(a,G[i],P[k+1]);let ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=E[0]-A[0],vy=E[1]-A[1],vz=E[2]-A[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,L=Math.hypot(nx,ny,nz)||1;const out=[P[k+1][1]-P[k][1],-(P[k+1][0]-P[k][0])],des=[-G[i][0]*out[0],-out[1],-G[i][1]*out[0]],f=nx*des[0]+ny*des[1]+nz*des[2]<0?-1:1;nx*=f/L;ny*=f/L;nz*=f/L;
          for(const q of f>0?[A,B,D,A,D,E]:[A,D,B,A,E,D]){pos.push(...q);nor.push(nx,ny,nz);col.push(...(hw?(stripe&&k===2?cS:cJ):cR));mat.push(...(hw?[0,.75,0]:[.85,.38,0]))}}
        if(!hw&&i%2===0)this.add('post',M4(a[0]+G[i][0]*.22,0,a[1]+G[i][1]*.22,Math.atan2(G[i][0],G[i][1])));
        if(hw&&i%8===0)this.add('reflector',M4(a[0]+G[i][0]*.24,.62,a[1]+G[i][1]*.24,Math.atan2(-G[i][0],-G[i][1])));
        if(wat){const A=V(a,G[i],[.5,.05]),B=V(b,G[i+1],[.5,.05]),D=V(b,G[i+1],[1.4,-5]),E=V(a,G[i],[1.4,-5]);(this.skirt??=[]).push(...A,...B,...D,...A,...D,...E)}}}
    // split into cells for culling
    const cell=new Map();for(let i=0;i<pos.length;i+=9){const k=Math.floor((pos[i]+HALF)/150)*99+Math.floor((pos[i+2]+HALF)/150);cell.has(k)||cell.set(k,[]);cell.get(k).push(i)}
    for(const L of cell.values()){const g=new T.BufferGeometry();for(const[n,v]of[['position',pos],['normal',nor],['color',col],['aMat',mat]]){const a=new Float32Array(L.length*9);L.forEach((i,k)=>{for(let j=0;j<9;j++)a[k*9+j]=v[i+j]});g.setAttribute(n,new T.BufferAttribute(a,3))}const m=new T.Mesh(g,uber);m.castShadow=m.receiveShadow=true;g.computeBoundingSphere();m.boundingSphere=g.boundingSphere;m.layers.set(LAYER_DETAIL);this.cells.push([m,460]);this.g.add(m)}
    if(this.skirt){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.skirt,3));g.computeVertexNormals();const m=new T.Mesh(g,patch(new T.MeshStandardMaterial({color:0x2a2a30,side:T.DoubleSide,roughness:.9}),{key:'skirt'}));m.layers.set(LAYER_NOREFL);this.g.add(m)}}

  signMesh(){
    const tex=atlas(),g=new T.BoxGeometry(1,1,1),mat=patch(new T.MeshStandardMaterial({color:0x111116,roughness:.35,metalness:.2}),{key:'sign',uniforms:{uAtlas:{value:tex}},vpars:'attribute vec4 iUV;attribute vec2 iK;varying vec2 vS,vK;varying float vF;',vert:'vS=iUV.xy+uv*iUV.zw;vK=iK;vF=step(.5,abs(normal.z));',pars:'uniform sampler2D uAtlas;varying vec2 vS,vK;varying float vF;',
      emis:`float fl=1.;if(vK.y>.5){float q=floor(uTime*13.);fl=mix(1.,.12,step(.72,h11(q+vS.x*91.))*step(.5,h11(floor(uTime*.7)+vS.x*7.)));}totalEmissiveRadiance+=texture2D(uAtlas,vS).rgb*vK.x*vF*fl*1.15;`});
    this.inst(g,mat,this.signs,{attrs:[['iUV',4],['iK',2]],recv:false});
    // green road guide signs
    const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d'),F='"Yu Gothic","Noto Sans CJK JP","MS Gothic",sans-serif';
    [['湾岸線','Bayshore','都心 →','Central'],['首都高速','Highway','← 夜走','Neon Alley']].forEach(([a,b,d,e],i)=>{const X=i*512;x.fillStyle='#0c4a33';x.fillRect(X,0,512,256);x.strokeStyle='#e9efe9';x.lineWidth=6;x.strokeRect(X+10,10,492,236);x.fillStyle='#f3f6f1';x.textBaseline='middle';x.font=`800 74px ${F}`;x.fillText(a,X+34,82);x.font=`600 40px ${F}`;x.fillText(b,X+36,164);x.font=`800 54px ${F}`;x.fillText(d,X+300,86);x.font=`600 32px ${F}`;x.fillText(e,X+302,162)});
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
    for(const k of[0,1]){const pg=new T.PlaneGeometry(8.4,3.4),uv=pg.attributes.uv;for(let i=0;i<4;i++)uv.setX(i,uv.getX(i)*.5+k*.5);const L=(this.rs||[]).filter(r=>r[4]===k).map(r=>[M4(r[0],r[1],r[2],r[3])]);if(L.length)this.inst(merge([part(box(8.5,3.5,.1,0,0,-.08),'#55585f',.6,.5)]),uber,L);if(L.length)this.inst(pg,patch(new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.38,roughness:.5}),{key:'rs'}),L)}}

  emit(){ // prop geometry (detail where the camera gets close, simple where it does not)
    const D='#24232a',G={},lampG=(c,glow)=>merge([part(cyl(.09,.14,8.4,8,0,4.2,0),'#3d3f47',.6,.5),part(cyl(.24,.28,.5,8,0,.25,0),'#2c2d33',.4,.6),part(box(.09,.09,2.7,0,8.45,1.25,0,-.09),'#3d3f47',.6,.5),part(box(.36,.13,.95,0,8.6,2.65),'#33353c',.5,.5),part(box(.28,.04,.8,0,8.52,2.65),c,0,.5,glow)]);
    G.lamp=[lampG('#ffb066',26),{shadow:true}];G.lampCool=[lampG('#d5e4ff',16),{shadow:true}];
    G.pole=[merge([part(cyl(.13,.19,9.4,8,0,4.7,0),'#5d5a58',0,.9),part(box(1.7,.1,.1,0,8.6,.05),'#46444a',.4,.6),part(box(1.2,.1,.1,0,7.2,.05),'#46444a',.4,.6),part(cyl(.27,.27,.85,10,.42,6.6,.1),'#8b8c90',.5,.5),part(box(.5,.72,.3,-.05,2.2,.28),'#77787c',.3,.6),part(cyl(.05,.07,.14,6,.7,8.7,.05),'#c8c8c8',0,.3),part(cyl(.05,.07,.14,6,-.7,8.7,.05),'#c8c8c8',0,.3),part(box(.3,1.6,.02,0,1.7,.17),'#d8a11a',0,.7)]),{shadow:true,far:330}];
    G.traffic=[merge([part(cyl(.08,.12,6,8,0,3,0),'#8b8d92',.5,.5),part(box(4.6,.09,.09,-2.2,5.8,0),'#8b8d92',.5,.5),part(box(1.3,.42,.26,-4,5.6,0),'#1c1d20',.3,.5),...[-4.4,-4,-3.6].flatMap((x,i)=>[1,-1].map(s=>part(new T.CylinderGeometry(.14,.14,.05,14).rotateX(Math.PI/2).translate(x,5.6,.15*s),['#1fe0a0','#4a3208','#470a10'][i],0,.4,i===0?7:.4)))]),{shadow:true}];
    G.gantry=[merge([...[-14.3,14.3].map(x=>part(cyl(.2,.26,8.9,10,x,4.45,0),'#6d7078',.6,.5)),...[8.7,7.7].map(y=>part(box(28.8,.16,.16,0,y,.0),'#6d7078',.6,.5)),...Array.from({length:14},(_,i)=>part(box(.08,1.35,.08,-13+i*2,8.2,0,0,0,(i%2?1:-1)*.8),'#6d7078',.6,.5))]),{shadow:true}];
    G.tower=[merge([...[-14.6,14.6].flatMap(x=>[part(box(2,48,2.6,x,24-1,0),'#8d8790',.2,.6),part(box(.16,44,.16,x+1.05,23,1.35),'#ff2d55',0,.5,9),part(box(.16,44,.16,x-1.05,23,-1.35),'#ff2d55',0,.5,9),part(box(3.4,1.6,4,x,.2,0),'#5e5a62',0,.8)]),...[17,33,46].map(y=>part(box(29,2.1,1.9,0,y,0),'#8d8790',.2,.6)),part(box(27,.14,.14,0,15.9,1),'#ff2d55',0,.5,8)]),{}];
    G.hanger=[merge([part(cyl(.05,.05,1,4,0,.5,0),'#6f6a72',.5,.5)]),{far:420}];G.bulb=[merge([part(new T.OctahedronGeometry(.2),'#ffd9a8',0,.5,16)]),{}];
    G.slab=[merge([part(box(1,1,1),'#7a757c',0,.86,.02)]),{shadow:false}];
    G.column=[merge([part(box(.86,4.4,.86,0,2.2,0),'#6e6b70',0,.8),part(box(.9,.5,.9,0,.55,0),'#d99a17',0,.6),part(box(.9,.22,.9,0,1.05,0),'#1b1a1d',0,.6),part(box(.9,.3,.9,0,1.75,0),'#6d1028',0,.6,.4)]),{shadow:true}];G.column2=[merge([part(box(.7,3.4,.7,0,1.7,0),'#5f5c62',0,.85)]),{}];
    const tube=(c,g,l=4.2)=>[merge([part(box(.16,.07,l),c,0,.5,g),part(box(.34,.06,l+.2,0,.06,0),'#2a2a30',.3,.6)]),{}];G.tubeWarm=tube('#ffa050',18);G.tubeCool=tube('#dbe8ff',11,5);G.tubeRed=tube('#ff2145',9);
    G.jetfan=[merge([part(new T.CylinderGeometry(.62,.62,4,16,1,true).rotateX(Math.PI/2).translate(-1.4,0,0),'#80838a',.7,.4),part(new T.CylinderGeometry(.62,.62,4,16,1,true).rotateX(Math.PI/2).translate(1.4,0,0),'#80838a',.7,.4)]),{}];
    G.canopy=[merge([part(box(32,.9,18,0,5.5,0),'#c9c4bd',.1,.5),...[[32.2,.14,0,9.06],[32.2,.14,0,-9.06],[.14,18.2,16.06,0],[.14,18.2,-16.06,0]].map(([w,d,x,z])=>part(box(w,.12,d,x,5.08,z),'#ff6a2a',0,.5,5)),...[-10,-3.4,3.4,10].flatMap(x=>[-5,0,5].map(z=>part(box(2.4,.05,.9,x,5.01,z),'#f2f6ff',0,.4,9))),...[[-13,-5],[13,-5],[-13,5],[13,5]].map(([x,z])=>part(box(.6,5.1,.6,x,2.55,z),'#d8d4cc',.2,.4)),...[-8,0,8].map(x=>part(box(3.4,.2,1.3,x,.1,0),'#8b8890',0,.8))]),{shadow:true}];
    G.pump=[merge([...[-.62,.62].flatMap(x=>[part(box(.78,1.75,.56,x,1.07,0),'#e2ded6',.1,.35),part(box(.8,.3,.58,x,1.78,0),'#8a1430',.1,.4,.5),part(box(.5,.3,.02,x,1.4,.29),'#9fe3ff',0,.3,2.4),part(box(.5,.3,.02,x,1.4,-.29),'#9fe3ff',0,.3,2.4),part(cyl(.03,.03,1,6,x+.44,1.1,.1),'#111',0,.6)])]),{shadow:true}];
    G.mast=[merge([part(cyl(.18,.3,15,10,0,7.5,0),'#5d6068',.6,.5),part(box(3.6,.14,.4,0,14.9,0),'#3b3d44',.5,.5),...[-1.4,-.5,.5,1.4].flatMap(x=>[.32,-.32].map(z=>part(box(.62,.42,.1,x,14.6,z,0,z>0?.5:-.5),'#fff0d8',0,.4,22)))]),{shadow:true}];
    const tyre=(y,x=0,z=0)=>part(new T.TorusGeometry(.3,.13,5,9).rotateX(Math.PI/2).translate(x,y,z),'#17171a',0,.85);
    G.tyres=[merge([...[0,1,2,3].flatMap(k=>[0,1,2,3,4,5].map(i=>tyre(.13+k*.25,Math.cos(i/6*TAU)*.95,Math.sin(i/6*TAU)*.95))),part(cyl(.05,.05,3.4,8,0,1.7,0),'#ddd',.4,.4),part(box(1.3,.7,.03,.7,3,0),'#d2183f',0,.6,1.2)]),{shadow:true}];
    G.tyrewall=[merge([0,1,2].flatMap(k=>[-1.6,-.95,-.3,.35,1,1.65].map(x=>tyre(.13+k*.25,x)))),{shadow:true,far:220}];
    G.building=null;Object.assign(G,this.extra);
    G.roofbox=[merge([part(box(3.4,2.4,3,0,1.2,0),'#3b3a42',0,.9),part(box(.9,1.7,.05,.6,.95,1.53),'#22232a',.3,.6),part(box(3.6,.15,3.2,0,2.45,0),'#2b2a31',0,.9)]),{far:520}];
    G.ac=[merge([part(box(1.5,1.1,1,0,.7,0),'#8a8c92',.4,.6),part(cyl(.42,.42,.05,14,0,1.28,0),'#1f2025',.3,.6),part(box(1.5,1.1,1,1.8,.7,0),'#7c7e84',.4,.6),part(cyl(.42,.42,.05,14,1.8,1.28,0),'#1f2025',.3,.6)]),{far:360}];
    G.tank=[merge([part(cyl(1.25,1.25,2,14,0,2.4,0),'#77716c',0,.8),part(new T.ConeGeometry(1.35,.6,14).translate(0,3.7,0),'#514d4a',0,.8),...[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].map(([x,z])=>part(box(.12,1.5,.12,x,.75,z),'#333',.4,.6))]),{far:420}];
    G.antenna=[merge([part(cyl(.05,.16,10,6,0,5,0),'#6c6f77',.6,.5),part(box(1.6,.06,.06,0,6,0),'#6c6f77',.6,.5),part(box(.06,.06,1.2,0,7.4,0),'#6c6f77',.6,.5)]),{far:600}];
    G.acwall=[merge([part(box(.8,.56,.32),'#b3b0aa',.1,.7),part(new T.CylinderGeometry(.22,.22,.03,12).rotateX(Math.PI/2).translate(-.12,0,.17),'#2c2c30',.3,.6)]),{far:150}];
    G.vending=[merge([part(box(1.05,1.85,.72,0,.95,0),'#b9172f',.2,.35),part(box(.86,1.02,.03,0,1.26,.37),'#eaf4ff',0,.3,2.6),...[0,1,2].flatMap(r=>[-.3,-.1,.1,.3].map((x,i)=>part(cyl(.055,.055,.2,7,x,.92+r*.32,.385),['#d5203e','#1f64d2','#19a35b','#f0a020'][(i+r)%4],.3,.3,.5))),part(box(.6,.16,.03,0,.36,.37),'#111',0,.5)]),{far:220,shadow:true}];
    G.lantern=[merge([part(new T.SphereGeometry(.24,12,10).scale(1,1.25,1),'#ff3326',0,.6,2.6),part(cyl(.13,.13,.06,10,0,.3,0),'#111',0,.5),part(cyl(.13,.13,.06,10,0,-.3,0),'#111',0,.5)]),{far:200}];
    G.awning=[merge([part(box(1,.07,1.5,0,0,.72,0,.3),'#5a1226',0,.85),part(box(1,.26,.04,0,-.32,1.42),'#c8bfae',0,.85)]),{far:260}];
    G.cornice=[merge([part(box(1,.34,1,0,0,0),'#6a6366',0,.8),part(box(.985,.5,.985,0,.3,0),'#4c474b',0,.85)]),{far:420,refl:false}];G.ledge=[merge([part(box(1,.24,1),'#8a8284',0,.75)]),{far:300}];
    G.balcony=[merge([part(box(1,.16,1.05,0,0,.5),'#8c8584',0,.8),part(box(1,.05,.05,0,1.02,1),'#b9bcc4',.8,.35),part(box(1,.86,.03,0,.55,1),'#39424e',.2,.12,.02),...[-.5,-.25,0,.25,.5].map(x=>part(box(.004,1.05,.05,x*.995,.5,1),'#b9bcc4',.8,.35)),...[-.497,.497].map(x=>part(box(.006,1,1,x,.5,.5),'#6a6464',0,.8))]),{far:260}];
    G.bin=[merge([part(box(.55,.95,.5,0,.5,0),'#2e4a46',.1,.6),part(box(.6,.08,.55,0,1,0),'#1d1f22',.1,.6)]),{far:120}];
    const cone=merge([part(box(.42,.04,.42,0,.02,0),'#1a1a1d',0,.8),part(new T.ConeGeometry(.16,.68,14).translate(0,.37,0),'#ff4a17',0,.6,.12),part(cyl(.088,.112,.11,14,0,.36,0),'#f4f4f4',0,.4,.35)]);G.coneS=[cone,{far:160,shadow:true}];this.coneGeo=cone;
    G.box3=[merge([part(box(.9,1.25,.42,0,.63,0),'#74787a',.3,.6),part(box(.7,.9,.02,0,.7,.22),'#5e6264',.3,.6)]),{far:150}];
    G.bikerack=[merge([-.6,0,.6].flatMap(x=>[part(new T.TorusGeometry(.35,.03,6,14,Math.PI).translate(x,.4,0),'#9a9da3',.8,.35)])),{far:120}];
    G.post=[merge([part(box(.12,.86,.1,0,.43,0),'#85888f',.8,.45)]),{far:190}];G.reflector=[merge([part(box(.12,.12,.04),'#ffb347',0,.3,3.2)]),{far:260}];
    G.frame=[merge([part(box(1,.12,.12,0,.5,0),'#2b2b31',.4,.6),...[-.42,-.14,.14,.42].map(x=>part(box(.018,3,.16,x,1.4,.1),'#2b2b31',.4,.6))]),{far:400}];
    G.mastTower=[merge([...[0,1,2,3].flatMap(i=>{const a=i*Math.PI/2+Math.PI/4;return[0,1,2,3,4,5,6,7].map(k=>{const r0=7*(1-k/9)**1.35,r1=7*(1-(k+1)/9)**1.35,y0=k*11,y1=(k+1)*11,A=new T.Vector3(Math.cos(a)*r0,y0,Math.sin(a)*r0),B=new T.Vector3(Math.cos(a)*r1,y1,Math.sin(a)*r1),l=A.distanceTo(B),g=new T.BoxGeometry(.42,l,.42).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize())).translate(...A.add(B).multiplyScalar(.5).toArray());return part(g,k%2?'#a8182f':'#d5cfc8',.2,.6,k%2?.5:.3)})}),...[1,2,3,4,5,6,7].flatMap(k=>{const r=7*(1-k/9)**1.35;return[part(box(r*1.5,.25,r*1.5,0,k*11,0),'#ff5a30',0,.6,1.6)]}),part(cyl(.15,.3,20,8,0,98,0),'#ddd',.3,.5,.4)]),{}];
    for(const[k,v]of Object.entries(G))if(v&&this.items[k]&&(BIG.has(k)||(v[1].refl=v[1].far&&v[1].far<250?false:v[1].refl??2),1))this.inst(v[0],uber,this.items[k].map(i=>[i[0]]),v[1]);
    // glowing tubes with their own colour
    const glow=new T.MeshBasicMaterial({color:0xffffff});glow.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aCol;varying vec3 vC;').replace('#include <begin_vertex>','#include <begin_vertex>\nvC=aCol;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vC;').replace('#include <color_fragment>','diffuseColor.rgb*=vC;')};
    this.inst(new T.BoxGeometry(.07,1,.07).translate(0,.5,0),glow,this.items.neonV,{attrs:[['aCol',3]]});
    // light cones under the lamps
    const cm=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'attribute vec3 aCol;varying vec3 vC,vN,vV;varying float vY;void main(){vC=aCol;vY=position.y/8.4;vec4 w=instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal;vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'varying vec3 vC,vN,vV;varying float vY;void main(){float d=length(vV);float f=abs(dot(normalize(vN),normalize(vec3(vV.x,0.,vV.z))));gl_FragColor=vec4(vC*pow(f,2.2)*pow(clamp(vY,0.,1.),1.7)*.11*smoothstep(3.,14.,d)*smoothstep(240.,90.,d),1.);}'});
    this.inst(new T.CylinderGeometry(.25,4.4,8.4,20,1,true).translate(0,4.2,0),cm,this.items.cone,{attrs:[['aCol',3]],refl:false,far:260});
    const bm=this.beaconMat=new T.MeshBasicMaterial({color:0xff2030});this.inst(new T.SphereGeometry(.38,8,6),bm,this.items.beacon,{});
    foliage(this);this.buildingMesh();
  }
  buildingMesh(){
    const g=new T.BoxGeometry(1,1,1).translate(0,.5,0);
    const m=patch(new T.MeshStandardMaterial({color:0xffffff,roughness:.8}),{key:'bld',vpars:'attribute vec4 iDim,iSty;attribute vec3 iCol;flat varying vec4 vD,vT;flat varying vec3 vNe;varying vec3 vLP,vLN,vVl;',vert:'vD=iDim;vT=iSty;vNe=iCol;vLP=position*iDim.xyz;vLN=normal;',
      vertEnd:'\n{vec3 d=vWP-cameraPosition;vVl=vec3(dot(normalize(instanceMatrix[0].xyz),d),dot(normalize(instanceMatrix[1].xyz),d),dot(normalize(instanceMatrix[2].xyz),d));}',pars:FACADE,
      color:'facade(diffuseColor.rgb);',rough:'roughnessFactor=gR;',emis:'totalEmissiveRadiance+=gEm;',
      after:`if(gGl>.01){vec3 V=normalize(cameraPosition-vWP),N=inverseTransformDirection(normal,viewMatrix);float f=.04+.96*pow(1.-saturate(dot(N,V)),5.);reflectedLight.indirectSpecular+=(envS(reflect(-V,N),2.5)*.8+vec3(.012,.014,.024))*f*gGl;}`});
    this.inst(g,m,this.items.building,{attrs:[['iDim',4],['iSty',4],['iCol',3]],recv:false})}
  lightmap(){const t=new T.CanvasTexture(this.lc);t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;U.uLight.value=t;
    const d=new Float32Array(N*N*2);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;d[k*2]=sdf[k];const X=i-HALF,Z=j-HALF,q=zone(X,Z);d[k*2+1]=isWater(X,Z)?1:q==='speed'?-1:q==='forest'?-.6:0}
    const h=new Uint16Array(d.length);for(let i=0;i<d.length;i++)h[i]=T.DataUtils.toHalfFloat(d[i]);const s=new T.DataTexture(h,N,N,T.RGFormat,T.HalfFloatType);s.minFilter=s.magFilter=T.LinearFilter;s.needsUpdate=true;U.uSdf.value=s}
  groundMat(mark){
    return patch(new T.MeshStandardMaterial({color:0xffffff,roughness:.6,...(mark?{transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexColors:true}:{})}),{key:mark?'gmark':'ground',uniforms:{},
      vpars:'uniform mat4 uReflM;varying vec4 vRP;',vertEnd:'\nvRP=uReflM*vec4(vWP,1.);',
      pars:`varying vec4 vRP;float gGs,gPud,gRough,gWat,gSd;vec3 gNw;
      void surf(inout vec3 alb,inout float al){vec2 p=vWP.xz;vec2 sd=texture2D(uSdf,(p+${HALF.toFixed(1)}+.5)/${N.toFixed(1)}).rg;gSd=sd.x;gGs=0.;float d=sd.x;
        vec4 n1=texture2D(uNoise,p*.23),n2=texture2D(uNoise,p*.031),n3=texture2D(uNoise,p*.0083+.37),n4=texture2D(uNoise,p*.011+.7);float dc=length(cameraPosition-vWP);
        gWat=${mark?'0.':'step(.5,sd.y)*step(1.35,d)'};
        float low=n2.b*.55+n3.b*.65;float edge=smoothstep(-2.6,-.2,d)*.22;
        gPud=smoothstep(.6,.82,low+edge)*uWet;vec3 nm=texture2D(uNrm,p*.23).xyz*2.-1.;vec3 nl=texture2D(uNrm,p*.05).xyz*2.-1.;
        vec2 q=mix(nm.xy*.16+nl.xy*.05,nl.xy*.012+vec2(sin(p.x*2.1+uTime*1.3),cos(p.y*1.9+uTime*1.1))*.0025,gPud)*smoothstep(110.,12.,dc);
        ${mark?`float wear=smoothstep(.18,.5,n1.g*.6+n2.g*.55);al*=wear*.92*(1.-.5*gPud);gRough=mix(.34,.08,gPud);`:
        `if(d<0.){vec3 as=vec3(.078,.078,.086)*(.6+.75*n1.r)*(.72+.5*n2.g)*(.85+.4*n4.b);as=mix(as,as*.35,texture2D(uNoise,p*.019).a*.3);as*=1.-.3*smoothstep(.25,.0,abs(fract(n4.b*3.)-.5));alb=as*mix(1.,.5,gPud);gRough=mix(mix(.55,.36,uWet),.03,gPud);
           float ln=smoothstep(.1,.06,abs(d+.75))*smoothstep(.15,.45,n1.g*.6+n2.g*.6);alb=mix(alb,vec3(.42,.41,.38),ln*.9*(1.-.4*gPud));
         }else{vec2 t=p/.6;vec2 f=abs(fract(t)-.5);float g=smoothstep(.5,.46,max(f.x,f.y));alb=vec3(.13,.125,.13)*(.55+.45*g)*(.7+.5*h21(floor(t)))*(.75+.45*n2.g);alb=mix(alb,vec3(.05),smoothstep(3.6,3.7,d));gRough=mix(.55,.1,gPud);
           if(d<.35)alb=vec3(.13);float gs=smoothstep(-.1,-.5,sd.y)*smoothstep(.9,1.6,d);gGs=gs;alb=mix(alb,vec3(.03,.062,.022)*(.45+.9*n1.r)*(.6+.8*n2.g),gs);gRough=mix(gRough,.9,gs);gPud*=1.-gs;}
         if(gWat>.5){alb=vec3(.004,.007,.012);gRough=.05;gPud=1.;vec2 w=texture2D(uNrm,p*.012+uTime*vec2(.006,.004)).xy+texture2D(uNrm,p*.027-uTime*vec2(.005,.007)).xy-1.;q=w*.22*smoothstep(420.,20.,dc)+w*.03;}`}
        gNw=normalize(vec3(q.x,1.,q.y));}`,
      color:'surf(diffuseColor.rgb,diffuseColor.a);',rough:'roughnessFactor=gRough;',normal:'normal=normalize((viewMatrix*vec4(gNw,0.)).xyz);',
      light:'cl*=mix(.3,1.,keyShadow());cl*=1.-.4*gPud;',
      after:`{vec3 V=normalize(cameraPosition-vWP);float nv=saturate(dot(vec3(gNw.x*.5,gNw.y,gNw.z*.5),V));float f=.025+.975*pow(1.-nv,4.6);float dc=length(cameraPosition-vWP);
        vec3 rf=vec3(0.);if(uReflOn>.5){vec2 uv=vRP.xy/vRP.w+gNw.xz*vec2(.55,.9)*(gWat>.5?1.4:1.);float l=gRough*6.2;float sp=gRough*.075+.0015;
          for(int i=0;i<5;i++){float k=float(i)-2.;vec2 o=vec2(k*.0012*gRough*8.,k*sp);rf+=min(textureLod(uRefl,uv+o,l*.72).rgb,vec3(18.))*(1.-abs(k)*.22);}rf/=3.68;}
        else rf=cityLight(vWP,vec3(0.,1.,0.))*.12;
        float amt=mix(.55,1.2,gPud)*uWet*(1.-.94*gGs);reflectedLight.indirectSpecular+=rf*f*amt*2.1;}`})}
  ground(){const g=new T.PlaneGeometry(3000,3000,1,1).rotateX(-Math.PI/2),m=this.groundMesh=new T.Mesh(g,this.groundMat(false));m.receiveShadow=true;this.scene.add(m);this.markMat=this.groundMat(true)}
  markings(){
    const pos=[],col=[],W=[.62,.6,.56],Y=[.62,.36,.05],RD=[.5,.03,.07],quadp=(a,b,c,d,k)=>{for(const p of[a,b,c,a,c,d]){pos.push(p[0],.012,p[1]);col.push(...k)}};
    const strip=(x,z,dx,dz,w,k)=>{const l=Math.hypot(dx,dz)||1,nx=dz/l*w/2,nz=-dx/l*w/2;quadp([x+nx,z+nz],[x+dx+nx,z+dz+nz],[x+dx-nx,z+dz-nz],[x-nx,z-nz],k)};
    const inOther=(x,z,id)=>roads.some(r=>r.id!==id&&r.line.some((p,i)=>i%2===0&&(p[0]-x)**2+(p[1]-z)**2<(r.hw+1.5)**2))||pads.some(p=>Math.abs(p.x-x)<p.hx+2&&Math.abs(p.z-z)<p.hz+2);
    for(const r of roads){const L=r.line,n=L.length,off=r.id==='highway'?[[-6.2,3],[6.2,3],[-.16,0,1],[.16,0,1]]:r.id==='neon'?[]:[[0,2,1]];
      for(let i=0;i<(r.closed?n:n-1);i++){const a=L[i],b=L[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l;if(r.id==='highway'?false:inOther(a[0],a[1],r.id))continue;
        for(const[o,dash,yel]of off){if(dash&&i%(dash+1)>=dash-1&&dash>1)continue;strip(a[0]+nx*o,a[1]+nz*o,b[0]-a[0],b[1]-a[1],.14,yel?Y:W)}
        if(r.id==='highway'&&i%70===35)for(const s of[-3,-9.2,3,9.2]){const f=s>0?1:-1,q=(u,v)=>[a[0]+nx*(s+u)+nz*-v*f,a[1]+nz*(s+u)+nx*v*f];quadp(q(-.09,-1.8),q(.09,-1.8),q(.09,.8),q(-.09,.8),W);quadp(q(-.42,.7),q(.42,.7),q(0,2.2),q(0,2.2),W)}}}
    // crossings
    for(const[id,i]of[['neon',10],['neon',95],['neon',132],['neon',215],['avenue',52],['avenue',88],['avenue',135],['southmid',28],['southeast',26],['southwest',30],['gas',40],['gas',110]]){const L=road(id).line,a=L[i],b=L[i+1];if(!a||!b)continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l,h=road(id).hw-1.2;for(let u=-h;u<h;u+=.95)strip(a[0]+tz*u,a[1]-tx*u,tx*3.2,tz*3.2,.46,W)}
    // parking bays
    const p=pads[1];for(const row of[-1,1])for(let x=p.x-p.hx+7;x<p.x+p.hx-6;x+=2.9)strip(x,p.z+row*(p.hz-6.4),0,row*5.4,.12,W);for(const z of[-17,17])for(let x=p.x-p.hx+20;x<p.x-14;x+=2.9){strip(x,p.z+z-5,0,10,.12,W)}for(const z of[-17,17])strip(p.x-p.hx+20,p.z+z,37,0,.12,W);
    // drift ground: figure eight guide and clipping zones
    const d=pads[0],circ=(x,z,r,k,w=.2)=>{for(let i=0;i<64;i++){const a=i/64*TAU,b=(i+1)/64*TAU;if(w<.3&&i%2)continue;strip(x+Math.cos(a)*r,z+Math.sin(a)*r,(Math.cos(b)-Math.cos(a))*r,(Math.sin(b)-Math.sin(a))*r,w,k)}};
    for(const[x,z]of[[d.x-30,d.z-4],[d.x+30,d.z+4]]){circ(x,z,6.6,RD,.5);circ(x,z,16,W);circ(x,z,22,Y)}
    for(const id of['speedway','pass']){const r=road(id),L=r.line,n=L.length;for(let i=2;i<n-3;i++){const a=L[i],b=L[i+1],c=L[Math.min(n-1,i+4)],d=L[Math.max(0,i-3)],A=Math.atan2(b[0]-d[0],b[1]-d[1]),B=Math.atan2(c[0]-b[0],c[1]-b[1]),k=Math.atan2(Math.sin(B-A),Math.cos(B-A));if(Math.abs(k)<.09)continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l;for(const o of[1,-1])strip(a[0]+nx*o*(r.hw-.55),a[1]+nz*o*(r.hw-.55),b[0]-a[0],b[1]-a[1],.8,i%2?[.62,.05,.07]:W)}}
    // start lines
    for(const c of circuits){const q=c.line[4],t=c.tan[4];let w=0;while(dist(q[0]+t[1]*w,q[1]-t[0]*w)<-.6&&w<14)w+=.5;let v=0;while(dist(q[0]-t[1]*v,q[1]+t[0]*v)<-.6&&v<14)v+=.5;for(let u=-v;u<w-.5;u+=.7)for(let k=0;k<3;k++)if((Math.round((u+v)/.7)+k)%2)strip(q[0]+t[1]*(u+.35)+t[0]*k*.7,q[1]-t[0]*(u+.35)+t[1]*k*.7,t[0]*.7,t[1]*.7,.7,W)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('normal',new T.Float32BufferAttribute(new Float32Array(pos.length).map((_,i)=>i%3===1?1:0),3));
    const m=new T.Mesh(g,this.markMat);m.receiveShadow=true;m.renderOrder=1;m.layers.set(LAYER_NOREFL);this.scene.add(m)}
  sky(){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{uNoise:U.uNoise,uTime:U.uTime},vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader:`varying vec3 d;uniform sampler2D uNoise;uniform float uTime;void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec3 c=mix(vec3(.085,.05,.085),vec3(.012,.017,.045),smoothstep(0.,.5,h));c+=vec3(.12,.05,.035)*exp(-h*8.);vec3 mo=normalize(vec3(-.42,.36,-.62));float md=dot(v,mo);c+=vec3(.9,.92,1.)*smoothstep(.99955,.9997,md)*1.6*(.8+.3*texture2D(uNoise,v.xy*3.).g)+vec3(.05,.06,.1)*pow(max(md,0.),220.);
      vec2 u=v.xz/(h+.16);float n=texture2D(uNoise,u*.045+uTime*.0006).b*.6+texture2D(uNoise,u*.13-uTime*.0009).b*.4;float cl=smoothstep(.42,.8,n)*smoothstep(.02,.2,h);c=mix(c,vec3(.085,.06,.09)*(.5+n),cl*.7);
      vec3 q=floor(v*260.);float s=fract(sin(dot(q,vec3(12.98,78.23,37.7)))*43758.5);c+=vec3(.7,.8,1.)*step(.9993,s)*(1.-cl)*smoothstep(.15,.4,h)*.5;gl_FragColor=vec4(c,1.);}`});
    const s=new T.Mesh(new T.SphereGeometry(1000,32,16),m);s.frustumCulled=false;s.renderOrder=-5;this.scene.add(s)}
  update(cam,t,lod=1){for(const[m,f]of this.cells){const b=m.boundingSphere;m.visible=Math.hypot(b.center.x-cam.x,b.center.z-cam.z)-b.radius<f*lod}
    for(const q of this.trains)q.m.position.x=q.s*((((t*26+(q.s>0?0:700))%2100)+2100)%2100-1050);const F=zone(cam.x,cam.z);this.petals.geometry.instanceCount=F==='forest'?260:F==='port'?0:90;
    const k=.5+.5*Math.sin(t*2.4);this.beaconMat.color.setRGB(.4+9*k*k,.1*k,.2*k)}
  nearestLamp(x,z,out){let b=null,d=1e9;for(const l of this.lampPos){const q=(l[0]-x)**2+(l[1]-z)**2;if(q<d){d=q;b=l}}out.x=b[0];out.z=b[1];return Math.sqrt(d)}
}
