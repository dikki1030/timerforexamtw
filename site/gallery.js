// The catalog is generated from wallpaper_sources.json for file:// use.
window.createGallery = function createGallery({$,read,write,notify}){
  const catalog=[
  {
    "credit": "NCHU Centennial / CommonWealth",
    "palette": "",
    "width": 1600,
    "file": "wallpapers/nchu.jpg",
    "id": "nchu-campus",
    "name": "NCHU Campus",
    "source": "https://event.cw.com.tw/2019nchu/",
    "height": 1080
  },
  {
    "credit": "Ricardo / Behance",
    "palette": "night",
    "width": 2800,
    "file": "wallpapers/taichung-station.jpg",
    "id": "taichung-station",
    "name": "Taichung Railway Station",
    "source": "https://mir-s3-cdn-cf.behance.net/project_modules/2800_opt_1/9c680e147448467.62c2fec961dca.jpg",
    "height": 1867
  },
  {
    "credit": "Klook",
    "palette": "",
    "width": 1536,
    "file": "wallpapers/gaomei-sunset.jpg",
    "id": "gaomei-sunset",
    "name": "Gaomei Wetlands",
    "source": "https://res.klook.com/image/upload/activities/pkv4v7wym22tdkndvj2w.jpg",
    "height": 1024
  },
  {
    "credit": "Nathenia Landers / Unsplash",
    "palette": "friends",
    "width": 2400,
    "file": "wallpapers/bubble-tea.jpg",
    "id": "bubble-tea",
    "name": "Bubble tea",
    "source": "https://images.unsplash.com/photo-1741243038487-1d835e67bcbf?auto=format&fit=crop&w=2400&q=90",
    "height": 1600
  },
  {
    "credit": "Tripstore",
    "palette": "night",
    "width": 1536,
    "file": "wallpapers/fengjia.jpg",
    "id": "fengjia",
    "name": "Fengjia Night Market",
    "source": "https://image.tripstore.kr/IMAGE/6a5b23156c7d95996cba23945e1c1290.jpg",
    "height": 1025
  },
  {
    "credit": "Taiwan Tourism Administration",
    "palette": "",
    "width": 2400,
    "file": "wallpapers/taichung-theater.jpg",
    "id": "taichung-theater",
    "name": "National Taichung Theater",
    "source": "https://jp.taiwan.net.tw/att/1/big_scenic_spots/pic_A12-00235_5.jpg",
    "height": 1596
  },
  {
    "credit": "Taichung Tourism",
    "palette": "",
    "width": 2400,
    "file": "wallpapers/greenway.jpg",
    "id": "greenway",
    "name": "Calligraphy Greenway",
    "source": "https://taichung.travel/image/24671?r=637837737365946940",
    "height": 1600
  },
  {
    "credit": "NCHU Library",
    "palette": "",
    "width": 2400,
    "file": "wallpapers/nchu-library.jpg",
    "id": "nchu-library",
    "name": "NCHU Library",
    "source": "https://www.lib.nchu.edu.tw/upload/adven/2312201806200000001.jpg",
    "height": 2265
  },
  {
    "credit": "Unsplash",
    "palette": "",
    "width": 2400,
    "file": "wallpapers/sun-moon-lake.jpg",
    "id": "sun-moon-lake",
    "name": "Sun Moon Lake",
    "source": "https://images.unsplash.com/photo-1719340198760-434a1763b3ac?auto=format&fit=crop&w=2400&q=90",
    "height": 1350
  },
  {
    "credit": "Humbo",
    "palette": "night",
    "width": 2400,
    "file": "wallpapers/jiufen.jpg",
    "id": "jiufen",
    "name": "Jiufen",
    "source": "https://humbo.s3.eu-north-1.amazonaws.com/place-photo/6016f26cb9302efdf8421083/-OQneSpD3G.jpeg",
    "height": 1601
  },
  {
    "credit": "allanlau2000 · CC0 1.0",
    "palette": "",
    "width": 2200,
    "file": "wallpapers/rainbow-village.jpg",
    "id": "rainbow-village",
    "name": "Rainbow Village",
    "source": "https://commons.wikimedia.org/wiki/File:Rainbow_village_Taichung.jpg",
    "height": 1457,
    "region": "Taichung",
    "author": "allanlau2000",
    "license": "CC0 1.0",
    "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Resized to 2200 px wide and compressed for display."
  },
  {
    "credit": "CEphoto, Uwe Aranas · CC BY-SA 3.0",
    "palette": "",
    "width": 2200,
    "file": "wallpapers/alishan-railway.jpg",
    "id": "alishan-railway",
    "name": "Alishan Forest Railway",
    "source": "https://commons.wikimedia.org/wiki/File:Alishan_Taiwan_Alishan-Forest-Railway-01.jpg",
    "height": 1571,
    "region": "Chiayi",
    "author": "CEphoto, Uwe Aranas",
    "license": "CC BY-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized to 2200 px wide and compressed for display."
  },
  {
    "credit": "CEphoto, Uwe Aranas · CC BY-SA 3.0",
    "palette": "",
    "width": 2200,
    "file": "wallpapers/lotus-pond.jpg",
    "id": "lotus-pond",
    "name": "Dragon and Tiger Pagodas",
    "source": "https://commons.wikimedia.org/wiki/File:Kaohsiung_Taiwan_Dragon-and-Tiger-Pagodas-01.jpg",
    "height": 1467,
    "region": "Kaohsiung",
    "author": "CEphoto, Uwe Aranas",
    "license": "CC BY-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized to 2200 px wide and compressed for display."
  },
  {
    "credit": "Zairon · CC BY-SA 4.0",
    "palette": "",
    "width": 2200,
    "file": "wallpapers/qingshui-cliffs.jpg",
    "id": "qingshui-cliffs",
    "name": "Qingshui Cliffs",
    "source": "https://commons.wikimedia.org/wiki/File:Taiwan_Qingshui_Cliffs_1.jpg",
    "height": 1417,
    "region": "Hualien",
    "author": "Zairon",
    "license": "CC BY-SA 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized to 2200 px wide and compressed for display."
  },
  {
    "credit": "毛貓大少爺 · CC BY-SA 2.0",
    "palette": "",
    "width": 2200,
    "file": "wallpapers/fo-guang-shan.jpg",
    "id": "fo-guang-shan",
    "name": "Fo Guang Shan Buddha Museum",
    "source": "https://commons.wikimedia.org/wiki/File:20190819_Fo_Guang_Shan_Buddha_Museum,_Kaohsiung,_Taiwan.jpg",
    "height": 1649,
    "region": "Kaohsiung",
    "author": "毛貓大少爺",
    "license": "CC BY-SA 2.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/2.0/",
    "changes": "Resized to 2200 px wide and compressed for display."
  },
  {
    "credit": "Kdm852 · CC BY-SA 4.0",
    "palette": "night",
    "width": 2200,
    "file": "wallpapers/chihkan-tower.jpg",
    "id": "chihkan-tower",
    "name": "Chihkan Tower",
    "source": "https://commons.wikimedia.org/wiki/File:Chihkan_Tower,_Tainan_at_dusk.jpg",
    "height": 1650,
    "region": "Tainan",
    "author": "Kdm852",
    "license": "CC BY-SA 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized to 2200 px wide and compressed for display."
  },
  {
    "credit": "CEphoto, Uwe Aranas · CC BY-SA 3.0",
    "palette": "",
    "width": 2200,
    "file": "wallpapers/sanxiantai.jpg",
    "id": "sanxiantai",
    "name": "Sanxiantai Bridge",
    "source": "https://commons.wikimedia.org/wiki/File:Taitung-County_Taiwan_Sansiantai-Bridge-01.jpg",
    "height": 1467,
    "region": "Taitung",
    "author": "CEphoto, Uwe Aranas",
    "license": "CC BY-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized to 2200 px wide and compressed for display."
  },
  {
    "credit": "Andrewhaimerl · CC BY-SA 4.0",
    "palette": "",
    "width": 2200,
    "file": "wallpapers/yehliu.jpg",
    "id": "yehliu",
    "name": "Yehliu Geopark",
    "source": "https://commons.wikimedia.org/wiki/File:Yehliu_Geopark.jpg",
    "height": 1461,
    "region": "New Taipei",
    "author": "Andrewhaimerl",
    "license": "CC BY-SA 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized to 2200 px wide and compressed for display."
  },
  {
    "credit": "Trip.com",
    "palette": "",
    "width": 958,
    "file": "wallpapers/taichung-old-station.jpg",
    "id": "taichung-old-station",
    "name": "Historic Taichung Station",
    "source": "https://ak-d.tripcdn.com/images/1mi6b224x8xu8v6vv82D6.jpg",
    "height": 958
  },
  {
    "credit": "National Chung Hsing University",
    "palette": "",
    "width": 2400,
    "file": "wallpapers/nchu-lake.jpg",
    "id": "nchu-lake",
    "name": "NCHU Lake",
    "source": "https://www.nchu.edu.tw/upfile/web/345f69bea6c3c0ae5856b450bcd3c04f9d1790c1.jpg",
    "height": 1448
  },
  {
    "credit": "NOWnews",
    "palette": "night",
    "width": 2400,
    "file": "wallpapers/fengjia-food.jpg",
    "id": "fengjia-food",
    "name": "Taichung Night Market",
    "source": "https://media.nownews.com/nn_media/thumbnail/2024/02/1707619465500-af40f2effb344d5687c7bb50e4ad136b-1200x798.webp?unShow=false",
    "height": 1596
  },
  {
    "credit": "Timo Volz / Unsplash",
    "palette": "night",
    "width": 2400,
    "file": "wallpapers/taipei-skyline.jpg",
    "id": "taipei-skyline",
    "name": "Taipei Skyline",
    "source": "https://unsplash.com/photos/phjpsNFw6pM",
    "height": 1601
  },
  {
    "credit": "Vernon Raineil Cenzon / Unsplash",
    "palette": "night",
    "width": 2400,
    "file": "wallpapers/taiwan-city.jpg",
    "id": "raohe",
    "name": "Raohe Night Market",
    "source": "https://unsplash.com/photos/6rEPAbrXNaY",
    "height": 1600
  }
];
  const tiles=["alishan-railway.jpg","bubble-tea.jpg","chihkan-tower.jpg","fengjia-food.jpg","fengjia.jpg","fo-guang-shan.jpg","gaomei-sunset.jpg","greenway.jpg","jiufen.jpg","lotus-pond.jpg","nchu-lake.jpg","nchu-library.jpg","nchu.jpg","qingshui-cliffs.jpg","rainbow-village.jpg","sanxiantai.jpg","sun-moon-lake.jpg","taichung-old-station.jpg","taichung-station.jpg","taichung-theater.jpg","taipei-skyline.jpg","taiwan-city.jpg","yehliu.jpg"]; // 5 x 5 contact sheet, loaded when gallery opens
  const photos=catalog.slice();
  const skipped=new Set(read('examWallpaperExclusionsV2',[]));
  const host=$('photo'), dialog=$('photos');
  let current,queue=[],version=0,db,nextRotation=0;
  const region=p=>p.custom?'My photos':p.region||({
    'taipei-skyline':'Taipei','sun-moon-lake':'Nantou',jiufen:'New Taipei',raohe:'Taipei','bubble-tea':'Taiwan'
  })[p.id]||'Taichung';
  const active=()=>photos.filter(p=>!skipped.has(p.id));
  const meta=p=>{
    $('name').textContent=p.id==='taipei-skyline'?'Taipei 101':p.name;
    $('region').textContent=region(p);
    $('count').textContent=(photos.indexOf(p)+1)+' / '+photos.length;
    const link=$('credit');
    link.textContent=p.credit;
    if(p.source)link.href=p.source;
    else link.removeAttribute('href');
  };
  function choose(p){
    if(!p)return;
    const id=++version;
    current=p;
    meta(p);
    const img=new Image();
    img.alt='';
    img.dataset.photo=p.id;
    img.decoding='async';
    img.onload=()=>{
      if(id!==version)return;
      const old=host.lastElementChild;
      host.replaceChildren(...(old?[old,img]:[img]));
      if(!old)return;
      if(document.body.classList.contains('motion-off'))old.remove();
      else img.animate([{opacity:0},{opacity:1}],{duration:650}).finished.then(()=>old.remove());
    };
    img.onerror=()=>{
      if(id!==version)return;
      const previous=photos.find(x=>x.id===host.lastElementChild?.dataset.photo);
      notify('Wallpaper unavailable. Choose another photo.');
      if(previous){current=previous;meta(previous)}
      else if(p.id!=='nchu-campus')choose(photos[0]);
    };
    img.src=p.file;
    try{localStorage.setItem('horizonPhoto',p.id)}catch{}
    if(dialog.open)mark();
  }
  function turn(dir){
    const pool=active();
    const index=pool.indexOf(current);
    choose(pool[index<0?0:(index+dir+pool.length)%pool.length]);
  }
  $('prev').onclick=()=>turn(-1);
  $('next').onclick=()=>turn(1);
  function randomPhoto(){
    queue=queue.filter(p=>p!==current&&!skipped.has(p.id));
    if(!queue.length){
      queue=active().filter(p=>p!==current);
      for(let i=queue.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [queue[i],queue[j]]=[queue[j],queue[i]];
      }
    }
    choose(queue.pop());
  }
  function plan(elapsed){
    const every=Number($('rotate').value)*60000;
    nextRotation=every?elapsed+every:Infinity;
  }
  function tick(elapsed){
    if(elapsed<nextRotation)return;
    randomPhoto();
    plan(elapsed);
  }
  const groups={
    'All views':()=>true,Taichung:p=>region(p)==='Taichung',Yours:p=>p.custom,
    Nature:p=>['qingshui-cliffs','alishan-railway','yehliu','sanxiantai','gaomei-sunset','greenway','sun-moon-lake','nchu-lake'].includes(p.id),
    'City nights':p=>p.palette==='night'||['jiufen','fengjia','taichung-station'].includes(p.id),
    Landmarks:p=>['rainbow-village','alishan-railway','lotus-pond','fo-guang-shan','chihkan-tower','sanxiantai','taipei-skyline','taichung-theater','taichung-old-station'].includes(p.id)
  };
  function mark(){
    for(const item of $('grid').children){
      item.firstChild.setAttribute('aria-pressed',String(item.dataset.photo===current?.id));
    }
  }
  function show(){
    $('grid').replaceChildren();
    const query=$('search').value.trim().toLowerCase();
    const matches=photos.filter(p=>groups[$('category').value](p)&&(p.name+' '+region(p)).toLowerCase().includes(query));
    $('photoCount').textContent=matches.length+' shown · '+active().length+' in rotation';
    for(const p of matches){
      const item=document.createElement('section');
      item.className='tile';
      item.dataset.photo=p.id;
      item.innerHTML='<button type="button"></button><label class="check"><input type="checkbox">In rotation</label>';
      const button=item.firstChild,check=item.querySelector('input');
      const index=tiles.indexOf(p.file.split('/').pop());
      if(index<0){
        const img=new Image();
        img.loading='lazy';
        img.alt='';
        img.src=p.file;
        button.append(img);
      }else{
        const preview=document.createElement('span');
        preview.className='thumbnail';
        preview.style.backgroundPosition=(index%5*25)+'% '+(Math.floor(index/5)*25)+'%';
        button.append(preview);
      }
      button.append(p.name);
      button.onclick=()=>{choose(p);dialog.close()};
      check.checked=!skipped.has(p.id);
      check.onchange=()=>{
        if(!check.checked&&active().length===1){
          check.checked=true;
          $('photoCount').textContent='Keep at least one wallpaper.';
          return;
        }
        if(check.checked)skipped.delete(p.id);else skipped.add(p.id);
        write('examWallpaperExclusionsV2',[...skipped]);
        queue=[];
        if(skipped.has(current.id))turn(1);
        $('photoCount').textContent=matches.length+' shown · '+active().length+' in rotation';
      };
      if(p.custom){
        const remove=document.createElement('button');
        remove.textContent='Remove';
        remove.onclick=async()=>{
          if(!confirm('Remove '+p.name+' from this device?'))return;
          try{await transaction('delete',p.id)}catch{$('photoCount').textContent='Could not remove photo.';return}
          photos.splice(photos.indexOf(p),1);
          skipped.delete(p.id);
          if(!active().length)skipped.delete(photos[0].id);
          write('examWallpaperExclusionsV2',[...skipped]);
          if(p===current)choose(active()[0]);
          else meta(current);
          queue=[];
          URL.revokeObjectURL(p.file);
          show();
        };
        item.append(remove);
      }
      $('grid').append(item);
    }
    mark();
  }
  $('search').oninput=$('category').onchange=show;
  $('browse').onclick=$('gallery').onclick=()=>{
    $('category').selectedIndex=0;
    $('search').value='';
    dialog.showModal();
    show();
  };
  dialog.onclose=()=>$('grid').replaceChildren();

  function transaction(method,arg){
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('wallpapers',method==='getAll'?'readonly':'readwrite');
      const store=tx.objectStore('wallpapers');
      const request=arg===undefined?store[method]():store[method](arg);
      tx.oncomplete=()=>resolve(request.result);
      tx.onabort=()=>reject(tx.error);
    });
  }
  function register(p){
    if(!p.id?.startsWith('custom-')||!(p.blob instanceof Blob))return;
    photos.push({id:p.id,file:URL.createObjectURL(p.blob),custom:true,name:p.name,credit:'Your wallpaper'});
  }
  $('files').onchange=async e=>{
    let failed=0,added=0;
    for(const file of Array.from(e.target.files)){
      try{
        if(!db||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>25*1024*1024)throw Error();
        const bitmap=await createImageBitmap(file);
        bitmap.close();
        const item={id:'custom-'+crypto.randomUUID(),name:file.name.replace(/\.[^.]+$/,''),blob:file};
        await transaction('put',item);
        register(item);
        added++;
      }catch{failed++}
    }
    if(added){queue=[];choose(photos.at(-1))}
    e.target.value='';
    if(dialog.open)show();
    if(failed)$('photoCount').textContent=failed+' failed. Check storage or file size (25 MB max).';
  };
  let saved;
  try{saved=localStorage.getItem('horizonPhoto')}catch{}
  function initial(){
    if(!active().length)skipped.clear();
    choose(active().find(p=>p.id===saved)||active().find(p=>p.id==='taipei-skyline')||active()[0]);
  }
  // Custom selections resolve only after IndexedDB has supplied their blob.
  if(!saved?.startsWith('custom-'))initial();
  async function loadCustom(){
    try{
      db=await new Promise((resolve,reject)=>{
        const req=indexedDB.open('little-taiwan-wallpapers',1);
        req.onupgradeneeded=()=>req.result.createObjectStore('wallpapers',{keyPath:'id'});
        req.onsuccess=()=>resolve(req.result);
        req.onerror=req.onblocked=()=>reject();
      });
      for(const record of await transaction('getAll'))register(record);
    }catch{$('files').disabled=true;$('files').parentElement.firstChild.nodeValue='Storage unavailable'}
    if(!current)initial();
    else meta(current);
    if(dialog.open)show();
  }
  loadCustom();
  plan(0);
  return {plan,tick,turn};
};