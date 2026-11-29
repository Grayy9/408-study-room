const test=require('node:test'),assert=require('node:assert/strict');
let C;try{C=require('../extension/study-core.js');}catch{}
test('切线提供准确函数值与导数，定义域错误明确拒绝',()=>{
 assert.ok(C,'study-core尚未实现');assert.deepEqual(C.tangent('square',2),{x:2,y:4,slope:4});
 assert.equal(C.tangent('sin',0).slope,1);assert.equal(C.tangent('exp',0).y,1);
 assert.throws(()=>C.tangent('log',0));assert.throws(()=>C.tangent('square',Infinity));
 assert.throws(()=>C.tangent('log',Number.MIN_VALUE),'极小正数引起导数溢出时必须拒绝');
});
test('复合梯形积分保留方向并提供解析核对值',()=>{
 assert.ok(C);const r=C.integrate('square',0,1,100);assert.ok(Math.abs(r.approx-1/3)<.0001);assert.equal(r.exact,1/3);
 assert.equal(r.samples.length,101);assert.ok(Math.abs(C.integrate('sin',Math.PI,0,100).exact+2)<1e-12);
 assert.equal(C.integrate('square',2,2,24).approx,0);assert.throws(()=>C.integrate('inverse',-1,1,20));
 assert.throws(()=>C.integrate('square',0,1,0));assert.throws(()=>C.integrate('square',0,1,1e7));
 assert.throws(()=>C.integrate('inverse',Number.MIN_VALUE,1,24),'不能把溢出的采样值画成有效积分');
});
test('标准正态CDF有正确对称性和边界',()=>{
 assert.ok(C);assert.ok(Math.abs(C.normalProbability(0)-.5)<1e-7);
 assert.ok(Math.abs(C.normalProbability(1.96)-.9750021)<1e-6);
 assert.ok(Math.abs(C.normalProbability(-1)+C.normalProbability(1)-1)<1e-12);
 assert.throws(()=>C.normalProbability(NaN));assert.throws(()=>C.normalProbability(9));
});
test('多选题采用完整集合判分，漏选多选与重复选项不得分',()=>{
 assert.ok(C);assert.equal(C.grade(2,[2]),true);assert.equal(C.grade([0,2],[2,0]),true);
 assert.equal(C.grade([0,2],[0]),false);assert.equal(C.grade([0,2],[0,1,2]),false);
 assert.equal(C.grade([0,2],[0,0,2]),false);assert.equal(C.grade([0,2],[]),false);
});
const ids=Array.from({length:295},(_,i)=>'p'+i);
test('旧292条408备份追加新知识点时保留收藏、笔记和日期的原位置',()=>{
 assert.ok(C);const p='2'+'0'.repeat(290)+'1';
 const r=C.decodeBackup({app:'study408',schema:1,dataset:'408-core-1',total:292,state:{p,f:[291],n:{291:'旧笔记'},t:[123],w:['q1'],attempts:2,correct:1}},ids,['q1']);
 assert.equal(r.p.length,295);assert.equal(r.p[0],2);assert.equal(r.p[291],1);assert.equal(r.p[292],0);
 assert.deepEqual(r.f,[291]);assert.equal(r.n[291],'旧笔记');assert.equal(r.t[0],123);assert.deepEqual(r.w,['q1']);
});
test('新版备份根据ID映射而非备份中的数组顺序，并拒绝损坏数据',()=>{
 assert.ok(C);const b={app:'kaoyan-study-room',schema:2,dataset:'kaoyan-core-2',total:2,pointIds:['p2','p0'],state:{p:'21',f:[0],n:{0:'对应p2'},t:[20,30]}};
 const r=C.decodeBackup(b,ids,[]);assert.equal(r.p[2],2);assert.equal(r.p[0],1);assert.deepEqual(r.f,[2]);assert.equal(r.n[2],'对应p2');assert.equal(r.t[0],30);
 assert.throws(()=>C.decodeBackup({...b,pointIds:['p0','p0']},ids,[]));
 assert.throws(()=>C.decodeBackup({...b,state:{p:'29'}},ids,[]));
 assert.throws(()=>C.decodeBackup({...b,dataset:'unknown'},ids,[]));
});
test('备份合并保持已有冲突笔记、较高掌握度与较早复习日',()=>{
 assert.ok(C);const a={p:[1,0],f:[0],n:{0:'当前'},t:[30,0],w:['q1'],attempts:4,correct:3};
 const b={p:[2,1],f:[1],n:{0:'导入',1:'新笔记'},t:[20,40],w:['q2'],attempts:2,correct:1};
 const r=C.mergeProgress(a,b);assert.deepEqual(r.p,[2,1]);assert.deepEqual(r.f,[0,1]);assert.deepEqual(r.n,{0:'当前',1:'新笔记'});assert.deepEqual(r.t,[20,40]);assert.equal(r.attempts,4);
 assert.equal(a.p[0],1,'合并不能改写传入状态');
});
