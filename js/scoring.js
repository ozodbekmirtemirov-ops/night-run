// Drift scoring: angle x speed x time, wall proximity, linked transitions, growing multiplier.
import {clamp} from './util.js';
export class Scoring{
  constructor(on){this.on=on;this.reset()}
  reset(){this.total=0;this.cur=0;this.mult=1;this.best=0;this.time=0;this.links=0;this.idle=0;this.active=false;this.side=0;this.walls=0;this.near=0;this.wallT=0;this.long=0;this.maxAngle=0;this.topSpeed=0;this.count=0;this.angle=0;this.flips=0}
  update(dt,v,wall){ // wall: metres from the car to the closest barrier
    const a=Math.abs(v.beta);this.angle=a;
    if(v.hit>6&&this.active){this.on('crash',this.cur*this.mult);this.end(true);return}
    if(v.drifting&&a<1.75){
      const side=Math.sign(v.beta);
      if(!this.active){this.active=true;this.cur=0;this.mult=1;this.time=0;this.links=0;this.walls=0;this.maxAngle=0;this.topSpeed=0;this.side=side;this.peak=0;this.on('start')}
      else if(side!==this.side){this.side=side;const real=this.peak>.34;this.peak=0;if(real&&this.time>.5){this.links++;this.flips++;const b=300+this.links*120;this.cur+=b;this.on('link',b,this.links)}}
      this.peak=Math.max(this.peak||0,a);this.idle=0;this.time+=dt;this.long=Math.max(this.long,this.time);this.maxAngle=Math.max(this.maxAngle,a);this.topSpeed=Math.max(this.topSpeed,v.speed);
      this.near=wall<1.5?clamp(1.5-wall,.2,1):0;
      if(this.near){this.wallT+=dt;if(this.wallT>.22&&!this.wallHit){this.wallHit=true;this.walls++;this.cur+=400;this.on('wall',400)}}else{this.wallT=0;this.wallHit=false}
      this.cur+=dt*210*clamp(a/.6,.25,1.7)*clamp(v.speed/17,.4,3.2)*(1+this.near*1.2);
      const m=Math.min(8,1+Math.floor(this.time/2.2)*.5+this.links*.5+this.walls*.25);if(m>this.mult){this.mult=m;this.on('mult',m)}
    }else if(this.active){this.near=0;this.idle+=dt;if(a>2.2&&v.speed>4){this.on('spin');this.end(true)}else if(this.idle>1.25||v.speed<3)this.end(false)}
  }
  end(lost){if(!this.active)return;this.active=false;if(!lost&&this.cur>120){const p=Math.round(this.cur*this.mult);this.total+=p;this.count++;this.last={points:p,time:this.time,links:this.links,walls:this.walls,angle:this.maxAngle,speed:this.topSpeed};if(p>this.best)this.best=p;this.on('bank',p,this.last)}this.cur=0;this.mult=1}
}
