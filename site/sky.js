window.TimerSky = function createSky(){
'use strict';
const themes = {
  auto:'Automatic', lanterns:'Sky lanterns', spring:'Chinese New Year', yuanxiao:'Lantern Festival',
  dragon:'Dragon Boat', moon:'Mid-Autumn', national:'Double Ten', christmas:'Christmas', newyear:'New Year', off:'Off'
};
const taipei = new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Taipei',year:'numeric',month:'numeric',day:'numeric'});
const dayMs=86400000;
// Gregorian dates (MDD / MMDD) of lunar 1/1, 5/5 and 8/15 in UTC+8.
// https://www.hko.gov.hk/en/gts/time/conversion.htm
// Prefer published dates: some ICU releases put 2027 Lunar New Year on Feb 7.
const holidays={
  2025:[129,531,1006],2026:[217,619,925],2027:[206,609,915],
  2028:[126,528,1003],2029:[213,616,922],2030:[203,605,912],
  2031:[123,624,1001],2032:[211,612,919],2033:[131,601,908],
  2034:[219,620,927],2035:[208,610,916],2036:[128,530,1004]
};
function lunarDates(year){
  if(holidays[year])return holidays[year];
  const found=[];
  try{
    const cal=new Intl.DateTimeFormat('en-US-u-ca-chinese',{month:'numeric',day:'numeric',timeZone:'Asia/Taipei'});
    if(cal.resolvedOptions().calendar==='chinese'){
      for(let i=Date.UTC(year,0,18,4);i<Date.UTC(year,9,14);i+=dayMs){
        const parts=cal.formatToParts(i),part=k=>parts.find(p=>p.type===k)?.value;
        const pos=['1/1','5/5','8/15'].indexOf(part('month')+'/'+part('day'));
        if(pos!==-1&&!found[pos]){const d=new Date(i);found[pos]=(d.getUTCMonth()+1)*100+d.getUTCDate()}
      }
    }
  }catch{}
  return holidays[year]=found;
}
function chooseSeason(now){
  const [month,day,year]=taipei.format(now).split('/').map(Number);
  const dayCode=month*100+day;
  const serial=md=>Date.UTC(year,Math.floor(md/100)-1,md%100)/dayMs;
  const daysFrom=md=>serial(dayCode)-serial(md);
  const [ny,boat,moon]=lunarDates(year);
  if(dayCode===1231||dayCode<=102)return 'newyear';
  if(dayCode>=1218&&dayCode<=1226)return 'christmas';
  if(daysFrom(ny)>=-7&&daysFrom(ny)<=11)return 'spring';
  if(Math.abs(daysFrom(ny)-14)<=2)return 'yuanxiao';
  if(Math.abs(daysFrom(boat))<=4)return 'dragon';
  if(dayCode>=1008&&dayCode<=1012)return 'national';
  if(Math.abs(daysFrom(moon))<=5)return 'moon';
  return 'lanterns';
}
const body=document.body;
const layer=document.createElement('div');
layer.className='taiwan-sky';
layer.setAttribute('aria-hidden','true');
document.querySelector('.vista').append(layer);
const card=document.createElement('div');
card.className='season-tw';
card.innerHTML='<div class="badge-tw" aria-hidden="true"></div><div><label for="seasonTw">Sky effects</label><small id="seasonState" aria-live="polite"></small></div><select id="seasonTw" aria-describedby="seasonState"></select>';
document.querySelector('#skySettings').append(card);
const select=card.querySelector('select'), status=card.querySelector('small');
for(const [key,label] of Object.entries(themes))select.add(new Option(label,key));
const valid=k=>Object.hasOwn(themes,k);
const urlChoice=new URLSearchParams(location.search).get('festival');
let saved;
try{saved=localStorage.getItem('taiwanSky1')}catch{}
select.value=valid(urlChoice)?urlChoice:valid(saved)?saved:'auto';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const gradient=(id,colors,x=50,y=60)=>`<radialGradient id="tw-${id}" cx="${x}%" cy="${y}%" r="68%">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</radialGradient>`;
const gold='#ffe295';
const flower=`${repeat(5,i=>`<ellipse cx="50" cy="27" rx="17" ry="23" transform="rotate(${72*i} 50 50)" fill="#ffd1c9" stroke="#ed8183" stroke-width="2"/>`)}<circle cx="50" cy="50" r="10" fill="#ffa83f"/>${repeat(9,i=>`<circle cx="50" cy="36" r="2.8" transform="rotate(${40*i} 50 50)" fill="#bd5747"/>`)}`;
const halo='<circle cx="50" cy="50" r="78" fill="url(#tw-halo)"/>';
const paper=(shade)=>`${halo}<path d="M17 17Q50 4 83 17L73 82Q50 91 27 82Z" fill="url(#tw-${shade})" stroke="#ffde91" stroke-width="1.4"/>
 <path d="M17 17L34 22H66L83 17 73 82 63 78 66 22M34 22L37 78 27 82" fill="#ad491927" stroke="#a438263d" stroke-width="2"/>
 <path d="M20 34Q50 42 80 34M24 62Q50 68 76 62" fill="none" stroke="#ffd797" stroke-width="1.3"/>
 <ellipse cx="50" cy="81" rx="23" ry="5" fill="#ffb948" stroke="#87372a" stroke-width="2"/><ellipse cx="50" cy="81" rx="13" ry="3.3" fill="#fffaad"/>
 <path d="M49 80Q41 73 52 62Q50 70 56 74L54 80" fill="#ffffd9"/>`;
const lucky=`${halo}<path stroke="#f9b831" stroke-width="4" d="M50 2V89"/><path d="M45 79H55L58 99 50 95 42 99Z" fill="#ff552c"/>
 <rect x="32" y="9" width="36" height="66" rx="6" fill="#6d2016" stroke="#f7bf4f" stroke-width="3"/>
 <ellipse cx="50" cy="42" rx="43" ry="29" fill="url(#tw-red)" stroke="#ffb348" stroke-width="2"/>
 ${[19,33].map(r=>`<ellipse cx="50" cy="42" rx="${r}" ry="29" stroke="#ffcb60" stroke-opacity=".76" fill="none" stroke-width="1.6"/>`).join('')}
 <path d="M27 17Q50 23 73 17M27 67Q50 61 73 67" fill="none" stroke="${gold}" stroke-width="3"/>
 <path fill="#d51d18" stroke="${gold}" stroke-width="2" d="M50 22 70 42 50 62 30 42Z"/>
 <path fill="none" stroke="#ffdf85" stroke-width="2.8" d="M40 31l3 3M38 36h6l-6 10m4-5v11m0-11 4 4m1-13h13m-12 4h11v5H48zm-1 8h13v8H47zm6.5 0v8M47 48h13"/>
 <circle cx="50" cy="80" r="4.5" fill="${gold}"/>`;
const rabbit=`<circle cx="50" cy="50" r="68" fill="url(#tw-halo)"/><circle cx="50" cy="50" r="40" stroke="#fff5cc" stroke-width="1.6" fill="url(#tw-moon)"/>
 <g fill="#e9944938"><circle cx="33" cy="26" r="9"/><circle cx="26" cy="39" r="4"/><circle cx="63" cy="50" r="10"/></g>
 <path d="M3 61H34M68 32H97M76 37H90M11 56H26" stroke="#ffe7a0" stroke-width="2" stroke-linecap="round"/>
 <g fill="#fffcf2" stroke="#dd9c61" stroke-width=".8"><ellipse cx="46" cy="75" rx="17" ry="14"/><circle cx="29" cy="76" r="5"/>
 <ellipse cx="49" cy="45" rx="4" ry="13" transform="rotate(-28 49 45)"/><ellipse cx="57" cy="43" rx="4" ry="13" transform="rotate(-8 57 43)"/><circle cx="57" cy="59" r="11"/></g>
 <circle cx="61" cy="57" r="1.6" fill="#592d2e"/><ellipse cx="58" cy="62" rx="2.6" ry="1.7" fill="#ffad99"/><path d="M9 88H90M17 92H47" fill="none" stroke="#ffedb9" stroke-width="2.5" stroke-linecap="round"/>`;
const boat=`<g stroke-linecap="round" stroke-linejoin="round">
 <path d="M3 58Q35 75 78 59L78 43 63 41 74 35 67 23 87 34 97 43 94 50 85 49Q89 73 67 78H24Q9 75 3 58" fill="#1f857c" stroke="#ffd460" stroke-width="2.2"/>
 <path d="M6 60L2 43 23 62 15 59 5 48M73 36L61 31 73 30 68 17 81 33" fill="#ef5d34" stroke="#ffca64" stroke-width="2"/>
 <circle cx="84" cy="40" r="4" fill="white"/><circle cx="85" cy="40" r="2" fill="#10232e"/>
 <path d="M16 66L22 75 29 68 35 76 43 68 49 76 56 68 62 75 70 67" stroke="#ffc75d" fill="none" stroke-width="2"/>
 ${repeat(4,i=>`<g transform="translate(${22+i*13} 0)"><circle cx="5" cy="51" r="4" fill="#ffce91"/><path d="M0 50Q5 42 10 50M-2 63L2 55 8 56 9 65" fill="#fa5c3c"/><path d="M9 56L-4 80" stroke="#ffe8a3" stroke-width="2.2"/></g>`)}
 <path d="M2 83Q13 79 25 83T48 83T71 83T96 83M18 88H67" stroke="#bcf4eb" stroke-width="2" fill="none"/></g>`;

const flake=repeat(6,i=>`<path transform="rotate(${i*60} 50 50)" d="M50 50V6M35 18L50 32 65 18" fill="none" stroke="#fffdef" stroke-linejoin="round" stroke-linecap="round" stroke-width="5"/>`);
const zongzi=`<path fill="#9cc663" stroke="#f7eda5" stroke-width="3" d="M12 69L42 17Q51 8 60 21L89 68Q92 77 73 81L34 86Q4 86 12 69Z"/><path d="M17 64L45 19 52 55 81 62 60 79Z" fill="#338b60"/><path d="M12 69L56 80 87 66M48 16L61 80" fill="none" stroke="#ffecaa" stroke-width="4"/><path d="M55 54Q19 13 54 44Q81 5 56 54L49 73M54 52L75 59" fill="none" stroke="#ffcc63" stroke-width="4"/>`;
const sparkle=`<path d="M50 2L61 38 94 50 61 62 50 98 39 62 6 50 39 38Z" fill="#ffe296" stroke="#fff5cf" stroke-width="2"/>`;
const burst=c=>repeat(24,i=>`<g transform="rotate(${15*i} 50 50)"><path d="M50 37Q${i%2?48:52} 19 50 ${i%2?14:6}" stroke="${i%3?c:gold}" fill="none" stroke-width=".95" stroke-dasharray="1 2 4 1 15" stroke-linecap="round"/><circle cx="50" cy="${i%2?11:3}" r="1.2" fill="#fffadc"/></g>`);
const ornament=(color)=>`<path d="M50 1V22" stroke="#ffe7aa" stroke-width="2"/><rect x="41" y="14" width="18" height="13" rx="3" fill="#fbd38b"/><circle cx="50" cy="56" r="34" fill="url(#tw-${color})" stroke="#ffe0a0" stroke-width="2"/><path d="M21 39Q50 54 79 39M21 73Q50 59 79 73" fill="none" stroke="#ffe0a0" stroke-width="2"/><g transform="translate(34 40) scale(.32)">${flake}</g><path d="M32 38l6-5" stroke="white" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/>`;
const assets={
  bauble:ornament('red'),pine:ornament('pine'),
  amber:paper('amber'),peach:paper('peach'),aqua:paper('aqua'),pink:paper('pink'),lucky,flower,rabbit,boat,flake,zongzi,sparkle,
  fire:burst('#ff8863'),ice:burst('#96e2ff'),champagne:burst('#fff7d3')
};
const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');
defs.setAttribute('width',0);defs.setAttribute('height',0);defs.style.cssText='position:absolute;pointer-events:none;overflow:hidden';
defs.setAttribute('aria-hidden','true');
defs.innerHTML=`<defs>
 ${gradient('halo',['#ffba3788','#ffb34827','#fba63100','#fba63100'])}
 ${gradient('amber',['#ffffdf','#ffdf79','#ff9a38','#c55224'])}
 ${gradient('peach',['#fffbc2','#ffb45a','#fc6440','#b22827'])}
 ${gradient('aqua',['#ffffdc','#bcead8','#38b7b2','#146380'])}
 ${gradient('pink',['#fff6ce','#ffbeaa','#f77095','#973055'])}
 ${gradient('pine',['#90eed0','#319676','#136554','#053737'])}
 ${gradient('red',['#ffbc49','#ff572b','#e12020','#7e1128'])}
 ${gradient('moon',['#ffffdc','#ffea9c','#f5b157'],36,32)}
 ${Object.entries(assets).map(([key,shape])=>'<g id="season-art-'+key+'">'+shape+'</g>').join('')}</defs>`;
body.append(defs);
const icon=(key,cls='',styles='')=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="${cls}" style="${styles}"><use href="#season-art-${key}"/></svg>`;
const motif={
  lanterns:['amber','peach','amber'], spring:['lucky','lucky','flower'],yuanxiao:['aqua','pink','amber','peach'],
  moon:['flower','amber','sparkle'], dragon:['zongzi','sparkle'],christmas:['bauble','flake','pine','flake','sparkle','flake'],
  national:['sparkle'],newyear:['sparkle']
};
const featured={moon:'rabbit',dragon:'boat',newyear:'champagne',national:'fire'};
function draw(key){
  layer.dataset.effect=key;
  card.querySelector('.badge-tw').innerHTML=key==='off'?'<span style="color:white">—</span>':icon(featured[key]||motif[key][0]);
  if(key==='off'){layer.replaceChildren();return}
  let pieces='';
  const sparks=key==='national'||key==='newyear';
  // Pairs are staggered so the compact layout can use the first six lights.
  const points=[[7,31,4.5],[91,61,4.2],[84,20,2.5],[15,73,2.7],[4,53,2.1],[96,39,2.9],[20,17,2.4],[79,77,2.6],[12,45,1.7],[74,35,1.55],[25,64,2],[87,48,1.6]];
  const count=sparks?6:key==='dragon'||key==='moon'?8:points.length;
  for(const [i,[x,y,w]] of points.slice(0,count).entries()){
    const shape=motif[key][i%motif[key].length];
    const fall=key==='christmas'||['flower','flake','sparkle'].includes(shape);
    const size=w*(key==='christmas'?(shape==='flake' ? .72:1.16):fall ? .52:key==='spring'?1.38:1);
    const period=fall?22+i%7:31+(i*7)%16;
    const phase=fall?(y+10)/117:(110-y)/126;
    const alpha=(w>2.5 ? .98:.79)*(fall ? .84:1);
    pieces+=`<div class="float-tw${fall?' fall-tw':''}" style="--x:${x}%;--w:${size}vw;--period:${period}s;--offset:${-phase*period}s;--wind:${i%2?-1.45:1.45}vw;--alpha:${alpha};--tempo:${3+i%4*.63}s">${icon(shape)}</div>`;
  }
  pieces+=repeat(24,i=>`<i class="dust-tw${key==='christmas'?' fall-tw':''}" style="--x:${(i*38.2+3)%100}%;--w:${1.6+i%4*.8}px;--period:${11+i%7}s;--offset:${-i*2.23}s;--alpha:${.46+(i%3)*.16};--wind:${i%2?3:-3}vw;--tone:${key==='christmas'?'#f2fbff':'#ffe3a4'}"></i>`);
  if(key==='moon')pieces+=icon('rabbit','moon-tw');
  if(key==='dragon')pieces+=`<div class="fleet-tw">${icon('boat')}</div>`.repeat(2);
  if(sparks)pieces+=[[12,29,15],[84,44,18],[24,24,11],[92,23,12],[9,55,14]].map(([x,y,w],i)=>
    icon(i%2?'ice':key==='national'?'fire':'champagne','burst-tw',`--x:${x}%;--y:${y}%;--w:${w}vw;--offset:${-i*1.81-1}s`)).join('');
  layer.innerHTML=pieces;
}
function refresh(){
  const auto=select.value==='auto',key=auto?chooseSeason(new Date()):select.value;
  if(layer.dataset.effect!==key)draw(key);
  const calm=document.getElementById('journeyCalm').checked;
  layer.classList.toggle('calm-tw',calm);
  const paused=body.classList.contains('motion-off')||(calm&&body.dataset.examState==='running');
  const message=key==='off'?'No sky effects':paused?'Motion paused':auto?themes[key]:'Manual';
  if(status.textContent!==message)status.textContent=message;
  card.title=auto?'Follows the festival calendar in Taiwan time':'Choose Automatic to follow the Taiwan calendar';
}
select.addEventListener('change',()=>{
  try{localStorage.setItem('taiwanSky1',select.value)}catch{}
  refresh();
});
document.getElementById('journeyCalm').addEventListener('change',refresh);

let rollover;
function schedule(){
  clearTimeout(rollover);
  refresh();
  if(!document.hidden && select.value==='auto'){
    const day=86400000;
    rollover=setTimeout(schedule,day-(Date.now()+8*3600000)%day+40);
  }
}
select.addEventListener('change',schedule);
document.addEventListener('visibilitychange',schedule);
window.addEventListener('pageshow',schedule);
schedule();
return {refresh};
};