// Boot: build the world step by step behind the loader, then run the frame loop.
const bar=document.querySelector('#lbar u'),txt=document.getElementById('ltxt'),load=document.getElementById('load');
const step=(p,t)=>{bar.style.width=p+'%';txt.textContent=t;return new Promise(r=>setTimeout(r,30))};
try{
  if(navigator.maxTouchPoints>0&&!matchMedia('(any-pointer:fine)').matches||location.search.includes('touch'))document.body.classList.add('touch');
  const{layout,turned}=await import('./util.js');layout();
  await step(12,'Laying out the roads');const{Renderer}=await import('./render.js'),{City}=await import('./city.js'),{Effects}=await import('./fx.js'),{AudioEngine}=await import('./audio.js'),{Hud}=await import('./hud.js'),{Input}=await import('./input.js'),{Game}=await import('./game.js'),{save}=await import('./save.js');
  await Promise.race([document.fonts?.ready,new Promise(r=>setTimeout(r,1500))]);
  await step(34,'Starting the renderer');const R=new Renderer(document.getElementById('view'));
  await step(48,'Building the city');const city=new City(R.scene);R.ground=city.groundMesh;
  await step(72,'Preparing the car');const q=new URLSearchParams(location.search).get('q');R.auto=save.set.quality==='auto';const gl=R.gl.getContext(),ex=gl.getExtension('WEBGL_debug_renderer_info'),gpu=ex?gl.getParameter(ex.UNMASKED_RENDERER_WEBGL):'';const touchDev=document.body.classList.contains('touch');R.start=touchDev&&/Apple/i.test(gpu)?'medium':/Intel|Iris|UHD|Mali|Adreno|PowerVR|SwiftShader|llvmpipe/i.test(gpu)||document.body.classList.contains('touch')?'low':'high';R.setQuality(q||(R.auto?R.start:save.set.quality));
  const fx=new Effects(R.scene,city),audio=new AudioEngine();let game;const input=new Input(e=>game?.key_(e));game=new Game(R,city,fx,audio,new Hud(),input);
  for(const b of document.querySelectorAll('#tt button'))b.onclick=()=>({cam:()=>game.camNext(),reset:()=>game.resetCar(),pause:()=>game.pause()})[b.dataset.t]();for(const n of['touchend','click'])addEventListener(n,()=>audio.start(),{passive:true});addEventListener('contextmenu',e=>e.preventDefault());
  const view=document.getElementById('view');let px=null;addEventListener('pointerdown',e=>{audio.start();if(e.target===view||e.target.classList?.contains('gar'))px=turned()?e.clientY:e.clientX});addEventListener('pointermove',e=>{if(px!==null){game.drag=-(e.clientX-px)*.006;px=turned()?e.clientY:e.clientX}});addEventListener('pointerup',()=>px=null);
  let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{layout();R.resize()},120)});document.addEventListener('visibilitychange',()=>{if(document.hidden)game.pause()});
  await step(88,'Compiling shaders');game.update(.016);R.render(.016);await step(96,'Lights on');R.render(.016);
  const step1=dt=>{game.update(dt);R.render(dt)};window.__game=game;window.__step=step1;
  if(!location.search.includes('manual')){let last=performance.now();R.gl.setAnimationLoop(t=>{const dt=Math.min(.1,Math.max(.001,(t-last)/1000));last=t;step1(dt);if(!document.hidden)R.adapt(dt)})}
  load.classList.add('off');setTimeout(()=>load.remove(),900);window.__ready=1;
}catch(e){console.error(e);bar.parentNode.remove();txt.textContent=/webgl/i.test(e.message)?'This browser could not start WebGL 2. Turn on hardware acceleration, or open the page in a current Chrome, Edge or Firefox.':'The game could not start: '+e.message}
