/** Общий шаблон служебных страниц: вход, регистрация, 404. */
export const notice = (title: string, text: string, links: [string, string][]): string => `
<section class="notice wrap">
  <svg class="notice__art" viewBox="0 0 240 60" aria-hidden="true"><path d="M8 46h62l34-32"/><path d="M140 14l34 32h58"/><circle cx="122" cy="14" r="7"/></svg>
  <h1>${title}</h1>
  <p class="lead">${text}</p>
  <div class="actions">${links.map(([href, label], i) =>
    `<a class="btn btn--big${i ? ' btn--quiet' : ''}" href="${href}">${label}</a>`).join('')}</div>
</section>`;
