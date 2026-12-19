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
  /** Заголовок по центру; по умолчанию — уровень 01. */
  title?: string;
  /** Ссылки навигации; по умолчанию — уровень 01. */
  links?: HeaderLink[];
}

const DEFAULT_LINKS: HeaderLink[] = [
  { label: 'Атлас клетки', to: '/atlas' },
  { label: 'Мой прогресс', to: '/progress', badge: true },
];

/** Шапка экранов: логотип «CELL LAB», заголовок, ссылки навигации
 *  и точки этапов. */
export function Header({ activeStages = 0, title = 'Обобщённая животная клетка', links }: HeaderProps) {
  const navLinks = links ?? DEFAULT_LINKS;

  return (
    <header className={styles.header}>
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
        <ProgressSteps total={5} active={activeStages} />
      </nav>
    </header>
  );
}