document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('proyectos-grid');
  if (!grid) return;

  // Load projects from JSON
  let projects = [];
  try {
    const res = await fetch('data/projects.json');
    projects = await res.json();
  } catch (e) {
    console.error('Error loading projects:', e);
    // Fallback projects
    projects = [
      { id: '1', title: 'Dominican Cloud', url: 'https://www.dominicancloud.com/', domain: 'dominicancloud.com', template: 'wordpress', tags: ['Hestia', 'WordPress'] }
    ];
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({'&':'&','<':'<','>':'>','"':'"',"'":'''}[c]));
  }

  function createCard(p) {
    const tagClass = p.tags.includes('Externo') ? 'tag-hosting-externo' : 'tag-hosting-hestia';
    const tagHtml = p.tags.map((t) => '<span class="tag ' + tagClass + '">' + esc(t) + '</span>').join('');
    const thumbBg = p.template === 'wordpress' ? 'linear-gradient(135deg, #232F3E, #1A2634)' : 'linear-gradient(135deg, #1e293b, #0f172a)';
    return [
      '<article class="proj-card" data-tags="' + esc(p.tags.join(',')) + '">',
      '  <div class="proj-thumb" style="background: ' + thumbBg + ';"><span class="proj-icon">&#127760;</span></div>',
      '  <div class="proj-body">',
      '    <h3 class="proj-title">' + esc(p.title) + '</h3>',
      '    <p class="proj-domain">' + esc(p.domain) + '</p>',
      '    <p class="proj-desc">' + esc(p.description || p.tags.join(', ')) + '</p>',
      '    <a href="' + esc(p.url) + '" class="proj-link" target="_blank" rel="noopener">Ver sitio &rarr;</a>',
      '  </div>',
      '  <div class="proj-tags">' + tagHtml + '</div>',
      '</article>'
    ].join('');
  }

  function renderProjects() {
    grid.innerHTML = projects.map(createCard).join('');
    setupFilters();
  }

  function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        grid.querySelectorAll('.proj-card').forEach((card) => {
          const tags = card.dataset.tags ? card.dataset.tags.split(',') : [];
          const isHestia = tags.includes('Hestia');
          const isExterno = tags.includes('Externo');
          const isWordPress = tags.includes('WordPress');
          const isPersonalizado = !isHestia && !isExterno;
          let show = true;
          if (filter === 'hestia') show = isHestia;
          else if (filter === 'externo') show = isExterno;
          else if (filter === 'wordpress') show = isWordPress;
          else if (filter === 'personalizado') show = isPersonalizado;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  renderProjects();
});