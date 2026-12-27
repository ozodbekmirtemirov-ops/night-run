// Driving HUD: tachometer, map, score, pop-ups.
import {clamp,fmtN} from './util.js';
import {roads,pads,blocks,tunnel,road} from './map.js';
import {save} from './save.js';
const $=i=>document.getElementById(i);
export class Hud{
  constructor(){this.el=$('hud');this.dial=$('ht-dial').getContext('2d');this.map=$('h-map').getContext('2d');this.txt={};this.base=this.drawBase();this.hintT=0;this.rt=0}
  set(id,v){if(this.txt[id]!==v){this.txt[id]=v;$(id).textContent=v}}
  show(on){this.el.hidden=!on;$('touch').hidden=!on||!document.body.classList.contains('touch')}
  drawBase(){const c=document.createElement('canvas');c.width=c.height=900;const x=c.getContext('2d');x.scale(.5,.5);x.lineCap=x.lineJoin='round';const P=(L,cl)=>{x.beginPath();L.forEach((p,i)=>i?x.lineTo(p[0]+900,p[1]+900):x.moveTo(p[0]+900,p[1]+900));if(cl)x.closePath();x.stroke()};
    for(const[col,add]of[['rgba(8,4,6,.75)',9],['#cfc4c0',1]]){x.strokeStyle=x.fillStyle=col;for(const r of roads){x.lineWidth=Math.max(7,r.hw*.95)+add;P(r.line,r.closed)}for(const p of pads){const e=add>5?5:0;x.fillRect(p.x-p.hx+900-e,p.z-p.hz+900-e,p.hx*2+e*2,p.hz*2+e*2)}}
    x.fillStyle='#4a3a40';for(const b of blocks)x.fillRect(b.x-b.hx+900,b.z-b.hz+900,b.hx*2,b.hz*2);
    x.strokeStyle='#6f6467';x.lineWidth=9;P(road('highway').line.slice(tunnel.a,tunnel.b));return c}
  row(list){const h=list.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');if(h!==this.txt.rows){this.txt.rows=h;$('hm-rows').innerHTML=h}}
  mode(n,area){this.set('hm-name',n);this.set('hm-area',area)}
  pop(t,c=''){const p=document.createElement('p');p.textContent=t;p.className=c;const b=$('h-pop');b.prepend(p);while(b.children.length>3)b.lastChild.remove();setTimeout(()=>p.remove(),1500)}
  msg(t,small){const m=$('h-msg');if(this.txt.m!==t){this.txt.m=t;m.textContent=t;m.className=small?'s':''}}
  hint(t,s=6){$('h-hint').textContent=t;$('h-hint').classList.add('on');this.hintT=s}
  score(s){const el=$('h-score'),on=s.active&&s.cur>40;el.classList.toggle('on',on);el.classList.toggle('wall',on&&s.near>0);if(on){this.set('hs-cur',fmtN(s.cur));const m='x'+s.mult.toFixed(s.mult%1?1:0).replace('.25','.3').replace('.75','.8');if(m!==this.txt['hs-mult']){const e=$('hs-mult');e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit')}this.set('hs-mult',m);this.set('hs-ang',Math.round(s.angle*57.3)+'°');this.set('hs-time',s.time.toFixed(1)+' s');$('hs-bar').firstChild.style.width=(s.idle?100*(1-s.idle/1.25):100)+'%'}
    this.set('ht-total',fmtN(s.total));this.set('ht-combo',fmtN(s.best));this.set('ht-pb',fmtN(Math.max(save.best.combo,s.best)))}
  update(dt,v,others,line,target){
    if(this.hintT>0&&(this.hintT-=dt)<=0)$('h-hint').classList.remove('on');
    this.set('ht-speed',String(Math.round(v.speed*(save.set.mph?2.237:3.6))));this.set('ht-unit',save.set.mph?'mph':'km/h');this.set('ht-gear',v.reverse?'R':v.speed<.4&&v.throttle<.05?'N':String(v.gear));$('h-nitro').children[1].firstChild.style.width=v.nitro*100+'%';
    this.rt+=dt;if(this.rt<.045)return;this.rt=0;this.odd=!this.odd;if(this.odd){this.drawMap(v,others,line);return}if(this.touch??=document.body.classList.contains('touch')){const r=$('ht-rpm').firstChild,k=clamp(v.rpm/v.spec.red);r.style.transform=`scaleX(${k.toFixed(3)})`;r.style.background=k>.9?'#ff3d5e':'';return}const x=this.dial,R=600;x.setTransform(.5,0,0,.5,0,0);const c=R/2,k=clamp(v.rpm/v.spec.red),A0=Math.PI*.78,A1=Math.PI*2.22,at=q=>A0+(A1-A0)*q;x.clearRect(0,0,R,R);
    x.lineWidth=30;x.strokeStyle='rgba(10,5,8,.62)';x.beginPath();x.arc(c,c,250,A0,A1);x.stroke();const hot=k>.9;x.strokeStyle=hot?'#ff3d5e':'#f3ebe2';x.beginPath();x.arc(c,c,250,A0,at(k));x.stroke();x.strokeStyle='#a81d43';x.lineWidth=8;x.beginPath();x.arc(c,c,226,at(.9),A1);x.stroke();
    const n=Math.ceil(v.spec.red/1000);x.fillStyle='#d8cccb';x.font='600 34px "Barlow Condensed",sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<=n;i++){const q=i*1000/v.spec.red;if(q>1)break;const a=at(q),C=Math.cos(a),S=Math.sin(a);x.strokeStyle='#d8cccb';x.lineWidth=4;x.beginPath();x.moveTo(c+C*232,c+S*232);x.lineTo(c+C*216,c+S*216);x.stroke();x.fillText(i,c+C*190,c+S*190)}
    x.strokeStyle='rgba(143,208,255,.85)';x.lineWidth=8;x.beginPath();x.arc(c,c,276,A0,at(v.boost*.999+.001));x.stroke();
  }
  drawMap(v,others,line){const m=this.map,W=400,z=1.25;m.setTransform(.55,0,0,.55,0,0);m.save();m.clearRect(0,0,W,W);m.beginPath();m.arc(200,200,196,0,7);m.fillStyle='rgba(10,5,8,.6)';m.fill();m.clip();m.translate(200,235);m.rotate(v.yaw+Math.PI);m.scale(z,z);m.translate(-v.x-900,-v.z-900);m.globalAlpha=.82;{const q=190,X=Math.max(0,Math.min(1800-q*2,v.x+900-q)),Y=Math.max(0,Math.min(1800-q*2,v.z+900-q));m.drawImage(this.base,X/2,Y/2,q,q,X,Y,q*2,q*2);}m.globalAlpha=1;
    if(line){m.strokeStyle='#c22a50';m.lineWidth=5;m.beginPath();let on=0;for(let i=0;i<=line.length;i+=2){const p=line[i%line.length];if(Math.abs(p[0]-v.x)>210||Math.abs(p[1]-v.z)>210){on=0;continue}on?m.lineTo(p[0]+900,p[1]+900):m.moveTo(p[0]+900,p[1]+900);on=1}m.stroke()}
    for(const o of others){m.fillStyle='#ffb36b';m.beginPath();m.arc(o.x+900,o.z+900,6,0,7);m.fill()}m.restore();
    m.fillStyle='#fff';m.strokeStyle='#7d1230';m.lineWidth=5;m.beginPath();m.moveTo(200,215);m.lineTo(215,252);m.lineTo(200,243);m.lineTo(185,252);m.closePath();m.stroke();m.fill();m.strokeStyle='rgba(243,235,226,.35)';m.lineWidth=3;m.beginPath();m.arc(200,200,195,0,7);m.stroke()}
}
