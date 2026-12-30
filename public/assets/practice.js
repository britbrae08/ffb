(()=>{
 const $=id=>document.getElementById(id);
 const icons=['🦋','🏠','🌷','⛲','🌳','🌌','','🐦','🌉','💧','🏮','🐝','🕰️','🌬️','🌱','🏡','🪟','🧱','🔔','🌿','🏡','🌹','✨','🏞️','🍂','🏔️','🌠','🗼','🌾','🌳','🍁','🌲','🌸','🌲','🍏','🌳','🍎','🪨','🥕','🍁','🍂'];
 const fmt=n=>n.toLocaleString('en-US');
 // Focal point and close-up width in the landscape's 1000 by 830 viewBox.
 const focusAreas=[
  [157,330,204],[613,307,160],[78,454,195],[215,375,204],[889,334,200],[725,69,365],null,
  [206,104,200],[175,305,240],[65,220,174],[185,592,152],[720,682,132],[841,557,88],[626,438,211],
  [394,594,205],[185,595,215],[910,590,109],[255,450,131],[841,517,84],[380,470,145],
  [318,523,148],[500,710,274],[506,770,259],[292,253,271],[732,247,245],[745,110,212],
  [856,56,212],[184,206,145],[902,440,199],[57,302,151],[938,250,194],[840,216,214],
  [332,302,153],[765,261,147],[696,293,160],[500,210,385],[500,270,170],[488,431,180],
  [396,594,200],[500,270,170],[500,270,170]
 ];
 let last='',sceneKey='',observer,fade;
 function highlight(id,sold,inv){
  const land=$('bp-land'),tip=$('bp-tip');
  if(!tip||!land.firstElementChild)return;
  const [x,y,w]=id>=36&&id!==37&&id!==38&&inv.owns(35)?[500,155,322]:focusAreas[id];
  const left=Math.max(0,Math.min(1000-w,x-w/2)),top=Math.max(0,Math.min(830-w,y-w/2));
  tip.insertAdjacentHTML('afterbegin',`<svg viewBox="${left} ${top} ${w} ${w}" aria-hidden="true"><use href="#homestead-picture"/></svg>`);
  clearTimeout(fade);observer?.disconnect();
  if(sold)return;
  land.firstElementChild.insertAdjacentHTML('beforeend',`<g class="new-feature" aria-hidden="true" transform="translate(${x} ${y})">
   <circle r="${w*.39}" stroke="#053455" stroke-width="7" fill="none"/>
   <circle r="${w*.39}" stroke="#ffda54" stroke-width="5" fill="none" stroke-dasharray="13 5"/>
   <path transform="translate(${w*.27} ${-w*.27})" d="M0-25L7-7L24 0L7 7L0 25L-7 7L-24 0L-7-7Z" stroke="#754d09" stroke-width="2" fill="#fff18d"/></g>`);
  const marker=land.querySelector('.new-feature');
  const show=()=>{
   marker.classList.add('in-view');
   fade=setTimeout(()=>marker.remove(),5000)
  };
  if(!window.IntersectionObserver){show();return}
  observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){observer.disconnect();show()}
  },{threshold:.25});
  observer.observe(marker)
 }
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
    const aisle=shop&&$(id)?.closest('.gold-aisle');
    if(aisle)aisle.open=true;
    if(shop||['garden','store','certificate','ffb-rewards'].includes(id))$(id)?.scrollIntoView()
   };
   hub.onclick=e=>{
    const shortcut=e.target.closest('.gold-jumps a');
    if(shortcut)$(shortcut.hash.slice(1)).open=true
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
  const expanded=groups.map((_,i)=>$('aisle-'+i)?.open);
  $('store').innerHTML=`<summary>Store · ${gold} gold</summary>
   <p>Earn ${a.goldPerStop} gold per checkpoint. Marking a lesson complete credits its remaining checkpoints once. All ${a.groups.flat().length} checkpoints earn ${fmt(max)} gold, enough for all ${a.catalog.length} upgrades.</p>
   <div class="bp-row gold-totals"><span>Earned <b>${fmt(s.earned)}</b></span><span>Spent <b>${fmt(inv.spent)}</b></span><span>Available <b>${gold} gold</b></span></div>
   ${inv.bundle?'<p>Your original garden bundle is listed as individual items at their share of the bundle price.</p>':''}
   ${s.gold<0?'<p>Your purchases stay in place. Earn '+fmt(-s.gold)+' gold or sell items to cover the difference before buying more.</p>':''}
   <nav class="gold-jumps" aria-label="Store categories">${groups.map(({name},i)=>`<a href="#aisle-${i}">${name.replace(' additions','')}</a>`).join('')}</nav>
   ${groups.map(({name,items,count},i)=>`<details id="aisle-${i}" class="gold-aisle"${expanded[i]?' open':''}><summary><span>${name}</span><small>${count} of ${items.length} installed</small></summary><div class="bp-shop">${items.map(card).join('')}</div></details>`).join('')}`;
  $('store').querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const id=Number(b.dataset.buy),sold=inv.owns(id);
   const top=b.getBoundingClientRect?.().top;
   if(!b.isConnected||a.inventory(a.data).owns(id)!==sold||!a.trade(id))return;
   if(!sold)a.chime();
   const name=a.catalog.find(p=>p.id===id).name;
   // The catalog is re-rendered on a trade. Restore the same control without jumping to the scene.
   const replacement=$('store').querySelector('[data-buy="'+id+'"]');
   if(replacement){
    replacement.focus({preventScroll:true});
    const delta=replacement.getBoundingClientRect().top-top;
    if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'})
   }
   a.toast(name+(sold?' sold · +':' added · −')+inv.cost[id]+' gold · '+fmt(Math.max(0,a.stats.gold))+' left');
   highlight(id,sold,a.inventory(a.data))
  });
 }
})();
