import type { LabStage, RouteStep } from '../types';

// Маршрут исследования с экрана «00 / Старт» (5 этапов).
export const routeSteps: RouteStep[] = [
  { id: 1, title: 'Изучение основ', caption: 'Конспект' },
  { id: 2, title: 'Просмотр атласа', caption: '13 структур и их функции' },
  { id: 3, title: 'Сборка клетки', caption: 'Номера, названия и функции структур' },
  { id: 4, title: 'Сборка мембраны', caption: 'Пять этапов в лаборатории' },
  { id: 5, title: 'Проверка результатов', caption: 'Контрольные вопросы и итоги' },
];

/** Первый экран каждого этапа (карточки старта и ссылки в «Моём прогрессе»). */
export const STAGE_TARGETS: Record<number, string> = {
  1: '/learning',
  2: '/atlas',
  3: '/quiz',
  4: '/membrane',
  5: '/synthesis',
};

/** Этап просмотра результатов: отметка ставится при посещении страницы
 *  «Результаты», но в счётчик заданий он не входит. */
export const RESULTS_STAGE_ID = 5;

/** Число этапов-заданий со статусами на «Моём прогрессе». */
export const TASK_STAGE_COUNT = routeSteps.length - 1;

/** Этап, которому принадлежит экран; undefined — вне этапов (старт, прогресс). */
export function stageOfPath(pathname: string): number | undefined {
  if (pathname.startsWith('/learning')) return 1;
  const exact: Record<string, number> = {
    '/atlas': 2,
    '/quiz': 3,
    '/membrane': 4,
    '/lab': 4,
    '/synthesis': 5,
    '/results': 5,
    '/final': 5,
  };
  return exact[pathname];
}

// Этапы лабораторной по сборке плазматической мембраны (экраны 10–17).
export const labStages: LabStage[] = [
  { id: 1, title: 'Бислой' },
  { id: 2, title: 'Белки' },
  { id: 3, title: 'Холестерин' },
  { id: 4, title: 'Углеводные цепи' },
  { id: 5, title: 'Объяснение' },
];
