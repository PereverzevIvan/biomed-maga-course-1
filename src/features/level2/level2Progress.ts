// Учёт прогресса уровня 02 «Почта клетки»: четыре основных этапа.
// Хранится в localStorage; экраны итогов читают его при монтировании.

export interface Level2Stage {
  id: number;
  /** Название этапа в итогах и прогрессе. */
  title: string;
}

export const LEVEL2_STAGES: Level2Stage[] = [
  { id: 1, title: 'Обучение · мини-конспекты' },
  { id: 2, title: 'Путь белка · сопоставление' },
  { id: 3, title: 'Симуляция · 6 этапов' },
  { id: 4, title: 'Проверка знаний · 5 заданий' },
];

const STORAGE_KEY = 'cell-lab-level2-progress';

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
