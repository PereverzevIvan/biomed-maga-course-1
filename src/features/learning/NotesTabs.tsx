import { useLocation, useNavigate } from 'react-router-dom';
import styles from './NotesTabs.module.scss';

export interface NotesTab {
  label: string;
  path: string;
  /** Для возврата в основной конспект открываем вид «Конспект». */
  view?: 'notes';
}

/** Страницы конспекта: основной конспект и подробности 02a–02e. */
const NOTES_TABS: NotesTab[] = [
  { label: 'Конспект', path: '/learning', view: 'notes' },
  { label: 'ЭПС', path: '/learning/er' },
  { label: 'Митохондрии', path: '/learning/mitochondria' },
  { label: 'Цитоскелет', path: '/learning/cytoskeleton' },
  { label: 'Атомарный состав', path: '/learning/atomic' },
  { label: 'Молекулярный состав', path: '/learning/molecular' },
];

/** Переключатель страниц конспекта: активная вкладка = текущая страница. */
export function NotesTabs() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className={styles.tabs} aria-label="Страницы конспекта">
      {NOTES_TABS.map((tab) => {
        const active = tab.path === pathname;
        return (
          <button
            key={tab.path}
            type="button"
            className={active ? `${styles.tab} ${styles.tabActive}` : styles.tab}
            aria-current={active ? 'page' : undefined}
            onClick={() => navigate(tab.path, tab.view ? { state: { view: tab.view } } : undefined)}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}