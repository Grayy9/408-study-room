const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
test('全科练习打开关联卡片后保留全科范围，不能让后续混合题目冒充单科',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../extension/app.js'),'utf8'),start=source.indexOf('function openPoint(i){'),end=source.indexOf('function startReview(){',start);
 const S={course:'all'},context={S,D:{points:[{subject:'ma',chapter:'mac1'}]},subj:()=>({course:'math'}),page:0,answerOpen:true,save:()=>{},render:()=>{}};
 vm.createContext(context);vm.runInContext(source.slice(start,end),context);context.openPoint(0);
 assert.equal(S.course,'all');assert.equal(S.subject,'ma');assert.equal(S.selected,0);assert.equal(S.view,'library');
});
test('宿主恢复不同科目或实验时清空不兼容的临时队列与计算结果',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../extension/app.js'),'utf8'),start=source.indexOf("window.addEventListener('openai:set_globals'"),end=source.indexOf('let previousWidth=',start);
 for(const next of [{course:'cs',lab:'page',view:'quiz'},{course:'math',lab:'normal',view:'labs'}]){
  const handlers={},context={S:{course:'math',lab:'tangent',view:'quiz'},review:{ids:[1,2],subject:'ma'},quiz:{items:['mq001'],subject:'ma',selected:[0],checked:false},labResult:{slope:2},labError:'',labStep:3,page:2,answerOpen:true,hostData:x=>x.study408,unpack:x=>x,pack:x=>x,render:()=>{},window:{addEventListener:(name,fn)=>{handlers[name]=fn;}}};
  vm.createContext(context);vm.runInContext(source.slice(start,end),context);handlers['openai:set_globals']({detail:{globals:{widgetState:{study408:next}}}});
  assert.equal(context.S.course,next.course);assert.equal(context.labResult,null);assert.equal(context.labStep,0);
  if(next.course==='cs'){assert.equal(context.quiz.items.length,0);assert.equal(context.review.ids.length,0);assert.equal(context.quiz.subject,'all');assert.equal(context.review.subject,'all');}
 }
});
