(function(g){
'use strict';
const T={mode:'vocab',index:0,open:false,weak:false,responses:{},checked:false,drafts:{}};
function render({D,S,E,B}){
 const course=S.course;
 if(course==='all')return `<div class="s-training-grid">${['english','politics','math','cs'].map(id=>{const c=D.courses.find(c=>c.id===id);return `<section class="s-panel"><div class="s-eyebrow">${c.code}</div><h2>${c.name}专项</h2><p class="s-small s-gap">${id==='english'?'词汇翻面、长难句拆解、原创阅读与写作输出':id==='politics'?'自编材料分析：识别问题、提取证据、组织论证':'知识卡片与可改参数的交互实验结合，先手算再核对'}</p>${B('进入'+c.name,'course',id,'s-btn-primary')}</section>`;}).join('')}</div>`;
 if(course==='math'||course==='cs')return `<section class="s-panel"><h2>${course==='math'?'把推导放进图像里':'把手算过程和状态对上'}</h2><p class="s-gap">${course==='math'?'导数切线、定积分近似与标准正态分布实验，可以调整参数观察变化。':'排序、折半查找、Cache地址、页面置换、子网和TCP窗口实验支持参数调整与逐步核对。'}</p><div class="s-row">${B('进入交互实验室 →','nav','labs','s-btn-primary')}${B('练习原创选择题','nav','quiz')}</div></section>`;
 const english=course==='english',tabs=english?[['vocab','词汇翻面'],['sentence','长难句'],['reading','原创阅读'],['writing','写作输出']]:[['material','材料分析']];
 if(!tabs.some(([id])=>id===T.mode)){T.mode=tabs[0][0];T.index=0;T.open=false;T.checked=false;}
 let data=english?D.english:D.politics;
 let items=T.mode==='vocab'?data.vocabulary:T.mode==='sentence'?data.sentences:T.mode==='reading'?data.readings:T.mode==='writing'?data.writing:data.materials;
 if(T.mode==='vocab'&&T.weak)items=items.filter(x=>!S.practice.words.includes(x.id));
 T.index=Math.max(0,Math.min(T.index,items.length-1));const item=items[T.index];
 let html=`<div class="s-lab-menu s-practice-tabs">${tabs.map(([id,label])=>B(label,'practice-mode',id,'',`aria-pressed="${T.mode===id}"`)).join('')}</div>`;
 if(T.mode==='vocab')html+=`<div class="s-row s-between s-gap"><p class="s-small">精选 ${data.vocabulary.length} 词 · 已自评记住 ${S.practice.words.length} 词 · 非5500词完整词表</p>${B(T.weak?'只看待巩固 ✓':'只看待巩固','practice-weak','','',`aria-pressed="${T.weak}"`)}</div>`;
 if(!item)return html+`<div class="s-panel s-empty">本范围已完成。${B('查看全部词汇','practice-weak')}</div>`;
 const key=T.mode+':'+item.id,done=S.practice.completed.includes(key),draft=T.drafts[key]||'';
 html+=`<section class="s-panel s-practice-card"><div class="s-row s-between"><span class="s-badge">${english?'英语一':'政治'} · ${tabs.find(([id])=>id===T.mode)[1]}</span><span class="s-small s-mono">${T.index+1} / ${items.length}</span></div>`;
 if(T.mode==='vocab'){
  html+=`<div class="s-flash"><h2 class="s-word" lang="en">${E(item.word)}</h2><span class="s-small">${E(item.pos)}</span><p class="s-english s-gap" lang="en">${E(item.example)}</p>${T.open?`<div class="s-reveal"><strong>${E(item.meaning)}</strong><p class="s-small s-gap">${E(item.translation)}</p></div>`:B('回忆词义后翻面','practice-reveal','','s-btn-primary')}</div>${T.open?`<div class="s-row">${B(S.practice.words.includes(item.id)?'✓ 已记住，点此改为待巩固':'记住了','practice-word',item.id,'s-btn-primary')}${B('还需巩固','practice-forget',item.id)}</div>`:''}`;
 }else if(T.mode==='sentence'){
  html+=`<h2 class="s-gap">先找主干，再处理修饰。</h2><p class="s-english s-material" lang="en">${E(item.text)}</p><label class="s-field" for="practice-draft">写下你的主干与译文（本次会话草稿）<textarea id="practice-draft" maxlength="5000">${E(draft)}</textarea></label>${B(T.open?'收起拆解':'查看主干与译文','practice-reveal','','s-btn-primary')}${T.open?`<div class="s-reveal"><h3>结构拆解</h3><p>${E(item.structure)}</p><h3 class="s-gap">参考译文</h3><p>${E(item.translation)}</p><p class="s-trap s-gap">${E(item.tip)}</p></div>`:''}`;
 }else if(T.mode==='reading'){
  html+=`<h2 class="s-gap">${E(item.title)}</h2><p class="s-small">自编短文，用于训练证据定位；篇幅与难度不等同正式试卷。</p><div class="s-english s-material" lang="en">${E(item.text)}</div>`;
  html+=item.questions.map((q,j)=>{const selected=T.responses[item.id+':'+j];return `<fieldset class="s-reading-question"><legend>${j+1}. ${E(q.question)}</legend><div class="s-quiz-options">${q.options.map((o,i)=>`<button type="button" class="s-option ${selected===i?'is-chosen':''} ${T.checked&&i===q.answer?'is-correct':''}" data-action="practice-answer" data-value="${j}:${i}" aria-pressed="${selected===i}" ${T.checked?'disabled':''}><span>${String.fromCharCode(65+i)}</span><span>${E(o)}</span></button>`).join('')}</div>${T.checked?`<div class="s-feedback"><strong>${selected===q.answer?'回答正确':'需要回到原文核对'} · 答案 ${String.fromCharCode(65+q.answer)}</strong>${E(q.explanation)}</div>`:''}</fieldset>`;}).join('');
  html+=B(T.checked?'重新作答':'检查阅读答案','practice-reading-check','','s-btn-primary',!T.checked&&item.questions.some((_,j)=>T.responses[item.id+':'+j]===undefined)?'disabled':'');
 }else if(T.mode==='writing'){
  html+=`<h2 class="s-gap">${E(item.title)}</h2><p class="s-material" lang="en">${E(item.prompt)}</p><label class="s-field" for="practice-draft">你的英文草稿（仅本次会话保留，重要内容请自行复制）<textarea id="practice-draft" maxlength="12000" lang="en">${E(draft)}</textarea></label><p class="s-small s-gap" id="practice-word-count">当前 ${countWords(draft)} 个英文单词 · 本工具不自动批改或给分</p>${B(T.open?'收起参考':'查看组织提纲与原创示范','practice-reveal','','s-btn-primary')}${T.open?`<div class="s-reveal"><h3>组织提纲</h3><ol>${item.outline.map(x=>`<li>${E(x)}</li>`).join('')}</ol><h3>原创示范</h3><p class="s-english s-material" lang="en">${E(item.sample)}</p><h3>自查清单</h3><ul>${item.checklist.map(x=>`<li>${E(x)}</li>`).join('')}</ul></div>`:''}`;
 }else{
  html+=`<h2 class="s-gap">${E(item.title)}</h2><p class="s-small">自编材料，非历年真题；以问题、原理、证据、结论组织答案。</p><p class="s-material">${E(item.text)}</p><ol>${item.questions.map(x=>`<li>${E(x)}</li>`).join('')}</ol><label class="s-field" for="practice-draft">先写下你的分析（本次会话草稿）<textarea id="practice-draft" maxlength="5000">${E(draft)}</textarea></label>${B(T.open?'收起参考':'查看分析路径与参考回答','practice-reveal','','s-btn-primary')}${T.open?`<div class="s-reveal"><ol>${item.outline.map(x=>`<li>${E(x)}</li>`).join('')}</ol><p>${E(item.answer)}</p><p class="s-trap s-gap">${E(item.tip)}</p></div>`:''}`;
 }
 html+=`<div class="s-row s-between s-gap">${B('← 上一项','practice-index',T.index-1,'',T.index===0?'disabled':'')}${T.mode!=='vocab'?B(done?'✓ 已练习':'标记已练习','practice-complete',key,'',`aria-pressed="${done}"`):''}${B('下一项 →','practice-index',T.index+1,'',T.index>=items.length-1?'disabled':'')}</div></section>`;
 return html;
}
function countWords(text){return (text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)||[]).length;}
function action(a,v,S,D){
 if(!a.startsWith('practice-'))return null;
 let save=false;
 if(a==='practice-mode'){T.mode=v;T.index=0;T.open=false;T.checked=false;}
 if(a==='practice-index'){T.index=Number(v);T.open=false;T.checked=false;}
 if(a==='practice-reveal')T.open=!T.open;
 if(a==='practice-weak'){T.weak=!T.weak;T.index=0;T.open=false;}
 if(a==='practice-word'||a==='practice-forget'){
  if(!D.english.vocabulary.some(x=>x.id===v))return {save:false};
  S.practice.words=a==='practice-forget'||S.practice.words.includes(v)?S.practice.words.filter(id=>id!==v):[...S.practice.words,v];save=true;
 }
 if(a==='practice-complete'){S.practice.completed=S.practice.completed.includes(v)?S.practice.completed.filter(id=>id!==v):[...S.practice.completed,v];save=true;}
 if(a==='practice-answer'&&!T.checked){const [q,i]=v.split(':').map(Number),item=D.english.readings[T.index];if(item?.questions[q]&&i>=0&&i<4)T.responses[item.id+':'+q]=i;}
 if(a==='practice-reading-check')T.checked=!T.checked;
 return {save};
}
function input(text,D,S){
 const data=S.course==='politics'?D.politics:D.english;
 const items=T.mode==='sentence'?data.sentences:T.mode==='writing'?data.writing:data.materials;
 const item=items?.[T.index];if(item)T.drafts[T.mode+':'+item.id]=text;
 return countWords(text);
}
g.KaoyanPractice={render,action,input};
})(globalThis);
