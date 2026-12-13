import {pen,path,box,oval,at,star,ink,paper,mint,gold,label} from './brush.js';
import {clamp,seeded} from './fishing.js';
import {paintFish} from './fish-art.js';
import {lake} from './lake.js';
import {pierAndRod,reeds} from './pier.js';

function splash(left,top,energy,time){
  const random=seeded(98);
  at(left,top,energy,0,()=>{
    oval(0,0,164,23,'#21c5cf',paper,4);
    oval(0,3,108,13,'#156c95','#88fff1',5);
    for(const side of [-1,1]){
      pen.save();pen.scale(side,1);
      path('M0 0 Q41 -13 61 -107 Q83 -80 70 -53 Q90 -94 152 -125 Q125 -91 116 -44 Q146 -73 205 -61 Q151 -50 137 -22 Q172 -34 210 -10 Q168 -18 143 0 Q61 20 0 0','#50dadd',paper,6);
      path('M41 0 Q69 -13 91 -66 L84 -24 Q111 -51 121 -47 Q97 -14 129 -15 Q97 3 41 0','#dafdfa');
      pen.restore();
    }
    for(let index=0;index<34;index++){
      const offset=random()*460-230,lift=random()*166+5;
      const radius=2+random()*5;
      oval(offset,-lift+Math.sin(time*5+index)*11,radius,radius*1.76,'#82f9f8',paper,2,offset/264);
    }
  });
}
function leap(game){
  const landed=game.mode==='landed',jump=landed?1:game.jump;
  const left=landed?836:804+game.direction*92*Math.sin(game.age*1.5);
  const top=landed?348+Math.sin(game.time*3)*5:505-jump*173;
  const scale=landed?1.61:1.14+jump*.25;
  const tilt=landed?.57:.15+jump*.44;
  const mouthLeft=left-117*scale*Math.cos(tilt),mouthTop=top-117*scale*Math.sin(tilt);
  oval(left,538,167,26,'#12234865');
  splash(left+58,524,.58+jump*.4,game.time);
  pierAndRod(game,mouthLeft,mouthTop);
  paintFish(game.fish,left,top,scale,tilt,Math.sin(game.time*8)*.17);
  oval(mouthLeft,mouthTop,6,6,paper,ink,3);
  if(landed){
    for(let index=0;index<16;index++)star(left+Math.sin(index*2.4)*254,top+Math.cos(index*2.4)*146,11+Math.sin(game.time*5+index)*6,index%2?gold:paper);
  }
}
function bobber(game){
  const bite=game.mode==='bite',flight=game.mode==='flight';
  const distance=['flight','wait','bite'].includes(game.mode)?game.range:.44;
  const travel=flight?game.age/.6:1;
  const left=505+travel*(115+435*distance),surface=600-168*distance;
  const top=surface+Math.sin(game.time*4)*3+(bite?14:0)-(1-travel)*270-Math.sin(travel*Math.PI)*120;
  if(!flight){
    for(let index=0;index<3;index++){
      const progress=(game.time*.69+index/3)%1;
      pen.globalAlpha=1-progress;
      oval(left,surface,14+progress*104,6+progress*20,null,bite?gold:paper,bite?6:2);
    }
    pen.globalAlpha=1;
    if(game.mode==='wait'||bite){
      const gap=bite?0:clamp(1-game.age/game.delay);
      at(left+gap*235,surface+17+gap*46,1,.22+Math.sin(game.time*5)*.13,()=>{
        path('M-39 0 Q-8 -23 31 -5 L54 -14 L48 0 L54 14 L31 5 Q-8 22 -39 0','#102748a8');
      });
      if(game.age<.35&&!bite)splash(left,surface,.32*(1-game.age/.35),game.time);
    }
  }
  pierAndRod(game,left,top-38);
  box(left-3,top-49,6,49,3,ink);oval(left,top-13,13,20,paper,ink,3);
  path(`M${left-13} ${top-12} q0 -38 26 0Z`,'#ff4936',ink,2);
  if(bite){
    oval(left,top-108,39,39,'#ff4836',paper,5);label('!',left,top-105,62);
    box(left-56,top-60,112*(1-game.age/game.window),6,3,gold);
  }
}
export function action(game){
  pen.save();
  if(game.mode==='landed'&&game.age<.32&&game.last.kg>2)pen.translate(Math.sin(game.age*98)*6,Math.sin(game.age*88)*5);
  lake(game);
  if(['fight','landed'].includes(game.mode))leap(game);else bobber(game);
  reeds(game.time);pen.restore();
}
