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
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        if (Math.floor((i - 1) / cols) === Math.floor(i / cols)) {
          const dx = (b.x - a.x) * .46;
          ctx.bezierCurveTo(a.x + dx, a.y - 13, b.x - dx, b.y + 13, b.x, b.y);
        } else {
          const right = Math.floor((i - 1) / cols) % 2 === 0;
          const edge = right ? Math.min(w - 8, a.x + (w - a.x) * .85) : Math.max(8, a.x * .15);
          ctx.bezierCurveTo(edge, a.y, edge, b.y, b.x, b.y);
        }
      }
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = styles.getPropertyValue('--journey-trail').trim();
      ctx.lineWidth = 12;
      ctx.setLineDash([]);
      ctx.stroke();
      ctx.strokeStyle = styles.getPropertyValue('--journey-color').trim();
      ctx.globalAlpha = .65;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([3, 8]);
      ctx.stroke();
      ctx.globalAlpha = 1;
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

