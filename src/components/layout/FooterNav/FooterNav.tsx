import { Button } from '../../ui/Button/Button';
import styles from './FooterNav.module.scss';

export interface FooterNavProps {
  /** Подпись шага, например «Шаг 2 из 4 · Атлас клетки». */
  stepLabel?: string;
  /** Текст кнопки «Назад» (по умолчанию «Назад»). */
  backLabel?: string;
  /** Текст кнопки продолжения (стрелка «→» добавляется автоматически). */
  nextLabel?: string;
  onBack?: () => void;
  onNext?: () => void;
}

/** Нижняя навигация экрана: «← Назад», подпись шага, кнопка продолжения. */
export function FooterNav({
  stepLabel,
  backLabel = 'Назад',
  nextLabel = 'Продолжить',
  onBack,
  onNext,
}: FooterNavProps) {
  return (
    <footer className={styles.footer}>
      <Button variant="outline" onClick={onBack} disabled={!onBack}>
        ← {backLabel}
      </Button>

      {stepLabel && <span className={styles.step}>{stepLabel}</span>}

      <Button variant="primary" onClick={onNext} disabled={!onNext}>
        {nextLabel} →
      </Button>
    </footer>
  );
}