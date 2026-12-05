export class AudioManager {
  tone(freq,duration=.09,type='sine'){
    try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C(),o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.05,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+duration);o.onended=()=>c.close();}catch(e){}
  }
  collect(){this.tone(740,.12);setTimeout(()=>this.tone(980,.12),90);}
  win(){this.tone(660,.2);setTimeout(()=>this.tone(880,.25),150);}
  fail(){this.tone(150,.35,'sawtooth');}
}
