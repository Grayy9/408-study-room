// Optional end-to-end check. Install Playwright and Chrome/Chromium separately.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
function playwright(){
 if(process.env.PLAYWRIGHT_MODULE)return require(process.env.PLAYWRIGHT_MODULE);
 try{return require('playwright');}catch{}
 const cache=process.env.LOCALAPPDATA?path.join(process.env.LOCALAPPDATA,'npm-cache','_npx'):path.join(os.homedir(),'.npm','_npx');
 for(const name of fs.existsSync(cache)?fs.readdirSync(cache):[]){const candidate=path.join(cache,name,'node_modules','playwright');if(fs.existsSync(path.join(candidate,'package.json')))return require(candidate);}
 throw new Error('Install Playwright or set PLAYWRIGHT_MODULE');
}
(async()=>{
 const {chromium}=playwright(),browser=await chromium.launch({headless:true,channel:process.env.STUDY_BROWSER_CHANNEL||'chrome'});
 const context=await browser.newContext({viewport:{width:1180,height:900},colorScheme:'light'}),page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{window.openai={setWidgetState:state=>{window.__lastWidgetState=state;return Promise.resolve();}};});
 await page.goto(pathToFileURL(path.resolve(__dirname,'../extension/index.html')).href);await page.locator('h1').waitFor();
 const D=await page.evaluate(()=>({courses:KAOYAN_DATA.courses,subjects:KAOYAN_DATA.subjects,points:KAOYAN_DATA.points,questions:KAOYAN_DATA.questions,english:KAOYAN_DATA.english,politics:KAOYAN_DATA.politics}));
 const click=async(a,v)=>page.locator(`[data-action="${a}"]${v===undefined?'':`[data-value="${v}"]`}`).first().click();
 assert.match(await page.locator('.s-brand').innerText(),/考研学习室/);assert.equal(await page.locator('.s-course-cards .s-subject').count(),4);
 await page.screenshot({path:path.resolve(__dirname,'../assets/knowledge-map.png'),fullPage:true});
 for(const c of D.courses){
  await click('course',c.id);await click('nav','library');
  const expected=D.points.filter(p=>D.subjects.find(s=>s.id===p.subject).course===c.id).length;
  assert.match(await page.locator('.s-results-meta').innerText(),new RegExp('找到 '+expected+' 个'));
  const options=await page.locator('#subject-filter option').evaluateAll(nodes=>nodes.map(n=>n.value));
  assert.deepEqual(options,['all',...D.subjects.filter(s=>s.course===c.id).map(s=>s.id)]);
  await click('nav','review');await click('review-start');
  const reviewQuestion=await page.locator('.s-flash h2').innerText();assert.ok(D.points.some(p=>p.question===reviewQuestion&&D.subjects.find(s=>s.id===p.subject).course===c.id));
  await click('review-flip');await click('review-rate','2');
  await click('nav','quiz');await click('quiz-start');
  const stem=await page.locator('.s-center-card h2').innerText(),q=D.questions.find(q=>q.question===stem);assert.equal(D.subjects.find(s=>s.id===q.subject).course,c.id);
  for(const answer of Array.isArray(q.answer)?q.answer:[q.answer])await click('quiz-option',answer);
  await click('quiz-check');assert.match(await page.locator('.s-feedback').innerText(),/回答正确/);
 }
 await click('course','all');await click('nav','quiz');await click('quiz-start');const mixedStem=await page.locator('.s-center-card h2').innerText(),mixedQ=D.questions.find(q=>q.question===mixedStem);for(const answer of Array.isArray(mixedQ.answer)?mixedQ.answer:[mixedQ.answer])await click('quiz-option',answer);await click('quiz-check');await click('point',D.points.findIndex(p=>p.id===mixedQ.point));assert.equal(await page.locator('.s-course-tabs [data-value="all"]').getAttribute('aria-pressed'),'true');await click('nav','quiz');await click('quiz-next');assert.equal(await page.locator('.s-course-tabs [data-value="all"]').getAttribute('aria-pressed'),'true');
 // Isolate one political multiple-choice question through the real wrong-answer workflow.
 const multi=D.questions.find(q=>Array.isArray(q.answer)&&q.answer.length>1);
 await page.evaluate(id=>{const key='408:study:progress:v1',s=JSON.parse(localStorage.getItem(key));s.w=[id];s.course='politics';s.subject='all';s.chapter='all';s.view='quiz';localStorage.setItem(key,JSON.stringify(s));},multi.id);
 await page.reload();await page.locator('#quiz-mode').selectOption('wrong');await click('quiz-start');await click('quiz-option',multi.answer[0]);await click('quiz-check');assert.match(await page.locator('.s-feedback').innerText(),/需要再巩固/);
 await click('quiz-start');for(const a of multi.answer)await click('quiz-option',a);await click('quiz-check');assert.match(await page.locator('.s-feedback').innerText(),/回答正确/);
 // English drills, persistence, and writing with an honest word count.
 await click('course','english');await click('nav','practice');await click('practice-reveal');await click('practice-word',D.english.vocabulary[0].id);await page.reload();
 assert.match(await page.locator('.s-main').innerText(),/已自评记住 1 词/);
 await click('practice-mode','sentence');await page.locator('#practice-draft').fill('My structure notes.');await click('practice-reveal');assert.match(await page.locator('.s-reveal').innerText(),/参考译文/);
 await click('practice-mode','reading');const reading=D.english.readings[0];for(let j=0;j<reading.questions.length;j++)await click('practice-answer',j+':'+reading.questions[j].answer);await click('practice-reading-check');assert.equal(await page.locator('.s-feedback').filter({hasText:'回答正确'}).count(),reading.questions.length);
 await click('practice-mode','writing');await page.locator('#practice-draft').fill('This is my first practice draft.');assert.match(await page.locator('#practice-word-count').innerText(),/6 个英文单词/);await click('practice-reveal');assert.ok((await page.locator('.s-reveal').innerText()).length>120);
 await page.screenshot({path:path.resolve(__dirname,'../assets/english-practice.png'),fullPage:true});
 await click('course','politics');await click('practice-reveal');assert.ok((await page.locator('.s-reveal').innerText()).length>80);await click('practice-complete','material:'+D.politics.materials[0].id);
 await click('course','math');await click('nav','labs');assert.equal(await page.locator('[data-action="lab-select"]').count(),3);assert.match(await page.locator('.s-formula').innerText(),/f′\(1\) = 2/);await page.locator('#lab-function').selectOption('log');await page.locator('#lab-x').fill('0.001');await page.locator('#lab-form button[type=submit]').click();assert.match(await page.locator('.s-formula').innerText(),/1000/);assert.equal(await page.locator('.s-lab-svg').evaluate(n=>/NaN|Infinity/.test(n.outerHTML)),false);
 await click('lab-select','integral');assert.match(await page.locator('.s-formula').innerText(),/0\.333333333/);await page.locator('#lab-function').selectOption('inverse');await page.locator('#lab-a').fill('-1');await page.locator('#lab-b').fill('1');await page.locator('#lab-form button[type=submit]').click();assert.match(await page.locator('.s-error').innerText(),/跨过0/);
 await click('lab-select','normal');assert.equal(await page.locator('#lab-z').evaluate(n=>n.validity.valid),true);await page.locator('#lab-form button[type=submit]').click();assert.match(await page.locator('.s-formula').innerText(),/0\.97500/);await page.screenshot({path:path.resolve(__dirname,'../assets/math-lab.png'),fullPage:true});
 await click('course','cs');assert.equal(await page.locator('[data-action="lab-select"]').count(),6);for(const lab of ['sort','binary','cache','page','subnet','tcp']){await click('lab-select',lab);assert.ok((await page.locator('.s-lab-visual').innerText()).length>10);}
 // Original 408 progress expands in place; old JSON merges without displacing its notes.
 const legacy={app:'study408',schema:1,dataset:'408-core-1',total:292,state:{p:'2'+'0'.repeat(291),f:[1],n:{1:'旧408笔记保留'},t:[20001],w:[],attempts:1,correct:1}};
 await click('nav','backup');await page.locator('#backup-input').fill(JSON.stringify(legacy));await click('import-backup');assert.match(await page.locator('.s-toast').innerText(),/备份已校验并合并/);
 const exported=JSON.parse(await page.locator('#backup-output').inputValue());assert.equal(exported.schema,2);assert.equal(exported.pointIds.length,D.points.length);assert.equal(exported.state.p[0],'2');assert.equal(exported.state.n[1],'旧408笔记保留');assert.ok(exported.state.practice.words.includes(D.english.vocabulary[0].id));
 const before=await page.evaluate(()=>localStorage.getItem('408:study:progress:v1'));await page.locator('#backup-input').fill('{bad json');await click('import-backup');assert.match(await page.locator('.s-toast').innerText(),/JSON格式不正确/);assert.equal(await page.evaluate(()=>localStorage.getItem('408:study:progress:v1')),before);
 // A fresh browser page with the original 292-entry local record migrates automatically.
 const migration=await context.newPage();await migration.goto(pathToFileURL(path.resolve(__dirname,'../extension/index.html')).href);await migration.evaluate(state=>localStorage.setItem('408:study:progress:v1',JSON.stringify({...state,view:'library',subject:'ds',chapter:'all',selected:1})),legacy.state);await migration.reload();assert.match(await migration.locator('.s-detail').innerText(),/抽象数据类型/);await migration.locator('details.s-note summary').click();assert.equal(await migration.locator('#note-input').inputValue(),'旧408笔记保留');await migration.close();
 for(const width of [320,375,768,1180]){
  await page.setViewportSize({width,height:900});
  for(const c of ['all','math','english','cs','politics']){await click('course',c);for(const view of ['map','library','review','quiz','practice','labs','backup']){await click('nav',view);const size=await page.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth}));assert.ok(size.scroll<=size.w+1,c+'/'+view+' overflow '+JSON.stringify(size));}}
 }
 await page.setViewportSize({width:375,height:900});await click('course','all');await click('nav','map');await page.screenshot({path:path.resolve(__dirname,'../assets/mobile.png'),fullPage:true});
 await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});await page.setViewportSize({width:1180,height:900});await page.screenshot({path:path.resolve(__dirname,'../assets/dark.png'),fullPage:true});
 // Worst supported saved-state payload remains within the inline host's 16KiB budget.
 await page.evaluate(()=>{const key='408:study:progress:v1',s=JSON.parse(localStorage.getItem(key));s.p='2'.repeat(KAOYAN_DATA.points.length);s.f=KAOYAN_DATA.points.map((_,i)=>i);s.t=s.f.map(()=>24000);s.n={0:'学'.repeat(500),1:'习'.repeat(500),2:'笔'.repeat(500),3:'记'.repeat(500)};s.w=KAOYAN_DATA.questions.map(q=>q.id);s.practice.words=KAOYAN_DATA.english.vocabulary.map(v=>v.id);s.practice.completed=[...KAOYAN_DATA.english.sentences.map(v=>'sentence:'+v.id),...KAOYAN_DATA.english.readings.map(v=>'reading:'+v.id),...KAOYAN_DATA.english.writing.map(v=>'writing:'+v.id),...KAOYAN_DATA.politics.materials.map(v=>'material:'+v.id)];s.view='map';localStorage.setItem(key,JSON.stringify(s));});
 await page.reload();await click('course','math');const bytes=Buffer.byteLength(JSON.stringify(await page.evaluate(()=>window.__lastWidgetState)));assert.ok(bytes<=16384,'Host state exceeds 16KiB: '+bytes);
 const offline=await context.newPage();offline.on('pageerror',e=>errors.push(e.message));await offline.goto(pathToFileURL(path.resolve(__dirname,'../dist/kaoyan-study-offline.html')).href);await offline.locator('h1').waitFor();assert.match(await offline.locator('.s-footer').innerText(),new RegExp(D.points.length+'个核心'));
 assert.deepEqual(errors,[]);await browser.close();console.log('PASS: all four courses, legacy migration, exact multi-select grading, English/politics drills, nine labs, backup, 140 responsive views, dark/reduced-motion, offline HTML; max host bytes='+bytes);
})().catch(e=>{console.error(e);process.exit(1);});
