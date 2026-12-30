(()=>{
 const products=['Butterflies','Birdhouse','Flower garden','Fountain','Golden Oak','Northern lights','Complete garden','Birds','Bridge and bench','Waterfall'];
 const rewards=['Lakeside Retreat · Silver Maple','Autumn Countryside · Autumn Maple','Winter Wonderland · Evergreen','Spring Blossoms · Blossoming Apple Tree','Starlit Evening · Cedar','Lighthouse','Golden Harvest','Golden Fruit Tree'];
 const $=id=>document.getElementById(id);
 let last='';
 window.renderBlueprint=(s,a)=>{
  const g=a.data,inv=a.inventory(g),access=!!a.user;
  const key=JSON.stringify([a.user,s.total,s.completed,s.skin,s.medals.map(b=>b.id),g.owned,g.excluded,g.sound,g.coach]);
  if(last===key)return;
  last=key;
  if(!$('garden')){
   const legacy=$('ffb-rewards'),hub=document.createElement('div');
   hub.className='bp';hub.id='bp-hub';$('journey-workbook-progress').before(hub);
   hub.innerHTML='<section class="bp-card" id="garden"><div id="vista"></div><div id="store"></div></section><section class="bp-card" id="settings"></section>';
   $('store').before(legacy);
   const jump=()=>{const id=location.hash.slice(1);if(['garden','store','settings','certificate','ffb-rewards'].includes(id))$(id)?.scrollIntoView()};
   requestAnimationFrame(jump);
  }
  const coins=s.coins.toLocaleString(),lock=access?'':'disabled';
  $('vista').innerHTML=`
  <div class="bp-row"><div><small>LEVEL ${s.level} · ${a.levels[s.level-1][1]}</small><h2>My Stewardship Garden</h2></div>
  <strong class="bp-purse">${s.total.toLocaleString()} XP · ${coins} coins</strong></div>
  <div id="bp-land">${BlueprintArt.garden(s,g)}</div>
  <div class="bp-row"><strong>Mountain Sunrise · ${s.medals.length} achievement${s.medals.length===1?'':'s'}</strong><a href="#store">Garden store ↓</a></div>
  <p>Each achievement grows your Classic Oak. Workbook sections add trees and scenery. Other achievements add colored stones to the path.</p>
  <details class="bp-unlocks"><summary>${s.completed===8?'All scenery earned':'Next at '+(s.completed+1)+' of 8 · '+rewards[s.completed]}</summary>
  <ol>${rewards.map((r,i)=>'<li>'+(i<s.completed?'✓ ':'')+r+'</li>').join('')}</ol></details>`;
  $('store').innerHTML=`<div class="bp-row"><h3>Garden store</h3><strong>${coins} coins</strong></div>
  <p>Earn one coin per 5 XP and 50 more per completed section. Decorations appear together. Sell any item back for the coins shown.</p>
  ${s.coins<0?'<p>Earlier purchases are still in your garden. Earn '+(-s.coins)+' coins or sell decorations to cover the difference.</p>':''}
  <div class="bp-shop">${[0,1,2,3,4,5,7,8,9,6].map(i=>{
   const held=inv.owns(i),price=inv.cost[i];
   if(i===6&&!held&&!inv.offer)return '';
   return `<div class="${held?'planted':''}"><b>${products[i]}</b>
    ${i===6?'<small>'+(held?'Sell together or individually at the bundle rates shown.':'Bundle of all remaining decorations.')+'</small>':''}
    <button data-buy="${i}" aria-label="${held?'Sell':'Buy'} ${products[i]} for ${price} coins" ${!access||!held&&s.coins<price?'disabled':''}>${held?'Sell · +':'Buy · '}${price} coins</button></div>`
  }).join('')}</div><a href="#garden">View garden ↑</a>`;
  $('store').querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const i=Number(b.dataset.buy),sold=inv.owns(i);
   if(!a.trade(i))return;
   if(!sold)a.chime();
   a.toast(products[i]+(sold?' sold · +'+inv.cost[i]+' coins':' added to your garden'));
   $('garden').scrollIntoView({block:'start'});$('bp-land').tabIndex=-1;$('bp-land').focus({preventScroll:true})
  });
  $('settings').innerHTML=`<h2>Preferences</h2><label><input type="checkbox" id="bp-coaching" ${lock} ${g.coach!==false?'checked':''}> Show Blueprint Coach suggestions</label><label><input id="bp-audio" type="checkbox" ${lock} ${g.sound?'checked':''}> Celebration sound</label>`;
  $('bp-coaching').onchange=e=>a.change(g=>g.coach=e.target.checked);
  $('bp-audio').onchange=e=>{a.change(g=>g.sound=e.target.checked);a.chime()};
 }
})();
