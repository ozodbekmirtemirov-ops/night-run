// Car specifications. Original designs; no real manufacturers.
const base={h:.5,front:1.0,down:.9,gears:[3.4,2.25,1.65,1.27,1.02,.84],final:3.5,red:8000,len:4.5,wid:1.94};
const mk=o=>{const s={...base,...o};s.inertia=s.mass*s.a*s.b*1.12;return s};
export const CARS=[
 {id:'kurenai',name:'KURENAI ONE',jp:'紅',tag:'One-of-one mid-engine hypercar',price:0,locked:true,desc:'Deep burgundy metallic over piano black, carbon aero, red calipers. The paint is a factory one-off and never changes.',
  look:{paint:'#4f0a1d',wheel:'#3a3a40',rim:0,spoiler:1,kit:1,tint:.72,glow:'#7a0f26',glowOn:false},
  spec:mk({mass:1420,a:1.42,b:1.24,h:.46,torque:820,power:640e3,grip:1.24,drag:.62,down:1.5,gears:[3.1,2.1,1.55,1.2,.97,.8,.67],final:3.3,red:8400,len:4.56,wid:2.02}),stats:[98,94,82]},
 {id:'tsubame',name:'TSUBAME GT',jp:'燕',tag:'Light front-engine coupe',price:12000,desc:'Featherweight and playful. Changes direction faster than anything else here.',
  look:{paint:'#c9ccd2',wheel:'#c7a253',rim:1,spoiler:1,kit:0,tint:.5,glow:'#3d7bff',glowOn:true},
  spec:mk({mass:1130,a:1.24,b:1.3,torque:430,power:330e3,grip:1.12,drag:.7,red:8600,len:4.3,wid:1.84}),stats:[72,80,97]},
 {id:'raijin',name:'RAIJIN R',jp:'雷神',tag:'Wide-body turbo coupe',price:26000,desc:'Boxy, heavy and brutally boosted. Huge smoke, huge angle.',
  look:{paint:'#15264f',wheel:'#d8d8dc',rim:2,spoiler:2,kit:1,tint:.6,glow:'#6a4dff',glowOn:true},
  spec:mk({mass:1450,a:1.3,b:1.38,torque:690,power:480e3,grip:1.13,drag:.8,red:7800,len:4.62,wid:1.96}),stats:[86,83,90]},
 {id:'kitsune',name:'KITSUNE S',jp:'狐',tag:'Low long-nose sports car',price:45000,desc:'Long bonnet, rear-set cabin, endless slides. Built for linking corners.',
  look:{paint:'#1b1d20',wheel:'#b9bcc2',rim:3,spoiler:0,kit:1,tint:.65,glow:'#ff3b52',glowOn:true},
  spec:mk({mass:1290,a:1.36,b:1.2,torque:610,power:440e3,grip:1.16,drag:.66,red:8200,len:4.48,wid:1.92}),stats:[84,88,95]},
];
export const car=id=>CARS.find(c=>c.id===id)||CARS[0];
