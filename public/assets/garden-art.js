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
 const has=n=>g.owned.includes(n)||g.owned.includes(6),n=s.completed,fruit=s.finished[6],style=([0,1,2,3,4,5,99,8][g.trees]<=n||g.trees===6&&has(4))?g.trees:0;
 const c=s.medals.find(x=>x.id===s.skin)?.color||['#528150','#779987','#bc622e','#285b44','#809b55','#366753','#d8a332','#af842c'][style];
 const sc=([0,1,2,3,4,5,99,7][g.scene]<=n||g.scene===6&&has(5))?g.scene:0;
 const scale=.25+Math.min(n,7)*.13;
 let art=s.finished[1]?'<path fill="none" stroke="#ac8551" stroke-width="6" d="M451 351l-61 25l-47 4M423 361l-17 35M450 351l48 19l28 21M484 367l72 2"/>':'';
 if(s.finished[5])art+=house(730,333,1.6);
 if(s.finished[3])art+=pine(82,341,1.3)+pine(165,335,.87);
 if(s.finished[2])art+='<path d="M445 352l8-96 12 96Z" fill="#603a26"/>';
 if(s.finished[4])art+=orchard(238,334,.49,'#729c53','#ffccc6');
 if(has(9))art+='<path d="M0 184h40l25 122H0Z" fill="#9dd7e5"/><path class="water" d="M20 191L32 295" stroke="#fff" stroke-dasharray="16 7" stroke-width="5"/>';
 if(has(8))art+='<path d="M41 312Q138 233 235 312M670 344h125m-109-12h98m-90 12v23m79-23v23" stroke="#b47344" fill="none" stroke-width="11"/>';
 art+=n?(style===3||style===5?pine(450,355,scale*(style===3?2:2.35),c):orchard(450,355,scale,c,style===4?'#ffddea':fruit||style===7?'#ffcc48':'',style)):'<ellipse cx="450" cy="350" rx="21" ry="11" fill="#deb76f"/>';
 if(has(0)||n===8)art+=many(4,i=>'<g class="flutter" fill="#ffd359"><path transform="translate('+(181+i*120)+' '+(169+i%3*33)+')" d="M0 0Q-28-31-12 2T0 0Q25-28 14 1T0 0"/></g>');
 if(has(1))art+='<path d="M619 363V239" stroke="#8d562a" stroke-width="8"/><path fill="#ffc04b" d="M589 270v-45l30-24 30 24v45Z"/><circle cx="619" cy="240" r="11" fill="#462f21"/>';
 if(has(2)||n===8)art+=many(55,i=>'<circle cx="'+(i*181%900)+'" cy="'+(370+i*13%46)+'" r="6" fill="'+['#fda287','#ffdd77','#fff'][i%3]+'"/>');
 if(has(3))art+='<path d="M225 366q0-150-50-51m50 51q0-150 50-51" stroke="#93e6fc" stroke-width="7" fill="none"/><path fill="#b7d2e0" d="M152 350h145l-22 32H171Z"/>';
 if(fruit||has(7))art+=birds;
 art+=g.missions.map(i=>'<g transform="translate('+(46+i*97)+' 378)"><path d="M0 0V-24" stroke="#c8e7af" stroke-width="4"/><circle cy="-24" r="10" fill="#ffcb56"/><circle cy="-24" r="4" fill="#b65521"/></g>').join('');
 return base('Stewardship garden, '+n+' of 8 sections complete',n,sc,art,false)
 }
 return {map,garden}
})();
