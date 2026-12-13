import {pen,at,box,path,oval,label,ink,paper,mint,gold} from './brush.js';
import {plate,button,coin,targets,hit} from './hud.js';
import {species,tiers,bait,spots,phases} from './species.js';
import {gear,score,speciesCount} from './market.js';
import {paintFish} from './fish-art.js';

function journal(game){
  label(`Catch log`,145,125,49,paper,'left');
  label(`${speciesCount(game)} / 12 species`,575,129,24,mint);
  label(`Today  +${game.worth}`,951,126,33,gold);coin(798,124);
  for(let index=0;index<6;index++){
    const fish=species[index+game.page*6],record=game.book[fish.id];
    const left=143+index%3*338,top=183+Math.floor(index/3)*211;
    box(left,top,319,194,18,game.selected===fish.id?gold:record?paper:'#434060');
    if(record){
      paintFish(fish,left+149,top+70,Math.min(.78,.74/fish.shape,fish.id===10?.57:1),-.08);
      label(`${fish.name}  ×${record.count}`,left+159,top+139,25,ink);
      label(`Best  ${record.best.toFixed(2)} kg`,left+159,top+171,20,'#60425d');
    }else{
      label('?',left+159,top+79,69,paper);label('Undiscovered',left+159,top+153,22,paper);
    }
    hit(left,top,319,194,'fish'+fish.id);
  }
  const fish=species[game.selected];
  if(fish){
    label(`${tiers[fish.tier]}  •  ${fish.fierce?'Bold':'Timid'}  •  ${spots[fish.home].name}  •  ${fish.depth} m`,147,629,23,gold,'left');
    label(`${phases[fish.phase]}   /   ${bait[fish.food]}   /   ${fish.min}–${fish.max} cm`,147,664,22,paper,'left');
  }else{
    label(`${game.caught} caught today   •   Score ${score(game)}`,147,629,26,gold,'left');
    label('Select a fish for its habitat and favorite bait.',147,665,21,paper,'left');
  }
  button(game.page?'‹   Page 1':'Page 2   ›',905,619,228,'page');
}
function tackleIcon(index){
  if(index===0){
    path('M-36 35 Q-8 -34 38 -36 L29 17',null,ink,5);
    path('M-36 35 L-20 3',null,'#c05632',11);oval(-13,14,10,10,gold,ink,4);oval(29,17,7,10,'#df4336',ink,3);
  }else if(index===1){
    for(let row=0;row<7;row++)oval(0,20-row*7,32,13,row===0||row===6?'#fbb74e':'#5bded1',ink,3);
    oval(0,-22,10,5,ink);
  }else{
    path('M10 0 Q55 49 14 37 L11 25 M-26 4 Q-32 46 -9 36 L-8 26',null,ink,4);
    oval(0,0,44,18,'#ff6942',ink,4,-.31);oval(-22,5,7,7,paper,ink,3);
    path('M-6 -11 L11 12 M9 -15 L25 3',null,gold,7);
  }
}
function shop(game){
  label('Tackle shop',150,125,49,paper,'left');coin(829,125,1.2);label(`${game.coins} coins`,959,128,32,gold);
  for(const [index,item] of gear.entries()){
    const top=185+index*127;
    box(146,top,988,111,17,paper);
    at(222,top+55,1,0,()=>tackleIcon(index));
    label(item[1],309,top+37,31,ink,'left');label(item[2],309,top+77,23,'#60425d','left');
    button(game.upgrades[index]?'✓ Equipped':`Buy   ${item[3]}`,849,top+25,253,'buy'+index,game.upgrades[index]?mint:game.coins>=item[3]?gold:'#c9bcd1');
  }
  label(`Basket  •  ${game.basket} coins`,154,609,33,paper,'left');
  label(`Today’s catch worth  ${game.worth}`,154,656,24,gold,'left');
  button('Sell all   +'+game.basket,791,597,338,'sell',mint,74);
}
function summary(game){
  label(`Day ${game.day} complete`,640,160,54,gold);
  const stats=[['Fish landed',game.caught],['Heaviest catch',game.biggest+' kg'],['Catch earnings',game.worth+' coins'],['Collection',speciesCount(game)+' / 12'],['Score after sale',score(game)+game.basket]];
  stats.forEach(([title,value],index)=>{
    label(title,284,257+index*59,29,paper,'left');label(value,996,257+index*59,31,mint,'right');
  });
  button('Sell basket & start next day',327,578,626,'action',gold,78);
}
export function panels(game){
  if(!game.panel&&game.mode!=='summary')return;
  targets.length=0;
  box(0,0,1280,800,0,'#14132b83');plate(101,65,1078,650);
  if(game.panel){
    button('×',1086,95,61,'close',paper);
    if(game.panel==='shop')shop(game);else journal(game);
  }else summary(game);
}
