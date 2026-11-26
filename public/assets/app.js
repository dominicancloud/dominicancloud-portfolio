document.addEventListener('DOMContentLoaded', () => {
  const projects = [
    { id: '1', title: 'Inicio', url: 'https://www.dominicancloud.com/', domain: 'dominicancloud.com', template: 'wordpress', tags: ['Hestia', 'WordPress'] },
    { id: '2', title: 'Proyectos', url: '#proyectos', domain: 'internal', template: 'hestia', tags: ['Hestia', 'WordPress'] },
    { id: '3', title: 'Servicios', url: '#servicios', domain: 'internal', template: 'hestia', tags: ['Hestia', 'WordPress'] },
    { id: '4', title: 'Clientes', url: '#clientes', domain: 'internal', template: 'hestia', tags: ['Hestia', 'WordPress'] },
    { id: '5', title: 'Contacto', url: '#contacto', domain: 'internal', template: 'hestia', tags: ['Hestia', 'WordPress'] }
  ];

  const grid = document.getElementById('proyectos-grid');
  if (!grid) return;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function createCard(p) {
    const tagClass = p.tags.includes('Externo') ? 'tag-hosting-externo' : 'tag-hosting-hestia';
    const tagHtml = p.tags.map((t) => '<span class="tag ' + tagClass + '">' + esc(t) + '</span>').join('');
    const thumbBg = p.template === 'wordpress' ? 'linear-gradient(135deg, #232F3E, #1A2634)' : 'linear-gradient(135deg, #1e293b, #0f172a)';
    return [
      '<article class="proj-card">',
      '  <div class="proj-thumb" style="background: ' + thumbBg + ';"><span class="proj-icon">&#127760;</span></div>',
      '  <div class="proj-body">',
      '    <h3 class="proj-title">' + esc(p.title) + '</h3>',
      '    <p class="proj-domain">' + esc(p.domain) + '</p>',
      '    <p class="proj-desc">' + esc(p.tags.join(', ')) + '</p>',
      '    <a href="' + esc(p.url) + '" class="proj-link" target="_blank" rel="noopener">Ver sitio &rarr;</a>',
      '  </div>',
      '  <div class="proj-tags">' + tagHtml + '</div>',
      '</article>'
    ].join('');
  }

  grid.innerHTML = projects.map(createCard).join('');

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      grid.querySelectorAll('.proj-card').forEach((card) => {
        const firstTag = card.querySelector('.tag');
        const isHestia = firstTag && firstTag.classList.contains('tag-hosting-hestia');
        const isExterno = firstTag && firstTag.classList.contains('tag-hosting-externo');
        let show = true;
        if (filter === 'hestia') show = isHestia;
        else if (filter === 'externo') show = isExterno;
        else if (filter === 'personalizado') show = !isHestia && !isExterno;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
});
