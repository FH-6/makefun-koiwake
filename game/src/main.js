import {createGame,seeded,tick} from './fishing.js';
import {listen} from './input.js';
import {action} from './action.js';
import {hud} from './hud.js';
import {panels} from './panels.js';
import {pen} from './brush.js';
import {stage} from './photographs.js';

const params=new URLSearchParams(location.search);
const shot=params.get('shot');
const frozen=['cover','fight','log','shop'].includes(shot);
const game=createGame(seeded(Number(params.get('seed')??Date.now())));
const canvas=pen.canvas;
if(frozen)stage(game,shot);else listen(game,canvas);
function render(){
  action(game);hud(game);panels(game);
}
function resize(){
  const scale=Math.min(innerWidth/1280,innerHeight/800);
  const density=Math.max(1,scale*devicePixelRatio);
  canvas.width=Math.round(1280*density);canvas.height=Math.round(800*density);
  canvas.style.width=1280*scale+'px';canvas.style.height=800*scale+'px';
  canvas.style.margin=`${Math.max(0,(innerHeight-800*scale-(innerHeight>=innerWidth?205:0))/2)}px auto 0`;
  pen.scale(canvas.width/1280,canvas.height/800);
  pen.lineJoin='round';pen.lineCap='round';render();
}
let previous=0;
function animate(now){
  if(!document.hidden){
    tick(game,previous?Math.min(.06,(now-previous)/1000):0);
    previous=now;render();
  }
  requestAnimationFrame(animate);
}
document.addEventListener('visibilitychange',()=>{previous=0;});
window.addEventListener('resize',resize);resize();
if(!frozen)requestAnimationFrame(animate);
