// Small shared helpers. No dependencies.
export const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
export const lerp=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
export const wrapA=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
export function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const pick=(r,a)=>a[Math.floor(r()*a.length)];
export const fmtTime=t=>{if(!isFinite(t))return'--:--.--';const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(2)};
export const fmtN=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');
// Size of the play area. On an upright phone the whole game is turned sideways, so width and height swap.
export const turned=()=>document.body.classList.contains('rot');
export function layout(){const up=document.body.classList.contains('touch')&&innerHeight>innerWidth;document.body.classList.toggle('rot',up);const a=document.getElementById('app');a.style.width=up?innerHeight+'px':'';a.style.height=up?innerWidth+'px':''}
export const viewSize=()=>turned()?[innerHeight,innerWidth]:[innerWidth,innerHeight];
