import { Link } from 'react-router-dom';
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
}: HeaderProps) {
  const navLinks = links ?? DEFAULT_LINKS;

  return (
    <header className={title === "Почта клетки" ? styles.header + " " + styles.level2 : styles.header}>
      <Link to={title === "Почта клетки" ? "/level2" : "/"} className={styles.logo}>
        {title !== "Почта клетки" && <span className={styles.mark}>◉</span>}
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
        {showStages && <ProgressSteps total={totalStages} active={activeStages} />}
      </nav>
    </header>
  );
}