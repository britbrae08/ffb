(()=>{
const groups=[[[],[],[],[],[],[],[],[],[],[],[1,2,3,4,5,6,7],[8,9,10,11,12,13,14,15],[16,17,18,19],[]],[[],[],[],[],[1,2,3,4,5,6,7,8,9],[],[],[],[],[10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39],[40,41,42],[43,44,45],[],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62],[],[],[],[],[63,64,65,66,67,68,69,70,71,72,73,74,75],[],[76,77,78,79,80,81,82,83,84,85,86,87,88],[],[89,90,91,92],[],[93,94,95,96,97],[98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[],[],[113,114],[115,116],[]],[[],[],[],[],[],[],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[],[],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[],[],[],[],[65,66,67,68,69,70],[],[71,72,73,74,75,76,77,78,79,80,81,82,83,84,85],[86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108],[],[109,110,111,112,113,114,115,116,117,118,119,120,121],[],[],[122,123,124,125,126,127],[128,129,130,131],[],[132,133,134,135,136],[137,138,139,140,141,142],[143,144],[],[],[145,146],[147,148],[]],[[],[],[],[],[],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[],[],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[],[32,33,34,35,36,37,38,39,40,41],[],[42,43,44,45,46,47,48,49,50,51],[],[52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71],[],[72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94],[],[95,96,97,98,99,100,101,102],[103,104,105,106],[],[107,108,109,110,111,112],[113,114,115,116,117,118],[119,120],[],[],[121,122],[123,124],[]],[[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[1,2,3,4,5,6,7,8],[],[9,10,11,12,13,14,15,16,17,18,19,20,21,22],[],[],[],[23,24,25,26,27,28,29,30,31,32,33],[],[],[],[34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51],[],[],[52,53,54,55,56,57,58],[59,60,61,62,63],[64,65,66,67],[68,69,70,71,72,73,74,75],[],[76,77,78,79,80,81,82,83,84,85,86],[],[87,88,89,90,91,92,93,94,95,96,97],[98,99,100,101],[],[102,103,104,105,106,107,108,109,110],[111,112,113,114,115,116],[117,118],[],[],[119,120],[121,122],[]],[[],[],[1],[2,3,4,5,6,7,8,9,10,11,12,13],[14],[15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34],[35],[36,37,38,39,40,41,42,43,44,45,46,47,48,49],[50],[51,52,53,54,55,56],[57],[58,59,60,61,62,63,64,65],[66,67],[68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93],[94,95,96,97,98,99],[100,101,102,103,104],[105,106,107,108,109,110],[111],[112,113,114,115,116,117]],[[],[],[1],[2,3,4,5],[6],[7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22],[23,24,25,26,27,28,29],[30,31],[32,33,34,35,36,37,38],[39,40,41,42,43,44,45,46,47,48],[49],[50,51,52,53],[54,55,56,57],[58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82],[83,84,85,86,87],[88,89,90,91,92,93],[94],[95,96,97,98,99,100]],[[],[],[1,2,3,4,5,6,7,8,9,10,11],[12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],[32,33,34,35,36,37,38,39,40],[41],[42,43,44,45,46,47,48,49,50,51,52,53,54],[55,56],[57,58,59,60,61],[62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76],[77,78,79,80,81,82,83,84,85,86],[87,88,89,90,91,92,93,94,95,96,97,98,99],[100,101,102,103,104,105,106,107],[108,109,110,111,112,113,114],[115,116,117,118,119,120,121],[122],[],[123,124,125,126,127,128,129,130,131,132,133],[]]];
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const exercises=[[],[4,9,13,18,20],[6,9,14,16,17,19,22],[5,8,10,12,14,16,18],[16,18,22,26,29,34,36],[],[],[]];
const names=['Giving & End Time Readiness','Take Control of Your Money','Break Free From Debt','Build Your Financial Safety Net',"Create the Future You've Always Wanted",'Protect Your Family and Your Assets','Live Generously and Give With Purpose','Putting Your Financial Freedom Plan Into Action'];
const ids=names.map((_,i)=>i?'step-'+i:'intro'),section=location.pathname.split('/')[2],idx=ids.indexOf(section);
const home=!!$('#welcome-title'),journey=!!$('#journey-title');
const levels=[[0,'New Beginning'],[100,'Faithful Learner'],[300,'Intentional Planner'],[600,'Wise Steward'],[1000,'Foundation Builder'],[1500,'Diligent Manager'],[2200,'Purposeful Giver'],[3000,'Legacy Builder'],[4000,'Stewardship Champion'],[5000,'Blueprint Master']];
const tasks=['Reflect on one reason for giving.','Track your spending for seven days.','Organize your debts or review your debt-free plan.','Set an emergency savings goal.','Write down three long-term goals.','Review how your family is protected.','Make a plan for giving.','Create a 90-day action plan.'];
const tips=['What would you like your stewardship to express?','A periodic expense comes up occasionally. Try listing one annual bill.','Use the same date for all the balances in your list.','Picture one unexpected expense you would like to be ready for.','Give your goal a name and a date.','A document checklist only needs locations. Keep account numbers and passwords out of your workbook.','Giving can include time and service. Choose a way to help this week.','What is one action you could finish in the next seven days?'];
const verses=['2 Corinthians 9:7','Luke 14:28','Proverbs 22:7','Proverbs 21:20','Proverbs 16:3','1 Timothy 5:8','Acts 20:35','James 1:22'];


const safe=s=>String(s).replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';');
const meta='ffb_play_2',blank=()=>({owned:[],counts:{}});
let game=blank(),account=null,client=null,context,previous,ready=false,position=null,writing=false,revision=0,epoch=0;
const key=()=>'ffb-play-'+account;
function local(){try{return JSON.parse(localStorage.getItem(key()))}catch{}}
let timeout;
function toast(msg){
 let el=$('#bp-tip');if(!el){el=document.createElement('div');el.id='bp-tip';el.role='status';document.body.append(el)}
 el.textContent=msg;el.hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>el.hidden=true,3800);
}
function write(){
 if(!account)return;
 game.updated=Date.now();revision++;
 try{localStorage.setItem(key(),JSON.stringify({...game,pending:true}))}catch{}
 void sync()
}
async function sync(){
 if(!account||writing)return;
 const rev=revision,token=epoch,copy=structuredClone(game);writing=true;
 try{
  const {data}=await client.auth.getSession();
  if(token!==epoch||data.session?.user.id!==account)throw Error();
  const {error}=await client.auth.updateUser({data:{[meta]:copy}});if(error)throw error;
  if(token===epoch&&revision===rev)try{localStorage.setItem(key(),JSON.stringify(copy))}catch{}
 }catch{if(token===epoch)toast('Game sync pending. Reconnect or reload to retry.')}
 finally{if(token===epoch){writing=false;if(rev!==revision)void sync()}}
}
addEventListener('online',()=>{if(local()?.pending)void sync()});
addEventListener('storage',e=>{
 if(account&&e.key===key()&&e.newValue){
  const fresh=local();
  if(fresh?.updated>game.updated||!game.updated&&fresh?.updated){
   game={...blank(),...fresh};delete game.pending;
   window.FFBRewards?.render()
  }
 }
});


















function compute(c,g){
 const finished=ids.map(id=>c.medals.some(b=>b.id==='lesson-'+id));
 const completed=finished.filter(Boolean).length,checks=Object.values(c.topics).filter(v=>v>0).length;
 const counts=ids.map((id,i)=>{
   if(!ready||idx>=0&&i!==idx)return g.counts[id]||[0,0];
   const filled=k=>c.filled(c.rows.get(id+'-'+k));
   return [groups[i].flat().filter(filled).length,groups[i].filter(a=>a.length&&a.every(filled)).length];
 });
 const answers=counts.reduce((v,a)=>v+a[0],0),sheets=counts.reduce((v,a)=>v+a[1],0);
 const exerciseCount=ids.map((id,i)=>exercises[i].filter(j=>c.topics[id+':topic-'+(j+1)]>0).length);
 const total=15*exerciseCount.reduce((v,n)=>v+n,0)+c.points+2*answers+5*sheets+(completed===8?1000:0);
 const level=levels.filter(([x])=>total>=x).length;
 const earned=Math.floor(total/5)+completed*50;
 const coins=earned-inventory(g).spent;
 return {exerciseCount,total,level,completed,finished,checks,counts,answers,sheets,earned,coins,next:levels[level]?.[0]-total,medals:c.medals,topics:c.topics,skin:c.skin};
}
const prices=[50,100,150,250,500,750,1000,125,200,400,75,120,160,220];
// Bundle owners can return individual decorations for their share of the bundle.
// Previously purchased singles retain their full value.
function inventory(g){
 const bundle=g.owned.includes(6), singles=g.owned.filter(i=>i!==6);
 const rest=g.bundleItems||prices.slice(0,10).map((_,i)=>i).filter(i=>i!==6&&!singles.includes(i));
 const excluded=g.excluded||[], sum=rest.reduce((n,i)=>n+prices[i],0);
 let running=0;
 const cost=prices.slice();
 if(bundle){
  for(const i of rest){
   const before=Math.round(1000*running/sum);running+=prices[i];
   cost[i]=Math.round(1000*running/sum)-before
  }
  cost[6]=rest.filter(i=>!excluded.includes(i)).reduce((n,i)=>n+cost[i],0)
 }
 const owns=i=>g.owned.includes(i)||bundle&&rest.includes(i)&&!excluded.includes(i);
 return {owns,cost,spent:g.owned.reduce((a,i)=>a+cost[i],0),rest,bundle,offer:sum>=1000}
}
function trade(i){
 const {owns,cost,rest,bundle,offer}=inventory(game);
 if(!account||!Number.isInteger(i)||!prices[i]||(!owns(i)&&(api.stats.coins<cost[i]||i===6&&!offer)))return false;
 return change(g=>{
  if(bundle&&rest.includes(i)){
   g.excluded=owns(i)?[...(g.excluded||[]),i]:g.excluded.filter(x=>x!==i);
   if(rest.every(x=>g.excluded.includes(x))){g.owned=g.owned.filter(x=>x!==6);delete g.excluded;delete g.bundleItems}
  }else{
   if(i===6)delete g.excluded;
   if(i===6){if(bundle)delete g.bundleItems;else g.bundleItems=rest}
   else if(bundle)g.bundleItems=rest;
   g.owned=owns(i)?g.owned.filter(x=>x!==i):[...g.owned,i]
  }
 })
}


function receive(c){
 if((c.user?.id||null)!==account){
   account=c.user?.id||null;client=c.client;epoch++;writing=false;ready=false;position=null;previous=null;
   let cloud=c.user?.user_metadata?.[meta],cache=account&&local();
   game={...blank(),...(cache?.updated>(cloud?.updated||0)?cache:cloud)};delete game.pending;
   if(account&&cache?.pending&&cache.updated>=(cloud?.updated||0))void sync();
   $('#bp-modal')?.close();
   if(account&&home){
    const tick=epoch;
    client.from('ffb_reading_position').select('section_id,topic_id').eq('user_id',account).maybeSingle().then(({data})=>{
      if(tick!==epoch)return;
      if(ids.includes(data?.section_id)&&/^topic-\d+$/.test(data.topic_id)){position=data;draw()}
    })
   }
 }
 context=c;draw()
}
function saved(sec,complete,changed){
 ready=true;const before=previous,s=compute(context,game);
 const old=game.counts[sec];game.counts[sec]=s.counts[idx];
 if(changed){

   if(complete&&!before?.finished[idx])review(s);
   else if(s.answers>before?.answers&&game.coach!==false)toast('+'+((s.answers-before.answers)*2)+' XP for saved answers'+(s.sheets>before.sheets?' · Worksheet finished!':''));
   write()
 }else if(String(old)!==String(game.counts[sec]))write();
 draw();previous=compute(context,game)
}
function full(){
 ready=true;const s=compute(context,game);let diff=false;
 ids.forEach((id,i)=>{if(String(game.counts[id])!==String(s.counts[i]))diff=true;game.counts[id]=s.counts[i]});
 if(diff)write();draw();previous=s;window.FFBRewards?.render()
}
function mark(key){
 draw();
 const n=Number(key.split('topic-')[1]);
 if(exercises[idx].includes(n-1))toast('Exercise complete · +15 bonus XP');
 else if(n%5===0||n===groups[idx].length)toast('Milestone reached · View your stewardship garden');
 else if(game.coach!==false&&n===1)toast(tips[idx]);
}
function href(i){return '/blueprint/'+ids[i]+'/'}
function resume(s){
 const i=position?ids.indexOf(position.section_id):-1;
 if(i>=0&&!s.finished[i])return href(i)+'?resume=1#'+position.topic_id;
 const next=s.finished.indexOf(false);if(next<0)return '/journey/#garden';
 const open=groups[next].findIndex((_,j)=>!(s.topics[ids[next]+':topic-'+(j+1)]>0));
 return href(next)+'#topic-'+(open<0?groups[next].length:open+1)
}
function chime(){
 if(!game.sound||!window.AudioContext)return;
 try{const a=new AudioContext(),o=a.createOscillator(),v=a.createGain();o.frequency.value=880;v.gain.setValueAtTime(.06,a.currentTime);v.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.45);o.connect(v).connect(a.destination);o.start();o.stop(a.currentTime+.5);o.onended=()=>a.close()}catch{}
}
function modal(title,body){
 let d=$('#bp-modal');if(!d){d=document.createElement('dialog');d.id='bp-modal';d.className='bp';d.setAttribute('aria-labelledby','bp-modal-title');document.body.append(d)}
 d.innerHTML='<form method="dialog"><button class="close">Close ×</button></form><h2 id="bp-modal-title">'+title+'</h2>'+body;
 if(!d.open)d.showModal();d.scrollTop=0;return d
}
function review(s){
 const list=all('.lesson-panel').filter(p=>s.topics[section+':'+p.id]>0);
 const xp=15*s.exerciseCount[idx]+Object.entries(s.topics).filter(([k])=>k.startsWith(section+':')).reduce((n,[,v])=>n+Math.max(v,0),0)+s.medals.filter(b=>b.s===section).reduce((v,b)=>v+b.xp,0)+2*s.counts[idx][0]+5*s.counts[idx][1];
 chime();const d=modal('✓ '+names[idx],`<div class="bp-win">✦ Lesson complete · ${xp} lesson XP · 50 bonus coins</div><p>${s.counts[idx][0]} answers saved · ${list.length} checkpoints · ${s.medals.filter(b=>b.s===section).length} awards</p><p>Read ${verses[idx]} as you reflect on this step.</p><ul>${list.map(p=>'<li>'+safe(p.querySelector('.topic-title').textContent)+'</li>').join('')}</ul><div class="bp-row"><a href="${idx<7?href(idx+1):'/journey/#certificate'}">${idx<7?'Continue to Step '+(idx+1):'View certificate'}</a><a href="/journey/#garden">Visit my garden</a><button id="bp-check">Review my answers</button></div>`);
 d.querySelector('#bp-check').onclick=()=>{d.close();const p=$('.lesson-panel.has-worksheet')||$('.lesson-panel');$('main>article').ffbSelectTopic(p.id);p.scrollIntoView({block:'start'})};
}
function draw(){
 const s=compute(context,game);api.total=s.total;
 const who=account?'Level '+s.level+' · '+levels[s.level-1][1]:'Your stewardship journey';
 const ribbon='<div class="bp-row"><strong>'+who+'</strong><a href="/journey/#garden">'+s.total.toLocaleString()+' XP · '+Math.max(0,s.coins)+' coins</a></div>';
 if(home){
  let box=$('#bp-home');
  if(!box){box=document.createElement('section');box.className='bp';box.id='bp-home';$('main .hero').after(box)}
  const pct=s.counts.reduce((n,[num],i)=>n+(s.finished[i]?groups[i].flat().length:Math.min(num,groups[i].flat().length-1)),0)/879;
  box.innerHTML=ribbon+'<progress aria-label="Workbook completion" max="879" value="'+Math.round(879*pct)+'"></progress><div class="bp-row"><small>'+Number((100*pct).toFixed(1))+'% complete</small><small>'+(s.next?s.next+' XP to '+levels[s.level][1]:'Highest level reached')+'</small></div><div class="bp-row"><a class="gold" href="'+resume(s)+'">Continue My Workbook →</a><a href="/journey/#garden">My Stewardship Journey</a></div>';
  $('#section-grid')?.closest('section')?.setAttribute('id','workbook')
 }
 if(idx>=0&&$('.ffb-journey')&&!$('#bp-map')){
  const wrap=document.createElement('div');wrap.id='bp-map';wrap.className='bp';wrap.innerHTML=window.BlueprintArt.map(idx)+'<div id="bp-score"></div><div class="bp-row"><a href="/journey/#garden">My garden</a><button id="bp-coach">Blueprint Coach</button></div>';
  $('.ffb-journey-head').after(wrap);
  $('#bp-coach').onclick=()=>{
    const current=$('.lesson-panel.is-active');
    const pending=[...(current?.querySelectorAll('[data-answer]')||[])].filter(f=>!context.filled(context.rows.get(f.dataset.answer))).length;
    const message=account&&pending?'<p>'+pending+' unanswered in this topic. Skip any fields that do not apply.</p>':'';
    modal('Blueprint Coach','<p>'+tips[idx]+'</p>'+message+'<p>'+tasks[idx]+'</p><p>Read '+verses[idx]+'.</p>');
   };
  all('.ffb-map-stop').forEach((b,j)=>{
   const p=document.getElementById(b.getAttribute('aria-controls')),n=p.querySelectorAll('[data-answer]').length;
   const time=Math.max(1,Math.ceil(p.textContent.trim().split(/\s+/).length/185+n*.45));
   const info=document.createElement('small');info.className='bp-time';info.textContent=(n?'✎ ':'▤ ')+time+' min'+((j+1)%5===0||j===groups[idx].length-1?' · ☆':'');
   b.querySelector('.ffb-map-caption').append(info)
  });
 }
 if($('#bp-score')){
   $('#bp-score').innerHTML=ribbon;
   all('.ffb-map-stop').forEach((b,j)=>{
    const t=b.querySelector('.bp-time');if(!t)return;
    const milestone=(j+1)%5===0||j+1===groups[idx].length;
    if(!milestone)return;
    const passed=s.topics[section+':topic-'+(j+1)]>0;
    t.textContent=t.textContent.split(' · ')[0]+(passed?' · ★':' · ☆');
   })
 }
 if(journey)window.renderBlueprint?.(s,api);
}
function change(fn){
 if(!account){toast('Sign in to save progress and earn rewards.');return false}
 fn(game);write();window.FFBRewards.render();return true
}
const api=window.FFBGame={receive,saved,full,mark,levels,total:0,change,inventory,trade,modal,toast,tips,tasks,names,verses,ids,groups,prices,safe,chime,
 get data(){return game},get user(){return account},get client(){return client},get stats(){return compute(context,game)}};
