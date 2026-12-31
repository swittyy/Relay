import { site } from '../config/site.ts';

export const logo = (): string => `
<a class="logo" href="./index.html">
  <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
    <path class="logo__line" d="M4 23h7l8-14h9" />
    <circle class="logo__lamp" cx="26" cy="23" r="3.5" />
  </svg>
  <span>${site.name}</span>
</a>`;
