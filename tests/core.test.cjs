const {test}=require('node:test');
const assert=require('node:assert/strict');
const C=require('../extension/core.js');

test('32位地址0x12345678按64字节块和64组拆成标记组号偏移',()=>{
  const r=C.cacheAddress('0x12345678',32,64,64); assert.ok(r);
  assert.equal(r.offset,56);assert.equal(r.index,25);assert.equal(r.tag,'74565');
  assert.deepEqual(r.bits,{tag:20,index:6,offset:6});
});
test('Cache拒绝非2的幂与越界地址',()=>{
  assert.throws(()=>C.cacheAddress('0x100000000',32,64,64));
  assert.throws(()=>C.cacheAddress('12',32,30,64));
});
test('IPv4 /26获得正确网络广播可用地址',()=>{
  const r=C.subnet('192.168.1.130',26);assert.ok(r);
  assert.equal(r.network,'192.168.1.128');assert.equal(r.broadcast,'192.168.1.191');
  assert.equal(r.mask,'255.255.255.192');assert.equal(r.hosts,62);assert.equal(r.first,'192.168.1.129');
});
test('IPv4支持/0、点到点/31及单地址/32边界',()=>{
  assert.equal(C.subnet('10.1.2.3',0)?.network,'0.0.0.0');
  assert.equal(C.subnet('10.0.0.0',31)?.hosts,2);
  assert.equal(C.subnet('10.0.0.1',32)?.hosts,1);
});
test('IPv4拒绝非法八位组和前缀',()=>{
  assert.throws(()=>C.subnet('256.1.1.1',24));assert.throws(()=>C.subnet('10.1.2.3',33));
});
test('经典页面引用序列3页框FIFO10次LRU9次OPT7次缺页',()=>{
  const seq=[7,0,1,2,0,3,0,4,2,3,0,3,2];
  for(const [alg,n] of [['FIFO',10],['LRU',9],['OPT',7]]){
    const r=C.replacement(seq,3,alg);assert.ok(r);assert.equal(r.faults,n);assert.equal(r.steps.length,seq.length);
  }
});
test('FIFO展示Belady异常',()=>{
  const seq=[1,2,3,4,1,2,5,1,2,3,4,5];
  assert.equal(C.replacement(seq,3,'FIFO')?.faults,9);
  assert.equal(C.replacement(seq,4,'FIFO')?.faults,10);
});
test('页面命中不会触发FIFO次序更新',()=>{
  const r=C.replacement([1,2,1,3],2,'FIFO');assert.ok(r);
  assert.equal(r.steps[3].replaced,1);
});
test('三种排序轨迹正确处理重复及负数',()=>{
  for(const alg of ['bubble','insertion','selection']){
    const t=C.sortTrace([5,-1,5,2,0],alg);assert.ok(Array.isArray(t));
    assert.deepEqual(t.at(-1).values,[-1,0,2,5,5]);
  }
});
test('折半查找命中及失败均记录合法中点',()=>{
  const r=C.binaryTrace([1,3,5,7,9],7);assert.ok(r);assert.equal(r.found,3);
  assert.equal(C.binaryTrace([1,3,5],4)?.found,-1);
});
test('折半查找拒绝未排序输入',()=>assert.throws(()=>C.binaryTrace([3,1,2],2)));
test('TCP理想轮次慢开始至门限后线性增加',()=>{
  const r=C.tcpTrace(7,8,0,'none','reno');assert.ok(Array.isArray(r));
  assert.deepEqual(r.map(x=>x.cwnd),[1,2,4,8,9,10,11]);
});
test('TCP超时回1与Reno三重复ACK减半分开处理',()=>{
  assert.equal(C.tcpTrace(6,8,4,'timeout','reno')?.[4].cwnd,1);
  assert.equal(C.tcpTrace(6,8,4,'dup','reno')?.[4].cwnd,4);
  assert.equal(C.tcpTrace(6,8,4,'dup','tahoe')?.[4].cwnd,1);
});
