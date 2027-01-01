import { site } from '../config/site.ts';

export const logo = (): string => `
<a class="logo" href="./index.html">
  <img src="./logo.png" width="32" height="32" alt="" />
  <span>${site.name}</span>
</a>`;
