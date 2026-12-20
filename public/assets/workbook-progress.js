// Single source for workbook progress on the lesson cards and journey page.
export const sections=[{id:'intro',title:'Intro - Giving & End Time Readiness'},{id:'step-1',title:'Step 1 - Take Control of Your Money'},{id:'step-2',title:'Step 2 - Break Free From Debt'},{id:'step-3',title:'Step 3 - Build Your Financial Safety Net'},{id:'step-4',title:"Step 4 - Create the Future You've Always Wanted"},{id:'step-5',title:'Step 5 - Protect Your Family and Your Assets'},{id:'step-6',title:'Step 6 - Live Generously and Give With Purpose'},{id:'step-7',title:'Step 7 - Putting Your Financial Freedom Plan Into Action'}];
export const answerTotals=[19,116,148,124,122,117,100,133];
export function summarizeProgress(progress=[],answers=[]){
 const done=new Set(progress.filter(x=>x.completed).map(x=>x.section_id));
 const counts=sections.map((s,i)=>new Set(answers.filter(a=>a.section_id===s.id&&(a.answer_value===true||(typeof a.answer_value==='string'&&a.answer_value.trim().length>0))).map(a=>a.answer_id)).size);
 const answered=counts.reduce((sum,n,i)=>sum+Math.min(n,answerTotals[i]),0);
 // Reserve the last unit of each lesson for explicit completion.
 const credited=counts.reduce((sum,n,i)=>sum+(done.has(sections[i].id)?answerTotals[i]:Math.min(n,answerTotals[i]-1)),0);
 const total=answerTotals.reduce((a,b)=>a+b,0),pct=100*credited/total;
 const label=pct===100?'100%':pct===0?'0%':Math.min(99.9,Math.max(0.1,Math.round(pct*10)/10)).toFixed(1)+'%';
 const next=sections.findIndex(s=>!done.has(s.id)),finished=sections.filter(s=>done.has(s.id)).length;
 return {done,counts,answered,total,pct,label,next,finished};
}
