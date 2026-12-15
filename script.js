/* =========================================================
   Reveal on scroll (existing behaviour, untouched)
   ========================================================= */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

/* =========================================================
   Header: barra sólida al scrollear
   ========================================================= */
const siteHeader = document.querySelector('header');
const onScroll = () => siteHeader.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* Año del footer */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* =========================================================
   i18n — ES / EN translation dictionary
   ========================================================= */
const translations = {
  es: {
    meta: { title: 'zapIEm Consulting — Inteligencia Empresarial' },
    nav: {
      home: 'Inicio',
      services: 'Servicios',
      contact: 'Contacto'
    },
    hero: {
      eyebrow: 'Consultora en Inteligencia Empresarial',
      title: 'La inteligencia empresarial <em>como estrategia.</em>',
      lede: 'Ayudamos a organizaciones a transformar sus datos en el activo que realmente crea valor: el conocimiento.',
      ctaServices: 'Ver servicios',
      ctaContact: 'Escribinos',
      caption: 'datos dispersos → estructura de conocimiento',
      scroll: 'Desplazar'
    },
    philosophy: {
      quote: '"Empresa <span>inteligente</span> es aquella que es capaz de conocerse"',
      cite: 'Principio zapIEm',
      body: 'Entendemos la inteligencia empresarial como la capacidad de una organización de usar su tecnología y gestionar sus datos, transformándolos en el factor fundamental de creación de valor: el conocimiento.'
    },
    services: {
      title: 'Servicios',
      subtitle: 'Consultoría y tecnología de alto valor agregado, basadas en más de 20 años de experiencia en proyectos de consultoría y soluciones IT en distintos países y escenarios.',
      card1: {
        title: 'Dirección Estratégica',
        item1: 'Modelos integrados de gestión',
        item2: 'Planificación estratégica',
        item3: 'Estrategia corporativa y de negocios',
        item4: 'Cuadro de mando integral (CMI)',
        item5: 'Corporate Performance Management (CPM)',
        item6: 'Modelos de información económica'
      },
      card2: {
        title: 'Soluciones Tecnológicas',
        item1: 'Plan estratégico de TI',
        item2: 'Gestión de proyectos',
        item3: 'Optimización de soluciones ERP / BI / ECM',
        item4: 'Movilidad',
        item5: 'Geoespacial'
      },
      card3: {
        title: 'Eficiencia y Productividad',
        item1: 'Rediseño de procesos',
        item2: 'Planes de reducción de costos',
        item3: 'Eficiencia energética',
        item4: 'Gestión documental y expedientes',
        item5: 'Orientación en nuevas tecnologías'
      },
      card4: {
        title: 'Desarrollo de Negocio Internacional',
        item1: 'Alianzas',
        item2: 'Desarrollo de negocios',
        item3: 'Gestión comercial',
        item4: 'Asesoramiento legal e impositivo',
        item5: 'Definición societaria',
        item6: 'Cooperación'
      }
    },
    strip: {
      label1: 'Años de experiencia',
      label2: 'Áreas de práctica',
      label3: 'Escenarios y países'
    },
    contact: {
      title: 'Hablemos de <em>tu próximo</em> paso.'
    },
    footer: {
      tagline: 'Inteligencia Empresarial · Buenos Aires, Argentina'
    }
  },

  en: {
    meta: { title: 'zapIEm Consulting — Business Intelligence' },
    nav: {
      home: 'Home',
      services: 'Services',
      contact: 'Contact'
    },
    hero: {
      eyebrow: 'Business Intelligence Consultancy',
      title: 'Business intelligence <em>as strategy.</em>',
      lede: 'We help organizations turn their data into the asset that truly creates value: knowledge.',
      ctaServices: 'View services',
      ctaContact: 'Get in touch',
      caption: 'scattered data → knowledge structure',
      scroll: 'Scroll'
    },
    philosophy: {
      quote: '"An <span>intelligent</span> company is one that is able to know itself"',
      cite: 'zapIEm Principle',
      body: 'We understand business intelligence as an organization\u2019s ability to use its technology and manage its data, turning them into the fundamental factor of value creation: knowledge.'
    },
    services: {
      title: 'Services',
      subtitle: 'High-value consulting and technology, built on more than 20 years of experience in consulting projects and IT solutions across different countries and scenarios.',
      card1: {
        title: 'Strategic Direction',
        item1: 'Integrated management models',
        item2: 'Strategic planning',
        item3: 'Corporate and business strategy',
        item4: 'Balanced Scorecard (BSC)',
        item5: 'Corporate Performance Management (CPM)',
        item6: 'Economic information models'
      },
      card2: {
        title: 'Technology Solutions',
        item1: 'IT strategic plan',
        item2: 'Project management',
        item3: 'ERP / BI / ECM solution optimization',
        item4: 'Mobility',
        item5: 'Geospatial'
      },
      card3: {
        title: 'Efficiency and Productivity',
        item1: 'Process redesign',
        item2: 'Cost reduction plans',
        item3: 'Energy efficiency',
        item4: 'Document and records management',
        item5: 'Guidance on new technologies'
      },
      card4: {
        title: 'International Business Development',
        item1: 'Partnerships',
        item2: 'Business development',
        item3: 'Commercial management',
        item4: 'Legal and tax advisory',
        item5: 'Corporate structuring',
        item6: 'Cooperation'
      }
    },
    strip: {
      label1: 'Years of experience',
      label2: 'Practice areas',
      label3: 'Scenarios and countries'
    },
    contact: {
      title: 'Let\u2019s talk about <em>your next</em> step.'
    },
    footer: {
      tagline: 'Business Intelligence · Buenos Aires, Argentina'
    }
  }
};

/* =========================================================
   i18n — engine
   ========================================================= */
const LANG_STORAGE_KEY = 'zapiem-lang';

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined) ? acc[key] : undefined, obj);
}

function applyLanguage(lang) {
  const dict = translations[lang] || translations.es;

  document.documentElement.setAttribute('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = getNestedValue(dict, el.getAttribute('data-i18n'));
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const value = getNestedValue(dict, el.getAttribute('data-i18n-html'));
    if (value !== undefined) el.innerHTML = value;
  });

  if (dict.meta && dict.meta.title) document.title = dict.meta.title;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (err) { /* storage unavailable — ignore */ }
}

function detectInitialLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && translations[saved]) return saved;
  } catch (err) { /* storage unavailable — ignore */ }

  const browserLang = (navigator.language || 'es').slice(0, 2).toLowerCase();
  return translations[browserLang] ? browserLang : 'es';
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
});

applyLanguage(detectInitialLanguage());
