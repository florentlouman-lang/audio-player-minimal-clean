let player=null, audioBuffer=null, isPlaying=false, offset=0, speed=1, pitch=0;
const fileInput=document.getElementById("fileInput");
const playBtn=document.getElementById("playBtn");
const pauseBtn=document.getElementById("pauseBtn");
const stopBtn=document.getElementById("stopBtn");
const speedSlider=document.getElementById("speedSlider");
const pitchSlider=document.getElementById("pitchSlider");

fileInput.addEventListener("change", async(e)=>{
  const file=e.target.files[0];
  if(!file) return;
  const arrayBuf=await file.arrayBuffer();
  const ctx=Tone.getContext().rawContext;
  audioBuffer=await ctx.decodeAudioData(arrayBuf);

  if(player) player.dispose();

  player=new Tone.GrainPlayer({
    url: audioBuffer,
    loop:false,
    grainSize:0.1,
    overlap:0.05,
    playbackRate:1,
    detune:0
  }).toDestination();

  playBtn.disabled=false;
  pauseBtn.disabled=false;
  stopBtn.disabled=false;
  offset=0;
});

playBtn.addEventListener("click", async()=>{
  if(!player||isPlaying) return;
  await Tone.start();
  player.playbackRate=speed;
  player.detune=pitch*100;
  player.start("+0", offset);
  isPlaying=true;
  start=Tone.now();
});

pauseBtn.addEventListener("click", ()=>{
  if(!isPlaying||!player) return;
  const elapsed=(Tone.now()-start)*speed;
  offset+=elapsed;
  player.stop();
  isPlaying=false;
});

stopBtn.addEventListener("click", ()=>{
  if(!player) return;
  player.stop();
  offset=0;
  isPlaying=false;
});

speedSlider.addEventListener("input", ()=>{
  speed=parseFloat(speedSlider.value);
  if(player) player.playbackRate=speed;
});

pitchSlider.addEventListener("input", ()=>{
  pitch=parseInt(pitchSlider.value);
  if(player) player.detune=pitch*100;
});
