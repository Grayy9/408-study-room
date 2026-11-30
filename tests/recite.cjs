const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
function playwright(){if(process.env.PLAYWRIGHT_MODULE)return require(process.env.PLAYWRIGHT_MODULE);try{return require('playwright')}catch{}const cache=path.join(process.env.LOCALAPPDATA,'npm-cache','_npx');for(const name of fs.readdirSync(cache)){const p=path.join(cache,name,'node_modules/playwright');if(fs.existsSync(path.join(p,'package.json')))return require(p)}throw Error('Playwright unavailable')}
(async()=>{
 const browser=await playwright().chromium.launch({headless:true,channel:'chrome'});
 try{
 const context=await browser.newContext({viewport:{width:1180,height:1000}}),page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(()=>{window.openai={setWidgetState:state=>{window.__saved=state;return Promise.resolve()}}});
 const url=pathToFileURL(path.resolve(__dirname,'../extension/index.html')).href;await page.goto(url);await page.locator('h1').waitFor();
 const click=(a,v)=>page.locator(`[data-action="${a}"]${v===undefined?'':`[data-value="${v}"]`}`).first().click();
 const nav=()=>page.locator('.s-nav [data-action="nav"][data-value="vocabulary"]');
 // A missing primary route makes the word book undiscoverable from other subjects.
 assert.equal(await nav().count(),1,'vocabulary memorization has a dedicated primary navigation entry');
 await click('course','math');await nav().click();assert.equal(await nav().getAttribute('aria-current'),'page');
 assert.match(await page.locator('h1').innerText(),/词汇背诵/);assert.equal(await page.locator('.s-course-tabs [data-value="english"]').getAttribute('aria-pressed'),'true');
 assert.equal(await page.locator('.s-progress-summary').count(),0,'knowledge-card progress must not obscure word progress');
 assert.equal(await page.locator('#vocab-group option').count(),125);
 await page.locator('#vocab-search').fill('zoo');await page.waitForTimeout(180);await click('practice-reveal');
 const id=await page.locator('[data-action="practice-word"]').getAttribute('data-value');await click('practice-word',id);
 assert.equal(await page.locator('.s-vocab-progress progress').getAttribute('value'),'1');
 // The dedicated page must work even when the separate practice module is in writing mode.
 await click('nav','practice');await click('practice-mode','writing');await page.locator('#practice-draft').fill('My writing draft stays here.');
 await nav().click();assert.equal(await page.locator('.s-reveal').count(),0);await click('practice-reveal');await click('practice-forget',id);
 assert.equal(await page.locator('.s-vocab-progress progress').getAttribute('value'),'0');await click('practice-word',id);
 await click('nav','practice');assert.equal(await page.locator('#practice-draft').inputValue(),'My writing draft stays here.');await nav().click();
 await page.reload();assert.equal(await nav().getAttribute('aria-current'),'page');assert.equal(await page.locator('#vocab-search').inputValue(),'zoo');assert.equal(await page.locator('.s-vocab-progress progress').getAttribute('value'),'1');
 await click('nav','practice');await click('practice-mode','vocab');assert.equal(await page.locator('.s-vocab-progress progress').getAttribute('value'),'1','legacy practice entry shares the same learned words');
 await nav().click();await click('course','politics');assert.equal(await page.locator('.s-word').count(),0);assert.equal(await page.locator('.s-nav [data-value="map"]').getAttribute('aria-current'),'page');
 await click('course','english');const shortcut=page.locator('.s-main [data-action="nav"][data-value="vocabulary"]');assert.ok(await shortcut.count()>0,'English overview links directly to memorization');await shortcut.first().click();
 for(const width of [320,375,768,1180]){await page.setViewportSize({width,height:1000});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow at '+width);}
 await page.screenshot({path:path.resolve(__dirname,'../assets/recitation.png'),fullPage:true});await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});await page.setViewportSize({width:375,height:1000});await page.screenshot({path:path.resolve(__dirname,'../assets/recitation-mobile.png'),fullPage:true});
 const saved=await page.evaluate(()=>window.__saved);assert.ok(Buffer.byteLength(JSON.stringify(saved))<16384);
 const restoredContext=await browser.newContext(),restored=await restoredContext.newPage();await restored.addInitScript(state=>{window.openai={widgetState:state,setWidgetState:()=>Promise.resolve()}},saved);await restored.goto(url);await restored.locator('h1').waitFor();assert.equal(await restored.locator('.s-nav [data-value="vocabulary"]').getAttribute('aria-current'),'page');assert.equal(await restored.locator('.s-vocab-progress progress').getAttribute('value'),'1');await restoredContext.close();
 const offline=await context.newPage();await offline.goto(pathToFileURL(path.resolve(__dirname,'../dist/kaoyan-study-offline.html')).href);await offline.locator('h1').waitFor();await offline.locator('.s-nav [data-value="vocabulary"]').click();await offline.locator('[data-action="practice-vocab-clear"]').click();assert.equal(await offline.locator('#vocab-group option').count(),125);await offline.close();
 assert.deepEqual(errors,[]);console.log('PASS: dedicated memorization navigation, English shortcut, subject switching, independent practice actions, shared old progress, reload/host restore, four responsive widths, dark mode and offline route.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
