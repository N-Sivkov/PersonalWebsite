import './styles.css';
import {
  getRestrictedContent,
  getSession,
  listenForAuthChanges,
  signInWithCredentials,
  signOut,
} from './auth.js';
import portraitImage from '../images/portrait.png';
import englishLanguageImage from '../images/EN_US.png';
import russianLanguageImage from '../images/RU.png';
import kazakhLanguageImage from '../images/KZ.png';
import githubImage from '../images/github_logo.png';
import cvImage from '../images/cv_logo.png';
import gmailImage from '../images/gmail_logo.png';
import outlookImage from '../images/outlook_logo.png';

const images = {
  portrait: portraitImage,
  english: englishLanguageImage,
  languageTwo: russianLanguageImage,
  languageThree: kazakhLanguageImage,
  github: githubImage,
  cv: cvImage,
  gmail: gmailImage,
  outlook: outlookImage,
};

const englishContent = {
  name: 'Alex Morgan',
  summary: 'I turn complex ideas into calm, useful digital experiences.',
  intro: 'Welcome to my small corner of the internet. This is a blank prototype for a personal website, with sample copy ready to be replaced by the real story.',
  nav: ['Biography', 'Interests', 'Achievements', 'Extra'],
  links: { github: 'GitHub', resume: 'Resume', gmail: 'GMail', outlook: 'Outlook' },
  loggedInAs: 'Logged in as',
  loggedOut: 'You are not logged in',
  login: 'Log in',
  logout: 'Log out',
  language: 'Language',
  privacy: 'Privacy statement',
  resources: 'Find me elsewhere',
  email: 'Email me',
  restrictedAction: 'View the sensitive info',
  username: 'Username',
  password: 'Password',
  authSubmit: 'Log in',
  authSubmitting: 'Signing in…',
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
  { key: 'en', description: 'English', src: images.english },
  { key: 'lang2', description: 'Language placeholder 2', src: images.languageTwo },
  { key: 'lang3', description: 'Language placeholder 3', src: images.languageThree },
];

const state = {
  language: 'en',
  section: 'Biography',
  session: null,
  page: 'home',
  authError: '',
  isSubmitting: false,
  restrictedParagraph: '',
};

const app = document.querySelector('#app');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  })[character]);
}

function currentUserName() {
  const displayName = state.session?.user?.user_metadata?.display_name;
  return typeof displayName === 'string' && displayName ? displayName : 'x';
}

function renderUtility(copy, showAuthAction = true) {
  const authStatus = state.session ? `${copy.loggedInAs} ${escapeHtml(currentUserName())}` : copy.loggedOut;
  const authAction = showAuthAction
    ? state.session
      ? `<button class="text-button" data-auth-action="logout" type="button">${copy.logout}</button>`
      : `<button class="text-button" data-auth-action="login" type="button">${copy.login}</button>`
    : '';

  return `
    <header class="topbar" id="topbar">
      <span class="status-pill ${state.session ? 'is-logged-in' : ''}"><span class="status-dot"></span>${authStatus}</span>
      <span class="privacy-statement mobile-privacy">${copy.privacy}</span>
      <div class="topbar-actions">
        <div class="language-picker" role="group" aria-label="${copy.language}">
          ${languageOptions.map((option) => `<button class="language-option ${state.language === option.key ? 'is-active' : ''}" type="button" data-language="${option.key}" aria-label="${option.description}" aria-pressed="${state.language === option.key}"><img src="${option.src}" alt="" /></button>`).join('')}
        </div>
        ${authAction}
      </div>
    </header>
  `;
}

function renderFooter(copy) {
  return `<footer class="site-footer"><span class="desktop-privacy">${copy.privacy}</span></footer>`;
}

function renderHomePage() {
  const copy = content[state.language];
  const sectionKeys = Object.keys(copy.sections);
  const sectionIndex = sectionKeys.indexOf(state.section);
  const selectedKey = sectionKeys[sectionIndex === -1 ? 0 : sectionIndex];
  const activeSection = copy.sections[selectedKey];
  const restrictedAction = selectedKey === 'Extra' && state.session
    ? `<button class="restricted-action" id="restricted-button" type="button">${copy.restrictedAction}<span>↗</span></button>`
    : '';

  app.innerHTML = `
    <main class="site-shell">
      ${renderUtility(copy)}

      <section class="hero" id="top">
        <div class="hero-placeholder">
          <img class="portrait-image" src="${images.portrait}" alt="Portrait placeholder" />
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
            <a class="resource-link" href="https://github.com" target="_blank" rel="noreferrer" aria-label="${copy.links.github}"><span class="resource-icon"><img src="${images.github}" alt="" /></span></a>
            <a class="resource-link" href="#top" aria-label="${copy.links.resume}"><span class="resource-icon"><img src="${images.cv}" alt="" /></span></a>
          </div>
        </div>
        <div class="resource-group">
          <p class="resource-label">${copy.email}</p>
          <div class="resource-links">
            <a class="resource-link" href="mailto:hello@example.com" aria-label="${copy.links.gmail}"><span class="resource-icon"><img src="${images.gmail}" alt="" /></span></a>
            <a class="resource-link" href="mailto:hello@example.com" aria-label="${copy.links.outlook}"><span class="resource-icon"><img src="${images.outlook}" alt="" /></span></a>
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
          ${restrictedAction}
        </article>
      </section>

      ${renderFooter(copy)}
    </main>
  `;

  bindUtilityHandlers();
  app.querySelectorAll('[data-section]').forEach((button) => {
    button.addEventListener('click', () => {
      state.section = button.dataset.section;
      render();
    });
  });
  app.querySelector('#restricted-button')?.addEventListener('click', openRestrictedPage);
}

