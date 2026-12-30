window.BlueprintTools=(()=>{
const names=['Scripture wallpaper','Budget calculator','Debt payoff calculator','Safety net tracker','Goal planner','Document organizer','Generosity planner','90-day action plan'];
const fields=[[],['Monthly income','Fixed expenses','Variable expenses','Periodic costs per month','Other planned amounts'],['Balance','Annual interest rate (%)','Monthly payment'],['Savings target','Already saved','Monthly contribution'],['Goal','Target amount','Saved so far','Months remaining'],['Document category','Location reminder','Next review date'],['Cause or person','Time, service or gift','When','Review date'],['First 30 days','Days 31–60','Days 61–90']];
function download(file,blob){
 const a=document.createElement('a');a.download=file;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),45000)
}
function open(i,a){
 if(!i){
 const d=a.modal(names[0],'<p>Acts 20:35 · KJV</p><button>Download wallpaper</button>');
 d.querySelector('button:not(.close)').onclick=()=>{
 const c=document.createElement('canvas');c.width=1080;c.height=2160;const x=c.getContext('2d');
 const sky=x.createLinearGradient(0,0,0,2160);sky.addColorStop(0,'#00182f');sky.addColorStop(1,'#076887');x.fillStyle=sky;x.fillRect(0,0,1080,2160);
 x.strokeStyle='#efbf50';x.lineWidth=4;x.strokeRect(65,75,950,2010);x.beginPath();x.arc(540,675,93,0,Math.PI*2);x.stroke();
 x.fillStyle='#ffd471';x.textAlign='center';x.font='78px Georgia';x.fillText('✦',540,700);x.fillStyle='white';x.font='italic 75px Georgia';
 ['It is more blessed','to give than to receive.'].forEach((v,j)=>x.fillText(v,540,990+j*110,900));
 x.font='36px Arial';x.fillStyle='#ffcf63';x.fillText('ACTS 20:35   /   KJV',540,1250);x.fillText('THE FINANCIAL FREEDOM BLUEPRINT',540,1920,885);
 c.toBlob(b=>download('stewardship.png',b))
 };return
 }
 const d=a.modal(names[i],'<p>Use sample values or your own estimates. Do not enter passwords, account numbers or identification numbers. Download your work before closing.</p><div class="pairs">'+fields[i].map((name,j)=>'<label>'+name+(i===7?'<textarea rows="4"></textarea>':'<input autocomplete="off" '+(i<4||i===4&&j?'type="number" min="0" step="any"':'maxlength="160"')+'>')+'</label>').join('')+'</div><p role="status" class="tool-out"></p><button class="gold">Download my plan</button>');
 const inputs=[...d.querySelectorAll('input,textarea')],out=d.querySelector('.tool-out');
 const money=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD'});
 function calc(){
 const [x,y,z,t,u]=inputs.map(b=>Number(b.value));
 let answer='';
 if(inputs.some(b=>b.type==='number'&&(b.validity.badInput||b.valueAsNumber<0)))answer='Use nonnegative numbers.';
 else if(i===1)answer='Monthly balance · '+money(x-y-z-t-u);
 else if(i===2){
 const r=y/1200;
 answer=!x?'Enter a balance.':z<=x*r?'Payment must exceed monthly interest for the balance to fall.':'Approximate payoff · '+Math.ceil(r?-Math.log1p(-x*r/z)/Math.log1p(r):x/z)+' months';
 answer+=' Assumes a fixed rate, monthly interest and no added fees or charges.'
 }else if(i===3){
 const left=Math.max(0,x-y);answer='Remaining · '+money(left)+(z?' · '+Math.ceil(left/z)+' months at this contribution':'')
 }else if(i===4)answer=t>0?'Monthly amount · '+money(Math.max(0,y-z)/t):'Enter months remaining.';
 else answer=a.tips[i];out.textContent=answer;
 }
 inputs.forEach(b=>b.oninput=calc);calc();
 d.querySelector('.gold').onclick=()=>{
 const copy=[names[i],...inputs.map((b,j)=>fields[i][j]+' · '+b.value),out.textContent,'TheFFB.com'].join('\n\n');
 download('FFB-'+i+'.txt',new Blob([copy],{type:'text/plain'}))
 }
}
function forest(el,s,a){
 if(!a.user){el.innerHTML='<a href="/welcome/?signin=1">Sign in to start or join a private group</a>';return}
 const saved=a.data.group||'';
 el.innerHTML='<p>Opt in with an invitation code. Creating, joining or updating shares your section and checkpoint counts with the group service. Members see combined totals once three people join. No answers, amounts, names or emails appear in the forest. Keep the code private.</p><label>Group invitation code<input maxlength="36" autocomplete="off"></label><div class="bp-row"><button data-action="read">View forest</button><button data-action="join">Join or update totals</button><button data-action="create">Start a group</button><button data-action="leave">Leave group</button></div><div class="result" role="status"></div>';
 const input=el.querySelector('input'),out=el.querySelector('.result');input.value=saved;
 async function run(action){
 const code=input.value.trim(),uid=a.user;
 if(action!=='create'&&!/^[0-9a-f-]{36}$/.test(code)){out.textContent='Enter a complete invitation code.';return}
 if(saved&&(action==='create'||action==='join'&&saved!==code)){out.textContent='Leave the current group before joining another.';return}
 el.querySelectorAll('button').forEach(b=>b.disabled=true);out.textContent='Opening forest…';
 try{
 const {data}=await a.client.auth.getSession();
 if(data.session?.user.id!==uid)throw Error();
 const res=await fetch('/api/forest',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+data.session.access_token},body:JSON.stringify({action,code,lessons:s.completed,checks:s.checks})});
 if(!res.ok)throw Error();
 const result=await res.json();if(uid!==a.user)return;
 if(action==='leave'){if(saved===code)a.change(g=>delete g.group);a.toast('Group contribution removed');return}
 if(result.code!==saved&&action!=='read'){a.change(g=>g.group=result.code);a.toast('Your code is in the group invitation box.');return}
 out.replaceChildren();const p=document.createElement('p');p.textContent=result.members+' participants · '+(result.members<3?'Waiting for three members.':result.lessons+' lessons · '+result.checks+' checkpoints · '+Math.min(100,Math.floor(100*result.lessons/(result.members*8)))+'% of our shared goal');out.append(p);
 const trees=document.createElement('div');trees.className='bp-forest';trees.textContent='🌲'.repeat(Math.min(150,result.members));out.append(trees);
 }catch{out.textContent='Could not open this forest. Check your connection, group code and membership.'}
 finally{el.querySelectorAll('button').forEach(b=>b.disabled=false)}
 }
 el.querySelectorAll('button').forEach(b=>b.onclick=()=>run(b.dataset.action));
 if(saved)run('read')
}
return {open,names,forest}
})();
