import { auth } from '../config/site.ts';
import { features, principles, stack } from '../content/features.ts';
import { platforms } from '../content/platforms.ts';

const section = (id: string, title: string, intro: string, body: string): string => `
<section class="section wrap" id="${id}" aria-labelledby="${id}-title">
  <div class="section__head"><h2 id="${id}-title">${title}</h2><p>${intro}</p></div>
  <div class="section__body">${body}</div>
</section>`;

export const featuresSection = (): string =>
  section('features', 'Что мы строим', 'Всё перечисленное запланировано: пользоваться Relay пока нельзя.',
    `<ul class="rows">${features.map((f) => `
      <li><h3>${f.title}</h3><p>${f.text}</p><span class="tag">Запланировано</span></li>`).join('')}
    </ul>`);

export const aboutSection = (): string =>
  section('about', 'О проекте', 'Мессенджер, который не должен занимать больше места, чем разговор.',
    `<p class="statement">Relay начинается с чистого листа: независимый проект с открытым кодом и двумя основными языками.</p>
    <dl class="stack">${stack.map((s) => `<div><dt>${s.name}</dt><dd>${s.text}</dd></div>`).join('')}</dl>`);

export const principlesSection = (): string =>
  section('advantages', 'Принципы', 'Преимущества, к которым мы стремимся. Это цели разработки, а не результаты замеров.',
    `<ul class="principles">${principles.map((p) => `<li><h3>${p.title}</h3><p>${p.goal}</p></li>`).join('')}</ul>`);

export const platformsSection = (): string =>
  section('platforms', 'Платформы', 'Три версии выходят по очереди. Сроки пока не объявлены.',
    `<ol class="route">${platforms.map((p) => `
      <li><h3>${p.name}</h3><p class="route__status">${p.status}</p><p>${p.text}</p></li>`).join('')}
    </ol>`);

export const closing = (): string => `
<section class="closing" aria-labelledby="closing-title">
  <div class="wrap closing__row">
    <div><h2 id="closing-title">Relay ещё впереди</h2><p>Регистрация пока не открыта. На странице регистрации — что будет дальше.</p></div>
    <div class="actions">
      <a class="btn btn--big btn--invert" href="${auth.register.href}">${auth.register.label}</a>
      <a class="btn btn--big btn--outline" href="${auth.login.href}">${auth.login.label}</a>
    </div>
  </div>
</section>`;
