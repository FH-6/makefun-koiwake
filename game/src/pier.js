import {pen,at,path,box,oval,ink,paper,gold,gradient} from './brush.js';

function shiba(time){
  const ginger='#f59138',cream='#fff2d1';
  path('M-42 6 Q-131 31 -136 -37 Q-139 -94 -91 -83 Q-66 -78 -73 -48 Q-86 -20 -101 -42 Q-98 -14 -52 -41Z',ginger,ink,6);
  path('M-83 -24 Q-118 -16 -123 -55 Q-134 -8 -89 -2Z',cream);
  path('M-49 5 Q-100 -17 -50 -101 L30 -105 Q66 -62 39 3Z','#267e84',ink,6);
  path('M-62 -42 Q-30 -15 49 -31 L43 -9 L-69 -16Z','#183b51',ink,4);
  for(const pos of [-43,24])oval(pos,-3,26,14,cream,ink,5);
  path('M-47 -93 Q-96 -122 -125 -92 L-107 -86 L-123 -66 Q-98 -55 -60 -72Z','#f64338',ink,4);
  path('M-62 -104 Q0 -89 51 -108 L48 -86 L-7 -58 L-62 -78Z','#e94334',ink,5);
  at(0,Math.sin(time*2)*3,1,0,()=>{
    path('M-76 -151 Q-84 -187 -64 -237 Q-49 -245 -12 -204 L33 -206 Q73 -247 81 -229 L81 -155 Q103 -143 87 -112 Q62 -77 -16 -86 Q-94 -91 -76 -151Z',ginger,ink,6);
    path('M-65 -183 L-59 -218 L-29 -195 M51 -197 L70 -219 L75 -179','#b74642');
    path('M-71 -140 Q-39 -146 -6 -118 Q30 -153 60 -138 Q86 -151 90 -128 Q83 -80 -22 -90 Q-62 -97 -71 -140',cream);
    path('M-76 -184 Q-32 -165 84 -193 L84 -177 Q0 -153 -77 -168Z','#e94b3d',ink,4);
    oval(14,-173,15,15,paper,ink,3);oval(14,-173,8,8,'#eb4334');
    for(const pos of [-16,65]){
      oval(pos,-143,7,10,ink);oval(pos+2,-147,2.3,2.3,'white');oval(pos-4,-159,9,4,cream);
    }
    oval(-33,-126,13,6,'#ff9c79');oval(40,-132,11,7,ink);
    path('M21 -117 Q36 -105 41 -123 Q50 -111 58 -119 M29 -113 Q39 -88 49 -115','#ed6658',ink,3.5);
  });
  path('M-39 -69 Q-27 -40 23 -42 L16 -69 Q-9 -65 -16 -81','#3da59c',ink,5);
  oval(30,-55,19,16,cream,ink,4);oval(67,-88,18,15,cream,ink,4);
}
export function pierAndRod(game,targetLeft,targetTop){
  const sway=Math.sin(game.time*1.7),fight=game.mode==='fight',landing=game.mode==='landed';
  for(const pos of [62,332])box(pos,592,54,209,4,'#522f42',ink,5);
  path('M0 592 H375 L446 680 V714 H0','#803f3b',ink,6);
  for(let row=0;row<4;row++){
    const top=590+row*23,end=378+row*18;
    path(`M-4 ${top} H${end} l18 23 H-4`,row%2?'#c86a44':'#e18851',ink,4);
    box(0,top+3,end-3,4,2,'#ffb76a');oval(end-19,top+11,5,3,ink);
    for(let index=0;index<4;index++)oval(26+index*82,top+13,30,1.8,'#a9513d');
  }
  box(13,482,58,171,10,'#814345',ink,5);oval(42,482,29,9,'#f3a063',ink,5);
  for(let index=0;index<4;index++)box(7,500+index*9,69,11,5,'#ffc577',ink,3);
  oval(228,629,126,16,'#43233991');
  const bend=game.bend;
  const tipLeft=503+24*bend-game.backswing*264+sway*6+game.lean*30;
  const tipTop=185+21*bend+8*sway;
  const shaft=`M232 604 Q${366-bend*22} ${164-bend*53} ${tipLeft} ${tipTop}`;
  path(shaft,null,ink,12);path(shaft,null,'#ffae49',5);
  path('M224 606 L299 459',null,ink,19);
  for(let index=0;index<5;index++)path(`M${243+index*10} ${549-index*20} l19 10`,null,'#d6613d',6);
  oval(290,549,23,23,'#3e516a',ink,6);oval(290,549,13,13,gold,ink,4);
  const line=`M${tipLeft} ${tipTop} Q${(targetLeft+tipLeft)/2} ${(tipTop+targetTop)/2+(fight?60-bend*59:landing?9:79)} ${targetLeft} ${targetTop}`;
  path(line,null,ink,5.4);path(line,null,'#fffbd5',2.4);
  oval(tipLeft,tipTop,6,6,paper,ink,4);
  at(222,615,1.06,0,()=>shiba(game.time));
}
export function reeds(time){
  for(const side of [0,1]){
    pen.save();pen.translate((side?1280:0)+11*Math.sin(time*.38),800);pen.scale(side?-1:1,1);
    for(let index=0;index<33;index++){
      const left=index*5,high=(160-left)*(.6+Math.sin(index*43)*.4)*(side?2:1);
      const end=left+55*Math.sin(index*21+time*.06)+20;
      path(`M${left} 0 Q${left-14} ${-high*.68} ${end} ${-high} Q${left+12} ${-high*.62} ${left+24} 0`,['#17233c','#136061','#268784'][index%3]);
      if(index%7===1)oval(end,-high,6,25,'#b65b47',ink,3,.23);
    }
    pen.restore();
  }
}
