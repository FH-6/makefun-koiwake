import {species,measure} from './species.js';
import {landCatch,trade} from './market.js';
import {fight,newDay} from './fishing.js';

export function stage(game,shot){
  for(const index of [0,1,2,5,0,2,1,0,5,0,2,1,0])landCatch(game,measure(species[index],game.random()));
  newDay(game);trade(game,0);
  for(const index of [1,2,5,0])landCatch(game,measure(species[index],game.random()));
  Object.assign(game,{fish:species[3],mode:'fight',range:.81,depth:4.1,wind:2,started:true,
    clock:54,phase:0,time:4.2,age:2.2,direction:1,nextRun:2.925,surge:true,held:true,
    grade:'Perfect',tension:64,stamina:43,strain:0,size:.83,click:3});
  if(shot==='fight'){
    Object.assign(game,{fish:species[10],spot:2,phase:3,clock:207,bait:2,depth:9.7});
    fight(game,0);game.bend=game.tension/100;return;
  }
  game.stamina=0;fight(game,0);game.age=.8;game.bend=.68;
  if(shot!=='cover'){
    game.panel=shot;game.mode='ready';game.bend=0;game.phase=shot==='shop'?2:1;game.clock=game.phase*60+30;
  }
}
