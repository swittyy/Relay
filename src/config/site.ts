export const site = {
  name: 'Relay',
  title: 'Relay — независимый открытый мессенджер',
  description:
    'Relay — open-source мессенджер в разработке: производительность, бережный расход ресурсов, приватность и голосовое общение.',
  /** Публичный репозиторий: ссылка в подвале. */
  repositoryUrl: 'https://github.com/swittyy/Relay' as string,
} as const;

/** Ссылки на разделы главной страницы. */
export const sections = [
  { id: 'features', label: 'Возможности' },
  { id: 'about', label: 'О проекте' },
  { id: 'advantages', label: 'Принципы' },
  { id: 'platforms', label: 'Платформы' },
] as const;

/** Когда появится Web Messenger, замените адреса здесь. */
export const auth = {
  login: { href: './login.html', label: 'Войти' },
  register: { href: './register.html', label: 'Регистрация' },
} as const;