const modeKey='ffb-display-mode';
function setMode(mode){
 const dark=mode==='dark';
 document.documentElement.dataset.ffbMode=dark?'dark':'light';
 $('#ffb-mode')?.setAttribute('aria-checked',String(dark))
}
function readMode(){try{return localStorage.getItem(modeKey)}catch{return 'light'}}
if(document.documentElement)setMode(readMode());
addEventListener('storage',e=>{if(e.key===modeKey)setMode(e.newValue)});
addEventListener('pageshow',()=>setMode(readMode()));
function nav(){
 if(home&&!$('#workbook'))$('#section-grid')?.closest('section')?.setAttribute('id','workbook');
 if(home&&location.hash==='#workbook')$('#workbook')?.scrollIntoView();

 const links=[['/welcome/','Home'],['/welcome/#workbook','Workbook'],['/journey/#garden','My Journey'],['/journey/#store','Garden store']];
 const bar=document.createElement('nav');bar.id='bp-nav';bar.setAttribute('aria-label','Workbook shortcuts');
 bar.innerHTML=links.map(([url,label],i)=>'<a href="'+url+'"><span aria-hidden="true">'+['⌂','▤','♧','★'][i]+'</span>'+label+'</a>').join('');document.body.append(bar);
 const m=$('.ffb-menu-items');
 if(m){
  const toggle=document.createElement('button');toggle.id='ffb-mode';toggle.type='button';
  toggle.setAttribute('role','switch');toggle.setAttribute('aria-label','Dark mode');
  toggle.innerHTML='<span>Light</span><i aria-hidden="true"></i><span>Dark</span>';
  toggle.onclick=()=>{
   const mode=toggle.getAttribute('aria-checked')==='true'?'light':'dark';
   setMode(mode);try{localStorage.setItem(modeKey,mode)}catch{}
  };
  m.append(toggle);setMode(readMode())
 }
 if(m)for(let i of [3]){const a=document.createElement('a');a.href=links[i][0];a.textContent=links[i][1];m.prepend(a)}
}
addEventListener('DOMContentLoaded',nav);
})();
