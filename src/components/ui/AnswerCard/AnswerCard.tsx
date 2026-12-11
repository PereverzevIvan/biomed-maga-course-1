import type { AnswerState } from '../../../types';
import styles from './AnswerCard.module.scss';

export interface AnswerCardProps {
  label: string;
  state?: AnswerState;
  onSelect?: () => void;
}

/** Карточка-ответ из UI-кита (макет → «Answer / Choice states»).
 *  Состояния различаются не только цветом: рамка и маркер. */
export function AnswerCard({ label, state = 'default', onSelect }: AnswerCardProps) {
  return (
    <button
      type="button"
      className={`${styles.root} ${styles[state]}`}
      onClick={onSelect}
      disabled={state === 'disabled'}
    >
      <span className={styles.marker} aria-hidden="true" />
      {label}
    </button>
  );
}