// Renders projects and experience from data/*.json (edited via /admin).
// Pages opt in with containers: #project-list, #home-projects, #experience-list, #home-experience.
(function () {
  const bust = () => '?v=' + Date.now();

  function el(tag, attrs, text) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v);
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }

  function kind(category) {
    const c = (category || '').toLowerCase();
    if (c.includes('ui') || c.includes('design')) return 'ui';
    if (c.includes('mobile')) return 'mobile';
    if (c.includes('web')) return 'web';
    if (c.includes('data')) return 'data';
    return 'other';
  }

  function paragraphs(text, cls) {
    return String(text || '').split(/\n\s*\n/).map(t => t.trim()).filter(Boolean)
      .map(t => el('p', cls ? { class: cls } : {}, t));
  }

  function tags(list) {
    const wrap = el('div', { class: 'tags' });
    (list || []).forEach(t => wrap.appendChild(el('span', {}, t)));
    return wrap;
  }

  function safeLink(url) {
    return /^https?:\/\//i.test(url || '') ? url : '';
  }

  function meta(p) {
    const m = el('div', { class: 'project-meta' });
    m.appendChild(el('span', {}, p.year));
    m.appendChild(el('span', { class: 'category ' + kind(p.category) }, p.category));
    return m;
  }

  // project title; clickable when a link is set in admin
  function projectTitle(tag, p) {
    const h = el(tag);
    const url = safeLink(p.link);
    if (url) h.appendChild(el('a', { class: 'project-title-link', href: url, target: '_blank', rel: 'noopener' }, p.title));
    else h.textContent = p.title;
    return h;
  }

  function projectLink(p) {
    const url = safeLink(p.link);
    if (!url) return null;
    return el('a', { class: 'project-link', href: url, target: '_blank', rel: 'noopener' }, 'View project →');
  }

  // projects.html — horizontal list with filters
  function horizontalProject(p) {
    const a = el('article', { class: 'horizontal-project kind-' + kind(p.category), 'data-category': p.category || '' });
    a.appendChild(el('div', { class: 'horizontal-image' }, p.title));
    const body = el('div', { class: 'horizontal-body' });
    body.appendChild(meta(p));
    body.appendChild(projectTitle('h2', p));
    paragraphs(p.description).forEach(x => body.appendChild(x));
    if (p.tags && p.tags.length) body.appendChild(tags(p.tags));
    const link = projectLink(p); if (link) body.appendChild(link);
    a.appendChild(body);
    return a;
  }

  // index.html — project cards
  function projectCard(p) {
    const a = el('article', { class: 'project-card' });
    const body = el('div', { class: 'project-body' });
    body.appendChild(meta(p));
    body.appendChild(projectTitle('h3', p));
    paragraphs(p.description).forEach(x => body.appendChild(x));
    if (p.tags && p.tags.length) body.appendChild(tags(p.tags));
    const link = projectLink(p); if (link) body.appendChild(link);
    a.appendChild(body);
    return a;
  }

  function logo(x) {
    const d = el('div', { class: 'company-logo' }, x.logoText || (x.company || '?').slice(0, 2).toUpperCase());
    if (/^#[0-9a-f]{3,8}$/i.test(x.logoColor || '')) d.style.background = x.logoColor;
    else d.style.background = '#7A766D';
    return d;
  }

  function bulletList(items) {
    const ul = el('ul');
    (items || []).forEach(t => ul.appendChild(el('li', {}, t)));
    return ul;
  }

  // experience.html — alternating rows
  function experienceItem(x, i) {
    const a = el('article', { class: 'experience-item' + (i % 2 ? ' reverse' : '') });
    const left = el('div', { class: 'experience-logo-wrap' });
    left.appendChild(logo(x));
    if (x.location) left.appendChild(el('p', { class: 'mono muted' }, x.location));
    const c = el('div', { class: 'experience-content' });
    c.appendChild(el('p', { class: 'mono muted' }, x.period));
    c.appendChild(el('h2', {}, x.title));
    c.appendChild(el('p', { class: 'company' }, x.subtitle || x.company));
    paragraphs(x.description, 'description').forEach(p => c.appendChild(p));
    if (x.bullets && x.bullets.length) c.appendChild(bulletList(x.bullets));
    a.append(left, c);
    return a;
  }

  // index.html — latest experience
  function latestExperience(x) {
    const wrap = el('div', { class: 'latest-experience' });
    wrap.appendChild(logo(x));
    const c = el('div');
    c.appendChild(el('p', { class: 'mono muted' }, x.period));
    c.appendChild(el('h3', {}, x.title));
    c.appendChild(el('p', { class: 'company' }, x.subtitle || x.company));
    paragraphs(x.description, 'description').forEach(p => c.appendChild(p));
    if (x.bullets && x.bullets.length) c.appendChild(bulletList(x.bullets));
    wrap.appendChild(c);
    return wrap;
  }

  async function load(name) {
    const res = await fetch('data/' + name + '.json' + bust());
    if (!res.ok) throw new Error(res.status);
    return res.json();
  }

  function fail(container, msg) {
    container.innerHTML = '';
    container.appendChild(el('p', { class: 'empty-state' }, msg));
  }

  async function initProjects() {
    const list = document.getElementById('project-list');
    const home = document.getElementById('home-projects');
    if (!list && !home) return;
    let projects;
    try { projects = await load('projects'); }
    catch { if (list) fail(list, 'Could not load projects.'); if (home) fail(home, 'Could not load projects.'); return; }

    if (home) {
      home.innerHTML = '';
      const featured = projects.filter(p => p.featured);
      (featured.length ? featured : projects).slice(0, 4).forEach(p => home.appendChild(projectCard(p)));
    }

    if (list) {
      const filters = document.getElementById('project-filters');
      const render = cat => {
        list.innerHTML = '';
        const shown = cat === 'all' ? projects : projects.filter(p => p.category === cat);
        if (!shown.length) return fail(list, 'No projects found.');
        shown.forEach(p => list.appendChild(horizontalProject(p)));
      };
      if (filters) {
        filters.innerHTML = '';
        const cats = ['all', ...new Set(projects.map(p => p.category).filter(Boolean))];
        cats.forEach((c, i) => {
          const b = el('button', { class: 'filter' + (i === 0 ? ' active' : ''), type: 'button' }, c === 'all' ? 'All' : c);
          b.addEventListener('click', () => {
            filters.querySelectorAll('.filter').forEach(x => x.classList.remove('active'));
            b.classList.add('active');
            render(c);
          });
          filters.appendChild(b);
        });
      }
      render('all');
    }
  }

  async function initExperience() {
    const list = document.getElementById('experience-list');
    const home = document.getElementById('home-experience');
    if (!list && !home) return;
    let items;
    try { items = await load('experience'); }
    catch { if (list) fail(list, 'Could not load experience.'); if (home) fail(home, 'Could not load experience.'); return; }

    if (list) { list.innerHTML = ''; items.forEach((x, i) => list.appendChild(experienceItem(x, i))); }
    if (home) { home.innerHTML = ''; if (items[0]) home.appendChild(latestExperience(items[0])); }
  }

  function formatDate(d) {
    const date = new Date(d + 'T00:00:00');
    return isNaN(date) ? d : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // index.html — latest 3 blog posts as a carousel
  async function initBlog() {
    const box = document.getElementById('home-blog');
    if (!box) return;
    const section = document.getElementById('home-blog-section');
    let posts = [];
    try {
      const res = await fetch('posts/index.json' + bust());
      if (res.ok) posts = await res.json();
    } catch {}
    // posts marked "show on home page" in admin; if none are marked, the latest 3
    posts = posts.filter(p => !p.draft).sort((a, b) => b.date.localeCompare(a.date));
    const featured = posts.filter(p => p.featured);
    posts = (featured.length ? featured : posts).slice(0, 3);
    if (!posts.length) { if (section) section.remove(); return; }

    box.innerHTML = '';
    posts.forEach(p => {
      const a = el('a', { class: 'blog-card', href: 'blog.html?p=' + encodeURIComponent(p.slug) });
      a.appendChild(el('span', { class: 'mono' }, formatDate(p.date)));
      a.appendChild(el('h3', {}, p.title));
      if (p.summary) a.appendChild(el('p', {}, p.summary));
      if (p.tags && p.tags.length) a.appendChild(tags(p.tags.slice(0, 4)));
      a.appendChild(el('span', { class: 'read-more' }, 'Read →'));
      box.appendChild(a);
    });

    // dots for the mobile carousel
    if (posts.length > 1) {
      const dots = el('div', { class: 'carousel-dots' });
      posts.forEach((_, i) => {
        const d = el('button', { type: 'button', 'aria-label': 'Post ' + (i + 1) });
        d.addEventListener('click', () => box.children[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' }));
        dots.appendChild(d);
      });
      box.after(dots);
      const update = () => {
        const w = box.children[0].getBoundingClientRect().width || 1;
        const i = Math.round(box.scrollLeft / w);
        [...dots.children].forEach((d, j) => d.classList.toggle('active', j === i));
      };
      box.addEventListener('scroll', update, { passive: true });
      update();
    }
  }

  // used by the admin panel for live previews
  window.SiteRender = { horizontalProject, projectCard, experienceItem };

  document.addEventListener('DOMContentLoaded', () => { initProjects(); initBlog(); initExperience(); });
})();
