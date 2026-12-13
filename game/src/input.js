import {targets} from './hud.js';
import {press,release} from './fishing.js';
import {trade} from './market.js';
import {unlock} from './audio.js';

export function listen(game,canvas){
  const keys={Space:'action',KeyA:'left',KeyD:'right',ArrowLeft:'left',ArrowRight:'right',KeyL:'log',KeyB:'shop',KeyM:'mute',Escape:'close',Digit1:'1',Digit2:'2',Digit3:'3'};
  function down(command){
    unlock();
    const free=['ready','landed','lost'].includes(game.mode);
    if(command==='mute')game.muted=!game.muted;
    if(command==='close')game.panel=null;
    if(free&&['log','shop'].includes(command))game.panel=game.panel===command?null:command;
    if(game.panel==='shop'){
      if(command==='sell')trade(game,-1);
      if(command.startsWith('buy'))trade(game,Number(command.slice(-1)));
    }
    if(game.panel==='log'){
      if(['page','left','right'].includes(command)){game.page=1-game.page;game.selected=null;}
      if(command.startsWith('fish'))game.selected=Number(command.slice(4));
    }
    if(game.panel)return;
    if(command==='action')press(game);
    if(command==='left'||command==='right'){
      const direction=command==='left'?-1:1;
      if(game.mode==='fight')game.lean=direction;
      if(free)game.spot=(game.spot+direction+3)%3;
    }
    if(free&&command==='bait')game.bait=(game.bait+1)%3;
    if(free&&['1','2','3'].includes(command))game.bait=Number(command)-1;
  }
  function up(command){
    if(command==='action')release(game);
    if(command==='left'||command==='right')game.lean=0;
  }
  window.addEventListener('keydown',event=>{
    if(keys[event.code]){event.preventDefault();if(!event.repeat)down(keys[event.code]);}
  });
  window.addEventListener('keyup',event=>up(keys[event.code]));
  const touches=new Map();
  for(const control of document.querySelectorAll('button')){
    control.addEventListener('pointerdown',event=>{
      event.preventDefault();control.setPointerCapture(event.pointerId);
      const command=control.dataset.command;
      touches.set(event.pointerId,command);down(command);
    });
    control.addEventListener('pointerup',lift);control.addEventListener('pointercancel',lift);
  }
  canvas.addEventListener('pointerdown',event=>{
    canvas.setPointerCapture(event.pointerId);
    const rect=canvas.getBoundingClientRect();
    const left=(event.clientX-rect.left)*1280/rect.width,top=(event.clientY-rect.top)*800/rect.height;
    const target=targets.find(item=>left>=item.left&&left<=item.left+item.width&&top>=item.top&&top<=item.top+item.height);
    const command=target?.command??(game.panel?'none':'action');
    touches.set(event.pointerId,command);down(command);
  });
  function lift(event){up(touches.get(event.pointerId));touches.delete(event.pointerId);}
  canvas.addEventListener('pointerup',lift);canvas.addEventListener('pointercancel',lift);
  window.addEventListener('blur',()=>{game.lean=0;release(game);touches.clear();});
}
