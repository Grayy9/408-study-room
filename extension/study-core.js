(function(g){
'use strict';
const finite=(x,name)=>{if(typeof x!=='number'||!Number.isFinite(x))throw new Error(name+'必须是有限数值');};
const functions={
 square:{f:x=>x*x,d:x=>2*x,F:x=>x*x*x/3},
 cubic:{f:x=>x*x*x,d:x=>3*x*x,F:x=>x**4/4},
 sin:{f:Math.sin,d:Math.cos,F:x=>-Math.cos(x)},
 exp:{f:Math.exp,d:Math.exp,F:Math.exp},
 log:{f:Math.log,d:x=>1/x,F:x=>x*Math.log(x)-x},
 inverse:{f:x=>1/x,d:x=>-1/(x*x),F:x=>Math.log(Math.abs(x))}
};
function getFunction(kind,a,b=a){
 const f=functions[kind];if(!f)throw new Error('请选择支持的函数');
 for(const x of [a,b]){finite(x,'自变量');if(Math.abs(x)>20)throw new Error('演示范围为−20到20');}
 if(kind==='log'&&Math.min(a,b)<=0)throw new Error('ln(x)的演示区间必须全部大于0');
 if(kind==='inverse'&&Math.min(a,b)<=0&&Math.max(a,b)>=0)throw new Error('1/x的演示区间不能包含或跨过0');
 return f;
}
function tangent(kind,x){const f=getFunction(kind,x),y=f.f(x),slope=f.d(x);if(!Number.isFinite(y)||!Number.isFinite(slope))throw new Error('参数导致数值溢出，请远离奇点');return {x,y,slope};}
function integrate(kind,a,b,steps=24){
 const f=getFunction(kind,a,b);if(!Number.isInteger(steps)||steps<2||steps>200)throw new Error('分段数需为2到200的整数');
 const h=(b-a)/steps,samples=Array.from({length:steps+1},(_,i)=>{const x=a+h*i;return {x,y:f.f(x)};});
 if(samples.some(p=>!Number.isFinite(p.y)))throw new Error('采样数值溢出，请远离奇点');
 const approx=h*(samples[0].y/2+samples.at(-1).y/2+samples.slice(1,-1).reduce((s,v)=>s+v.y,0));
 const exact=f.F(b)-f.F(a);if(!Number.isFinite(approx)||!Number.isFinite(exact))throw new Error('积分结果数值溢出，请调整区间');
 return {approx,exact,samples,step:h};
}
function normalProbability(z){
 finite(z,'z');if(Math.abs(z)>8)throw new Error('z的演示范围为−8到8');
 if(z===0)return .5;
 const x=Math.abs(z)/Math.SQRT2,t=1/(1+.3275911*x);
 const erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);
 return (1+(z<0?-erf:erf))/2;
}
function grade(answer,selected){
 const a=Array.isArray(answer)?answer:[answer],s=Array.isArray(selected)?selected:[selected];
 return a.length>0&&a.length===s.length&&new Set(a).size===a.length&&new Set(s).size===s.length&&s.every(i=>Number.isInteger(i)&&a.includes(i));
}
function normalize(raw,n,questions){
 const p=typeof raw?.p==='string'?raw.p.split('').map(Number):raw?.p;
 const out={p:Array.from({length:n},(_,i)=>[0,1,2].includes(p?.[i])?p[i]:0),f:[],t:Array(n).fill(0),n:{},w:[],attempts:0,correct:0};
 const indexes=a=>Array.isArray(a)?[...new Set(a.filter(i=>Number.isInteger(i)&&i>=0&&i<n))]:[];
 out.f=indexes(raw?.f);if(Array.isArray(raw?.t))out.t=out.t.map((_,i)=>Number.isInteger(raw.t[i])&&raw.t[i]>=0&&raw.t[i]<1000000?raw.t[i]:0);
 let chars=0;for(let i=0;i<n;i++){const text=raw?.n?.[i];if(typeof text==='string'&&text.length<=500&&chars+text.length<=2000){out.n[i]=text;chars+=text.length;}}
 out.w=Array.isArray(raw?.w)?[...new Set(raw.w.filter(id=>questions.includes(id)))]:[];
 for(const key of ['attempts','correct'])if(Number.isInteger(raw?.[key])&&raw[key]>=0)out[key]=Math.min(raw[key],100000000);
 out.correct=Math.min(out.correct,out.attempts);return out;
}
function decodeBackup(b,ids,questions){
 let oldIds;
 if(b?.app==='study408'&&b.schema===1&&b.dataset==='408-core-1'&&b.total===292)oldIds=ids.slice(0,292);
 else if(b?.app==='kaoyan-study-room'&&b.schema===2&&b.dataset==='kaoyan-core-2'&&Array.isArray(b.pointIds)&&b.pointIds.length===b.total)oldIds=b.pointIds;
 else throw new Error('备份格式或内容版本不兼容，当前记录未改变');
 if(!oldIds.length||new Set(oldIds).size!==oldIds.length||oldIds.some(id=>typeof id!=='string'||!ids.includes(id))||typeof b.state?.p!=='string'||b.state.p.length!==oldIds.length||!/^[012]+$/.test(b.state.p))throw new Error('备份ID或掌握度数据损坏，当前记录未改变');
 const incoming=normalize(b.state,oldIds.length,questions),out=normalize({},ids.length,questions),mapping=oldIds.map(id=>ids.indexOf(id));
 for(let i=0;i<oldIds.length;i++){const at=mapping[i];out.p[at]=incoming.p[i];out.t[at]=incoming.t[i];if(Object.hasOwn(incoming.n,i))out.n[at]=incoming.n[i];}
 out.f=incoming.f.map(i=>mapping[i]);out.w=incoming.w;out.attempts=incoming.attempts;out.correct=incoming.correct;
 return out;
}
function mergeProgress(current,incoming){
 const out={...current,p:current.p.map((v,i)=>Math.max(v,incoming.p[i]||0)),f:[...new Set([...current.f,...incoming.f])],w:[...new Set([...current.w,...incoming.w])],n:{...current.n},t:current.t.map((v,i)=>v&&incoming.t[i]?Math.min(v,incoming.t[i]):v||incoming.t[i]||0)};
 let chars=Object.values(out.n).reduce((n,v)=>n+v.length,0);for(const [i,text] of Object.entries(incoming.n))if(!out.n[i]&&chars+text.length<=2000){out.n[i]=text;chars+=text.length;}
 out.attempts=Math.max(current.attempts,incoming.attempts);out.correct=Math.min(out.attempts,Math.max(current.correct,incoming.correct));return out;
}
function progressSummary(data,mastery,scope={}){
 const courses=new Map(data.subjects.map(s=>[s.id,s.course]));let total=0,mastered=0,learning=0;
 data.points.forEach((p,i)=>{
  if(scope.course&&scope.course!=='all'&&courses.get(p.subject)!==scope.course||scope.subject&&scope.subject!=='all'&&p.subject!==scope.subject||scope.chapter&&scope.chapter!=='all'&&p.chapter!==scope.chapter)return;
  total++;const level=typeof mastery==='string'?Number(mastery[i]):mastery?.[i];if(level===2)mastered++;else if(level===1)learning++;
 });
 return {total,mastered,learning,unread:total-mastered-learning,percent:total?Math.round(mastered/total*1000)/10:0};
}
// Explicit conceptual connections supplement the same-chapter revision path.
const relatedGroups=[['co031','co036','os045','os046'],['ds025','ds027','ds034'],['ma009','ma010','ma038','ma039','ma040'],['er007','er026'],['pm009','ph002','px002'],['pm011','pm015','pt001']];
function relatedPoints(data,id){
 const index=data.points.findIndex(p=>p.id===id);if(index<0)return [];
 const source=data.points[index],courses=new Map(data.subjects.map(s=>[s.id,s.course])),linked=new Set(relatedGroups.filter(group=>group.includes(id)).flat()),body=[source.core,source.formula,source.trap,source.question,source.answer].join(' ');
 return data.points.flatMap((p,i)=>{
  if(p.id===id||courses.get(p.subject)!==courses.get(source.subject))return [];
  const rank=linked.has(p.id)?0:p.title.length>=4&&body.includes(p.title)?1:p.chapter===source.chapter?2:3;
  return rank<3?[{...p,relationship:rank===0?'关联考点':rank===1?'概念关联':'同章延伸',rank,distance:Math.abs(i-index)}]:[];
 }).sort((a,b)=>a.rank-b.rank||a.distance-b.distance).slice(0,6).map(({rank,distance,...p})=>p);
}
function resourceLinks(data,id){
 const p=data.points.find(p=>p.id===id);if(!p)return [];
 const subject=data.subjects.find(s=>s.id===p.subject),course=data.courses.find(c=>c.id===subject.course),query=course.name+' '+subject.name+' '+p.title;
 return [{id:'bilibili',label:'B站 · 本知识点视频',href:'https://search.bilibili.com/all?keyword='+encodeURIComponent(query)},{id:'mooc',label:'中国大学MOOC · 相关课程',href:'https://www.icourse163.org/search.htm?search='+encodeURIComponent(subject.name)+'#/'}];
}
const api={tangent,integrate,normalProbability,grade,decodeBackup,mergeProgress,progressSummary,relatedPoints,resourceLinks};g.KaoyanCore=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
