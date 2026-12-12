// BarToBar deterministic smoke tests. Run: node tests/smoke.cjs
// DOM/canvas are mocked; these do not establish browser or device compatibility.
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
function runGame(source,code,difficulty=1,seed=17){
 const ctx=()=>new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:()=>{}});
 const els=new Map(),el=()=>({style:{},width:1288,height:650,value:"",getContext:ctx,addEventListener(){},focus(){},setAttribute(){},insertAdjacentHTML(){}});
 const doc={getElementById(id){if(!els.has(id))els.set(id,el());return els.get(id)},createElement:el,addEventListener(){},querySelectorAll(){return[]}};
 let state=seed;const math=Object.create(Math);math.random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 return new Function("document","window","requestAnimationFrame","Math","difficulty",source+"\n"+code)(doc,{addEventListener(){}},()=>{},math,difficulty);
}
function suite(source){
 new Function(source);
 const scenario=runGame(source,`let out={};
 for(const t of [0,1]){
  resetFaceoff();let d=dir(t),gx=t?GL:GR,p=players.find(q=>q.t===t),q=players.find(q=>q.t===t&&q!==p),e=players.find(q=>q.t!==t);
  p.x=gx-d*210;p.y=CY;p.fx=d;p.fy=0;own(p);shoot(p,.6);out['elevated'+t]=puck.vz>0&&puck.shotType==='WRIST SHOT';own(p);p.fx=-d;shoot(p,.6);out['backhand'+t]=puck.shotType==='BACKHAND';
  p.x=CX-d*180;p.y=CY;q.x=CX+d*180;q.y=CY;q.vx=q.vy=0;own(p);launchSaucer(p,q,.7);out['saucer'+t]=puck.vz>0&&dist(landingSpot(),q)<5;
  e.x=CX;e.y=CY;players=[e];puck={x:CX+d*40,y:CY,z:0,vz:0,vx:d*1000,vy:0,kind:'shot',attackTeam:t};out['block'+t]=blockShot(CX-d*40,CY,0)&&puck.vx*d<0;
 }
 resetFaceoff();out.geometry=Math.abs(R-L-1200)<.001&&Math.abs(B-T-559.7)<.001;
 runState=newRun('campaign');advanceRun();let first=clubIds[1];out.recruit=recruitPlayer(1,'speed');chooseReward(0);advanceRun(1);out.branch=first!==clubIds[1];resetFaceoff();out.profile=players.find(p=>p.t===0&&p.i===1).profile==='speed';out.reward=attr(players[0],'shot')>archetypes[players[0].profile].shot;
 runState=null;mode='play';delay=0;faceoff=null;for(let i=0;i<45;i++){clock+=.05;captureReplay(.05)}let selectedBefore=selected;goal(0);renderReplay();out.replay=replayFrames.length===44&&selected===selectedBefore;keys.clear();keyDown('KeyJ');out.skip=delay<=.01;keyUp('KeyJ');
 return out;`);
 const games=[];
 for(let human of [false,true])for(let d=0;d<3;d++){
  games.push(runGame(source,`aiBoth=`+String(!human)+`;diff=difficulty;mode='play';delay=0;faceoff.live=true;let dt=1/120,invalid=0,lastShot=0,releaseAt=-1,passAt=-1,blocks=0,passes=0,poss=[0,0];const sh=blockShot;blockShot=function(...a){let r=sh(...a);if(r)blocks++;return r};const ps=pass;pass=function(...a){ps(...a);passes++};for(let i=0;i<120*720&&mode==='play';i++){
    let time=i*dt;
    if(!aiBoth&&faceoff?.live&&faceoff.elapsed>.12){keyDown('KeyJ');keyUp('KeyJ')}
    if(!aiBoth&&!faceoff&&delay<=0&&i%12===0){let p=selected,e=nearestThreat(p),carrier=puck.owner,tx=puck.x,ty=puck.y;keys.delete('KeyI');if(carrier===p){tx=GR-130;ty=CY+(p.y<CY?-40:40);if(!passHold&&Math.abs(p.x-GR)<235&&time>lastShot&&!shooting){keyDown('Space');releaseAt=time+.25;lastShot=time+.8}else if(!passHold&&e&&dist(p,e)<65&&!shooting){if(p.dekeCD===0){keyDown('KeyK');keyUp('KeyK')}else if(p.energy>.3)keys.add('KeyI')}else if(!passHold&&!shooting&&e&&dist(p,e)<130&&time>lastShot){keyDown('KeyJ');passAt=time+(Math.floor(time)%2?.32:0);lastShot=time+.65}}else{if(!passHold&&dist(p,puck)>130&&puck.target!==p){keyDown('KeyJ');keyUp('KeyJ');p=selected}if(carrier?.t===1&&dist(p,carrier)<60){keyDown('KeyK');keyUp('KeyK')}}let spot=airborneTarget();if(!carrier&&spot&&puck.target===p){tx=spot.x;ty=spot.y}let [nx,ny]=norm(tx-p.x,ty-p.y);joy={x:nx,y:ny};}
    if(passAt>=0&&time>=passAt){keyUp('KeyJ');passAt=-1}if(releaseAt>=0&&time>=releaseAt){keyUp('Space');releaseAt=-1}update(dt);if(mode==='play'&&!delay&&!faceoff)captureReplay(dt);if(puck.owner)poss[puck.owner.t]++;if(!players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=L-1&&p.x<=R+1&&p.y>=T-1&&p.y<=B+1&&p.energy>=0&&p.energy<=1)||![puck.x,puck.y,puck.z,puck.vz].every(Number.isFinite)||puck.z<0)invalid++;
   }renderReplay();return {difficulty,aiBoth,mode,period,score,shots,passes,blocks,poss:poss.map(x=>Math.round(x*dt)),invalid};`,d,51+d+(human?10:0)));
 }
 return {scenario,games,passed:Object.values(scenario).every(Boolean)&&games.every(g=>!g.invalid&&g.mode==='end')};
}
const result=suite(source);console.log(JSON.stringify(result,null,2));if(!result.passed)process.exitCode=1;
