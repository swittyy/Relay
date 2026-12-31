export interface Platform {
  id: string;
  name: string;
  order: string;
  status: string;
  text: string;
}

export const platforms: Platform[] = [
  { id: 'web', name: 'Web', order: 'Первая версия', status: 'Запланирована первой',
    text: 'Мессенджер в браузере, без установки. С него начинается Relay.' },
  { id: 'android', name: 'Android', order: 'Вторая версия', status: 'После Web',
    text: 'Приложение для телефона с тем же вниманием к памяти и батарее.' },
  { id: 'desktop', name: 'Desktop', order: 'Третья версия', status: 'После Android',
    text: 'Приложение для компьютера. Без Electron.' },
];
