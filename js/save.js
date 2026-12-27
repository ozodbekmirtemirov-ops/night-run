// Progress, unlocks and settings. Kept in the browser; the game also runs when storage is blocked.
import {CARS} from './cars-data.js';
const KEY='nightrun.v1';
const fresh=()=>({credits:0,owned:['kurenai'],car:'kurenai',looks:{},best:{drift:0,combo:0,lap:{},race:{}},done:{},set:{quality:'auto',vol:.8,mus:.5,assist:true,driftCam:true,shake:true,mph:false,line:true,sens:1,autogas:false,lane:false,ctl:2}});
export const save=(()=>{const f=fresh();try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d){Object.assign(f,d);f.best={...fresh().best,...d.best};f.set={...fresh().set,...d.set};if(d.set?.ctl!==2)Object.assign(f.set,{autogas:false,lane:false,ctl:2})}}catch{}return f})();
export const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch{}};
export const lookOf=c=>({...c.look,...(save.looks[c.id]||{}),...(c.locked?{paint:c.look.paint}:{})});
export const wipe=()=>{const s=save.set;Object.assign(save,fresh(),{set:s});store()};
