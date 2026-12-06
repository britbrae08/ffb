export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  if (url.pathname === "/api/register" && request.method === "POST") return register(request, env);
  if (url.pathname.startsWith("/api/")) return new Response("Not found", {status:404});
  return env.ASSETS.fetch(request);
 }
};
async function register(request, env) {
 try {
  const data = await request.json();
  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim().toLowerCase();
  const phone = String(data.phone || "").trim();
  if (data.website) return Response.json({ok:true,redirectUrl:"/blueprint/"});
  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !phone || phone.length > 30 || data.resourceConsent !== true) {
   return Response.json({error:"Please check your details and agree to the email delivery terms."},{status:400});
  }
  const adminEmail = env.ADMIN_EMAIL || "kroller@imsda.org";
  if (!env.RESEND_API_KEY || !env.FROM_EMAIL) {
   return Response.json({error:"Registration is not fully configured yet. Please try again later."},{status:503});
  }
  const submittedFields = Object.entries(data)
   .filter(([key]) => key !== "website")
   .map(([key, value]) => {
    const label = key.replace(/([A-Z])/g, " $1").replace(/^./, c => c.toUpperCase());
    const displayValue = key === "resourceConsent" && value === true ? "Yes — required checkbox accepted" : String(value ?? "");
    return `<tr><th align="left" style="padding:8px;border-bottom:1px solid #ddd">${escapeHtml(label)}</th><td style="padding:8px;border-bottom:1px solid #ddd">${escapeHtml(displayValue)}</td></tr>`;
   }).join("");
  const adminHtml = `<h2>New Financial Freedom Blueprint registration</h2><p>A new person submitted the registration form. Their submitted information is below:</p><table style="border-collapse:collapse;width:100%">${submittedFields}</table>`;
  const welcomeHtml = `<h2>Your Financial Freedom Blueprint</h2><p>Hello ${escapeHtml(name)},</p><p>Thank you for requesting the Financial Freedom Blueprint. Your workbook is ready to access.</p><p><a href="${new URL("/blueprint/", request.url).href}">Open your Blueprint access page</a></p><p>You are receiving this message because you requested the Financial Freedom Blueprint.</p>`;
  const sends = await Promise.all([
   sendEmail(env, adminEmail, "New FFB registration", adminHtml),
   sendEmail(env, email, "Your Financial Freedom Blueprint", welcomeHtml)
  ]);
  if (sends.some(r => !r.ok)) return Response.json({error:"We couldn't send the confirmation email. Please try again."},{status:502});
  if (data.smsConsent === true && env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN && env.TWILIO_FROM_NUMBER) {
   await sendSms(env, phone, "Thanks for requesting the Financial Freedom Blueprint! Access your resource here: " + new URL("/blueprint/", request.url).href + " Reply STOP to opt out.");
  }
  return Response.json({ok:true,redirectUrl:"/blueprint/"});
 } catch (e) {
  return Response.json({error:"Something went wrong. Please try again."},{status:500});
 }
}
async function sendEmail(env, to, subject, html) {
 return fetch("https://api.resend.com/emails", {method:"POST",headers:{"Authorization":"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:env.FROM_EMAIL,to:[to],subject,html})});
}
async function sendSms(env, to, body) {
 const auth = btoa(env.TWILIO_ACCOUNT_SID+":"+env.TWILIO_AUTH_TOKEN);
 return fetch("https://api.twilio.com/2010-04-01/Accounts/"+env.TWILIO_ACCOUNT_SID+"/Messages.json",{method:"POST",headers:{"Authorization":"Basic "+auth,"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({To:to,From:env.TWILIO_FROM_NUMBER,Body:body})});
}
function escapeHtml(value) {
 return value.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}