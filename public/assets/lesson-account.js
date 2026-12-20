(()=>{const header=document.querySelector('body>header');if(!header)return;header.classList.add('ffb-lesson-header');const menu=document.createElement('details');menu.className='ffb-menu';menu.innerHTML='<summary>☰ Menu</summary><div class="ffb-menu-items"><a href="/welcome/">Workbook Dashboard</a><a href="/journey/">My Stewardship Journey</a><button type="button" id="lesson-account">Sign In to Save Your Progress</button><div class="ffb-lesson-menu-label">Workbook lessons</div><a href="/blueprint/intro/">Intro – Giving &amp; End Time Readiness</a><a href="/blueprint/step-1/">Step 1 – Take Control of Your Money</a><a href="/blueprint/step-2/">Step 2 – Break Free From Debt</a><a href="/blueprint/step-3/">Step 3 – Build Your Financial Safety Net</a><a href="/blueprint/step-4/">Step 4 – Create the Future You’ve Always Wanted</a><a href="/blueprint/step-5/">Step 5 – Protect Your Family and Your Assets</a><a href="/blueprint/step-6/">Step 6 – Live Generously and Give With Purpose</a><a href="/blueprint/step-7/">Step 7 – Putting Your Financial Freedom Plan Into Action</a></div>';header.append(menu);const dialog=document.createElement('dialog');dialog.className='ffb-account-dialog';dialog.setAttribute('aria-labelledby','lesson-signin-title');dialog.innerHTML='<button type="button" class="ffb-dialog-close" aria-label="Close">×</button><h2 id="lesson-signin-title">Sign In to Save Your Progress</h2><p>Make every step count. Sign in to keep your workbook answers and pick up where you left off across devices.</p><p class="ffb-note" id="lesson-auth-note">Sign in to access your saved workbook. Never enter account numbers, passwords or Social Security numbers.</p><a class="ffb-primary" href="/welcome/?signin=1">Sign In or Create an Account</a><button type="button" class="ffb-secondary">Continue Reading</button>';document.body.append(dialog);
const article=document.querySelector('main>article'), section=location.pathname.match(/\/blueprint\/(intro|step-[1-7])(?:\/|$)/)?.[1];
if(!article||!section)return;
const fields=Array.from(article.querySelectorAll('[data-answer]'));
const status=document.querySelector('main>aside');
status.setAttribute('role','status');status.setAttribute('aria-live','polite');
const controls=document.createElement('div');controls.style.cssText='display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:20px 0';
const complete=document.createElement('button');complete.type='button';complete.className='ffb-complete-button';complete.textContent='Mark lesson complete';complete.style.cssText='background:#eeb223;color:#003a5b;border:0;border-radius:7px;padding:12px 18px;font:700 14px Inter,Arial,sans-serif;cursor:pointer';
const retry=document.createElement('button');retry.type='button';retry.textContent='Retry saving';retry.hidden=true;
controls.className='ffb-completion-controls';controls.append(complete);const finalTopic=article.querySelector('.lesson-panel:last-child > .topic-content')||article;finalTopic.append(controls);retry.style.margin='20px 0';article.after(retry);const feedback=document.createElement('div');feedback.className='ffb-save-feedback';feedback.hidden=true;feedback.setAttribute('aria-hidden','true');document.body.append(feedback);let feedbackTimer;function notifySaved(message){clearTimeout(feedbackTimer);feedback.textContent=message;feedback.hidden=false;feedbackTimer=setTimeout(()=>{feedback.hidden=true},2200);}
let client=null,user=null,loaded=false,checking=true,completed=false,writing=false,timer=null,epoch=0,progressBusy=false;
const pending=new Map(), rewardValues=new Map();
window.FFBRewardReady=false;window.FFBRewardFlush=()=>flush();
function rewardSnapshot(celebrate=false){window.FFBRewards?.lessonSnapshot(section,rewardValues,completed,celebrate);}
const btn=menu.querySelector('button');
const valueOf=f=>f.type==='checkbox'?f.checked:f.value;
function assign(f,v){if(f.type==='checkbox')f.checked=v===true;else f.value=typeof v==='string'?v:'';}
function lock(on){fields.forEach(f=>f.disabled=on);complete.disabled=on||progressBusy;}
function say(s){status.textContent=s;status.hidden=!s;}
function show(){menu.open=false;if(!dialog.open)dialog.showModal();}
dialog.querySelector('.ffb-dialog-close').onclick=()=>dialog.close();
dialog.querySelector('.ffb-secondary').onclick=()=>dialog.close();
btn.onclick=()=>{if(user)location.href='/welcome/?signin=1';else show();};
function setComplete(v){completed=v;complete.setAttribute("aria-pressed",String(v));complete.classList.toggle('is-complete',v);complete.textContent=v?'✓ Lesson complete — mark incomplete':'Mark lesson complete';}
function clearFields(){fields.forEach(f=>assign(f,f.type==='checkbox'?false:''));}
lock(true);say('Checking your account…');
article.addEventListener('click',e=>{if(!user&&!checking&&e.target.closest('summary')?.parentElement.matches('.has-worksheet'))show();},true);
article.addEventListener('pointerdown',e=>{if(!user&&!checking&&e.target.closest('[data-answer]'))show();},true);
complete.addEventListener('click',async()=>{
 if(!loaded||!user||progressBusy)return;
 const id=user.id, generation=epoch;progressBusy=true;complete.disabled=true;
 try{if(!(await flush()))throw Error('Unsaved answers');if(generation!==epoch)return;
 const {error}=await client.from('participant_progress').upsert({user_id:id,section_id:section,completed:!completed,updated_at:new Date().toISOString()},{onConflict:'user_id,section_id'});if(error)throw error;
 if(generation===epoch){setComplete(!completed);say('');rewardSnapshot(true);}
 }catch{if(generation===epoch)say('Lesson status was not saved. Please try again.');}finally{if(generation===epoch){progressBusy=false;complete.disabled=!loaded;}}
});
async function flush(){
 clearTimeout(timer);
 if(writing){while(writing)await new Promise(r=>setTimeout(r,50));return pending.size?flush():true;}
 if(!loaded||!user)return false;
 if(!pending.size)return true;
 const id=user.id,generation=epoch,batch=Array.from(pending.entries());writing=true;
 say('Saving your answers…');
 try{
 const rows=batch.map(([answer_id,answer_value])=>({user_id:id,section_id:section,answer_id,answer_value,updated_at:new Date().toISOString()}));
 const {error}=await client.from('participant_answers').upsert(rows,{onConflict:'user_id,section_id,answer_id'});
 if(error)throw error;
 if(generation!==epoch)return false;
 for(const [k,v] of batch){rewardValues.set(k,v);if(pending.get(k)===v)pending.delete(k);}rewardSnapshot(true);
 retry.hidden=true;say(pending.size?'Saving your answers…':'');if(!pending.size)notifySaved('✓ Answers saved');
 }catch{if(generation===epoch){say('Answers not saved. Keep this page open and select Retry saving.');retry.hidden=false;}return false;}
 finally{writing=false;}
 if(pending.size&&generation===epoch)return flush();
 return generation===epoch;
}
function changed(e){const f=e.target;if(!loaded||!user||!f.matches('[data-answer]'))return;pending.set(f.dataset.answer,valueOf(f));say('Unsaved changes — saving…');clearTimeout(timer);timer=setTimeout(flush,350);}
article.addEventListener('input',changed);article.addEventListener('change',changed);
article.addEventListener('focusout',()=>{if(pending.size)void flush();});
retry.onclick=()=>{if(loaded)void flush();else if(user)void restore(user);else location.reload();};
window.addEventListener('online',()=>{if(pending.size)void flush();});
window.addEventListener('beforeunload',e=>{if(pending.size||writing||progressBusy){e.preventDefault();e.returnValue='';}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&pending.size)void flush();});
let navigating=false;
document.addEventListener('click',async e=>{
 const a=e.target.closest('a[href]');if(!a||a.target==='_blank'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0||navigating||(!pending.size&&!writing&&!progressBusy))return;
 e.preventDefault();if(progressBusy){say('Please wait for the lesson status to finish saving.');return;}
 navigating=true;try{if(await flush())location.href=a.href;}finally{navigating=false;}
},true);
async function restore(next){
 const generation=++epoch;clearTimeout(timer);clearTimeout(feedbackTimer);feedback.hidden=true;loaded=false;window.FFBRewardReady=false;checking=false;pending.clear();rewardValues.clear();user=next;progressBusy=false;lock(true);clearFields();setComplete(false);retry.hidden=true;
 btn.textContent=user?'Your Account':'Sign In to Save Your Progress';window.dispatchEvent(new CustomEvent('ffb-study-session',{detail:{client,user}}));
 if(!user){say('Sign in to save answers. You can read the lesson without an account.');complete.disabled=true;return;}
 if(dialog.open)dialog.close();say('Loading your saved answers…');
 try{
 const [answers,progress]=await Promise.all([client.from('participant_answers').select('answer_id,answer_value').eq('user_id',user.id).eq('section_id',section),client.from('participant_progress').select('completed').eq('user_id',user.id).eq('section_id',section).maybeSingle()]);
 if(generation!==epoch)return;
 if(answers.error||progress.error)throw Error('Unable to load workbook');
 const values=new Map((answers.data||[]).map(a=>[a.answer_id,a.answer_value]));
 fields.forEach(f=>{if(values.has(f.dataset.answer))assign(f,values.get(f.dataset.answer));});
 setComplete(!!progress.data?.completed);values.forEach((v,k)=>rewardValues.set(k,v));loaded=true;window.FFBRewardReady=true;lock(false);say('');rewardSnapshot();
 }catch{if(generation===epoch){say('Could not load your saved answers. Editing is disabled to protect your existing work.');retry.hidden=false;}}
}
(async()=>{try{
 try{await import('/assets/lesson-study.js?v=20261219-unhighlight');}catch(e){console.warn('Study tools unavailable');}
 const cfg=window.FFB_SUPABASE;
 const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
 client=createClient(cfg.url,cfg.anonKey);
 const {data,error}=await client.auth.getSession();if(error)throw error;
 await restore(data.session?.user||null);
 client.auth.onAuthStateChange((_event,session)=>{const next=session?.user||null;if(next?.id!==user?.id)setTimeout(()=>{if(next?.id!==user?.id)void restore(next);},0);});
 }catch{checking=false;say('Could not connect to your account. Reload this page to try again.');retry.hidden=false;}})();
})();
