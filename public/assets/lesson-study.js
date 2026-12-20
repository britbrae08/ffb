(()=>{
const article=document.querySelector('main>article'),section=location.pathname.match(/\/blueprint\/(intro|step-[1-7])(?:\/|$)/)?.[1];if(!article||!section)return;
const colors={yellow:'#ffea78',green:'#b9edb3',pink:'#ffc4dc',blue:'#b6e0ff'};
const bar=document.createElement('div');bar.className='study-bar';bar.innerHTML='<span class="study-status" role="status">Select workbook text to highlight or unhighlight it.</span>';const mount=document.querySelector('[data-lesson-study-tools]');if(mount)mount.append(bar);else document.querySelector('footer')?.prepend(bar);
const pop=document.createElement('div');pop.className='study-pop';pop.hidden=true;pop.setAttribute('role','toolbar');pop.setAttribute('aria-label','Selected text study tools');for(const [name,color] of Object.entries(colors)){const b=document.createElement('button');b.type='button';b.className='study-color';b.style.background=color;b.title=name+' highlight';b.setAttribute('aria-label',name+' highlight');b.dataset.color=name;pop.append(b);}const unhighlight=document.createElement('button');unhighlight.type='button';unhighlight.className='study-color study-unhighlight';unhighlight.dataset.action='unhighlight';unhighlight.title='Unhighlight selected text';unhighlight.setAttribute('aria-label','Unhighlight selected text');pop.append(unhighlight);const dismiss=document.createElement('button');
dismiss.type='button';
dismiss.dataset.action='close';
dismiss.setAttribute('aria-label','Close highlighter');
dismiss.title='Close';
dismiss.textContent='×';
pop.append(dismiss);const popStatus=document.createElement('span');popStatus.className='study-pop-status';popStatus.hidden=true;popStatus.setAttribute('role','status');pop.append(popStatus);document.body.append(pop);

let client=null,user=null,rows=[],position=null,selected=null,active=null,ready=false,busy=false,epoch=0,scrollTimer=null,positionBusy=false,positionQueued=false;
const status=bar.querySelector('.study-status'),say=s=>{status.textContent=s;popStatus.textContent=s;popStatus.hidden=!/could not|unavailable|saving|no saved highlight/i.test(s);};
const topicOf=n=>(n?.nodeType===1?n:n?.parentElement)?.closest('.lesson-panel');
const roots=p=>[p.querySelector('.topic-title'),p.querySelector('.topic-content')].filter(Boolean);
function nodes(p){const list=[];for(const root of roots(p)){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('button,input,textarea,select,.topic-nav,script,style')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});while(w.nextNode())list.push(w.currentNode);}return list;}
function index(p){let at=0;return nodes(p).map(n=>{const x={n,start:at,end:at+n.length};at=x.end;return x;});}
function point(list,n,o){let x=list.find(x=>x.n===n);return x?x.start+o:null;}
function unwrap(){article.querySelectorAll('mark[data-study-id]').forEach(m=>m.replaceWith(...m.childNodes));article.querySelectorAll('.topic-title,.topic-content').forEach(n=>n.normalize());}
function resolve(r,list){const all=list.map(x=>x.n.data).join('');if(!r.quote)return null;if(all.slice(r.start_offset,r.end_offset)===r.quote)return [r.start_offset,r.end_offset];const at=all.indexOf(r.quote);return at>=0&&all.indexOf(r.quote,at+1)<0?[at,at+r.quote.length]:null;}
function paint(){unwrap();for(const p of article.querySelectorAll('.lesson-panel')){const items=rows.filter(r=>r.topic_id===p.id&&r.kind!=='bookmark'&&r.quote);const list=index(p);const ranges=items.map(r=>({r,range:resolve(r,list)})).filter(x=>x.range);for(const x of list){const relevant=ranges.filter(y=>y.range[0]<x.end&&y.range[1]>x.start);if(!relevant.length)continue;const cuts=[0,x.n.length,...relevant.flatMap(y=>[Math.max(0,y.range[0]-x.start),Math.min(x.n.length,y.range[1]-x.start)])].sort((a,b)=>a-b).filter((v,i,a)=>i===0||v!==a[i-1]);const frag=document.createDocumentFragment();for(let i=1;i<cuts.length;i++){let a=cuts[i-1],b=cuts[i];const matches=relevant.filter(y=>y.range[0]<x.start+b&&y.range[1]>x.start+a);const text=x.n.data.slice(a,b);if(!matches.length){frag.append(document.createTextNode(text));continue;}const highlight=matches.filter(y=>y.r.kind==='highlight').at(-1)?.r,note=matches.filter(y=>y.r.kind==='note').at(-1)?.r,r=note||highlight,m=document.createElement('mark');m.className='study-mark';m.dataset.studyId=r.id;m.style.background=highlight?(colors[highlight.color]||colors.yellow):'transparent';if(note)m.style.textDecoration='underline dotted';m.textContent=text;m.title=note?'Personal note':'Saved highlight';frag.append(m);}x.n.replaceWith(frag);}}
}
function choose(){if(busy)return;const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount)return;const r=s.getRangeAt(0),p=topicOf(r.startContainer);if(!p||p!==topicOf(r.endContainer)||!article.contains(p))return;const list=index(p),a=point(list,r.startContainer,r.startOffset),b=point(list,r.endContainer,r.endOffset);if(a===null||b===null||b<=a)return;const quote=list.map(x=>x.n.data).join('').slice(a,b);if(!quote.trim()||quote.length>20000)return;selected={topic_id:p.id,start_offset:a,end_offset:b,quote};active=null;popStatus.hidden=true;pop.hidden=false;}
let selectionTimer;document.addEventListener('selectionchange',()=>{clearTimeout(selectionTimer);selectionTimer=setTimeout(choose,180);});article.addEventListener('pointerup',()=>setTimeout(choose,50));article.addEventListener('keyup',()=>setTimeout(choose,50));pop.addEventListener('pointerdown',e=>e.preventDefault());
function currentTopic(){const ps=[...article.querySelectorAll('.lesson-panel[open]')];return ps.find(p=>{const b=p.getBoundingClientRect();return b.top<=150&&b.bottom>100;})||ps.find(p=>p.getBoundingClientRect().bottom>0)||ps[0]||article.querySelector('.lesson-panel');}
function go(topic,offset=0){const p=document.getElementById(topic);if(!p||!article.contains(p))return; if(!article.ffbSelectTopic?.(topic))p.open=true;requestAnimationFrame(()=>window.scrollTo({top:Math.max(0,p.getBoundingClientRect().top+scrollY+Math.max(0,Math.min(offset,p.offsetHeight-50))),behavior:'auto'}));}
function requireReady(){if(!user){say('Sign in to save study tools.');location.href='/welcome/?signin=1';return false;}if(!ready){say('Study storage is unavailable. Your workbook answers are unaffected.');return false;}return true;}
function target(){return selected||(()=>{const p=currentTopic();return p?{topic_id:p.id,start_offset:0,end_offset:0,quote:p.querySelector('.topic-title').textContent}:null;})();}
async function save(kind,color,note){if(!requireReady()||busy)return;const t=target();if(!t)return;const old=active&&rows.find(r=>r.id===active),generation=epoch;const row={...t,id:old&&old.kind===kind?old.id:crypto.randomUUID(),user_id:user.id,section_id:section,kind,color:color||old?.color||'yellow',note:note??old?.note??'',updated_at:new Date().toISOString()};busy=true;say('Saving study item…');try{const {error}=await client.from('ffb_study_items').upsert(row,{onConflict:'user_id,id'});if(error)throw error;if(generation!==epoch)return;rows=rows.filter(r=>r.id!==row.id).concat(row);getSelection()?.removeAllRanges();paint();pop.hidden=true;selected=null;active=null;say('Study item saved.');window.dispatchEvent(new Event('ffb-study-changed'));}catch{if(generation===epoch)say('Could not save. Please try again.');}finally{busy=false;}}
// Cut only the selected passage from saved highlights; notes and bookmarks are never deleted.
function unhighlightPlan(items,selection,list,makeId){
 const updates=[],deletes=[],all=list.map(x=>x.n.data).join('');
 for(const r of items){
  if(r.kind!=='highlight'||r.topic_id!==selection.topic_id)continue;
  const range=resolve(r,list);if(!range)continue;
  const [a,b]=range,from=Math.max(a,selection.start_offset),to=Math.min(b,selection.end_offset);
  if(to<=from)continue;
  const fragments=[];if(a<from)fragments.push([a,from]);if(to<b)fragments.push([to,b]);
  if(!fragments.length){deletes.push(r.id);continue;}
  fragments.forEach(([start_offset,end_offset],n)=>updates.push({...r,id:n?makeId():r.id,start_offset,end_offset,quote:all.slice(start_offset,end_offset),updated_at:new Date().toISOString()}));
 }
 return {updates,deletes};
}
async function removeHighlight(){
 if(!requireReady()||busy||!selected)return;
 const panel=document.getElementById(selected.topic_id);if(!panel||!article.contains(panel))return;
 const {updates,deletes}=unhighlightPlan(rows,selected,index(panel),()=>crypto.randomUUID());
 if(!updates.length&&!deletes.length){say('No saved highlight selected.');return;}
 const generation=epoch,id=user.id;busy=true;say('Saving highlight changes…');
 try{
  if(updates.length){
   const {error}=await client.from('ffb_study_items').upsert(updates,{onConflict:'user_id,id'});if(error)throw error;
   if(generation!==epoch)return;
   const changed=new Set(updates.map(r=>r.id));rows=rows.filter(r=>!changed.has(r.id)).concat(updates);
  }
  if(deletes.length){
   const {error}=await client.from('ffb_study_items').delete().eq('user_id',id).eq('kind','highlight').in('id',deletes);if(error)throw error;
   if(generation!==epoch)return;
   rows=rows.filter(r=>!deletes.includes(r.id));
  }
  getSelection()?.removeAllRanges();paint();pop.hidden=true;selected=null;active=null;say('Highlight removed.');window.dispatchEvent(new Event('ffb-study-changed'));
 }catch{if(generation===epoch){getSelection()?.removeAllRanges();paint();pop.hidden=true;selected=null;active=null;say('Could not remove all selected highlighting. Select the passage and try again.');window.dispatchEvent(new Event('ffb-study-changed'));}}finally{busy=false;}
}
window.addEventListener('ffb-study-deleted',e=>{const id=e.detail?.id;if(rows.some(r=>r.id===id)){rows=rows.filter(r=>r.id!==id);paint();if(active===id){active=null;selected=null;pop.hidden=true;}}});
article.addEventListener('click',e=>{const m=e.target.closest('mark[data-study-id]');if(!m||!getSelection()?.isCollapsed)return;const r=rows.find(x=>x.id===m.dataset.studyId);if(!r)return;const panel=topicOf(m),range=panel&&resolve(r,index(panel));if(!range)return;active=r.id;selected={topic_id:r.topic_id,start_offset:range[0],end_offset:range[1],quote:r.quote};popStatus.hidden=true;pop.hidden=false;});
pop.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.color){await save('highlight',b.dataset.color);return;}switch(b.dataset.action){case 'unhighlight':await removeHighlight();break;case 'close':clearTimeout(selectionTimer);getSelection()?.removeAllRanges();pop.hidden=true;selected=null;active=null;break;}});


