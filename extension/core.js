(function(g){
  'use strict';
  const integer=(n,min,max,label)=>{if(!Number.isInteger(n)||n<min||n>max)throw new Error(label+'超出允许范围');};
  const power=n=>Number.isSafeInteger(n)&&n>0&&Number.isInteger(Math.log2(n));
  function cacheAddress(address,addressBits,blockSize,sets){
    integer(addressBits,8,64,'地址位数');
    if(!power(blockSize)||!power(sets))throw new Error('块大小和组数必须是2的幂');
    const ob=Math.log2(blockSize),ib=Math.log2(sets),tb=addressBits-ob-ib;
    if(tb<0)throw new Error('块内地址与组号超过总地址位数');
    const text=String(address).trim();if(!/^(?:0x[0-9a-f]+|[0-9]+)$/i.test(text))throw new Error('请输入十进制或0x开头的十六进制地址');
    const a=BigInt(text);if(a<0n||a>=(1n<<BigInt(addressBits)))throw new Error('地址超出设定的地址空间');
    const block=a/BigInt(blockSize),tag=block/BigInt(sets);
    return {offset:Number(a%BigInt(blockSize)),index:Number(block%BigInt(sets)),tag:String(tag),tagHex:'0x'+tag.toString(16).toUpperCase(),blockNumber:String(block),bits:{tag:tb,index:ib,offset:ob},binary:a.toString(2).padStart(addressBits,'0')};
  }
  function subnet(ip,prefix){
    integer(prefix,0,32,'CIDR前缀');
    const parts=String(ip).trim().split('.');
    if(parts.length!==4||parts.some(x=>!/^\d{1,3}$/.test(x)||Number(x)>255))throw new Error('请输入4段0～255的IPv4地址');
    const number=parts.reduce((n,x)=>(n<<8n)+BigInt(x),0n),all=(1n<<32n)-1n;
    const mask=prefix===0?0n:(all<<BigInt(32-prefix))&all;
    const network=number&mask,broadcast=network|(all^mask);
    const fmt=n=>[24n,16n,8n,0n].map(s=>String((n>>s)&255n)).join('.');
    const special=prefix>=31,total=2**(32-prefix);
    return {network:fmt(network),broadcast:fmt(broadcast),mask:fmt(mask),first:fmt(special?network:network+1n),last:fmt(special?broadcast:broadcast-1n),hosts:special?total:total-2,total,prefix,binary:number.toString(2).padStart(32,'0'),note:prefix===31?'按RFC 3021点到点链路模型，两地址均可使用；普通子网题需看题设':prefix===32?'单一主机路由，仅一个地址':'普通子网模型，扣除网络地址与定向广播地址'};
  }
  function replacement(sequence,capacity,algorithm){
    integer(capacity,1,8,'页框数');
    if(!Array.isArray(sequence)||!sequence.length||sequence.length>50||sequence.some(x=>!Number.isInteger(x)||x<0||x>999))throw new Error('请输入1～50个0～999的页面号');
    if(!['FIFO','LRU','OPT'].includes(algorithm))throw new Error('未知置换算法');
    const frames=Array(capacity).fill(null),last=new Map(),steps=[];let pointer=0,faults=0;
    sequence.forEach((page,i)=>{
      let slot=frames.indexOf(page),fault=slot<0,replaced=null;
      if(fault){
        faults++;slot=frames.indexOf(null);
        if(slot<0){
          if(algorithm==='FIFO')slot=pointer;
          else if(algorithm==='LRU')slot=frames.reduce((best,p,j)=>last.get(p)<last.get(frames[best])?j:best,0);
          else {let far=-1;frames.forEach((p,j)=>{let next=sequence.indexOf(p,i+1);if(next<0)next=Infinity;if(next>far){far=next;slot=j;}});}
          replaced=frames[slot];
        }
        frames[slot]=page;if(algorithm==='FIFO')pointer=(slot+1)%capacity;
      }
      last.set(page,i);steps.push({page,index:i,frames:[...frames],fault,replaced,slot,faults});
    });
    return {steps,faults,hits:sequence.length-faults,rate:faults/sequence.length};
  }
  function sortTrace(input,algorithm){
    if(!Array.isArray(input)||input.length<2||input.length>14||input.some(x=>!Number.isFinite(x)||Math.abs(x)>999))throw new Error('请输入2～14个-999～999之间的数');
    if(!['bubble','insertion','selection'].includes(algorithm))throw new Error('未知排序算法');
    const a=[...input],steps=[],push=(active,text)=>steps.push({values:[...a],active:[...active],text});push([],'初始序列');
    if(algorithm==='bubble'){
      for(let end=a.length-1;end>0;end--){let changed=false;for(let j=0;j<end;j++){
        if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];changed=true;push([j,j+1],'相邻逆序，交换；本趟最大值逐步向右移动');}
        else push([j,j+1],'相邻有序，无需交换');
      }if(!changed){push([],'本趟未发生交换，可提前结束');break;}}
    }else if(algorithm==='insertion'){
      for(let i=1;i<a.length;i++){const value=a[i];let j=i-1;push([i],'暂存待插入元素 '+value);while(j>=0&&a[j]>value){a[j+1]=a[j];push([j,j+1],'大于待插入值的元素右移一位；待插入值仍暂存在变量中');j--;}a[j+1]=value;push([j+1],'把暂存值 '+value+' 插入有序前缀');}
    }else{
      for(let i=0;i<a.length-1;i++){let min=i;for(let j=i+1;j<a.length;j++){if(a[j]<a[min])min=j;push([i,min,j],'扫描未排序部分，当前最小值为 '+a[min]);}if(min!==i){[a[i],a[min]]=[a[min],a[i]];push([i,min],'本趟最小值与未排序区首元素交换');}}
    }
    push([],'排序完成');return steps;
  }
  function binaryTrace(a,target){
    if(!Array.isArray(a)||!a.length||a.length>20||a.some(x=>!Number.isFinite(x))||!Number.isFinite(target))throw new Error('请输入1～20个有序数和有效目标值');
    if(a.some((v,i)=>i&&v<a[i-1]))throw new Error('折半查找要求数组按非递减顺序排列');
    let low=0,high=a.length-1,found=-1;const steps=[];
    while(low<=high){const mid=Math.floor((low+high)/2),cmp=target===a[mid]?0:target<a[mid]?-1:1;steps.push({low,high,mid,cmp,value:a[mid],text:cmp===0?'目标与中点相等，查找成功':cmp<0?'目标小于中点，保留左半区间':'目标大于中点，保留右半区间'});if(!cmp){found=mid;break;}if(cmp<0)high=mid-1;else low=mid+1;}
    if(found<0)steps.push({low,high,mid:-1,cmp:null,text:'low > high，候选区间为空，查找失败'});
    return {steps,found};
  }
  function tcpTrace(rounds,threshold,eventRound,eventKind,model){
    integer(rounds,4,24,'RTT轮数');integer(threshold,2,64,'慢开始门限');integer(eventRound,0,rounds,'事件轮次');
    if(!['none','timeout','dup'].includes(eventKind)||!['reno','tahoe'].includes(model))throw new Error('未知TCP模型');
    let cwnd=1,ssthresh=threshold;const rows=[];
    for(let r=1;r<=rounds;r++){
      const event=r===eventRound?eventKind:'none';rows.push({round:r,cwnd,ssthresh,event,phase:cwnd<ssthresh?'慢开始':'拥塞避免'});
      if(event!=='none') {ssthresh=Math.max(2,Math.floor(cwnd/2));cwnd=event==='dup'&&model==='reno'?ssthresh:1;}
      else cwnd=cwnd<ssthresh?Math.min(2*cwnd,ssthresh):cwnd+1;
    }
    return rows;
  }
  const api={cacheAddress,subnet,replacement,sortTrace,binaryTrace,tcpTrace};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  g.Study408Core=api;
})(globalThis);
