import { Link, useNavigate } from 'react-router-dom';
import { ScreenLayout } from '../../components/layout/ScreenLayout/ScreenLayout';
import { Button } from '../../components/ui/Button/Button';
import { routeSteps, STAGE_TARGETS, TASK_STAGE_COUNT } from '../../data/stages';
import { useProgress, type StageStatus } from './progressStore';
import styles from './ProgressScreen.module.scss';

const STATUS_MARK: Record<StageStatus, string> = {
  done: '✓',
  current: '→',
  todo: '○',
};

const STATUS_LABEL: Record<StageStatus, string> = {
  done: 'Завершено',
  current: 'Сейчас здесь',
  todo: 'Не начато',
};

/** Экран «20 / Мой прогресс» — отдельный от игрового пути: открывается
 *  ссылкой в шапке с любого экрана и не является шагом цепочки. Показывает
 *  реально завершённые этапы (отметки ставят сами экраны этапов) и кнопкой
 *  «Вернуться к текущему шагу» возвращает на последний посещённый экран. */
export function ProgressScreen() {
  const navigate = useNavigate();
  const { stageStatus, doneCount, currentPath, finalReached, resetProgress } = useProgress();

  // Прогресс живёт в localStorage браузера; старый прогресс прошлых сессий
  // можно очистить кнопкой сброса.
  const handleReset = () => {
    if (
      window.confirm(
        'Сбросить прогресс уровня 01? Завершённые этапы и итоги заданий будут очищены.',
      )
    ) {
      resetProgress();
    }
  };

  const total = TASK_STAGE_COUNT;
  const subtitle = finalReached
    ? 'Уровень 01 полностью пройден.'
    : doneCount === 0
      ? 'Пока ни одно задание не начато.'
      : `Заданий завершено: ${doneCount} из ${total}.`;

  return (
    <ScreenLayout
      eyebrow="МОЙ ПРОГРЕСС"
      title="Пройденные этапы"
      subtitle={subtitle}
      activeStages={doneCount}
    >
      <div className={styles.banner}>
        <span className={styles.bannerScore}>
          {doneCount} / {total}
        </span>
        <div className={styles.bannerBody}>
          <p className={styles.bannerTitle}>
            {finalReached ? 'Уровень 01 завершён' : 'Задания маршрута'}
          </p>
          <div className={styles.bar}>
            <div
              className={styles.barFill}
              style={{ width: `${(doneCount / total) * 100}%` }}
            />
          </div>
        </div>
        {currentPath && (
          <Button className={styles.returnButton} onClick={() => navigate(currentPath)}>
            Вернуться к текущему шагу
          </Button>
        )}
      </div>

      <ol className={styles.rows}>
        {routeSteps.map((step) => {
          const status = stageStatus(step.id);
          return (
            <li key={step.id} className={styles.row}>
              <span
                className={`${styles.check} ${styles[`check_${status}`]}`}
                aria-hidden="true"
              >
                {STATUS_MARK[status]}
              </span>
              <div className={styles.rowText}>
                <h2 className={styles.rowTitle}>
                  {String(step.id).padStart(2, '0')} · {step.title}
                </h2>
                <p className={styles.rowCaption}>{step.caption}</p>
              </div>
              <span className={`${styles.status} ${styles[`status_${status}`]}`}>
                {STATUS_LABEL[status]}
              </span>
              <Link className={styles.badge} to={STAGE_TARGETS[step.id]}>
                Открыть ↗
              </Link>
            </li>
          );
        })}
      </ol>
      <p className={styles.note}>
        Прогресс хранится в этом браузере и переживает перезагрузку страницы.
        {' '}
        <button type="button" className={styles.resetLink} onClick={handleReset}>
          Сбросить прогресс уровня 01
        </button>
      </p>
    </ScreenLayout>
  );
}
