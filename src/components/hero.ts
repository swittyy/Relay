import { auth } from '../config/site.ts';
import { platforms } from '../content/platforms.ts';

/** Фирменный элемент: линия связи с тремя станциями — порядок выхода платформ. */
const line = (): string => `
<div class="line" data-line>
  <p class="line__hint" id="line-hint">Порядок разработки. <span class="js-only">Нажмите на станцию.</span></p>
  <div class="line__track" style="--pos:0">
    <span class="line__signal" aria-hidden="true"></span>
    <ol class="line__stations" aria-describedby="line-hint">
      ${platforms.map((p, i) => `
      <li><button type="button" class="station" data-station="${i}" aria-pressed="${i === 0}">
        <span class="station__lamp" aria-hidden="true"></span><span class="station__name">${p.name}</span>
      </button></li>`).join('')}
    </ol>
  </div>
  <div class="line__readout" aria-live="polite">
    ${platforms.map((p, i) => `
    <p data-readout="${i}"${i ? ' data-off' : ''}><strong>${p.order}.</strong> ${p.text}</p>`).join('')}
  </div>
</div>`;

export const hero = (): string => `
<section class="hero wrap" aria-labelledby="hero-title">
  <p class="status"><span aria-hidden="true"></span>Мессенджер в разработке</p>
  <h1 id="hero-title">Связь без лишнего веса</h1>
  <div class="hero__intro">
    <p class="lead">Relay — независимый открытый мессенджер. Мы проектируем его быстрым, бережным к ресурсам и приватным, с голосовым общением.</p>
    <div class="actions">
      <a class="btn btn--big" href="${auth.register.href}">${auth.register.label}</a>
      <a class="btn btn--big btn--quiet" href="#about">О проекте</a>
    </div>
  </div>
  ${line()}
</section>`;
