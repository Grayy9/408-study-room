(function(g){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const legacy=g.STUDY408_DATA||(node?require('./knowledge.js'):null);
const oldQuestions=g.STUDY408_QUIZZES||(node?require('./quizzes.js'):null);
const math=g.KAOYAN_MATH||(node?require('./math-data.js'):null);
const english=g.KAOYAN_ENGLISH||(node?require('./english-data.js'):null);
const politics=g.KAOYAN_POLITICS||(node?require('./politics-data.js'):null);
const courses=[
 {id:'math',name:'数学一',code:'MATH I',symbol:'∫',tag:'推导 · 计算 · 建模',description:'高等数学、线性代数、概率论与数理统计',route:['先建立概念与定理的条件意识','按题型训练运算与证明步骤','用错题反查遗漏条件与计算习惯']},
 {id:'english',name:'英语一',code:'ENGLISH I',symbol:'Aa',tag:'词句 · 阅读 · 表达',description:'词汇语法、阅读新题型、翻译与写作',route:['词汇与句法每天循环巩固','阅读回到原文建立证据链','翻译和写作用实际输出检查理解']},
 {id:'cs',name:'408',code:'COMPUTER SCIENCE',symbol:'408',tag:'结构 · 系统 · 网络',description:'数据结构、计算机组成、操作系统、计算机网络',route:['画出每一层的结构与状态','手算并用交互实验核对过程','跨章节串起程序到网络的运行链路']},
 {id:'politics',name:'政治',code:'POLITICAL THEORY',symbol:'理',tag:'原理 · 历史 · 材料',description:'马原、史纲、毛中特、新思想、思修法治、时政方法',route:['用概念边界和历史线索理解原理','多选题逐项判断而不是凭印象','材料分析结合原理与具体证据']}
];
const modules=[math,english,politics];
const subjects=[...legacy.subjects.map(s=>({...s,course:'cs'})),...modules.flatMap(m=>m.subjects)];
const chapters=[...legacy.chapters,...modules.flatMap(m=>m.chapters)];
const points=[...legacy.points,...modules.flatMap(m=>m.points)];
const questions=[...oldQuestions,...modules.flatMap(m=>m.questions)];
const data={courses,subjects,chapters,points,questions,english:{...english},politics,version:'kaoyan-core-2',updated:'2026-11-29'};
function installVocabulary(source){
 const V=g.KaoyanVocabulary||(node?require('./vocabulary.js'):null);
 data.english.vocabulary=V.merge(english.vocabulary,source);data.english.vocabularyMeta={...source.meta,total:data.english.vocabulary.length};return source;
}
if(node)installVocabulary(require('./vocabulary-data.js'));else if(g.KAOYAN_VOCAB_READY)g.KAOYAN_VOCAB_READY=g.KAOYAN_VOCAB_READY.then(installVocabulary);
g.KAOYAN_DATA=data;if(node)module.exports=data;
})(globalThis);
