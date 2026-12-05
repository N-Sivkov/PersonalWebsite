import './styles.css';

const content = {
  en: {
    eyebrow: 'Independent designer & developer',
    name: 'Alex Morgan',
    summary: 'I turn complex ideas into calm, useful digital experiences.',
    intro: 'Welcome to my small corner of the internet. This is a blank prototype for a personal website, with sample copy ready to be replaced by the real story.',
    nav: ['Biography', 'Interests', 'Achievements', 'Extra'],
    links: { github: 'GitHub', resume: 'Resume', email: 'Email me' },
    status: 'Public preview',
    login: 'Log in',
    language: 'Language',
    contactLabel: 'Start a conversation',
    contactCopy: 'Have a project, question, or just want to say hello?',
    contactButton: 'Write an email',
    footer: 'A thoughtful work in progress.',
    sections: {
      Biography: {
        kicker: '01 / The short version',
        title: 'A curious builder with a human-first approach.',
        body: 'I enjoy making things easier to understand. My work sits between strategy, interface design, and front-end development — always with care for the person on the other side of the screen.',
        highlights: ['Based in a walkable city', 'Working across design and code', 'Always learning something new'],
      },
      Interests: {
        kicker: '02 / Beyond the work',
        title: 'The things that keep my ideas moving.',
        body: 'Away from the screen, I look for patterns in places that do not look related: a good book, a long walk, an overcomplicated recipe, or a conversation with someone who sees the world differently.',
        highlights: ['Editorial design', 'Slow travel and field notes', 'Coffee, music, and museums'],
      },
      Achievements: {
        kicker: '03 / Selected work',
        title: 'A few milestones worth remembering.',
        body: 'This section is a placeholder for professional achievements. It can become a concise, scannable record of the projects, teams, and results that best represent the work.',
        highlights: ['Led a product redesign', 'Shipped a portfolio of accessible interfaces', 'Mentored an emerging creative team'],
      },
      Extra: {
        kicker: '04 / A little more',
        title: 'There is more to the story.',
        body: 'The extra section is reserved for a personal note, a now page, selected recommendations, or restricted information in a future version. For now, it is an invitation to explore.',
        highlights: ['Restricted area preview', 'Personal recommendations', 'A future notes archive'],
      },
    },
  },
  es: {
    eyebrow: 'Diseñador y desarrollador independiente',
    name: 'Alex Morgan',
    summary: 'Transformo ideas complejas en experiencias digitales claras y útiles.',
    intro: 'Bienvenido a mi pequeño rincón de internet. Este es un prototipo con texto de muestra listo para convertirse en la historia real.',
    nav: ['Biografía', 'Intereses', 'Logros', 'Extra'],
    links: { github: 'GitHub', resume: 'Currículum', email: 'Escribirme' },
    status: 'Vista pública',
    login: 'Entrar',
    language: 'Idioma',
    contactLabel: 'Iniciemos una conversación',
    contactCopy: '¿Tienes un proyecto, una pregunta o simplemente quieres saludar?',
    contactButton: 'Enviar un correo',
    footer: 'Un trabajo en progreso.',
    sections: {
      Biography: {
        kicker: '01 / En pocas palabras',
        title: 'Una persona curiosa que construye pensando en los demás.',
        body: 'Me gusta hacer que las cosas sean más fáciles de entender. Mi trabajo une estrategia, diseño de interfaces y desarrollo front-end.',
        highlights: ['Vivo en una ciudad caminable', 'Trabajo entre diseño y código', 'Siempre estoy aprendiendo'],
      },
      Interests: {
        kicker: '02 / Más allá del trabajo',
        title: 'Las cosas que mantienen mis ideas en movimiento.',
        body: 'Fuera de la pantalla, busco patrones en lugares inesperados: un buen libro, una caminata larga, una receta complicada o una conversación diferente.',
        highlights: ['Diseño editorial', 'Viajes tranquilos y notas', 'Café, música y museos'],
      },
      Achievements: {
        kicker: '03 / Trabajo seleccionado',
        title: 'Algunos hitos para recordar.',
        body: 'Esta sección es un espacio para logros profesionales. Puede convertirse en un registro breve de los proyectos y resultados que mejor representan el trabajo.',
        highlights: ['Lideré un rediseño de producto', 'Publiqué interfaces accesibles', 'Acompañé a un equipo creativo'],
      },
      Extra: {
        kicker: '04 / Un poco más',
        title: 'Aún hay más historia.',
        body: 'La sección extra puede guardar una nota personal, recomendaciones o información restringida en una futura versión. Por ahora, es una invitación a explorar.',
        highlights: ['Vista previa del área privada', 'Recomendaciones personales', 'Un archivo de notas futuro'],
      },
    },
  },
};

const state = {
  language: navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en',
  section: 'Biography',
};

const app = document.querySelector('#app');

