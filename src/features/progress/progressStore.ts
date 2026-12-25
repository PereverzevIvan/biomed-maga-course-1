import { createContext, useContext } from 'react';

const STORAGE_KEY = 'cell-lab:progress';

/** Версия схемы хранилища. Правила отметки этапов менялись: отметки,
 *  записанные прежней логикой, несовместимы с текущей — при загрузке
 *  такой прогресс сбрасывается, а не показывается как пройденный. */
const STORAGE_VERSION = 2;

/** Состояние, которое переживает перезагрузку страницы.
 *  Завершённость этапа — отдельный факт: он отмечается экраном этапа
 *  по правилам уровня (см. README), а не тем, на каком экране стоит
 *  пользователь. */
export interface ProgressState {
  /** Версия схемы; устаревшие записи не загружаются. */
  version: number;
  /** Завершённые этапы (1–5). */
  completed: number[];
  /** Уровень завершён (посещён экран «21 / Финал»). */
  finalReached: boolean;
  /** Последний посещённый экран (кроме «Моего прогресса») — для возврата
   *  к текущему шагу. */
  lastPath: string | null;
  /** Реальные итоги заданий; null — задание ещё не выполнялось. */
  quiz: QuizResult | null;
  lab: LabResult | null;
}

export type StageStatus = 'done' | 'current' | 'todo';

/** Итог задания «Сборка клетки» (проверка 13 пар «номер → название → функция»). */
export interface QuizResult {
  /** Задание отправлялось на проверку. */
  checked: boolean;
  /** Верных пар при последней проверке (из 13). */
  correct: number;
  /** Верных пар при первой проверке (из 13). */
  firstTryCorrect: number;
}

/** Итог лаборатории мембраны. */
export interface LabResult {
  /** Завершённых этапов лаборатории (из 5). */
  stagesDone: number;
  /** Мембрана собрана и её проницаемость объяснена. */
  done: boolean;
}

export interface ProgressValue {
  completed: number[];
  finalReached: boolean;
  /** Путь текущего шага — куда ведёт кнопка возврата. */
  currentPath: string | null;
  /** Статус этапа: завершён / текущий / не начат. */
  stageStatus: (stage: number) => StageStatus;
  /** Число завершённых этапов (0–5). */
  doneCount: number;
  /** Отметить этап завершённым (вызывается экраном этапа). */
  completeStage: (stage: number) => void;
  /** Реальные итоги заданий для экрана «Результаты». */
  quiz: QuizResult | null;
  lab: LabResult | null;
  /** Зафиксировать проверку задания (число верных пар). */
  recordQuizCheck: (correct: number) => void;
  /** Зафиксировать прогресс лаборатории. */
  recordLab: (stagesDone: number, done: boolean) => void;
  /** Полностью очистить прогресс уровня 01 (кнопка на «Моем прогрессе»). */
  resetProgress: () => void;
}

export const ProgressContext = createContext<ProgressValue | null>(null);

const EMPTY: ProgressState = {
  version: STORAGE_VERSION,
  completed: [],
  finalReached: false,
  lastPath: null,
  quiz: null,
  lab: null,
};

export function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      // Запись старой схемы (или без версии) — начинаем с чистого листа.
      if (parsed.version !== STORAGE_VERSION) return { ...EMPTY };
      return {
        version: STORAGE_VERSION,
        completed: Array.isArray(parsed.completed)
          ? parsed.completed.filter((n) => typeof n === 'number')
          : [],
        finalReached: parsed.finalReached === true,
        lastPath: typeof parsed.lastPath === 'string' ? parsed.lastPath : null,
        quiz:
          parsed.quiz && typeof parsed.quiz.correct === 'number'
            ? {
                checked: parsed.quiz.checked === true,
                correct: parsed.quiz.correct,
                firstTryCorrect:
                  typeof parsed.quiz.firstTryCorrect === 'number'
                    ? parsed.quiz.firstTryCorrect
                    : parsed.quiz.correct,
              }
            : null,
        lab:
          parsed.lab && typeof parsed.lab.stagesDone === 'number'
            ? { stagesDone: parsed.lab.stagesDone, done: parsed.lab.done === true }
            : null,
      };
    }
  } catch {
    // Повреждённое хранилище — начинаем с чистого листа.
  }
  return { ...EMPTY };
}

/** Полностью очищает сохранённый прогресс уровня 01. */
export function reset(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Хранилище недоступно — очищаем хотя бы состояние в памяти.
  }
}

export function save(state: ProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Хранилище недоступно — прогресс живёт только в этой сессии.
  }
}

/** Переход на экран: обновляет «текущий шаг» и флаг завершения уровня.
 *  Завершённость этапов здесь не меняется — только явным completeStage. */
export function trackPath(prev: ProgressState, pathname: string): ProgressState {
  return {
    ...prev,
    finalReached: prev.finalReached || pathname === '/final',
    // «Мой прогресс» не затирает текущий шаг: туда приходят из любого экрана.
    lastPath: pathname === '/progress' ? prev.lastPath : pathname,
  };
}

/** Отметка завершённого этапа (идемпотентна). */
export function markCompleted(prev: ProgressState, stage: number): ProgressState {
  if (prev.completed.includes(stage)) return prev;
  return { ...prev, completed: [...prev.completed, stage].sort((a, b) => a - b) };
}

/** Фиксация проверки задания: первая проверка запоминается отдельно,
 *  последующие обновляют итог (идемпотентна при том же числе верных пар). */
export function recordQuizCheck(prev: ProgressState, correct: number): ProgressState {
  if (prev.quiz && prev.quiz.checked && prev.quiz.correct === correct) return prev;
  const quiz: QuizResult = prev.quiz
    ? { ...prev.quiz, checked: true, correct }
    : { checked: true, correct, firstTryCorrect: correct };
  return { ...prev, quiz };
}

/** Фиксация прогресса лаборатории (идемпотентна). */
export function recordLab(
  prev: ProgressState,
  stagesDone: number,
  done: boolean,
): ProgressState {
  if (prev.lab && prev.lab.stagesDone === stagesDone && prev.lab.done === done) {
    return prev;
  }
  return { ...prev, lab: { stagesDone, done } };
}

/** Доступ к прогрессу внутри ProgressProvider. */
export function useProgress(): ProgressValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress должен вызываться внутри <ProgressProvider>');
  }
  return ctx;
}
