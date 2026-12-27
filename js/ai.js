// Opponent driver: follows the racing line, brakes for corners, avoids other cars.
import {clamp,wrapA} from './util.js';
import {dist,grad} from './map.js';
export class Driver{
  constructor(v,track,idx,skill,lane){Object.assign(this,{v,track,idx,skill,lane,stuck:0,prog:0,lap:0,side:0})}
  think(dt,others,rubber=0){
    const v=this.v,T=this.track,L=T.line,n=L.length;
    this.idx=advance(this,L,v.x,v.z,24);
    const look=Math.round(clamp(1.5+v.speed*.14,2,11)),i=(this.idx+look)%n,t=T.tan[i];
    let side=this.lane;
    for(const o of others){if(o===v)continue;const dx=o.x-v.x,dz=o.z-v.z,f=dx*Math.sin(v.yaw)+dz*Math.cos(v.yaw),l=dx*Math.cos(v.yaw)-dz*Math.sin(v.yaw);
      if(f>0&&f<16&&Math.abs(l)<2.6)side+=(l>0?-1:1)*2.6}
    this.side+=clamp(side-this.side,-3*dt,3*dt);
    let tx=L[i][0]+t[1]*this.side,tz=L[i][1]-t[0]*this.side;
    const d=dist(tx,tz);if(d>-2.4){const g=grad(tx,tz);tx-=g[0]*(d+2.4);tz-=g[1]*(d+2.4)}
    const want=Math.atan2(tx-v.x,tz-v.z),err=wrapA(want-v.yaw);
    let lim=95;const g=9.81*v.spec.grip*(.65+.2*this.skill+rubber*.08);
    for(let k=0;k<84;k++){const c=Math.abs(T.curv[(this.idx+k)%n]),vc=Math.sqrt(g/Math.max(c,.0011)),dd=Math.max(0,k*4-6);lim=Math.min(lim,Math.sqrt(vc*vc+2*6.4*dd))}
    lim*=1+rubber*.06;
    const e=lim-v.speed;
    const inp={steer:clamp(err*2.6-v.r*.12,-1,1),throttle:e>0?clamp(.35+e*.25,0,1)*(.86+.14*this.skill+rubber*.1):0,brake:e<-1?clamp(-e*.35,0,1):0,hand:false,nitro:false,noReverse:true};
    if(v.speed<1.5)this.stuck+=dt;else this.stuck=Math.max(0,this.stuck-dt*2);
    if(this.stuck>2.2){const p=L[this.idx],q=T.tan[this.idx];v.reset(p[0],p[1],Math.atan2(q[0],q[1]));this.stuck=0}
    return inp}
}
// moves o.idx forward along the line near the car, counts laps in o.lap
export function advance(o,L,x,z,win=30){const n=L.length;let b=o.idx,bd=1e9;for(let k=-10;k<=win;k++){const i=(o.idx+k+n)%n,d=(L[i][0]-x)**2+(L[i][1]-z)**2;if(d<bd){bd=d;b=i}}
  if(b<o.idx-n/2)o.lap++;else if(b>o.idx+n/2)o.lap--;o.off=Math.sqrt(bd);return b}
