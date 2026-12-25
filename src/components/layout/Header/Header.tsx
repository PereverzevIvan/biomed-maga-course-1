import { Link, useLocation } from 'react-router-dom';
import { ProgressSteps } from '../../ui/ProgressSteps/ProgressSteps';
import styles from './Header.module.scss';

export interface HeaderLink {
  label: string;
  to: string;
  /** Бейдж «↗» у ссылки (как у «Мой прогресс»). */
  badge?: boolean;
}

export interface HeaderProps {
  /** Количество активных этапов (1–5) для точек-индикаторов. */
  activeStages?: number;
  /** Общее число точек-индикаторов (уровень 01 — 5, уровень 02 — 4). */
  totalStages?: number;
  /** Заголовок по центру; по умолчанию — уровень 01. */
  title?: string;
  /** Ссылки навигации; по умолчанию — уровень 01. */
  links?: HeaderLink[];
  /** Показывать точки-индикаторы этапов (на экране выбора уровня скрыты). */
  showStages?: boolean;
  /** Optional label for the progress indicator. */
  progressLabel?: string;
  /** Optional destination for the progress label. */
  progressTo?: string;
}

const DEFAULT_LINKS: HeaderLink[] = [
  { label: 'Мой прогресс', to: '/progress', badge: true },
];

/** Шапка экранов: логотип «CELL LAB», заголовок, ссылки навигации
 *  и точки этапов. */
export function Header({
  activeStages = 0,
  totalStages = 5,
  title = 'Обобщённая животная клетка',
  links,
  showStages = true,
  progressLabel,
  progressTo,
}: HeaderProps) {
  const navLinks = links ?? DEFAULT_LINKS;
  const location = useLocation();

  return (
    <header className={progressLabel ? `${styles.header} ${styles.labeledHeader}` : styles.header}>
      <Link to="/" className={styles.logo}>
        <span className={styles.mark}>◉</span>
        CELL LAB
      </Link>

      <div className={styles.title}>{title}</div>

      <nav className={styles.nav}>
        <div className={styles.links}>
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className={styles.link}>
              {link.label}
              {link.badge && <span className={styles.badge}>↗</span>}
            </Link>
          ))}
        </div>
        {showStages && (progressLabel ? <div className={styles.labeledProgress}>{progressTo ? <Link to={progressTo} state={{ returnTo: location.pathname === progressTo ? location.state?.returnTo : location.pathname + location.search }} className={styles.link}>{progressLabel}</Link> : <span>{progressLabel}</span>}<ProgressSteps total={totalStages} active={activeStages} /></div> : <ProgressSteps total={totalStages} active={activeStages} />)}
      </nav>
    </header>
  );
}