import styles from './FormatToggle.module.scss';

export type LearningView = 'video' | 'notes';

export interface FormatToggleProps {
  view: LearningView;
  onChange: (view: LearningView) => void;
}

/** Переключатель формата обучения: «Видео» / «Конспект». */
export function FormatToggle({ view, onChange }: FormatToggleProps) {
  return (
    <div className={styles.toggle} role="tablist" aria-label="Формат обучения">
      <button
        type="button"
        role="tab"
        aria-selected={view === 'video'}
        className={view === 'video' ? `${styles.tab} ${styles.tabActive}` : styles.tab}
        onClick={() => onChange('video')}
      >
        🎬 Видео
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={view === 'notes'}
        className={view === 'notes' ? `${styles.tab} ${styles.tabActive}` : styles.tab}
        onClick={() => onChange('notes')}
      >
        Конспект
      </button>
    </div>
  );
}