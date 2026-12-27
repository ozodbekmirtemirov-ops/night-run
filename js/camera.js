// Camera rig: six driving cameras, an automatic drift angle, menu orbits and replay shots.
import {clamp,lerp,damp,smooth,wrapA} from './util.js';
import {dist,grad} from './map.js';
import {Vector3} from 'three';
export const CAMS=['Chase','Close cinematic','Low angle','Front bumper','Side follow','Cockpit'];
export class CameraRig{
  constructor(cam){this.cam=cam;this.mode=0;this.yaw=0;this.fov=60;this.blend=1;this.p=new Vector3();this.t=new Vector3();this.p0=new Vector3();this.t0=new Vector3();this.auto=0;this.side=1;this.shake=0;this.shakeOn=true;this.driftCam=true;this.acc=0;this.orbit=0;this.time=0}
  snap(v){this.yaw=v.yaw;this.blend=1;this.auto=0;this.acc=0}
  next(){this.cut();this.mode=(this.mode+1)%CAMS.length;return CAMS[this.mode]}
  cut(){this.p0.copy(this.p);this.t0.copy(this.t);this.blend=0}
  free(x,z,X,Z,m=.75){ // slide the camera back over the road when it would leave it
    for(let i=0;i<6;i++){const d=dist(X,Z);if(d<-m)break;const g=grad(X,Z);X-=g[0]*(d+m+.05);Z-=g[1]*(d+m+.05)}
    const dx=X-x,dz=Z-z,l=Math.hypot(dx,dz);if(l<3){const k=3/(l||1);return[x+(l?dx*k:0),z+(l?dz*k:3)]}return[X,Z]}
  drive(v,car,dt,drift){
    this.show=false;    this.time+=dt;const S=car.S,sp=v.speed,vy=sp>4&&v.vf>0?Math.atan2(v.vx,v.vz):v.yaw,mix=clamp(wrapA(vy-v.yaw),-1.2,1.2);
    const want=v.yaw+mix*(this.mode===2?.45:.62);this.yaw+=wrapA(want-this.yaw)*(1-Math.exp(-dt*lerp(4,7.5,smooth(4,30,sp))));this.yaw=wrapA(this.yaw);this.acc=damp(this.acc,clamp(v.ax,-9,9),3,dt);
    const f=(a,d)=>[Math.sin(a)*d,Math.cos(a)*d],sx=v.x,sz=v.z,kv=smooth(10,75,sp),P=this.p,L=this.t;let fov=60,m=this.mode;
    // long slides swing the camera out to the side, low and wide
    const useAuto=this.driftCam&&drift.active&&drift.time>1.6&&(m===0||m===1);if(useAuto)this.side=Math.sign(v.beta)||this.side;this.auto=damp(this.auto,useAuto?1:0,useAuto?1.5:2.4,dt);
    if(m<=2||m===4){let d,h,ly,off=0,la=3.4;
      if(m===0){d=5.7+kv*1.1+this.acc*.055;h=1.95-kv*.25;ly=.95;fov=58+kv*20}else if(m===1){d=4.35+this.acc*.04;h=1.15;ly=.82;off=.16;fov=50+kv*18}else if(m===2){d=4.7;h=.42;ly=.72;off=.24;fov=64+kv*16}else{d=5.2;h=.95;ly=.62;off=-1.45;la=.6;fov=50+kv*10}
      const a=this.auto,k=a*a*(3-2*a);off+=this.side*k*.72;d+=k*.5;h=lerp(h,.85,k*.8);la=lerp(la,1.3,k);fov=lerp(fov,56+kv*10,k);
      if(this.cam.aspect<.95){d*=1.12;h*=1.16}const b=f(this.yaw+off,-d);const[X,Z]=this.free(sx,sz,sx+b[0],sz+b[1]);P.set(X,h,Z);const g=f(this.yaw+off*.35,la);L.set(sx+g[0],ly,sz+g[1])}
    else{const c=(z,y,x=0)=>[sx+Math.sin(v.yaw)*z+Math.cos(v.yaw)*x,y,sz+Math.cos(v.yaw)*z-Math.sin(v.yaw)*x];
      if(m===3){P.set(...c(1.55,1.02-v.pitch*.6));L.set(...c(20,.35));fov=70+kv*18}
      else{const S=car.S,ez=S.type===0?-.1:S.type===3?-.72:-.3;P.set(...c(ez,S.ry(ez)-.205+v.heave*.5,.36));const q=v.beta*.35;L.set(P.x+Math.sin(v.yaw+q)*10,P.y-1.15-v.pitch*6,P.z+Math.cos(v.yaw+q)*10);fov=74+kv*8}}
    if(v.nitroOn)fov+=6;this.fov=damp(this.fov,fov,3.2,dt);
    this.shake=damp(this.shake,(kv*kv*.32+v.wheelspin*.12+(v.nitroOn?.3:0)+(v.drifting?.1:0)),5,dt);this.bump=Math.max(0,(this.bump||0)-dt*2.2);this.apply(dt,v.roll*(m===5?1:-.25))}
  apply(dt,roll=0){
    const c=this.cam;let P=this.p,L=this.t;if(this.blend<1){this.blend=Math.min(1,this.blend+dt*1.7);const k=smooth(0,1,this.blend);c.position.lerpVectors(this.p0,P,k);this.tmp??=new Vector3();this.tmp.lerpVectors(this.t0,L,k)}else{c.position.copy(P);(this.tmp??=new Vector3()).copy(L)}
    const s=this.shakeOn?(this.shake||0)*.035+(this.bump||0)*.16:0,t=this.time;c.position.x+=Math.sin(t*41)*s;c.position.y=Math.max(.22,c.position.y+Math.sin(t*53+1)*s*.8);c.position.z+=Math.cos(t*47)*s;
    c.up.set(0,1,0);c.lookAt(this.tmp);if(roll)c.rotateZ(roll*.5);
    let fov=this.fov;const tall=c.aspect<.95;if(tall){const hf=this.show?46:lerp(47,58,clamp((this.fov-56)/22));fov=Math.min(92,2*Math.atan(Math.tan(hf*Math.PI/360)/c.aspect)*180/Math.PI);if(this.mode!==5&&this.mode!==3||this.show)c.rotateX(-(this.show?.02:.19))}
    if(Math.abs(c.fov-fov)>.02){c.fov=fov;c.updateProjectionMatrix()}}
  showcase(v,dt,garage,drag=0){ // slow orbit for the menu and garage
    this.show=true;const tall=this.cam.aspect<.95;    this.time+=dt;this.orbit+=dt*(garage?.1:0)+drag;const t=this.time*.11,a=garage?v.yaw+.62+this.orbit:v.yaw+.55+Math.sin(t)*.34,d=(garage?6.1:6.4)*(tall?1.12:1),h=garage?1.35:.95+Math.sin(t*.7)*.25;
    this.p.set(v.x+Math.sin(a)*d,h,v.z+Math.cos(a)*d);const r=!tall?(garage?-1.0:-1.5):0;this.t.set(v.x+Math.cos(a)*r,tall?(garage?-1.5:-.55):innerWidth>800?.62:.1,v.z-Math.sin(a)*r);this.fov=garage?38:36;this.shake=0;this.apply(dt)}
  replay(v,dt,t){ // cycle of film-style shots
    this.show=true;    this.time+=dt;const n=Math.floor(t/2.6)%5;if(n!==this.shot){this.shot=n;const a=v.yaw+(n%2?1:-1)*.5,k=Math.max(9,v.speed*.9);let X=v.x+Math.sin(v.yaw)*k+Math.cos(a)*3.4*(n%2?1:-1),Z=v.z+Math.cos(v.yaw)*k-Math.sin(a)*3.4*(n%2?1:-1);for(let i=0;i<6;i++){const d=dist(X,Z);if(d>-1){const g=grad(X,Z);X-=g[0]*(d+1.1);Z-=g[1]*(d+1.1)}}this.fx=X;this.fz=Z;this.blend=1}
    const at=(a,d,h)=>{const[X,Z]=this.free(v.x,v.z,v.x+Math.sin(v.yaw+a)*d,v.z+Math.cos(v.yaw+a)*d);this.p.set(X,h,Z)};
    if(n===0||n===3){this.p.set(this.fx,n?.5:1.1,this.fz);this.t.set(v.x,.6,v.z);const d=Math.hypot(this.fx-v.x,this.fz-v.z);this.fov=clamp(420/Math.max(d,7),16,58)}
    else if(n===1){at(2.5,4.4,.42);this.t.set(v.x,.6,v.z);this.fov=46}else if(n===2){at(-1.25+this.time*.12%1,5,.8);this.t.set(v.x,.55,v.z);this.fov=42}else{at(.55,5.4,.65);this.t.set(v.x,.6,v.z);this.fov=44}
    this.shake=.2;this.apply(dt)}
}
