window.BlueprintArt=(()=>{
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const hill=(y,c)=>'<path fill="'+c+'" d="M0 '+y+' Q100 '+(y-54)+' 260 '+y+' T600 '+(y-16)+' T960 '+y+'V460H0Z"/>';
 const house=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path fill="#fbdea3" d="M-40 0v-55L0-86L40-55V0Z"/><path fill="#974c39" d="M-54-50L0-98L54-50H40L0-80L-40-50Z"/><path fill="#224357" d="M-8 0v-34H8V0M-30-41h13v16h-13M17-41h13v16h-13"/></g>`;
 const pine=(x,y,k,c='#25534c')=>`<g transform="translate(${x} ${y}) scale(${k})"><path fill="#694f3b" d="M-4 0v-56h8V0"/><path fill="${c}" d="M0-138L-23-85H-12L-37-47H-19L-48-12H48L19-47H37L12-85H23Z"/><path fill="#fbefb1" opacity=".2" d="M0-138L-23-85H-12L-37-47H-19L-48-12L0-24Z"/></g>`;
 const birds='<g class="bird" fill="none" stroke="#183549" stroke-width="4"><path d="M147 99q14-3 24 11q9-15 23-13M206 81q10-3 17 8q7-11 16-10M213 123q9-2 17 8q7-12 18-11"/></g>';
 const orchard=(x,y,k,c,fruit,shape)=>`<g transform="translate(${x} ${y}) scale(${k})">
 <path d="M-32 0Q-6-18-12-94L-67-155L-12-118L0-217L14-126L72-176L13-92Q10-18 32 0Z" fill="#66422c"/>
 <g class="bough">${many(14,i=>{const u=Math.sin(i*2.4)*Math.sqrt(i)*23,v=-175+Math.cos(i*2.4)*Math.sqrt(i)*16;return `<g transform="translate(${u} ${v})"><ellipse rx="${shape===1?37:48}" ry="${shape===1?53:40}" fill="${c}"/><ellipse cy="-5" rx="43" ry="34" fill="${i%2?'#142c34':'#fff1af'}" opacity="${i%4*.07}"/>${fruit?'<circle r="7" fill="'+fruit+'"/>':''}</g>`})}</g></g>`;
 function base(id,stage,scene,extra,wide){
  const night=scene===5||scene===6,ice=scene===3;
  const sky=['#497d9c','#528fa4','#9a6071','#87b1d6','#72b5ce','#152545','#091e35','#b66d51'][scene];
  const land=night?'#28575a':ice?'#e8f1fa':scene===2||scene===7?'#c98d48':'#77935e';
  return `<svg viewBox="0 0 900 ${wide?350:418}" role="img" aria-label="${id}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sky${wide?1:0}" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".65" stop-color="${night?'#6575a0':'#ffda98'}"/></linearGradient></defs><path fill="url(#sky${wide?1:0})" d="M0 0H900V440H0Z"/>
 ${night?many(55,i=>'<circle fill="white" r="1.5" cx="'+(i*173%897)+'" cy="'+(i*i*7%174)+'"/>'):''}
 ${scene===6?'<path class="lights" fill="#53efd0" opacity=".44" d="M0 18Q184 128 500 44T900 81V134Q747 37 510 97T0 51Z"/>':''}
 <circle cx="652" cy="108" r="77" fill="#fff3c6" opacity=".24"/><circle fill="#fff4cd" cx="652" cy="108" r="53"/>
 <g class="bp-cloud" fill="white" opacity=".4"><path d="M35 60q15-21 45-16q24-43 68-1q27-7 38 17ZM645 64q30-16 46-11q40-58 82-8q26-4 52 19Z"/></g>
 <path fill="#4b7483" d="M0 199L134 73L232 160L328 82L505 222L575 166L643 206L782 83L900 156V319H0Z"/>
 <path fill="#e6eef0" d="M70 132L134 73L201 132L132 100L144 121L113 106ZM272 127L328 82L395 135L329 106L301 124L309 103ZM721 136L782 83L852 126L780 104L785 119L763 112Z"/>
 ${hill(215,'#325b63')}${hill(256,land)}
 ${many(22,i=>pine(i*44,251+Math.sin(i)*20,.25+(i%4)*.08))}
 ${hill(302,land)}<path fill="#468d9e" d="M0 268Q315 284 900 245V363H0Z"/><path class="water" stroke="#e4edd7" stroke-width="3" stroke-dasharray="24 22" d="M0 290H900M32 310H861"/>
 ${hill(337,ice?'#f6fbfc':night?'#153541':'#486c49')}
 ${extra}</svg>`
 }
 function map(i){
 const names=['Morning valley','Building a foundation','Mountain pass','Hilltop fortress','Orchard','A secure home','Community','City at sunrise'];
 const objects=[birds+pine(124,328,1.4)+pine(206,315,.9),
 many(22,j=>'<rect x="'+(230+j%8*58+(Math.floor(j/8)%2)*25)+'" y="'+(314-Math.floor(j/8)*29)+'" width="55" height="26" rx="3" fill="'+(j%3?'#bb7950':'#e8bc75')+'"/>')+'<path d="M255 251V176L458 65L651 176V251M202 202L458 65L698 202" stroke="#fff4cf" fill="none" stroke-width="10"/>',
 '<path fill="#e6bb79" d="M446 191Q663 210 441 258T594 350H285Q182 296 406 255T446 191"/>'+pine(136,345,1.85)+pine(782,340,1.4),
 '<path fill="#b7c5ca" d="M253 330V131h24v21h23v-21h22v21h23v-21h25v84h166v-84h24v21h23v-21h22v21h23v-21h24v199Z"/><path fill="#254960" d="M408 330v-49a42 42 0 0 1 84 0v49M299 211v-30h15v30M578 211v-30h15v30"/><path fill="#efb827" d="M447 216V77l78 25-72 20v94Z"/>',
 many(5,j=>orchard(100+j*175,319,.65,'#477649','#ffb645')),
 house(458,335,2.4)+pine(196,333,1.55)+pine(673,320,1.2),
 many(6,j=>house(93+j*139,310+16*(j%2),.86+(j%3)*.3))+birds,
 many(13,j=>{const h=65+j*j*39%150;return `<g transform="translate(${j*67+20},320)"><rect width="62" y="-${h}" height="${h}" fill="${['#214962','#b27250','#406379'][j%3]}"/>${many(Math.floor(h/23),r=>'<path stroke="#ffd481" stroke-width="8" stroke-dasharray="8 7" d="M9 -'+(r*23+15)+'h42"/>')}</g>`})];
 return base(names[i],0,[0,7,3,1,4,2,4,0][i],objects[i],true).replace('<svg ', '<svg preserveAspectRatio="none" ')
 }
 function garden(s,g){
  const n=s.completed,has=window.FFBGame.inventory(g).owns;
  const add=(i,art)=>has(i)?`<g data-purchase="${i}">${art}</g>`:'';
  const earn=(i,name,art)=>n>=i?`<g data-feature="${name}">${art}</g>`:'';
  const wood=(name,art)=>'<g data-tree="'+name+'">'+art+'</g>';
  const oak=s.medals.find(b=>b.id===s.skin)?.color||'#407b47';
  const scale=.53+n*.049+s.medals.length*.017;
  const glint=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path class="glow" fill="#fff6bd" d="M0-16L4-4L14 0L4 4L0 16L-4 4L-14 0L-4-4Z"/></g>`;
  const trees=many(n,i=>['Silver Maple','Autumn Maple','Evergreen','Blossoming Apple Tree','Cedar','Lighthouse','Golden Harvest','Golden Fruit Tree'][i]+' · ');
  const at=(x,y,art,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${art}</g>`;
  const tier=(xp,art)=>s.total>=xp?`<g data-xp="${xp}">${art}</g>`:'';
  const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const pane=(x,y)=>at(x,y,`<path fill="#376562" d="M-7-5h49v51H-7Z"/>${box(0,0,35,46,'#fff0c9')}${box(4,4,27,38,'url(#glass)')}<path stroke="#fff1c9" stroke-width="3" d="M17 0v44M0 22h35"/>`);
  const bush=(x,y,k)=>at(x,y,`<path fill="#215946" d="M-44 0Q-52-29-22-28Q-5-70 20-34Q51-33 47 0Z"/><path fill="#458557" d="M-45-6Q-50-31-22-28Q-4-68 20-34Q34-36 38-23Q2-34-13-12Z"/><path fill="#7fa64a" d="M-21-29Q-6-65 20-34Q-5-41-21-29Z"/>`,k);
  const fence=qty=>many(qty,i=>at(i*24,0,`<path fill="#dfcf9c" d="M0-31h24v7H0Zm0 17h24v7H0Z"/><path fill="#fff5d1" d="M0 0v-40l7-7 7 7V0Z"/>`));
  const home=at(185,641,`
    <ellipse rx="158" ry="20" fill="#2e6245" opacity=".47"/>
    ${tier(1000,'<path fill="#9c4938" d="M52-113v-87h37v87Z"/>'+box(47,-202,47,12,'#6f3f35')+many(3,i=>`<circle class="homesteadSmoke" style="animation-delay:-${i*2}s" cx="70" cy="-211" r="12" fill="#fff5d9" opacity=".65"/>`))}
    <path fill="#bf793e" d="M-107 0v-100l30-46h178l24 46V0Z"/>
    <path fill="#fff0c5" d="M-117 0v-101h225V0Z"/>
    ${many(8,i=>box(-117,-97+i*12,225,2,'#e6cb98'))}
    <path fill="#663a30" d="M-139-91l39-77h196l45 77Z"/>
    <path fill="url(#tile)" d="M-139-101l39-74h196l45 74Z"/>
    ${many(4,i=>box(-103-i*8,-166+i*16,204+i*17,3,'#a44730'))}
    <path fill="#fff0cc" d="M-58 0v-128L0-188l58 60V0Z"/>
    <path fill="#a8402b" d="M-76-124L0-206l76 82H59L0-184l-59 60Z"/>
    <path stroke="#ffda93" stroke-width="6" fill="none" d="M-74-128L0-207l74 79"/>
    <circle cy="-137" r="20" fill="#875239"/><circle cy="-137" r="14" fill="url(#glass)"/>
    <path stroke="#fff2c0" stroke-width="3" d="M-15-137h30M0-152v30"/>
    ${pane(-101,-72)+pane(65,-72)}
    ${box(-27,-87,54,87,'#92653d',5)+box(-21,-81,42,81,'#286361',3)+box(-14,-73,28,28,'url(#glass)',3)}
    <circle cx="13" cy="-34" r="4" fill="#ffcd52"/>
    ${tier(300,'<path fill="#155057" d="M-80-72l18-28H62l18 28Z"/>'+box(-80,-73,160,8,'#eba95a')+[-66,56].map(x=>box(x,-66,10,68,'#fff9da')).join('')+box(-81,-5,162,12,'#b67848')+box(-40,5,80,8,'#dfaf77'))}
    ${add(10,[-42,42].map(x=>at(x,-49,'<circle class="glow" r="30" fill="url(#halo)"/>'+box(-9,-11,18,25,'#593b29',3)+box(-6,-8,12,18,'#ffcf42')+'<path fill="#543223" d="M-12-10L0-22l12 12Z"/>'+glint(0,1,.56))).join(''))}
    ${bush(-106,6,.94)+bush(103,6,.76)}
  `);
  const chapel=at(841,646,`
    <ellipse rx="149" ry="20" fill="#305d48" opacity=".45"/>
    <path fill="#ceb88e" d="M-111 0v-105h229V0Z"/>
    <path fill="#fff5d8" d="M-111 0v-102L0-168l111 66V0Z"/>
    <path fill="#1f4756" d="M-139-93L0-190l139 97H111L0-163l-111 70Z"/>
    <path d="M-137-100L0-191l137 91" stroke="#518499" stroke-width="8" fill="none"/>
    ${[-79,79].map(x=>at(x,-30,`<path d="M-16 0v-43Q-16-59 0-66Q16-59 16-43V0Z" fill="${s.total>=600?'url(#glass)':'#6692a0'}" stroke="#d3b581" stroke-width="5"/>${tier(600,'<path fill="#b74d43" d="M0-54l12 20L0-16l-12-18Z"/><path d="M0-64V0M-14-35h28" stroke="#fff6d8" stroke-width="3"/>')}`)).join('')}
    <path fill="#eddcb8" d="M-42 0v-186h84V0Z"/>${box(-35,-188,70,188,'#fff9e6')}
    <path fill="#1c485d" d="M-50-179L0-246l50 67Z"/><path fill="#376f7d" d="M-50-179L0-246v67Z"/>
    <path stroke="#734326" stroke-width="8" d="M0-240v-39m-14 14h28"/>
    <path stroke="#ffcf64" stroke-width="4" d="M0-240v-39m-14 14h28"/>
    ${box(-24,-167,48,44,'#32536a',13)}
    ${tier(1500,'<g class="swing"><path d="M-19-132q8-8 7-17a12 12 0 0 1 24 0q-1 9 7 17Z" fill="#ffd15e"/><circle cy="-130" r="4" fill="#d28e32"/></g>')}
    <path d="M-28 0v-53a28 28 0 0 1 56 0V0Z" fill="#994932" stroke="#d3ab76" stroke-width="5"/><path d="M0-79V0" stroke="#693928" stroke-width="3"/>
    ${box(-44,-4,88,9,'#e7ccaa')+box(-52,5,104,7,'#aa9375')}
    ${add(12,at(0,-100,'<circle r="22" fill="#1d5064"/><circle r="17" fill="#fff3c6"/><path d="M0 0L-9-5" stroke="#243c50" stroke-width="4"/><path class="turn" d="M0 0V-15" stroke="#243c50" stroke-width="3"/>'))}
    ${bush(-111,3,.77)+bush(106,6,1)}
  `,.89);
  const beds=many(4,i=>at(i%2?559:350,579+Math.floor(i/2)*98,`
    <path fill="#8a5834" d="M0 0l14-54h66L94 0v13H0Z"/><path fill="#c9935a" d="M0 0l14-54h66L94 0Z"/><path fill="#673f2f" d="M7-6l12-42h55L86-6Z"/>
    ${many(6,j=>at(24+j%3*22,-12-Math.floor(j/3)*23,`<path fill="#73aa40" d="M0 0q-16 0-13-14Q0-14 0-3q-2-15 13-16Q16-4 0 0Z"/>${s.medals.length>i*2?'<circle cy="-4" r="7" fill="'+['#ff7245','#e9bc4f','#bc81c2','#fddd85'][i]+'"/>':''}`))}
  `));
  const country=`<g data-land="country">
    <path d="M0 499H1000V830H0Z" fill="url(#pasture)"/>
    <path fill="#ffe0a2" d="M450 499Q487 548 461 661Q443 706 307 830H729Q475 695 553 598L562 499Z"/>
    <path fill="none" stroke="#ffe0a2" stroke-width="34" d="M507 701Q193 768 185 638M504 706Q832 770 841 645"/>
    ${many(100,i=>at(i*127%1000,510+i*31%312,'<path fill="#d9e77b" opacity=".52" d="M0 0l-4-9 6 6 5-11-1 14Z"/>'))}
    ${tier(3000,at(0,545,fence(19))+at(574,545,fence(18)))}
    ${tier(2200,at(380,511,'<path fill="#9cd7c4" stroke="#fff6da" stroke-width="6" d="M-53 0v-45L0-82l53 37V0Z"/><path stroke="#fffbe4" d="M-52-43H52M-20 0v-43L0-82l20 39V0" stroke-width="5" fill="none"/>'+bush(0,0,.48)))}
    ${add(13,at(626,515,'<path fill="#f7dda6" d="M-31 0l14-106h34L31 0Z"/><path fill="#b44c36" d="M-31-91L0-122l31 31Z"/>'+box(-9,-25,18,25,'#784f35')+at(0,-85,'<g class="turn">'+many(4,i=>`<path transform="rotate(${i*90})" d="M0 0V-65H16L8-27H2V0Z" stroke="#744123" stroke-width="3" fill="#ffefc5"/>`)+'<circle r="9" fill="#aa5233"/></g>')))}
    <g data-site="Country home">${home}</g><g data-site="Church">${chapel}</g>
    ${s.total<100?many(4,i=>at(i%2?559:350,579+Math.floor(i/2)*98,'<path fill="#7f5a3a" d="M0 0l14-54h66L94 0Z"/>'+many(3,j=>box(17,-14-j*15,60,5,'#bd9160',3)) )):tier(100,beds)}
    ${add(11,at(720,723,box(-31,-7,62,9,'#70422b')+many(4,i=>box(-27+i*3,-21-i*13,54-6*i,15,'#ffc743',7))+'<circle cy="-17" r="7" fill="#784415"/>'+many(3,i=>at(i*24-43,-66-i%2*17,'<g class="soar"><circle cy="-5" r="5" fill="#fff"/><ellipse rx="7" ry="4" fill="#ffdb4d" stroke="#453829" stroke-width="3"/></g>',.74))))}
    ${tier(4000,at(500,778,'<path d="M-97 0v-53a97 80 0 0 1 194 0V0" stroke="#775232" stroke-width="14" fill="none"/>'+many(22,i=>at(Math.cos(i*.1496)*97,-53-Math.sin(i*.1496)*80,'<circle r="16" fill="#31704a"/><circle cx="3" cy="-3" r="7" fill="#ffaba0"/>'))))}
    ${tier(5000,many(3,i=>at(6+i*329,736,'<path stroke="#65442f" stroke-width="3" fill="none" d="M0 56V0Q164 70 329 0V56"/>'+many(11,j=>at(15+j*30,35-35*((j-5)/5.5)**2,'<circle class="glow" r="18" fill="url(#halo)"/><circle r="6" fill="#fff6b6"/>')))))}
    ${many(22,i=>bush(i<11?i*31:1000-(i-11)*31,834,.89+(i*17%7)/10))}
    ${many(15,i=>at((i%2?689:4)+i*47%288,794+i*13%35,glint(0,0,.55)))}
  </g>`;
  return `<svg viewBox="0 0 1000 830" role="img" aria-label="Mountain Sunrise with a growing Classic Oak, country home, garden and church. ${n?'Lakeside Retreat · ':''}${trees}${['Butterflies','Birdhouse','Flowers','Fountain','Golden Oak','Northern lights','','Birds','Bridge and bench','Waterfall','Porch lanterns','Garden beehive','Church clock','Windmill'].filter((v,i)=>v&&has(i)).join(', ')}" xmlns="http://www.w3.org/2000/svg">
  <defs>
  <linearGradient id="tile" x2="0" y2="1"><stop stop-color="#ec9050"/><stop offset="1" stop-color="#bd4d34"/></linearGradient>
  <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#f8a842"/><stop offset="1" stop-color="#fff6b5"/></linearGradient>
  <linearGradient id="pasture" x2="0" y2="1"><stop stop-color="#387c58"/><stop offset=".4" stop-color="#a8c85d"/><stop offset="1" stop-color="#4d934c"/></linearGradient>
  <linearGradient id="dawn" x2="0" y2="1"><stop stop-color="#528faf"/><stop offset=".48" stop-color="#f8be98"/><stop offset="1" stop-color="#fff4bc"/></linearGradient>
  <radialGradient id="halo"><stop stop-color="#fff4a6"/><stop offset="1" stop-color="#ffdf97" stop-opacity="0"/></radialGradient>
  <linearGradient id="dusk"><stop stop-color="#224977" stop-opacity="0"/><stop offset="1" stop-color="#152c59"/></linearGradient>
  <linearGradient id="lawn" x2=".12" y2="1"><stop stop-color="#c4d477"/><stop offset=".7" stop-color="#73a65f"/><stop offset="1" stop-color="#387c58"/></linearGradient>
  <linearGradient id="lake" x2="0" y2="1"><stop stop-color="#ffeac0"/><stop offset=".4" stop-color="#8ec8c6"/><stop offset="1" stop-color="#398ea5"/></linearGradient>
  <linearGradient id="ribbon"><stop stop-color="#51ffd6"/><stop offset=".5" stop-color="#b1fcab"/><stop offset="1" stop-color="#bc9dff"/></linearGradient>
  </defs>
  <path fill="url(#dawn)" d="M0 0H1000V310H0Z"/>
  <circle cx="295" cy="132" r="193" fill="url(#halo)"/><circle cx="295" cy="132" r="53" fill="#fff8ca"/>
  <g fill="#fff4de" opacity=".53" class="bp-cloud"><path d="M-80 91Q55 86 71 65T130 63Q165 84 231 88ZM410 113Q490 98 515 84T571 87Q620 96 659 106Z"/></g>
  ${earn(5,'Starlit Evening','<path fill="url(#dusk)" d="M550 0H1000V225H550Z"/>'+many(22,i=>glint(690+i*73%301,12+i*29%103,.24+i%3*.12)))}
  ${add(5,'<g class="aurora"><path d="M395 0H1000V160Q790 6 640 71T395 0Z" fill="url(#dusk)"/>'+many(14,i=>`<path d="M398 ${-45+i*4}Q542 122 700 ${51+i*2}T1020 ${72+i*5}" stroke="url(#ribbon)" stroke-width="7" opacity="${.045+i*.018}" fill="none"/>`)+'</g>')}
  <path fill="#9399a3" d="M0 147L154 103L251 172L425 75L543 176L637 123L911 201L1000 130V295H0Z"/>
  <path fill="#5d8093" d="M0 160L96 93L226 202L369 140L475 207L562 150L609 157L745 80L902 187L1000 115V308H0Z"/>
  <path fill="#395f78" d="M96 93L226 202L180 190L126 163ZM745 80L902 187L784 162L717 191L761 143Z"/>
  ${earn(3,'Winter Wonderland','<path fill="#fff5e4" d="M43 130L96 93L149 138L102 119L90 135L77 117ZM347 118L425 75L489 130L425 103L392 125L399 104ZM650 134L745 80L830 138L753 109L726 139L727 109Z"/>')}
  <path fill="#367776" d="M0 175Q145 168 286 221T623 216Q765 154 1000 202V336H0Z"/>
  ${many(55,i=>pine(i*19,239+Math.sin(i*.38)*11,.13+(i*13%23)/100,'#2b6560'))}
  <path fill="#aac368" d="M0 229Q260 216 490 248T1000 216V500H0Z"/>
  ${earn(2,'Autumn Countryside','<path fill="#dfa456" d="M490 262Q752 190 1000 238V315H490Z"/>'+many(10,i=>`<path d="M${551+i*50} 262l90-34" stroke="#ffda7f" stroke-width="6"/>`))}
  ${earn(1,'Lakeside Retreat','<path fill="url(#lake)" d="M0 236Q206 248 340 237T653 247L540 316L0 363Z"/>'+many(29,i=>`<path d="M${i*67%430} ${249+i*11%66}h${14+i%6*7}" stroke="#fffce4" opacity=".66" stroke-width="3" class="ripples"/>`)+house(315,245,.63)+pine(269,246,.42)+pine(355,244,.32))}
  ${earn(6,'Lighthouse','<path d="M168 243l7-61h18l8 61" fill="#fff5df"/><path d="M170 221h27l-2-16h-23M166 178l18-16 18 16v9h-36Z" fill="#a9482b"/>'+glint(184,184,.85))}
  ${add(9,'<path fill="#50687a" d="M0 157L84 163L121 219L125 271H0Z"/><path fill="#7cd5e1" d="M18 164H79L117 277H0Z"/><ellipse cx="57" cy="276" rx="83" ry="11" fill="#ccf6ef"/>'+many(6,i=>`<path class="water" stroke="#fff" stroke-width="5" stroke-dasharray="14 9" d="M${24+i*9} 165l${i*8-15} 106"/>`))}
  <path fill="url(#lawn)" d="M0 314Q172 356 340 300Q538 239 729 279T1000 247V500H0Z"/>
  <path fill="#ffe0a2" opacity=".84" d="M525 360Q321 397 486 434Q552 454 450 500H562Q620 455 526 426Q366 396 525 360"/>
  ${many(126,i=>`<path d="M${i*137%1000} ${344+i*47%155}l-6-9 8 6 5-11-2 14Z" fill="${i%2?'#d3df78':'#2d7045'}" opacity=".43"/>`)}
  ${earn(7,'Golden Harvest',many(27,i=>`<g transform="translate(${832+i*6} ${463+i*17%29}) rotate(${i%9*4-16})"><path stroke="#f4bd42" stroke-width="3" d="M0 0v-54"/><ellipse cy="-55" rx="5" ry="16" fill="#ffda64"/></g>`))}
  ${earn(1,'Silver Maple',wood('Silver Maple',orchard(57,357,.44,'#9ec0a0','',1)))}
  ${earn(2,'Autumn Maple',wood('Autumn Maple',orchard(944,329,.59,'#cd602e','',1)))}
  ${earn(3,'Evergreen',wood('Evergreen',pine(840,314,1.28)))}
  ${earn(4,'Spring Blossoms',wood('Blossoming Apple Tree',orchard(332,359,.42,'#d88689','#fff4df')))}
  ${earn(5,'Cedar',wood('Cedar',pine(765,323,.91,'#386251')))}
  ${earn(8,'Golden Fruit Tree',wood('Golden Fruit Tree',orchard(696,352,.45,'#56803f','#ffdf41')))}
  <ellipse cx="500" cy="367" rx="${96*scale}" ry="14" fill="#275840" opacity=".34"/>
  ${wood('Classic Oak',orchard(500,368,scale,oak,n===8?'#ffd456':''))}
  ${add(4,wood('Golden Oak',orchard(891,394,.47,'#df9e28','#fff294')+glint(858,286,.8)+glint(920,331,.6)))}
  ${add(8,'<g fill="none" stroke="#804b2e" stroke-width="9"><path d="M83 334Q177 266 265 322M84 310Q177 243 265 298M109 295v25m37-39v24m38-28v24m36-19v24M692 395h100m-92-26h84m-82 6v43m78-43v43"/></g><path d="M691 389h102" stroke="#fac57f" stroke-width="6"/>'+glint(780,363,.83))}
  ${add(1,'<path d="M613 390V301" stroke="#8d562a" stroke-width="8"/><g class="swing"><path fill="#ffc04b" d="M590 319v-36l23-21 23 21v36Z"/><path stroke="#93452c" stroke-width="9" d="M582 288l31-29 31 29" fill="none"/><circle cx="613" cy="294" r="9" fill="#462f21"/></g>')}
  ${add(3,'<g fill="none" stroke="#52bfe4" stroke-width="9"><path id="jets" d="M215 398q-3-108-42-22m42 22q6-108 42-22"/><use href="#jets" stroke="#e8ffff" stroke-dasharray="12 11" stroke-width="5" class="water"/></g><path fill="#567b90" d="M150 384h130q-2 30-54 32l21 22h-64l20-22q-46-2-53-32"/><ellipse cx="215" cy="383" rx="65" ry="9" fill="#96ebfe"/>' )}
  ${add(2,many(54,i=>`<g transform="translate(${i%2?12+i*43%312:688+i*67%302} ${453+i*31%48})"><g class="swing"><path stroke="#33683c" stroke-width="4" d="M0 0v-23"/><path fill="${['#fc866c','#ffcf43','#fdf6ed','#db9ce3'][i%4]}" d="M0-22q-20 1-7-10q6-15 13-2q16 13-6 12"/><circle cy="-29" r="3" fill="#673a29"/></g></g>`))}
  ${add(7,birds)}
  ${s.medals.filter(b=>!b.id.startsWith('lesson-')).map((b,i)=>{
   const [x,y]=[[464,377],[446,385],[432,395],[435,406],[449,415],[477,421],[503,427],[527,432],[546,440],[556,450],[556,462],[544,476],[525,491]][i];
   return `<g data-medal="${b.id}" transform="translate(${x} ${y})"><ellipse rx="10" ry="5" fill="${b.color}" stroke="#fff5ce" stroke-width="2"/></g>`
  }).join('')}
  ${add(0,many(6,i=>`<g transform="translate(${[109,288,367,558,660,884][i]} ${[354,388,236,420,207,378][i]})"><g class="soar" style="animation-delay:-${i}s"><g class="wings" fill="${['#ffac34','#ac83ff','#ff8865'][i%3]}" stroke="#472841" stroke-width="2.6"><path d="M0 0C-27-40-31-2-14 0C-22 18-4 19 0 0C4 19 22 18 14 0C31-2 27-40 0 0Z"/><path d="M0 8V-6l-5-7M0-6l5-7" fill="none"/></g></g></g>`))}
  ${country}
  </svg>`
 }
 return {map,garden}
})();
