const test=require('node:test'),assert=require('node:assert/strict');
const original=require('../extension/knowledge.js');let D;try{D=require('../extension/curriculum.js');}catch{}
test('四门考试科目与分支归属明确',()=>{
 assert.ok(D,'curriculum尚未实现');assert.deepEqual(D.courses.map(c=>c.id),['math','english','cs','politics']);
 assert.ok(D.subjects.every(s=>D.courses.some(c=>c.id===s.course)));
});
test('保留408全部292条原始知识点的ID、顺序及内容',()=>{
 assert.ok(D);assert.equal(original.points.length,292);assert.deepEqual(D.points.slice(0,292),original.points);
});
test('全科卡片、章节和练习完整关联且无重复ID',()=>{
 assert.ok(D);assert.ok(D.points.length>=620);assert.ok(D.questions.length>=180);
 for(const group of [D.points,D.chapters,D.subjects,D.questions])assert.equal(new Set(group.map(x=>x.id)).size,group.length);
 for(const p of D.points){for(const field of ['title','core','trap','question','answer'])assert.ok(typeof p[field]==='string'&&p[field].trim(),p.id+':'+field);assert.ok(D.chapters.some(c=>c.id===p.chapter&&c.subject===p.subject));}
 for(const q of D.questions){const p=D.points.find(p=>p.id===q.point);assert.ok(p&&p.subject===q.subject,q.id);assert.equal(q.options.length,4);const a=Array.isArray(q.answer)?q.answer:[q.answer];assert.ok(a.length&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<4));assert.ok(q.explanation);}
});
