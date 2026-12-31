import { hero } from '../components/hero.ts';
import { aboutSection, closing, featuresSection, platformsSection, principlesSection } from '../components/sections.ts';

export const home = (): string =>
  [hero(), featuresSection(), aboutSection(), principlesSection(), platformsSection(), closing()].join('');
