import summary from './content/en/summary.html?raw';
import biography from './content/en/biography.html?raw';
import interests from './content/en/interests.html?raw';
import achievements from './content/en/achievements.html?raw';
import extra from './content/en/extra.html?raw';
import restricted from './content/en/restricted.html?raw';
import RUsummary from './content/ru/RUsummary.html?raw';
import RUbiography from './content/ru/RUbiography.html?raw';
import RUinterests from './content/ru/RUinterests.html?raw';
import RUachievements from './content/ru/RUachievements.html?raw';
import RUextra from './content/ru/RUextra.html?raw';
import RUrestricted from './content/ru/RUrestricted.html?raw';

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
  privacy: '(C) Nikita Sivkov, 2026',
  resources: 'Find me elsewhere',
  email: 'Email me',
  restrictedAction: 'View the sensitive info',
  username: 'Username',
  password: 'Password',
  authSubmit: 'Log in',
  authSubmitting: 'Signing in…',
  sections: { Biography: biography, Interests: interests, Achievements: achievements, Extra: extra },
  restricted,
};
const russianContent = {
  name: 'Alex Morgan',
  RUsummary,
  nav: ['Биография', 'Увлечения', 'Достижения', 'Прочее'],
  links: { github: 'GitHub', resume: 'Резюме', gmail: 'GMail', outlook: 'Outlook' },
  loggedInAs: 'Вы вошли как',
  loggedOut: 'Вы не вошли в аккаунт',
  login: 'Войти',
  logout: 'Выйти',
  language: 'Язык',
  privacy: '(C) Nikita Sivkov, 2026',
  resources: 'Я на других ресурсах',
  email: 'Написать мне письмо',
  restrictedAction: 'Показать конфиденциальную информацию',
  username: 'Имя пользователя',
  password: 'Пароль',
  authSubmit: 'Войти',
  authSubmitting: 'Выполняется вход',
  sections: { Biography: RUbiography, Interests: RUinterests, Achievements: RUachievements, Extra: RUextra },
  RUrestricted,
};
const kazakhContent = {
  name: 'Alex Morgan',
  summary,
  nav: ['Biography', 'Interests', 'Achievements', 'Extra'],
  links: { github: 'GitHub', resume: 'Resume', gmail: 'GMail', outlook: 'Outlook' },
  loggedInAs: 'Logged in as',
  loggedOut: 'You are not logged in',
  login: 'Log in',
  logout: 'Log out',
  language: 'Language',
  privacy: '(C) Nikita Sivkov, 2026',
  resources: 'Find me elsewhere',
  email: 'Email me',
  restrictedAction: 'View the sensitive info',
  username: 'Username',
  password: 'Password',
  authSubmit: 'Log in',
  authSubmitting: 'Signing in…',
  sections: { Biography: biography, Interests: interests, Achievements: achievements, Extra: extra },
  restricted,
};

export const content = {
  en: englishContent,
  lang2: russianContent,
  lang3: kazakhContent,
};
