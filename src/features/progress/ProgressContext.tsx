import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { routeSteps, stageOfPath, RESULTS_STAGE_ID } from '../../data/stages';
import {
  ProgressContext,
  load,
  markCompleted,
  recordLab as recordLabState,
  recordQuizCheck as recordQuizCheckState,
  reset as resetState,
  save,
  trackPath,
  type ProgressState,
  type StageStatus,
} from './progressStore';

/** Провайдер трекинга прогресса: оборачивает маршруты внутри BrowserRouter.
 *  Хранит в localStorage завершённые этапы, флаг завершения уровня и
 *  «текущий шаг» (последний посещённый экран). Завершённость этапа
 *  отмечается экранами этапов явным completeStage — позиция на маршруте
 *  на неё не влияет. */
export function ProgressProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [state, setState] = useState<ProgressState>(load);
  // null — ещё не отслеживали: первый рендер зарегистрирует текущий экран.
  const [trackedPath, setTrackedPath] = useState<string | null>(null);

  // Смена экрана: прогресс подстраивается во время рендера — рекомендованный
  // React способ обновлять состояние при изменении внешнего значения.
  if (trackedPath !== pathname) {
    setTrackedPath(pathname);
    setState((prev) => trackPath(prev, pathname));
  }

  // Прогресс переживает перезагрузку страницы.
  useEffect(() => {
    save(state);
  }, [state]);

  const currentStage = stageOfPath(state.lastPath ?? '');

  const stageStatus = (stage: number): StageStatus => {
    if (state.completed.includes(stage)) return 'done';
    if (stage === currentStage) return 'current';
    return 'todo';
  };

  const doneCount = routeSteps.filter(
    (step) => step.id !== RESULTS_STAGE_ID && state.completed.includes(step.id),
  ).length;

  const value = {
    completed: state.completed,
    finalReached: state.finalReached,
    currentPath: state.lastPath,
    stageStatus,
    doneCount,
    completeStage: (stage: number) =>
      setState((prev) => markCompleted(prev, stage)),
    quiz: state.quiz,
    lab: state.lab,
    recordQuizCheck: (correct: number) =>
      setState((prev) => recordQuizCheckState(prev, correct)),
    recordLab: (stagesDone: number, done: boolean) =>
      setState((prev) => recordLabState(prev, stagesDone, done)),
    resetProgress: () => {
      resetState();
      setState(load());
    },
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
