(function(g){
'use strict';
function merge(featured,source){
 const old=new Map(featured.map(w=>[w.word.toLowerCase(),w])),words=source.rows.map(([word,phonetic,meaning,exchange,kaoyan])=>{
  const previous=old.get(word.toLowerCase());old.delete(word.toLowerCase());
  return {...{id:'ky:'+word.toLowerCase(),word,phonetic,meaning,exchange,kaoyan,featured:false},...previous,featured:!!previous};
 });
 for(const word of old.values())words.push({...word,featured:true,kaoyan:false});
 return words.sort((a,b)=>a.word.toLowerCase()<b.word.toLowerCase()?-1:a.word.toLowerCase()>b.word.toLowerCase()?1:0);
}
function packWords(ids,entries,version){
 const remembered=new Set(ids),digits=[];
 for(let i=0;i<entries.length;i+=4){let n=0;for(let j=0;j<4;j++)if(entries[i+j]&&remembered.has(entries[i+j].id))n|=1<<j;digits.push(n.toString(16));}
 return 'h1:'+version+':'+digits.join('');
}
function unpackWords(raw,entries,version){
 const ids=new Set(entries.map(w=>w.id));if(Array.isArray(raw))return [...new Set(raw.filter(id=>ids.has(id)))];
 const prefix='h1:'+version+':';if(typeof raw!=='string'||!raw.startsWith(prefix))return [];
 const hex=raw.slice(prefix.length);if(hex.length!==Math.ceil(entries.length/4)||!/^[0-9a-f]*$/.test(hex))return [];
 const out=[];for(let i=0;i<entries.length;i++)if((parseInt(hex[i>>2],16)&(1<<(i%4)))!==0)out.push(entries[i].id);return out;
}
function select(entries,remembered,options={}){
 const known=new Set(remembered),book=entries.filter(w=>options.book==='featured'?w.featured:options.book==='kaoyan'?w.kaoyan:true),q=String(options.query||'').trim().toLowerCase(),letter=String(options.letter||'all').toUpperCase();
 const matches=book.filter(w=>(letter==='ALL'||w.word[0].toUpperCase()===letter)&&(!q||[w.word,w.meaning].some(t=>String(t).toLowerCase().includes(q)))),groups=Math.max(1,Math.ceil(matches.length/50)),group=Math.max(0,Math.min(groups-1,Number.isInteger(options.group)?options.group:0)),groupWords=matches.slice(group*50,group*50+50),items=options.weak?groupWords.filter(w=>!known.has(w.id)):groupWords;
 const index=Math.max(0,items.findIndex(w=>w.id===options.cursor));
 return {total:book.length,learned:book.filter(w=>known.has(w.id)).length,matched:matches.length,groups,group,groupWords,groupLearned:groupWords.filter(w=>known.has(w.id)).length,items,index,current:items[index]};
}
const settings=()=>({book:'all',letter:'all',query:'',group:0,cursor:'',weak:false});
let open=false,lastWord='';
function render({D,S,E,B}){
 const data=D.english,v=S.practice.vocab||settings(),view=select(data.vocabulary,S.practice.words,v),item=view.current,meta=data.vocabularyMeta;
 if(item?.id!==lastWord){open=false;lastWord=item?.id||'';}
 const percent=view.total?Math.round(view.learned/view.total*10000)/100:0;
 let html=`<section class="s-panel s-vocab-progress" aria-label="词汇背诵进度"><div class="s-row s-between"><h2>考研词汇大全背诵</h2><strong>${percent}%</strong></div><p class="s-small" role="status">收录 ${data.vocabulary.length} 词 · 当前词书 ${view.total} 词 · 已自评记住 ${view.learned} 词</p><progress class="s-progress-meter" max="${view.total||1}" value="${view.learned}" aria-label="词汇已记住进度">${view.learned}/${view.total}</progress><p class="s-small">词汇与知识卡分别统计；每组50词，按自己的回忆情况标记。</p></section>`;
 html+=`<div class="s-controls s-gap"><label class="s-field" for="vocab-book">词书<select id="vocab-book">${[['all','全部词库'],['kaoyan','考研重点标签'],['featured','原180精选']].map(([id,name])=>`<option value="${id}" ${v.book===id?'selected':''}>${name}</option>`).join('')}</select></label><label class="s-field" for="vocab-letter">首字母<select id="vocab-letter"><option value="all">全部字母</option>${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c=>`<option ${v.letter===c?'selected':''}>${c}</option>`).join('')}</select></label><label class="s-field s-field-wide" for="vocab-search">查单词或中文词义<input id="vocab-search" type="search" value="${E(v.query)}" maxlength="80" placeholder="例如：abandon、放弃" autocomplete="off"></label><label class="s-field" for="vocab-group">分组<select id="vocab-group">${Array.from({length:view.groups},(_,i)=>`<option value="${i}" ${view.group===i?'selected':''}>第${i+1}组 · ${view.matched?i*50+1:0}–${Math.min((i+1)*50,view.matched)}</option>`).join('')}</select></label>${B('清除检索','practice-vocab-clear')}</div>`;
 html+=`<div class="s-row s-between s-gap"><span class="s-small">匹配 ${view.matched} 词 · 本组已记住 ${view.groupLearned}/${view.groupWords.length}</span>${B(v.weak?'只看待巩固 ✓':'只看待巩固','practice-weak','','',`aria-pressed="${v.weak}"`)}</div>`;
 if(item){html+=`<section class="s-panel s-practice-card" aria-label="单词背诵卡"><div class="s-row s-between"><span class="s-badge">第${view.group+1}组 · ${view.index+1}/${view.items.length}</span><span class="s-small">${S.practice.words.includes(item.id)?'已记住':'待巩固'}</span></div><div class="s-flash"><h2 class="s-word" lang="en">${E(item.word)}</h2>${item.pos?`<span class="s-small" data-vocab-pos>${E(item.pos)}</span>`:''}${item.phonetic?`<p class="s-mono s-small">/${E(item.phonetic)}/</p>`:''}${item.example?`<p class="s-english s-gap" lang="en">${E(item.example)}</p>`:''}${open?`<div class="s-reveal"><p class="s-vocab-meaning">${E(item.meaning)}</p>${item.translation?`<p class="s-small s-gap">例句译文：${E(item.translation)}</p>`:''}${item.exchange?`<p class="s-small s-gap">词形：${E(exchangeText(item.exchange))}</p>`:''}</div>`:B('回忆词义后翻面','practice-reveal','','s-btn-primary')}</div>${open?`<div class="s-row">${B(S.practice.words.includes(item.id)?'✓ 已记住，点此改为待巩固':'记住了','practice-word',item.id,'s-btn-primary')}${B('还需巩固','practice-forget',item.id)}</div>`:''}<div class="s-row s-between s-gap">${B('← 上一项','practice-index',view.index-1,'',view.index===0?'disabled':'')}${B('下一项 →','practice-index',view.index+1,'',view.index>=view.items.length-1?'disabled':'')}</div></section>`;}
 else html+=`<div class="s-panel s-empty">${view.matched?'本组待背词已完成，可切换下一组或查看全部。':'没有匹配的词，请清除检索或更换字母。'}</div>`;
 html+=`<div class="s-row s-between s-gap">${B('← 上一组','practice-vocab-group',view.group-1,'',view.group<=0?'disabled':'')}<span class="s-small">第${view.group+1}/${view.groups}组</span>${B('下一组 →','practice-vocab-group',view.group+1,'',view.group>=view.groups-1?'disabled':'')}</div><details class="s-vocab-list"><summary>本组单词清单（${view.groupWords.length}词）</summary><div class="s-word-grid">${view.groupWords.map(w=>B(E(w.word)+(S.practice.words.includes(w.id)?' ✓':''),'practice-vocab-jump',w.id,'',`aria-pressed="${w.id===item?.id}"`)).join('')}</div></details>`;
 if(meta)html+=`<details class="s-scope"><summary>词库来源与收录范围</summary><p>完整收录ECDICT固定版本的考研/基础标签并集${meta.sourceCount}词，其中考研标签${meta.kaoyanCount}词；另保留原精选中不重合词。不是经逐年逐项核对的官方5500词表，年度范围请结合正式大纲。</p><p>词义、音标与词形来自<a href="${E(meta.url)}" target="_blank" rel="noopener noreferrer">ECDICT</a>（MIT）；${E(meta.copyright)}。原180词保留原创例句，新增词不伪造例句。</p></details>`;
 return html;
}
function exchangeText(text){const labels={p:'过去式',d:'过去分词',i:'现在分词','3':'第三人称单数',s:'复数',r:'比较级',t:'最高级','0':'原形','1':'变化类型'};return text.split('/').map(part=>{const [key,...value]=part.split(':');return (labels[key]||key)+' '+value.join(':');}).join('；');}
function action(a,value,S,D){
 const owned=['practice-index','practice-reveal','practice-weak','practice-word','practice-forget','practice-vocab-clear','practice-vocab-group','practice-vocab-jump'];if(!owned.includes(a))return null;
 const v=S.practice.vocab||(S.practice.vocab=settings()),view=select(D.english.vocabulary,S.practice.words,v);
 if(a==='practice-reveal'){open=!open;return {save:false};}
 if(a==='practice-index'){const item=view.items[Number(value)];if(item)v.cursor=item.id;}
 if(a==='practice-vocab-jump'){if(!view.groupWords.some(w=>w.id===value))return {save:false};v.cursor=value;v.weak=false;}
 if(a==='practice-vocab-group'){const group=Number(value);if(!Number.isInteger(group)||group<0||group>=view.groups)return {save:false};v.group=group;v.cursor='';}
 if(a==='practice-weak'){v.weak=!v.weak;v.cursor='';}
 if(a==='practice-vocab-clear')Object.assign(v,settings());
 if(a==='practice-word'||a==='practice-forget'){
  if(!D.english.vocabulary.some(w=>w.id===value))return {save:false};
  const known=new Set(S.practice.words);if(a==='practice-forget'||known.has(value))known.delete(value);else known.add(value);S.practice.words=[...known];
  if(!v.weak)return {save:true};
  if(known.has(value)&&view.current?.id===value)v.cursor=(view.items[view.index+1]||view.items[view.index-1])?.id||'';
 }
 open=false;return {save:true};
}
function change(id,value,S){
 if(!['vocab-book','vocab-letter','vocab-group','vocab-search'].includes(id))return false;
 const v=S.practice.vocab||(S.practice.vocab=settings());
 if(id==='vocab-book')Object.assign(v,settings(),{book:['all','kaoyan','featured'].includes(value)?value:'all'});
 if(id==='vocab-letter')Object.assign(v,{letter:/^[A-Z]$/.test(value)?value:'all',group:0,cursor:''});
 if(id==='vocab-search')Object.assign(v,{query:String(value).slice(0,80),group:0,cursor:''});
 if(id==='vocab-group')Object.assign(v,{group:Math.max(0,parseInt(value,10)||0),cursor:''});
 open=false;return true;
}
function reset(){open=false;lastWord='';}
const api={merge,packWords,unpackWords,select,settings,render,action,change,reset};g.KaoyanVocabulary=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
