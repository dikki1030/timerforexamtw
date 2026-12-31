(function init(){
  'use strict';
  const $=id=>document.getElementById(id);
  const all=selector=>Array.from(document.querySelectorAll(selector));
  const body=document.body,stage=$('stage'),face=$('clock'),drawer=$('drawer');
  const small=matchMedia('(max-width:900px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const raw=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}};
  const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
  const read=(k,d)=>{try{return JSON.parse(raw(k,''))??d}catch{return d}};
  const write=(k,v)=>save(k,JSON.stringify(v));
  const clock=new ExamClock();
  const sessionKey='examCurrentSession';
  try{clock.restore(JSON.parse(sessionStorage.getItem(sessionKey)))}catch{}
  function checkpoint(){
    try{
      if(clock.running||clock.state==='paused')sessionStorage.setItem(sessionKey,JSON.stringify(clock));
      else sessionStorage.removeItem(sessionKey);
    }catch{}
  }
  let toast,wakeLock,quietTimer;
  function notify(message){
    clearTimeout(toast);
    $('notice').textContent=message;
    const controls=$('controls').getBoundingClientRect();
    $('notice').style.bottom=(innerHeight-controls.top+10)+'px';
    toast=setTimeout(()=>$('notice').textContent='',2800);
  }
  const gallery=createGallery({$,read,write,notify});
  const audio=createExamAudio({$,read,write,notify,clock});
  const bear=TimerBear(stage,face);
  const sky=TimerSky();
  const fields=['hours','minutes','seconds'].map($);
  const digits=all('.unit strong');
  const lap=document.querySelector('.lap rect');
  const pad=n=>String(n).padStart(2,'0');
  const parts=ms=>{
    const n=Math.ceil(ms/1000);
    return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(pad);
  };
  const timeLabel=ms=>parts(ms).join(':');
  const endTime=new Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
  const prefs=read('examJourneyMotionV1',{});
  const options=read('timerSettings2',{});
  for(const id of ['title','lang','volume','voice','chime','rotate']){
    const el=$(id),prop=el.type==='checkbox'?'checked':'value';
    if(options[id]!==undefined)el[prop]=options[id];
    el.addEventListener('change',()=>{options[id]=el[prop];write('timerSettings2',options)});
  }
  function name(){$('examLabel').textContent=$('title').value.trim()||'Exam'}
  $('title').oninput=name;
  name();
  const dark=()=>!body.classList.contains('day');
  function theme(day){
    body.classList.toggle('day',day);
    $('light').ariaLabel=day?'Switch to night':'Switch to daylight';
    $('light').title=$('light').ariaLabel;
    document.querySelector('meta[name=theme-color]').content=day?'#fffbf2':'#101c30';
  }
  theme(raw('studioSky','night')==='day');
  $('light').onclick=()=>{theme(dark());save('studioSky',dark()?'night':'day')};
  $('journeyCalm').checked=prefs.calm!==false;
  $('celebrate').checked=prefs.celebrate!==false;
  $('projectorArt').checked=!!prefs.projector;
  $('bear').checked=raw('examBearWalk','on')!=='off';
  $('motion').checked=raw('examDecorativeMotionV1','on')!=='off';
  $('roll').checked=raw('examRoll','on')!=='off';
  $('art').value=raw('clockArt1','line');
  const motion=()=>!reduced.matches&&$('motion').checked;
  function visuals(){
    body.classList.toggle('motion-off',!motion());
    $('tide').hidden=$('art').value==='original';
    $('whale').hidden=$('art').value!=='line';
    bear.setVisible($('bear').checked);
    sky.refresh();
    layout();animate();
  }
  for(const id of ['journeyCalm','celebrate','projectorArt','motion','bear','roll','art']){
    $(id).addEventListener('change',()=>{
      write('examJourneyMotionV1',{...prefs,calm:$('journeyCalm').checked,celebrate:$('celebrate').checked,projector:$('projectorArt').checked});
      for(const [k,v] of [['bear','examBearWalk'],['motion','examDecorativeMotionV1'],['roll','examRoll']])save(v,$(k).checked?'on':'off');
      save('clockArt1',$('art').value);
      visuals();
    });
  }
  reduced.addEventListener('change',visuals);
  function finish(){
    if($('extend').open)$('extend').close();
    if($('confirm').open)$('confirm').close();
    if(!motion()||!$('celebrate').checked||document.hidden||(body.classList.contains('project')&&!$('projectorArt').checked))return;
    for(let i=0;i<38;i++){
      const piece=document.createElement('i');
      piece.className='paper';
      piece.style.left=(i*31%100)+'%';
      piece.style.background=['#ffd290','#49ccbb','#ee8f87'][i%3];
      body.append(piece);
      piece.animate([{transform:'translateY(-40px)'},{transform:`translate(${i%2?'-':''}12vw,108vh) rotate(${360+i*31}deg)`}],{duration:1800+Math.random()*1200,delay:Math.random()*400}).onfinish=()=>piece.remove();
    }
  }
  const position=read('horizonMotion',{});
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  let x=position.x??.5,y=position.y??.5,dx=1,dy=.75,rangeX=0,rangeY=0,drag;
  $('size').value=raw('examClockSizeV1','45');
  $('move').value=position.mode||'center';
  $('speed').value=position.speed||12;
  function remember(){write('horizonMotion',{mode:$('move').value,x,y,speed:+$('speed').value})}
  function place(){
    face.style.left=`calc(50% + ${(x-.5)*rangeX}px)`;
    face.style.top=`calc(50% + ${(y-.5)*rangeY}px)`;
  }
  function layout(){
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    const size=+$('size').value;
    const width=Math.min(Math.max(Math.min(392,w*.85),w*size/100),w*.88,h*1.55);
    face.style.width=Math.round(width)+'px';
    const clearance=$('bear').checked?Math.min(80,width*.126,w*.056,h*.15):5;
    rangeX=Math.max(0,w-face.offsetWidth-2*clearance);
    rangeY=Math.max(0,h-face.offsetHeight-2*clearance);
    face.style.setProperty('--fit',Math.min(1,h/(face.offsetHeight+2*clearance)));
    $('speedRow').hidden=$('move').value!=='float';
    if($('move').value==='center')x=y=.5;
    place();
    bear.measure();
  }
  $('move').onchange=()=>{layout();remember();animate()};
  $('speed').onchange=remember;
  $('size').oninput=()=>{layout();save('examClockSizeV1',$('size').value)};
  function shift(mx,my){
    $('move').value='drag';
    $('speedRow').hidden=true;
    if(rangeX)x=clamp(x+mx/rangeX,0,1);
    if(rangeY)y=clamp(y+my/rangeY,0,1);
    place();
  }
  face.onpointerdown=e=>{
    if(e.target.closest('button')||e.button!==0)return;
    face.setPointerCapture(e.pointerId);
    drag=[e.clientX,e.clientY];
  };
  face.onpointermove=e=>{
    if(!drag)return;
    shift(e.clientX-drag[0],e.clientY-drag[1]);drag=[e.clientX,e.clientY];
  };
  face.onlostpointercapture=()=>{drag=null;remember()};
  face.onkeydown=e=>{
    const delta={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];
    if(delta){e.preventDefault();shift(...delta);remember()}
  };
  let frame,lastFrame;
  function animate(){
    cancelAnimationFrame(frame);
    if(document.hidden||!motion()||!clock.running)return;
    if(!$('bear').checked&&$('move').value!=='float')return;
    lastFrame=performance.now();
    function draw(now){
      if(!clock.running||document.hidden)return;
      frame=requestAnimationFrame(draw);
      if(now-lastFrame<32)return;
      const dt=Math.min(100,now-lastFrame)/1000;
      lastFrame=now;
      const elapsed=clock.total-Math.max(0,clock.deadline-Date.now());
      if($('bear').checked)bear.walk(elapsed/1000%60);
      if($('move').value!=='float'||drag||!drawer.hidden||(!rangeX&&!rangeY))return;
      const d=dt*Number($('speed').value);
      if(rangeX)x=clamp(x+d*dx/rangeX,0,1);
      if(rangeY)y=clamp(y+d*dy/rangeY,0,1);
      if(x===0||x===1)dx=x===0?1:-1;
      if(y===0||y===1)dy=y===0 ? .75 : -.75;
      place();
    }
    frame=requestAnimationFrame(draw);
  }
  function controls(){
    const compact=small.matches&&!drawer.hidden;
    if(compact)$('mobileControls').append($('controls'));
    else if($('controls').parentElement!==$('desk'))stage.after($('controls'));
    $('desk').inert=compact;
    layout();
  }
  small.addEventListener('change',controls);
  new ResizeObserver(layout).observe(stage);
  function close(){
    drawer.hidden=true;
    body.classList.remove('editing');
    controls();
    all('[data-tab]').forEach(b=>b.setAttribute('aria-pressed','false'));
  }
  function openTab(index){
    drawer.hidden=false;body.classList.add('editing');
    all('.pane').forEach((p,i)=>p.hidden=i!==index);
    all('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tab===index));
    $('heading').textContent=['Duration','Scenery','Audio'][index];
    document.querySelector('.scroll').scrollTop=0;
    controls();
  }
  for(const b of all('[data-tab]'))b.onclick=()=>openTab(+b.dataset.tab);
  $('close').onclick=close;
  for(const b of all('[data-close]'))b.onclick=()=>b.closest('dialog').close();
  function wake(){
    if(!body.classList.contains('project')&&!body.classList.contains('quiet'))return;
    clearTimeout(quietTimer);
    body.classList.remove('quiet');
    if(clock.running&&body.classList.contains('project')&&!document.querySelector('dialog[open]')){
      quietTimer=setTimeout(()=>body.classList.add('quiet'),3500);
    }
  }
  for(const dialog of all('dialog'))dialog.addEventListener('close',wake);
  for(const ev of ['pointermove','pointerdown','keydown'])document.addEventListener(ev,wake,{passive:true});
  function project(on){
    close();
    body.classList.toggle('project',on);
    $('present').lastElementChild.textContent=on?'Exit projector':'Projector mode';
    $('present').ariaLabel=$('present').lastElementChild.textContent;
    wake();layout();
  }
  $('present').onclick=()=>{
    const on=!body.classList.contains('project');
    project(on);
    if(on)document.documentElement.requestFullscreen?.().catch(()=>{});
    else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    $('present').blur();
  };
  document.addEventListener('fullscreenchange',()=>project(!!document.fullscreenElement));
  document.addEventListener('keydown',e=>{
    if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||document.querySelector('dialog[open]'))return;
    if(e.key==='Escape'){
      if(!drawer.hidden)close();
      else if(body.classList.contains('project'))project(false);
      return;
    }
    if(e.target.closest('input,select,textarea,button,summary,a'))return;
    if(e.code==='Space'){e.preventDefault();toggle()}
    if(e.key.toLowerCase()==='f')$('present').click();
  });
  async function lock(){
    if(!clock.running||document.hidden){wakeLock?.release();wakeLock=null;return}
    if(wakeLock&&!wakeLock.released)return;
    try{
      const held=await navigator.wakeLock?.request('screen');
      if(!clock.running||document.hidden)held?.release();
      else wakeLock=held;
    }catch{}
  }
  let timeout,lastState;
  function render(){
    const values=parts(clock.left);
    digits.forEach((d,i)=>{
      if(d.textContent===values[i])return;
      d.textContent=values[i];
      if($('roll').checked&&motion()&&clock.running)d.animate([{transform:'translateY(-8%)',opacity:.7},{transform:'none',opacity:1}],{duration:170});
    });
    $('time').ariaLabel=values.join(':')+' remaining';
    const fraction=clock.total?clock.left/clock.total:0;
    $('progress').style.width=(fraction*100)+'%';
    $('tide').style.height=fraction*100+'%';
    lap.style.strokeDashoffset=String((60-Math.ceil(clock.left/1000)%60)%60);
    const added=(clock.total-clock.base)/60000;
    $('added').hidden=!added;
    $('added').textContent='+'+added+' min';
    $('elapsed').textContent=Math.floor(clock.elapsed/60000)+' min elapsed';
    $('end').textContent=clock.running?'Ends '+endTime.format(clock.deadline):
      clock.state==='paused'?'Total '+timeLabel(clock.total):clock.state==='done'?'Time is up':clock.total%60000?'Ready to start':clock.total/60000+' min total';
    $('durationHint').textContent=clock.state==='ready'?(clock.base?'Duration '+timeLabel(clock.base):'Enter a duration to start.'):
      'Remaining '+timeLabel(clock.left)+' · Total '+timeLabel(clock.total);
    $('start').disabled=!clock.base;
    all('[data-min]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.min*60000===clock.base));
    if(clock.state!==lastState){
      lastState=clock.state;
      body.dataset.examState=clock.state;
      $('start').textContent=({ready:'Start exam',running:'Pause',paused:'Resume',done:'Start again'})[clock.state];
      $('status').textContent=({ready:'Ready',running:'In progress',paused:'Paused',done:'Finished'})[clock.state];
      $('duration').disabled=clock.state!=='ready';
      $('addTime').hidden=!clock.running&&clock.state!=='paused';
      sky.refresh();
      wake();lock();animate();layout();
      if(clock.state==='done')finish();
    }
    if(!clock.running)bear.walk(clock.state==='done'?60:clock.elapsed/1000%60);
  }
  function update(step){
    clearTimeout(timeout);
    audio.process(step);
    if(step&&clock.running)gallery.tick(clock.elapsed);
    render();
    checkpoint();
    if(clock.running){
      const ms=clock.deadline-Date.now();
      timeout=setTimeout(tick,ms<=0?5:(ms%1000||1000)+2);
    }
  }
  function tick(){update(clock.advance(Date.now()))}
  function toggle(){
    if(clock.running){
      const step=clock.pause(Date.now());
      if(clock.state==='paused')audio.stop();
      update(step);
      return;
    }
    if(clock.state==='done')reset();
    if(!clock.left||$('start').disabled||fields.some(f=>!f.validity.valid))return;
    audio.stop();audio.unlock();
    if(!drawer.hidden)close();
    clock.start(Date.now());
    update();audio.sync();
  }
  $('start').onclick=e=>{toggle();if(e.detail)$('start').blur()};
  function reset(){
    clearTimeout(toast);$('notice').textContent='';
    audio.stop();clock.reset();gallery.plan(0);fill();update();
  }
  $('reset').onclick=()=>{
    if(!clock.running&&clock.state!=='paused'){reset();return}
    $('confirmText').textContent='Discard this session and return to '+timeLabel(clock.base)+'? '+(clock.running?'The countdown continues until you confirm.':'Your timer is paused.');
    $('confirm').showModal();
  };
  $('confirmReset').onclick=()=>{$('confirm').close();reset()};
  $('addTime').onclick=()=>{
    const max=Math.floor((359999000-clock.total)/60000);
    $('extensionNote').textContent=max<1?'Maximum duration reached.':clock.running?'The countdown keeps running.':'The clock will stay paused.';
    $('extra').value='';$('extra').max=max;
    for(const b of all('[data-add]'))b.disabled=+b.dataset.add>max;
    $('extend').showModal();
  };
  function extend(min){
    const step=clock.advance(Date.now());
    if(!clock.extend(min)){update(step);return}
    audio.stop();
    $('extend').close();
    update();
    audio.sync();
    notify('Added '+min+' min · '+timeLabel(clock.left)+' left');
  }
  for(const b of all('[data-add]'))b.onclick=()=>extend(+b.dataset.add);
  $('extensionForm').onsubmit=e=>{e.preventDefault();extend(+$('extra').value)};
  function fill(){parts(clock.base).forEach((v,i)=>fields[i].value=v)}
  for(const el of fields){
    el.oninput=()=>{
      if(clock.state!=='ready')return;
      if(fields.some(f=>!f.validity.valid)){
        $('start').disabled=true;
        $('durationHint').textContent='Use 0–99 hours and 0–59 minutes or seconds.';
        return;
      }
      clock.configure((+fields[0].value*3600+ +fields[1].value*60+ +fields[2].value)*1000);
      render();
    };
    el.onblur=()=>{if(el.validity.valid)el.value=pad(+el.value)};
  }
  for(const b of all('[data-min]'))b.onclick=()=>{
    clock.configure(+b.dataset.min*60000);
    fill();render();
    if(motion())fields.forEach(f=>f.animate([{transform:'translateY(-4px)'},{transform:'none'}],{duration:220}));
  };
  $('rotate').addEventListener('change',()=>gallery.plan(clock.elapsed));
  document.addEventListener('visibilitychange',()=>{lock();tick();animate()});
  window.addEventListener('pageshow',()=>{tick();animate()});
  fill();gallery.plan(clock.elapsed);visuals();update();
  if(clock.running){
    notify('Exam restored. Click the clock to enable sound.');
    document.addEventListener('pointerdown',()=>{audio.unlock();audio.sync()},{once:true});
  }
})();