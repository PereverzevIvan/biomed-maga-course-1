import type { HeaderLink } from '../../components/layout/Header/Header';

/** Навигация шапки уровня 02 «Почта клетки» (макет «00 · Введение»). */
export const LEVEL2_LINKS: HeaderLink[] = [
  { label: 'Атлас клетки', to: '/atlas' },
  { label: 'Путь белка', to: '/level2/path' },
  { label: 'Мой прогресс', to: '/level2/progress' },
];