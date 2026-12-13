export const pen=document.querySelector('canvas').getContext('2d');
export const ink='#201d37',paper='#fff4da',gold='#ffcd55',mint='#63ebcc';
export function gradient(top,bottom,...colors){
  const paint=pen.createLinearGradient(0,top,0,bottom);
  colors.forEach((color,index)=>paint.addColorStop(index/(colors.length-1),color));
  return paint;
}
export function draw(shape,fill,edge,width=2){
  if(fill){pen.fillStyle=fill;pen.fill(shape);}
  if(edge){pen.strokeStyle=edge;pen.lineWidth=width;pen.stroke(shape);}
}
export function path(data,...style){draw(new Path2D(data),...style);}
export function oval(left,top,wide,tall,fill,edge,width,angle=0){
  const shape=new Path2D();shape.ellipse(left,top,wide,tall,angle,0,Math.PI*2);draw(shape,fill,edge,width);
}
export function box(left,top,wide,tall,radius,...style){
  const shape=new Path2D();shape.roundRect(left,top,wide,tall,radius);draw(shape,...style);
}
export function at(left,top,scale,angle,paint){
  pen.save();pen.translate(left,top);pen.rotate(angle);pen.scale(scale,scale);paint();pen.restore();
}
export function label(text,left,top,size,color=paper,align='center',weight=800){
  pen.textAlign=align;pen.textBaseline='middle';pen.fillStyle=color;
  pen.font=`${weight} ${size}px Arial, sans-serif`;pen.fillText(text,left,top);
}
export function star(left,top,size,color=paper){
  at(left,top,size,0,()=>path('M0 -1 Q.1 -.1 .67 0 Q.1 .1 0 1 Q-.1 .1 -.67 0 Q-.1 -.1 0 -1',color));
}
