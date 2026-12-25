import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../components/ui/Button/Button';
import { LEVEL2_LINKS } from './level2Header';
import {
  LEVEL2_STAGES,
  completedCount,
  isLevel2Complete,
  isStageComplete,
  resetLevel2,
  stageStatus,
} from './level2Progress';
import styles from './Level2SummaryScreen.module.scss';

/** Маршруты к первому экрану каждого этапа («Продолжить» и «Открыть»). */
const STAGE_ROUTES: Record<number, string> = {
  1: '/level2/overview',
  2: '/level2/path',
  3: '/level2/simulation/1',
  4: '/level2/quiz/0',
};

// Подписи статусов — как на экране прогресса уровня 01.
const STATUS_TEXT = {
  done: 'Завершено',
  active: 'Сейчас здесь',
  todo: 'Не начато',
} as const;

const STATUS_MARK = { done: '✓', active: '→', todo: '○' } as const;

/** Экраны уровня 02: «F · Результаты» (mode=results) и «P · Мой прогресс»
 *  (mode=progress, тот же вид, что и у экрана прогресса уровня 01). */
export function Level2SummaryScreen({ mode }: { mode: 'results' | 'progress' }) {
  const navigate = useNavigate();
  // Сброс прогресса меняет localStorage — перерисовываем экран вручную.
  const [, setRefresh] = useState(0);

  const count = completedCount();
  const complete = isLevel2Complete();
  const firstIncomplete = LEVEL2_STAGES.find((stage) => !isStageComplete(stage.id));

  const isResults = mode === 'results';

  const handleReset = () => {
    if (window.confirm('Сбросить прогресс уровня 02? Завершённые этапы будут очищены.')) {
      resetLevel2();
      setRefresh((value) => value + 1);
    }
  };

  if (isResults) {
    return (
      <ScreenLayout
        headerTitle="Почта клетки"
        headerLinks={LEVEL2_LINKS}
        totalStages={4}
        activeStages={count}
        align="left"
        eyebrow="04 / Результаты"
        title={complete ? 'Уровень завершён!' : 'Результаты уровня'}
        subtitle={
          complete
            ? 'Ты изучил секреторный путь и самостоятельно воспроизвёл его.'
            : 'Пройди этапы уровня, чтобы увидеть итоги.'
        }
        footerNav
        backLabel="Назад"
        nextLabel="На уровень"
        onBack={() => navigate('/level2/quiz/4')}
        onNext={() => navigate('/level2')}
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
            {LEVEL2_STAGES.map((stage) => (
              <div key={stage.id} className={styles.stageRow}>
                <span
                  className={[
                    styles.stageMark,
                    isStageComplete(stage.id) ? styles.stageMarkDone : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {isStageComplete(stage.id) ? '✓' : '○'}
                </span>
                <span className={styles.stageTitle}>{stage.title}</span>
              </div>
            ))}
          </div>
        </div>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      headerTitle="Почта клетки"
      headerLinks={LEVEL2_LINKS}
      totalStages={4}
      activeStages={count}
      eyebrow="МОЙ ПРОГРЕСС"
      title="Пройденные этапы"
      subtitle={
        complete
          ? 'Уровень 02 полностью пройден.'
          : count === 0
            ? 'Пока ни одно задание не начато.'
            : `Заданий завершено: ${count} из ${LEVEL2_STAGES.length}.`
      }
    >
      <div className={styles.banner}>
        <span className={styles.bannerScore}>
          {count} / {LEVEL2_STAGES.length}
        </span>
        <div className={styles.bannerBody}>
          <p className={styles.bannerTitle}>
            {complete ? 'Уровень 02 завершён' : 'Задания маршрута'}
          </p>
          <div className={styles.bannerBar}>
            <div
              className={styles.bannerBarFill}
              style={{ width: `${(count / LEVEL2_STAGES.length) * 100}%` }}
            />
          </div>
        </div>
        <Button
          className={styles.returnButton}
          onClick={() => navigate(firstIncomplete ? STAGE_ROUTES[firstIncomplete.id] : '/level2')}
        >
          Вернуться к текущему шагу
        </Button>
      </div>

      <ol className={styles.rows}>
        {LEVEL2_STAGES.map((stage) => {
          const status = stageStatus(stage.id);
          return (
            <li key={stage.id} className={styles.row}>
              <span
                className={`${styles.check} ${styles[`check_${status}`]}`}
                aria-hidden="true"
              >
                {STATUS_MARK[status]}
              </span>
              <div className={styles.rowText}>
                <h2 className={styles.rowTitle}>
                  {String(stage.id).padStart(2, '0')} · {stage.title}
                </h2>
                <p className={styles.rowCaption}>{stage.caption}</p>
              </div>
              <span className={`${styles.status} ${styles[`status_${status}`]}`}>
                {STATUS_TEXT[status]}
              </span>
              <Link className={styles.badge} to={STAGE_ROUTES[stage.id]}>
                Открыть ↗
              </Link>
            </li>
          );
        })}
      </ol>

      <p className={styles.note}>
        Прогресс хранится в этом браузере и переживает перезагрузку страницы.{' '}
        <button type="button" className={styles.resetLink} onClick={handleReset}>
          Сбросить прогресс уровня 02
        </button>
      </p>
    </ScreenLayout>
  );
}
