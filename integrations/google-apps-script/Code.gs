// Deploy as a web app executing as kal@theffb.com.
// Set FFB_MAIL_SECRET in Script Properties; never publish its value.
function doPost(e) {
  function result(ok) {
    return ContentService.createTextOutput(JSON.stringify({ok:ok})).setMimeType(ContentService.MimeType.JSON);
  }
  try {
    var data = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('FFB_MAIL_SECRET');
    if (!secret || typeof data.secret !== 'string' || data.secret !== secret) return result(false);
    var name = String(data.name || '').trim(), email = String(data.email || '').trim(), phone = String(data.phone || '').trim();
    if (!name || name.length > 100 || !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email) || email.length > 254 || !phone || phone.length > 30) return result(false);
    if (data.kind === 'admin') {
      MailApp.sendEmail({to:'kal@theffb.com',subject:'New Financial Freedom Blueprint registration',body:'Name: '+name+'\nEmail: '+email+'\nPhone: '+phone+'\nRegistration ID: '+String(data.id)+'\nRegistration date (UTC): '+String(data.created_at)+'\nEmail and SMS consent: accepted',name:'Financial Freedom Blueprint'});
    } else if (data.kind === 'welcome') {
      MailApp.sendEmail({to:email,subject:'Your Financial Freedom Blueprint',body:'Hello '+name+',\n\nThank you for requesting the Financial Freedom Blueprint. Access your free workbook here:\nhttps://theffb.com/blueprint/\n\nFinancial Freedom Blueprint\nYou received this email because you requested the Blueprint.',name:'Financial Freedom Blueprint'});
    } else return result(false);
    return result(true);
  } catch (err) { return result(false); }
}
