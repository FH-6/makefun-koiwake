import {pen,path,box,oval,at,gradient,star,ink,paper} from './brush.js';
import {seeded} from './fishing.js';

const palettes=[
  ['#755aa5','#fc8092','#ffbd79','#fff0ab','#ffbd93','#4499a8','#116481','#133358'],
  ['#348bd0','#69c6f3','#a4e4ff','#fff4d4','#8be1ef','#3fa5bd','#167e9c','#13567d'],
  ['#432962','#ad4b91','#fa7965','#ffcc76','#fa8977','#926198','#3f447b','#221e47'],
  ['#131336','#282260','#5145a0','#e596b8','#a37fc7','#4247a0','#203772','#121635']
];
function shrine(){
  for(const base of [-55,55]){
    box(base-9,-134,18,137,2,'#a82d40');box(base-8,-130,6,123,1,'#ff6841');
    box(base-11,-24,22,27,1,ink);
  }
  box(-81,-99,162,11,1,'#bc3540');box(-89,-131,178,12,2,'#de4736');
  path('M-108 -149 Q0 -131 108 -149 L99 -133 Q0 -119 -99 -133Z',ink);
  box(-10,-126,20,33,1,ink,'#ffb156');
  path('M-49 -89 Q0 -59 49 -89',null,'#ffbf69',3);
  for(let pos=-30;pos<=30;pos+=15)box(pos,-75-pos*pos/155,4,10,0,paper);
}
function hills(random,level,tint,height){
  let slope='M-20 387';
  for(let pos=-20;pos<1320;pos+=6){
    const ridge=level+22*Math.sin(pos/120)+17*Math.sin(pos/58)-Math.abs(pos-600)*height;
    slope+=`L${pos} ${ridge-random()*13}`;
  }
  path(slope+' V390 H-20Z',tint);
}
function blossoms(random,side){
  pen.save();pen.translate(side?1280:0,0);pen.scale(side?-1:1,1);
  path('M-5 341 Q32 234 122 190 L240 157 L130 171 L189 101 L109 171 L47 193 L-5 208Z',ink);
  for(let layer=0;layer<3;layer++){
    for(let index=0;index<115;index++){
      const left=random()*(side?283:348),top=212-left*.49-layer*42-random()*103+Math.sin(left*.06)*19;
      oval(left,top,9+random()*27,7+random()*19,['#aa375e','#ee5678','#ff9aa3'][layer]);
    }
  }
  for(let index=0;index<126;index++){
    const left=random()*283,top=227-left*.51-random()*169;
    oval(left,top,3+random()*6,3,index%2?'#ffbdba':'#ff7495',null,0,random()*3);
  }
  pen.restore();
}
function panorama(game,colors){
  const random=seeded(78+game.spot),night=game.phase===3;
  box(-5,-4,1290,393,0,gradient(0,381,...colors.slice(0,4)));
  if(night)for(let index=0;index<130;index++)star(random()*1280,random()*300,random()*4);
  for(const radius of [142,110,80])oval(454,244,radius,radius,radius===80?night?'#ebfaff':'#fff7be':'#ffde9930');
  for(let index=0;index<35;index++){
    const left=random()*1280,top=random()*226+83;
    oval(left,top,random()*105+19,random()*5+1,night?'#afaafa22':'#ffe5bc5c');
  }
  at(720+game.spot*76,157,1,0,()=>{
    path('M-365 217 Q-146 141 -39 4 L-11 6 L22 0 L49 9 Q146 137 360 210Z',gradient(0,210,night?'#262451':'#845a9a',night?'#60438b':'#eb91a3'));
    path('M-39 4 L-11 6 L22 0 L49 9 L129 91 L62 52 L79 84 L29 41 L17 73 L-7 48 L-46 96 L-43 58 L-124 99Z',night?'#aaa1eb':'#ffd3bf');
    path('M-39 4 L-11 6 L-51 42 L-48 29 L-98 78Z',paper);
  });
  hills(random,350,night?'#443577':'#986493',.16);
  hills(random,385,night?'#302558':'#694f82',.17);
  hills(random,413,night?'#201d40':'#34365e',.18);
  for(let index=0;index<160;index++){
    const left=random()*1280,high=Math.max(0,(Math.abs(left-620)-160)*random()*.26);
    if(high>9) at(left,382,high/80,0,()=>path('M-25 0 L-10 -20 L-18 -20 L-6 -43 L-12 -43 L0 -80 L12 -43 L6 -43 L18 -20 L10 -20 L25 0',night?'#171637':'#293056'));
  }
  if(game.spot===1){
    path('M958 298 H1035 Q1032 363 1067 380 H933 Q966 328 958 298', '#bdecff');
    for(let index=0;index<22;index++)oval(924+random()*157,380,26,random()*14,paper);
  }else at(1080,386,game.spot===2?1.42:.95,0,shrine);
  for(let index=0;index<6;index++)at(330+random()*205,130+random()*80,.5+random()*.6,-.24,()=>path('M-11 -4 Q-2 -3 0 2 Q3 -4 12 -5',null,'#623958',2.8));
  blossoms(random,true);blossoms(random,false);
}
let cache,key;
export function lake(game){
  const colors=palettes[game.phase],random=seeded(38),time=game.time;
  const identity=game.phase*3+game.spot;
  if(key!==identity){
    panorama(game,colors);key=identity;
    cache=document.createElement('canvas');cache.width=1280;cache.height=390;
    const transform=pen.getTransform();
    cache.getContext('2d').drawImage(pen.canvas,transform.e,transform.f,1280*transform.a,390*transform.d,0,0,1280,390);
  }
  const drift=5*Math.sin(time*.38)+game.lean*3;
  pen.drawImage(cache,-9+drift,0,1298,390);
  box(0,381,1280,430,0,gradient(381,800,...colors.slice(4)));
  pen.save();pen.globalAlpha=.35;
  for(let row=0;row<181;row+=3){
    pen.globalAlpha=.44*(1-row/182);
    pen.drawImage(cache,0,377-row,1280,3,-9+drift+Math.sin(row*3+time*2)*row*.08,381+row,1298,3);
  }
  pen.restore();
  for(let index=0;index<380;index++){
    const distance=random()**1.5*420,top=382+distance+Math.sin(time+index)*1.7;
    const left=random()*1280+Math.sin(time*.7+index)*13;
    oval(left,top,random()*(17+distance*.19)+4,1+distance*.009,index%3?'#bdfaff33':'#15154438');
  }
  for(let index=0;index<96;index++){
    const distance=random()*310;
    oval(454+(random()-.5)*(120+distance*.7)+Math.sin(time*2+index)*18,385+distance,random()*55,random()*3+1,game.phase===3?'#aadfff80':'#ffe999ab');
  }
  for(let index=0;index<46;index++)star(random()*1280,390+random()*312,3+Math.sin(time*3+index)*4);
  for(let index=0;index<42;index++){
    const left=(random()*1280+time*22)%1280,top=(random()*800+time*28)%800;
    oval(left,top,7,3.6,index%2?'#ff859a':'#ffcccf',null,0,time+index);
  }
}
