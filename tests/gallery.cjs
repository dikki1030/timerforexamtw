const { chromium } = require('playwright-core');
const {readFileSync, readdirSync} = require('node:fs');
const {pathToFileURL} = require('node:url');
const assert = require('node:assert/strict');
const manifest = JSON.parse(readFileSync('site/wallpaper_sources.json','utf8'));
const targets = manifest.filter(item => item.region);
assert.equal(targets.length, 8);
assert.equal(manifest.length, 23);
assert.deepEqual(readdirSync('site/wallpapers').sort(), manifest.map(x=>x.file.split('/').pop()).sort());
(async () => {
  const browser = await chromium.launch({channel:'chrome', headless:true});
  try {
    for (const viewport of [{width:1440,height:900},{width:390,height:844}]) {
      const page = await browser.newPage({viewport,offline:true});
      const errors=[];
      page.setDefaultTimeout(10000);
      page.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
      await page.addInitScript(()=>localStorage.setItem('horizonPhoto','hello-kitty'));
      await page.goto(pathToFileURL('site/index.html').href);
      await page.waitForFunction(()=>document.documentElement.dataset.designVersion==='horizon9');
      await page.evaluate(()=>document.fonts.ready);
      const sky=page.locator('.taiwan-sky');
      assert.equal(await page.locator('#seasonTw').inputValue(),'auto');
      const effect=()=>sky.getAttribute('data-effect');
      await page.evaluate(()=>{
        const NativeDate=window.Date;
        window.testSkyDate=(iso)=>{
          window.Date=class extends NativeDate {
            constructor(...args){super(...(args.length?args:[iso]))}
          };
          try { window.dispatchEvent(new Event('pageshow')); }
          finally { window.Date=NativeDate }
        };
      });
      for (const [time,expected] of [
        ['2026-12-30T12:00:00Z','lanterns'],['2026-12-31T12:00:00Z','newyear'],
        ['2027-01-29T15:59:59Z','lanterns'],['2027-01-29T16:00:00Z','spring'],
        ['2027-02-06T00:00:00Z','spring'],['2027-02-20T00:00:00Z','yuanxiao'],
        ['2027-06-09T00:00:00Z','dragon'],['2027-09-15T00:00:00Z','moon'],
        ['2027-10-10T00:00:00Z','national'],['2027-12-25T00:00:00Z','christmas'],
        ['2028-06-27T00:00:00Z','lanterns']
      ]) {
        const actual=await page.evaluate(date=>{window.testSkyDate(date);return document.querySelector('.taiwan-sky').dataset.effect},time);
        assert.equal(actual,expected,time);
      }
      await page.locator('#openScene').click();
      const selector=page.locator('#seasonTw');
      await selector.selectOption('off');
      assert(await sky.isHidden());
      await selector.selectOption('lanterns');
      assert.equal(await effect(),'lanterns');
      assert(await sky.isVisible());
      await selector.selectOption('auto');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(600);
      console.log('Taipei calendar, midnight boundary and sky controls passed at',viewport.width);
      const state=await page.evaluate(()=>({
        id:currentWallpaperId, active:activeWallpapers().length, files:wallpaperManifest.map(p=>p.file),
        dimensions:[...document.querySelectorAll('.artlayer img')].map(i=>[i.naturalWidth,i.naturalHeight]),
      }));
      console.log(viewport, state.id, state.active, state.dimensions);
      assert.equal(state.active,23);
      assert(manifest.some(m=>m.id===state.id));
      assert.deepEqual(state.files,manifest.map(p=>p.file));
      for(const item of targets){
        const i=manifest.indexOf(item);
        assert.deepEqual(state.dimensions[i],[item.width,item.height]);
        await page.evaluate(id=>chooseWallpaper(id),item.id);
        await page.waitForFunction(id=>currentWallpaperId===id&&document.querySelector('.artlayer.active').dataset.art===id,item.id);
        assert((await page.locator('.region9').innerText()).toLowerCase().includes(item.region.toLowerCase()));
      }
      await page.locator('.all9').click();
      await page.locator('#wallpaperSearch').waitFor();
      const filter = text => page.locator('.gallery-filters button').filter({hasText:text}).click();
      const shown = () => page.locator('#wallpaperGrid > :not([hidden])').count();
      assert.equal(await shown(),23);
      await filter('Landmarks');
      assert.equal(await shown(),9);
      await filter('All views');
      await page.locator('#wallpaperSearch').fill('Kaohsiung');
      assert.equal(await shown(),2);
      await page.locator('#wallpaperSearch').fill('Rainbow Village');
      await page.locator('[data-wallpaper="rainbow-village"] button').first().click();
      assert.equal(await page.evaluate(()=>currentWallpaperId),'rainbow-village');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(700);
      await page.evaluate(()=>document.documentElement.requestFullscreen=undefined);
      await page.locator('#present').click();
      await page.waitForFunction(()=>document.body.classList.contains('project'));
      await page.locator('#start').click();
      await page.waitForFunction(()=>running);
      await page.evaluate(()=>nextTheme());
      assert(await page.evaluate(()=>running&&currentWallpaperId!=='rainbow-village'));
      await page.waitForTimeout(1300);
      await page.evaluate(()=>document.querySelector('#start').click());
      assert.equal(await page.evaluate(()=>running),false);
      const click=selector=>page.locator(selector).click();
      const readClock=()=>page.evaluate(()=>({running,deadline,total,remaining,base:validDuration()}));
      const shot=async name=>{
        if(!process.env.UI_PREVIEW)return;
        const data=(await page.screenshot({type:'jpeg',quality:40})).toString('base64');
        for(let i=0;i<data.length;i+=6000)console.log('UI-'+name+viewport.width+' '+data.slice(i,i+6000));
      };
      const resume=await readClock();
      assert.equal(await page.textContent('#start'),'Resume');
      await shot('paused');
      await click('#addTime');
      await shot('add');
      await click('[data-add="5"]');
      const paused=await readClock();
      assert.equal(paused.total,resume.total+300);
      assert.equal(paused.remaining,Math.round((resume.remaining+300)*1000)/1000);
      assert(!paused.running);
      await click('#reset');
      await click('#resetDialog [data-dismiss]');
      await page.reload();
      await page.waitForFunction(()=>document.documentElement.dataset.designVersion==='horizon9');
      assert.deepEqual(await readClock(),{...paused,deadline:0});
      await page.waitForTimeout(850);
      await shot('home');
      await click('#addTime');
      await page.fill('#extra','7');
      await click('#extensionForm .accept');
      assert.equal((await readClock()).total,paused.total+420);
      assert(!(await readClock()).running);
      await click('#start');
      const before=await readClock();
      assert(before.running);
      await click('#addTime');
      await click('[data-add="1"]');
      await click('#addTime');
      await click('[data-add="10"]');
      const after=await readClock();
      assert.equal(after.deadline,before.deadline+660000);
      assert.equal(after.total,before.total+660);
      assert(after.running);
      await click('#reset');
      await page.keyboard.press('Escape');
      assert.equal((await readClock()).deadline,after.deadline);
      await page.reload();
      await page.waitForFunction(()=>document.documentElement.dataset.designVersion==='horizon9');
      await page.waitForTimeout(600);
      const recovered=await readClock();
      assert(recovered.running&&recovered.remaining<after.remaining);
      assert.equal(recovered.deadline,after.deadline);
      await click('#reset');
      await click('#confirmReset');
      assert.equal((await readClock()).remaining,resume.base);
      assert(await page.locator('#addTime').isHidden());
      await page.reload();
      assert(!(await readClock()).running);
      await page.evaluate(()=>{ $('hours').value=0;$('minutes').value=0;$('seconds').value=2;edit() });
      await click('#start');
      await page.waitForFunction(()=>!running&&remaining===0);
      assert.equal(await page.evaluate(()=>sessionStorage.getItem('horizonExamSession')),null);
      console.log('Passed Horizon pause, extension, reset, recovery and completion at',viewport.width);
      assert.deepEqual(errors,[]);
      console.log('Passed offline rotation, gallery, search and projector timer checks at',viewport.width);
      await page.close();
    }
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1});
