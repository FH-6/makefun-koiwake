import {chooseByHabitat,measure,spots} from './species.js';
import {landCatch,trade} from './market.js';
import {sound} from './audio.js';

export const clamp=(value,min=0,max=1)=>Math.max(min,Math.min(max,value));
export const castRange=game=>clamp(.11+game.power*(.74+.18*game.upgrades[0])+game.wind*.021,.08,1);
export function seeded(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}
export function newDay(game){
  trade(game,-1);
  Object.assign(game,{day:game.day+1,clock:0,phase:0,caught:0,worth:0,biggest:0,started:false,
    wind:Math.round(game.random()*8-4),power:0,mode:'ready',age:0,held:false});
}
export function createGame(random){
  const game={random,book:{},coins:0,day:0,basket:0,upgrades:[0,0,0],spot:0,bait:0,time:0,lean:0,page:0,bend:0,backswing:0};
  newDay(game);
  return game;
}
function enter(game,mode,noise){
  game.mode=mode;game.age=0;
  if(noise)sound(game,noise);
}
export function press(game){
  if(game.panel)return;
  switch(game.mode){
    case 'ready': game.started=true;game.power=0;enter(game,'cast');break;
    case 'wait': game.reason='Too soon! Wait for !';enter(game,'lost','lost');break;
    case 'bite': hook(game);break;
    case 'fight': game.held=true;break;
    case 'landed':case 'lost': finishCast(game);break;
    case 'summary': newDay(game);break;
  }
}
export function release(game){
  game.held=false;
  if(game.mode!=='cast')return;
  game.range=castRange(game);
  game.depth=+(spots[game.spot].depth*game.range).toFixed(1);
  game.fish=chooseByHabitat(game,game.random);
  game.size=game.random();
  game.delay=(2.7+game.random()*2.1-game.fish.fierce*.45)*(game.fish.food===game.bait?.8:1)*(game.upgrades[2]?.6:1);
  game.window=1.55-.12*game.fish.tier-.16*game.fish.fierce;
  enter(game,'flight','cast');
}
function hook(game){
  const timing=game.age/game.window;
  game.grade=timing<.36?'Perfect':timing<.76?'Good':'Late';
  game.stamina=timing<.36?76:timing<.76?93:100;
  game.tension=timing>.76?23:48;
  game.held=true;game.strain=0;game.direction=game.random()>.5?1:-1;
  game.surge=false;game.nextRun=1.6;game.jump=0;game.click=0;
  enter(game,'fight','hook');
}
function finishCast(game){
  game.wind=Math.round(game.random()*8-4);
  enter(game,game.clock>=240?'summary':'ready');
}
export function fight(game,delta){
  const {fish,age,held}=game;
  if(age>=game.nextRun){
    game.surge=!game.surge;
    if(game.surge){game.direction*=-1;sound(game,'plop');}
    game.nextRun=age+(game.surge?1.1+fish.fierce*.35:1.9+game.random());
  }
  game.jump=game.surge?Math.sin((game.nextRun-age)*Math.PI/(1.1+fish.fierce*.35)):0;
  const counter=game.lean===-game.direction;
  const force=fish.tier*4+fish.fierce*5+game.phase*2+game.size*4;
  const pull=game.surge?(counter?8:24+force):0;
  game.tension=clamp(game.tension+delta*((held?27+force*.42:-32)+pull),0,100);
  game.strain=game.tension>=100||game.tension<=0?game.strain+delta:0;
  if(game.strain>.72+.66*game.upgrades[1]){
    game.reason=game.tension?'Line snapped!':'Too much slack!';
    enter(game,'lost','lost');return;
  }
  if(held&&age>=game.click){game.click=age+.14;sound(game,'click');}
  if(game.tension>=20&&game.tension<=84){
    game.stamina-=delta*(held?23:4)*(counter?1.4:1)*(1+.3*game.upgrades[0])/(1+force*.038);
  }
  if(game.stamina<=0){
    landCatch(game,measure(fish,game.size));
    enter(game,'landed','catch');
  }
}
export function tick(game,delta){
  game.time+=delta;
  if(game.panel||game.mode==='summary')return;
  const target=game.mode==='fight'?game.tension/100:game.mode==='landed'?.68:0;
  game.bend+=(target-game.bend)*(1-Math.exp(-delta*10));
  game.backswing+=((game.mode==='cast'?game.power:0)-game.backswing)*(1-Math.exp(-delta*16));
  game.age+=delta;
  if(game.started&&!['landed','lost'].includes(game.mode)){
    game.clock=Math.min(240,game.clock+delta);
    game.phase=Math.min(3,Math.floor(game.clock/60));
    if(game.clock===240&&game.mode==='ready')enter(game,'summary');
  }
  switch(game.mode){
    case 'cast':game.power=1-Math.abs(1-game.age%2);break;
    case 'flight':if(game.age>.6)enter(game,'wait','plop');break;
    case 'wait':if(game.age>=game.delay)enter(game,'bite','bite');break;
    case 'bite':if(game.age>=game.window){game.reason='Missed the bite!';enter(game,'lost','lost');}break;
    case 'fight':fight(game,delta);break;
    case 'lost':if(game.age>2)finishCast(game);break;
  }
}
