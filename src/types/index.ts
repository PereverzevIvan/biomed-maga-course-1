/** Структура клетки для экрана «Атлас клетки» (12 основных + 1 справочная). */
export interface AtlasStructure {
  id: number;
  name: string;
  /** Основная функция структуры (карточка атласа и варианты задания). */
  func: string;
  /** Справочная позиция (13 — транспортные пузырьки): в атласе есть, в задании не проверяется. */
  reference?: boolean;
}

/** Шаг маршрута исследования (5 шагов на экране «00 / Старт»). */
export interface RouteStep {
  id: number;
  title: string;
  caption: string;
}

/** Этап лабораторной по сборке мембраны (5 этапов, экраны 10–17). */
export interface LabStage {
  id: number;
  title: string;
}

/** Состояние карточки-ответа в задании (UI-kit → Answer / Choice states). */
export type AnswerState = 'default' | 'selected' | 'correct' | 'error' | 'disabled';