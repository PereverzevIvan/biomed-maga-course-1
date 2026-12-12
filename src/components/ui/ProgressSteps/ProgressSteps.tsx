import styles from './ProgressSteps.module.scss';

export interface ProgressStepsProps {
  /** Общее число шагов (5 этапов маршрута). */
  total: number;
  /** Количество активных шагов (точки этапов в шапке). */
  active: number;
}

/** Точки этапов из шапки экранов (макет → «Этап 1…5»).
 *  Активные — коралловые, неактивные — полупрозрачные белые. */
export function ProgressSteps({ total, active }: ProgressStepsProps) {
  return (
    <div className={styles.root} aria-label={`Этап ${active} из ${total}`}>
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={index < active ? `${styles.dot} ${styles.dotActive}` : styles.dot}
        />
      ))}
    </div>
  );
}