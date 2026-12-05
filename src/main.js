import './styles.css';

const englishContent = {
  name: 'Alex Morgan',
  summary: 'I turn complex ideas into calm, useful digital experiences.',
  intro: 'Welcome to my small corner of the internet. This is a blank prototype for a personal website, with sample copy ready to be replaced by the real story.',
  nav: ['Biography', 'Interests', 'Achievements', 'Extra'],
  links: { github: 'GitHub', resume: 'Resume', gmail: 'GMail', outlook: 'Outlook' },
  loggedInAs: 'Logged in as',
  loggedOut: 'You are not logged in',
  login: 'Log in / Log out',
  language: 'Language',
  privacy: 'Privacy statement',
  resources: 'Find me elsewhere',
  email: 'Email me',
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
};

const content = {
  en: englishContent,
  lang2: { ...englishContent },
  lang3: { ...englishContent },
};

const languageOptions = [
  { key: 'en', label: 'EN', description: 'English' },
  { key: 'lang2', label: 'L2', description: 'Language placeholder 2' },
  { key: 'lang3', label: 'L3', description: 'Language placeholder 3' },
];

const state = {
  language: 'en',
  section: 'Biography',
  isLoggedIn: false,
  userName: 'x',
};

const app = document.querySelector('#app');

function render() {
  const copy = content[state.language];
  const sectionKeys = Object.keys(copy.sections);
  const sectionIndex = sectionKeys.indexOf(state.section);
  const selectedKey = sectionKeys[sectionIndex === -1 ? 0 : sectionIndex];
  const activeSection = copy.sections[selectedKey];
  const authStatus = state.isLoggedIn ? `${copy.loggedInAs} ${state.userName}` : copy.loggedOut;

  app.innerHTML = `
    <main class="site-shell">
      <header class="topbar" id="topbar">
        <span class="status-pill ${state.isLoggedIn ? 'is-logged-in' : ''}"><span class="status-dot"></span>${authStatus}</span>
        <span class="privacy-statement mobile-privacy">${copy.privacy}</span>
        <div class="topbar-actions">
          <div class="language-picker" role="group" aria-label="${copy.language}">
            ${languageOptions.map((option) => `<button class="language-option ${state.language === option.key ? 'is-active' : ''}" type="button" data-language="${option.key}" aria-label="${option.description}" aria-pressed="${state.language === option.key}">${option.label}</button>`).join('')}
          </div>
          <button class="text-button" id="login-button" type="button">${copy.login}</button>
        </div>
      </header>

      <section class="hero" id="top">
        <div class="hero-placeholder" aria-label="Portrait placeholder">
          <div class="portrait-shape"></div>
          <span>Portrait<br />placeholder</span>
        </div>
        <div class="hero-copy">
          <h1>${copy.name}<span class="heading-mark">.</span></h1>
          <p class="hero-summary">${copy.summary}</p>
          <p class="hero-intro">${copy.intro}</p>
        </div>
      </section>

      <section class="resource-panel" aria-label="Resources and contact links">
        <div class="resource-group">
          <p class="resource-label">${copy.resources}</p>
          <div class="resource-links">
            <a class="resource-link" href="https://github.com" target="_blank" rel="noreferrer" aria-label="${copy.links.github}"><span class="resource-icon">GH</span></a>
            <a class="resource-link" href="#top" aria-label="${copy.links.resume}"><span class="resource-icon">CV</span></a>
          </div>
        </div>
        <div class="resource-group">
          <p class="resource-label">${copy.email}</p>
          <div class="resource-links">
            <a class="resource-link" href="mailto:hello@example.com" aria-label="${copy.links.gmail}"><span class="resource-icon">G</span></a>
            <a class="resource-link" href="mailto:hello@example.com" aria-label="${copy.links.outlook}"><span class="resource-icon">O</span></a>
          </div>
        </div>
      </section>

      <section class="content-area" aria-label="Personal information">
        <nav class="section-tabs" aria-label="Content sections">
          ${copy.nav.map((label, index) => `<button class="section-tab ${index === sectionIndex ? 'is-active' : ''}" type="button" data-section="${sectionKeys[index]}"><span>0${index + 1}</span>${label}</button>`).join('')}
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

      <footer class="site-footer">
        <span class="desktop-privacy">${copy.privacy}</span>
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

  app.querySelectorAll('[data-language]').forEach((button) => {
    button.addEventListener('click', () => {
      state.language = button.dataset.language;
      render();
    });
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
