import type { LabStage, RouteStep } from '../types';

// Маршрут исследования с экрана «00 / Старт».
export const routeSteps: RouteStep[] = [
  { id: 1, title: 'Изучи основы', caption: 'Видео или конспект' },
  { id: 2, title: 'Открой атлас', caption: '12 структур и их функции' },
  { id: 3, title: 'Собери мембрану', caption: 'Пять этапов в лаборатории' },
  { id: 4, title: 'Проверь себя', caption: 'Результат и твой прогресс' },
];

// Этапы лабораторной по сборке плазматической мембраны (экраны 10–17).
export const labStages: LabStage[] = [
  { id: 1, title: 'Бислой' },
  { id: 2, title: 'Белки' },
  { id: 3, title: 'Холестерин' },
  { id: 4, title: 'Углеводные цепи' },
  { id: 5, title: 'Объяснение' },
];