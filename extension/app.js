(async function(){
'use strict';
const root=document.getElementById('study408-app');
if(!root)return;
if(globalThis.KAOYAN_VOCAB_READY){
 root.textContent='正在加载离线词库…';
 try{await globalThis.KAOYAN_VOCAB_READY;}catch(_e){root.textContent='完整词库加载失败。请使用新版Chrome或Edge，或重新下载插件后重试。原学习记录未修改。';root.setAttribute('role','alert');return;}
}
const D=globalThis.KAOYAN_DATA,Q=D.questions,C=globalThis.Study408Core,K=globalThis.KaoyanCore,P=globalThis.KaoyanPractice,V=globalThis.KaoyanVocabulary;
const N=D.points.length,KEY=['408','study','progress','v1'].join(':'),VERSION=D.version,labels=['未学习','学习中','已掌握'];
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const subj=id=>D.subjects.find(s=>s.id===id),chapter=id=>D.chapters.find(c=>c.id===id);
const pointIndex=id=>D.points.findIndex(p=>p.id===id);
const course=id=>D.courses.find(c=>c.id===id),belongs=p=>S.course==='all'||subj(p.subject)?.course===S.course;
const branches=()=>D.subjects.filter(s=>S.course==='all'||s.course===S.course);
const courseName=()=>course(S.course)?.name||'全部四科';
const el=id=>root.querySelector('#'+id);
const today=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);};
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const fresh=()=>({p:Array(N).fill(0),f:[],t:Array(N).fill(0),n:{},w:[],attempts:0,correct:0,view:'map',course:'all',subject:'all',chapter:'all',query:'',filter:'all',stars:false,selected:0,lab:'sort',practice:{words:[],completed:[],vocab:V.settings()}});
function unpack(raw){
 const s=fresh();if(!raw||typeof raw!=='object')return s;
 if(raw.z===1)raw={...raw,f:typeof raw.f==='string'?[...raw.f].flatMap((v,i)=>v==='1'?[i]:[]):[],t:typeof raw.t==='string'?raw.t.split(',').map(v=>v?parseInt(v,36):0):[],w:typeof raw.w==='string'?[...raw.w].flatMap((v,i)=>v==='1'&&Q[i]?[Q[i].id]:[]):[]};
 const p=typeof raw.p==='string'?raw.p.split('').map(Number):raw.p;
 if(Array.isArray(p))s.p=Array.from({length:N},(_,i)=>[0,1,2].includes(p[i])?p[i]:0);
 const indexes=a=>Array.isArray(a)?[...new Set(a.filter(i=>Number.isInteger(i)&&i>=0&&i<N))]:[];
 s.f=indexes(raw.f);
 if(Array.isArray(raw.t))s.t=Array.from({length:N},(_,i)=>Number.isInteger(raw.t[i])&&raw.t[i]>=0&&raw.t[i]<1000000?raw.t[i]:0);
 let chars=0;if(raw.n&&typeof raw.n==='object')for(let i=0;i<N;i++){const v=raw.n[i];if(typeof v==='string'&&v.length<=500&&chars+v.length<=2000){s.n[i]=v;chars+=v.length;}}
 s.w=Array.isArray(raw.w)?[...new Set(raw.w.filter(id=>Q.some(q=>q.id===id)))]:[];
 for(const k of ['attempts','correct'])s[k]=Number.isInteger(raw[k])&&raw[k]>=0?Math.min(raw[k],100000000):0;
 s.correct=Math.min(s.correct,s.attempts);
 if(['map','vocabulary','library','review','quiz','practice','labs','backup'].includes(raw.view))s.view=raw.view;
 if(raw.course==='all'||course(raw.course))s.course=raw.course;
 if(s.view==='vocabulary'&&s.course!=='english')s.view='map';
 if(raw.subject==='all'||subj(raw.subject))s.subject=raw.subject;
 if(raw.chapter==='all'||chapter(raw.chapter))s.chapter=raw.chapter;
 if(s.subject!=='all'&&s.course!=='all'&&subj(s.subject).course!==s.course){s.subject='all';s.chapter='all';}
 if(s.chapter!=='all'&&s.subject!=='all'&&chapter(s.chapter).subject!==s.subject)s.chapter='all';
 if(s.chapter!=='all'&&s.course!=='all'&&subj(chapter(s.chapter).subject).course!==s.course)s.chapter='all';
 if(['all','0','1','2'].includes(raw.filter))s.filter=raw.filter;
 if(Number.isInteger(raw.selected)&&raw.selected>=0&&raw.selected<N)s.selected=raw.selected;
 if(['sort','binary','cache','page','subnet','tcp','tangent','integral','normal'].includes(raw.lab))s.lab=raw.lab;
 const vocab=D.english.vocabulary.map(x=>x.id),completed=[...D.english.sentences.map(x=>'sentence:'+x.id),...D.english.readings.map(x=>'reading:'+x.id),...D.english.writing.map(x=>'writing:'+x.id),...D.politics.materials.map(x=>'material:'+x.id)];
 const pref=raw.practice?.vocab||{},defaults=V.settings();
 s.practice={words:V.unpackWords(raw.practice?.words,D.english.vocabulary,D.english.vocabularyMeta.id),completed:Array.isArray(raw.practice?.completed)?[...new Set(raw.practice.completed.filter(id=>completed.includes(id)))]:[],vocab:{...defaults,book:['all','kaoyan','featured'].includes(pref.book)?pref.book:'all',letter:/^[A-Z]$/.test(pref.letter)?pref.letter:'all',query:typeof pref.query==='string'?pref.query.slice(0,80):'',group:Number.isInteger(pref.group)&&pref.group>=0&&pref.group<100000?pref.group:0,cursor:vocab.includes(pref.cursor)?pref.cursor:'',weak:pref.weak===true}};
 s.query=typeof raw.query==='string'?raw.query.slice(0,120):'';s.stars=raw.stars===true;
 return s;
}
const pack=s=>({...s,p:s.p.join('')});
const hostPack=s=>({...pack(s),z:1,f:s.p.map((_,i)=>s.f.includes(i)?'1':'0').join(''),t:s.t.map(n=>n?n.toString(36):'').join(','),w:Q.map(q=>s.w.includes(q.id)?'1':'0').join(''),practice:{...s.practice,words:V.packWords(s.practice.words,D.english.vocabulary,D.english.vocabularyMeta.id)}});
function hostData(w){return w?.privateContent?.study408||w?.study408||null;}
let stored=null;try{stored=JSON.parse(localStorage.getItem(KEY)||'null');}catch(_e){}
let S=unpack(hostData(window.openai?.widgetState)||stored),page=0,toast='',saveMessage='当前设备 · 可备份',answerOpen=false;
const cardTrail=[];
const drafts=new Map();let review={ids:[],index:0,show:false,mode:'weak',subject:'all'},quiz={items:[],index:0,selected:[],checked:false,correct:0,history:[],subject:'all',wrongOnly:false};
let searchTimer,vocabTimer,vocabComposing=false,labResult=null,labError='',labStep=0;
const labForms={sort:{array:'42,18,33,9,27,15',algorithm:'bubble'},binary:{array:'1,5,9,13,21,34,55',target:'21'},cache:{address:'0x12345678',bits:'32',block:'64',sets:'64',ways:'4'},page:{sequence:'7,0,1,2,0,3,0,4,2,3,0,3,2',capacity:'3',algorithm:'LRU'},subnet:{ip:'192.168.1.130',prefix:'26'},tcp:{rounds:'16',threshold:'8',eventRound:'8',eventKind:'timeout',model:'reno'},tangent:{function:'square',x:'1'},integral:{function:'square',a:'0',b:'1',steps:'24'},normal:{z:'1.96'}};
function save(){
 const snapshot=pack(S);let local=false;
 try{localStorage.setItem(KEY,JSON.stringify(snapshot));local=true;}catch(_e){}
 saveMessage=local?'已保存在当前设备':'当前会话记录 · 建议备份';
 if(window.openai?.setWidgetState){try{Promise.resolve(window.openai.setWidgetState({modelContent:{tool:'考研学习室',course:courseName(),subject:S.subject,currentKnowledge:D.points[S.selected]?.title,mastered:S.p.filter(x=>x===2).length,total:N},privateContent:{study408:hostPack(S)}})).then(()=>{saveMessage='学习记录已保存';const n=el('save-message');if(n)n.textContent=saveMessage;}).catch(()=>{});}catch(_e){}}
 const n=el('save-message');if(n)n.textContent=saveMessage;
}
const button=(text,action,value='',cls='',extra='')=>`<button type="button" class="s-btn ${cls}" data-action="${action}" data-value="${E(value)}" ${extra}>${text}</button>`;
const status=i=>`<span class="s-status" data-level="${S.p[i]}">${labels[S.p[i]]}</span>`;
function subjectOptions(value='all'){return `<option value="all" ${value==='all'?'selected':''}>全部分支</option>`+branches().map(s=>`<option value="${s.id}" ${value===s.id?'selected':''}>${s.name}</option>`).join('');}
function intro(eye,title,text,action=''){return `<div class="s-intro"><div><div class="s-eyebrow">${eye}</div><h1>${title}</h1><p>${text}</p></div>${action}</div>`;}
function render(preserve=true){
 let focus=null;if(preserve){const a=root.querySelector(':focus');if(a)focus={id:a.id,action:a.dataset.action,value:a.dataset.value,start:a.selectionStart,end:a.selectionEnd};}
 const nav=[['map','学习总览'],['vocabulary','词汇背诵'],['library','知识卡片'],['review','记忆复习'],['quiz','随堂练习'],['practice','专项训练'],['labs','交互实验室']];
 root.innerHTML=`<div class="s-shell"><header class="s-header"><div class="s-brand"><div class="s-logo" aria-hidden="true">研</div><div><strong>考研学习室</strong><div class="s-small">数学一 · 英语一 · 408 · 政治</div></div></div><div class="s-row"><span class="s-save"><span class="s-dot" aria-hidden="true"></span><span id="save-message">${E(saveMessage)}</span></span>${button('备份与恢复','nav','backup')}</div></header><div class="s-course-tabs" role="group" aria-label="考试科目">${button('全科总览','course','all','',`aria-pressed="${S.course==='all'}"`)}${D.courses.map(c=>button(c.name,'course',c.id,'',`aria-pressed="${S.course===c.id}"`)).join('')}</div><nav class="s-nav" aria-label="学习工具">${nav.map(([v,t])=>`<button type="button" data-action="nav" data-value="${v}" ${S.view===v?'aria-current="page"':''}>${t}</button>`).join('')}</nav>${S.view==='vocabulary'?'':progressView()}<main class="s-main">${toast?`<div class="s-toast" role="status">${E(toast)}</div>`:''}${S.view==='map'?mapView():S.view==='vocabulary'?vocabularyView():S.view==='library'?libraryView():S.view==='review'?reviewView():S.view==='quiz'?quizView():S.view==='practice'?practiceView():S.view==='labs'?labsView():backupView()}</main><footer class="s-footer"><span>${N}个核心知识点 · ${D.chapters.length}个章节 · ${Q.length}道原创选择题 · 离线可用</span><span>全科主干版 · 年度范围以正式大纲为准</span></footer></div>`;
 if(focus){const a=focus.id?el(focus.id):[...root.querySelectorAll('button[data-action]')].find(n=>n.dataset.action===focus.action&&n.dataset.value===focus.value);if(a){a.focus({preventScroll:true});if(typeof focus.start==='number'&&a.setSelectionRange)try{a.setSelectionRange(focus.start,focus.end);}catch(_e){}}}
}
function progressMeter(stats,label,cls=''){
 return `<progress class="s-progress-meter ${cls}" max="${stats.total||1}" value="${stats.mastered}" aria-label="${E(label)}" aria-valuetext="已掌握 ${stats.mastered}/${stats.total} 个知识点">${stats.mastered}/${stats.total}</progress>`;
}
function progressView(){
 const stats=K.progressSummary(D,S.p,{course:S.course}),all=K.progressSummary(D,S.p);
 return `<section class="s-progress-summary" aria-label="学习进度"><div class="s-row s-between"><strong>${E(courseName())} · 已掌握进度</strong><span class="s-progress-value" role="status" aria-live="polite" aria-atomic="true">${stats.percent}% · ${stats.mastered}/${stats.total}</span></div>${progressMeter(stats,courseName()+'已掌握进度')}<div class="s-progress-meta"><span>已掌握 ${stats.mastered} · 学习中 ${stats.learning} · 未学习 ${stats.unread}</span><span>${S.course==='all'?'完成比例按知识卡自评掌握度统计':'全科已掌握 '+all.mastered+'/'+all.total+' · '+all.percent+'%'}</span></div></section>`;
}
function mapView(){
 const pool=D.points.map((p,i)=>({p,i})).filter(({p})=>belongs(p)),mastered=pool.filter(({i})=>S.p[i]===2).length,learning=pool.filter(({i})=>S.p[i]===1).length,current=course(S.course);
 const courses=`<div class="s-subjects s-course-cards">${D.courses.map(c=>{const ids=D.points.map((p,i)=>subj(p.subject).course===c.id?i:-1).filter(i=>i>=0),done=ids.filter(i=>S.p[i]===2).length;return `<button type="button" class="s-subject s-course-${c.id}" data-action="course" data-value="${c.id}" aria-label="进入${c.name}，已掌握${done}个，共${ids.length}个"><span class="s-eyebrow">${c.code}</span><span class="s-subject-title">${c.name}</span><span class="s-subject-count"><strong>${done}</strong><span class="s-small">/ ${ids.length} 已掌握</span></span><span class="s-small s-course-percent">${Math.round(done/ids.length*1000)/10}% 完成</span>${progressMeter({mastered:done,total:ids.length},c.name+'已掌握进度')}<span class="s-small">${c.tag}</span></button>`;}).join('')}</div>`;
 const overview=current?`<div class="s-row s-between s-section-heading"><h2>${current.name}知识地图</h2><div class="s-legend">${labels.map((l,i)=>`<span class="s-status" data-level="${i}">${l}</span>`).join('')}</div></div><div class="s-map s-full-map">${branches().map(s=>`<section class="s-map-col s-${s.id}"><h3>${E(s.short)}<span class="s-small">${D.chapters.filter(c=>c.subject===s.id).length}章</span></h3>${D.chapters.filter(c=>c.subject===s.id).map(c=>{const ids=D.points.map((p,i)=>p.chapter===c.id?i:-1).filter(i=>i>=0),done=ids.filter(i=>S.p[i]===2).length;return `<details class="s-chapter"><summary>${E(c.title)} <span class="s-small">${done}/${ids.length} · ${Math.round(done/ids.length*1000)/10}%</span></summary>${progressMeter({mastered:done,total:ids.length},c.title+'已掌握进度','s-chapter-meter')}<div class="s-chapter-items">${ids.map(i=>`<button type="button" class="s-node" data-level="${S.p[i]}" data-action="point" data-value="${i}" aria-label="${E(D.points[i].title)}，${labels[S.p[i]]}"><span class="s-node-dot" aria-hidden="true"></span><span>${E(D.points[i].title)}</span></button>`).join('')}</div></details>`;}).join('')}</section>`).join('')}</div>`:`<h2 class="s-section-heading">四门科目，各有学习路径。</h2><div class="s-training-grid">${D.courses.map(c=>`<section class="s-panel"><div class="s-row s-between"><h3>${c.name}</h3><span class="s-small">${D.chapters.filter(ch=>subj(ch.subject).course===c.id).length}章</span></div><p class="s-small s-gap">${c.description}</p><ol class="s-route">${c.route.map(x=>`<li>${E(x)}</li>`).join('')}</ol>${button('进入'+c.name+' →','course',c.id)}</section>`).join('')}</div>`;
 return intro('YOUR STUDY ROOM',current?'把'+current.name+'，学成一张网。':'一间学习室，串起四门考试。',`${current?current.name:'全科'}已掌握 ${mastered}/${pool.length} 个知识点，${learning} 个正在学习。先选科目，再按章节理解、回忆和练习。`,current?.id==='english'?button('开始词汇背诵 →','nav','vocabulary','s-btn-primary'):button('开始记忆复习 →','quick-review','','s-btn-primary'))+(current?'':courses)+`<div class="s-notice s-scope-note">${current?.id==='politics'?'政治模块提供基础理论、历史线索与材料方法；年度时政和大纲变动请按目标年份核对官方资料。':current?.id==='english'?`英语专项含${D.english.vocabulary.length}个词汇条目（含原180精选）、${D.english.sentences.length}个原创长难句、${D.english.readings.length}篇原创短文和${D.english.writing.length}个写作任务；词库来源见专项说明，原创训练不是历年真题全集。`:'全科主干版：提供知识体系和原创训练，覆盖范围与实际数量透明；不代替教材全文、完整词表或年度考试大纲。'}</div>`+overview+`<details class="s-scope"><summary>覆盖范围、年度资料与学习记录</summary><p>基础内容版本：${D.updated}。数学一按高等数学、线性代数、概率统计组织；英语一按词句、阅读、翻译写作组织；408保留原四科；政治按基础理论与时政材料方法组织。没有收录商业教辅全文或完整历年真题，不声称穷尽所有考点。</p><p>年度范围、考试安排和正式资料请核对<a href="https://yz.chsi.com.cn/" target="_blank" rel="noopener noreferrer">中国研究生招生信息网</a>及教育部教育考试院、正式考试大纲。本站无自动抓取时政和在线评分；原创阅读不等同正式试卷篇幅。</p><p>学习进度保存在本设备或对话宿主支持的状态中，不同浏览器、扩展和网页不会自动同步。可导入旧408备份，并用新版JSON迁移四科记录；笔记单条500字、总计2000字。专项写作与材料回答的草稿仅留在本次会话，重要内容请自行复制。</p><p>建议先建立章节框架，再做主动回忆与错题复盘；政治多选以完整答案集合判分，练习结果不预测考试分数。</p></details>`;
}
function vocabularyView(){return intro('VOCABULARY RECITATION','英语词汇背诵','选词书与分组，先回忆再翻面；已记住数量与背诵位置自动保存。')+V.render({D,S,E,B:button});}
function practiceView(){return intro('FOCUSED PRACTICE',courseName()+' · 把理解变成输出。','用专项练习训练词句、阅读、写作与材料分析。参考答案用于核对，不代替教师批改。')+P.render({D,S,E,B:button});}
function filtered(){const q=S.query.trim().toLowerCase();return D.points.map((p,i)=>({p,i})).filter(({p,i})=>belongs(p)&&(S.subject==='all'||p.subject===S.subject)&&(S.chapter==='all'||p.chapter===S.chapter)&&(S.filter==='all'||S.p[i]===Number(S.filter))&&(!S.stars||S.f.includes(i))&&(!q||[p.title,p.core,p.formula,p.trap,chapter(p.chapter).title,subj(p.subject).name].join(' ').toLowerCase().includes(q)));}
function libraryView(){
 const results=filtered(),pages=Math.max(1,Math.ceil(results.length/8));page=Math.min(page,pages-1);
 if(results.length&&!results.some(x=>x.i===S.selected))S.selected=results[page*8].i;
 const chosen=results.length?D.points[S.selected]:null;
 return intro('KNOWLEDGE LIBRARY','每个知识点，都有落点。','读概念、看条件、查易错，再合上答案试着回忆。搜索覆盖标题、正文、公式和章节。')+
 `<div class="s-controls"><label class="s-field s-field-wide" for="knowledge-search">搜索知识点<input id="knowledge-search" type="search" placeholder="试试：极限、长难句、TCP、矛盾" value="${E(S.query)}" maxlength="120" autocomplete="off"></label><label class="s-field" for="subject-filter">分支<select id="subject-filter">${subjectOptions(S.subject)}</select></label><label class="s-field" for="chapter-filter">章节<select id="chapter-filter"><option value="all">全部章节</option>${D.chapters.filter(c=>(S.course==='all'||subj(c.subject).course===S.course)&&(S.subject==='all'||c.subject===S.subject)).map(c=>`<option value="${c.id}" ${S.chapter===c.id?'selected':''}>${E(c.title)}</option>`).join('')}</select></label><label class="s-field" for="status-filter">掌握度<select id="status-filter"><option value="all">全部状态</option>${labels.map((l,i)=>`<option value="${i}" ${S.filter===String(i)?'selected':''}>${l}</option>`).join('')}</select></label>${button(S.stars?'★ 仅看收藏':'☆ 收藏','toggle-stars','','',`aria-pressed="${S.stars}"`)}${button('清除筛选','clear-filter')}</div>`+
 `<div class="s-library"><aside aria-label="知识点检索结果"><div class="s-results-meta" aria-live="polite"><span>找到 ${results.length} 个知识点</span><span>${page+1}/${pages}</span></div><div class="s-results">${results.slice(page*8,page*8+8).map(({p,i})=>`<button type="button" class="s-result" data-action="select-point" data-value="${i}" aria-pressed="${S.selected===i}"><strong>${S.f.includes(i)?'★ ':''}${E(p.title)}</strong><span class="s-result-meta">${status(i)}<span class="s-small">${E(subj(p.subject).short)}</span></span></button>`).join('')||'<div class="s-empty">没有匹配的知识点。试试更短的关键词，或清除筛选。</div>'}</div><div class="s-pagination">${button('← 上一页','list-page',page-1,'',page<=0?'disabled':'')}<span class="s-small">每页8项</span>${button('下一页 →','list-page',page+1,'',page>=pages-1?'disabled':'')}</div></aside><div class="s-detail">${chosen?detailView(S.selected):'<div class="s-panel s-empty">调整筛选条件后，在这里阅读知识卡片。</div>'}</div></div>`;
}
function relatedView(i){
 const related=K.relatedPoints(D,D.points[i].id);
 return `<section class="s-learning-links" aria-label="相关知识点"><h3>相关知识点</h3><div class="s-related-links">${related.map(p=>`<a href="#knowledge/${encodeURIComponent(p.id)}" data-action="related-point" data-value="${E(p.id)}" data-title="${E(p.title)}"><span>${E(p.title)}</span><small>${E(subj(p.subject).short)} · ${E(p.relationship)}</small></a>`).join('')}</div></section>`;
}
function resourceView(i){
 return `<section class="s-learning-links" aria-label="视频与课程"><h3>视频与课程</h3><div class="s-resource-links">${K.resourceLinks(D,D.points[i].id).map(link=>`<a class="s-btn" data-resource="${link.id}" href="${E(link.href)}" target="_blank" rel="noopener noreferrer">${E(link.label)} ↗<span class="s-sr-only">（新标签页）</span></a>`).join('')}</div><p class="s-small">点击后联网访问外部平台的搜索结果，可自行选择相关课程，平台可能需要登录。观看后请按自己的理解设置掌握度。</p></section>`;
}
function detailView(i){
 const p=D.points[i],note=drafts.has(i)?drafts.get(i):(S.n[i]||'');
 return `<article class="s-panel" aria-label="知识卡片"><div class="s-row s-between"><div class="s-row"><span class="s-badge">${E(subj(p.subject).name)}</span><span class="s-small">${E(chapter(p.chapter).title)}</span></div>${button(S.f.includes(i)?'★ 已收藏':'☆ 收藏','star',i,'',`aria-pressed="${S.f.includes(i)}"`)}</div>${cardTrail.length?button('← 返回上一张知识卡','card-back','','s-link-button'):''}<h2>${E(p.title)}</h2><div class="s-card-progress"><div class="s-row s-between"><span class="s-small">本章已掌握</span><span class="s-small">${K.progressSummary(D,S.p,{chapter:p.chapter}).mastered}/${K.progressSummary(D,S.p,{chapter:p.chapter}).total}</span></div>${progressMeter(K.progressSummary(D,S.p,{chapter:p.chapter}),chapter(p.chapter).title+'已掌握进度')}</div><section class="s-content-block"><div class="s-content-label">CORE / 核心概念</div><p>${E(p.core)}</p></section>${p.formula?`<section class="s-content-block"><div class="s-content-label">FORMULA / 公式与方法</div><div class="s-formula">${E(p.formula)}</div></section>`:''}<section class="s-content-block"><div class="s-content-label">WATCH OUT / 易错提醒</div><div class="s-trap">${E(p.trap)}</div></section><div class="s-question"><div class="s-content-label">RECALL / 试着不看答案回答</div><p>${E(p.question)}</p>${button(answerOpen?'收起参考答案':'查看参考答案','answer')}${answerOpen?`<div class="s-answer" aria-live="polite">${E(p.answer)}</div>`:''}</div><div class="s-mastery" aria-label="设置掌握度">${labels.map((l,v)=>button(l,'master',v,'',`aria-pressed="${S.p[i]===v}"`)).join('')}</div>${relatedView(i)}${resourceView(i)}<details class="s-note" ${drafts.has(i)?'open':''}><summary>我的笔记${S.n[i]?' · 已记录':''}</summary><label class="s-small" for="note-input">最多500字；全部笔记合计2000字</label><textarea id="note-input" maxlength="500" placeholder="写下推导、反例，或你自己的记忆方法。">${E(note)}</textarea><div class="s-row s-between">${button('保存笔记','save-note',i)}<span class="s-small">已保存 ${Object.values(S.n).reduce((a,v)=>a+v.length,0)}/2000 字</span></div></details></article>`;
}
function reviewView(){
 const active=review.ids.length&&review.index<review.ids.length;
 let body='';
 if(active){const i=review.ids[review.index],p=D.points[i];body=`<div class="s-panel s-center-card"><div class="s-row s-between"><span class="s-badge">${E(subj(p.subject).short)} · ${E(chapter(p.chapter).title)}</span><span class="s-small s-mono">${review.index+1} / ${review.ids.length}</span></div><div class="s-flash"><div class="s-content-label">${review.show?'ANSWER / 参考回答':'RECALL / 先回忆，再翻面'}</div><h2>${E(p.question)}</h2>${review.show?`<div class="s-reveal"><p>${E(p.answer)}</p>${p.formula?`<div class="s-formula" style="margin-top:14px">${E(p.formula)}</div>`:''}<p class="s-small" style="margin-top:12px">易错：${E(p.trap)}</p></div>`:button('翻开答案','review-flip','','s-btn-primary')}</div>${review.show?`<div class="s-review-actions">${button('忘记了 · 今天再看','review-rate','0')}${button('需巩固 · 1天后','review-rate','1')}${button('记住了 · 4天后','review-rate','2','','')}</div>`:'<p class="s-small">先完整作答，再用三个按钮评价自己。这里的评价会更新掌握度。</p>'}</div>`;}
 else body=`<div class="s-panel s-center-card s-empty"><h2>${review.ids.length?'本轮复习结束':'让回忆先于阅读。'}</h2><p style="margin:12px 0 20px">${review.ids.length?'记录已更新。可重新选择范围，开始下一轮。':'每轮最多10张卡片，可选未掌握、今日到期或收藏。'}</p>${button('开始一轮复习 →','review-start','','s-btn-primary')}</div>`;
 return intro('ACTIVE RECALL','把“看过”变成“想得起来”。','翻面后自评；复习间隔是轻量提醒，不代表经过验证的个体化记忆预测。')+`<div class="s-controls"><label class="s-field" for="review-subject">复习分支<select id="review-subject">${subjectOptions(review.subject)}</select></label><label class="s-field" for="review-mode">复习范围<select id="review-mode">${[['weak','未掌握'],['due','今日到期'],['stars','我的收藏'],['all','全部知识点']].map(([v,t])=>`<option value="${v}" ${review.mode===v?'selected':''}>${t}</option>`).join('')}</select></label>${button('开始 / 换一轮','review-start')}</div>${body}`;
}
function quizView(){
 const running=quiz.items.length&&quiz.index<quiz.items.length,bank=Q.filter(belongs),wrong=bank.filter(q=>S.w.includes(q.id)).length;
 const top=intro('PRACTICE & FEEDBACK','用一道题，找到一个盲点。',`${courseName()}范围有${bank.length}道原创题。单选或多选以题目标识为准；多选必须选全且无多选，提交后展示解析。`)+`<div class="s-controls"><label class="s-field" for="quiz-subject">练习分支<select id="quiz-subject">${subjectOptions(quiz.subject)}</select></label><label class="s-field" for="quiz-mode">练习范围<select id="quiz-mode"><option value="all" ${!quiz.wrongOnly?'selected':''}>全部题目</option><option value="wrong" ${quiz.wrongOnly?'selected':''}>仅错题（${wrong}）</option></select></label>${button('抽取一轮10题','quiz-start')}</div>`;
 if(!running)return top+`<div class="s-panel s-center-card s-empty"><h2>${quiz.items.length?'本轮答对 '+quiz.correct+' / '+quiz.items.length:'从检测理解开始。'}</h2><p class="s-gap">每题可跳转到对应知识点。答错加入错题，再次答对移出；练习成绩不预测正式考试分数。</p>${button('开始练习 →','quiz-start','','s-btn-primary')}<p class="s-small s-gap">全科累计作答 ${S.attempts} 次 · 答对 ${S.correct} 次 · 当前科目待复习错题 ${wrong} 道</p></div>`;
 const q=Q.find(x=>x.id===quiz.items[quiz.index]),answer=Array.isArray(q.answer)?q.answer:[q.answer],selected=Array.isArray(quiz.selected)?quiz.selected:[],correct=K.grade(answer,selected),multi=answer.length>1;
 return top+`<section class="s-panel s-center-card" aria-label="选择题"><div class="s-row s-between"><span class="s-badge">${E(subj(q.subject).name)} · ${multi?'多选题':'单选题'}</span><span class="s-small s-mono">${quiz.index+1} / ${quiz.items.length} · 已答对 ${quiz.correct}</span></div><h2 class="s-gap">${E(q.question)}</h2>${multi?'<p class="s-small">请选择所有正确选项；漏选、多选均不得分。</p>':''}<div class="s-quiz-options">${q.options.map((o,i)=>`<button type="button" class="s-option ${selected.includes(i)?'is-chosen':''} ${quiz.checked&&answer.includes(i)?'is-correct':''} ${quiz.checked&&selected.includes(i)&&!answer.includes(i)?'is-wrong':''}" data-action="quiz-option" data-value="${i}" aria-pressed="${selected.includes(i)}" ${quiz.checked?'disabled':''}><span>${String.fromCharCode(65+i)}</span><span>${E(o)}${quiz.checked&&answer.includes(i)?' ✓':''}${quiz.checked&&selected.includes(i)&&!answer.includes(i)?' ×':''}</span></button>`).join('')}</div>${quiz.checked?`<div class="s-feedback" role="status"><strong>${correct?'回答正确':'这题需要再巩固'} · 正确答案 ${answer.map(i=>String.fromCharCode(65+i)).join('、')}</strong>${E(q.explanation)}</div><div class="s-row s-between">${button('复习对应知识点','point',pointIndex(q.point))}${button(quiz.index===quiz.items.length-1?'查看本轮结果':'下一题 →','quiz-next','','s-btn-primary')}</div>`:button('检查答案','quiz-check','','s-btn-primary',!selected.length?'disabled':'')}</section>`;
}

