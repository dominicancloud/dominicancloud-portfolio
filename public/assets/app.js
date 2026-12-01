document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('proyectos-grid');
  const countEl = document.getElementById('proyectos-count');
  const searchInput = document.getElementById('proyectos-search');
  if (!grid) return;

  /* ============ Idioma ES / EN del sitio completo ============ */
  const I18N = {
    es: {
      'meta.title': 'Portafolio | Dominican Cloud — Diseño y Desarrollo Web',
      'brand.sub': 'Diseño · Web · IA', 'logo.caption': 'Web · SEO · Inteligencia Artificial',
      'trust.seo': 'SEO técnico', 'trust.agents': 'Agentes de IA',
      'nav.home': 'Inicio', 'nav.projects': 'Proyectos', 'nav.services': 'Servicios', 'nav.machinery': 'Maquinaria', 'nav.resume': 'Currículum', 'nav.contact': 'Contacto',
      'hero.eyebrow': 'Bolívar Quiñones · Fundador de Dominican Cloud',
      'hero.title': 'Tu negocio merece una <span class="grad">web que vende.</span>',
      'hero.sub': 'Somos Dominican Cloud. Diseñamos, desarrollamos y administramos sitios web profesionales para clientes en República Dominicana, Estados Unidos y el mundo. Este es nuestro catálogo público de trabajos reales en producción.',
      'hero.stat1': 'Sitios en catálogo', 'hero.stat2': 'Sitios construidos', 'hero.stat3': 'Años de experiencia',
      'hero.cta1': 'Ver catálogo →', 'hero.cta2': 'Mi maquinaria de trabajo', 'hero.cta3': 'Ver currículum',
      'hero.note': '+400% tráfico orgánico promedio con SEO técnico · +150% conversiones con automatización e IA',
      'hero.badge': '● En producción · VPS propio Hestia',
      'projects.eyebrow': 'Trabajos reales', 'projects.title': 'Catálogo de proyectos',
      'projects.sub': 'Sitios web activos construidos y gestionados para clientes reales: tanto en nuestra infraestructura Hestia (VPS propio) como en cuentas delegadas por clientes en Hostinger y plataformas externas.',
      'projects.f_all': 'Todos (23)', 'projects.f_hestia': 'Hestia VPS (21)', 'projects.f_ext': 'Hostinger / Externo (2)', 'projects.f_custom': 'Personalizado / Web App',
      'projects.search': 'Buscar por nombre, dominio o industria...',
      'services.eyebrow': 'Lo que hacemos', 'services.title': 'Capacidades técnicas',
      'services.sub': 'Más allá del diseño visual: infraestructura, velocidad, SEO y operación continua.',
      'services.s1t': 'Diseño y Desarrollo WordPress', 'services.s1d': 'Sitios corporativos, periódicos digitales, tiendas WooCommerce y páginas de servicios optimizadas para conversión.',
      'services.s2t': 'Aplicaciones Web a Medida', 'services.s2d': 'Desarrollo full-stack, paneles operativos, automatizaciones con IA y despliegue en contenedores seguros.',
      'services.s3t': 'Hosting Administrado & Migraciones', 'services.s3d': 'Administración de servidores VPS con Hestia CP, SSL automático, copias de seguridad y migraciones sin tiempo de caída desde Hostinger u otros proveedores.',
      'services.s4t': 'SEO y Marketing Digital', 'services.s4d': 'SEO técnico, on-page, off-page y local, GA4, Search Console, Schema, Core Web Vitals, Google Ads y Meta Ads.',
      'services.s5t': 'IA, Automatización y Vibe Coding', 'services.s5d': 'Agentes de IA, chatbots, RAG, tareas programadas, monitoreo y servicios que se reparan solos en VPS propio.',
      'services.s6t': 'Tiendas y Pagos en Línea', 'services.s6d': 'WooCommerce, Shopify, Stripe, PayPal y Authorize.net, con correo, seguridad y rendimiento incluidos.',
      'mq.eyebrow': 'Mi maquinaria de trabajo', 'mq.title': 'No es un freelancer con una laptop. Es una fábrica digital completa.',
      'mq.sub': 'Detrás de cada sitio que entrego hay un ecosistema ordenado: dirección humana, un equipo de agentes de inteligencia artificial con nombre propio, una pasarela de IA propia y un servidor VPS propio que trabaja 24/7. Así se ve, capa por capa.',
      'mq.flow1t': 'Tu idea', 'mq.flow1d': 'Nos cuentas qué necesitas y para cuándo.',
      'mq.flow2t': 'Dirección', 'mq.flow2d': 'Bolívar diseña la solución y reparte el trabajo.',
      'mq.flow3t': 'Agentes IA', 'mq.flow3d': 'El equipo de agentes construye, revisa y prueba.',
      'mq.flow4t': 'Infraestructura', 'mq.flow4d': 'Todo se publica en el VPS propio, con SSL y respaldo, o donde el cliente lo disponga.',
      'mq.flow5t': 'Operación 24/7', 'mq.flow5d': 'Monitoreo continuo y servicios que se reparan solos.',
      'resume.eyebrow': 'Conoce a quien hace el trabajo', 'resume.title': 'Currículum — Bolívar Quiñones',
      'resume.sub': 'Desarrollador Web Senior · Webmaster · Desarrollador con Inteligencia Artificial. Nueva York, NY, EE. UU. · Residente Permanente de EE. UU. desde 2021.',
      'resume.dl_es': 'Descargar PDF en español', 'resume.dl_en': 'Download PDF in English',
      'contact.title': '¿Listo para tu próximo proyecto?', 'contact.sub': 'Hablemos sobre tu sitio web, migración o aplicación a medida.',
      'contact.visit': 'Visitar DominicanCloud.com',
      'contact.whatsapp': 'WhatsApp +1 (814) 300-8042',
      'footer.copy': '&copy; 2026 Dominican Cloud. Portafolio público de trabajos realizados para clientes.'
    },
    en: {
      'meta.title': 'Portfolio | Dominican Cloud — Web Design and Development',
      'brand.sub': 'Design · Web · AI', 'logo.caption': 'Web · SEO · Artificial Intelligence',
      'trust.seo': 'Technical SEO', 'trust.agents': 'AI Agents',
      'nav.home': 'Home', 'nav.projects': 'Projects', 'nav.services': 'Services', 'nav.machinery': 'Machinery', 'nav.resume': 'Resume', 'nav.contact': 'Contact',
      'hero.eyebrow': 'Bolívar Quiñones · Founder of Dominican Cloud',
      'hero.title': 'Your business deserves a <span class="grad">website that sells.</span>',
      'hero.sub': 'We are Dominican Cloud. We design, develop, and manage professional websites for clients in the Dominican Republic, the United States, and the world. This is our public catalog of real work in production.',
      'hero.stat1': 'Sites in catalog', 'hero.stat2': 'Sites built', 'hero.stat3': 'Years of experience',
      'hero.cta1': 'View catalog →', 'hero.cta2': 'My work machinery', 'hero.cta3': 'View resume',
      'hero.note': '+400% average organic traffic with technical SEO · +150% conversions with automation and AI',
      'hero.badge': '● In production · Our own Hestia VPS',
      'projects.eyebrow': 'Real work', 'projects.title': 'Project catalog',
      'projects.sub': 'Active websites built and managed for real clients: on our own Hestia infrastructure (our own VPS) and on client-delegated Hostinger accounts and external platforms.',
      'projects.f_all': 'All (23)', 'projects.f_hestia': 'Hestia VPS (21)', 'projects.f_ext': 'Hostinger / External (2)', 'projects.f_custom': 'Custom / Web App',
      'projects.search': 'Search by name, domain, or industry...',
      'services.eyebrow': 'What we do', 'services.title': 'Technical capabilities',
      'services.sub': 'Beyond visual design: infrastructure, speed, SEO, and continuous operation.',
      'services.s1t': 'WordPress Design and Development', 'services.s1d': 'Corporate sites, digital newspapers, WooCommerce stores, and service pages optimized for conversion.',
      'services.s2t': 'Custom Web Applications', 'services.s2d': 'Full-stack development, operations dashboards, AI automations, and deployment in secure containers.',
      'services.s3t': 'Managed Hosting & Migrations', 'services.s3d': 'VPS administration with Hestia CP, automatic SSL, backups, and zero-downtime migrations from Hostinger and other providers.',
      'services.s4t': 'SEO and Digital Marketing', 'services.s4d': 'Technical, on-page, off-page, and local SEO, GA4, Search Console, Schema, Core Web Vitals, Google Ads, and Meta Ads.',
      'services.s5t': 'AI, Automation, and Vibe Coding', 'services.s5d': 'AI agents, chatbots, RAG, scheduled jobs, monitoring, and self-healing services on our own VPS.',
      'services.s6t': 'Stores and Online Payments', 'services.s6d': 'WooCommerce, Shopify, Stripe, PayPal, and Authorize.net, with email, security, and performance included.',
      'mq.eyebrow': 'My work machinery', 'mq.title': 'Not a freelancer with a laptop. A complete digital factory.',
      'mq.sub': 'Behind every site I deliver there is an orderly ecosystem: human direction, an AI agent team with its own names, our own AI gateway, and our own VPS server working 24/7. Here it is, layer by layer.',
      'mq.flow1t': 'Your idea', 'mq.flow1d': 'You tell us what you need and by when.',
      'mq.flow2t': 'Direction', 'mq.flow2d': 'Bolívar designs the solution and assigns the work.',
      'mq.flow3t': 'AI agents', 'mq.flow3d': 'The agent team builds, reviews, and tests.',
      'mq.flow4t': 'Infrastructure', 'mq.flow4d': 'Everything is published on our own VPS, with SSL and backups, or wherever the client prefers.',
      'mq.flow5t': 'Operation 24/7', 'mq.flow5d': 'Continuous monitoring and self-healing services.',
      'resume.eyebrow': 'Meet the person doing the work', 'resume.title': 'Resume — Bolívar Quiñones',
      'resume.sub': 'Senior Web Developer · Webmaster · AI-Assisted Developer. New York, NY, USA · U.S. Permanent Resident since 2021.',
      'resume.dl_es': 'Download Spanish PDF', 'resume.dl_en': 'Download PDF in English',
      'contact.title': 'Ready for your next project?', 'contact.sub': 'Let’s talk about your website, migration, or custom application.',
      'contact.visit': 'Visit DominicanCloud.com',
      'contact.whatsapp': 'WhatsApp +1 (814) 300-8042',
      'footer.copy': '&copy; 2026 Dominican Cloud. Public portfolio of work done for clients.'
    }
  };
  /* Traducción de cada proyecto del catálogo (categoría y descripción). */
  const PROJECT_EN = {
    '1': { category: 'Media & News', description: 'High-traffic digital newspaper with automated publishing and SEO optimization.' },
    '2': { category: 'Tourism & Travel', description: 'Travel agency in New York operating since 1979.' },
    '3': { category: 'Finance & Insurance', description: 'Corporate portal for insurance, business, and taxes in NYC.' },
    '4': { category: 'Finance & Insurance', description: 'Accounting services, tax preparation, and business consulting.' },
    '5': { category: 'Personal Brand', description: 'Professional personal-brand site for tax and business consulting.' },
    '6': { category: 'Gastronomy', description: 'Digital presence and catalog for a café and restaurant.' },
    '7': { category: 'E-Commerce', description: 'Online store for handcrafted Brazilian jewelry.' },
    '8': { category: 'Organization', description: 'Ministry and events portal migrated with zero downtime from Hostinger to Hestia.' },
    '9': { category: 'Services', description: 'Corporate site for private security and surveillance services.' },
    '10': { category: 'Health & Beauty', description: 'Aesthetics website, body treatments, and appointment booking.' },
    '11': { category: 'Health & Beauty', description: 'Beauty salon and spa with a treatment catalog.' },
    '12': { category: 'Events', description: 'Event and special-occasion planning and decoration.' },
    '13': { category: 'Real Estate', description: 'Rent-default guarantee platform and protection for landlords.' },
    '14': { category: 'Health & Wellness', description: 'Catalog of natural DXN wellness products.' },
    '15': { category: 'Legal & Corporate', description: 'Law firm and corporate legal consulting.' },
    '16': { category: 'Tourism & Travel', description: 'Destinations, travel agents, and guided tourism experiences.' },
    '17': { category: 'Tourism & Travel', description: 'Excursions and tourism experiences in the Dominican Republic.' },
    '18': { category: 'Marketing', description: 'Marketing agency, promotions, and multimedia production.' },
    '19': { category: 'Automotive', description: 'High-end automotive customization, art, and design.' },
    '20': { category: 'Personal Brand', description: 'Personal website and professional journey of Bolívar Quiñones.' },
    '21': { category: 'Technology & Cloud', description: 'Main platform for managed hosting, web development, and AI.' },
    '22': { category: 'Media & News', description: 'Digital newspaper managed and optimized on client-delegated Hostinger.' },
    '23': { category: 'E-Commerce', description: 'Online intimate-fashion and shapewear store managed for an external client.' }
  };
  let currentLang = 'es';
  try {
    const saved = localStorage.getItem('dc-lang');
    if (saved === 'es' || saved === 'en') currentLang = saved;
    else if ((navigator.language || '').toLowerCase().startsWith('en')) currentLang = 'en';
  } catch (e) { /* sin almacenamiento: se queda en español */ }

  let projects = [];
  try {
    const res = await fetch('data/projects.json');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    projects = await res.json();
  } catch (e) {
    console.error('Error loading projects:', e);
    grid.innerHTML = currentLang === 'en'
      ? '<p class="empty-msg">The project catalog could not be loaded. Check your connection and <button type="button" onclick="location.reload()" style="text-decoration:underline;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:0">click here to retry</button>.</p>'
      : '<p class="empty-msg">No se pudo cargar el catálogo de proyectos. Revisa tu conexión y <button type="button" onclick="location.reload()" style="text-decoration:underline;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:0">pulsa aquí para reintentarlo</button>.</p>';
    if (countEl) countEl.textContent = currentLang === 'en' ? 'The catalog could not be loaded.' : 'El catálogo no se pudo cargar.';
    return;
  }

  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC_MAP[c]);
  }

  function localizedProject(p) {
    const en = PROJECT_EN[String(p.id)];
    if (currentLang === 'en' && en) return { category: en.category, description: en.description };
    return { category: p.category || 'Web', description: p.description || '' };
  }

  function createCard(p) {
    const isExterno = p.hosting === 'externo' || (p.tags || []).includes('Externo');
    const hostClass = isExterno ? 'tag-hosting-externo' : 'tag-hosting-hestia';
    const tagHtml = (p.tags || []).map((t, idx) => {
      const cls = idx === 0 ? hostClass : '';
      return '<span class="tag ' + cls + '">' + esc(t) + '</span>';
    }).join('');
    const lp = localizedProject(p);
    const altText = currentLang === 'en' ? 'Preview of ' : 'Vista previa de ';
    const openLabel = currentLang === 'en' ? 'Open ' : 'Abrir ';
    const visitLabel = currentLang === 'en' ? 'Visit site &rarr;' : 'Visitar sitio &rarr;';

    const thumbHtml = p.thumb
      ? '<img src="' + esc(p.thumb) + '" alt="' + esc(altText + p.title) + '" width="640" height="360" loading="lazy" decoding="async" onerror="this.parentElement.classList.add(\'no-thumb\');this.remove();" />'
      : '<span class="proj-fallback-label">' + esc(p.domain) + '</span>';

    return [
      '<article class="proj-card" data-hosting="' + esc(p.hosting) + '" data-template="' + esc(p.template) + '">',
      '  <a href="' + esc(p.url) + '" class="proj-thumb ' + (p.thumb ? '' : 'no-thumb') + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(openLabel + p.title) + '">',
      '    ' + thumbHtml,
      '    <span class="proj-badge">' + esc(lp.category) + '</span>',
      '  </a>',
      '  <div class="proj-body">',
      '    <h3 class="proj-title">' + esc(p.title) + '</h3>',
      '    <p class="proj-domain">' + esc(p.domain) + '</p>',
      '    <p class="proj-desc">' + esc(lp.description) + '</p>',
      '    <div class="proj-tags">' + tagHtml + '</div>',
      '    <a href="' + esc(p.url) + '" class="proj-link" target="_blank" rel="noopener noreferrer">' + visitLabel + '</a>',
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
      const en = PROJECT_EN[String(p.id)] || {};
      const hay = [p.title, p.domain, p.category, p.description, en.category, en.description, ...(p.tags || [])].join(' ').toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    return true;
  }

  function render() {
    const filtered = projects.filter(matches);
    if (countEl) {
      countEl.textContent = currentLang === 'en'
        ? 'Showing ' + filtered.length + ' of ' + projects.length + ' projects'
        : 'Mostrando ' + filtered.length + ' de ' + projects.length + ' proyectos';
    }
    if (!filtered.length) {
      grid.innerHTML = currentLang === 'en'
        ? '<p class="empty-msg">No projects match the selected filter.</p>'
        : '<p class="empty-msg">No hay proyectos que coincidan con el filtro seleccionado.</p>';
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

  // Selector de idioma ES / EN — un solo control para todo el sitio:
  // textos, catálogo, currículum y sección Maquinaria. Se recuerda la
  // elección del visitante; si no hay elección guardada, el idioma del
  // navegador decide (inglés → EN, lo demás → ES).
  const cvEs = document.getElementById('cv-es');
  const cvEn = document.getElementById('cv-en');
  const mqEs = document.getElementById('mq-es');
  const mqEn = document.getElementById('mq-en');
  function setLanguage(lang) {
    currentLang = (lang === 'en') ? 'en' : 'es';
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    if (dict['meta.title']) document.title = dict['meta.title'];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const key = el.getAttribute('data-i18n-ph');
      if (dict[key] != null) el.setAttribute('placeholder', dict[key]);
    });
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === currentLang));
    document.querySelectorAll('.lang-switch').forEach((sw) => sw.classList.toggle('lang-en', currentLang === 'en'));
    // El botón de WhatsApp abre el chat con un mensaje ya escrito, en el idioma del sitio.
    const wa = document.querySelector('.btn-whatsapp');
    if (wa) {
      const msg = currentLang === 'en'
        ? 'Hi Bolívar, I saw your portfolio and want to talk about my project.'
        : 'Hola Bolívar, vi tu portafolio y quiero hablar de mi proyecto.';
      wa.href = 'https://wa.me/18143008042?text=' + encodeURIComponent(msg);
    }
    document.querySelectorAll('.cv-lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.cvLang === currentLang));
    if (cvEs) cvEs.hidden = currentLang !== 'es';
    if (cvEn) cvEn.hidden = currentLang !== 'en';
    if (mqEs) mqEs.hidden = currentLang !== 'es';
    if (mqEn) mqEn.hidden = currentLang !== 'en';
    try { localStorage.setItem('dc-lang', currentLang); } catch (e) { /* sin almacenamiento */ }
    render();
  }
  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => setLanguage(b.dataset.lang || 'es')));
  document.querySelectorAll('.cv-lang-btn').forEach((b) => b.addEventListener('click', () => setLanguage(b.dataset.cvLang || 'es')));

  // Resaltar la sección activa en el menú
  const sections = ['inicio', 'proyectos', 'servicios', 'maquinaria', 'curriculum', 'contacto']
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
  setLanguage(currentLang);
});
