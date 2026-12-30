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
      assert.deepEqual(errors,[]);
      console.log('Passed offline rotation, gallery, search and projector timer checks at',viewport.width);
      await page.close();
    }
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1});
