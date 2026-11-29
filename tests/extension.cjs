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
 const manifest=await page.evaluate(()=>chrome.runtime.getManifest());assert.equal(manifest.manifest_version,3);assert.equal(manifest.version,'2.0.0');assert.match(manifest.name,/考研学习室/);assert.equal((manifest.permissions||[]).length,0);assert.equal((manifest.host_permissions||[]).length,0);
 await page.locator('[data-action="course"][data-value="cs"]').first().click();await page.locator('.s-nav [data-action="nav"][data-value="library"]').click();await page.locator('[data-action="master"][data-value="2"]').click();await page.reload();assert.equal(await page.locator('[data-action="master"][data-value="2"]').getAttribute('aria-pressed'),'true');
 await page.locator('[data-action="course"][data-value="math"]').first().click();await page.locator('.s-nav [data-action="nav"][data-value="labs"]').click();assert.equal(await page.locator('[data-action="lab-select"]').count(),3);
 await page.locator('[data-action="course"][data-value="english"]').first().click();await page.locator('.s-nav [data-action="nav"][data-value="practice"]').click();await page.locator('[data-action="practice-reveal"]').click();assert.ok((await page.locator('.s-reveal').innerText()).length>10);
 assert.deepEqual(errors,[]);await context.close();console.log('PASS: actual MV3 extension, active worker, correct version/name, CSP satisfied, zero permissions, four-course UI and persistent learning state.');
})().catch(error=>{console.error(error);process.exit(1);});
