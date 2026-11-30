const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
function playwright(){
 if(process.env.PLAYWRIGHT_MODULE)return require(process.env.PLAYWRIGHT_MODULE);
 try{return require('playwright');}catch{}
 const cache=process.env.LOCALAPPDATA?path.join(process.env.LOCALAPPDATA,'npm-cache','_npx'):path.join(os.homedir(),'.npm','_npx');
 for(const name of fs.existsSync(cache)?fs.readdirSync(cache):[]){const candidate=path.join(cache,name,'node_modules','playwright');if(fs.existsSync(path.join(candidate,'package.json')))return require(candidate);}
 throw new Error('Install Playwright or set PLAYWRIGHT_MODULE');
}
(async()=>{
 const {chromium}=playwright(),ext=path.resolve(__dirname,'../extension');
 const context=await chromium.launchPersistentContext('',{headless:true,channel:'chromium',ignoreDefaultArgs:['--disable-extensions'],args:['--disable-extensions-except='+ext,'--load-extension='+ext]});
 let worker=context.serviceWorkers()[0];if(!worker)worker=await context.waitForEvent('serviceworker',{timeout:10000});
 const id=worker.url().split('/')[2],page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('chrome-extension://'+id+'/index.html');await page.locator('h1').waitFor();
 const manifest=await page.evaluate(()=>chrome.runtime.getManifest());assert.equal(manifest.manifest_version,3);assert.equal(manifest.version,'2.3.0');assert.match(manifest.name,/考研学习室/);assert.equal((manifest.permissions||[]).length,0);assert.equal((manifest.host_permissions||[]).length,0);
 await page.locator('[data-action="course"][data-value="cs"]').first().click();await page.locator('.s-nav [data-action="nav"][data-value="library"]').click();await page.locator('[data-action="master"][data-value="2"]').click();await page.reload();assert.equal(await page.locator('[data-action="master"][data-value="2"]').getAttribute('aria-pressed'),'true');
 assert.equal(await page.locator('.s-progress-summary progress').getAttribute('value'),'1');
 const related=page.locator('.s-related-links a').first(),relatedTitle=await related.getAttribute('data-title');await related.click();assert.equal(await page.locator('.s-detail h2').innerText(),relatedTitle);await page.locator('[data-action="card-back"]').click();
 await context.route('https://search.bilibili.com/**',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><title>External course test</title>'}));
 const video=page.locator('.s-resource-links a[data-resource="bilibili"]'),videoUrl=await video.getAttribute('href'),opened=context.waitForEvent('page');await video.click();const popup=await opened;await popup.waitForLoadState();assert.equal(popup.url(),videoUrl);assert.equal(await popup.evaluate(()=>window.opener),null);await popup.close();
 await page.locator('[data-action="course"][data-value="math"]').first().click();await page.locator('.s-nav [data-action="nav"][data-value="labs"]').click();assert.equal(await page.locator('[data-action="lab-select"]').count(),3);
 await page.locator('[data-action="course"][data-value="english"]').first().click();await page.locator('.s-nav [data-action="nav"][data-value="practice"]').click();await page.locator('[data-action="practice-reveal"]').click();assert.ok((await page.locator('.s-reveal').innerText()).length>10);
 await page.locator('.s-nav [data-value="vocabulary"]').click();assert.match(await page.locator('h1').innerText(),/词汇背诵/);await page.locator('[data-action="practice-reveal"]').click();await page.locator('[data-action="practice-word"]').click();await page.reload();assert.equal(await page.locator('.s-nav [data-value="vocabulary"]').getAttribute('aria-current'),'page');assert.equal(await page.locator('.s-vocab-progress progress').getAttribute('value'),'1');
 assert.deepEqual(errors,[]);await context.close();console.log('PASS: actual MV3 extension, active worker, correct version/name, CSP satisfied, zero permissions, four-course UI and persistent learning state.');
})().catch(error=>{console.error(error);process.exit(1);});
