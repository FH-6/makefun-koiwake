import {pen,path,at,box,oval,star,label,ink,paper,gold,mint} from './brush.js';
import {spots,phases,bait,tiers} from './species.js';
import {gear} from './market.js';
import {castRange} from './fishing.js';

export const targets=[];
export function hit(left,top,width,height,command){targets.push({left,top,width,height,command});}
export function plate(left,top,width,height,fill=ink,edge='#fff1c9'){
  box(left,top+5,width,height,18,'#17142985');
  box(left,top,width,height,18,fill,edge,3);
}
export function button(text,left,top,width,command,color=gold,height=57){
  plate(left,top,width,height,color,ink);
  label(text,left+width/2,top+height/2+1,23,color===ink?paper:ink);
  hit(left,top,width,height,command);
}
export function coin(left,top,size=1){
  at(left,top,size,0,()=>{
    oval(0,1,16,17,'#e97b26',ink,2);oval(0,-2,15,15,gold,'#ffe994',2);
    path('M0 -12 L7 -2 L0 8 L-7 -2Z','#ec8225');star(-10,-12,6);
  });
}
export function clock(game){
  const minutes=300+Math.floor(game.clock*5);
  return `${String(Math.floor(minutes/60)%24).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`;
}
function header(game){
  plate(26,23,274,82);
  label('‹',52,59,39,gold);label('›',274,59,39,gold);
  label(spots[game.spot].name,163,50,26);label(`Wind ${game.wind<0?'←':'→'} ${Math.abs(game.wind)} m/s`,163,82,19,mint);
  hit(26,23,136,82,'left');hit(162,23,138,82,'right');
  plate(320,23,338,62);
  oval(354,54,16,16,game.phase===3?mint:gold);
  label(`Day ${game.day}  •  ${phases[game.phase]}`,383,54,19,paper,'left');
  label(clock(game),606,55,20,gold);
  plate(801,23,230,62);
  at(836,54,1,0,()=>{
    path('M-21 0 Q-9 -21 11 -6 L22 -12 L22 12 L11 6 Q-9 21 -21 0',mint);oval(-11,-2,2.7,2.7,ink);
  });
  label(`${game.caught} caught`,941,55,24);hit(801,23,230,62,'log');
  plate(1047,23,132,62);coin(1080,54);label(game.coins,1131,55,Math.min(25,100/String(game.coins).length),gold);hit(1047,23,132,62,'shop');
  plate(1195,23,60,62);
  at(1225,54,1,0,()=>path(game.muted?'M5 -7 L15 7 M15 -7 L5 7':'M4 -8 Q12 0 4 8 M10 -14 Q24 0 10 14',null,paper,3));
  path('M1207 48 H1213 L1222 40 V68 L1213 60 H1207Z',paper);hit(1195,23,60,62,'mute');
}
function catchCard(game){
  const {last,fish}=game;
  at(852,151,1,-.085,()=>{
    pen.font='italic 1000 67px Arial, sans-serif';pen.textAlign='center';pen.textBaseline='middle';
    pen.strokeStyle=ink;pen.lineWidth=15;pen.strokeText('LANDED!',0,4);
    pen.fillStyle=gold;pen.fillText('LANDED!',0,0);
    star(-177,0,25);star(174,0,25);
  });
  plate(477,568,744,126);
  label(fish.name,507,612,Math.min(39,370/fish.name.length),paper,'left');
  const badge=tiers[fish.tier].toUpperCase();
  box(767,591,147,38,15,mint);label(badge,840,611,19,ink);
  label(`${last.kg.toFixed(2)} kg • ${last.cm} cm`,507,661,last.cm>=100?20:23,mint,'left');
  if(game.record)label('★ NEW BEST',843,661,18,gold);
  box(941,585,3,91,1,'#ffffff33');coin(994,618,1.23);
  label(`+${last.value}`,1091,618,39,gold);label('CATCH VALUE',1080,661,17);
}
function fightMeters(game){
  const {tension,stamina}=game;
  plate(465,566,737,126);
  label(game.fish.name,489,599,Math.min(29,330/game.fish.name.length),paper,'left');
  label('STAMINA',490,650,16,mint,'left');box(585,640,134,17,8,'#48405e');box(585,640,134*Math.max(0,stamina)/100,17,8,mint);
  label('TENSION',766,599,22,paper,'left');label(`${Math.round(tension)}%`,1164,599,23,gold,'right');
  box(767,637,400,20,10,'#fa635b');box(847,637,256,20,2,mint);
  box(759+tension*4,628,16,38,6,paper,ink,3);
  const hint=game.strain?(tension?'RELEASE!':'REEL NOW!'):game.age<1?game.grade+' hook!':game.surge?`SURGE  ${game.direction>0?'→    Lean left':'←    Lean right'}`:'Steady • stay in green';
  plate(655,117,412,60,game.surge?'#bb3f41':ink);label(hint,861,148,25);
}
export function hud(game){
  targets.length=0;
  header(game);
  const mode=game.mode;
  if(mode==='landed')catchCard(game);
  if(mode==='fight')fightMeters(game);
  if(mode==='cast'){
    plate(492,587,566,97);label('CAST POWER',603,618,21);label(`${Math.round(game.power*100)}%`,991,618,24,gold);
    label(`${(castRange(game)*spots[game.spot].depth).toFixed(1)} m`,809,618,23,mint);
    box(518,644,510,18,8,'#473e60');box(518,644,510*game.power,18,8,gold);
  }
  if(mode==='ready'){
    plate(501,603,554,74);label('Hold to cast  •  Release to set distance',778,640,25);
  }
  if(mode==='wait'||mode==='bite'){
    plate(540,607,470,65);label(`${game.depth} m   •   ${mode==='wait'?'Wait for the dip…':'Bite!  Strike now!'}`,775,640,26);
  }
  if(mode==='lost'){plate(517,600,470,74);label(game.reason,752,636,29);}
  box(0,718,1280,84,0,ink);
  if(mode==='fight'){
    button('←  A',22,730,127,'left',game.lean===-1?gold:paper);
    button('D  →',161,730,127,'right',game.lean===1?gold:paper);
    label('Lean against the surge',445,759,22);
  }else{
    button('L   Log',21,730,130,'log',paper);button('B   Shop',162,730,144,'shop',paper);
    label(gear[0][game.upgrades[0]],411,758,20);label(`1–3   ${bait[game.bait]}  ›`,596,758,21,mint);
    hit(505,718,190,82,'bait');
  }
  const action={landed:'Next cast',ready:'Hold to cast',cast:'Release to cast',wait:'Waiting…',flight:'Casting…',bite:'HOOK!',fight:game.tension>76?'Release!':'Hold to reel',lost:'Try again'};
  button(`SPACE    ${action[mode]||'Continue'}`,729,729,526,'action',mode==='bite'||(mode==='fight'&&game.tension>76)?'#ff866a':gold,58);
}
