import summary from './content/en/summary.html?raw';
import biography from './content/en/biography.html?raw';
import interests from './content/en/interests.html?raw';
import achievements from './content/en/achievements.html?raw';
import extra from './content/en/extra.html?raw';

const englishContent = {
  name: 'Alex Morgan',
  summary,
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
  sections: { Biography: biography, Interests: interests, Achievements: achievements, Extra: extra },
};

export const content = {
  en: englishContent,
  lang2: { ...englishContent },
  lang3: { ...englishContent },
};