async function savePosition(){if(!ready||!user)return;if(positionBusy){positionQueued=true;return;}const p=currentTopic();if(!p)return;const box=p.getBoundingClientRect();if(box.bottom<=0||box.top>=innerHeight)return;const generation=epoch;positionBusy=true;const row={user_id:user.id,section_id:section,topic_id:p.id,scroll_offset:Math.max(0,Math.round(-p.getBoundingClientRect().top)),updated_at:new Date().toISOString()};try{const {error}=await client.from('ffb_reading_position').upsert(row,{onConflict:'user_id'});if(!error&&generation===epoch){position=row;}}finally{positionBusy=false;if(positionQueued){positionQueued=false;void savePosition();}}}
window.addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(savePosition,900);},{passive:true});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&scrollTimer){clearTimeout(scrollTimer);void savePosition();}});
window.addEventListener('ffb-study-session',async e=>{const next=e.detail.user;if(next?.id===user?.id&&ready)return;const generation=++epoch;client=e.detail.client;user=next;ready=false;clearTimeout(scrollTimer);rows=[];position=null;selected=null;active=null;pop.hidden=true;paint();if(!user){say('Sign in to save highlights.');return;}say('Loading study tools…');try{const [a,b]=await Promise.all([client.from('ffb_study_items').select('*').eq('user_id',user.id).eq('section_id',section).limit(1000),client.from('ffb_reading_position').select('*').eq('user_id',user.id).maybeSingle()]);if(generation!==epoch)return;if(a.error||b.error)throw Error();rows=a.data||[];position=b.data;ready=true;paint();say('Select text to highlight it or remove a highlight.');const params=new URLSearchParams(location.search),item=rows.find(r=>r.id===params.get('study'));if(item){go(item.topic_id);setTimeout(()=>article.querySelector('mark[data-study-id="'+item.id+'"]')?.scrollIntoView({block:'center'}),100);}else if(params.get('resume')==='1'&&position?.section_id===section)go(position.topic_id,position.scroll_offset);}catch{if(generation===epoch)say('Study tools are not connected yet. Workbook answers still work.');}});
})();

