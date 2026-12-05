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
import KZsummary from './content/kz/KZsummary.html?raw';
import KZbiography from './content/kz/KZbiography.html?raw';
import KZinterests from './content/kz/KZinterests.html?raw';
import KZachievements from './content/kz/KZachievements.html?raw';
import KZextra from './content/kz/KZextra.html?raw';
import KZrestricted from './content/kz/KZrestricted.html?raw';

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
  summary: RUsummary,
  nav: ['Биография', 'Увлечения', 'Достижения', 'Прочее'],
  links: { github: 'GitHub', resume: 'Резюме', gmail: 'GMail', outlook: 'Outlook' },
  loggedInAs: 'Вы вошли как',
  loggedOut: 'Вы не вошли в аккаунт',
  login: 'Войти',
  logout: 'Выйти',
  language: 'Язык',
  privacy: '(C) Nikita Sivkov, 2026',
  resources: 'Я на других ресурсах',
  email: 'Написать письмо',
  restrictedAction: 'Показать конфиденциальную информацию',
  username: 'Имя пользователя',
  password: 'Пароль',
  authSubmit: 'Войти',
  authSubmitting: 'Выполняется вход...',
  sections: { Biography: RUbiography, Interests: RUinterests, Achievements: RUachievements, Extra: RUextra },
  restricted: RUrestricted,
};
const kazakhContent = {
  name: 'Alex Morgan',
  summary: KZsummary,
  nav: ['Биография', 'Әуестенулері', 'Жетістіктері', 'Басқа'],
  links: { github: 'GitHub', resume: 'Resume', gmail: 'GMail', outlook: 'Outlook' },
  loggedInAs: 'Кірген пайдаланушы:',
  loggedOut: 'Жүйеге кірген жоқсыз',
  login: 'Кіру',
  logout: 'Шығу',
  language: 'Тілі',
  privacy: '(C) Nikita Sivkov, 2026',
  resources: 'Басқа жерлердемін',
  email: 'Хат жазу',
  restrictedAction: 'Құпия ақпаратты көрсету',
  username: 'Пайдаланушы аты',
  password: 'Құпиясөз',
  authSubmit: 'Кіру',
  authSubmitting: 'Кіру барысында...',
  sections: { Biography: KZbiography, Interests: KZinterests, Achievements: KZachievements, Extra: KZextra },
  restricted: KZrestricted,
};

export const content = {
  en: englishContent,
  lang2: russianContent,
  lang3: kazakhContent,
};
