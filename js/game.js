// Game state: menus, sessions for each mode, rivals, replays, rewards.
import * as T from 'three';
import {U} from './render.js';
import {Vehicle,carVsCar} from './physics.js';
import {CARS,car} from './cars-data.js';
import {CarModel} from './car.js';
import {Driver,advance} from './ai.js';
import {Scoring} from './scoring.js';
import {CameraRig,CAMS} from './camera.js';
import {MODES,CHALLENGES} from './modes.js';
import {circuits,dist,area,garage,roads,nearest,SPAWNS} from './map.js';
import {save,store,lookOf,wipe} from './save.js';
import {ui} from './ui.js';
import {clamp,damp,lerp,fmtN,fmtTime,smooth} from './util.js';
const RIVALS=[['raijin',{paint:'#0f3d33',wheel:'#c7a253'}],['kitsune',{paint:'#b88a2e',wheel:'#101012',glowOn:false}],['tsubame',{paint:'#2b5fa8',wheel:'#d8d8dc',spoiler:2,kit:1}],['raijin',{paint:'#d9d4c7',wheel:'#101012',spoiler:3,rim:4}],['kitsune',{paint:'#4b2a63',wheel:'#d8d8dc',spoiler:2,rim:1}]];
export class Game{
  constructor(R,city,fx,audio,hud,input){Object.assign(this,{R,city,fx,audio,hud,input});this.rig=new CameraRig(R.cam);this.state='menu';this.models={};this.rivals=[];this.time=0;this.key=new T.Vector3(0,22,0);this.tail=new T.Vector4();
    this.score=new Scoring((e,a,b)=>this.onScore(e,a,b));this.applySettings();this.setCar(save.car);this.toMenu(true);
    ui.bind(a=>this.act(a),(k,v)=>{save.set[k]=v;store();this.applySettings()},()=>this.audio.ui('tick'))}
  applySettings(){const s=save.set;this.rig.driftCam=s.driftCam;this.rig.shakeOn=s.shake;if(this.v){this.v.assist=s.assist?1:.35;this.v.sens=s.sens}this.input.sens=s.sens;this.input.auto=s.autogas;this.input.lane=s.lane;document.body.classList.toggle('manualgas',!s.autogas);this.audio.setVol(s.vol,s.mus);this.fx.chev&&(this.fx.chev.visible=s.line)}
  setQuality(q){const R=this.R;R.auto=q==='auto';R.setQuality(q==='auto'?R.start:q)}
  setCar(id){const c=car(id);if(this.model)this.model.group.visible=false;let m=this.models[id];if(!m){m=this.models[id]=new CarModel(c,lookOf(c),{detail:1});m.beam.visible=false;m.mCab.material.side=T.DoubleSide;this.R.scene.add(m.group)}m.group.visible=true;this.model=m;const o=this.v;this.v=new Vehicle(c.spec);this.v.obstacles=this.city.obstacles;this.v.assist=save.set.assist?1:.35;this.v.sens=save.set.sens;if(o)this.v.reset(o.x,o.z,o.yaw);this.fx.attach(m);this.R.cubeHide=m.group;this.R.cubeFull=true;this.carId=id}
  place(x,z,yaw){this.v.reset(x,z,yaw);this.rig.snap(this.v);this.R.cubeFull=true;this.lampSnap=true}
  toMenu(first){this.state='menu';this.mode=null;this.clearRivals();this.fx.setLine(null);this.fx.clear();this.hud.show(false);if(this.carId!==save.car)this.setCar(save.car);this.place(-229.5,-87.5,1.02);this.rig.time=0;this.model.setLook(lookOf(car(save.car)));ui.menu();if(!first)this.fade()}
  toGarage(){this.state='garage';this.place(garage.x-22,garage.z+8,-1.9);this.rig.orbit=0;ui.garage(this.carId);this.fade()}
  fade(){if(location.search.includes('manual'))return;const f=document.getElementById('fade');f.style.transition='none';f.style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transition='';f.style.opacity=0}))}
  clearRivals(){for(const r of this.rivals)r.m.group.visible=false;this.rivals=[]}
  addRivals(track,n,skill,spread,start){this.pool??=[];const L=track.line,N=L.length;for(let i=0;i<n;i++){let m=this.pool[i];if(!m){const[id,k]=RIVALS[i],c=car(id);m=this.pool[i]=new CarModel(c,{...c.look,...k},{detail:0});this.R.scene.add(m.group)}m.group.visible=true;
      const v=new Vehicle(m.def.spec);v.ai=true;v.obstacles=this.city.obstacles;const idx=((start(i)%N)+N)%N,t=track.tan[idx],o=spread*(i%2?-1:1);v.reset(L[idx][0]+t[1]*o,L[idx][1]-t[0]*o,Math.atan2(t[0],t[1]));this.rivals.push({m,v,d:new Driver(v,track,idx,skill-.07*i,spread?((i%3)-1)*1.1:0),name:m.def.name})}}

  start(mode,arg){this.audio.start();this.earned=0;this.args=[mode,arg];this.mode=MODES.find(m=>m.id===mode);ui.close();this.clearRivals();this.fx.clear();this.score.reset();this.t=0;this.count=0;this.finished=null;this.rec=[];this.recT=0;this.st={lastPoints:0,longest:0,maxLinks:0,maxWalls:0,fastDrift:0,total:0};this.trk=null;this.laps=[];this.wrong=0;
    if(this.carId!==save.car)this.setCar(save.car);this.v.nitro=.6;
    if(mode==='race'||mode==='time'){const T0=this.trk=circuits.find(c=>c.id===arg),N=T0.line.length,back=mode==='race'?26:8,NL=N,i=N-back,t=T0.tan[i];const o=mode==='race'?-1.9:0;this.place(T0.line[i][0]+t[1]*o,T0.line[i][1]-t[0]*o,Math.atan2(t[0],t[1]));this.pr={idx:i,lap:0};this.lapT=0;this.fx.setLine(T0);this.fx.chev.visible=save.set.line;
      if(mode==='race')this.addRivals(T0,5,.95,1.9,k=>N-6-k*4);this.count=3.6;this.hud.hint(mode==='race'?T0.laps+' laps. Follow the arrows. Red means brake.':this.input.touch?'Cross the line to start the clock.':'Cross the line to start the clock. R returns you to the track.',7)}
    else{this.fx.setLine(null);if(mode==='free'){this.place(...(SPAWNS.find(s=>s.id===arg)||SPAWNS[0]).at);this.addRivals(circuits[0],3,-1.1,0,k=>120+k*190);for(const r of this.rivals)r.cruise=17+Math.random()*7;this.hud.hint(this.input.touch?'Left thumb steers. Hold Gas. Slide onto Drift in a corner.':'W to drive. Turn in and tap Space to drift.',8)}
      else if(mode==='drift'){this.place(-280,158,1.75);this.limit=120;this.count=3.6;this.hud.hint('Link slides without straightening up. The multiplier keeps growing.',8)}
      else{const c=this.ch=CHALLENGES.find(c=>c.id===arg);this.place(...c.place);this.limit=c.time;this.count=3.6;this.hud.hint(c.goal,9)}}
    this.v.nitro=.6;this.state='drive';this.input.live=true;this.hud.show(true);this.hud.msg('');this.fade();this.cd=null}
  restart(){this.start(...this.args)}
  pause(){if(this.state!=='drive')return;this.state='pause';this.hud.show(false);this.input.live=false;this.input.k={};this.input.release?.();ui.pause()}
  resume(){if(this.mode){ui.close();this.hud.show(true);this.state='drive';this.input.live=true}}
  resetCar(){if(this.state!=='drive'||this.count>0)return;const v=this.v;let p,q;if(this.trk){const i=this.pr.idx;p=this.trk.line[i];q=this.trk.tan[i]}else{let b=null,bd=1e9;for(const r of roads){const i=nearest(r.line,v.x,v.z),d=Math.hypot(r.line[i][0]-v.x,r.line[i][1]-v.z)-r.hw;if(d<bd){bd=d;b=[r,i]}}const L=b[0].line,i=clamp(b[1],1,L.length-2),a=L[i-1],c=L[i+1],l=Math.hypot(c[0]-a[0],c[1]-a[1]);p=dist(v.x,v.z)<-4?[v.x,v.z]:L[i];q=[(c[0]-a[0])/l,(c[1]-a[1])/l];if(q[0]*Math.sin(v.yaw)+q[1]*Math.cos(v.yaw)<0)q=[-q[0],-q[1]]}
    this.score.end(true);this.place(p[0],p[1],Math.atan2(q[0],q[1]));this.fade()}

  onScore(e,a,b){const h=this.hud,A=this.audio;if(this.state!=='drive')return;
    if(e==='link')h.pop('Transition +'+a),A.ui('mult');else if(e==='wall')h.pop('Wall run +'+a),A.ui('mult');else if(e==='mult')A.ui('mult');
    else if(e==='crash'){if(a>400)h.pop('Combo lost','x');A.ui('no')}else if(e==='spin')h.pop('Spin out','x');
    else if(e==='bank'){const w=a>40000?'Legendary':a>18000?'Insane':a>8000?'Superb':a>3000?'Great':'Good';h.pop('+'+fmtN(a),'b');h.pop(w);A.ui('bank');this.R.flash=.12;const s=this.st;s.lastPoints=Math.max(s.lastPoints,a);s.total=this.score.total;this.earn(a/12);if(a>save.best.combo){if(save.best.combo>0)h.pop('Personal best');save.best.combo=a}store()}}
  earn(n){n=Math.round(n);save.credits+=n;this.earned=(this.earned||0)+n;return n}

  act(a){const[k,x,y]=a.split(':'),A=this.audio;A.start();A.ui(k==='menu'||k==='quit'?'tick':'ok');
    if(k==='play')ui.play();else if(k==='menu'){if(this.state==='garage')this.toMenu();else ui.menu()}else if(k==='garage')this.toGarage();else if(k==='settings')ui.settings();else if(k==='controls')ui.controls();
    else if(k==='mode'){x==='free'?ui.areas():x==='race'||x==='time'?ui.track(x):x==='challenge'?ui.challenge():this.start(x)}else if(k==='go'){this.earned=0;this.start(x,y)}
    else if(k==='car'){this.setCar(x);this.model.setLook(lookOf(car(x)));ui.garage(x)}else if(k==='use'){save.car=x;store();this.toMenu()}
    else if(k==='buy'){const c=car(x);if(save.credits>=c.price&&!save.owned.includes(x)){save.credits-=c.price;save.owned.push(x);save.car=x;store();A.ui('bank');ui.garage(x)}}
    else if(k==='look'){const c=car(this.carId);if(x==='paint'&&c.locked)return;const v=y==='true'?true:y==='false'?false:['rim','spoiler','kit','tint'].includes(x)?+y:y;(save.looks[c.id]??={})[x]=v;if(x==='glow')save.looks[c.id].glowOn=true;store();this.model.setLook(lookOf(c));ui.garage(c.id)}
    else if(k==='set'){save.set[x]=x==='quality'?y:y==='1';store();this.applySettings();if(x==='quality')this.setQuality(y);ui.settings(this.state==='pause'?'pmenu':'menu')}
    else if(k==='wipe'){wipe();this.setCar('kurenai');this.place(this.v.x,this.v.z,this.v.yaw);ui.settings(x)}
    else if(k==='full'){const d=document.documentElement;(document.fullscreenElement?document.exitFullscreen():d.requestFullscreen?.())?.then?.(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch?.(()=>{})}else if(k==='resume')this.resume();else if(k==='restart')this.restart();else if(k==='quit')this.toMenu();else if(k==='psettings')ui.settings('pmenu');else if(k==='pcontrols')ui.controls('pmenu');else if(k==='pmenu')ui.pause();else if(k==='pause')this.pause()}
  key_(e){const c=e.code;this.audio.start();
    if(c==='Escape'){if(this.state==='drive')this.pause();else if(this.state==='pause')this.resume();else if(this.state==='replay')this.endReplay();else if(this.state==='garage')this.toMenu();else if(this.state==='menu')ui.menu();e.preventDefault()}
    else if(this.state==='drive'){if(c==='KeyC')this.camNext();else if(c==='KeyR')this.resetCar();else if(c==='KeyV')this.replay();else if(c==='KeyP')this.pause()}else if(this.state==='replay'&&c==='KeyV')this.endReplay()}
  camNext(){this.hud.hint(this.rig.next()+' camera',1.6)}
  // ---- replay: the last seconds, slowed down, film cameras
  record(dt){const v=this.v;this.rec.push({dt,x:v.x,z:v.z,yaw:v.yaw,vx:v.vx,vz:v.vz,vl:v.vl,vf:v.vf,r:v.r,steer:v.steer,pitch:v.pitch,roll:v.roll,brake:v.brake,hand:v.hand,wheelspin:v.wheelspin,speed:v.speed,beta:v.beta,wheelRot:[...v.wheelRot],nitroOn:v.nitroOn,rpm:v.rpm,throttle:v.throttle,boost:v.boost,o:this.rivals.map(r=>[r.v.x,r.v.z,r.v.yaw,r.v.steer])});this.recT=(this.recT||0)+dt;while(this.recT>9&&this.rec.length>2)this.recT-=this.rec.shift().dt}
  replay(){if(this.rec.length<60||this.count>0)return;this.state='replay';this.input.live=false;this.keep={...this.v,wheelRot:[...this.v.wheelRot]};this.ri=0;this.rt=0;this.rf=0;this.rig.shot=-1;this.hud.show(false);this.fade()}
  endReplay(){Object.assign(this.v,this.keep);this.rec=[];this.recT=0;this.state='drive';this.input.live=true;this.hud.show(true);this.rig.snap(this.v);this.fade()}
  playRec(dt,loop){const L=this.rec;if(L.length<3)return false;this.rf+=dt;while(this.rf>L[this.ri].dt){this.rf-=L[this.ri].dt;this.ri++;if(this.ri>=L.length-1){this.ri=0;this.rf=0;this.rt=0;this.rig.shot=-1;if(!loop)return false}}
    const a=L[this.ri],b=L[this.ri+1],k=clamp(this.rf/a.dt),v=this.v,m=n=>lerp(a[n],b[n],k);Object.assign(v,b,{events:[],shiftT:0});for(const n of['x','z','vx','vz','roll','pitch','steer','speed'])v[n]=m(n);let d=b.yaw-a.yaw;if(d>3)d-=6.283;if(d<-3)d+=6.283;v.yaw=a.yaw+d*k;v.wheelRot=a.wheelRot.map((w,i)=>lerp(w,b.wheelRot[i],k));
    this.rivals.forEach((r,i)=>{const p=a.o[i],q=b.o[i];if(p&&q)Object.assign(r.v,{x:lerp(p[0],q[0],k),z:lerp(p[1],q[1],k),yaw:q[2],steer:q[3]})});this.rt+=dt/.45;return true}

  finish(r){this.finished=r;this.state='result';this.input.live=false;this.input.k={};this.input.release?.();this.hud.show(false);store();ui.result(r);this.ri=0;this.rf=0;this.rt=0;this.rig.shot=-1;this.audio.ui('bank');this.fade()}
  rank(){const N=this.trk.line.length,me=this.pr.lap*N+this.pr.idx;return 1+this.rivals.filter(r=>(r.end!==undefined)||r.d.lap*N+r.d.idx>me).length}
  rules(dt){
    const v=this.v,s=this.score,h=this.hud,m=this.mode.id,st=this.st;this.t+=dt;
    if(s.active){st.longest=Math.max(st.longest,s.time);st.maxLinks=Math.max(st.maxLinks,s.links);st.maxWalls=Math.max(st.maxWalls,s.walls);if(v.drifting&&s.angle>.35)st.fastDrift=Math.max(st.fastDrift,v.speed)}
    this.areaT=(this.areaT||0)-dt;if(this.areaT<=0){this.areaT=.5;this.areaN=area(v.x,v.z)}
    if(m==='free')h.row([['Credits',fmtN(save.credits)]]),h.mode('Free roam',this.areaN);
    else if(m==='drift'||m==='challenge'){const left=this.limit-this.t;
      if(m==='drift'){h.mode('Drift mode',this.areaN);h.row([['Time',fmtTime(Math.max(0,left))],...(this.input.touch?[['Score',fmtN(s.total)]]:[]),['Best',fmtN(save.best.drift)]]);if(left<=0&&(!s.active||left<-12)){s.end(false);const nb=s.total>save.best.drift;if(nb)save.best.drift=s.total;const c=this.earned||0;this.finish({title:'Time',big:fmtN(s.total),best:nb?'New record':'',rows:[['Best combo',fmtN(s.best)],['Longest drift',st.longest.toFixed(1)+' s'],['Direction changes',s.flips],['Credits earned',fmtN(c)]]})}}
      else{const c=this.ch,val=c.val(st);h.mode(c.name,c.goal);h.row([['Time',fmtTime(Math.max(0,left))],['Now',(c.need>=1000?fmtN(val):c.need<20&&c.unit?val.toFixed(1):Math.floor(val))+(c.unit||'')+' of '+fmtN(c.need)+(c.unit||'')]]);
        if(val>=c.need){const first=!save.done[c.id],n=this.earn(first?c.reward:c.reward*.2);save.done[c.id]=1;const i=CHALLENGES.indexOf(c),x=CHALLENGES[i+1];this.finish({title:c.name,big:'Cleared',best:'',rows:[['Goal',c.goal],['Time used',fmtTime(this.t)],['Credits earned',fmtN(n)]],next:x?['Next challenge','go:challenge:'+x.id]:null})}
        else if(left<=0&&(!s.active||left<-10))this.finish({title:c.name,big:'Missed',best:'',rows:[['Goal',c.goal],['Best try',(c.need<20&&c.unit?val.toFixed(1):fmtN(val))+(c.unit||'')]]})}}
    else{const N=this.trk.line.length,p=this.pr,old=p.lap;p.idx=advance(p,this.trk.line,v.x,v.z,34);if(p.lap>0)this.lapT+=dt;
      if(p.lap>old&&p.lap>(p.max||0)){p.max=p.lap;if(old>0){this.laps.push(this.lapT);const pb=save.best.lap[this.trk.id];const nb=!pb||this.lapT<pb;if(nb)save.best.lap[this.trk.id]=this.lapT;h.pop(fmtTime(this.lapT),'b');h.pop(nb?'Best lap':'Lap '+(old));this.audio.ui('bank');store();if(m==='time')this.earn(nb?1200:400)}this.lapT=0;
        if(m==='race'&&p.lap>this.trk.laps){const r=this.rank(),pay=[6000,3800,2500,1500,900,500][r-1];this.earn(pay);const b=save.best.race[this.trk.id];if(!b||r<b)save.best.race[this.trk.id]=r;const o=['1st','2nd','3rd','4th','5th','6th'][r-1];this.finish({title:r===1?'You win':'Finish',big:o,best:!b||r<b?'Best result here':'',rows:[['Race time',fmtTime(this.laps.reduce((a,b)=>a+b,0))],['Best lap',fmtTime(Math.min(...this.laps))],['Drift points',fmtN(this.score.total)],['Prize',fmtN(pay)+' credits']]});return}
        if(m==='time'&&this.laps.length>=3){this.finish({title:this.trk.name,big:fmtTime(Math.min(...this.laps)),best:Math.min(...this.laps)<=save.best.lap[this.trk.id]?'Track record':'',rows:this.laps.map((l,i)=>['Lap '+(i+1),fmtTime(l)]).concat([['Record',fmtTime(save.best.lap[this.trk.id])]])});return}}
      const t=this.trk.tan[p.idx],along=v.vx*t[0]+v.vz*t[1];this.wrong=v.speed>6&&along<-4?this.wrong+dt:0;const lost=p.off>30;h.msg(this.wrong>1.2?'Wrong way':lost?(this.input.touch?'Off course. Tap reset':'Off course. Press R'):'',true);
      if(m==='race'){h.mode('Race',this.trk.name);h.row([['Position',this.rank()+' of '+(this.rivals.length+1)],['Lap',clamp(p.lap,1,this.trk.laps)+' of '+this.trk.laps],['Time',fmtTime(this.lapT)]])}else{h.mode('Time attack',this.trk.name);h.row([['Lap',Math.max(1,p.lap)+' of 3'],['Time',fmtTime(this.lapT)],['Record',fmtTime(save.best.lap[this.trk.id]??Infinity)]])}}}

  update(dt){
    this.time+=dt;U.uTime.value=this.time;const v=this.v,S=this.state;let fdt=dt,slow=1;
    if(S==='drive'){
      this.input.guide=null;if(this.trk&&this.input.touch){const L=this.trk.line,p=L[(this.pr.idx+Math.round(2+v.speed*.15))%L.length];let e=Math.atan2(p[0]-v.x,p[1]-v.z)-Math.atan2(v.vx,v.vz);e=Math.atan2(Math.sin(e),Math.cos(e));if(v.vf>4&&Math.abs(e)<1.4)this.input.guide=e}
      const inp=this.input.read(dt,a=>a==='cam'?this.camNext():a==='reset'?this.resetCar():this.pause(),v);v.events=[];v.hit=0;
      if(this.count>0){const o=Math.ceil(this.count-.6);this.count-=dt;const n=Math.ceil(this.count-.6);if(n!==o||this.cd===null){this.cd=1;if(n>0){this.hud.msg(String(n));this.audio.ui('count')}else{this.hud.msg('Go');this.audio.ui('go')}}
        v.throttle=damp(v.throttle,inp.throttle,8,dt);v.rpm=damp(v.rpm,900+v.throttle*v.spec.red*.72,6,dt);v.wheelspin=damp(v.wheelspin,inp.throttle>.5&&inp.brake>.5?.8:0,6,dt);if(this.count<=.6){this.count=0;this.msgT=.8}}
      else{if(this.msgT>0&&(this.msgT-=dt)<=0)this.hud.msg('');
        const n=Math.max(1,Math.ceil(dt*120-.01)),h=dt/n,N=this.trk?.line.length,me=this.pr?this.pr.lap*N+this.pr.idx:0;
        for(const r of this.rivals){const rb=r.cruise?0:clamp((me-(r.d.lap*N+r.d.idx))/40,-1,1.2);r.inp=r.d.think(dt,[v,...this.rivals.map(q=>q.v)],rb);r.v.hit=0;if(r.cruise&&r.v.speed>r.cruise)r.inp.throttle=0;if(this.mode.id==='race'&&r.d.lap>this.trk.laps&&r.end===undefined)r.end=this.t}
        for(let i=0;i<n;i++){v.step(h,inp);for(const r of this.rivals)r.v.step(h,r.inp);for(let a=0;a<this.rivals.length;a++){const A=this.rivals[a].v,q=carVsCar(v,A);if(q>1.5)this.bumped=q;for(let b=a+1;b<this.rivals.length;b++)carVsCar(A,this.rivals[b].v)}}
        if(v.hit>2.4){const k=v.hit;this.fx.sparks(v.hitX,v.hitZ,-v.hitN[0]*-1,-v.hitN[1]*-1,v.vx,v.vz,Math.min(46,6+k*4|0));if(!(this.hitT>0)){this.audio.hit(k);this.rig.bump=Math.min(1.2,k*.09);this.hitT=.16}}else if(dist(v.x,v.z)>-1.35&&v.speed>14&&v.hit>.2)this.fx.sparks(v.hitX,v.hitZ,v.hitN[0],v.hitN[1],v.vx,v.vz,2);this.hitT=(this.hitT||0)-dt;
        let wall=9;const s=Math.sin(v.yaw),c=Math.cos(v.yaw),hl=v.spec.len/2,hw=v.spec.wid/2;for(const[a,b]of[[-1,1],[-1,-1],[1,1],[1,-1]])wall=Math.min(wall,-dist(v.x+s*hl*a+c*hw*b,v.z+c*hl*a-s*hw*b));
        this.score.update(dt,v,wall);const k=this.fx.coneHit(v,dt);if(k){this.audio.hit(2);this.hud.pop('Cone hit','x')}this.rules(dt);if(this.state==='drive')this.record(dt)}
      if(this.state==='drive'){this.hud.score(this.score);this.hud.update(dt,v,this.rivals.map(r=>r.v),this.trk?.line)}
      if(v.events.some(e=>e==='up')&&v.rpm>v.spec.red*.8&&Math.random()>.4)this.fx.pop=1;
      this.fx.emitCar(v,dt);for(const r of this.rivals)if(Math.hypot(r.v.x-v.x,r.v.z-v.z)<70)this.fx.emitCar(r.v,dt,1);
      if(this.state==='drive')this.rig.drive(v,this.model,dt,this.score)}
    else if(S==='replay'||S==='result'){slow=.45;fdt=dt*slow;const ok=this.playRec(fdt,S==='result');if(!ok&&S==='replay'){this.endReplay();return}this.fx.emitCar(v,fdt);this.rig.replay(v,dt,this.rt*slow)}
    else if(S==='menu'||S==='garage'){v.rpm=900;v.brake=0;this.rig.showcase(v,dt,S==='garage',this.drag||0);this.drag=(this.drag||0)*.9}
    else fdt=0;
    if(S!=='pause'){this.model.sync(v,fdt);if(S==='menu'||S==='garage')this.model.setLights(true,false);for(const r of this.rivals){r.m.sync(r.v,fdt);r.m.group.visible=Math.hypot(r.v.x-this.R.cam.position.x,r.v.z-this.R.cam.position.z)<420}}
    // key light follows the closest street lamp so shadows swing past the car
    const l=this.lamp??={x:0,z:0};this.city.nearestLamp(v.x,v.z,l);let dx=l.x-v.x,dz=l.z-v.z;const d=Math.hypot(dx,dz)||1,m=Math.min(d,17)/d;dx=dx*m+.01;dz=dz*m;const k=this.lampSnap?1:1-Math.exp(-dt*3.2);this.lampSnap=false;this.key.x+=(dx-this.key.x)*k;this.key.z+=(dz-this.key.z)*k;
    const R=this.R,sx=v.x,sz=v.z,sy=Math.sin(v.yaw),cy=Math.cos(v.yaw);R.key.target.position.set(sx,0,sz);R.key.position.set(sx+this.key.x,20,sz+this.key.z);R.key.intensity=S==='garage'?1.5:S==='menu'?.22:lerp(.9,.35,smooth(8,40,d));R.focus.set(sx,1.05,sz);
    const zf=this.model.u.uZf.value-.25;R.head.position.set(sx+sy*zf,.66,sz+cy*zf);R.head.target.position.set(sx+sy*30,-1.1+v.pitch*25,sz+cy*30);R.lightDir.set(sy,-.035,cy).normalize();[.72,-.72].forEach((q,i)=>R.lights[i].set(sx+sy*zf+cy*q,.62,sz+cy*zf-sy*q));
    this.tail.set(sx-sy*2.3,.7,sz-cy*2.3,v.brake>.1?1.1:.45);if(S!=='pause')this.fx.update(fdt,R.cam,this.tail,v.nitroOn&&S!=='menu');
    R.speed=S==='drive'?smooth(22,80,v.speed)*(v.nitroOn?1.35:1):S==='replay'||S==='result'?.12:0;R.flash=Math.max(0,R.flash-dt*.8);this.city.update(R.cam.position,this.time,R.lod);
    this.audio.update(dt,v,S==='drive'||S==='replay'||S==='result',S==='drive'?1:.62)}
}
