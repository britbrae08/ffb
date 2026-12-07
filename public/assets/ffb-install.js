(function(){
'use strict';
let deferredPrompt=null;
const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredPrompt=event;});
window.addEventListener('appinstalled',()=>{deferredPrompt=null;update();});
function update(){const button=document.getElementById('ffb-install');if(button){button.hidden=standalone();button.disabled=standalone();}}
function init(){
 const button=document.getElementById('ffb-install'),dialog=document.getElementById('ffb-install-dialog'),instructions=document.getElementById('ffb-install-instructions');
 if(!button||!dialog||!instructions)return;
 update();
 const media=window.matchMedia('(display-mode: standalone)');if(media.addEventListener)media.addEventListener('change',update);
 dialog.querySelectorAll('[data-close-install]').forEach(b=>b.addEventListener('click',()=>dialog.close()));
 function guide(){
  const ua=navigator.userAgent||'',ios=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),android=/Android/.test(ua);
  instructions.textContent=ios?'Open this page in Safari. Tap Share (the square with an upward arrow), choose Add to Home Screen, enable Open as Web App if offered, then tap Add.':android?'Open this page in Chrome. Tap the three-dot menu, then Install app or Add to Home screen, and confirm.':/Macintosh/.test(ua)&&/Safari/.test(ua)&&!/Chrome|Chromium|Edg/.test(ua)?'In Safari, choose File > Add to Dock (on supported macOS versions). Confirm to add the FFB.':'Open this page in Chrome or Microsoft Edge. Look for the install icon in the address bar, or open the browser menu and choose Install app, Install this site as an app, or Create shortcut.';
  if(!dialog.open)dialog.showModal();
 }
 button.addEventListener('click',async()=>{
  const menu=button.closest('details');if(menu)menu.open=false;
  if(standalone())return;
  if(!deferredPrompt){guide();return;}
  const prompt=deferredPrompt;deferredPrompt=null;
  try{await prompt.prompt();const choice=await prompt.userChoice;if(choice.outcome==='accepted')update();}catch{guide();}
 });
 if('serviceWorker' in navigator){navigator.serviceWorker.register('/ffb-sw.js',{scope:'/'}).catch(()=>{});}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();