function render() {
  const copy = content[state.language];
  const sectionKeys = Object.keys(copy.sections);
  const sectionIndex = sectionKeys.indexOf(state.section);
  const selectedKey = sectionKeys[sectionIndex === -1 ? 0 : sectionIndex];
  const activeSection = copy.sections[selectedKey];
  const labels = copy.nav;

  app.innerHTML = `
    <main class="site-shell">
      <header class="topbar">
        <a class="wordmark" href="#top" aria-label="${copy.name} home">
          <span class="wordmark-mark">AM</span>
          <span>${copy.name}</span>
        </a>
        <div class="topbar-actions">
          <span class="status-pill"><span class="status-dot"></span>${copy.status}</span>
          <label class="language-select">
            <span class="sr-only">${copy.language}</span>
            <select id="language-select" aria-label="${copy.language}">
              <option value="en" ${state.language === 'en' ? 'selected' : ''}>EN</option>
              <option value="es" ${state.language === 'es' ? 'selected' : ''}>ES</option>
            </select>
          </label>
          <button class="text-button" id="login-button" type="button">${copy.login}</button>
        </div>
      </header>

      <section class="hero" id="top">
        <div class="hero-placeholder" aria-label="Portrait placeholder">
          <div class="portrait-shape"></div>
          <span>Portrait<br />placeholder</span>
        </div>
        <div class="hero-copy">
          <p class="eyebrow">${copy.eyebrow}</p>
          <h1>${copy.name}<span class="heading-mark">.</span></h1>
          <p class="hero-summary">${copy.summary}</p>
          <p class="hero-intro">${copy.intro}</p>
        </div>
        <div class="hero-note">
          <span class="note-number">01</span>
          <span>Selected<br />work & notes</span>
        </div>
      </section>

      <div class="layout-grid">
        <aside class="sidebar" aria-label="Contact links">
          <div class="side-label">Find me<br />elsewhere</div>
          <div class="resource-links">
            <a class="resource-link" href="https://github.com" target="_blank" rel="noreferrer"><span class="resource-icon">GH</span><span>${copy.links.github}</span></a>
            <a class="resource-link" href="#resume"><span class="resource-icon">CV</span><span>${copy.links.resume}</span></a>
            <a class="resource-link" href="mailto:hello@example.com"><span class="resource-icon">@</span><span>${copy.links.email}</span></a>
          </div>
          <div class="side-rule"></div>
          <p class="side-caption">Available for thoughtful collaborations and selected freelance work.</p>
        </aside>

        <section class="content-area" aria-label="Personal information">
          <nav class="section-tabs" aria-label="Content sections">
            ${labels.map((label, index) => `<button class="section-tab ${index === sectionIndex ? 'is-active' : ''}" type="button" data-section="${sectionKeys[index]}"><span>0${index + 1}</span>${label}</button>`).join('')}
          </nav>
          <article class="section-panel" aria-live="polite">
            <div class="section-panel-head">
              <p class="eyebrow">${activeSection.kicker}</p>
              <span class="panel-index">${String(sectionIndex + 1).padStart(2, '0')} / 04</span>
            </div>
            <h2>${activeSection.title}</h2>
            <p class="section-body">${activeSection.body}</p>
            <div class="highlight-list">
              ${activeSection.highlights.map((highlight, index) => `<div class="highlight"><span>0${index + 1}</span><p>${highlight}</p></div>`).join('')}
            </div>
          </article>
        </section>
      </div>

      <section class="contact-strip" id="resume">
        <div>
          <p class="eyebrow">${copy.contactLabel}</p>
          <h2>${copy.contactCopy}</h2>
        </div>
        <a class="button button-dark" href="mailto:hello@example.com">${copy.contactButton}<span>↗</span></a>
      </section>

      <footer class="footer">
        <span>© 2026 ${copy.name}</span>
        <span>${copy.footer}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>

    <div class="modal-backdrop" id="login-modal" hidden>
      <section class="login-card" role="dialog" aria-modal="true" aria-labelledby="login-title">
        <button class="modal-close" id="close-modal" type="button" aria-label="Close">×</button>
        <p class="eyebrow">Prototype only</p>
        <h2 id="login-title">Restricted area preview</h2>
        <p>This blank prototype does not connect to a real account yet. The future sign-in flow will protect private information here.</p>
        <button class="button button-dark modal-action" id="close-modal-action" type="button">Continue browsing</button>
      </section>
    </div>
  `;

  app.querySelectorAll('[data-section]').forEach((button) => {
    button.addEventListener('click', () => {
      state.section = button.dataset.section;
      render();
    });
  });

  app.querySelector('#language-select').addEventListener('change', (event) => {
    state.language = event.target.value;
    state.section = 'Biography';
    render();
  });

  const modal = app.querySelector('#login-modal');
  const closeModal = () => {
    modal.hidden = true;
  };
  app.querySelector('#login-button').addEventListener('click', () => {
    modal.hidden = false;
    app.querySelector('#close-modal').focus();
  });
  app.querySelector('#close-modal').addEventListener('click', closeModal);
  app.querySelector('#close-modal-action').addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
}

render();
