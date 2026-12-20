(() => {
  const article = document.querySelector('main>article');
  if (!article) return;
  const lesson = location.pathname.match(/\/blueprint\/(intro|step-[1-7])(?:\/|$)/)?.[1] || 'intro';
  const groups = [];
  let group;
  const titleOf = n => n.textContent.trim();
  function start(label, heading) {
    group = {label, heading, nodes: []};
    groups.push(group);
  }

  // Keep the original topic boundaries and IDs: saved study notes, highlights,
  // bookmarks, reading positions and worksheet answers depend on them.
  start('Start here', null);
  for (const n of Array.from(article.childNodes)) {
    if (n.nodeType === 1 && (/^H[234]$/.test(n.tagName) ||
        (n.tagName === 'P' && /^4\.[678]\s/.test(titleOf(n)) && titleOf(n).length < 110))) {
      start(titleOf(n), n);
    } else group.nodes.push(n);
  }
  const valid = groups.filter(g => g.heading || g.nodes.some(n => n.nodeType === 1 || n.textContent.trim()));
  if (!valid.length) return;

  function el(tag, cls, value) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value != null) node.textContent = value;
    return node;
  }
  function button(cls, text, action) {
    const b = el('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', action);
    return b;
  }
  const shortTitle = title => title.replace(/^\d+\.\d+\s+|^\d+\.\s+/, '');

  const journey = el('section', 'ffb-journey');
  journey.dataset.lesson = lesson;
  journey.id = 'lesson-journey';
  journey.setAttribute('aria-label', 'Lesson map');
  const head = el('div', 'ffb-journey-head');
  const position = el('div', 'ffb-journey-position');
  const positionText = el('span', 'ffb-journey-position-text');
  positionText.setAttribute('role', 'status');
  const track = el('div', 'ffb-journey-track');
  track.setAttribute('aria-hidden', 'true');
  const fill = el('div', 'ffb-journey-fill');
  track.append(fill);
  position.append(positionText, track);
  head.append(position);
  journey.append(head);

  function makeRoute(items) {
    const route = el('div', 'ffb-map-route');
    route.setAttribute('role', 'group');
    route.setAttribute('aria-label', 'Lesson checkpoints');
    const canvas = el('canvas', 'ffb-map-trail');
    canvas.setAttribute('aria-hidden', 'true');
    route.append(canvas);
    const buttons = items.map(({topic, label, major, worksheet}, i) => {
      const b = button('ffb-map-stop', null, () => focusTopic(topic, true));
      b.dataset.topic = String(topic);
      b.setAttribute('aria-controls', 'topic-' + (topic + 1));
      if (major) b.classList.add('ffb-map-major');
      const marker = el('span', 'ffb-map-marker', String(i + 1).padStart(2, '0'));
      marker.setAttribute('aria-hidden', 'true');
      const caption = el('span', 'ffb-map-caption');
      caption.append(el('span', 'ffb-map-label', label));
      if (worksheet) caption.append(el('span', 'ffb-map-count', 'Worksheet'));
      b.append(marker, caption);
      route.append(b);
      return b;
    });

    // Draw a continuous trail between the actual checkpoint positions, so
    // the map naturally reflows on a phone without horizontal scrolling.
    let frame = 0;
    function draw() {
      frame = 0;
      if (!route.isConnected || !route.clientWidth) return;
      const cols = Math.min(items.length, route.clientWidth < 510 ? 2 : 3);
      route.style.gridTemplateColumns = 'repeat(' + cols + ', minmax(0, 1fr))';
      buttons.forEach((b, i) => {
        const row = Math.floor(i / cols);
        const column = i % cols;
        b.style.gridRow = String(row + 1);
        b.style.gridColumn = String((row % 2 ? cols - column : column + 1));
      });
      const rect = route.getBoundingClientRect();
      const w = route.clientWidth, h = route.clientHeight;
      if (!h) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(w * ratio), ch = Math.round(h * ratio);
      if (canvas.width !== cw) canvas.width = cw;
      if (canvas.height !== ch) canvas.height = ch;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const points = buttons.map(b => {
        const r = b.querySelector('.ffb-map-marker').getBoundingClientRect();
        return {x: r.left + r.width / 2 - rect.left, y: r.top + r.height / 2 - rect.top};
      });
      if (!points.length) return;
      const styles = getComputedStyle(route);
      const color = styles.getPropertyValue('--journey-color').trim();
      const wash = styles.getPropertyValue('--journey-wash').trim();
      const trail = styles.getPropertyValue('--journey-trail').trim();
      const compact = w < 510;
      const theme = lesson === 'intro' ? 0 : Number(lesson.slice(-1));

      // Tiny original low-poly landmarks give the map a dimensional landscape.
      // They sit at the edges, behind the accessible HTML checkpoint buttons.
      function polygon(vertices, fill, alpha = 1) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = fill;
        ctx.beginPath();
        vertices.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      function oval(x, y, rx, ry, fill, alpha = 1) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      function landmark(x, y, size, variant) {
        const d = size, depth = d * .20;
        const top = [[x-d*.96,y],[x-d*.56,y-d*.35],[x+d*.44,y-d*.43],
          [x+d*.98,y-d*.04],[x+d*.57,y+d*.34],[x-d*.48,y+d*.35]];
        oval(x+2,y+depth+3,d*1.06,d*.35,'#153447',.12);
        polygon([top[0],top[5],top[4],top[3],[x+d*.98,y-d*.04+depth],
          [x+d*.57,y+d*.34+depth],[x-d*.48,y+d*.35+depth],[x-d*.96,y+depth]],color,.50);
        polygon([top[5],top[4],[x+d*.57,y+d*.34+depth],[x-d*.48,y+d*.35+depth]],color,.32);
        polygon(top,trail,.97);
        polygon([top[0],top[1],top[2],top[3]],wash,.95);
        if (variant === 0) {
          // Faceted hills: light and shadow planes converge at the summit.
          const peak=[x-d*.12,y-d*.82], baseL=[x-d*.73,y+d*.03], baseR=[x+d*.45,y+d*.06], center=[x+d*.02,y+d*.21];
          polygon([baseL,peak,center],wash);
          polygon([peak,baseR,center],color,.67);
          polygon([[x+d*.19,y-d*.02],[x+d*.52,y-d*.58],[x+d*.81,y+d*.07]],color,.43);
          polygon([[x+d*.52,y-d*.58],[x+d*.19,y-d*.02],[x+d*.46,y+d*.16]],trail);
          polygon([peak,[x-d*.26,y-d*.59],[x+d*.03,y-d*.60]],'#ffffff',.80);
        } else if (variant === 1) {
          // Little pine trees, each with two shaded faces.
          for (const [tx, ty, ts] of [[x-d*.30,y+d*.03,d*.74],[x+d*.36,y-d*.09,d*.53]]) {
            polygon([[tx-ts*.075,ty-ts*.25],[tx+ts*.075,ty-ts*.25],[tx+ts*.075,ty+ts*.10],[tx-ts*.075,ty+ts*.10]],color,.72);
            polygon([[tx,ty-ts],[tx-ts*.34,ty-ts*.14],[tx,ty]],color,.68);
            polygon([[tx,ty-ts],[tx+ts*.34,ty-ts*.14],[tx,ty]],color,.94);
            polygon([[tx,ty-ts],[tx-ts*.18,ty-ts*.56],[tx,ty-ts*.47]],wash,.60);
          }
        } else {
          // A small cluster of sculpted stones.
          for (const [rx, ry, rs] of [[x-d*.27,y-d*.03,d*.39],[x+d*.26,y+d*.06,d*.32]]) {
            const p=[[rx-rs,ry],[rx-rs*.48,ry-rs*.67],[rx+rs*.35,ry-rs*.71],[rx+rs,ry-rs*.07],[rx+rs*.44,ry+rs*.32],[rx-rs*.50,ry+rs*.32]];
            polygon(p,trail);
            polygon([p[0],p[1],p[2],p[3],[rx,ry-rs*.14]],wash);
            polygon([[rx,ry-rs*.14],p[3],p[4],p[5]],color,.52);
          }
        }
      }
      const rowCount = Math.ceil(points.length / cols);
      for (let row = 0; row < rowCount - 1; row++) {
        const first = points[row * cols], next = points[(row + 1) * cols];
        if (!first || !next) continue;
        const left = row % 2 === 0;
        const size = compact ? 12 : Math.min(28, w * .035);
        const x = left ? size + 8 : w - size - 8;
        const y = Math.min(h - size, first.y + (next.y - first.y) * .72);
        landmark(x, y, size, (theme + row) % 3);
      }

      // The same winding route is drawn in multiple depth layers: a soft
      // shadow, an extruded side wall, a bevel, then a light/dark centerline.
      function trace() {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          const a = points[i - 1], b = points[i];
          if (Math.floor((i - 1) / cols) === Math.floor(i / cols)) {
            const dx = (b.x - a.x) * .46;
            ctx.bezierCurveTo(a.x + dx, a.y - 13, b.x - dx, b.y + 13, b.x, b.y);
          } else {
            const right = Math.floor((i - 1) / cols) % 2 === 0;
            const edge = right ? Math.min(w - 12, a.x + (w - a.x) * .85) : Math.max(12, a.x * .15);
            ctx.bezierCurveTo(edge, a.y, edge, b.y, b.x, b.y);
          }
        }
      }
      const width = compact ? 15 : 22;
      function layer(tint, strokeWidth, depth = 0, alpha = 1, dash = []) {
        ctx.save();
        ctx.translate(0, depth);
        ctx.strokeStyle = tint;
        ctx.lineWidth = strokeWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.globalAlpha = alpha;
        ctx.setLineDash(dash);
        trace();
        ctx.stroke();
        ctx.restore();
      }
      layer('#142f40', width + 7, 8, .10);
      layer(color, width + 2, 4, .61);
      layer(trail, width + 1, 0);
      layer(wash, width - 5, -1);
      layer('#ffffff', 1.5, -width * .32, .78);
      layer(color, compact ? 1.8 : 2.3, 0, .65, [3, 8]);
      // Illuminate each segment that joins two completed checkpoints.
      ctx.save();ctx.strokeStyle='#eeb223';ctx.lineWidth=compact?5:7;ctx.lineCap='round';
      for(let i=1;i<points.length;i++){
        if(!buttons[i-1].classList.contains('reward-done')||!buttons[i].classList.contains('reward-done'))continue;
        const a=points[i-1],b=points[i];ctx.beginPath();ctx.moveTo(a.x,a.y);
        if(Math.floor((i-1)/cols)===Math.floor(i/cols)){const dx=(b.x-a.x)*.46;ctx.bezierCurveTo(a.x+dx,a.y-13,b.x-dx,b.y+13,b.x,b.y)}
        else{const right=Math.floor((i-1)/cols)%2===0;const edge=right?Math.min(w-12,a.x+(w-a.x)*.85):Math.max(12,a.x*.15);ctx.bezierCurveTo(edge,a.y,edge,b.y,b.x,b.y)}
        ctx.stroke();
      }ctx.restore();
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
    observer?.observe(route);
    window.addEventListener('resize', schedule);
    document.fonts?.ready.then(schedule);
    schedule();
    return {route, buttons, schedule};
  }
  const mainRoute = makeRoute(valid.map((g, i) => ({
    topic: i, label: shortTitle(g.label),
    major: g.heading?.tagName === 'H2' || (g.heading?.tagName === 'P'),
    worksheet: g.nodes.some(n => n.nodeType === 1 &&
      (n.matches('[data-answer]') || n.querySelector('[data-answer]')))
  })));
  article.ffbRedrawJourney=mainRoute.schedule;
  const mapViewport = el('div', 'ffb-map-viewport');
  mapViewport.setAttribute('role', 'region');
  mapViewport.setAttribute('aria-label', 'Scroll through lesson checkpoints');
  mapViewport.append(mainRoute.route);
  journey.append(mapViewport);
  article.before(journey);

  let active = -1, printing = false;
  const panels = [];
  const frag = document.createDocumentFragment();
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  valid.forEach((g, i) => {
    const d = el('details', 'lesson-panel');
    d.id = 'topic-' + (i + 1);
    const summary = el('summary');
    const num = el('span', 'topic-number', String(i + 1).padStart(2, '0'));
    const label = el('span', 'topic-title');
    if (g.heading) {
      label.append(...g.heading.childNodes);
      if (g.heading.tagName === 'H2') d.classList.add('major-topic');
    } else label.textContent = g.label;
    summary.append(num, label);
    const content = el('div', 'topic-content');
    content.append(...g.nodes);
    if (content.querySelector('[data-answer]')) {
      summary.append(el('span', 'worksheet-label', 'Worksheet'));
      d.classList.add('has-worksheet');
    }
    const arrow = el('span', 'topic-chevron');
    arrow.setAttribute('aria-hidden', 'true');
    summary.append(arrow);
    d.append(summary, content);
    d.addEventListener('toggle', () => {
      if (!printing && d.open && active !== i) focusTopic(i, false);
    });
    panels.push(d);
    frag.append(d);
  });
  article.replaceChildren(frag);
  article.classList.add('accordion-ready', 'ffb-journey-reader');

  function updateMap(i) {
    positionText.textContent = 'Topic ' + (i + 1) + ' of ' + valid.length;
    fill.style.width = (100 * (i + 1) / valid.length) + '%';
    mainRoute.buttons.forEach((b, j) => {
      if (i === j) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
    // Keep the active checkpoint in the scrollable map without moving the
    // reading page. The user can return simply by scrolling above the topic.
    requestAnimationFrame(() => {
      if (active !== i) return;
      const b = mainRoute.buttons[i], view = mapViewport.getBoundingClientRect();
      const r = b.getBoundingClientRect();
      if (r.top < view.top || r.bottom > view.bottom) {
        mapViewport.scrollTop += r.top - view.top - 18;
      }
    });
  }

  let jumpId = 0;
  function focusTopic(i, scroll = false) {
    if (!panels[i]) return;
    const id = ++jumpId;
    active = i;
    article.classList.add('ffb-topic-jump');
    panels.forEach((p, j) => {
      p.classList.toggle('is-active', i === j);
      p.open = i === j;
    });
    updateMap(i);
    const heading = panels[i].querySelector('summary');
    void article.offsetHeight;
    if (scroll) {
      heading.focus({preventScroll: true});
      requestAnimationFrame(() => {
        if (id !== jumpId) return;
        heading.scrollIntoView({block: 'start', inline: 'nearest', behavior: reduceMotion() ? 'instant' : 'smooth'});
      });
    }
    requestAnimationFrame(() => {
      if (id === jumpId) article.classList.remove('ffb-topic-jump');
    });
  }
  // Study-tool bookmarks and reading-position restoration use the same
  // synchronous selection path, before applying any saved scroll offset.
  article.ffbSelectTopic = topicId => {
    const i = panels.findIndex(p => p.id === topicId);
    if (i < 0) return false;
    focusTopic(i, false);
    return true;
  };
  const initialId = location.hash.slice(1);
  focusTopic(Math.max(0, panels.findIndex(p => p.id === initialId)), false);

  addEventListener('beforeprint', () => {
    printing = true;
    panels.forEach(p => p.open = true);
  });
  addEventListener('afterprint', () => {
    panels.forEach((p, i) => p.open = i === active);
    printing = false;
  });
})();

