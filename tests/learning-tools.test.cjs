const test=require('node:test'),assert=require('node:assert/strict');
const K=require('../extension/study-core.js'),D=require('../extension/curriculum.js');
const sample={subjects:[{id:'a',course:'math'},{id:'b',course:'cs'}],points:[{id:'a1',subject:'a',chapter:'a'},{id:'a2',subject:'a',chapter:'a'},{id:'a3',subject:'a',chapter:'b'},{id:'b1',subject:'b',chapter:'c'}]};
test('进度仅把已掌握计入完成，学习中单列，按科目和章节统计且不修改记录',()=>{
 const mastery=[2,1,0,2],before=[...mastery];
 assert.deepEqual(K.progressSummary(sample,mastery),{total:4,mastered:2,learning:1,unread:1,percent:50});
 assert.deepEqual(K.progressSummary(sample,mastery,{course:'math'}),{total:3,mastered:1,learning:1,unread:1,percent:33.3});
 assert.deepEqual(K.progressSummary(sample,mastery,{course:'math',chapter:'a'}),{total:2,mastered:1,learning:1,unread:0,percent:50});
 assert.deepEqual(mastery,before);
});
test('空范围、旧短记录及无效状态不会产生NaN或虚假完成进度',()=>{
 assert.deepEqual(K.progressSummary(sample,[],{course:'absent'}),{total:0,mastered:0,learning:0,unread:0,percent:0});
 assert.deepEqual(K.progressSummary(sample,'21'),{total:4,mastered:1,learning:1,unread:2,percent:25});
 assert.equal(K.progressSummary(sample,[9,-1,null,undefined]).mastered,0);
});
test('相关卡优先明确关联，支持跨章节，并且不包含自己、重复或不存在的ID',()=>{
 const related=K.relatedPoints(D,'pm009');
 assert.ok(related.some(p=>p.id==='ph002'));assert.ok(related.some(p=>p.id==='px002'));
 assert.equal(new Set(related.map(p=>p.id)).size,related.length);assert.ok(!related.some(p=>p.id==='pm009'));
 assert.ok(related.every(p=>D.points.some(v=>v.id===p.id)&&p.relationship));
 assert.deepEqual(K.relatedPoints(D,'missing'),[]);
});
test('所有已收录知识卡都有有效的同科相关卡，卡片数量与内容不受影响',()=>{
 const before=JSON.stringify(D.points),courses=new Map(D.subjects.map(s=>[s.id,s.course]));
 for(const p of D.points){const related=K.relatedPoints(D,p.id);assert.ok(related.length>0&&related.length<=6,p.id);assert.ok(related.every(r=>r.id!==p.id&&courses.get(r.subject)===courses.get(p.subject)),p.id);}
 assert.equal(JSON.stringify(D.points),before);
});
test('外部学习入口使用HTTPS平台搜索并正确编码知识点与分支，非法ID不生成链接',()=>{
 const links=K.resourceLinks(D,'ma009'),video=new URL(links.find(v=>v.id==='bilibili').href),mooc=new URL(links.find(v=>v.id==='mooc').href);
 assert.equal(video.origin,'https://search.bilibili.com');assert.equal(video.pathname,'/all');assert.match(video.searchParams.get('keyword'),/数学一.*高等数学.*导数定义与左右导数/);
 assert.equal(mooc.origin,'https://www.icourse163.org');assert.match(mooc.searchParams.get('search'),/高等数学/);
 for(const p of D.points){const resources=K.resourceLinks(D,p.id);assert.equal(resources.length,2);assert.ok(resources.every(v=>new URL(v.href).protocol==='https:'));}
 assert.deepEqual(K.resourceLinks(D,'missing'),[]);
});
