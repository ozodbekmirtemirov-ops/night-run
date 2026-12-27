// Keyboard, gamepad and touch, merged into one smooth set of controls.
import {clamp,turned} from './util.js';
import {dist} from './map.js';
const MAP={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'hand',ShiftLeft:'nitro',ShiftRight:'nitro'};
export class Input{
  constructor(onKey){this.k={};this.t={};this.steer=0;this.thr=0;this.brk=0;this.live=false;this.pad={};
    addEventListener('keydown',e=>{const a=MAP[e.code];if(a&&this.live){this.k[a]=true;e.preventDefault()}if(!e.repeat&&!e.ctrlKey&&!e.metaKey)onKey(e)});
    addEventListener('keyup',e=>{const a=MAP[e.code];if(a)this.k[a]=false});addEventListener('blur',()=>{this.k={};this.t={}});this.sens=1;this.auto=true;this.touch=document.body.classList.contains('touch');this.pad_=0;this.guide=null;
    const p=document.getElementById('steer'),kn=p.firstElementChild;let id=null,x0=0;const along=e=>turned()?e.clientY:e.clientX;const mv=e=>{const w=Math.max(46,Math.min(90,p.clientWidth*.3)),d=Math.max(-1,Math.min(1,(along(e)-x0)/w));this.pad_=-Math.sign(d)*Math.abs(d)**1.15;kn.style.transform=`translateX(${d*w}px)`};
    p.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;try{p.setPointerCapture(id)}catch{}x0=along(e);const r=p.getBoundingClientRect();kn.style.left=(turned()?e.clientY-r.top:e.clientX-r.left)+'px';kn.style.top=(turned()?r.right-e.clientX:e.clientY-r.top)+'px';p.classList.add('on');mv(e)});p.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});for(const n of['pointerup','pointercancel'])p.addEventListener(n,e=>{if(e.pointerId!==id)return;id=null;this.pad_=0;p.classList.remove('on');kn.style.cssText=''});
    // right thumb: any finger can slide from one button to the next
    const on=new Map(),tb=document.getElementById('tb'),paint=()=>{this.t={};for(const k of on.values())if(k)this.t[k]=true;tb.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',!!this.t[b.dataset.k]))},at=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest?.('#tb [data-k]')?.dataset.k||null;
    tb.addEventListener('pointerdown',e=>{e.preventDefault();try{tb.setPointerCapture(e.pointerId)}catch{}on.set(e.pointerId,at(e));paint()});tb.addEventListener('pointermove',e=>{if(on.has(e.pointerId)){const k=at(e);if(k&&k!==on.get(e.pointerId)){on.set(e.pointerId,k);paint()}}});
    for(const n of['pointerup','pointercancel'])tb.addEventListener(n,e=>{on.delete(e.pointerId);paint()});this.release=()=>{on.clear();paint()}}
  read(dt,onPad,v){
    const h=n=>this.k[n]||this.t[n];let s=(h('left')?1:0)-(h('right')?1:0),t=h('up')?1:0,b=h('down')?1:0,hb=!!h('hand'),n=!!h('nitro');
    let analog=null;const g=(navigator.getGamepads?.()||[]).find?.(p=>p&&p.connected&&p.axes.length>1);
    if(g){const x=g.axes[0],B=i=>g.buttons[i]?.value||0;if(Math.abs(x)>.12)analog=-Math.sign(x)*((Math.abs(x)-.12)/.88)**1.3;t=Math.max(t,B(7));b=Math.max(b,B(6));hb=hb||B(0)>.5||B(5)>.5;n=n||B(1)>.5||B(2)>.5;for(const[i,a]of[[3,'cam'],[8,'reset'],[9,'pause']]){const d=B(i)>.5;if(d&&!this.pad[i])onPad(a);this.pad[i]=d}}
    if(this.touch){let help=0;if((hb||n)&&!b)t=1; // drift and nitro keep the gas on, so one thumb is enough
      if(v&&v.vf>4){const vx=v.vx/v.speed,vz=v.vz/v.speed;
        if(this.auto&&!b&&!hb){t=1;const reach=8+v.speed*1.75;let free=reach;for(let q=5;q<reach;q+=3.5){let best=1;for(const a of[-.3,-.15,0,.15,.3]){const C=Math.cos(a*q/reach*1.6),S=Math.sin(a*q/reach*1.6);best=Math.min(best,dist(v.x+(vx*C+vz*S)*q,v.z+(vz*C-vx*S)*q))}if(best>-1.4){free=q;break}}
          const lim=Math.sqrt(2*7*Math.max(0,free-7)+11*11);if(!v.drifting&&free<reach&&!n){if(v.speed>lim*1.12)t=0,b=clamp((v.speed-lim)*.09,0,.7);else if(v.speed>lim)t=.15}}
        if(this.lane&&!v.armed){const q=7+v.speed*.55,L=dist(v.x+vx*q+vz*4.2,v.z+vz*q-vx*4.2),Rr=dist(v.x+vx*q-vz*4.2,v.z+vz*q+vx*4.2);help=clamp(this.guide===null?(Rr-L)*.1:this.guide*1.5+(Rr-L)*.04,-.7,.7);const pa=Math.min(1,Math.abs(this.pad_)*1.5);help*=help*this.pad_<0?1-pa:1-.45*pa}}
      else if(this.auto&&!b)t=1;const aim=clamp(this.pad_+help,-1,1);if(!analog&&!s)analog=0,this.steer+=clamp(aim-this.steer,-13*dt,13*dt),analog=this.steer}
    if(analog!==null)this.steer=analog;else{const r=s===0?9:Math.sign(s)!==Math.sign(this.steer)&&this.steer?15:7;this.steer+=clamp(s-this.steer,-r*dt,r*dt)}
    return{steer:this.steer,throttle:t,brake:b,hand:hb,nitro:n}}
}
