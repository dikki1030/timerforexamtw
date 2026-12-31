const { chromium } = require('playwright-core');
const {readFileSync, readdirSync} = require('node:fs');
const {pathToFileURL} = require('node:url');
const assert = require('node:assert/strict');
const manifest = JSON.parse(readFileSync('site/wallpaper_sources.json','utf8'));
const targets = manifest.filter(item => item.region);
assert.equal(targets.length, 8);
assert.equal(manifest.length, 23);
assert.deepEqual(readdirSync('site/wallpapers').sort(), manifest.map(x=>x.file.split('/').pop()).sort());
// Exercise the clock without real-time sleeps.
const vm=require('node:vm');
const sandbox={window:{}};
vm.runInNewContext(readFileSync('site/clock.js','utf8'),sandbox);
const Clock=sandbox.window.ExamClock;
const timer=new Clock();
const minute=60000;
const cues=[{min:30,mode:'remaining',enabled:true},{min:90,mode:'elapsed',enabled:true}];
timer.start(0);
assert.equal(Clock.crossed(timer.advance(90*minute),cues).length,2);
assert(timer.extend(5));
assert.equal(timer.deadline,125*minute);
assert.equal(timer.elapsed,90*minute);
assert.equal(timer.left,35*minute);
const repeated=Clock.crossed(timer.pause(95*minute),cues);
assert.equal(repeated.length,1);
assert.equal(repeated[0].mode,'remaining');
assert(timer.extend(10));
assert.equal(timer.left,40*minute);
assert.equal(timer.elapsed,95*minute);
assert.equal(timer.state,'paused');
assert.equal(timer.extend(-1),false);
timer.start(120*minute);
assert.equal(timer.deadline,160*minute);
timer.advance(160*minute);
assert.equal(timer.state,'done');
timer.reset();
assert.equal(timer.left,120*minute);
(async () => {
  const browser = await chromium.launch({channel:'chrome', headless:true});
  try {
    for (const viewport of [{width:1440,height:900},{width:390,height:844},{width:1050,height:720}]) {
      const page = await browser.newPage({viewport,offline:true});
      const errors=[];
      page.setDefaultTimeout(5000);
      page.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
      await page.addInitScript(()=>localStorage.setItem('horizonPhoto','hello-kitty'));

      const images=[];
      page.on('request',r=>{if(r.resourceType()==='image'&&r.url().includes('/wallpapers/'))images.push(r.url())});
      const click=s=>page.locator(s).click();
      const value=()=>page.locator('#time').getAttribute('aria-label');
      await page.goto(pathToFileURL('site/index.html').href);
      await page.evaluate(()=>document.fonts.ready);
      assert.deepEqual(errors,[]);
      await page.waitForFunction(()=>document.querySelector('#photo img')?.naturalWidth>0);
      assert.equal(images.length,1);
      assert.equal(await value(),'02:00:00 remaining');
      assert.equal(await page.locator('body').evaluate(b=>b.scrollWidth<=innerWidth),true);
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

      await click('header [data-tab="1"]');
      await page.selectOption('#seasonTw','off');
      assert(await sky.isHidden());
      await page.selectOption('#seasonTw','lanterns');
      assert.equal(await effect(),'lanterns');
      await page.selectOption('#seasonTw','auto');
      await click('#browse');
      assert.equal(await page.locator('.tile').count(),23);
      assert.equal(images.length,1);
      await page.selectOption('#category','Landmarks');
      assert.equal(await page.locator('.tile').count(),9);
      await page.selectOption('#category','All views');
      await page.fill('#search','Kaohsiung');
      assert.equal(await page.locator('.tile').count(),2);
      await page.fill('#search','Rainbow Village');
      await click('.tile button');
      await page.waitForFunction(()=>document.querySelector('#photo img:last-child')?.dataset.photo==='rainbow-village');
      assert.equal(images.length,2);
      await click('#drawer [data-tab="0"]');
      await click('[data-min="110"]');
      assert.equal(await value(),'01:50:00 remaining');
      assert.equal(await page.locator('#start').isEnabled(),true);
      assert(await page.isVisible('#start'));
      await click('#start');
      await page.waitForTimeout(1100);
      await click('#addTime');
      await click('[data-add="5"]');
      await click('#start');
      assert.equal(await page.textContent('#start'),'Resume');
      const before=await value();
      assert.match(before,/01:54:5\d remaining/);
      await click('#reset');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(1100);
      assert.equal(await value(),before);
      await click('#addTime');
      await page.fill('#extra','7');
      await click('#extensionForm .primary');
      assert.equal(await value(),before.replace('01:54','02:01'));
      assert.equal(await page.textContent('#status'),'Paused');
      await click('#light');
      await page.waitForTimeout(700);
      assert.equal(await page.textContent('#added'),'+12 min');
      assert.equal(await page.textContent('#end'),'Total 02:02:00');
      await page.reload();
      assert.equal(await value(),before.replace('01:54','02:01'));
      await page.evaluate(()=>document.documentElement.requestFullscreen=undefined);
      await click('#present');
      await click('#start');
      assert.equal(await page.textContent('#start'),'Pause');
      await click('#addTime');
      await click('[data-add="10"]');
      assert.equal(await page.textContent('#start'),'Pause');
      await page.waitForTimeout(1100);
      assert.equal(await page.textContent('#added'),'+22 min');
      assert(await page.evaluate(()=>document.querySelector('#notice').getBoundingClientRect().bottom<document.querySelector('#controls').getBoundingClientRect().top));
      await click('#reset');
      assert(await page.isVisible('#confirm'));
      await click('#confirm [data-close]');
      assert.equal(await page.textContent('#start'),'Pause');
      await click('#addTime');
      await click('[data-add="1"]');
      assert.equal(await page.textContent('#added'),'+23 min');
      await page.waitForTimeout(1100);
      assert.match(await value(),/02:12:5\d remaining/);
      await click('#reset');
      await click('#confirmReset');
      assert.equal(await value(),'01:50:00 remaining');
      assert(!await page.isVisible('#addTime'));
      await click('#present');
      await click('header [data-tab="0"]');
      for(const name of ['hours','minutes','seconds'])await page.fill('#'+name,name==='seconds'?'2':'0');
      await click('#start');
      await page.waitForFunction(()=>document.body.dataset.examState==='done');
      assert.equal(await value(),'00:00:00 remaining');
      assert.deepEqual(errors,[]);
      if(viewport.width===1440){
        await click('#reset');
        await click('header [data-tab="1"]');
        await click('#browse');
        await page.setInputFiles('#files','site/wallpapers/nchu.jpg');
        await page.waitForFunction(()=>document.querySelector('#photo img:last-child')?.dataset.photo.startsWith('custom-'));
        await page.selectOption('#category','Yours');
        assert.equal(await page.locator('.tile').count(),1);
        await click('#photos [data-close]');
        await click('#drawer [data-tab="2"]');
        await click('#reminderSummary');
        await page.locator('.cue').first().waitFor({state:'visible'});
        assert.equal(await page.locator('.cue').count(),6);
        await click('#newCue');
        assert.equal(await page.locator('.cue').count(),7);
        await click('#testMusic');
        assert.equal(await page.textContent('#testMusic'),'Stop test');
        await click('#testMusic');
        assert.deepEqual(errors,[]);
      }
      console.log('Passed desktop/mobile controls, idle loading, calendar, gallery, reset, pause, resume, extensions, finish and projector at',viewport.width);
      await page.close();
    }
  } finally { await browser.close() }
})().catch(e=>{console.error(e);process.exitCode=1});
