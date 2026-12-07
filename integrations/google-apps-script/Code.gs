// Deploy as a web app executing as kal@theffb.com.
// Keep FFB_MAIL_SECRET in Script Properties. Never publish its value.
function doPost(e) {
  function result(ok) {
    return ContentService.createTextOutput(JSON.stringify({ok:ok})).setMimeType(ContentService.MimeType.JSON);
  }
  try {
    var data = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('FFB_MAIL_SECRET');
    if (!secret || typeof data.secret !== 'string' || data.secret !== secret) return result(false);
    var name = String(data.name || '').trim();
    var email = String(data.email || '').trim();
    var phone = String(data.phone || '').trim();
    if (!name || name.length > 100 || !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email) || email.length > 254 || !phone || phone.length > 30) return result(false);
    if (data.kind === 'admin') {
      MailApp.sendEmail({
        to:'kal@theffb.com',
        subject:'New Financial Freedom Blueprint Registration',
        body:'A new participant has registered!\n\nName: '+name+'\nEmail: '+email+'\nPhone: '+phone+'\nRegistration date (UTC): '+String(data.created_at)+'\nRegistration ID: '+String(data.id)+'\nEmail and SMS consent: Accepted',
        name:'Financial Freedom Blueprint'
      });
    } else if (data.kind === 'welcome') {
      sendWelcomeEmail(name,email);
    } else return result(false);
    return result(true);
  } catch (err) { return result(false); }
}

function sendWelcomeEmail(name,email) {
  var first = name.trim().split(/\s+/)[0];
  var safe = first.replace(/[&<>"']/g,function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
  var url = 'https://theffb.com/welcome/';
  var subject = 'Your Financial Freedom Journey Starts Here!';
  var plain = 'Hi '+first+',\n\nWelcome to Your Financial Freedom Journey!\n\nYou have taken an important step toward financial confidence and faithful biblical stewardship.\n\nYour free Financial Freedom Blueprint is ready! Explore the eight interactive lessons at your own pace, create your free account, and save your progress along the way.\n\nAccess your free Blueprint: '+url+'\n\nKeep this email so you can return to your workbook anytime.\n\nMay God bless you as you faithfully manage the resources He has entrusted to you.\n\nPastor Kal Roller\nPlanned Giving & Trust Services\nIowa-Missouri Conference of Seventh-day Adventists\nkal@theffb.com\n\nBiblical wisdom. Practical steps. Faithful stewardship.\nPrivacy: https://theffb.com/privacy/\nYou received this email because you requested the Blueprint.';
  var html = '<div style="background:#f4f7f8;padding:24px 12px;color:#203541;font-family:Inter,Arial,sans-serif;font-size:16px;line-height:1.6"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:8px"><tr><td style="background:#003a5b;border-top:5px solid #eeb223;padding:28px 24px;text-align:center;color:#ffffff"><div style="color:#eeb223;font-size:11px;letter-spacing:2px;font-weight:bold">THE FINANCIAL FREEDOM BLUEPRINT</div><h1 style="font-family:Source Serif 4,Georgia,serif;font-size:30px;line-height:1.2;margin:14px 0 0">Welcome to Your Financial Freedom Journey!</h1></td></tr><tr><td style="padding:28px 24px"><p>Hi '+safe+',</p><p>You have taken an important step toward financial confidence and faithful biblical stewardship.</p><p>Your free Financial Freedom Blueprint is ready! Explore the eight interactive lessons at your own pace, create your free account, and save your progress along the way.</p><table role="presentation" cellspacing="0" cellpadding="0" style="margin:28px auto"><tr><td style="background:#eeb223;border-radius:6px;text-align:center"><a href="'+url+'" style="display:inline-block;padding:15px 22px;color:#003a5b;text-decoration:none;font-weight:bold">ACCESS YOUR FREE BLUEPRINT</a></td></tr></table><p>Keep this email so you can return to your workbook anytime.</p><p style="font-size:13px;overflow-wrap:anywhere"><a style="color:#003a5b" href="'+url+'">'+url+'</a></p><p>May God bless you as you faithfully manage the resources He has entrusted to you.</p><p><strong>Pastor Kal Roller</strong><br>Planned Giving &amp; Trust Services<br>Iowa-Missouri Conference of Seventh-day Adventists<br><a href="mailto:kal@theffb.com" style="color:#003a5b">kal@theffb.com</a></p></td></tr><tr><td style="background:#003a5b;color:#dbe7ec;text-align:center;padding:20px;font-size:12px">Biblical wisdom. Practical steps. Faithful stewardship.<br><a href="https://theffb.com/" style="color:#ffffff">TheFFB.com</a> &middot; <a href="https://theffb.com/privacy/" style="color:#ffffff">Privacy Policy</a><br>You received this email because you requested the Blueprint.</td></tr></table></div>';
  MailApp.sendEmail({to:email,subject:subject,body:plain,htmlBody:html,name:'Financial Freedom Blueprint',replyTo:'kal@theffb.com'});
}

function authorizeEmail() {
  MailApp.getRemainingDailyQuota();
}
