import { auth, sections } from '../config/site.ts';
import { logo } from './logo.ts';

export const header = (home: boolean): string => {
  const base = home ? '' : './index.html';
  return `
<a class="skip" href="#main">Перейти к содержимому</a>
<header class="header">
  <div class="wrap header__row">
    ${logo()}
    <button class="icon-btn theme-toggle js-only" type="button" data-theme-toggle aria-label="Сменить тему">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" class="fill"/></svg>
    </button>
    <button class="icon-btn menu-toggle js-only" type="button" data-menu-toggle aria-expanded="false" aria-controls="menu">
      <span class="sr-only">Меню</span>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>
    </button>
    <div class="menu" id="menu" data-menu>
      <nav aria-label="Основная навигация">
        <ul class="nav">${sections.map((s) => `<li><a href="${base}#${s.id}">${s.label}</a></li>`).join('')}</ul>
      </nav>
      <div class="menu__auth">
        <a class="btn btn--quiet" href="${auth.login.href}">${auth.login.label}</a>
        <a class="btn" href="${auth.register.href}">${auth.register.label}</a>
      </div>
    </div>
  </div>
</header>`;
};
