// All sound is synthesised live: engine, turbo, tyres, exhaust, city air and a generative night soundtrack.
import {clamp,lerp,smooth} from './util.js';
export class AudioEngine{
  constructor(){this.ctx=null;this.vol=.8;this.mus=.5;this.last={}}
  start(){if(this.ctx){this.ctx.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;let c;try{c=this.ctx=new A()}catch{return}
    const G=(v,to)=>{const g=c.createGain();g.gain.value=v;g.connect(to);return g},F=(t,f,q,to)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;b.connect(to);return b};
    const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=5;comp.connect(c.destination);this.out=G(this.vol,comp);this.sfx=G(0,this.out);this.music=G(this.mus*.55,this.out);
    const len=c.sampleRate*2,b=this.noise=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
    const N=to=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=Math.random();s.connect(to);s.start();return s};
    // engine: cylinder orders through a soft clipper and a throttle-driven low-pass
    const sh=c.createWaveShaper(),cv=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;cv[i]=Math.tanh(x*2.6)}sh.curve=cv;this.eGain=G(0,this.sfx);this.eLp=F('lowpass',900,.8,this.eGain);const pk=F('peaking',220,1.1,this.eLp);pk.gain.value=7;sh.connect(pk);
    this.osc=[[.5,'sawtooth',.42],[1,'sawtooth',.4],[1.5,'square',.13],[2,'sawtooth',.18],[3,'triangle',.14],[.25,'triangle',.3]].map(([m,t,v])=>{const o=c.createOscillator();o.type=t;o.connect(G(v,sh));o.start();return[o,m,(Math.random()-.5)*5]});
    this.inG=G(0,this.sfx);this.inF=F('bandpass',500,.9,this.inG);N(this.inF);
    this.tG=G(0,this.sfx);this.tO=c.createOscillator();this.tO.type='sine';this.tO.connect(this.tG);this.tO.start();this.tn=G(0,this.sfx);this.tnF=F('bandpass',5200,3,this.tn);N(this.tnF);
    // tyres: two resonant bands of noise plus a wavering tone
    this.sG=G(0,this.sfx);this.s1=F('bandpass',980,9,this.sG);this.s2=F('bandpass',1530,12,this.sG);N(this.s1);N(this.s2);this.sq=G(0,this.sfx);this.sqF=F('bandpass',1100,3,this.sq);this.sqO=c.createOscillator();this.sqO.type='sawtooth';this.sqO.frequency.value=620;this.sqO.connect(this.sqF);this.sqO.start();this.smG=G(0,this.sfx);N(F('lowpass',420,.4,this.smG));
    this.wG=G(0,this.sfx);this.wF=F('lowpass',700,.3,this.wG);N(this.wF);this.nG=G(0,this.sfx);N(F('bandpass',2100,.7,this.nG));
    this.amb=G(.05,this.out);N(F('lowpass',240,.3,this.amb));const hum=c.createOscillator();hum.frequency.value=59;hum.connect(G(.05,this.amb));hum.start();
    // tail for impacts and music
    const dl=c.createDelay(1);dl.delayTime.value=.34;const fb=G(.38,dl),lp=F('lowpass',2200,.3,fb);dl.connect(lp);dl.connect(this.music);this.echo=dl;this.step=0;this.next=c.currentTime+.2}
  setVol(v,m){this.vol=v;this.mus=m;if(this.ctx){this.out.gain.setTargetAtTime(v,this.ctx.currentTime,.05);this.music.gain.setTargetAtTime(m*.55,this.ctx.currentTime,.05)}}
  burst(freq,q,g,dur,type='bandpass',slide=1){if(!this.ctx)return;const c=this.ctx,t=c.currentTime,s=c.createBufferSource();s.buffer=this.noise;s.loop=true;const f=c.createBiquadFilter();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(freq,t);f.frequency.exponentialRampToValueAtTime(Math.max(40,freq*slide),t+dur);const k=c.createGain();k.gain.setValueAtTime(g,t);k.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f);f.connect(k);k.connect(this.sfx);s.start(t,Math.random());s.stop(t+dur+.02)}
  tone(f0,f1,g,dur,type='sine',to=this.sfx,at=0){if(!this.ctx)return;const c=this.ctx,t=c.currentTime+at,o=c.createOscillator(),k=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(g,t+.008);k.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(k);k.connect(to);o.start(t);o.stop(t+dur+.02)}
  ui(k='tick'){if(!this.ctx)return;const o=this.out;if(k==='tick')this.tone(1500,1200,.035,.05,'triangle',o);else if(k==='ok'){this.tone(520,780,.07,.12,'triangle',o);this.tone(1040,1560,.04,.16,'sine',o,.05)}else if(k==='no')this.tone(220,130,.09,.18,'triangle',o);else if(k==='count')this.tone(440,440,.14,.22,'triangle',o);else if(k==='go')this.tone(880,880,.17,.55,'triangle',o);else if(k==='bank')[523,659,784,1046].forEach((f,i)=>this.tone(f,f,.05,.24,'triangle',o,i*.055));else if(k==='mult')this.tone(760,1140,.05,.13,'triangle',o)}
  hit(v){this.burst(170,.6,clamp(v/9)*.9,.28,'lowpass',.4);this.burst(2300,3,clamp(v/14)*.3,.35,'bandpass',.7)}
  shift(up){this.burst(900,1.2,.16,.06);if(up)this.tone(120,60,.16,.09)}
  pop(){const n=1+(Math.random()*3|0);for(let i=0;i<n;i++)setTimeout(()=>{this.burst(320+Math.random()*320,.8,.5,.075,'lowpass',.4);this.burst(1700,1,.13,.045)},i*(45+Math.random()*60))}
  blow(b){this.burst(3400,1.1,.22*b,.34,'bandpass',.32)}
  update(dt,v,active,slow=1){if(!this.ctx)return;const c=this.ctx,t=c.currentTime,S=(p,x,k=.03)=>p.setTargetAtTime(x,t,k);S(this.sfx.gain,active?.9:0,.08);S(this.amb.gain,active?.05:.09,.4);this.track();
    if(!active||!v)return;const x=clamp(v.rpm/v.spec.red),f=v.rpm/60*3*slow,thr=v.throttle*(v.shiftT>0?.25:1);for(const[o,m,q]of this.osc){S(o.frequency,Math.max(18,f*m),.018);o.detune.value=q}
    S(this.eLp.frequency,lerp(320,1150,x)+thr*lerp(900,3600,x),.03);S(this.eGain.gain,(.1+.13*thr+.05*x)*.85,.03);S(this.inF.frequency,300+x*1500,.04);S(this.inG.gain,thr*x*.12,.04);
    S(this.tO.frequency,2400+v.boost*7200,.05);S(this.tG.gain,v.boost**2*.011,.06);S(this.tnF.frequency,3000+v.boost*5200,.06);S(this.tn.gain,v.boost**2*.05,.06);
    if(this.last.th>.7&&v.throttle<.45&&this.last.b>.45&&!this.blown){this.blow(this.last.b);this.blown=1;if(x>.6)this.pop()}if(v.throttle>.7)this.blown=0;this.last.th=lerp(this.last.th||0,v.throttle,.2);this.last.b=lerp(this.last.b||0,v.boost,.15);
    const sl=clamp((Math.abs(v.vl-v.spec.b*v.r)-2)/8)+clamp((Math.abs(v.slipF)-.16)*2)*.25*smooth(6,14,v.speed)+(v.hand&&v.speed>4?.35:0)+v.wheelspin*.35,k=clamp(sl);const w=1+.05*Math.sin(t*23)+.04*Math.sin(t*37.7);
    S(this.s1.frequency,(760+v.speed*8)*w*slow,.03);S(this.s2.frequency,(1250+v.speed*11)*w*slow,.03);S(this.sG.gain,k*.85,.05);S(this.sqO.frequency,(520+v.speed*5)*w*slow,.04);S(this.sqF.frequency,1000+v.speed*9,.05);S(this.sq.gain,k*k*.05,.05);S(this.smG.gain,k*.12,.1);
    S(this.wF.frequency,300+v.speed*22);S(this.wG.gain,clamp(v.speed/80)**1.6*.3,.1);S(this.nG.gain,v.nitroOn?.16:0,.05);
    for(const e of v.events)if(e==='up'||e==='down'){this.shift(e==='up');if(e==='up'&&x>.8&&Math.random()>.35)this.pop()}else if(e==='nitro')this.burst(700,.8,.35,.5,'bandpass',4)}
  track(){ // 92 bpm night cruise in A minor, written by the step sequencer below
    if(this.mus<=.01)return;const c=this.ctx,sp=60/92/4;if(this.next<c.currentTime-.5)this.next=c.currentTime+.05;
    while(this.next<c.currentTime+.18){const s=this.step++,b=s%16,bar=(s>>4)%8,t=this.next;this.next+=sp*(s%2?.92:1.08);const root=[45,45,41,41,48,48,43,40][bar],hz=n=>440*2**((n-69)/12);
      const note=(n,g,d,type,cut,to=this.music,at=.01)=>{const o=c.createOscillator(),k=c.createGain(),f=c.createBiquadFilter();o.type=type;o.frequency.value=hz(n);f.type='lowpass';f.frequency.setValueAtTime(cut,t);f.frequency.exponentialRampToValueAtTime(Math.max(120,cut*.35),t+d);k.gain.setValueAtTime(.0001,t);k.gain.linearRampToValueAtTime(g,t+at);k.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(f);f.connect(k);k.connect(to);o.start(t);o.stop(t+d+.05);return o};
      if(b===0&&bar%2===0)for(const n of[0,7,10,14,15]){const o=note(root+12+n,.045,sp*30,'sawtooth',900,this.music,1.1);o.detune.value=(n%5-2)*4}
      if([0,3,6,10,11,14].includes(b))note(root-12+(b===11?12:0),.24,sp*2.1,'sawtooth',420);
      if((s*7)%16<5&&bar>1){const sc=[0,3,7,10,12,15,19];note(root+24+sc[(s*5+bar)%7],.045,.5,'triangle',2600,this.echo)}
      const nz=(f,q,g,d,ty)=>{const n=c.createBufferSource(),fl=c.createBiquadFilter(),k=c.createGain();n.buffer=this.noise;fl.type=ty;fl.frequency.value=f;fl.Q.value=q;k.gain.setValueAtTime(g,t);k.gain.exponentialRampToValueAtTime(.0005,t+d);n.connect(fl);fl.connect(k);k.connect(this.music);n.start(t,Math.random());n.stop(t+d+.02)};
      if(b===0||b===8||(b===10&&bar%2)){const o=c.createOscillator(),k=c.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);k.gain.setValueAtTime(.55,t);k.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(k);k.connect(this.music);o.start(t);o.stop(t+.32)}
      if(b===4||b===12){nz(1900,.8,.2,.17,'bandpass');nz(1900,.8,.05,.4,'bandpass')}if(b%2===0)nz(8200,.8,b%4===2?.075:.035,.05,'highpass')}}
}
