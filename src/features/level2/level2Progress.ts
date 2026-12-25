// Учёт прогресса уровня 02 «Почта клетки»: четыре основных этапа.
// Хранится в localStorage; экраны итогов читают его при монтировании.

export interface Level2Stage {
  id: number;
  /** Название этапа в итогах и прогрессе. */
  title: string;
  /** Подпись этапа в строках «Моего прогресса». */
  caption: string;
}

export const LEVEL2_STAGES: Level2Stage[] = [
  {
    id: 1,
    title: 'Обучение · мини-конспекты',
    caption: 'Видео или мини-конспекты секреторного пути',
  },
  {
    id: 2,
    title: 'Путь белка · сопоставление',
    caption: 'Сопоставь структуры, процессы и функции белка',
  },
  {
    id: 3,
    title: 'Симуляция · 6 этапов',
    caption: 'Шесть этапов пути белка в симуляции',
  },
  {
    id: 4,
    title: 'Проверка знаний · 5 заданий',
    caption: 'Контрольные вопросы и итоги уровня',
  },
];

const STORAGE_KEY = 'cell-lab-level2-figma-dec25-progress';

function read(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((n): n is number => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

function write(ids: number[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /* хранилище недоступно — прогресс не сохранится */
  }
}

/** Завершены ли все четыре этапа. */
export function isLevel2Complete(): boolean {
  return completedCount() === LEVEL2_STAGES.length;
}

/** Сколько этапов завершено. */
export function completedCount(): number {
  return read().length;
}

/** Завершён ли этап. */
export function isStageComplete(id: number): boolean {
  return read().includes(id);
}

/** Отметить этап завершённым. */
export function completeStage(id: number): void {
  const current = read();
  if (!current.includes(id)) write([...current, id]);
}

/** Статус этапа: завершён / в процессе (первый незавершённый) / не начат. */
export function stageStatus(id: number): 'done' | 'active' | 'todo' {
  if (isStageComplete(id)) return 'done';
  const firstIncomplete = LEVEL2_STAGES.find((stage) => !isStageComplete(stage.id));
  return firstIncomplete?.id === id ? 'active' : 'todo';
}

const MODULE_KEY = 'cell-lab-level2-figma-dec25-modules';
export function markModule(id: number) {
  try {
    const ids = new Set<number>(JSON.parse(localStorage.getItem(MODULE_KEY) || '[]'));
    ids.add(id);
    localStorage.setItem(MODULE_KEY, JSON.stringify([...ids]));
  } catch { /* local storage unavailable */ }
}
/** Открыт ли модуль: все предыдущие модули завершены. */
export function isModuleUnlocked(id: number): boolean {
  const done = completedModules();
  for (let prev = 1; prev < id; prev += 1) {
    if (!done.includes(prev)) return false;
  }
  return true;
}

export function completedModules(): number[] {
  try { return JSON.parse(localStorage.getItem(MODULE_KEY) || '[]'); }
  catch { return []; }
}

// Пройденные этапы симуляции пути белка: по одному на каждый экран
// /level2/simulation/N. Когда пройдены все — этап 3 завершён.
export const SIM_STAGE_COUNT = 6;
const SIM_KEY = 'cell-lab-level2-simulation';
export function markSimulation(id: number) {
  try {
    const ids = new Set<number>(JSON.parse(localStorage.getItem(SIM_KEY) || '[]'));
    ids.add(id);
    localStorage.setItem(SIM_KEY, JSON.stringify([...ids]));
  } catch { /* local storage unavailable */ }
}
export function completedSimulations(): number[] {
  try { return JSON.parse(localStorage.getItem(SIM_KEY) || '[]'); }
  catch { return []; }
}
export function isSimulationComplete(): boolean {
  return completedSimulations().length >= SIM_STAGE_COUNT;
}

export function resetLevel2() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(MODULE_KEY);
    localStorage.removeItem(SIM_KEY);
  }
  catch { /* local storage unavailable */ }
}
