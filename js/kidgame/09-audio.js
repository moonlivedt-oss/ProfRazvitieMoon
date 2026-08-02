// ════════════════════════════════════════════════════
// SOUNDS & MUSIC
// ════════════════════════════════════════════════════
let audioCtx;
function getAudioCtx(){if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();return audioCtx;}
let sfxEnabled=true, sfxVol=0.7;
function playSound(type){
  if(!sfxEnabled)return;
  try{
    const ctx=getAudioCtx(),osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.connect(gain);gain.connect(ctx.destination);
    gain.gain.setValueAtTime(sfxVol*0.3,ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.4);
    if(type==='success'){osc.frequency.setValueAtTime(523,ctx.currentTime);osc.frequency.setValueAtTime(659,ctx.currentTime+0.1);osc.frequency.setValueAtTime(784,ctx.currentTime+0.2);}
    else if(type==='error'){osc.type='sawtooth';osc.frequency.setValueAtTime(220,ctx.currentTime);osc.frequency.setValueAtTime(180,ctx.currentTime+0.1);}
    else if(type==='delete'){osc.frequency.setValueAtTime(440,ctx.currentTime);osc.frequency.exponentialRampToValueAtTime(110,ctx.currentTime+0.3);}
    else if(type==='achievement'){osc.type='triangle';[523,659,784,1047].forEach((f,i)=>osc.frequency.setValueAtTime(f,ctx.currentTime+i*0.08));gain.gain.setValueAtTime(sfxVol*0.5,ctx.currentTime);}
    osc.start(ctx.currentTime);osc.stop(ctx.currentTime+0.5);
  }catch(e){}
}

let musicPlaying=false,musicGain,musicInterval;
const tracks=['Спокойная мелодия','Творческий поток','Звёздная ночь','Цифровой лес'];
let currentTrack=0;
function toggleMusic(){musicPlaying=!musicPlaying;document.getElementById('music-play-btn').textContent=musicPlaying?'⏸️':'▶️';if(musicPlaying)startMusic();else stopMusic();}
function startMusic(){try{const ctx=getAudioCtx();musicGain=ctx.createGain();musicGain.connect(ctx.destination);musicGain.gain.setValueAtTime(state.musicVol||0.2,ctx.currentTime);const scales=[[261,294,330,349,392,440,494,523],[220,247,262,294,330,370,392,440],[174,196,220,246,261,294,330,349],[196,220,247,261,294,330,370,392]];const scale=scales[currentTrack%scales.length];let beat=0;musicInterval=setInterval(()=>{if(!musicPlaying)return;const osc=ctx.createOscillator(),g=ctx.createGain();osc.connect(g);g.connect(musicGain);osc.type=['sine','triangle','sine','square'][currentTrack%4];const note=scale[Math.floor(Math.random()*scale.length)]*(Math.random()>0.7?2:1);osc.frequency.setValueAtTime(note,ctx.currentTime);const vol=0.08+Math.random()*0.05;g.gain.setValueAtTime(vol,ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.6);osc.start(ctx.currentTime);osc.stop(ctx.currentTime+0.7);beat++;},400+Math.random()*200);}catch(e){}}
function stopMusic(){clearInterval(musicInterval);}
function setMusicVol(v){state.musicVol=v/100;if(musicGain)musicGain.gain.setValueAtTime(state.musicVol*0.5,getAudioCtx().currentTime);}
function prevTrack(){currentTrack=(currentTrack-1+tracks.length)%tracks.length;document.getElementById('music-track-name').textContent=tracks[currentTrack];if(musicPlaying){stopMusic();startMusic();}}
function nextTrack(){currentTrack=(currentTrack+1)%tracks.length;document.getElementById('music-track-name').textContent=tracks[currentTrack];if(musicPlaying){stopMusic();startMusic();}}
document.getElementById('music-track-name').textContent=tracks[0];

