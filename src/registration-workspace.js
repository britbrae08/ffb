// Registration handler: server-side Supabase storage and Google Workspace notifications.
const SUPABASE_URL = 'https://fscusstgmlnzimnmqehe.supabase.co';
const CONSENT_VERSION = '2026-12-06';
export async function registerWithWorkspace(request, env) {
 const fail=(message,status)=>Response.json({error:message},{status});
 try {
  if(!env.FFB_SUPABASE_SERVICE_ROLE_KEY||!env.FFB_MAIL_URL||!env.FFB_MAIL_SECRET) return fail('Registration is temporarily unavailable. Please try again later.',503);
  if(request.headers.get('Origin') && request.headers.get('Origin')!=='https://theffb.com')return fail('Invalid request.',403);
  const raw=await request.text();if(raw.length>8192)return fail('Invalid request.',400);
  const data=JSON.parse(raw);
  if(data.website)return Response.json({ok:true,redirectUrl:'/blueprint/'});
  const name=String(data.name||'').trim(),email=String(data.email||'').trim().toLowerCase(),phone=String(data.phone||'').trim();
  if(!name||name.length>100||!/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email)||email.length>254||!phone||phone.length>30||data.resourceConsent!==true)return fail('Please check your details and agree to the registration terms.',400);
  const headers={apikey:env.FFB_SUPABASE_SERVICE_ROLE_KEY,Authorization:'Bearer '+env.FFB_SUPABASE_SERVICE_ROLE_KEY,'Content-Type':'application/json',Prefer:'return=representation'};
  const row={name,email,phone,resource_consent:true,email_consent:data.emailConsent===true,sms_consent:data.smsConsent===true,consent_version:CONSENT_VERSION};
  const endpoint=SUPABASE_URL+'/rest/v1/ffb_registrations';
  const saved=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify(row)});
  if(!saved.ok)return fail('We could not save your registration. Please try again.',503);
  const [record]=await saved.json();
  if(!record?.id)return fail('We could not confirm your registration. Please try again.',503);
  async function send(kind) {
   try {
    const response=await fetch(env.FFB_MAIL_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret:env.FFB_MAIL_SECRET,kind,id:record.id,created_at:record.created_at,name,email,phone}),redirect:'follow',signal:AbortSignal.timeout(25000)});
    if(!response.ok||!(await response.json()).ok)return false;
    const field=kind==='admin'?'admin_notified_at':'welcome_sent_at';
    const updated=await fetch(endpoint+'?id=eq.'+encodeURIComponent(record.id),{method:'PATCH',headers,body:JSON.stringify({[field]:new Date().toISOString()})});
    if(!updated.ok)console.warn('FFB email status update failed',record.id,kind);
    return true;
   }catch{return false;}
  }
  const [adminSent,welcomeSent]=await Promise.all([send('admin'),send('welcome')]);
  if(!adminSent||!welcomeSent)console.warn('FFB registration email delivery incomplete',record.id,{adminSent,welcomeSent});
  return Response.json({ok:true,redirectUrl:'/blueprint/'});
 }catch{return fail('Something went wrong. Please try again.',500);}
}
