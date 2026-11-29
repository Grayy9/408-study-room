const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const dataPath=path.join(__dirname,'../extension/math-data.js');

// A missing module, broken reference, duplicate ID, or answer outside its
// options would make a real offline content consumer fail these checks.
test('数学一数据可供离线浏览器和Node读取',()=>{
  assert.ok(fs.existsSync(dataPath),'数学一离线数据模块尚未创建');
  const source=fs.readFileSync(dataPath,'utf8');
  const browser={};
  vm.runInNewContext(source,browser,{filename:'math-data.js'});
  const node=require(dataPath);
  assert.deepEqual(JSON.parse(JSON.stringify(browser.KAOYAN_MATH)),node);
  assert.deepEqual(Object.keys(node).sort(),['chapters','points','questions','subjects']);
});

test('数学一三分支均有主干章节与可复习的完整卡片',()=>{
  assert.ok(fs.existsSync(dataPath),'数学一离线数据模块尚未创建');
  const d=require(dataPath);
  assert.deepEqual(d.subjects.map(s=>[s.id,s.name,s.course]),[
    ['ma','高等数学','math'],['ml','线性代数','math'],['mp','概率论与数理统计','math']
  ]);
  assert.ok(d.points.length>=135,'至少135张实质知识卡');
  assert.ok(d.chapters.length>=30,'至少30个主干章节');
  const ids=new Set();
  const chapters=new Map(d.chapters.map(c=>[c.id,c]));
  assert.equal(chapters.size,d.chapters.length,'章节ID不能重复');
  for(const p of d.points){
    assert.ok(/^(ma|ml|mp)\d{3}$/.test(p.id),p.id);
    assert.ok(!ids.has(p.id),'卡片ID不能重复：'+p.id);ids.add(p.id);
    assert.equal(chapters.get(p.chapter)?.subject,p.subject,p.id+'章节归属错误');
    for(const [field,min] of [['title',3],['core',24],['formula',3],['trap',12],['question',8],['answer',10]]){
      assert.equal(typeof p[field],'string',p.id+':'+field);
      assert.ok(p[field].trim().length>=min,p.id+':'+field+'内容过短');
    }
    assert.notEqual(p.core,p.answer,p.id+'自测答案不能直接复制解释');
  }
  for(const c of d.chapters){
    assert.ok(d.subjects.some(s=>s.id===c.subject),c.id);
    assert.ok(d.points.some(p=>p.chapter===c.id),'空章节：'+c.id);
  }
  for(const s of d.subjects){
    for(const field of ['short','en','tag'])assert.ok(s[field]?.length,s.id+':'+field);
    assert.ok(d.points.filter(p=>p.subject===s.id).length>=25,s.id+'覆盖不足');
  }
});

test('原创单选题具有唯一四个选项且关联同分支知识卡',()=>{
  assert.ok(fs.existsSync(dataPath),'数学一离线数据模块尚未创建');
  const d=require(dataPath),ids=new Set(),points=new Map(d.points.map(p=>[p.id,p]));
  assert.ok(d.questions.length>=40,'至少40道原创选择题');
  for(const q of d.questions){
    assert.ok(/^mq\d+$/.test(q.id),q.id);
    assert.ok(!ids.has(q.id),'题目ID不能重复：'+q.id);ids.add(q.id);
    assert.equal(points.get(q.point)?.subject,q.subject,q.id+'题卡归属错误');
    assert.equal(q.options.length,4,q.id);
    assert.equal(new Set(q.options).size,4,q.id+'选项不能重复');
    assert.ok(q.options.every(v=>typeof v==='string'&&v.trim()),q.id);
    assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4,q.id);
    assert.ok(q.question.length>=12&&q.explanation.length>=20,q.id+'题干或解析过短');
  }
  for(const subject of ['ma','ml','mp'])assert.ok(d.questions.filter(q=>q.subject===subject).length>=8,subject);
});

test('代表题的答案与手算结果一致',()=>{
  assert.ok(fs.existsSync(dataPath),'数学一离线数据模块尚未创建');
  const d=require(dataPath);
  const answers=new Map(d.questions.map(q=>[q.id,q.options[q.answer]]));
  assert.equal(answers.get('mq001'),'1/6');
  assert.equal(answers.get('mq025'),'-2');
  assert.equal(answers.get('mq037'),'1/3');
});
