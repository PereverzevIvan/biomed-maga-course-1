import type { HeaderLink } from '../../components/layout/Header/Header';

/** Навигация шапки уровня 02 «Почта клетки»: как у уровня 01, только
 *  «Мой прогресс» ведёт на итоги второго уровня. */
export const LEVEL2_LINKS: HeaderLink[] = [
  { label: 'Мой прогресс', to: '/level2/progress', badge: true },
];