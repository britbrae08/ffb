(()=>{
const $=s=>document.querySelector(s);
const drills=[
 ['Which activity can be part of generosity even when money is tight?',['Giving time to a neighbor','Comparing gifts','Waiting for a prize'],0,'Think about service.','Time and practical help can be gifts. See Acts 20:35.'],
 ['A household plans $3,600 of expenses from $4,000 income. A $250 repair comes up. What remains?',['$150','$400','$650'],0,'Subtract both expenses.','4,000 − 3,600 − 250 = 150.'],
 ['A sample debt is $850. A payment reduces the principal by $120. What balance remains?',['$970','$730','$850'],1,'Reduce the balance by the principal paid.','850 − 120 = 730.'],
 ['A $900 savings target has $300 set aside. How much is left to save?',['$300','$900','$600'],2,'Look for the gap.','900 − 300 = 600.'],
 ['Which goal includes a clear finish line?',['Save more','Set aside $60 by May 1','Spend carefully'],1,'Look for an amount and a date.','A date and an amount give you a way to check progress.'],
 ['What belongs in a document checklist?',['Bank password','A reminder of where the document is kept','Card security code'],1,'Avoid recording secrets.','A location reminder helps you find the original.'],
 ['Which is a specific giving plan?',['Help someday','Wait for a perfect time','Volunteer for an hour on Tuesday'],2,'Look for a scheduled action.','A small scheduled act is a practical plan.'],
 ['Which action can you check off this week?',['Review a budget on Sunday','Be better with money','Plan someday'],0,'Find a concrete action with a date.','A specific task and time make follow-through easier.'],
 ['Which expense occurs periodically?',['Annual renewal','Daily fare','Weekly groceries'],0,'Look for a longer interval.','An annual renewal is a recurring expense that can be easy to miss.'],
 ['Which text describes counting the cost of building a tower?',['Genesis 1:1','Luke 14:28','John 11:35'],1,'Look in the Gospel of Luke.','Luke 14:28 uses building a tower to illustrate counting the cost.'],
 ['True or false? A $15 monthly subscription costs $150 over 12 months.',['True','False'],1,'Multiply by 12.','15 × 12 = 180.'],
 ['Which word describes money coming in?',['Expense','Balance','Income'],2,'Think of a paycheck.','Income is money received.']
];
function daily(n){
 if(n%2)return drills[Math.floor(n/2)%drills.length];
 if(n%6===0){
  const amount=(n%25+4)*12;
  return ['A yearly fee costs $'+amount+'. Which monthly amount covers it in 12 equal parts?', [' $'+amount/6,'$'+amount/12,'$'+amount/4],1,'Divide by the number of months.','$'+amount+' divided by 12 is $'+amount/12+'.']
 }
 if(n%6===2){
  const current=25*(n%17+1),goal=current+300,extra=50;
  return ['You have $'+current+' toward a $'+goal+' target. How many $50 deposits close the gap?',['Four','Five','Six'],2,'Subtract the amount already saved.','The gap is $300. Six deposits of $50 cover it.']
 }
 const a=100+n%24*10,b=10+n%9*5,i=n%3,choices=['$'+(a+b),'$'+a];choices.splice(i,0,'$'+(a-b));
 return ['You planned $'+a+' for groceries and spent $'+b+'. How much remains?',choices,i,'Subtract what was spent.',a+' − '+b+' = '+(a-b)+'.']
}
const store=['Butterflies','Birdhouse','Flower garden','Fountain','Golden Oak','Northern lights','Complete garden','Birds','Bridge and bench','Waterfall'];
const awards=[['First Steps',1],['Getting Started',10],['Number Cruncher',100],['Dedicated Student',250],['Halfway Hero',440],['Blueprint Graduate',8],['Three-day streak',3],['Seven-day streak',7],['Fourteen-day streak',14],['Thirty active days',30],['Seven weeks together',7],['Welcome Back',1]];
const unlockTree=[0,1,2,3,4,5,99,8],unlockScene=[0,1,2,3,4,5,99,7];
const isOwned=(g,i)=>g.owned.includes(6)||g.owned.includes(i);
function quiz(a,i,isDay=false){
 const date=a.day(),[title,choices,answer,hint,why]=isDay?daily(date):drills[i];
 const d=a.modal(isDay?'Today’s challenge · 25 XP':'Practice · '+a.names[i],'<p>'+title+'</p><div class="choices">'+choices.map((x,k)=>'<button data-q="'+k+'">'+x+'</button>').join('')+'</div><details><summary>Get a hint</summary><p>'+hint+'</p></details><p id="bp-result" role="status"></p><a href="/blueprint/'+a.ids[isDay?(date%2?[0,1,2,3,4,5,6,7,1,0,1,1][Math.floor(date/2)%drills.length]:date%6===2?3:1):i]+'/">Review lesson →</a>');
 d.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{
  const output=$('#bp-result'),tag=isDay?'d'+date:'q'+i;
  if(+b.dataset.q!==answer){
   b.classList.add('try');output.textContent='Try again. '+hint;
   if(a.user&&!a.data.miss.includes(tag))a.change(g=>g.miss=[...g.miss,tag].slice(-25));return
  }
  const exists=isDay?a.data.daily.includes(date):a.data.quiz.includes(i);
  output.textContent='Correct! '+why+(!a.user?' Sign in to earn XP.':exists?' Already earned.':' +'+(isDay?25:10)+' XP');b.classList.add('right');
  d.querySelectorAll('[data-q]').forEach(el=>el.disabled=true);
  if(a.user){
    a.change(g=>{g.miss=g.miss.filter(x=>x!==tag);if(!exists)(isDay?g.daily:g.quiz).push(isDay?date:i)},!exists);a.chime()
  }
 });
}
function practiceAgain(a,tag){
 if(tag[0]==='q')return quiz(a,Number(tag.slice(1)));
 const n=Number(tag.slice(1)),[q,choices,answer,hint,why]=daily(n);
 const d=a.modal('Practice again','<p>'+q+'</p><div class="choices">'+choices.map(x=>'<button>'+x+'</button>').join('')+'</div><p role="status"></p>');
 d.querySelectorAll('.choices button').forEach((b,i)=>b.onclick=()=>{
  d.querySelector('[role=status]').textContent=i===answer?why:hint;
  if(i===answer){b.classList.add('right');a.change(g=>g.miss=g.miss.filter(x=>x!==tag))}
 })
}
function weeks(g){
 const set=new Set(g.days.map(d=>Math.floor((d+3)/7)));let best=0,n=0,last=-1;
 for(const w of [...set].sort((a,b)=>a-b)){n=w===last+1?n+1:1;best=Math.max(n,best);last=w}return best
}
let last='',initial=true;
function route(){
 const h=location.hash.slice(1);
 if(!$('#bp-hub')||!h)return;
 const target=document.getElementById(h);
 if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}
addEventListener('hashchange',route);
window.renderBlueprint=(s,a)=>{
 const g=a.data,d=a.day(),access=!!a.user;
 const fingerprint=JSON.stringify([a.user,s.total,s.finished,s.skin,s.checks,g,d]);
 if(fingerprint===last)return;last=fingerprint;
 let hub=$('#bp-hub');if(!hub){hub=document.createElement('div');hub.id='bp-hub';hub.className='bp';$('#ffb-rewards').before(hub)}
 const previousFocus=hub.querySelector(':focus');
 const prev=previousFocus?.id;
 const target=previousFocus?.matches('[data-mission]')?'[data-mission="'+previousFocus.dataset.mission+'"]':previousFocus?.matches('[data-buy]')?'[data-buy="'+previousFocus.dataset.buy+'"]':null;
 
 const lock=access?'':'disabled';
 const owned=i=>isOwned(g,i);
 const select=(list,prop,min)=>'<select id="bp-'+prop+'" '+lock+'>'+list.map((name,i)=>{
 const ok=s.completed>=min[i]||(prop==='trees'&&i===6&&owned(4))||(prop==='scene'&&i===6&&owned(5));
 return '<option value="'+i+'" '+(g[prop]===i&&ok?'selected ':'')+(ok?'':'disabled')+'>'+name+(ok?'':min[i]===99?' · Store':' · '+min[i]+' sections')+'</option>'
 }).join('')+'</select>';
 const metrics=[s.checks,s.answers,s.answers,s.answers,s.answers,s.completed,g.best||0,g.best||0,g.best||0,g.active||0,weeks(g),+!!g.returned];
 const dailyDone=g.daily.includes(d);
 const cal=Array.from({length:28},(_,i)=>{const n=d-27+i,t=new Date(n*86400000),act=g.days.includes(n),rest=g.vac.includes(n)||[5,6].includes(t.getUTCDay());
 return '<span class="'+(act?'played':rest?'rest':'')+'" title="'+t.toUTCString().slice(0,16)+'">'+t.getUTCDate()+(act?' ✓':rest?' ·':'')+'</span>'}).join('');
 const unlocked=s.completed;
 hub.innerHTML=`
 <section class="bp-card" id="garden"><div class="bp-row"><div><small>LEVEL ${s.level} · ${a.levels[s.level-1][1]}</small><h2>My Stewardship Garden</h2></div><button id="bp-tree">${s.total.toLocaleString()} XP · ${Math.max(0,s.coins)} coins</button></div>
 <button id="bp-land" aria-label="View garden statistics">${BlueprintArt.garden(s,g)}</button>
 <div class="bp-row"><b>${s.completed} of 8 sections</b><b>${s.streak} day streak</b><b>${s.next?s.next+' XP to level '+(s.level+1):'Top level'}</b></div>
 ${access?'':'<p><a href="/welcome/?signin=1">Sign in</a> to save achievements and customize your garden. Try the puzzles and tools below anytime.</p>'}
 <div class="pairs"><label>Tree${select(a.treeNames,'trees',unlockTree)}</label><label>Landscape${select(a.sceneNames,'scene',unlockScene)}</label></div></section>
 <div class="bp-row bp-jump"><a href="#challenges">Challenges</a><a href="#awards">Medals</a><a href="#store">Store</a><a href="#prizes">Tools & prizes</a><a href="#forest">Group forest</a></div>
 <section id="challenges" class="bp-card"><small>DAILY PRACTICE</small><h2>Today’s Stewardship Challenge</h2><p>${daily(d)[0]}</p><button id="bp-daily" class="gold">${dailyDone?'✓ Practice again':'Play · +25 XP'}</button>
 ${g.miss.length?'<button id="bp-again">Review missed questions · '+g.miss.length+'</button>':''}
 <h3>Workbook missions</h3><p>Take these at your own pace. Each of the seven weekly missions earns 100 XP, 25 bonus coins, a medal and a garden decoration.</p>
 ${a.tasks.map((t,i)=>`<article id="lesson-${i}"><small>${i?'WEEK '+i:'INTRODUCTION'} · ${a.names[i]}</small><p id="mission-${i}">${t}</p><div class="bp-row"><button data-quiz="${i}">${g.quiz.includes(i)?'✓ Practice again':'Knowledge check · +10 XP'}</button>${i?'<button '+lock+' data-mission="'+i+'">'+(g.missions.includes(i)?'✓ Mission complete · Undo':'Mark mission done · +100 XP')+'</button>':'<a href="/blueprint/intro/">Open introduction</a>'}</div></article>`).join('')}</section>
 <section class="bp-card" id="awards"><small>MY RECORDS</small><h2>Consistency & milestones</h2><p>Personal best · ${g.best||0} days in a row · ${g.active||0} active days</p><div class="bp-calendar">${cal}</div>
 <p>Last 28 days · ✓ active · dot for a protected day. Friday and Saturday are protected for Sabbath. Earn one missed day per seven active days, up to two per streak. Study or finish a new activity to count a day.</p>
 <button id="bp-vac" ${lock}>${g.vac.includes(d)?'End vacation':'Protect seven vacation days'}</button>
 <div class="bp-medals">${awards.map(([label,goal],i)=>`<div class="${metrics[i]>=goal?'unlocked':''}"><i>★</i><b>${label}</b><small>${metrics[i]>=goal?'Earned':(i===11?'Return after a break':metrics[i]+' / '+goal+' '+(i===0?'checkpoints':i<5?'answers':i===5?'sections':i===10?'weeks':'days'))}</small></div>`).join('')}
 ${g.missions.map(i=>'<div class="unlocked"><i>✓</i><b>Week '+i+'</b><small>Mission complete</small></div>').join('')}</div><a href="#ffb-rewards">Workbook achievements & colors ↓</a></section>
 <section id="store" class="bp-card"><small>BLUEPRINT COINS · ${Math.max(0,s.coins)} AVAILABLE</small><h2>Garden store</h2>
 <p>Earn one coin per 5 XP plus 50 per section and 25 per weekly mission. Exchanging coins never spends XP. Return any item for its full coin cost.</p>
 ${s.coins<0?'<p>Undoing activities reduced your balance. Earn '+(-s.coins)+' more coins or return an item to restore your balance.</p>':''}
 <div class="bp-shop">${store.map((name,i)=>`<div><b>${name}</b><button data-buy="${i}" ${!access||!g.owned.includes(i)&&(owned(i)||s.coins<a.prices[i])?'disabled':''}>${g.owned.includes(i)?'Return · +'+a.prices[i]:owned(i)?'Included':a.prices[i]+' coins'}</button></div>`).join('')}</div></section>
 <section class="bp-card" id="prizes"><small>WORKBOOK TOOLKIT</small><h2>Tools & prizes</h2><p>Complete a section to collect its award. All practical tools are available anytime. Values you enter in these tools stay in the open window.</p>
 ${a.names.map((name,i)=>'<div class="bp-row resource"><span>'+(s.finished[i]?'✓ Earned':i?'Step '+i:'Introduction')+'</span><button data-tool="'+i+'">'+BlueprintTools.names[i]+'</button></div>').join('')}
 <a href="#ffb-rewards">Completion certificate ↓</a></section>
 <section id="forest" class="bp-card"><h2>Our church forest</h2><div id="bp-group"></div></section>
 <section class="bp-card" id="settings"><h2>Preferences</h2><label><input type="checkbox" id="bp-coaching" ${lock} ${g.coach!==false?'checked':''}> Show Blueprint Coach suggestions</label><label><input id="bp-audio" type="checkbox" ${lock} ${g.sound?'checked':''}> Celebration sound</label>
 <details><summary>How XP works</summary><p>Each saved answer earns 2 XP. Reading checkpoints earn 5 XP. A worksheet checkpoint earns 25 XP, with 5 more when all its fields are filled. Exercise checkpoints also earn a 15 XP bonus. Each lesson earns 150 XP. Finish the introduction and seven steps for 1,000 extra XP. Existing achievements earn their displayed bonuses. Each reward counts once. Undoing work adjusts your totals.</p></details></section>`;
 for(const key of ['trees','scene'])$('#bp-'+key).onchange=e=>a.change(g=>g[key]=Number(e.target.value));
 $('#bp-land').onclick=$('#bp-tree').onclick=()=>a.modal('Garden statistics','<p>'+s.checks+' checkpoints · '+s.answers+' saved answers · '+s.sheets+' filled worksheets · '+s.medals.length+' workbook awards</p><p>'+s.earned+' coins earned. '+(unlocked<8?'Complete another section to grow your garden.':'Your garden is fully grown.')+'</p>');
 $('#bp-daily').onclick=()=>quiz(a,0,true);
 if($('#bp-again'))$('#bp-again').onclick=()=>practiceAgain(a,g.miss[0]);
 hub.querySelectorAll('[data-quiz]').forEach(b=>b.onclick=()=>quiz(a,+b.dataset.quiz));
 hub.querySelectorAll('[data-mission]').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.mission,add=!g.missions.includes(i);
  if(a.change(g=>g.missions=add?[...g.missions,i]:g.missions.filter(x=>x!==i),add)&&add){a.chime();a.toast('Week '+i+' medal · +100 XP · garden decoration unlocked')}
 });
 hub.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.buy;
  if(g.owned.includes(i))a.change(g=>g.owned=g.owned.filter(x=>x!==i));
  else if(!owned(i)&&s.coins>=a.prices[i])a.change(g=>{g.owned.push(i);if(i===4)g.trees=6;if(i===5)g.scene=6});
  a.toast('Garden updated')
 });
 hub.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>BlueprintTools.open(+b.dataset.tool,a));
 $('#bp-vac').onclick=()=>a.change(g=>g.vac=g.vac.includes(d)?g.vac.filter(x=>x<d):[...g.vac.filter(x=>x<d).slice(-30),...Array.from({length:7},(_,i)=>d+i)]);
 $('#bp-coaching').onchange=e=>a.change(g=>g.coach=e.target.checked);
 $('#bp-audio').onchange=e=>{a.change(g=>g.sound=e.target.checked);a.chime()};
 BlueprintTools.forest($('#bp-group'),s,a);
 if(prev)document.getElementById(prev)?.focus({preventScroll:true});else if(target)hub.querySelector(target)?.focus({preventScroll:true});
 if(initial){initial=false;route()}
};
addEventListener('load',route);
let calendarDay=new Date().toDateString();
setInterval(()=>{if(calendarDay!==new Date().toDateString()&&!document.querySelector('dialog[open]')){calendarDay=new Date().toDateString();window.FFBRewards?.render()}},30000);
})();