function renderAuthPage() {
  const copy = content[state.language];

  app.innerHTML = `
    <main class="site-shell auth-shell">
      ${renderUtility(copy, false)}
      <section class="auth-page">
        <button class="return-button" data-return-home type="button" aria-label="Return to homepage">←</button>
        <form class="auth-form" id="auth-form">
          <div class="credential-field">
            <label for="username">${copy.username}</label>
            <input id="username" name="username" type="text" autocomplete="username" required />
          </div>
          <div class="credential-field">
            <label for="password">${copy.password}</label>
            <input id="password" name="password" type="password" autocomplete="current-password" required />
          </div>
          <button class="auth-submit" type="submit" ${state.isSubmitting ? 'disabled' : ''}>${state.isSubmitting ? copy.authSubmitting : copy.authSubmit}</button>
          <p class="auth-error" aria-live="polite">${escapeHtml(state.authError)}</p>
        </form>
      </section>
      ${renderFooter(copy)}
    </main>
  `;

  app.querySelector('[data-return-home]').addEventListener('click', () => {
    state.page = 'home';
    state.authError = '';
    render();
  });

  app.querySelector('#auth-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = String(formData.get('username') || '').trim();
    const password = String(formData.get('password') || '');
    state.isSubmitting = true;
    state.authError = '';
    render();

    try {
      state.session = await signInWithCredentials(username, password);
      state.page = 'home';
      state.isSubmitting = false;
      render();
    } catch (error) {
      state.isSubmitting = false;
      state.authError = error instanceof Error ? error.message : 'Unable to sign in.';
      render();
      app.querySelector('#username').focus();
    }
  });
}

function renderRestrictedPage() {
  const copy = content[state.language];
  const paragraph = state.restrictedParagraph || 'Loading protected information…';

  app.innerHTML = `
    <main class="site-shell restricted-shell">
      ${renderUtility(copy)}
      <section class="restricted-page">
        <button class="return-button" data-return-home type="button" aria-label="Return to homepage">←</button>
        <div class="restricted-content">
          <div class="restricted-placeholder" aria-label="Restricted image placeholder"><span>Image<br />placeholder</span></div>
          <p class="restricted-copy">${escapeHtml(paragraph)}</p>
        </div>
      </section>
      ${renderFooter(copy)}
    </main>
  `;

  bindUtilityHandlers();
  app.querySelector('[data-return-home]').addEventListener('click', () => {
    state.page = 'home';
    state.restrictedParagraph = '';
    render();
  });
}

function bindUtilityHandlers() {
  app.querySelectorAll('[data-language]').forEach((button) => {
    button.addEventListener('click', () => {
      state.language = button.dataset.language;
      render();
    });
  });

  app.querySelector('[data-auth-action]')?.addEventListener('click', async (event) => {
    if (event.currentTarget.dataset.authAction === 'login') {
      state.page = 'auth';
      state.authError = '';
      render();
      app.querySelector('#username').focus();
      return;
    }

    try {
      await signOut();
      state.session = null;
      state.page = 'home';
      state.restrictedParagraph = '';
      render();
    } catch (error) {
      state.authError = error instanceof Error ? error.message : 'Unable to log out.';
    }
  });
}

async function openRestrictedPage() {
  if (!state.session) return;
  state.page = 'restricted';
  state.restrictedParagraph = '';
  render();

  try {
    state.restrictedParagraph = await getRestrictedContent();
    if (state.page === 'restricted' && state.session) render();
  } catch (error) {
    if (error?.status === 401) {
      await signOut().catch(() => undefined);
      state.session = null;
      state.page = 'home';
      render();
      return;
    }
    state.restrictedParagraph = 'The restricted information is temporarily unavailable.';
    if (state.page === 'restricted') render();
  }
}

function render() {
  if (state.page === 'auth') {
    renderAuthPage();
    return;
  }
  if (state.page === 'restricted') {
    renderRestrictedPage();
    return;
  }
  renderHomePage();
}

listenForAuthChanges((session) => {
  state.session = session;
  if (!session && state.page === 'restricted') {
    state.page = 'home';
    state.restrictedParagraph = '';
  }
  render();
});

render();
getSession().then((session) => {
  state.session = session;
  render();
}).catch(() => undefined);
