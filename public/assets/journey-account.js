const status=document.getElementById('journey-status'),link=document.getElementById('open-account'),label=document.getElementById('account-label'),signout=document.getElementById('signout');
let client=null,user=null,request=0;
function message(text=''){status.textContent=text;status.hidden=!text}
async function showSession(next){
 const id=++request;user=next||null;
 if(user&&client){try{const {data,error}=await client.auth.getUser();if(id!==request)return;if(!error&&data.user?.id===user.id)user=data.user}catch{}if(id!==request)return}
 label.textContent=user?(user.email||'Signed in'):'Guest view';
 link.textContent=user?'Your Account':'Sign In to Save Your Progress';link.classList.toggle('ffb-signed-in',!!user);
 signout.classList.toggle('hidden',!user);
 window.dispatchEvent(new CustomEvent('ffb-dashboard-study',{detail:{client,user}}));
 if(!user){message();return;}
 message('Loading your saved achievements…');
 try{
  const [progress,answers]=await Promise.all([
   client.from('participant_progress').select('section_id,completed').eq('user_id',user.id),
   client.from('participant_answers').select('section_id,answer_id,answer_value').eq('user_id',user.id).limit(1000)
  ]);
  if(id!==request)return;
  if(progress.error||answers.error)throw Error('Could not load progress');
  window.FFBRewards.dashboardSnapshot(progress.data||[],answers.data||[]);message();
 }catch(e){if(id===request)message('Could not retrieve your workbook progress. Refresh this page to try again.');}
}
try{
 const cfg=window.FFB_SUPABASE||{};
 if(!cfg.url||!cfg.anonKey)throw Error('Account service unavailable');
 const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
 client=createClient(cfg.url,cfg.anonKey);
 const {data,error}=await client.auth.getSession();if(error)throw error;
 await showSession(data.session?.user||null);
 client.auth.onAuthStateChange((event,session)=>{
  const next=session?.user||null;
  if(next?.id!==user?.id)setTimeout(()=>{if(next?.id!==user?.id)void showSession(next)},0);
 });
}catch(e){await showSession(null);message('Could not connect to your account. Refresh to try again.')}
signout.addEventListener('click',async()=>{if(!client)return;signout.disabled=true;try{const {error}=await client.auth.signOut();if(error)throw error;await showSession(null)}catch(e){message('Could not sign out. Please try again.')}finally{signout.disabled=false}});
window.addEventListener('pageshow',e=>{if(e.persisted&&client)client.auth.getSession().then(({data})=>showSession(data.session?.user||null)).catch(()=>message('Could not refresh your account.'))});
