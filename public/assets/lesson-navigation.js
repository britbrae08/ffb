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

  const checkpoints = [];
  const chapterFor = [];
  valid.forEach((g, i) => {
    const major = g.heading?.tagName === 'H2' || g.heading?.tagName === 'P' || /^NEXT:/i.test(g.label);
    const welcome = /^Welcome to Step \d+$/i.test(g.label);
    if (!checkpoints.length || lesson === 'intro' || (major && !welcome)) {
      checkpoints.push({start: i, topics: []});
    }
    const chapter = checkpoints[checkpoints.length - 1];
    chapter.topics.push(i);
    chapterFor[i] = checkpoints.length - 1;
  });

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
  journey.setAttribute('aria-labelledby', 'ffb-journey-title');
  const head = el('div', 'ffb-journey-head');
  const title = el('h2', '', 'Your lesson journey');
  title.id = 'ffb-journey-title';
  const help = el('p', '', 'Choose a checkpoint to explore the lesson.');
  head.append(title, help);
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

  const routes = [];
  function makeRoute(items, small = false) {
    const route = el('div', 'ffb-map-route' + (small ? ' ffb-map-route-small' : ''));
    route.setAttribute('role', 'group');
    route.setAttribute('aria-label', small ? 'Topics in this checkpoint' : 'Lesson checkpoints');
    const canvas = el('canvas', 'ffb-map-trail');
    canvas.setAttribute('aria-hidden', 'true');
    route.append(canvas);
    const buttons = items.map(({topic, label, count}, i) => {
      const b = button('ffb-map-stop', null, () => focusTopic(topic, true));
      b.dataset.topic = String(topic);
      b.setAttribute('aria-controls', 'topic-' + (topic + 1));
      const marker = el('span', 'ffb-map-marker', small ? String(i + 1) : String(i + 1).padStart(2, '0'));
      marker.setAttribute('aria-hidden', 'true');
      const caption = el('span', 'ffb-map-caption');
      caption.append(el('span', 'ffb-map-label', label));
      if (count > 1) caption.append(el('span', 'ffb-map-count', count + ' topics'));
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
      const cols = Math.min(items.length, route.clientWidth < 510 ? 2 : small ? 4 : 3);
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
      ctx.lineWidth = small ? 9 : 12;
      ctx.setLineDash([]);
      ctx.stroke();
      ctx.strokeStyle = styles.getPropertyValue('--journey-color').trim();
      ctx.globalAlpha = .65;
      ctx.lineWidth = small ? 2 : 2.5;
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
    const result = {route, buttons, schedule, dispose() {
      observer?.disconnect();
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    }};
    routes.push(result);
    return result;
  }
  const mainRoute = makeRoute(checkpoints.map(ch => ({
    topic: ch.start, label: shortTitle(valid[ch.start].label), count: ch.topics.length
  })));
  journey.append(mainRoute.route);
  const sub = el('div', 'ffb-journey-sub');
  sub.hidden = true;
  const subTitle = el('h3', 'ffb-journey-sub-title');
  const subMount = el('div', 'ffb-journey-sub-route');
  sub.append(subTitle, subMount);
  journey.append(sub);
  article.before(journey);

  let active = -1, currentChapter = -1, subRoute = null, printing = false;
  const panels = [];
  const frag = document.createDocumentFragment();
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function backToMap() {
    journey.scrollIntoView({block: 'start', behavior: reduceMotion() ? 'instant' : 'smooth'});
    const b = mainRoute.buttons[chapterFor[active]];
    b?.focus({preventScroll: true});
  }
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
    const nav = el('div', 'topic-nav');
    if (i > 0) nav.append(button('', '← Previous topic', () => focusTopic(i - 1, true)));
    nav.append(button('ffb-map-back', 'Journey map', backToMap));
    if (i < valid.length - 1) nav.append(button('continue-topic', 'Continue →', () => focusTopic(i + 1, true)));
    content.append(nav);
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
    const chapterIndex = chapterFor[i];
    positionText.textContent = 'Topic ' + (i + 1) + ' of ' + valid.length;
    fill.style.width = (100 * (i + 1) / valid.length) + '%';
    mainRoute.buttons.forEach((b, j) => {
      if (j === chapterIndex) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
    if (chapterIndex !== currentChapter) {
      if (subRoute) {
        subRoute.dispose();
        routes.splice(routes.indexOf(subRoute), 1);
      }
      subRoute = null;
      currentChapter = chapterIndex;
      const ch = checkpoints[chapterIndex];
      sub.hidden = ch.topics.length <= 1;
      subMount.replaceChildren();
      if (!sub.hidden) {
        subTitle.textContent = shortTitle(valid[ch.start].label) + ' · Topics';
        subRoute = makeRoute(ch.topics.map(topic => ({
          topic, label: shortTitle(valid[topic].label), count: 0
        })), true);
        subMount.append(subRoute.route);
        subRoute.schedule();
      }
    }
    subRoute?.buttons.forEach(b => {
      if (Number(b.dataset.topic) === i) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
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
