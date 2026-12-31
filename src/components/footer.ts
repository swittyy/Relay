import { site, sections } from '../config/site.ts';
import { logo } from './logo.ts';

export const footer = (): string => `
<footer class="footer">
  <div class="wrap footer__row">
    <div>${logo()}<p>Проект в разработке. Описанные возможности запланированы и пока недоступны.</p></div>
    <nav aria-label="Навигация в подвале">
      <ul>
        ${sections.map((s) => `<li><a href="./index.html#${s.id}">${s.label}</a></li>`).join('')}
        ${site.repositoryUrl ? `<li><a href="${site.repositoryUrl}" rel="noopener">Исходный код</a></li>` : ''}
      </ul>
    </nav>
  </div>
</footer>`;
