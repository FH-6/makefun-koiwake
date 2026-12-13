let context;
export function unlock(){
  context??=new AudioContext();
  if(context.state==='suspended') context.resume();
}
export function sound(game,event){
  if(!context||game.muted)return;
  const notes={cast:[840],plop:[320,160],bite:[760,1140],hook:[990],click:[290],lost:[300,220,146],catch:[523,659,784,1046,1318]};
  notes[event].forEach((pitch,index)=>{
    const wave=context.createOscillator(), volume=context.createGain();
    const start=context.currentTime+.095*index;
    const duration=event==='click'?.036:event==='catch'?.48:.21;
    wave.type=event==='cast'?'triangle':'sine';
    wave.frequency.setValueAtTime(pitch,start);
    if(['cast','plop','click'].includes(event))wave.frequency.exponentialRampToValueAtTime(70,start+duration);
    volume.gain.setValueAtTime(.001,start);
    volume.gain.linearRampToValueAtTime(.09,start+.009);
    volume.gain.exponentialRampToValueAtTime(.0001,start+duration);
    wave.connect(volume).connect(context.destination);
    wave.start(start);wave.stop(start+duration);
  });
}
