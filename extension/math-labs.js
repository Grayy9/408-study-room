(function(g){
'use strict';
const K=g.KaoyanCore;
function fields(kind,f,input,select){
 const functions=[['square','x²'],['cubic','x³'],['sin','sin(x)'],['exp','eˣ'],['log','ln(x)']];
 if(kind==='tangent')return select('lab-function','函数 f(x)',f.function,functions)+input('lab-x','切点横坐标（−20～20）',f.x,'number','step="any" min="-20" max="20"');
 if(kind==='integral')return select('lab-function','被积函数',f.function,[...functions,['inverse','1/x']])+input('lab-a','积分下限 a',f.a,'number','step="any" min="-20" max="20"')+input('lab-b','积分上限 b',f.b,'number','step="any" min="-20" max="20"')+select('lab-steps','梯形分段数 n',f.steps,[4,8,16,24,50,100,200]);
 return input('lab-z','标准化值 z（−8～8）',f.z,'number','step="any" min="-8" max="8"');
}
function graph(series,width,label,yLabel='f(x)',xLabel='x'){
 const w=width,h=250,L=56,R=20,T=22,B=36,all=series.flatMap(s=>s.values),xs=all.map(v=>v.x),ys=[0,...all.map(v=>v.y)],xmin=Math.min(...xs),xmax=Math.max(...xs),x0=xmin===xmax?xmin-1:xmin,x1=xmin===xmax?xmax+1:xmax,lo=Math.min(...ys),hi=Math.max(...ys),pad=(hi-lo||1)*.1,y0=lo>=0?0:lo-pad,y1=hi>0?hi+pad:lo<0?0:1;
 const x=v=>L+(v-x0)/(x1-x0||1)*(w-L-R),y=v=>h-B-(v-y0)/(y1-y0)*(h-T-B),fmt=v=>v===0?'0':Math.abs(v)>=1000||Math.abs(v)<.001?v.toExponential(1):Number(v.toPrecision(3));
 let svg=`<svg class="s-lab-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><text x="${L}" y="13" fill="var(--s-muted)" font-size="12">${yLabel}</text><text x="${w-R}" y="${h}" fill="var(--s-muted)" font-size="12" text-anchor="end">${xLabel}</text>`;
 for(let i=0;i<5;i++){const v=y0+(y1-y0)*i/4;svg+=`<line x1="${L}" y1="${y(v)}" x2="${w-R}" y2="${y(v)}" stroke="var(--s-line)"/><text x="${L-7}" y="${y(v)+4}" text-anchor="end" fill="var(--s-muted)" font-size="12">${fmt(v)}</text>`;}
 const xTicks=w<360?3:5;
 for(let i=0;i<xTicks;i++){const v=x0+(x1-x0)*i/(xTicks-1);svg+=`<text x="${x(v)}" y="${h-16}" text-anchor="middle" fill="var(--s-muted)" font-size="12">${fmt(v)}</text>`;}
 svg+=`<line x1="${L}" y1="${y(0)}" x2="${w-R}" y2="${y(0)}" stroke="var(--s-muted)"/>`;
 series.forEach((s,j)=>{if(s.fill&&s.values.length)svg+=`<polygon points="${x(s.values[0].x)},${y(0)} ${s.values.map(v=>`${x(v.x)},${y(v.y)}`).join(' ')} ${x(s.values.at(-1).x)},${y(0)}" fill="var(--s-accent)" fill-opacity=".18"/>`;svg+=`<polyline points="${s.values.map(v=>`${x(v.x)},${y(v.y)}`).join(' ')}" fill="none" stroke="${j?'var(--s-muted)':'var(--s-accent)'}" stroke-width="${j?1.5:2.5}" ${s.dash?'stroke-dasharray="6 4"':''}/>`;});
 return svg+'</svg>';
}
function visual(kind,f,r,width){
 if(kind==='tangent'){
  const at=Number(f.x),min=f.function==='log'?at/2:Math.max(-20,at-3),max=f.function==='log'?Math.min(20,at*2):Math.min(20,at+3),fn={square:x=>x*x,cubic:x=>x*x*x,sin:Math.sin,exp:Math.exp,log:Math.log}[f.function],values=Array.from({length:101},(_,i)=>{const x=min+(max-min)*i/100;return {x,y:fn(x)};}),line=[min,max].map(x=>({x,y:r.y+r.slope*(x-at)}));
  return graph([{values},{values:line,dash:true}],width,'函数曲线与当前切线')+`<div class="s-formula">f(${at}) = ${r.y.toPrecision(7)}\nf′(${at}) = ${r.slope.toPrecision(7)}\n切线：y = ${r.y.toPrecision(5)} + (${r.slope.toPrecision(5)}) × (x − (${at}))</div><p class="s-small s-gap">实线为函数，虚线为切线；切线描述切点附近的一阶近似。示意范围随切点变化。</p>`;
 }
 if(kind==='integral')return graph([{values:r.samples,fill:true}],width,'梯形法下的函数与有向面积')+`<div class="s-formula">复合梯形法：${r.approx.toPrecision(9)}\n由原函数核对：${r.exact.toPrecision(9)}\n绝对误差：${Math.abs(r.approx-r.exact).toPrecision(4)}</div><p class="s-small s-gap">用n个梯形近似有向积分，反向积分符号改变。此演示只支持所列函数，不能替代证明；不处理穿越奇点的反常积分。</p>`;
 const z=Number(f.z),values=Array.from({length:161},(_,i)=>{const x=-4+i/20;return {x,y:Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)};}),cut=Math.max(-4,Math.min(4,z)),area=values.filter(p=>p.x<cut);area.push({x:cut,y:Math.exp(-cut*cut/2)/Math.sqrt(2*Math.PI)});
 return graph([{values},{values:area,fill:true}],width,'标准正态密度及z左侧面积','φ(z)','z')+`<div class="s-formula">Φ(${z}) = P(Z ≤ ${z}) ≈ ${r.probability.toFixed(7)}\n右尾概率 ≈ ${(1-r.probability).toFixed(7)}</div><p class="s-small s-gap">标准正态 Z～N(0,1)；曲线是概率密度，不是某一点的概率。图示截取[−4,4]，数值按完整分布近似计算。</p>`;
}
g.KaoyanMathLab={fields,visual};
})(globalThis);
