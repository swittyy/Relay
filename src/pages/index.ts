import { footer } from '../components/footer.ts';
import { header } from '../components/header.ts';
import { site } from '../config/site.ts';
import { home } from './home.ts';
import { notice } from './notice.ts';

interface Page { title: string; body: () => string; noindex?: boolean }

export const pages = {
  index: { title: site.title, body: home },
  login: {
    title: `Вход — ${site.name}`, noindex: true,
    body: () => notice('Вход пока закрыт',
      'Web Messenger ещё не создан, поэтому входить некуда. Здесь появится вход, когда будет готова первая версия.',
      [['./index.html', 'На главную'], ['./index.html#platforms', 'План версий']]),
  },
  register: {
    title: `Регистрация — ${site.name}`, noindex: true,
    body: () => notice('Регистрация ещё не открыта',
      'Аккаунты появятся вместе с Web-версией. Сейчас мы не собираем почту, телефоны и другие данные.',
      [['./index.html', 'На главную'], ['./index.html#features', 'Что мы строим']]),
  },
  '404': {
    title: `Страница не найдена — ${site.name}`, noindex: true,
    body: () => notice('Такой страницы нет',
      'Проверьте адрес или вернитесь на главную.', [['./index.html', 'На главную']]),
  },
} satisfies Record<string, Page>;

export type PageId = keyof typeof pages;

export function renderPage(template: string, id: PageId): string {
  const page: Page = pages[id];
  const head = `<title>${page.title}</title>
    <meta name="description" content="${site.description}" />
    ${page.noindex ? '<meta name="robots" content="noindex" />' : ''}`;
  const body = `${header(id === 'index')}<main id="main" tabindex="-1">${page.body()}</main>${footer()}`;
  return template.replace('<!--head-->', head).replace('<!--body-->', body);
}
