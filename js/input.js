// Keyboard, gamepad and touch, merged into one smooth set of controls.
import {clamp} from './util.js';
const MAP={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'hand',ShiftLeft:'nitro',ShiftRight:'nitro'};
export class Input{
  constructor(onKey){this.k={};this.t={};this.steer=0;this.thr=0;this.brk=0;this.live=false;this.pad={};
    addEventListener('keydown',e=>{const a=MAP[e.code];if(a&&this.live){this.k[a]=true;e.preventDefault()}if(!e.repeat&&!e.ctrlKey&&!e.metaKey)onKey(e)});
    addEventListener('keyup',e=>{const a=MAP[e.code];if(a)this.k[a]=false});addEventListener('blur',()=>{this.k={};this.t={}});this.sens=1;this.auto=true;this.touch=document.body.classList.contains('touch');this.pad_=0;
    const p=document.getElementById('steer'),kn=p.firstElementChild;let id=null,x0=0;const mv=e=>{const w=Math.max(46,Math.min(90,p.clientWidth*.3)),d=Math.max(-1,Math.min(1,(e.clientX-x0)/w));this.pad_=-Math.sign(d)*Math.abs(d)**1.15;kn.style.transform=`translateX(${d*w}px)`};
    p.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;try{p.setPointerCapture(id)}catch{}x0=e.clientX;const r=p.getBoundingClientRect();kn.style.left=e.clientX-r.left+'px';kn.style.top=e.clientY-r.top+'px';p.classList.add('on');mv(e)});p.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});for(const n of['pointerup','pointercancel'])p.addEventListener(n,e=>{if(e.pointerId!==id)return;id=null;this.pad_=0;p.classList.remove('on');kn.style.cssText=''});
    document.querySelectorAll('#touch [data-k]').forEach(b=>{const k=b.dataset.k,s=v=>e=>{e.preventDefault();this.t[k]=v;b.classList.toggle('on',v)};b.addEventListener('pointerdown',s(true));for(const n of['pointerup','pointercancel','pointerleave'])b.addEventListener(n,s(false))})}
  read(dt,onPad){
    const h=n=>this.k[n]||this.t[n];let s=(h('left')?1:0)-(h('right')?1:0),t=h('up')?1:0,b=h('down')?1:0,hb=!!h('hand'),n=!!h('nitro');
    let analog=null;const g=(navigator.getGamepads?.()||[]).find?.(p=>p&&p.connected&&p.axes.length>1);
    if(g){const x=g.axes[0],B=i=>g.buttons[i]?.value||0;if(Math.abs(x)>.12)analog=-Math.sign(x)*((Math.abs(x)-.12)/.88)**1.3;t=Math.max(t,B(7));b=Math.max(b,B(6));hb=hb||B(0)>.5||B(5)>.5;n=n||B(1)>.5||B(2)>.5;for(const[i,a]of[[3,'cam'],[8,'reset'],[9,'pause']]){const d=B(i)>.5;if(d&&!this.pad[i])onPad(a);this.pad[i]=d}}
    if(this.touch){if(this.auto&&!b)t=1;if(!analog&&!s)analog=0,this.steer+=clamp(this.pad_-this.steer,-13*dt,13*dt),analog=this.steer}
    if(analog!==null)this.steer=analog;else{const r=s===0?9:Math.sign(s)!==Math.sign(this.steer)&&this.steer?15:7;this.steer+=clamp(s-this.steer,-r*dt,r*dt)}
    return{steer:this.steer,throttle:t,brake:b,hand:hb,nitro:n}}
}
