(()=>{
 const $=id=>document.getElementById(id);
 const icons=['🦋','🏠','🌷','⛲','🌳','🌌','','🐦','🌉','💧','🏮','🐝','🕰️','🌬️','🌱','🏡','🪟','🧱','🔔','🌿','🏡','🌹','✨','🏞️','🍂','🏔️','🌠','🗼','🌾','🌳','🍁','🌲','🌸','🌲','🍏','🌳','🍎','🪨','🥕','🍁','🍂'];
 const fmt=n=>n.toLocaleString('en-US');
 let last='',sceneKey='';
 window.renderBlueprint=(s,a)=>{
  const g=a.data,inv=a.inventory(g),access=!!a.user;
  const installed=a.catalog.filter(p=>inv.owns(p.id));
  const scene=installed.map(p=>p.id).join(',');
  const key=JSON.stringify([a.user,s.total,s.earned,scene,inv.cost]);
  if(last===key)return;
  last=key;
  if(!$('garden')){
   const legacy=$('ffb-rewards'),hub=document.createElement('div');
   hub.className='bp';hub.id='bp-hub';$('journey-workbook-progress').before(hub);
   hub.innerHTML='<section id="garden" aria-labelledby="journey-title"><div id="vista"></div><div id="bp-land" tabindex="-1"></div><p>Only purchases and sales change your Homestead. Spend gold below or sell an item for its full price.</p><details class="ffb-achievement-collection" id="store" open></details><div id="challenge-slot"></div></section>';
   $('store').before(legacy);
   const jump=()=>{
    const id=location.hash.slice(1),shop=/^(item|aisle)-\d+$/.test(id);
    if(id==='store'||shop)$('store').open=true;
    if(shop||['garden','store','certificate','ffb-rewards'].includes(id))$(id)?.scrollIntoView()
   };
   addEventListener('hashchange',jump);
   requestAnimationFrame(jump);
  }
  const gold=fmt(Math.max(0,s.gold)),max=a.groups.flat().length*a.goldPerStop;
  $('vista').innerHTML=`<div class="bp-row"><div><small>LEVEL ${s.level} · ${a.levels[s.level-1][1]}</small><strong>${installed.length} of ${a.catalog.length} upgrades installed</strong></div>
   <strong class="bp-purse" aria-live="polite">${fmt(s.total)} XP · ${gold} gold</strong></div>`;
  if(sceneKey!==scene||!$('bp-land').firstElementChild){
   $('bp-land').innerHTML=BlueprintArt.garden(s,g);
   sceneKey=scene
  }
  const groups=a.categories.map((name,i)=>{
   const items=a.catalog.filter(p=>p.category===i).sort((l,r)=>inv.cost[l.id]-inv.cost[r.id]||l.id-r.id);
   return {name,items,count:items.filter(p=>inv.owns(p.id)).length}
  });
  const card=({id,name})=>{
    const held=inv.owns(id),price=inv.cost[id],short=price-s.gold;
    return `<div id="item-${id}" class="${held?'planted':''}">
     <span aria-hidden="true" class="gold-icon">${icons[id]}</span>
     <b>${name}</b><small>${held?'✓ Installed':!access?'Sign in to buy':short>0?fmt(short)+' more gold needed':'Available'}</small>
     <button type="button" data-buy="${id}" aria-label="${held?'Sell':'Buy'} ${name} for ${price} gold" ${!access||!held&&short>0?'disabled':''}>${held?'Sell · +':'Buy · '}${price} gold</button></div>`
  };
  $('store').innerHTML=`<summary>Garden store · ${gold} gold</summary>
   <p>Earn ${a.goldPerStop} gold per checkpoint. Marking a lesson complete credits its remaining checkpoints once. All ${a.groups.flat().length} checkpoints earn ${fmt(max)} gold, enough for all ${a.catalog.length} upgrades.</p>
   <div class="bp-row gold-totals"><span>Earned <b>${fmt(s.earned)}</b></span><span>Spent <b>${fmt(inv.spent)}</b></span><span>Available <b>${gold} gold</b></span></div>
   ${inv.bundle?'<p>Your original garden bundle is listed as individual items at their share of the bundle price.</p>':''}
   ${s.gold<0?'<p>Your purchases stay in place. Earn '+fmt(-s.gold)+' gold or sell items to cover the difference before buying more.</p>':''}
   <nav class="gold-jumps" aria-label="Store categories">${groups.map(({name},i)=>`<a href="#aisle-${i}">${name.replace(' additions','')}</a>`).join('')}</nav>
   ${groups.map(({name,items,count},i)=>`<section id="aisle-${i}" class="gold-aisle"><div class="bp-row"><h3>${name}</h3><small>${count} of ${items.length} installed</small></div><div class="bp-shop">${items.map(card).join('')}</div></section>`).join('')}`;
  $('store').querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const id=Number(b.dataset.buy),sold=inv.owns(id);
   if(!b.isConnected||a.inventory(a.data).owns(id)!==sold||!a.trade(id))return;
   if(!sold)a.chime();
   const name=a.catalog.find(p=>p.id===id).name;
   a.toast(name+(sold?' sold · +':' purchased · −')+inv.cost[id]+' gold');
   $('garden').scrollIntoView({block:'start'});$('bp-land').focus({preventScroll:true})
  });
 }
})();
