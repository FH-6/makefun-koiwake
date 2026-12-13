export const spots = [
  {name:'Petal Pier', depth:5, stock:[0,1,2,3,5,9,11]},
  {name:'Cedar Falls', depth:8, stock:[2,4,5,6,7,9,10]},
  {name:'Moon Gate', depth:12, stock:[0,4,6,7,8,10,11]}
];
export const bait = ['Rice','Worm','Fly'];
export const phases = ['Dawn','Midday','Dusk','Night'];
export const tiers = ['Common','Uncommon','Rare','Epic','Legendary'];
export const species = [
  ['Peachfin',0,0,1,0,0,0,12,25,'ff9783','da3b52',1.08],
  ['Tea Carp',0,0,3,1,0,1,22,45,'a3c968','407967',1.18],
  ['Sky Dace',0,1,2,1,2,0,16,32,'6cddee','3868a8',.69],
  ['Ember Koi',2,0,4,0,0,1,48,93,'fff0ce','f13926',1],
  ['Ink Whisker',1,2,7,3,1,0,35,80,'8384b8','363357',.78],
  ['Sun Perch',1,0,2,2,1,1,20,41,'ffcf44','ef652a',1.32],
  ['Mist Pike',1,1,5,0,2,1,40,75,'7cdebb','187585',.57],
  ['Iris Trout',2,1,6,2,2,0,33,69,'d6c9ff','8051c4',.84],
  ['Lunar Ray',3,2,9,3,0,0,64,120,'96eaff','485cc0',1.42],
  ['Maple Bass',2,1,4,1,1,1,33,58,'ffb056','b03926',1.05],
  ['Storm Sail',3,2,8,2,2,1,70,136,'5ef1e1','283997',.75],
  ['Crown Koi',4,2,5,3,0,1,92,164,'ffde54','ed7017',1.08]
].map(([name,tier,home,depth,phase,food,fierce,min,max,body,mark,shape],id)=>
  ({id,name,tier,home,depth,phase,food,fierce,min,max,body:'#'+body,mark:'#'+mark,shape}));

export function chooseByHabitat(game,random){
  const pool=spots[game.spot].stock.map(id=>species[id]);
  const weights=pool.map(fish=>[12,8,4,2,.8][fish.tier]*(fish.home===game.spot?2:1)*
    (fish.food===game.bait?3:1)*(fish.phase===game.phase?3:1)/
    (1+Math.abs(game.depth-fish.depth)**1.6));
  let roll=random()*weights.reduce((sum,item)=>sum+item);
  return pool.find((fish,index)=>(roll-=weights[index])<=0)||pool[0];
}

export function measure(fish,ratio){
  const cm=Math.round(fish.min+ratio*(fish.max-fish.min));
  const kg=+(cm**3*fish.shape/80000).toFixed(2);
  return {id:fish.id,cm,kg,value:Math.round((16+ratio*23+kg*3)*(1+fish.tier*.8))};
}
