document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('proyectos-grid');
  const countEl = document.getElementById('proyectos-count');
  const searchInput = document.getElementById('proyectos-search');
  if (!grid) return;

  let projects = [];
  try {
    const res = await fetch('data/projects.json');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    projects = await res.json();
  } catch (e) {
    console.error('Error loading projects:', e);
    grid.innerHTML = '<p class="empty-msg">No se pudo cargar el catálogo de proyectos. Revisa tu conexión y <button type="button" onclick="location.reload()" style="text-decoration:underline;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:0">pulsa aquí para reintentarlo</button>.</p>';
    if (countEl) countEl.textContent = 'El catálogo no se pudo cargar.';
    return;
  }

  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC_MAP[c]);
  }

  function createCard(p) {
    const isExterno = p.hosting === 'externo' || (p.tags || []).includes('Externo');
    const hostClass = isExterno ? 'tag-hosting-externo' : 'tag-hosting-hestia';
    const tagHtml = (p.tags || []).map((t, idx) => {
      const cls = idx === 0 ? hostClass : '';
      return '<span class="tag ' + cls + '">' + esc(t) + '</span>';
    }).join('');

    const thumbHtml = p.thumb
      ? '<img src="' + esc(p.thumb) + '" alt="Vista previa de ' + esc(p.title) + '" width="640" height="360" loading="lazy" decoding="async" onerror="this.parentElement.classList.add(\'no-thumb\');this.remove();" />'
      : '<span class="proj-fallback-label">' + esc(p.domain) + '</span>';

    return [
      '<article class="proj-card" data-hosting="' + esc(p.hosting) + '" data-template="' + esc(p.template) + '">',
      '  <a href="' + esc(p.url) + '" class="proj-thumb ' + (p.thumb ? '' : 'no-thumb') + '" target="_blank" rel="noopener noreferrer" aria-label="Abrir ' + esc(p.title) + '">',
      '    ' + thumbHtml,
      '    <span class="proj-badge">' + esc(p.category || 'Web') + '</span>',
      '  </a>',
      '  <div class="proj-body">',
      '    <h3 class="proj-title">' + esc(p.title) + '</h3>',
      '    <p class="proj-domain">' + esc(p.domain) + '</p>',
      '    <p class="proj-desc">' + esc(p.description || '') + '</p>',
      '    <div class="proj-tags">' + tagHtml + '</div>',
      '    <a href="' + esc(p.url) + '" class="proj-link" target="_blank" rel="noopener noreferrer">Visitar sitio &rarr;</a>',
      '  </div>',
      '</article>'
    ].join('\n');
  }

  let activeFilter = 'todos';
  let searchQuery = '';

  function matches(p) {
    if (activeFilter === 'hestia' && p.hosting !== 'hestia') return false;
    if (activeFilter === 'externo' && p.hosting !== 'externo') return false;
    if (activeFilter === 'wordpress' && p.template !== 'wordpress') return false;
    if (activeFilter === 'personalizado' && p.template !== 'personalizado') return false;
    if (searchQuery) {
      const hay = [p.title, p.domain, p.category, p.description, ...(p.tags || [])].join(' ').toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    return true;
  }

  function render() {
    const filtered = projects.filter(matches);
    if (countEl) {
      countEl.textContent = 'Mostrando ' + filtered.length + ' de ' + projects.length + ' proyectos';
    }
    if (!filtered.length) {
      grid.innerHTML = '<p class="empty-msg">No hay proyectos que coincidan con el filtro seleccionado.</p>';
      return;
    }
    grid.innerHTML = filtered.map(createCard).join('\n');
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter || 'todos';
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = String(e.target.value || '').trim().toLowerCase();
      render();
    });
  }

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('.nav-link').forEach((a) => {
      a.addEventListener('click', () => nav.classList.remove('open'));
    });
  }

  // Currículum ES / EN — pestaña de idioma
  const cvBtns = document.querySelectorAll('.cv-lang-btn');
  const cvEs = document.getElementById('cv-es');
  const cvEn = document.getElementById('cv-en');
  function showCv(lang) {
    cvBtns.forEach((b) => b.classList.toggle('active', b.dataset.cvLang === lang));
    if (cvEs) cvEs.hidden = lang !== 'es';
    if (cvEn) cvEn.hidden = lang !== 'en';
  }
  cvBtns.forEach((b) => b.addEventListener('click', () => showCv(b.dataset.cvLang || 'es')));
  // Si el navegador está en inglés, mostrar el CV en inglés por defecto
  if ((navigator.language || '').toLowerCase().startsWith('en')) showCv('en');

  // Resaltar la sección activa en el menú
  const sections = ['inicio', 'proyectos', 'servicios', 'curriculum', 'contacto']
    .map((id) => document.getElementById(id)).filter(Boolean);
  const navLinks = document.querySelectorAll('.nav-link');
  const onScroll = () => {
    let current = 'inicio';
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= 120) current = s.id; });
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Sin animación de aparición por scroll: en móvil la sección del
  // catálogo es tan larga que el observador casi nunca llegaba al
  // umbral y la sección quedaba invisible (opacity 0). El contenido
  // debe verse siempre, sin depender de ningún observador.
  render();
});
