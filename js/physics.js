// Rear-wheel-drive vehicle model: slip-angle tyres, friction circle, weight transfer, gears, turbo.
import {clamp,lerp,smooth,damp,wrapA} from './util.js';
import {dist,grad} from './map.js';
const G=9.81;
const tyre=(a,B,C)=>Math.sin(C*Math.atan(B*a));
export class Vehicle{
  constructor(spec){this.spec=spec;this.obstacles=null;this.assist=1;this.ai=false;this.reset(0,0,0)}
  reset(x,z,yaw){Object.assign(this,{x,z,yaw,vx:0,vz:0,r:0,steer:0,rpm:900,gear:1,shiftT:0,boost:0,nitro:this.nitro??.6,nitroOn:false,ax:0,ay:0,pitch:0,pitchV:0,roll:0,rollV:0,heave:0,
    beta:0,speed:0,vf:0,vl:0,wheelRot:[0,0,0,0],wheelspin:0,slipR:0,slipF:0,drifting:false,hit:0,hitX:0,hitZ:0,hitN:[0,0],events:[],throttle:0,brake:0,hand:0,reverse:false,sinceHit:9,armed:0,push:0})}
  get fwd(){return[Math.sin(this.yaw),Math.cos(this.yaw)]}
  step(dt,inp){
    const s=this.spec,L=s.a+s.b,sy=Math.sin(this.yaw),cy=Math.cos(this.yaw);
    let vf=this.vx*sy+this.vz*cy, vl=this.vx*cy-this.vz*sy;
    const speed=Math.hypot(vf,vl);this.sinceHit+=dt;
    // pedals: S brakes when rolling forward, reverses when stopped
    let thr=inp.throttle,brk=inp.brake;
    if(vf<1.2&&brk>.1&&thr<.1&&!inp.noReverse){this.reverse=true}else if(thr>.1||vf>2)this.reverse=false;
    let drive=thr;if(this.reverse){drive=-brk*.55;brk=thr}
    if(this.reverse&&vf>-1&&thr>.1)this.reverse=false;
    this.throttle=damp(this.throttle,Math.abs(drive),drive?9:14,dt);this.brake=brk;this.hand=inp.hand?1:0;
    const beta=speed>2?Math.atan2(vl,Math.abs(vf)):0;this.beta=beta;const ab=Math.abs(beta);
    // steering: limited with speed; assist adds natural counter-steer towards the direction of travel
    const fastK=smooth(12,55,speed),gm=this.ai?1.32:1.48+.95*fastK,sens=this.sens||1,max=lerp(.62,.25,smooth(4,48,speed))*(.6+.4*sens),slide=smooth(.1,.3,ab);
    const target=clamp(inp.steer*lerp(max,Math.max(max,.42),slide)+(vf>3?beta*lerp(.35,.86,slide)*lerp(.55,1,this.assist):0),-.78,.78);
    this.steer=damp(this.steer,target,lerp(16,18,slide),dt);
    const d=this.steer;
    // loads
    const W=s.mass*G,df=.5*1.2*s.down*speed*speed;
    const Fzf=Math.max(W*.15,W*s.b/L-s.mass*this.ax*s.h/L+df*.45),Fzr=Math.max(W*.2,W*s.a/L+s.mass*this.ax*s.h/L+df*.55);
    // engine
    const ratios=s.gears,wr=.33,ratio=ratios[this.gear-1]*s.final;
    const wheelV=Math.abs(vf)+this.wheelspin*lerp(16,5,smooth(10,60,speed));
    let rpm=wheelV/wr*ratio*9.549;
    this.shiftT=Math.max(0,this.shiftT-dt);
    if(this.shiftT<=0&&!this.reverse){
      if(rpm>s.red*.965&&this.gear<ratios.length){this.gear++;this.shiftT=.16;this.events.push('up')}
      else if(this.gear>1){const lo=wheelV/wr*ratios[this.gear-2]*s.final*9.549;if(lo<s.red*(thr>.5?.70:.5)){this.gear--;this.shiftT=.1;this.events.push('down')}}
    }
    if(this.reverse)this.gear=1;
    const free=900+this.throttle*(speed<2?3600:0);
    this.rpm=damp(this.rpm,clamp(Math.max(rpm,free),900,s.red*1.01),this.shiftT>0?9:20,dt);
    this.boost=damp(this.boost,this.throttle*smooth(.3,.62,this.rpm/s.red),this.throttle>.4?2.4:7,dt);
    const useN=inp.nitro&&this.nitro>.01&&thr>.1&&vf>2;
    if(useN){this.nitro=Math.max(0,this.nitro-dt*.2);if(!this.nitroOn)this.events.push('nitro')}this.nitroOn=useN;
    const x=this.rpm/s.red,torque=s.torque*(0.62+.52*Math.sin(clamp(x,.05,1.05)*2.6))*(.72+.28*this.boost);
    let Fd=torque*ratio*.86/wr*(this.shiftT>0?.15:1)*Math.sign(drive)*this.throttle;
    if(useN)Fd+=s.mass*5.2;
    Fd=clamp(Fd,-s.mass*6,(s.power*(useN?1.35:1))/Math.max(speed,7));
    // traction control when the driver is simply going straight
    const muR=s.grip*gm,FmR=muR*Fzr,loose=this.armed?1:smooth(.45,.95,Math.abs(inp.steer))*smooth(.2,.5,this.push)*thr;
    const cap=lerp(this.ai?.55:.8,1.3,loose);
    let spin=0;
    if(Math.abs(Fd)>FmR*cap)Fd=Math.sign(Fd)*FmR*cap;
    if(Math.abs(Fd)>FmR){spin=clamp(Math.abs(Fd)/FmR-1,0,.6)/.6}
    if(speed<5&&thr>.8&&!this.ai)spin=Math.max(spin,.55*(1-speed/5));
    this.wheelspin=damp(this.wheelspin,spin,9,dt);
    let Fxr=clamp(Fd,-FmR,FmR)*(1-.12*spin);
    const use=clamp(Math.abs(Fd)/FmR,0,1);
    let latR=Math.sqrt(1-use*use*(this.ai||this.armed?.72:.3));
    // brakes
    const sg=Math.sign(vf)*smooth(0,.6,Math.abs(vf));
    let Fxf=-sg*brk*s.grip*Fzf*.92;Fxr-=sg*brk*FmR*.55;if(brk>.2)latR*=lerp(1,.86,brk);
    if(this.hand){Fxr=-sg*FmR*.42+Fxr*.25;latR*=lerp(.3,.44,slide)}
    // tyres
    const vlf=vl+s.a*this.r,vlr=vl-s.b*this.r,av=Math.max(Math.abs(vf),1.5);
    const af=Math.atan2(vlf,av)-d*(vf<-.5?-1:1),ar=Math.atan2(vlr,av);
    this.slipF=af;this.slipR=ar;
    let Fyf=-s.grip*gm*s.front*Fzf*tyre(af,10.5,1.42),Fyr=-FmR*tyre(ar,11,1.5)*latR;
    // resistances
    const drag=.5*1.2*s.drag*speed,Fr=s.mass*.13;
    let Fx=Fxr+Fxf*Math.cos(d)-Fyf*Math.sin(d)-drag*vf-Fr*sg-(this.throttle<.05&&!this.reverse?s.mass*.55*sg:0);
    let Fy=Fyr+Fyf*Math.cos(d)+Fxf*Math.sin(d)-drag*vl;
    let M=s.a*(Fyf*Math.cos(d)+Fxf*Math.sin(d))-s.b*Fyr;
    // keep momentum in a powered slide, stop full spins
    // a slide is started on purpose: handbrake, brake flick, or holding full lock on the gas at lower speed
    this.push=thr>.8&&Math.abs(inp.steer)>.8&&speed>8&&speed<33?this.push+dt:0;
    if(this.hand&&speed>6||brk>.5&&Math.abs(inp.steer)>.7&&speed>12||this.push>.5)this.armed=1;
    else if(ab<.13||(ab<.3&&Math.abs(inp.steer)<.2)||thr<.1&&ab<.25)this.armed=0;
    if(slide>0&&vf>4){
      // drift controller: steering picks a slip angle, throttle keeps it alive, lifting or counter-steering ends it
      const dir=Math.sign(beta),into=-inp.steer*dir,fast=smooth(14,46,speed);
      let want=0;
      if(!this.ai&&this.armed){
        const peak=lerp(.9,.66,fast);
        if(this.hand)want=dir*peak*1.12;
        else if(thr>.15)want=dir*(into>=0?lerp(peak*.52,peak,into):lerp(peak*.52,-peak*.35,-into));
        else want=into>0?dir*.3*into:0;
      }
      if(!this.ai&&this.armed){ // tighten the slide so it follows the corner
        const A=-dir*s.mass*slide*(3.5+5*clamp(into,-.6,1))*(.35+.65*thr);Fx-=A*vl/speed;Fy+=A*vf/speed}
      const om=(Fx/s.mass*-vl+Fy/s.mass*vf)/(speed*speed),k=this.ai?7:lerp(1.6,3.4,this.assist);
      const rd=clamp(om+(beta-want)*k,-2.6,2.6);
      M=lerp(M,(rd-this.r)*s.inertia*9,slide*(this.ai?.9:lerp(.5,.88,this.assist)));
      if(!this.ai&&this.armed){Fx+=s.mass*slide*(thr*lerp(3.4,1.2,fast)-ab*speed*.17);}
    }
    if(this.push>.5&&!this.ai&&vf>6)M+=inp.steer*s.inertia*6*(1-slide);
    if(this.hand&&!this.ai&&vf>6)M+=inp.steer*s.inertia*8*(1-slide);
    // crisp turn-in: pull the yaw rate towards what the tyres can hold at this speed
    if(!this.ai&&!this.armed&&vf>5){const w=clamp(inp.steer*1.2*sens,-1,1)*Math.min(s.grip*gm*G*.92/speed,2)*(.7+.3*sens);M+=(w-this.r)*s.inertia*9*smooth(5,9,vf)*(1-slide)}
    // integrate in body frame
    const ax=Fx/s.mass,ay=Fy/s.mass;
    this.ax=damp(this.ax,ax,12,dt);this.ay=damp(this.ay,ay,12,dt);
    vf+=(ax+vl*this.r)*dt;vl+=(ay-vf*this.r)*dt;this.r+=M/s.inertia*dt;
    // low speed: blend to a kinematic model, kills jitter
    const low=1-smooth(1.5,5,Math.hypot(vf,vl));
    if(low>0&&!(this.hand&&speed>2)){const kr=vf*Math.tan(d)/L;this.r=lerp(this.r,kr,low*Math.min(1,dt*18));vl=lerp(vl,kr*s.b,low*Math.min(1,dt*14))}
    if(speed<.35&&Math.abs(drive)<.05){vf*=1-Math.min(1,dt*8);vl*=1-Math.min(1,dt*8);this.r*=1-Math.min(1,dt*8)}
    this.r=clamp(this.r,-3.4,3.4);
    this.yaw=wrapA(this.yaw+this.r*dt);{const S=Math.sin(this.yaw),C=Math.cos(this.yaw);this.vx=vf*S+vl*C;this.vz=vf*C-vl*S}
    this.x+=this.vx*dt;this.z+=this.vz*dt;
    this.vf=vf;this.vl=vl;this.speed=Math.hypot(vf,vl);
    this.drifting=this.speed>7&&vf>3&&ab>.19;
    if(this.drifting&&!useN)this.nitro=Math.min(1,this.nitro+dt*.075*(1+ab));
    this.nitro=Math.min(1,this.nitro+dt*.006);
    this.collide();
    // suspension
    const spr=(p,v,t,k,c)=>{const a=(t-p)*k-v*c;return[p+(v+a*dt)*dt,v+a*dt]};
    [this.pitch,this.pitchV]=spr(this.pitch,this.pitchV,clamp(-this.ax*.0062,-.055,.055),130,13);
    [this.roll,this.rollV]=spr(this.roll,this.rollV,clamp(this.ay*.0075,-.085,.085),110,11);
    const wv=vf/wr*dt,rv=(this.hand&&vf>2?0:(vf+Math.sign(drive||1)*this.wheelspin*14)/wr)*dt;
    this.wheelRot[0]+=wv;this.wheelRot[1]+=wv;this.wheelRot[2]+=rv;this.wheelRot[3]+=rv;
  }
  impulse(px,pz,nx,nz,pen,rest,fr,massK=1){ // contact at world point, normal pushes the car out
    const s=this.spec,rx=px-this.x,rz=pz-this.z;this.x+=nx*pen;this.z+=nz*pen;
    const vpx=this.vx+this.r*rz,vpz=this.vz-this.r*rx,vn=vpx*nx+vpz*nz;if(vn>=0)return 0;
    const rn=rz*nx-rx*nz,I=s.inertia*1.6,j=-(1+rest)*vn/(1/s.mass+rn*rn/I)*massK;
    const tx=-nz,tz=nx,vt=vpx*tx+vpz*tz,rt=rz*tx-rx*tz,jt=clamp(-vt/(1/s.mass+rt*rt/I),-j*fr,j*fr);
    const ix=nx*j+tx*jt,iz=nz*j+tz*jt;this.vx+=ix/s.mass;this.vz+=iz/s.mass;this.r+=(rz*ix-rx*iz)/I;
    const h=-vn;if(h>1){this.hit=Math.max(this.hit,h);this.hitX=px;this.hitZ=pz;this.hitN=[nx,nz];if(h>2.2)this.sinceHit=0}return h}
  collide(){
    const s=this.spec,sy=Math.sin(this.yaw),cy=Math.cos(this.yaw),hl=s.len/2-.1,hw=s.wid/2-.02;
    if(dist(this.x,this.z)>-3.2)for(const[u,v]of[[1,1],[1,-1],[-1,1],[-1,-1],[.2,1],[.2,-1]]){
      const px=this.x+sy*hl*u+cy*hw*v,pz=this.z+cy*hl*u-sy*hw*v,d=dist(px,pz)+.12;
      if(d>0){const g=grad(px,pz);this.impulse(px,pz,-g[0],-g[1],Math.min(d,.6),.22,.22)}}
    if(this.obstacles)for(const o of this.obstacles){const dx=o[0]-this.x,dz=o[1]-this.z;if(dx*dx+dz*dz>14)continue;
      const u=clamp(dx*sy+dz*cy,-hl,hl),v=clamp(dx*cy-dz*sy,-hw,hw),px=this.x+sy*u+cy*v,pz=this.z+cy*u-sy*v,ex=px-o[0],ez=pz-o[1],l=Math.hypot(ex,ez)||.01,rad=o[2]||.45;
      if(l<rad)this.impulse(px,pz,ex/l,ez/l,rad-l,.25,.2)}
  }
}
export function carVsCar(A,B){
  const dx=B.x-A.x,dz=B.z-A.z;if(dx*dx+dz*dz>30)return 0;let best=0;
  for(const u of[-1.35,0,1.35])for(const w of[-1.35,0,1.35]){
    const ax=A.x+Math.sin(A.yaw)*u,az=A.z+Math.cos(A.yaw)*u,bx=B.x+Math.sin(B.yaw)*w,bz=B.z+Math.cos(B.yaw)*w,ex=bx-ax,ez=bz-az,l=Math.hypot(ex,ez)||.01;
    if(l<1.86){const nx=ex/l,nz=ez/l,p=(1.86-l)/2;A.x-=nx*p;A.z-=nz*p;B.x+=nx*p;B.z+=nz*p;
      const mx=(ax+bx)/2,mz=(az+bz)/2,vn=(B.vx-A.vx)*nx+(B.vz-A.vz)*nz;
      if(vn<0){const j=-vn*.62;A.vx-=nx*j;A.vz-=nz*j;B.vx+=nx*j;B.vz+=nz*j;
        A.r-=clamp(((mz-A.z)*nx-(mx-A.x)*nz)*j*.12,-.7,.7);B.r+=clamp(((mz-B.z)*nx-(mx-B.x)*nz)*j*.12,-.7,.7);
        if(-vn>best){best=-vn;A.hit=Math.max(A.hit,-vn);A.hitX=mx;A.hitZ=mz;A.hitN=[-nx,-nz]}}}}
  return best}
