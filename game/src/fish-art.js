import {pen,path,oval,at,gradient,ink,paper,star,gold} from './brush.js';

export function paintFish(fish,left,top,scale,tilt=0,beat=0){
  at(left,top,scale,tilt,()=>{
    const {id,shape,body,mark}=fish;
    pen.scale(1,shape);
    const fin=gradient(-50,60,body,mark,mark,'#ffcc83');
    at(76,0,1,beat,()=>{
      path('M-12 -11 Q11 -13 24 -34 Q42 -60 77 -58 Q64 -45 64 -32 Q64 -10 41 1 Q68 5 72 29 Q76 49 95 57 Q44 64 24 36 Q7 14 -12 14Z',fin,ink,4);
      path('M8 -5 Q38 -7 62 -46 M22 -6 Q53 -15 58 -30 M9 6 Q41 8 67 47 M28 8 Q53 12 63 33',null,'#fff4bf91',2);
    });
    path(id===10?'M-61 -33 Q-99 -164 64 -49 L44 -8Z':'M-58 -30 Q-42 -86 -1 -76 L-6 -67 Q24 -72 50 -29 L36 -18Z',fin,ink,4);
    path('M-25 26 Q-16 71 26 66 L25 58 L39 60 L25 26 M32 24 Q50 59 76 41 L61 12',fin,ink,3);
    const silhouette='M-119 -7 C-103 -42 -49 -60 -1 -46 C41 -36 44 -14 83 -13 L83 13 C53 10 17 50 -43 47 Q-96 44 -115 10 L-109 4Z';
    path(silhouette,gradient(-48,48,body,body,'#fffae0'));
    pen.save();pen.clip(new Path2D(silhouette));
    if(id===3||id===11){
      path('M-114 -34 Q-51 -72 -54 -26 T-100 -2 Q-113 14 -114 -34 M-38 -52 Q-60 -17 -32 -8 Q-27 20 -7 14 Q10 34 28 11 Q40 -8 14 -15 Q26 -53 -38 -52 M44 -26 Q26 -2 52 4 Q53 28 82 13 L86 -14Z',mark);
      path('M-34 -40 Q-46 -12 -14 -11 Q-2 4 18 -4 L7 -41', '#ff7632');
    }else{
      for(let index=0;index<7;index++){
        const pos=index*21-57;
        oval(pos,-19+Math.cos(index*2)*8,8,id%2?36:11,mark,null,0,-.28);
        oval(pos-6,9+Math.sin(index)*7,4,4,mark);
      }
    }
    path('M-123 -4 Q-85 62 87 1 V69 H-120Z','#5c315b36');
    for(let row=-2;row<3;row++)for(let column=0;column<6;column++){
      const pos=column*18-44+(row%2)*8,level=row*12;
      path(`M${pos} ${level} q9 6 0 12`,null,'#ffffff7a',1.6);
    }
    path('M-94 -25 Q-62 -51 -12 -40',null,'#fffdecad',5);pen.restore();
    path(silhouette,null,ink,4);
    path('M-62 -8 Q-52 13 -70 28',null,ink,2.7);
    path(id===8?'M-49 9 Q-7 103 60 91 L20 12Z':'M-51 12 Q-23 -1 10 35 L-3 36 L5 44 Q-35 56 -51 12Z',fin,ink,3);
    path('M-39 15 L-5 32 M-38 20 L-12 38',null,'#ffe6a8',2);
    oval(-85,-9,12,13,paper,ink,3);oval(-87,-8,8,10,ink);oval(-89,-12,3,3,'white');
    oval(-85,11,9,4,'#ff8671');
    path('M-118 -5 Q-105 -4 -103 3 L-113 9Z','#e45643',ink,2.5);
    if([3,4,11].includes(id))path('M-108 6 Q-127 17 -115 28 T-135 48 M-106 9 Q-107 34 -84 38',null,id===4?ink:'#ffae41',3);
    if(id===11)path('M-98 -36 L-109 -62 L-88 -52 L-84 -76 L-66 -56 L-50 -72 L-55 -44Z',gold,ink,3);
    if(fish.tier>1)star(-29,-29,8);
  });
}
