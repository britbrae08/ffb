(() => {
  const root = document.getElementById('my-study');
  if (!root) return;
  let rows = [], position = null, client = null, user = null, epoch = 0, request = 0;
  const list = root.querySelector('[data-study-list]'), search = root.querySelector('input'),
    filter = root.querySelector('select'), message = root.querySelector('[data-study-message]'),
    resume = root.querySelector('a[data-study-resume]'), exp = root.querySelector('[data-study-export]');
  const currentSection = location.pathname.match(/\/blueprint\/(intro|step-[1-7])(?:\/|$)/)?.[1];
  const names = {intro:'Introduction','step-1':'Take Control of Your Money','step-2':'Break Free From Debt','step-3':'Build Your Financial Safety Net','step-4':'Create the Future You’ve Always Wanted','step-5':'Protect Your Family and Your Assets','step-6':'Live Generously and Give With Purpose','step-7':'Putting Your Financial Freedom Plan Into Action'};
  const colors = {yellow:'#ffea78',green:'#b9edb3',pink:'#ffc4dc',blue:'#b6e0ff'};
  function filtered() {
    const q = search.value.trim().toLowerCase();
    return rows.filter(r => (filter.value === 'all' || r.kind === filter.value) &&
      [r.quote, r.note, names[r.section_id], r.color].join(' ').toLowerCase().includes(q));
  }
  function render() {
    list.replaceChildren();
    for (const r of filtered()) {
      const entry = document.createElement('div');
      entry.className = 'study-entry';
      const a = document.createElement('a');
      a.href = '/blueprint/' + r.section_id + '/?study=' + encodeURIComponent(r.id);
      a.textContent = names[r.section_id] + ' · ' + r.kind;
      entry.append(a);
      const quote = document.createElement('p');
      quote.textContent = r.quote;
      if (r.kind === 'highlight') quote.style.background = colors[r.color] || colors.yellow;
      entry.append(quote);
      if (r.note) {
        const n = document.createElement('p');
        n.textContent = r.note;
        entry.append(n);
      }
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = 'Remove';
      b.onclick = async () => {
        if (!user || !confirm('Remove this saved study item?')) return;
        const generation = epoch;
        ++request; // Invalidate any in-flight collection read.
        b.disabled = true;
        try {
          const {error} = await client.from('ffb_study_items').delete().eq('user_id', user.id).eq('id', r.id);
          if (error) throw error;
          if (generation !== epoch) return;
          rows = rows.filter(x => x.id !== r.id);
          message.textContent = rows.length + ' saved study items';
          window.dispatchEvent(new CustomEvent('ffb-study-deleted', {detail:{id:r.id}}));
          render();
        } catch {
          if (generation === epoch) {
            message.textContent = 'Could not remove item. Try again.';
            b.disabled = false;
          }
        }
      };
      entry.append(b);
      list.append(entry);
    }
    if (!list.children.length) list.textContent = user ? 'No matching saved study items.' : 'Sign in to view your saved study items.';
    exp.disabled = !user || !rows.length;
  }
  search.oninput = render;
  filter.onchange = render;
  exp.onclick = () => {
    if (!user) return;
    const content = filtered().map(r => [names[r.section_id]+' — '+r.kind+(r.kind==='highlight'?' ('+r.color+')':''),r.quote,r.note,'https://theffb.com/blueprint/'+r.section_id+'/?study='+r.id].filter(Boolean).join('\n')).join('\n\n---\n\n');
    const url = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'FFB-study-notes.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  async function refresh() {
    const generation = epoch, id = user?.id, load = ++request;
    if (!id || !client) return;
    message.textContent = 'Loading your study collection…';
    try {
      const [a,b] = await Promise.all([
        client.from('ffb_study_items').select('*').eq('user_id', id).order('updated_at',{ascending:false}).limit(1000),
        client.from('ffb_reading_position').select('*').eq('user_id', id).maybeSingle()
      ]);
      if (generation !== epoch || load !== request) return;
      if (a.error || b.error) throw Error();
      rows = a.data || [];
      position = b.data;
      message.textContent = rows.length + ' saved study items';
      // Lessons already have a local Resume reading control in the footer.
      resume.hidden = !position || !names[position.section_id] || position.section_id === currentSection;
      if (!resume.hidden) {
        resume.href = '/blueprint/' + position.section_id + '/?resume=1';
        resume.textContent = 'Resume reading: ' + names[position.section_id];
      }
      render();
    } catch {
      if (generation === epoch && load === request) message.textContent = 'Study tools are not connected yet. Your workbook progress is unaffected.';
    }
  }
  function session(e) {
    ++epoch;
    ++request;
    client = e.detail.client;
    user = e.detail.user;
    rows = [];
    position = null;
    resume.hidden = true;
    render();
    if (!user) {
      message.textContent = 'Sign in to keep your highlights, notes and bookmarks together.';
      return;
    }
    if (root.open) void refresh();
    else message.textContent = 'Open Notes to view your saved study items.';
  }
  // The exact same Notes panel and collection are accessible from the
  // dashboard and every lesson, using the existing authenticated client.
  window.addEventListener('ffb-dashboard-study', session);
  window.addEventListener('ffb-study-session', session);
  window.addEventListener('ffb-study-changed', () => { if (root.open) void refresh(); });
  root.addEventListener('toggle', () => { if (root.open) void refresh(); });
  function revealHash() {
    if (location.hash === '#my-study') root.open = true;
  }
  window.addEventListener('hashchange', revealHash);
  document.addEventListener('click', e => {
    if (e.target.closest('a[href="#my-study"]')) root.open = true;
  });
  revealHash();
})();
