window.TimerBear = function createBear(stage,panel){
 const path=document.createElement('div');path.className='bear-track';
 path.innerHTML=`<button type="button" aria-label="Wave to the Formosan black bear" id="bearBuddy"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 104" aria-hidden="true" focusable="false">
<defs>
 <linearGradient id="bearCoat" x2=".35" y2="1"><stop stop-color="#405472"/><stop offset=".5" stop-color="#24364b"/><stop offset="1" stop-color="#122339"/></linearGradient>
 <linearGradient id="bearScarf" x2=".3" y2="1"><stop stop-color="#ff9964"/><stop offset=".6" stop-color="#ff5643"/><stop offset="1" stop-color="#c52a33"/></linearGradient>
</defs>
<ellipse cx="51" cy="101" rx="29" ry="3" fill="#071b2a" opacity=".33"/>
<g stroke="#0d1e32" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
 <g class="bear-jump">
  <g class="bear-back-foot">
   <path d="M53 78Q68 73 68 90C78 88 82 99 73 100H54Z" fill="#1c2b3e"/>
   <path d="M56 98h18" stroke="#ffc775" stroke-width="4"/>
  </g>
  <g class="bear-body">
   <g class="bear-far-arm"><path d="M66 62Q70 63 77 71C90 64 96 79 83 84Q71 88 64 81" fill="#25394c"/></g>
   <path d="M31 58C15 58 12 72 15 83Q16 88 30 87L39 62Z" fill="#f8ab46"/>
   <path d="M15 74L26 76M18 65l9 2" stroke="#8c4e21"/>
   <path d="M28 82C25 63 39 53 53 53S76 66 73 83Q68 94 48 92Q31 92 28 82Z" fill="url(#bearCoat)"/>
   <path d="M44 67Q52 70 57 76L70 66Q69 75 57 83Q45 76 44 67" stroke="none" fill="#fff6de"/>
   <g class="bear-scarf">
    <path d="M37 56C20 62 16 48 3 56L10 61L6 67Q22 62 33 68Z" fill="url(#bearScarf)"/>
    <path d="M15 55L13 63" stroke="#ffda8a" stroke-width="4"/>
   </g>
   <path d="M30 52Q49 63 74 54L74 63Q51 71 27 61Z" fill="url(#bearScarf)"/>
   <g class="bear-head">
    <path d="M24 32C6 28 14 1 31 7Q38 9 39 17Q51 12 67 15C72 -1 98 6 89 25L85 30C101 54 74 63 48 60C26 60 13 48 24 32Z" fill="url(#bearCoat)"/>
    <path d="M23 24Q16 13 27 13Q32 14 32 19M74 17Q80 7 85 17L83 22" stroke="none" fill="#ec9586"/>
    <path d="M31 28Q37 20 47 20" stroke="#8296a8" stroke-width="3.3"/>
    <ellipse cx="62" cy="46" rx="16.5" ry="11" fill="#ffefcf" stroke="none"/>
    <g class="bear-eyes" stroke="none" fill="#061223">
     <ellipse cx="44" cy="36" rx="4.7" ry="6"/><ellipse cx="78" cy="35" rx="4" ry="5.8"/>
     <circle cx="45" cy="34" r="1.9" fill="white"/><circle cx="79" cy="33" r="1.65" fill="white"/>
    </g>
    <path d="M56 41Q56 38 62 38T68 41L63 45Q62 46 60 44Z" fill="#101f34" stroke-width="1.4"/>
    <path d="M62 44V47Q58 53 54 48M62 47Q66 53 70 48" stroke-width="2.3" fill="none"/>
    <g fill="#ffa18c" stroke="none"><ellipse cx="35" cy="44" rx="6.6" ry="3.6"/><ellipse cx="82" cy="43" rx="4.4" ry="3.1"/></g>
   </g>
   <g class="bear-arm">
    <path d="M39 65Q31 62 27 71C18 87 37 94 42 78Q45 70 39 65Z" fill="url(#bearCoat)"/>
    <path d="M28 75L38 82" stroke="#ffca66" stroke-width="4"/>
   </g>
  </g>
  <g class="bear-front-foot">
   <path d="M34 83Q40 79 49 85L48 90Q59 91 58 99Q54 102 34 100Z" fill="#25394f"/>
   <path d="M35 99H56" stroke="#ffd17f" stroke-width="4"/>
  </g>
 </g>
</g>
<path class="bear-star" d="M7 25Q11 35 17 35Q9 39 8 45Q6 36 0 36Q7 33 7 25" fill="#ffe693" stroke="#f88b39" stroke-width="1"/>
</svg>
</button>`;
 panel.append(path);
 const buddy=path.firstElementChild,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let w,h,steps,size,enabled=true,phaseNow=0,finish=false,waveTimer;
 const parts=['body','back-foot','front-foot','far-arm','arm'].map(s=>buddy.querySelector('.bear-'+s));
 function hello(){
  if(reduce.matches||document.body.classList.contains('motion-off'))return;
  clearTimeout(waveTimer);buddy.classList.remove('wave');void buddy.offsetWidth;
  buddy.classList.add('wave');waveTimer=setTimeout(()=>buddy.classList.remove('wave'),1370)
 }
 buddy.addEventListener('click',e=>{e.stopPropagation();hello();if(e.detail)buddy.blur()});
 // Geometry is measured in the mascot's drawing units. All motion is sampled
 // from the clock, so resizing, pausing and returning to the tab keep both grips.
 const ns='http://www.w3.org/2000/svg';
 const line=document.createElementNS(ns,'svg');
 line.setAttribute('aria-hidden','true');line.classList.add('trail-line');
 line.innerHTML=`<defs>
 <path id="fixedTrail"/>
 <g id="piton"><circle r="8" fill="#0e263a" stroke="#fff0c5" stroke-width="2"/>
 <circle r="4.7" fill="#ff963e"/><circle r="2" fill="#7e3521"/>
 <path d="M-5 -3Q-4 -6 0 -6" stroke="#fff" fill="none" stroke-width="1.8"/></g>
 </defs>
 <g stroke-linejoin="round" stroke-linecap="round" fill="none">
 <use href="#fixedTrail" stroke="#231f2c" stroke-width="8"/>
 <use href="#fixedTrail" stroke="#fb8d32" stroke-width="5.3"/>
 <use href="#fixedTrail" stroke="#fff0aa" stroke-width="3.9" stroke-dasharray="5 7"/>
 </g>
 <use href="#piton"/><use href="#piton"/><use href="#piton"/><use href="#piton"/>`;
 panel.insertBefore(line,path);
 const wire=line.querySelector('path'),pins=line.querySelectorAll('use[href="#piton"]');
 const art=buddy.querySelector('svg'),jump=art.querySelector('.bear-jump'),shadow=art.querySelector('ellipse');
 const mask=document.createElementNS(ns,'mask'),gate=document.createElementNS(ns,'use');
 mask.id='trailLength';mask.setAttribute('maskUnits','userSpaceOnUse');
 mask.setAttribute('x','-100');mask.setAttribute('y','-100');
 mask.setAttribute('width','5000');mask.setAttribute('height','5000');
 gate.setAttribute('href','#fixedTrail');gate.setAttribute('fill','none');
 gate.setAttribute('stroke','#fff');gate.setAttribute('stroke-width','15');
 gate.setAttribute('stroke-linejoin','round');gate.setAttribute('stroke-linecap','round');
 mask.append(gate);line.querySelector('defs').append(mask);
 wire.setAttribute('pathLength','1');
 const braid=line.querySelector('use[href="#fixedTrail"]').parentNode;
 braid.querySelector('use:last-child').setAttribute('stroke-dasharray','0.0032 0.0045');
 braid.setAttribute('mask','url(#trailLength)');
 const rig=document.createElementNS(ns,'g'),paws=document.createElementNS(ns,'g');
 jump.before(rig);jump.after(paws);
 const joints=[0,1,2,3].map(i=>{
   const leg=i>=2,el=document.createElementNS(ns,'g'),paw=document.createElementNS(ns,'g');
   el.innerHTML=`<path fill="none" stroke-width="20"/><path fill="none" stroke="${i%2?'#344e69':'#203650'}" stroke-width="14"/>`;
   rig.append(el);
   paw.innerHTML=leg?`<rect x="-10" y="-9" width="20" height="18" rx="7" fill="#24364b"/><path d="M-10 7h19" stroke="#ffc875" stroke-width="4"/>`:
   `<circle r="10.3" fill="#23394f"/><path d="M-7 4Q0 9 7 4" fill="none" stroke="#ffbc4e" stroke-width="3.5"/><path d="M-5 -4l1 2m4 -3v2m5 -1l-1 2" stroke="#b0c4cf" stroke-width="1.8"/>`;
   paws.append(paw);
   return {el,paw};
 });
 const mix=(a,b,t)=>a+(b-a)*t,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x));
 const ease=(x,a,b)=>smooth((x-a)/(b-a));
 const attr=(el,value)=>el.setAttribute('transform',value);
 const move=(el,x,y,angle=0)=>attr(el,'translate('+x+' '+y+') rotate('+angle+')');
 
 let k,W,H,span,side;
 function walk(phase){
  phaseNow=phase;
  if(!enabled||!k)return;
  const still=reduce.matches||document.body.classList.contains('motion-off');
  const t=still?0:phase,z=Math.min(t,60-t),right=t<=30;
  const active=phase>0;
  const cycle=2*Math.PI*t/8*steps;
  const f=still||!active?0:Math.sin(cycle),lift=still||!active?0:Math.cos(cycle);
  const rigging=ease(z,4.7,8.22),transfer=ease(z,8,10.5),grasp=ease(z,8.04,8.95);

  line.style.opacity= Math.min(1,rigging*10);
  // Pay out the rope from the right. Retrieve it toward the left anchor.
  if(rigging){
   const start=right?0:1-rigging;
   const end=right?rigging:1;
   const pct=[0,H/(H*2+span),1-H/(H*2+span),1];
   pins.forEach((pin,i)=>{
     const focus=clamp((right?end-pct[i]:pct[i]-start)*17+.85);
     pin.style.opacity=focus;
     pin.style.scale=String(focus*(1+.25*Math.sin(focus*Math.PI)));
     pin.style.transformBox='fill-box';pin.style.transformOrigin='center';
   });
   gate.setAttribute('stroke-dasharray',rigging+' 1');
   gate.setAttribute('stroke-dashoffset',String(-start));
  }
  line.style.display=rigging?'block':'none';
  // Set off from the top centre. Step over the lip before lowering the hips.
  const end=W-31,along=mix(W/2,end,Math.min(1,z/8));
  let x=right?along:W-along,y=-50,lean=0,scale=1-.21*transfer;
  let flip=1;
  const descend=mix(-side,0,clamp((t-10.5)/9.5));
  const across=span*clamp((t-20)/20);
  const ascent=side*clamp((t-40)/9.5);
  const d=descend+across+ascent;
  const edgeDist=Math.min(d,span-d);
  const hang=ease(edgeDist,-46,50);
  const startX=W+14;
  const gripX=startX-clamp(d/span)*span;
  const sag=(11+2*Math.sin(t*Math.PI*2))*Math.sin(Math.PI*clamp(d/span));
  const base=H+10;
  const ropeY=g=>base+sag*(g<d?g/Math.max(d,.001):(span-g)/Math.max(span-d,.001));
  const stepAngle=Math.PI*2*(descend/side*Math.round(side/38)+across/span*Math.round(span/48)+ascent/side*Math.round(side/38));
  const swing=Math.sin(stepAngle),bob=Math.cos(stepAngle*2);
  // Keep the body below the line during the traverse. The rounded hip path
  // clears each corner while the leading paw finds the next length of rope.
  if(rigging){

   wire.setAttribute('d',`M${W-13} 2 Q${startX} -10 ${startX} 10 V${base} L${gripX} ${base+sag} L-14 ${base} V10 Q-14 -10 13 2`);
   const off=46-2*bob;
   const turn=clamp((edgeDist+54)/108);
   const normal=off-(off+54)*turn**3-Math.max(0,edgeDist-54);
   const cx=right?startX+normal:-14-normal;
   const cy=base+off-(off+45)*(1-turn)**3+Math.min(0,edgeDist+54)+sag;
   const reach=ease(z,8,9.48),drop=ease(z,8.79,10.5);
   x=mix(x,cx+hang*3.6*swing,reach);
   y=mix(y,cy+1.3*bob,drop)-5*Math.sin(reach*Math.PI);
   lean=transfer*((right?1:-1)*(1-hang)*10+hang*7*swing);
   if((right&&z>8.62)||(!right&&t<40.25))flip=-1;
  }
  const anchored=grasp>0;
  buddy.classList.toggle('climbing',anchored);
  path.style.transform='translate3d('+(x*k).toFixed(3)+'px,'+(y*k).toFixed(3)+'px,0)';
  path.style.setProperty('--bear-h',size*scale+'px');
  // Only the torso turns. World-space hands and boots stay planted.
  attr(jump,`translate(50 52) rotate(${lean}) scale(${flip} 1) translate(-50 -52)`);
  shadow.style.opacity=(1-grasp)*.33;
  const stride=1-grasp;
  attr(parts[0],`translate(0 ${-3*Math.abs(lift)*stride}) rotate(${-3*f*stride} 49 84)`);
  parts[3].style.transform='rotate('+(-24*f)+'deg)';
  parts[4].style.transform='rotate('+(38*f)+'deg)';
  for(const arm of parts.slice(3))arm.style.opacity=stride;
  const footMix=ease(z,8.92,9.95)*(1-ease(edgeDist,-52,-4));
  for(let j=0;j<2;j++){
   const sign=j?1:-1;
   attr(parts[j+1],`translate(${sign*(14*f*stride+-hang*(8+5*swing))} ${-9*Math.max(0,sign*lift)*stride-hang*(4+sign*swing*4)}) rotate(${-sign*(15*f*stride-hang*(11+6*swing))} ${j?42:60} 89)`);
   parts[j+1].style.opacity=1-footMix;
  }
  rig.style.display=paws.style.display=anchored?'':'none';
  if(anchored){
   function limb(i,ox,oy,px,py,bend,up,angle,opacity){
     const {el,paw}=joints[i],ex=50+(px-x)/scale,ey=52+(py-y)/scale;
     const shape=`M${ox} ${oy} Q${(ox+ex)/2+bend} ${(oy+ey)/2+up} ${ex} ${ey}`;
     for(const seg of el.children)seg.setAttribute('d',shape);
     move(paw,ex,ey,angle);
     el.style.opacity=paw.style.opacity=opacity;
   }
   // Alternating holds: each paw stays on one point for half a stride.
   for(let j=0;j<2;j++){
     const sign=j?1:-1;
     const fraction=((stepAngle/(Math.PI*2)+j/2)%1+1)%1;
     const release=ease(fraction,.27,.73);
     const reach=(release-fraction)*mix(side/Math.round(side/38),span/Math.round(span/48),hang);
     const loose=Math.sin(release*Math.PI);
     const g=Math.max(-side-15,Math.min(span+side+15,d-sign*mix(19,37,hang)+reach+(right?-8:8)*(1-hang)));
     const along=clamp(g/span)*span;
     const gx=startX-along+loose*(right?1:-1)*(1-hang)*6;
     const gy=ropeY(along)+Math.min(0,g,span-g)+loose*hang*8;
     const hand=ease(z,8.4+j*.48,10.3);
     const sx=right?W-13:13;
     const hx=mix(sx,gx,Math.min(1,hand*2)),hy=mix(2,gy,hand);
     limb(j,50+sign*19,68,hx,hy,sign*27*hang,11-18*hang,0,grasp);
     const boot=sign*swing;
     const wall=right?W:0;
     const fx=wall+(right?1:-1)*(7+Math.max(0,sign*Math.cos(stepAngle))*11);
     const fy=Math.min(H-2, Math.max(-2,y+36+sign*5+boot*15));
     const vx=mix(x+sign*scale*14,fx,footMix);
     const vy=mix(y+scale*41,fy,footMix);
     limb(2+j,50+sign*9,81,vx,vy,(right?-1:1)*10,-23*footMix,(right?90:-90)*footMix,footMix);
   }
  }
  if(phase===60&&!finish)hello();finish=phase===60;
 }
 function measure(){
  w=panel.clientWidth;h=panel.clientHeight;if(!w||!h)return;
  const gap=(stage.clientWidth-w-2)/2;
  size=Math.max(12,Math.min(76,Math.max(33,w*.122),(gap-2)/1.08,(stage.clientHeight-h)*.20));
  path.style.setProperty('--bear-h',size+'px');
  k=size/104;W=w/k;H=h/k;span=W+28;side=H-12;
  steps=Math.max(5,Math.round((W/2-31)/54));
  line.setAttribute('viewBox','0 0 '+W+' '+H);
  [[W-13,2],[W+14,H+10],[-14,H+10],[13,2]].forEach((v,i)=>move(pins[i],...v));
  walk(phaseNow)
 }
 function setVisible(show){
   enabled=show;
   path.hidden=!show;
   line.style.display=show?'':'none';
   if(show)measure();
 }
 return {walk, measure, setVisible};
};