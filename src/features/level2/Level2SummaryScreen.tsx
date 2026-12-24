import { useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { LEVEL2_LINKS } from './level2Header';
import {
  LEVEL2_STAGES,
  completedCount,
  isLevel2Complete,
  isStageComplete,
  stageStatus,
} from './level2Progress';
import styles from './Level2SummaryScreen.module.scss';

/** Маршруты к первому экрану каждого этапа (для «Продолжить»). */
const STAGE_ROUTES: Record<number, string> = {
  1: '/level2/overview',
  2: '/level2/path',
  3: '/level2/modules',
  4: '/level2/quiz/0',
};

const STATUS_TEXT = {
  done: 'Завершено',
  active: 'В процессе',
  todo: 'Ещё не начато',
} as const;

/** Экраны уровня 02: «F · Результаты» (mode=results) и «P · Мой прогресс» (mode=progress). */
export function Level2SummaryScreen({ mode }: { mode: 'results' | 'progress' }) {
  const navigate = useNavigate();

  const count = completedCount();
  const complete = isLevel2Complete();
  const firstIncomplete = LEVEL2_STAGES.find((stage) => !isStageComplete(stage.id));

  const isResults = mode === 'results';

  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      totalStages={4}
      activeStages={isResults ? 4 : Math.min(count, 4)}
      align="left"
      eyebrow={isResults ? '04 / Результаты' : 'Мой прогресс'}
      title={isResults ? (complete ? 'Уровень завершён!' : 'Результаты уровня') : 'Пройденные этапы'}
      subtitle={
        isResults
          ? complete
            ? 'Ты изучил секреторный путь и самостоятельно воспроизвёл его.'
            : 'Пройди этапы уровня, чтобы увидеть итоги.'
          : 'Продолжи с того места, где остановился.'
      }
      footerNav
      backLabel="Назад"
      nextLabel={isResults ? 'На уровень' : 'Продолжить'}
      onBack={() => navigate(isResults ? '/level2/quiz/4' : '/level2')}
      onNext={() =>
        navigate(isResults ? '/level2' : firstIncomplete ? STAGE_ROUTES[firstIncomplete.id] : '/level2')
      }
    >
      <div className={styles.summary}>
        <div className={styles.counterRow}>
          <span className={styles.counter}>
            {count} / {LEVEL2_STAGES.length}
          </span>
          <div className={styles.counterBody}>
            <span className={styles.counterLabel}>Основных этапа завершено</span>
            <div className={styles.bar}>
              <div className={styles.barFill} style={{ width: `${(count / LEVEL2_STAGES.length) * 100}%` }} />
            </div>
          </div>
        </div>

        <div className={styles.stages}>
          {LEVEL2_STAGES.map((stage) => {
            const done = isStageComplete(stage.id);
            const status = stageStatus(stage.id);
            return (
              <div key={stage.id} className={styles.stageRow}>
                <span className={[styles.stageMark, done ? styles.stageMarkDone : ''].filter(Boolean).join(' ')}>
                  {done ? '✓' : '○'}
                </span>
                <span className={styles.stageTitle}>{stage.title}</span>
                {!isResults && <span className={styles.stageStatus}>{STATUS_TEXT[status]}</span>}
              </div>
            );
          })}
        </div>
      </div>
    </ScreenLayout>
  );
}
