(()=>{
 const products=['Butterflies','Birdhouse','Flower garden','Fountain','Golden Oak','Northern lights','Complete garden','Birds','Bridge and bench','Waterfall','Porch lanterns','Garden beehive','Church clock','Windmill'];
 const rewards=['Lakeside Retreat · Silver Maple','Autumn Countryside · Autumn Maple','Winter Wonderland · Evergreen','Spring Blossoms · Blossoming Apple Tree','Starlit Evening · Cedar','Lighthouse','Golden Harvest','Golden Fruit Tree'];
 const $=id=>document.getElementById(id);
 const builds=[[100,'Raised beds',1],[300,'Covered porch',0],[600,'Stained glass',2],[1000,'Stone chimney',0],[1500,'Church bell',2],[2200,'Greenhouse',1],[3000,'White picket fence',0],[4000,'Rose arch',1],[5000,'Celebration lights',2]];
 const places=['Country home','Kitchen garden','Country church'];
 const extras=[[10],[11,13],[12]];
 let last='';
 window.renderBlueprint=(s,a)=>{
  const g=a.data,inv=a.inventory(g),access=!!a.user;
  const key=JSON.stringify([a.user,s.total,s.completed,s.skin,s.medals.map(b=>b.id),g.owned,g.excluded]);
  if(last===key)return;
  last=key;
  if(!$('garden')){
   const legacy=$('ffb-rewards'),hub=document.createElement('div');
   hub.className='bp';hub.id='bp-hub';$('journey-workbook-progress').before(hub);
   hub.innerHTML='<section class="bp-card" id="garden"><div id="vista"></div><div id="store"></div></section>';
   $('store').before(legacy);
   const jump=()=>{const id=location.hash.slice(1);if(['garden','store','certificate','ffb-rewards'].includes(id))$(id)?.scrollIntoView()};
   requestAnimationFrame(jump);
  }
  const coins=s.coins.toLocaleString(),next=builds.find(([goal])=>goal>s.total);
  const progress=next?next[0]-(builds[builds.indexOf(next)-1]?.[0]||0):1;
  const openPlace=$('vista')?.querySelector('[data-lot][aria-pressed=true]')?.dataset.lot||String(next?.[2]??0);
  $('vista').innerHTML=`
  <div class="bp-row"><div><small>LEVEL ${s.level} · ${a.levels[s.level-1][1]}</small><h2>My Stewardship Homestead</h2></div>
  <strong class="bp-purse">${s.total.toLocaleString()} XP · ${coins} coins</strong></div>
  <div class="bp-row build-next"><span>${next?'Next build · <b>'+next[1]+'</b>':'All XP upgrades built'}</span><strong>${next?(next[0]-s.total).toLocaleString()+' XP to go':'✓'}</strong></div>
  <progress aria-label="Progress to next build" max="${progress}" value="${next?progress-next[0]+s.total:1}"></progress>
  <div id="bp-land">${BlueprintArt.garden(s,g)}</div>
  <div class="bp-row"><button id="bp-enlarge" type="button">⛶ Explore scene</button><strong>Mountain Sunrise · ${s.medals.length} achievement${s.medals.length===1?'':'s'}</strong><a href="#store">Garden store ↓</a></div>
  <div class="bp-lots" role="group" aria-label="Explore your buildings">${places.map((place,i)=>`<button data-lot="${i}" aria-pressed="${i===+openPlace}">${place}</button>`).join('')}</div>
  <div id="build-plan" aria-live="polite"></div>
  <p>Earn XP to build upgrades. Achievements grow the Classic Oak, fill your vegetable beds and add colored stones to the path.</p>
  <details class="bp-unlocks"><summary>${s.completed===8?'All scenery earned':'Next at '+(s.completed+1)+' of 8 · '+rewards[s.completed]}</summary>
  <ol>${rewards.map((r,i)=>'<li>'+(i<s.completed?'✓ ':'')+r+'</li>').join('')}</ol></details>`;
  function showLot(i){
   $('vista').querySelectorAll('[data-lot]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.lot===i)));
   $('build-plan').innerHTML=builds.filter(row=>row[2]===i).map(([xp,title])=>`<div><b>${s.total>=xp?'✓ ':''}${title}</b><small>${s.total>=xp?'Built':xp.toLocaleString()+' XP'}</small></div>`).join('')+
    extras[i].map(id=>`<div><b>${products[id]}</b>${inv.owns(id)?'<small>✓ Installed</small>':'<a href="#item-'+id+'">'+inv.cost[id]+' coins ↓</a>'}</div>`).join('');
  }
  $('vista').querySelectorAll('[data-lot]').forEach(b=>b.onclick=()=>showLot(+b.dataset.lot));
  showLot(+openPlace);
  $('bp-enlarge').onclick=()=>{
   const d=a.modal('Mountain Sunrise','<button id="scene-zoom" aria-pressed="false">Zoom in</button><div id="large-view"></div>');
   d.classList.add('bp-panorama');
   const land=$('bp-land'),svg=land.querySelector('svg'),view=$('large-view');
   land.style.aspectRatio='1000/830';view.append(svg);
   d.addEventListener('close',()=>{land.append(svg);land.style.aspectRatio='';d.classList.remove('bp-panorama')},{once:true});
   $('scene-zoom').onclick=e=>{
    const on=view.classList.toggle('zoomed');
    e.currentTarget.setAttribute('aria-pressed',String(on));e.currentTarget.textContent=on?'Zoom out':'Zoom in';
    view.scrollLeft=(view.scrollWidth-view.clientWidth)/2;view.scrollTop=(view.scrollHeight-view.clientHeight)/2
   };
  };
  $('store').innerHTML=`<div class="bp-row"><h3>Garden store</h3><strong>${coins} coins</strong></div>
  <p>Earn one coin per 5 XP and 50 more per completed section. Decorations appear together. Sell any item back for the coins shown.</p>
  ${s.coins<0?'<p>Earlier purchases are still in your garden. Earn '+(-s.coins)+' coins or sell decorations to cover the difference.</p>':''}
  <div class="bp-shop">${[0,1,2,3,4,5,7,8,9,6,10,11,12,13].map(i=>{
   const held=inv.owns(i),price=inv.cost[i];
   if(i===6&&!held&&!inv.offer)return '';
   return `<div id="item-${i}" class="${held?'planted':''}"><b>${products[i]}</b>
    ${i===6?'<small>'+(held?'Sell together or individually at the bundle rates shown.':'Remaining original garden decorations. Home, church, beehive and windmill sold separately.')+'</small>':''}
    <button data-buy="${i}" aria-label="${held?'Sell':'Buy'} ${products[i]} for ${price} coins" ${!access||!held&&s.coins<price?'disabled':''}>${held?'Sell · +':'Buy · '}${price} coins</button></div>`
  }).join('')}</div><a href="#garden">View garden ↑</a>`;
  $('store').querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const i=Number(b.dataset.buy),sold=inv.owns(i);
   if(!a.trade(i))return;
   if(!sold)a.chime();
   a.toast(products[i]+(sold?' sold · +'+inv.cost[i]+' coins':' added to your garden'));
   $('garden').scrollIntoView({block:'start'});$('bp-land').tabIndex=-1;$('bp-land').focus({preventScroll:true})
  });
 }
})();
