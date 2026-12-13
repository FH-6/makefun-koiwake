export const gear=[
  ['Willow rod','Bamboo rod','Farther casts • faster reel',120],
  ['Silk line','Braided line','Longer break & slack grace',165],
  ['Tin lure','Firefly lure','Attract fish 40% faster',95]
];
export const speciesCount=game=>Object.keys(game.book).length;
export const score=game=>game.coins+100*speciesCount(game);
export function landCatch(game,catchInfo){
  const record=game.book[catchInfo.id]??={count:0,best:0};
  game.record=catchInfo.kg>record.best;
  record.count++;
  record.best=Math.max(record.best,catchInfo.kg);
  game.caught++;
  game.basket+=catchInfo.value;
  game.worth+=catchInfo.value;
  game.biggest=Math.max(game.biggest,catchInfo.kg);
  game.last=catchInfo;
}
export function trade(game,index){
  if(index===-1){
    game.coins+=game.basket;
    game.basket=0;
  }else if(!game.upgrades[index]&&game.coins>=gear[index][3]){
    game.coins-=gear[index][3];
    game.upgrades[index]=1;
  }
}