const labNames={tangent:['导数与切线','数学一 · 高等数学'],integral:['定积分与近似','数学一 · 高等数学'],normal:['标准正态分布','数学一 · 概率统计'],sort:['排序过程','数据结构'],binary:['折半查找','数据结构'],cache:['Cache地址','计算机组成'],page:['页面置换','操作系统'],subnet:['子网划分','计算机网络'],tcp:['TCP窗口','计算机网络']};
function inputField(id,label,value,type='text',extra=''){return `<label class="s-field" for="${id}">${label}<input id="${id}" name="${id}" value="${E(value)}" type="${type}" ${extra}></label>`;}
function selectField(id,label,value,options){return `<label class="s-field" for="${id}">${label}<select id="${id}" name="${id}">${options.map(o=>{const [v,t]=Array.isArray(o)?o:[o,o];return `<option value="${E(v)}" ${String(value)===String(v)?'selected':''}>${E(t)}</option>`;}).join('')}</select></label>`;}
function numbers(text){const a=String(text).trim().split(/[\s,，;；]+/);if(!a[0])throw new Error('请先输入数字序列');const n=a.map(Number);if(n.some(x=>!Number.isFinite(x)))throw new Error('序列包含无法识别的数');return n;}
function runLab(read=false){
 const f=labForms[S.lab];
 if(read)for(const k of Object.keys(f)){const n=el('lab-'+k);if(n)f[k]=n.value;}
 labError='';labStep=0;
 try{
  for(const k of ['target','bits','block','sets','ways','capacity','prefix','rounds','threshold','eventRound','x','a','b','steps','z'])if(k in f&&!String(f[k]).trim())throw new Error('请填写完整的数值参数');
  if(S.lab==='tangent')labResult=K.tangent(f.function,Number(f.x));
  if(S.lab==='integral')labResult=K.integrate(f.function,Number(f.a),Number(f.b),Number(f.steps));
  if(S.lab==='normal')labResult={probability:K.normalProbability(Number(f.z))};
  if(S.lab==='sort')labResult=C.sortTrace(numbers(f.array),f.algorithm);
  if(S.lab==='binary')labResult={...C.binaryTrace(numbers(f.array),Number(f.target)),array:numbers(f.array),target:Number(f.target)};
  if(S.lab==='cache')labResult=C.cacheAddress(f.address,Number(f.bits),Number(f.block),Number(f.sets));
  if(S.lab==='page')labResult=C.replacement(numbers(f.sequence),Number(f.capacity),f.algorithm);
  if(S.lab==='subnet')labResult=C.subnet(f.ip,Number(f.prefix));
  if(S.lab==='tcp'){labResult=C.tcpTrace(Number(f.rounds),Number(f.threshold),Number(f.eventRound),f.eventKind,f.model);labStep=labResult.length-1;}
 }catch(e){labResult=null;labError=e.message;}
}
function labsView(){
 const mathIds=['tangent','integral','normal'],available=Object.keys(labNames).filter(id=>S.course==='all'||S.course==='math'&&mathIds.includes(id)||S.course==='cs'&&!mathIds.includes(id));
 if(!available.length)return intro('INTERACTIVE LAB',courseName()+' · 用输出检验理解。','本科学习采用词句、阅读、写作或材料分析训练。')+button('进入专项训练 →','nav','practice','s-btn-primary');
 if(!available.includes(S.lab)){S.lab=available[0];labResult=null;labError='';labStep=0;}
 if(!labResult&&!labError)runLab();
 const f=labForms[S.lab];let fields=mathIds.includes(S.lab)?globalThis.KaoyanMathLab.fields(S.lab,f,inputField,selectField):'';
 if(S.lab==='sort')fields=inputField('lab-array','数字序列（逗号分隔，2～14项）',f.array)+selectField('lab-algorithm','排序算法',f.algorithm,[['bubble','冒泡排序'],['insertion','直接插入'],['selection','简单选择']]);
 if(S.lab==='binary')fields=inputField('lab-array','非递减有序序列（最多20项）',f.array)+inputField('lab-target','查找目标',f.target,'number');
 if(S.lab==='cache')fields=inputField('lab-address','主存字节地址（十进制或0x）',f.address)+selectField('lab-bits','地址位数',f.bits,[16,32,48,64])+selectField('lab-block','块大小 / 字节',f.block,[16,32,64,128,256])+selectField('lab-sets','组数',f.sets,[1,8,16,32,64,128,256])+selectField('lab-ways','每组行数',f.ways,[1,2,4,8]);
 if(S.lab==='page')fields=inputField('lab-sequence','页面引用序列（0～999，最多50项）',f.sequence)+selectField('lab-capacity','页框数',f.capacity,[1,2,3,4,5,6,7,8])+selectField('lab-algorithm','置换算法',f.algorithm,['FIFO','LRU','OPT']);
 if(S.lab==='subnet')fields=inputField('lab-ip','IPv4地址',f.ip)+inputField('lab-prefix','CIDR前缀长度 / 0～32',f.prefix,'number','min="0" max="32"');
 if(S.lab==='tcp')fields=inputField('lab-rounds','展示RTT轮数 / 4～24',f.rounds,'number','min="4" max="24"')+inputField('lab-threshold','初始门限 / MSS',f.threshold,'number','min="2" max="64"')+inputField('lab-eventRound','事件轮次（0表示无）',f.eventRound,'number','min="0" max="24"')+selectField('lab-eventKind','事件类型',f.eventKind,[['timeout','超时'],['dup','三次重复ACK'],['none','无事件']])+selectField('lab-model','教材模型',f.model,[['reno','Reno简化'],['tahoe','Tahoe简化']]);
 return intro('INTERACTIVE LAB','让抽象过程，动起来。','改变参数、逐步推进，观察状态如何变化。计算结果可用于核对自己的手算。')+`<div class="s-lab-menu" aria-label="实验选择">${Object.entries(labNames).filter(([id])=>available.includes(id)).map(([id,[name]])=>button(name,'lab-select',id,'',`aria-pressed="${S.lab===id}"`)).join('')}</div><section class="s-panel"><div class="s-row s-between" style="margin-bottom:17px"><h2>${labNames[S.lab][0]}</h2><span class="s-badge">${labNames[S.lab][1]}</span></div><form id="lab-form" class="s-controls">${fields}<button type="submit" class="s-btn s-btn-primary">计算 / 重新开始</button></form>${labError?`<p class="s-error" role="alert">${E(labError)}</p>`:`<div class="s-lab-visual" aria-live="polite">${labVisual()}</div>`}</section>`;
}
function labSteps(){return !labResult?[]:Array.isArray(labResult)?labResult:labResult.steps||[];}
function stepper(text){const len=labSteps().length;return `<div class="s-stepper"><div class="s-row">${button('← 上一步','lab-step',labStep-1,'',labStep<=0?'disabled':'')}${button('下一步 →','lab-step',labStep+1,'s-btn-primary',labStep>=len-1?'disabled':'')}${button('到最后','lab-step',len-1,'',labStep>=len-1?'disabled':'')}</div><span class="s-small s-mono">${labStep+1} / ${len}</span></div><p class="s-notice" style="margin-top:12px">${E(text)}</p>`;}
function plotWidth(){return Math.max(230,Math.min(820,root.clientWidth-(root.clientWidth<560?62:92)));}
function labVisual(){
 const f=labForms[S.lab],r=labResult;
 if(['tangent','integral','normal'].includes(S.lab))return globalThis.KaoyanMathLab.visual(S.lab,f,r,plotWidth());
 if(S.lab==='sort'){
  const z=r[labStep],w=plotWidth(),h=200,left=30,right=10,top=18,bottom=32,min=Math.min(0,...z.values),max=Math.max(0,...z.values),range=max-min||1,iy=v=>h-bottom-(v-min)/range*(h-top-bottom),zero=iy(0),bw=(w-left-right)/z.values.length;
  return `<svg class="s-lab-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="排序第${labStep+1}步，序列${E(z.values.join('，'))}"><line x1="${left}" y1="${zero}" x2="${w-right}" y2="${zero}" stroke="var(--s-line)"/><text x="${left-8}" y="${zero+4}" text-anchor="end" fill="var(--s-muted)" font-size="11">0</text>${z.values.map((v,i)=>{const x=left+i*bw+bw*.12,y=iy(v),active=z.active.includes(i),label=(bw>=30||i%2===0)?`<text x="${x+bw*.38}" y="${v>=0?Math.max(12,y-6):Math.min(h-8,y+15)}" text-anchor="middle" fill="var(--s-ink)" font-size="12">${v}</text>`:'';return `<rect x="${x}" y="${Math.min(y,zero)}" width="${bw*.76}" height="${Math.max(2,Math.abs(y-zero))}" rx="3" fill="${active?'var(--s-accent)':'var(--s-soft)'}"/>${label}`;}).join('')}</svg><div class="s-formula" style="margin-top:10px">当前序列：${E(z.values.join('，'))}</div>${stepper(z.text)}<p class="s-small" style="margin-top:10px">强调色表示本步比较或移动的位置。插入排序移动期间，待插入值保存在临时变量中。</p>`;
 }
 if(S.lab==='binary'){
  const z=r.steps[labStep];return `<div class="s-key-values"><div><p>目标值</p><strong class="s-mono">${r.target}</strong></div><div><p>当前区间（下标从0）</p><strong class="s-mono">[${z.low}, ${z.high}]</strong></div><div><p>中点下标</p><strong class="s-mono">${z.mid<0?'无':z.mid}</strong></div></div><div class="s-array">${r.array.map((v,i)=>`<div class="s-cell ${i===z.mid?'s-mid':''} ${i<z.low||i>z.high?'s-out':''}">${v}<small>i=${i}</small></div>`).join('')}</div>${stepper(z.text)}<p class="s-small" style="margin-top:10px">中点向下取整，采用闭区间；灰淡位置已排除。存在重复值时返回找到的某个位置。</p>`;
 }
 if(S.lab==='cache'){
  let cursor=0;const segments=[['标记',r.bits.tag],['组号',r.bits.index],['块内偏移',r.bits.offset]].map(([name,bits])=>{const v=r.binary.slice(cursor,cursor+bits);cursor+=bits;return {name,bits,v};}).filter(x=>x.bits>0);
  return `<div class="s-bits" aria-label="地址字段划分">${segments.map(s=>`<div class="s-bit" style="flex:${s.bits}"><strong>${s.name}</strong><small>${s.bits}位</small><div class="s-mono" style="font-size:12px;margin-top:7px">${s.v}</div></div>`).join('')}</div><div class="s-key-values"><div><p>标记（十六进制）</p><strong class="s-mono">${r.tagHex}</strong></div><div><p>映射组号</p><strong class="s-mono">${r.index}</strong></div><div><p>块内字节偏移</p><strong class="s-mono">${r.offset}</strong></div></div><div class="s-formula">主存块号 = ${r.blockNumber}\n组号 = 主存块号 mod ${f.sets} = ${r.index}\n数据容量 = ${f.sets}组 × ${f.ways}行/组 × ${f.block}字节 = ${Number(f.sets)*Number(f.ways)*Number(f.block)}字节</div><p class="s-small" style="margin-top:13px">按字节编址，块大小和组数为2的幂。容量只计数据，不含标记、有效位、脏位和替换信息；一组时组号字段为0位。</p>`;
 }
 if(S.lab==='page'){
  const steps=r.steps,now=steps[labStep],capacity=Number(f.capacity);
  return `<div class="s-key-values"><div><p>当前访问页面</p><strong class="s-mono">${now.page}</strong></div><div><p>到此缺页次数</p><strong class="s-mono">${now.faults}</strong></div><div><p>本步结果</p><strong>${now.fault?(now.replaced===null?'缺页 · 装入空框':'缺页 · 淘汰'+now.replaced):'命中'}</strong></div></div><div class="s-table-wrap"><table class="s-table s-mono"><caption class="s-small" style="text-align:left;padding-bottom:8px">从左到右访问；— 表示尚未发生；空框记为∅</caption><thead><tr><th scope="col">访问页</th>${steps.map((s,i)=>`<th scope="col" ${i===labStep?'style="background:var(--s-soft)"':''}>${s.page}</th>`).join('')}</tr></thead><tbody>${Array.from({length:capacity},(_,j)=>`<tr><th scope="row">页框${j}</th>${steps.map((s,i)=>`<td ${i===labStep?'style="background:var(--s-soft)"':''}>${i<=labStep?(s.frames[j]??'∅'):'—'}</td>`).join('')}</tr>`).join('')}<tr><th scope="row">缺页</th>${steps.map((s,i)=>`<td class="${i<=labStep&&s.fault?'s-fault':''}">${i<=labStep?(s.fault?'×':'✓'):'—'}</td>`).join('')}</tr></tbody></table></div>${stepper(now.fault?'缺页需要装入页面；若无空框，按所选算法决定淘汰对象。':'当前页面已驻留，不产生缺页；LRU更新近期次序，FIFO不更新入队次序。')}<p class="s-small" style="margin-top:10px">FIFO看装入先后，LRU看过去访问，OPT看未来下一次访问。假设初始页框全空，不计预取。</p>`;
 }
 if(S.lab==='subnet'){
  const pre=Number(f.prefix);return `<div class="s-bits" aria-label="IPv4网络位与主机位">${pre?`<div class="s-bit" style="flex:${pre}"><strong>网络前缀 ${pre}位</strong><span class="s-mono" style="font-size:12px">${r.binary.slice(0,pre)}</span></div>`:''}${pre<32?`<div class="s-bit" style="flex:${32-pre}"><strong>主机部分 ${32-pre}位</strong><span class="s-mono" style="font-size:12px">${r.binary.slice(pre)}</span></div>`:''}</div><div class="s-table-wrap"><table class="s-table"><tbody>${[['网络地址',r.network+'/'+pre],['子网掩码',r.mask],['最高地址',r.broadcast],['首个可用地址',r.first],['末个可用地址',r.last],['可用地址数量',r.hosts.toLocaleString('zh-CN')]].map(([k,v])=>`<tr><th scope="row">${k}</th><td class="s-mono">${v}</td></tr>`).join('')}</tbody></table></div><p class="s-small" style="margin-top:13px">${E(r.note)}。最高地址在普通子网中是定向广播地址；特殊前缀不按普通广播语义处理。</p>`;
 }
 if(S.lab==='tcp'){
  const all=r,shown=all.slice(0,labStep+1),cur=all[labStep],w=plotWidth(),h=245,L=42,R=17,T=25,B=36,ceil=Math.ceil(Math.max(...all.map(x=>Math.max(x.cwnd,x.ssthresh)))/4)*4,x=n=>L+(n-1)/(all.length-1)*(w-L-R),y=n=>h-B-n/ceil*(h-T-B);
  const path=key=>shown.map(v=>`${x(v.round)},${y(v[key])}`).join(' ');
  const xticks=Array.from(new Set([1,...Array.from({length:4},(_,i)=>Math.round(1+(all.length-1)*(i+1)/4))]));
  return `<div class="s-row s-between"><div class="s-small">窗口 / MSS</div><div class="s-row s-small"><span>实线：cwnd</span><span>虚线：ssthresh</span></div></div><svg class="s-lab-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="TCP拥塞窗口，当前第${cur.round}轮，cwnd=${cur.cwnd} MSS，门限${cur.ssthresh} MSS">${Array.from({length:5},(_,i)=>{const v=ceil*i/4;return `<line x1="${L}" y1="${y(v)}" x2="${w-R}" y2="${y(v)}" stroke="var(--s-line)"/><text x="${L-9}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="var(--s-muted)">${v}</text>`;}).join('')}${xticks.map(v=>`<text x="${x(v)}" y="${h-12}" text-anchor="middle" font-size="11" fill="var(--s-muted)">${v}</text>`).join('')}<polyline points="${path('ssthresh')}" fill="none" stroke="var(--s-muted)" stroke-width="1.5" stroke-dasharray="5 4"/><polyline points="${path('cwnd')}" fill="none" stroke="var(--s-accent)" stroke-width="2.5"/>${shown.map(v=>`<circle cx="${x(v.round)}" cy="${y(v.cwnd)}" r="${v.event==='none'?3:5}" fill="${v.event==='none'?'var(--s-accent)':'var(--s-bad)'}"/>`).join('')}<text x="${w-R}" y="${h-1}" text-anchor="end" fill="var(--s-muted)" font-size="11">RTT轮次</text></svg><div class="s-key-values"><div><p>第${cur.round}轮窗口</p><strong class="s-mono">${cur.cwnd} MSS</strong></div><div><p>本轮门限</p><strong class="s-mono">${cur.ssthresh} MSS</strong></div><div><p>轮末事件</p><strong>${cur.event==='timeout'?'超时':cur.event==='dup'?'三重复ACK':'无'}</strong></div></div>${stepper(cur.event==='none'?cur.phase+'：本轮未设置丢包事件。':'事件在本轮末更新门限和窗口，影响下一轮。')}<p class="s-small" style="margin-top:12px">离散RTT教学模型：无接收窗口限制，门限处切换阶段；门限按当前cwnd折半且至少2。Reno三重复ACK后省略临时膨胀，直接展示恢复后的门限窗口；不等同完整RFC实现。</p>`;
 }
 return '';
}
function backupView(){
 return intro('YOUR LEARNING DATA','把进度，留在自己手里。','备份包含掌握度、复习日期、收藏、笔记和错题。导入采用合并，不会清空当前记录。')+`<section class="s-panel s-backup"><h2>导出学习备份</h2><p class="s-small" style="margin-top:7px">复制文本或下载JSON文件。对话与浏览器扩展使用同一格式，可手动迁移。</p><label class="s-small" for="backup-output" style="display:block;margin-top:12px">备份内容</label><textarea id="backup-output" readonly spellcheck="false">${E(JSON.stringify({app:'kaoyan-study-room',schema:2,dataset:VERSION,total:N,pointIds:D.points.map(p=>p.id),created:new Date().toISOString(),state:pack(S)}))}</textarea><div class="s-row">${button('复制备份','copy-backup','','s-btn-primary')}${button('下载JSON','download-backup')}</div><hr style="border:0;border-top:1px solid var(--s-line);margin:24px 0"><h2>导入并合并</h2><label class="s-field" for="backup-file" style="margin-top:12px">选择备份文件<input type="file" id="backup-file" accept="application/json,.json"></label><label class="s-small" for="backup-input" style="display:block;margin-top:12px">或者粘贴JSON备份</label><textarea id="backup-input" maxlength="524288" placeholder="粘贴本工具导出的JSON"></textarea>${button('校验并合并记录','import-backup','','s-btn-primary')}<p class="s-small" style="margin-top:12px">相同知识点取较高掌握度，收藏与错题取并集；冲突笔记保留当前笔记。不同内容版本需要先核对，无法识别的备份不会写入。</p></section>`;
}
function switchCourse(v){
 if(v!=='all'&&!course(v))return false;
 S.course=v;S.subject='all';S.chapter='all';S.query='';S.filter='all';S.stars=false;page=0;answerOpen=false;
 S.selected=Math.max(0,D.points.findIndex(p=>belongs(p)));review.ids=[];review.subject='all';quiz.items=[];quiz.subject='all';quiz.selected=[];quiz.checked=false;labResult=null;labError='';V.reset();
 if(S.view==='vocabulary'&&v!=='english')S.view='map';
 return true;
}
function openPoint(i){
 if(!Number.isInteger(i)||!D.points[i])return;
 const p=D.points[i];S.view='library';S.subject=p.subject;S.chapter=p.chapter;S.query='';S.filter='all';S.stars=false;S.selected=i;page=0;answerOpen=false;save();render();
}
function startReview(){
 const pool=D.points.map((p,i)=>({p,i})).filter(({p,i})=>belongs(p)&&(review.subject==='all'||p.subject===review.subject)&&(review.mode==='all'||review.mode==='weak'&&S.p[i]<2||review.mode==='stars'&&S.f.includes(i)||review.mode==='due'&&S.t[i]>0&&S.t[i]<=today()));
 review.ids=shuffle(pool.map(x=>x.i)).slice(0,10);review.index=0;review.show=false;
 if(!review.ids.length)toast=review.mode==='due'?'今天没有到期卡片，可以改选“未掌握”继续学习。':'当前范围没有可复习卡片，请调整科目或范围。';
 render();
}
function startQuiz(){
 const pool=Q.filter(q=>belongs(q)&&(quiz.subject==='all'||q.subject===quiz.subject)&&(!quiz.wrongOnly||S.w.includes(q.id)));
 quiz.items=shuffle(pool.map(q=>q.id)).slice(0,10);quiz.index=0;quiz.selected=[];quiz.checked=false;quiz.correct=0;quiz.history=[];
 if(!quiz.items.length)toast='当前范围没有题目。错题会在作答错误后自动加入。';render();
}
function importBackup(text){
 if(text.length>524288)throw new Error('备份过大，未导入');
 const b=JSON.parse(text),incoming=unpack({...K.decodeBackup(b,D.points.map(p=>p.id),Q.map(q=>q.id)),practice:b.state.practice});
 const merged=unpack(K.mergeProgress(S,incoming));
 merged.practice={...S.practice,words:[...new Set([...S.practice.words,...incoming.practice.words])],completed:[...new Set([...S.practice.completed,...incoming.practice.completed])]};
 merged.view='backup';S=merged;drafts.clear();save();toast='备份已校验并合并，旧408记录按原知识点保留。冲突笔记保留当前内容；超出2000字的新增笔记不合并，请保留原备份。';render();
}
root.addEventListener('click',async event=>{
 const b=event.target.closest('button[data-action],a[data-action]');if(!b||!root.contains(b)||b.disabled)return;
 if(b.tagName==='A'){if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();}
 const a=b.dataset.action,v=b.dataset.value;toast='';
 if(['course','nav','subject','point','select-point'].includes(a))cardTrail.length=0;
 if(a==='related-point'){const i=pointIndex(v);if(i<0)return;cardTrail.push({course:S.course,subject:S.subject,chapter:S.chapter,query:S.query,filter:S.filter,stars:S.stars,selected:S.selected,listPage:page});if(cardTrail.length>30)cardTrail.shift();openPoint(i);root.querySelector('.s-detail')?.scrollIntoView({block:'start'});root.querySelector('[data-action="card-back"]')?.focus({preventScroll:true});return;}
 if(a==='card-back'){const route=cardTrail.pop();if(!route)return;const {listPage,...fields}=route;Object.assign(S,fields,{view:'library'});page=listPage;answerOpen=false;save();render();root.querySelector('.s-detail')?.scrollIntoView({block:'start'});return;}
 const practiceAction=S.view==='vocabulary'?V.action(a,v,S,D):P.action(a,v,S,D);if(practiceAction){if(practiceAction.save)save();render();return;}
 if(a==='course'){
  if(!switchCourse(v))return;
  save();render();return;
 }
 if(a==='nav'){if(v==='vocabulary'&&S.course!=='english')switchCourse('english');V.reset();S.view=v;save();render();return;}
 if(a==='subject'){S.view='library';S.subject=v;S.chapter='all';S.query='';S.filter='all';S.stars=false;page=0;save();render();return;}
 if(a==='point'){openPoint(Number(v));return;}
 if(a==='select-point'){S.selected=Number(v);answerOpen=false;save();render();return;}
 if(a==='toggle-stars'){S.stars=!S.stars;page=0;save();render();return;}
 if(a==='clear-filter'){S.subject='all';S.chapter='all';S.query='';S.filter='all';S.stars=false;page=0;save();render();return;}
 if(a==='list-page'){page=Number(v);const z=filtered()[page*8];if(z)S.selected=z.i;answerOpen=false;save();render();return;}
 if(a==='answer'){answerOpen=!answerOpen;render();return;}
 if(a==='star'){const i=Number(v);S.f=S.f.includes(i)?S.f.filter(x=>x!==i):[...S.f,i];save();render();return;}
 if(a==='master'){const level=Number(v);if(![0,1,2].includes(level))return;S.p[S.selected]=level;S.t[S.selected]=level?today()+(level===2?4:1):0;save();render();return;}
 if(a==='save-note'){
  const i=Number(v),text=el('note-input').value.trim(),other=Object.entries(S.n).filter(([k])=>Number(k)!==i).reduce((n,[,t])=>n+t.length,0);
  if(other+text.length>2000){toast='笔记总计超过2000字，未覆盖原笔记。可先导出备份，再精简部分笔记。';render();return;}
  if(text)S.n[i]=text;else delete S.n[i];drafts.delete(i);save();toast='笔记已保存。';render();return;
 }
 if(a==='quick-review'){S.view='review';review.mode='weak';review.subject='all';save();startReview();return;}
 if(a==='review-start'){startReview();return;}
 if(a==='review-flip'){review.show=true;render();root.querySelector('[data-action="review-rate"]')?.focus({preventScroll:true});return;}
 if(a==='review-rate'){
  if(!review.show)return;const i=review.ids[review.index],rate=Number(v);S.p[i]=rate===2?2:1;S.t[i]=today()+(rate===2?4:rate===1?1:0);review.index++;review.show=false;save();render();return;
 }
 if(a==='quiz-start'){startQuiz();return;}
 if(a==='quiz-option'){if(!quiz.checked){const q=Q.find(q=>q.id===quiz.items[quiz.index]),i=Number(v);if(Array.isArray(q?.answer)&&q.answer.length>1)quiz.selected=quiz.selected.includes(i)?quiz.selected.filter(x=>x!==i):[...quiz.selected,i];else quiz.selected=[i];render();}return;}
 if(a==='quiz-check'){
  if(quiz.checked||!quiz.selected.length)return;const q=Q.find(q=>q.id===quiz.items[quiz.index]);if(!q)return;
  const ok=K.grade(q.answer,quiz.selected);quiz.checked=true;quiz.correct+=Number(ok);quiz.history.push({id:q.id,ok});S.attempts++;S.correct+=Number(ok);
  S.w=ok?S.w.filter(id=>id!==q.id):[...new Set([...S.w,q.id])];save();render();root.querySelector('[data-action="quiz-next"]')?.focus({preventScroll:true});return;
 }
 if(a==='quiz-next'){quiz.index++;quiz.selected=[];quiz.checked=false;render();return;}
 if(a==='lab-select'){S.lab=v;labResult=null;labError='';labStep=0;save();render();return;}
 if(a==='lab-step'){labStep=Math.max(0,Math.min(labSteps().length-1,Number(v)));render();return;}
 if(a==='copy-backup'){
  const t=el('backup-output');try{if(!navigator.clipboard?.writeText)throw new Error('unavailable');await navigator.clipboard.writeText(t.value);toast='备份已复制。';render();}catch(_e){t.focus();t.select();saveMessage='已选中备份，请按Ctrl+C复制';const n=el('save-message');if(n)n.textContent=saveMessage;}return;
 }
 if(a==='download-backup'){
  const blob=new Blob([el('backup-output').value],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='kaoyan-learning-backup.json';root.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);return;
 }
 if(a==='import-backup'){try{importBackup(el('backup-input').value);}catch(e){toast='导入失败：'+(e instanceof SyntaxError?'JSON格式不正确。':e.message);render();}return;}
});
root.addEventListener('compositionstart',event=>{if(event.target.id==='vocab-search'){vocabComposing=true;clearTimeout(vocabTimer);}});
root.addEventListener('compositionend',event=>{if(event.target.id==='vocab-search'){vocabComposing=false;V.change(event.target.id,event.target.value,S);clearTimeout(vocabTimer);vocabTimer=setTimeout(()=>{save();render();},130);}});
root.addEventListener('input',event=>{
 const n=event.target;
 if(n.id==='vocab-search'){if(event.isComposing||vocabComposing)return;V.change(n.id,n.value,S);clearTimeout(vocabTimer);vocabTimer=setTimeout(()=>{save();render();},130);return;}
 if(n.id==='practice-draft'){const count=P.input(n.value,D,S),counter=el('practice-word-count');if(counter)counter.textContent='当前 '+count+' 个英文单词 · 本工具不自动批改或给分';}
 if(n.id==='knowledge-search'){S.query=n.value;page=0;clearTimeout(searchTimer);searchTimer=setTimeout(()=>{save();render();},130);}
 if(n.id==='note-input')drafts.set(S.selected,n.value);
});
root.addEventListener('change',async event=>{
 const n=event.target;toast='';
 if(n.id!=='vocab-search'&&V.change(n.id,n.value,S)){save();render();return;}
 if(n.id==='subject-filter'){S.subject=n.value;S.chapter='all';page=0;save();render();}
 if(n.id==='chapter-filter'){S.chapter=n.value;page=0;save();render();}
 if(n.id==='status-filter'){S.filter=n.value;page=0;save();render();}
 if(n.id==='review-subject'){review.subject=n.value;review.ids=[];render();}
 if(n.id==='review-mode'){review.mode=n.value;review.ids=[];render();}
 if(n.id==='quiz-subject'){quiz.subject=n.value;quiz.items=[];render();}
 if(n.id==='quiz-mode'){quiz.wrongOnly=n.value==='wrong';quiz.items=[];render();}
 if(n.id==='backup-file'){
  const file=n.files?.[0];if(!file)return;
  if(file.size>524288){toast='备份文件超过512KB，未读取。';render();return;}
  try{const text=await file.text();const input=el('backup-input');if(input){input.value=text;toast='备份已读入，请点击“校验并合并记录”。';const notice=document.createElement('p');notice.className='s-notice';notice.setAttribute('role','status');notice.textContent=toast;input.after(notice);}}catch(_e){toast='无法读取该文件，请改用粘贴。';render();}
 }
});
root.addEventListener('submit',event=>{if(event.target.id==='lab-form'){event.preventDefault();toast='';runLab(true);render();}});
root.addEventListener('keydown',event=>{if(event.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(event.target.tagName)){event.preventDefault();S.view='library';render();el('knowledge-search')?.focus();}});
window.addEventListener('openai:set_globals',event=>{
 const raw=hostData(event.detail?.globals?.widgetState);if(!raw)return;
 const next=unpack(raw);if(JSON.stringify(pack(next))===JSON.stringify(pack(S)))return;
 const courseChanged=next.course!==S.course;
 if(courseChanged){review.ids=[];review.subject='all';quiz.items=[];quiz.subject='all';quiz.selected=[];quiz.checked=false;}
 if(courseChanged||next.lab!==S.lab){labResult=null;labError='';labStep=0;}
 S=next;page=0;answerOpen=false;render();
});
let previousWidth=root.clientWidth;
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{
 const width=root.clientWidth;if(Math.abs(width-previousWidth)<2)return;previousWidth=width;
 if(S.view==='labs'&&labResult&&['sort','tcp','tangent','integral','normal'].includes(S.lab)){const holder=root.querySelector('.s-lab-visual');if(holder)holder.innerHTML=labVisual();}
}).observe(root);
// A copied related-card link can also open its destination in a new tab.
try{
 const match=window.location.hash.match(/^#knowledge\/(.+)$/),i=match?pointIndex(decodeURIComponent(match[1])):-1;
 if(i>=0){const p=D.points[i];if(S.course!=='all'&&subj(p.subject).course!==S.course)S.course=subj(p.subject).course;Object.assign(S,{view:'library',subject:p.subject,chapter:p.chapter,query:'',filter:'all',stars:false,selected:i});}
}catch(_e){}
render(false);
})();
