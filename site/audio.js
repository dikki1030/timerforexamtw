window.createExamAudio = function createExamAudio({$,clock,read,write,notify}){
  const defaultReminders=()=>[
{id:'r60',enabled:true,mode:'remaining',min:60,en:'You have only one hour left.',zh:'您還有最後一小時。'},
{id:'r30',enabled:true,mode:'remaining',min:30,en:'You have thirty minutes left.',zh:'您還有三十分鐘。'},
{id:'r15',enabled:true,mode:'remaining',min:15,en:'You have fifteen minutes left.',zh:'您還有十五分鐘。'},
{id:'r5',enabled:true,mode:'remaining',min:5,en:'You have five minutes left. Please check your answers.',zh:'您還有五分鐘，請檢查答案。'},
{id:'r1',enabled:true,mode:'remaining',min:1,en:'This is your last minute.',zh:'這是最後一分鐘。'},
{id:'r0',enabled:true,mode:'remaining',min:0,en:'Time is up. Please put your pens down. Thank you.',zh:'時間到，請放下筆。謝謝大家。'}];
  const saved=read('examRemindersV1',null);
  let cues=Array.isArray(saved)&&saved.every(c=>c&&Number.isFinite(c.min)&&typeof c.en==='string'&&typeof c.zh==='string')?saved:defaultReminders();
  const music=read('examMusicV1',{});
  $('musicEnabled').checked=music.enabled!==false;
  $('musicStyle').value=music.style==='suspense'?'suspense':'gentle';
  $('musicUrgency').value=[0,10,15].includes(music.urgency)?music.urgency:15;
  $('musicVolume').value=music.volume??30;
  function saveMusic(){
    write('examMusicV1',{enabled:$('musicEnabled').checked,style:$('musicStyle').value,urgency:+$('musicUrgency').value,volume:+$('musicVolume').value});
    stopMusic();
    sync();
  }
  for(const id of ['musicEnabled','musicStyle','musicUrgency','musicVolume'])$(id).onchange=saveMusic;
  const speech=window.speechSynthesis;
  function listVoices(){
    const list=$('speaker'),old=list.value;
    list.replaceChildren(new Option('Device default',''));
    for(const v of speech?.getVoices()||[]){
      if(/^(en|zh)/i.test(v.lang))list.add(new Option(v.name+' · '+v.lang,v.voiceURI));
    }
    list.value=[...list.options].some(o=>o.value===old)?old:'';
  }
  listVoices();
  speech?.addEventListener('voiceschanged',listVoices);
  function say(cue){
    if(!speech){notify('Spoken reminders are unavailable in this browser.');return}
    speech.cancel();
    const choice=$('lang').value;
    for(const lang of choice==='both'?['en-US','zh-TW']:[choice]){
      const words=lang==='zh-TW'?cue.zh:cue.en;
      if(!words.trim())continue;
      const msg=new SpeechSynthesisUtterance(words);
      msg.lang=lang;
      const voice=speech.getVoices().find(v=>v.voiceURI===$('speaker').value&&v.lang.startsWith(lang.slice(0,2)));
      if(voice)msg.voice=voice;
      msg.volume=+$('volume').value/100;
      msg.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))$('soundStatus').textContent='Voice unavailable. Check your device language settings.'};
      speech.speak(msg);
    }
  }
  $('voice').onchange=()=>{if(!$('voice').checked)speech?.cancel()};
  $('testVoice').onclick=()=>say({en:'This is a test announcement.',zh:'這是語音測試。'});
  function summarize(){
    $('reminderSummary').textContent='Reminders · '+cues.filter(c=>c.enabled).length+' enabled';
  }
  function save(){write('examRemindersV1',cues);summarize()}
  function editor(){
    const list=$('reminders');
    list.replaceChildren();
    for(const c of cues){
      const row=document.createElement('section');
      row.className='cue';
      row.innerHTML=`<div class="row">
        <input aria-label="Enable reminder" type="checkbox">
        <input aria-label="Minutes" type="number" min="0" max="5999">
        <select aria-label="When to announce"><option value="remaining">min left</option><option value="elapsed">min elapsed</option></select>
      </div>
      <input aria-label="English message" placeholder="English">
      <input aria-label="Mandarin message" placeholder="繁體中文">
      <div class="row"><button>Test</button><button>Remove</button></div>`;
      const [enabled,min,mode,en,zh,test,remove]=row.querySelectorAll('input,select,button');
      enabled.checked=c.enabled; min.value=c.min; mode.value=c.mode; en.value=c.en; zh.value=c.zh;
      row.oninput=()=>{
        c.enabled=enabled.checked;
        c.mode=mode.value;
        if(min.value&&min.validity.valid)c.min=+min.value;
        c.en=en.value;c.zh=zh.value;
        save();
      };
      min.onchange=()=>min.value=c.min;
      test.onclick=()=>say(c);
      remove.onclick=()=>{cues.splice(cues.indexOf(c),1);save();editor()};
      list.append(row);
    }
    summarize();
  }
  summarize();
  $('reminderSummary').parentElement.ontoggle=e=>{if(e.target.open)editor()};
  $('newCue').onclick=()=>{
    cues.push({id:'cue'+Date.now(),min:10,mode:'remaining',enabled:true,en:'You have ten minutes left.',zh:'還有十分鐘。'});
    save();editor();
    $('reminders').lastChild.querySelector('input[type=number]').focus();
  };
  $('restore').onclick=()=>{if(confirm('Replace all reminders with defaults?')){cues=defaultReminders();save();editor()}};
  let ctx,beat=0,pulse,previewEnd=0;
  const nodes=new Set();
  function unlock(){
    if(!window.AudioContext)return;
    ctx??=new AudioContext();
    if(ctx.state==='suspended')ctx.resume().catch(()=>notify('Click Test music to enable sound.'));
  }
  function tone(hz,duration,level,delay=0){
    if(!ctx||!level)return;
    const osc=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime+delay;
    osc.frequency.value=hz;
    gain.gain.setValueAtTime(0,at);
    gain.gain.linearRampToValueAtTime(level,at+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
    osc.connect(gain).connect(ctx.destination);
    osc.onended=()=>{nodes.delete(osc);osc.disconnect();gain.disconnect()};
    nodes.add(osc);
    osc.start(at);osc.stop(at+duration+.01);
  }
  function stopMusic(){
    clearTimeout(pulse);
    pulse=null;beat=0;previewEnd=0;
    for(const n of nodes)n.stop();
    nodes.clear();
    $('testMusic').textContent='Test music';
  }
  function sync(){
    const left=(previewEnd?(previewEnd-Date.now())*3:clock.running?clock.deadline-Date.now():0)/1000;
    if(!ctx||left<=0||left>60||(!previewEnd&&!$('musicEnabled').checked)){
      if(pulse||previewEnd)stopMusic();
      return;
    }
    if(pulse)return;
    const urgent=left<=+$('musicUrgency').value;
    const bpm=urgent?(left<=5?144:108):left<=30?60:48;
    const notes=$('musicStyle').value==='gentle'?[262,330,392,330,294,349,440,349]:[220,262,294,330,220,262,349,330];
    const volume=+$('musicVolume').value/100*(speech?.speaking?0.3:1);
    tone(notes[beat%8],urgent?0.22:0.75,volume*0.11);
    tone(beat%2?1100:880,.055,volume*(urgent ? .12 : .065));
    if(urgent)tone(notes[beat%8]*2,.17,volume*.053,.09);
    beat++;
    pulse=setTimeout(()=>{pulse=null;sync()},Math.min(60000/bpm,left*(previewEnd?1000/3:1000)));
  }
  $('testMusic').onclick=()=>{
    if(previewEnd){stopMusic();return}
    if(clock.running){$('soundStatus').textContent='Pause before testing music.';return}
    unlock();
    previewEnd=Date.now()+20000;
    $('testMusic').textContent='Stop test';
    sync();
  };
  function stop(){stopMusic();speech?.cancel()}
  function process(step){
    if(!step||clock.state==='paused')return;
    if(!step.after)stopMusic();
    if($('voice').checked){
      const due=ExamClock.crossed(step,cues);
      if(due.length)say(due.find(c=>c.mode==='remaining'&&c.min===0)||due.at(-1));
    }
    if(!step.after&&$('chime').checked){tone(660,.38,.1);tone(880,.65,.1,.42)}
    if(step.after)sync();
  }
  return {unlock,process,stop,sync};
};