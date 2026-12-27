// Game modes and drift challenges.
export const MODES=[
 {id:'free',name:'Free roam',text:'Drive anywhere in the city. No clock, light traffic.'},
 {id:'drift',name:'Drift mode',text:'Two minutes. Bank the biggest score you can.'},
 {id:'race',name:'Race',text:'Against five AI rivals, five circuits to choose from.',track:true},
 {id:'time',name:'Time attack',text:'You, the circuit and the clock.',track:true},
 {id:'challenge',name:'Drift challenge',text:'Six drift objectives, one after another.'},
];
export const CHALLENGES=[
 {id:'c1',name:'First slide',goal:'Bank 4 000 points in one combo',place:[-256,120,1.35],time:90,reward:1500,val:s=>s.lastPoints,need:4000},
 {id:'c2',name:'Hold it',goal:'Hold one drift for 7 seconds',place:[-256,160,1.8],time:90,reward:2000,val:s=>s.longest,need:7,unit:' s'},
 {id:'c3',name:'Switchback',goal:'Link 4 direction changes in one combo',place:[-20,300,3.1],time:100,reward:2500,val:s=>s.maxLinks,need:4},
 {id:'c4',name:'Kiss the wall',goal:'Get 3 wall runs in one combo',place:[-300,-46,2.13],time:120,reward:3000,val:s=>s.maxWalls,need:3},
 {id:'c5',name:'High speed',goal:'Drift past 20° at 140 km/h or more',place:[120,-350,1.5],time:100,reward:3500,val:s=>s.fastDrift*3.6,need:140,unit:' km/h'},
 {id:'c6',name:'City master',goal:'Bank 60 000 points in total',place:[150,150,-1.4],time:150,reward:8000,val:s=>s.total,need:60000},
];
