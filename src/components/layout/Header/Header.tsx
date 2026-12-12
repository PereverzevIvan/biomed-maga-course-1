import { Link } from 'react-router-dom';
import { ProgressSteps } from '../../ui/ProgressSteps/ProgressSteps';
import styles from './Header.module.scss';

export interface HeaderProps {
  /** Количество активных этапов (1–5) для точек-индикаторов. */
  activeStages?: number;
}

/** Шапка экранов: логотип «CELL LAB», заголовок, ссылки «Атлас клетки» /
 *  «Мой прогресс» и точки этапов. */
export function Header({ activeStages = 0 }: HeaderProps) {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        <span className={styles.mark}>◉</span>
        CELL LAB
      </Link>

      <div className={styles.title}>Обобщённая животная клетка</div>

      <nav className={styles.nav}>
        <div className={styles.links}>
          <Link to="/atlas" className={styles.link}>
            Атлас клетки
          </Link>
          <Link to="/progress" className={styles.link}>
            Мой прогресс
            <span className={styles.badge}>↗</span>
          </Link>
        </div>
        <ProgressSteps total={5} active={activeStages} />
      </nav>
    </header>
  );
}