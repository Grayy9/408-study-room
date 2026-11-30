const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const D=require('../extension/curriculum.js'),old=require('../extension/english-data.js').vocabulary,file=path.join(__dirname,'../extension/vocabulary.js');
const V=fs.existsSync(file)?require(file):{};
test('考研与基础大词库提供真实词义并保留原180个词的ID、例句及记忆映射',()=>{
 const words=D.english.vocabulary;assert.ok(words.length>=6200,'full vocabulary replaces the 180-word-only entry');
 assert.equal(new Set(words.map(w=>w.id)).size,words.length);assert.equal(new Set(words.map(w=>w.word.toLowerCase())).size,words.length);
 assert.ok(words.every(w=>w.word&&/[\u4e00-\u9fff]/.test(w.meaning)));
 for(const o of old){const n=words.find(w=>w.word.toLowerCase()===o.word.toLowerCase());assert.equal(n.id,o.id);assert.equal(n.example,o.example);assert.equal(n.translation,o.translation);assert.equal(n.featured,true);}
 for(const word of ['a','abandon','ability','zoo'])assert.ok(words.some(w=>w.word.toLowerCase()===word),word);
 assert.equal(D.english.vocabularyMeta.sourceCount,6222);assert.equal(D.english.vocabularyMeta.kaoyanCount,4801);
});
test('背诵分组保持50词固定边界，标记已记住不会把下一组单词挤进当前组',()=>{
 const entries=Array.from({length:60},(_,i)=>({id:'w'+i,word:'word'+String(i).padStart(2,'0'),meaning:'词义',featured:i<2,kaoyan:i<10}));
 const a=V.select(entries,['w0'],{group:0,weak:true});assert.equal(a.groupWords.length,50);assert.equal(a.items.length,49);assert.equal(a.items[0].id,'w1');assert.equal(a.groups,2);assert.equal(a.learned,1);
 const b=V.select(entries,[],{group:1});assert.equal(b.items.length,10);assert.equal(b.items[0].id,'w50');assert.equal(V.select(entries,[],{book:'featured'}).total,2);
});
test('词汇搜索支持英文和中文，字母过滤及空结果不破坏词库',()=>{
 const entries=[{id:'a',word:'abandon',meaning:'放弃',featured:true,kaoyan:true},{id:'b',word:'book',meaning:'书籍',featured:false,kaoyan:false}],before=JSON.stringify(entries);
 assert.equal(V.select(entries,[],{query:'ABAN'}).items[0].id,'a');assert.equal(V.select(entries,[],{query:'书籍'}).items[0].id,'b');assert.equal(V.select(entries,[],{letter:'B'}).items[0].id,'b');assert.equal(V.select(entries,[],{query:'missing'}).items.length,0);assert.equal(JSON.stringify(entries),before);
});
test('从待巩固组中间标记记住后，继续下一个词而不跳回组首',()=>{
 const entries=Array.from({length:50},(_,i)=>({id:'w'+i,word:'word'+i,meaning:'词义'})),S={practice:{words:[],vocab:{book:'all',group:0,cursor:'w30',weak:true}}};
 V.action('practice-word','w30',S,{english:{vocabulary:entries}});assert.equal(V.select(entries,S.practice.words,S.practice.vocab).current.id,'w31');
});
test('大词库掌握记录可紧凑保存及恢复，兼容旧ID数组，拒绝错版本与损坏压缩数据',()=>{
 const entries=Array.from({length:6501},(_,i)=>({id:'word-'+i})),all=entries.map(w=>w.id),encoded=V.packWords(all,entries,'test-v1');
 assert.ok(encoded.length<1700);assert.deepEqual(V.unpackWords(encoded,entries,'test-v1'),all);assert.deepEqual(V.unpackWords(['word-0','word-0','missing'],entries,'test-v1'),['word-0']);
 assert.deepEqual(V.unpackWords(encoded,entries,'test-v2'),[]);assert.deepEqual(V.unpackWords(encoded+'f',entries,'test-v1'),[]);assert.deepEqual(V.unpackWords('h1:test-v1:xyz',entries,'test-v1'),[]);
});
test('词库数据无需网络即可在Node与浏览器原生解压为同样的词表',async()=>{
 const sourceFile=path.join(__dirname,'../extension/vocabulary-data.js');assert.ok(fs.existsSync(sourceFile),'bundled word data');
 const source=require(sourceFile),browser={DecompressionStream,Response,Blob,atob,Uint8Array};vm.runInNewContext(fs.readFileSync(sourceFile,'utf8'),browser,{timeout:1000});
 const decoded=await browser.KAOYAN_VOCAB_READY;assert.equal(decoded.rows.length,6222);assert.equal(JSON.stringify(decoded),JSON.stringify(source));assert.equal(source.meta.license,'MIT');
});
